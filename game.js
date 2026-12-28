/* Includes three.js, MIT licence, https://threejs.org */
(()=>{var Km=0,np=1,jm=2;var gc=1,Qm=2,fl=3,go=0,ki=1,xr=2,na=0,dl=1,ip=2,sp=3,rp=4,Ih=5;var ia=100,eg=101,tg=102,ng=103,ig=104,xc=200,Ph=201,Lh=202,sg=203,op=204,ap=205,rg=206,og=207,ag=208,lg=209,cg=210,ug=211,hg=212,fg=213,dg=214,Ku=0,ju=1,Qu=2,sl=3,eh=4,th=5,nh=6,ih=7,lp=0,pg=1,mg=2,yr=0,cp=1,up=2,hp=3,fp=4,dp=5,pp=6,mp=7;var gp=300,$r=301,xo=302,yc=303,vc=304,uo=1e3,hr=1001,sh=1002,si=1003,Dh=1004;var xp=1005;var vi=1006,gg=1007;var vr=1008;var Is=1009,yp=1010,vp=1011,pl=1012,Nh=1013,js=1014,Ps=1015,Qs=1016,Uh=1017,Fh=1018,sa=1020,_p=35902,bp=35899,Sp=1021,Mp=1022,as=1023,dr=1026,_r=1027,Oh=1028,Bh=1029,yo=1030,kh=1031;var zh=1033,_c=33776,bc=33777,Sc=33778,Mc=33779,Hh=35840,Vh=35841,Wh=35842,Gh=35843,qh=36196,Xh=37492,Yh=37496,$h=37488,Jh=37489,wc=37490,Zh=37491,Kh=37808,jh=37809,Qh=37810,ef=37811,tf=37812,nf=37813,sf=37814,rf=37815,of=37816,af=37817,lf=37818,cf=37819,uf=37820,hf=37821,ff=36492,df=36494,pf=36495,mf=36283,gf=36284,Ec=36285,xf=36286;var jl=2300,rh=2301,$u=2302,Zd=2303,Kd=2400,jd=2401,Qd=2402;var xg=3200;var wp=0,yg=1,Jr="",Rs="srgb",Ko="srgb-linear",Ql="linear",Jn="srgb";var Ju=7680;var vg=519,_g=512,bg=513,Sg=514,Ep=515,Mg=516,wg=517,Tp=518,Ap=519,Eg=35044,Tc=35048;var Rp="300 es",Bs=2e3,ec=2001;function dy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var py={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(py.Float16Array=Float16Array);function my(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tg(){let i=rl("canvas");return i.style.display="block",i}var wm={},ol=null;function Cp(...i){let e="THREE."+i.shift();ol?ol("log",e,...i):console.log(e,...i)}function Ag(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pn(...i){i=Ag(i);let e="THREE."+i.shift();if(ol)ol("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function hn(...i){i=Ag(i);let e="THREE."+i.shift();if(ol)ol("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fr(...i){let e=i.join(" ");e in wm||(wm[e]=!0,pn(...i))}function Rg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cg={[Ku]:Ku,[Qu]:nh,[eh]:eh,[sl]:th,[ju]:ju,[nh]:Qu,[ih]:ih,[th]:sl},pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ad=Math.PI/180,oh=180/Math.PI;function Ac(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yi[i&255]+Yi[i>>8&255]+Yi[i>>16&255]+Yi[i>>24&255]+"-"+Yi[e&255]+Yi[e>>8&255]+"-"+Yi[e>>16&15|64]+Yi[e>>24&255]+"-"+Yi[t&63|128]+Yi[t>>8&255]+"-"+Yi[t>>16&255]+Yi[t>>24&255]+Yi[n&255]+Yi[n>>8&255]+Yi[n>>16&255]+Yi[n>>24&255]).toLowerCase()}function In(i,e,t){return Math.max(e,Math.min(t,i))}function gy(i,e){return(i%e+e)%e}function Rd(i,e,t){return(1-t)*i+t*e}function yf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ip(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ip(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yy(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ip(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Up=class Up{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=In(this.x,e.x,t.x),this.y=In(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=In(this.x,e,t),this.y=In(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(In(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Up.prototype.isVector2=!0;var Sn=Up,oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],m=n[s+2],g=n[s+3],u=r[o+0],x=r[o+1],y=r[o+2],M=r[o+3];if(g!==M||a!==u||c!==x||m!==y){let d=a*u+c*x+m*y+g*M;d<0&&(u=-u,x=-x,y=-y,M=-M,d=-d);let f=1-l;if(d<.9995){let b=Math.acos(d),S=Math.sin(b);f=Math.sin(f*b)/S,l=Math.sin(l*b)/S,a=a*f+u*l,c=c*f+x*l,m=m*f+y*l,g=g*f+M*l}else{a=a*f+u*l,c=c*f+x*l,m=m*f+y*l,g=g*f+M*l;let b=1/Math.sqrt(a*a+c*c+m*m+g*g);a*=b,c*=b,m*=b,g*=b}}e[t]=a,e[t+1]=c,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],m=n[s+3],g=r[o],u=r[o+1],x=r[o+2],y=r[o+3];return e[t]=l*y+m*g+a*x-c*u,e[t+1]=a*y+m*u+c*g-l*x,e[t+2]=c*y+m*x+l*u-a*g,e[t+3]=m*y-l*g-a*u-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),m=l(s/2),g=l(r/2),u=a(n/2),x=a(s/2),y=a(r/2);switch(o){case"XYZ":this._x=u*m*g+c*x*y,this._y=c*x*g-u*m*y,this._z=c*m*y+u*x*g,this._w=c*m*g-u*x*y;break;case"YXZ":this._x=u*m*g+c*x*y,this._y=c*x*g-u*m*y,this._z=c*m*y-u*x*g,this._w=c*m*g+u*x*y;break;case"ZXY":this._x=u*m*g-c*x*y,this._y=c*x*g+u*m*y,this._z=c*m*y+u*x*g,this._w=c*m*g-u*x*y;break;case"ZYX":this._x=u*m*g-c*x*y,this._y=c*x*g+u*m*y,this._z=c*m*y-u*x*g,this._w=c*m*g+u*x*y;break;case"YZX":this._x=u*m*g+c*x*y,this._y=c*x*g+u*m*y,this._z=c*m*y-u*x*g,this._w=c*m*g-u*x*y;break;case"XZY":this._x=u*m*g-c*x*y,this._y=c*x*g-u*m*y,this._z=c*m*y+u*x*g,this._w=c*m*g+u*x*y;break;default:pn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],m=t[6],g=t[10],u=n+l+g;if(u>0){let x=.5/Math.sqrt(u+1);this._w=.25/x,this._x=(m-a)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(m-a)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(a+m)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(a+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(In(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,m=t._w;return this._x=n*m+o*l+s*c-r*a,this._y=s*m+o*a+r*l-n*c,this._z=r*m+o*c+n*a-s*l,this._w=o*m-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),m=Math.sin(c);a=Math.sin(a*c)/m,t=Math.sin(t*c)/m,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fp=class Fp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),m=2*(l*t-r*s),g=2*(r*n-o*t);return this.x=t+a*c+o*g-l*m,this.y=n+a*m+l*c-r*g,this.z=s+a*g+r*m-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=In(this.x,e.x,t.x),this.y=In(this.y,e.y,t.y),this.z=In(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=In(this.x,e,t),this.y=In(this.y,e,t),this.z=In(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cd.copy(this).projectOnVector(e),this.sub(Cd)}reflect(e){return this.sub(Cd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(In(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fp.prototype.isVector3=!0;var fe=Fp,Cd=new fe,Em=new oi,Op=class Op{constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let m=this.elements;return m[0]=e,m[1]=s,m[2]=l,m[3]=t,m[4]=r,m[5]=a,m[6]=n,m[7]=o,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],m=n[4],g=n[7],u=n[2],x=n[5],y=n[8],M=s[0],d=s[3],f=s[6],b=s[1],S=s[4],v=s[7],T=s[2],_=s[5],h=s[8];return r[0]=o*M+l*b+a*T,r[3]=o*d+l*S+a*_,r[6]=o*f+l*v+a*h,r[1]=c*M+m*b+g*T,r[4]=c*d+m*S+g*_,r[7]=c*f+m*v+g*h,r[2]=u*M+x*b+y*T,r[5]=u*d+x*S+y*_,r[8]=u*f+x*v+y*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],m=e[8];return t*o*m-t*l*c-n*r*m+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],m=e[8],g=m*o-l*c,u=l*a-m*r,x=c*r-o*a,y=t*g+n*u+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return e[0]=g*M,e[1]=(s*c-m*n)*M,e[2]=(l*n-s*o)*M,e[3]=u*M,e[4]=(m*t-s*a)*M,e[5]=(s*r-l*t)*M,e[6]=x*M,e[7]=(n*a-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Id.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Id.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Op.prototype.isMatrix3=!0;var yn=Op,Id=new yn,Tm=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Am=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vy(){let i={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Jn&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Jn&&(s.r=il(s.r),s.g=il(s.g),s.b=il(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jr?Ql:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ko]:{primaries:e,whitePoint:n,transfer:Ql,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rs},outputColorSpaceConfig:{drawingBufferColorSpace:Rs}},[Rs]:{primaries:e,whitePoint:n,transfer:Jn,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rs}}}),i}var Cn=vy();function Xr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function il(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Va,ah=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Va===void 0&&(Va=rl("canvas")),Va.width=e.width,Va.height=e.height;let s=Va.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Va}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xr(t[n]/255)*255):t[n]=Xr(t[n]);return{data:t,width:e.width,height:e.height}}else return pn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_y=0,al=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Ac(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Pd(s[o].image)):r.push(Pd(s[o]))}else r=Pd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pn("Texture: Unable to serialize Texture."),{})}var by=0,Ld=new fe,rs=class i extends pr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hr,s=hr,r=vi,o=vr,l=as,a=Is,c=i.DEFAULT_ANISOTROPY,m=Jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Ac(),this.name="",this.source=new al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Sn(0,0),this.repeat=new Sn(1,1),this.center=new Sn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pn(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pn(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uo:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uo:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rs.DEFAULT_IMAGE=null;rs.DEFAULT_MAPPING=gp;rs.DEFAULT_ANISOTROPY=1;var Bp=class Bp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=In(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],m=a[4],g=a[8],u=a[1],x=a[5],y=a[9],M=a[2],d=a[6],f=a[10];if(Math.abs(m-u)<.01&&Math.abs(g-M)<.01&&Math.abs(y-d)<.01){if(Math.abs(m+u)<.1&&Math.abs(g+M)<.1&&Math.abs(y+d)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(x+1)/2,T=(f+1)/2,_=(m+u)/4,h=(g+M)/4,E=(y+d)/4;return S>v&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=h/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=_/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=h/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((d-y)*(d-y)+(g-M)*(g-M)+(u-m)*(u-m));return Math.abs(b)<.001&&(b=1),this.x=(d-y)/b,this.y=(g-M)/b,this.z=(u-m)/b,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=In(this.x,e.x,t.x),this.y=In(this.y,e.y,t.y),this.z=In(this.z,e.z,t.z),this.w=In(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=In(this.x,e,t),this.y=In(this.y,e,t),this.z=In(this.z,e,t),this.w=In(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(In(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bp.prototype.isVector4=!0;var ti=Bp,lh=class extends pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ti(0,0,e,t),this.scissorTest=!1,this.viewport=new ti(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rs({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=e,a.height=t,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new al(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends lh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tc=class extends rs{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends rs{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ch=class Ch{constructor(e,t,n,s,r,o,l,a,c,m,g,u,x,y,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,m,g,u,x,y,M,d)}set(e,t,n,s,r,o,l,a,c,m,g,u,x,y,M,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=a,f[2]=c,f[6]=m,f[10]=g,f[14]=u,f[3]=x,f[7]=y,f[11]=M,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ch().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wa.setFromMatrixColumn(e,0).length(),r=1/Wa.setFromMatrixColumn(e,1).length(),o=1/Wa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),m=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=o*m,x=o*g,y=l*m,M=l*g;t[0]=a*m,t[4]=-a*g,t[8]=c,t[1]=x+y*c,t[5]=u-M*c,t[9]=-l*a,t[2]=M-u*c,t[6]=y+x*c,t[10]=o*a}else if(e.order==="YXZ"){let u=a*m,x=a*g,y=c*m,M=c*g;t[0]=u+M*l,t[4]=y*l-x,t[8]=o*c,t[1]=o*g,t[5]=o*m,t[9]=-l,t[2]=x*l-y,t[6]=M+u*l,t[10]=o*a}else if(e.order==="ZXY"){let u=a*m,x=a*g,y=c*m,M=c*g;t[0]=u-M*l,t[4]=-o*g,t[8]=y+x*l,t[1]=x+y*l,t[5]=o*m,t[9]=M-u*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let u=o*m,x=o*g,y=l*m,M=l*g;t[0]=a*m,t[4]=y*c-x,t[8]=u*c+M,t[1]=a*g,t[5]=M*c+u,t[9]=x*c-y,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let u=o*a,x=o*c,y=l*a,M=l*c;t[0]=a*m,t[4]=M-u*g,t[8]=y*g+x,t[1]=g,t[5]=o*m,t[9]=-l*m,t[2]=-c*m,t[6]=x*g+y,t[10]=u-M*g}else if(e.order==="XZY"){let u=o*a,x=o*c,y=l*a,M=l*c;t[0]=a*m,t[4]=-g,t[8]=c*m,t[1]=u*g+M,t[5]=o*m,t[9]=x*g-y,t[2]=y*g-x,t[6]=l*m,t[10]=M*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sy,e,My)}lookAt(e,t,n){let s=this.elements;return Ts.subVectors(e,t),Ts.lengthSq()===0&&(Ts.z=1),Ts.normalize(),oo.crossVectors(n,Ts),oo.lengthSq()===0&&(Math.abs(n.z)===1?Ts.x+=1e-4:Ts.z+=1e-4,Ts.normalize(),oo.crossVectors(n,Ts)),oo.normalize(),Su.crossVectors(Ts,oo),s[0]=oo.x,s[4]=Su.x,s[8]=Ts.x,s[1]=oo.y,s[5]=Su.y,s[9]=Ts.y,s[2]=oo.z,s[6]=Su.z,s[10]=Ts.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],m=n[1],g=n[5],u=n[9],x=n[13],y=n[2],M=n[6],d=n[10],f=n[14],b=n[3],S=n[7],v=n[11],T=n[15],_=s[0],h=s[4],E=s[8],A=s[12],I=s[1],k=s[5],X=s[9],U=s[13],W=s[2],N=s[6],B=s[10],z=s[14],G=s[3],F=s[7],L=s[11],Y=s[15];return r[0]=o*_+l*I+a*W+c*G,r[4]=o*h+l*k+a*N+c*F,r[8]=o*E+l*X+a*B+c*L,r[12]=o*A+l*U+a*z+c*Y,r[1]=m*_+g*I+u*W+x*G,r[5]=m*h+g*k+u*N+x*F,r[9]=m*E+g*X+u*B+x*L,r[13]=m*A+g*U+u*z+x*Y,r[2]=y*_+M*I+d*W+f*G,r[6]=y*h+M*k+d*N+f*F,r[10]=y*E+M*X+d*B+f*L,r[14]=y*A+M*U+d*z+f*Y,r[3]=b*_+S*I+v*W+T*G,r[7]=b*h+S*k+v*N+T*F,r[11]=b*E+S*X+v*B+T*L,r[15]=b*A+S*U+v*z+T*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],m=e[2],g=e[6],u=e[10],x=e[14],y=e[3],M=e[7],d=e[11],f=e[15],b=a*x-c*u,S=l*x-c*g,v=l*u-a*g,T=o*x-c*m,_=o*u-a*m,h=o*g-l*m;return t*(M*b-d*S+f*v)-n*(y*b-d*T+f*_)+s*(y*S-M*T+f*h)-r*(y*v-M*_+d*h)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],m=e[10];return t*(o*m-l*c)-n*(r*m-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],m=e[8],g=e[9],u=e[10],x=e[11],y=e[12],M=e[13],d=e[14],f=e[15],b=t*l-n*o,S=t*a-s*o,v=t*c-r*o,T=n*a-s*l,_=n*c-r*l,h=s*c-r*a,E=m*M-g*y,A=m*d-u*y,I=m*f-x*y,k=g*d-u*M,X=g*f-x*M,U=u*f-x*d,W=b*U-S*X+v*k+T*I-_*A+h*E;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/W;return e[0]=(l*U-a*X+c*k)*N,e[1]=(s*X-n*U-r*k)*N,e[2]=(M*h-d*_+f*T)*N,e[3]=(u*_-g*h-x*T)*N,e[4]=(a*I-o*U-c*A)*N,e[5]=(t*U-s*I+r*A)*N,e[6]=(d*v-y*h-f*S)*N,e[7]=(m*h-u*v+x*S)*N,e[8]=(o*X-l*I+c*E)*N,e[9]=(n*I-t*X-r*E)*N,e[10]=(y*_-M*v+f*b)*N,e[11]=(g*v-m*_-x*b)*N,e[12]=(l*A-o*k-a*E)*N,e[13]=(t*k-n*A+s*E)*N,e[14]=(M*S-y*T-d*b)*N,e[15]=(m*T-g*S+u*b)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,m=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,m*l+n,m*a-s*o,0,c*a-s*l,m*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,m=o+o,g=l+l,u=r*c,x=r*m,y=r*g,M=o*m,d=o*g,f=l*g,b=a*c,S=a*m,v=a*g,T=n.x,_=n.y,h=n.z;return s[0]=(1-(M+f))*T,s[1]=(x+v)*T,s[2]=(y-S)*T,s[3]=0,s[4]=(x-v)*_,s[5]=(1-(u+f))*_,s[6]=(d+b)*_,s[7]=0,s[8]=(y+S)*h,s[9]=(d-b)*h,s[10]=(1-(u+M))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wa.set(s[0],s[1],s[2]).length(),l=Wa.set(s[4],s[5],s[6]).length(),a=Wa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xs.copy(this);let c=1/o,m=1/l,g=1/a;return Xs.elements[0]*=c,Xs.elements[1]*=c,Xs.elements[2]*=c,Xs.elements[4]*=m,Xs.elements[5]*=m,Xs.elements[6]*=m,Xs.elements[8]*=g,Xs.elements[9]*=g,Xs.elements[10]*=g,t.setFromRotationMatrix(Xs),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=Bs,a=!1){let c=this.elements,m=2*r/(t-e),g=2*r/(n-s),u=(t+e)/(t-e),x=(n+s)/(n-s),y,M;if(a)y=r/(o-r),M=o*r/(o-r);else if(l===Bs)y=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(l===ec)y=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=m,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=g,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=Bs,a=!1){let c=this.elements,m=2/(t-e),g=2/(n-s),u=-(t+e)/(t-e),x=-(n+s)/(n-s),y,M;if(a)y=1/(o-r),M=o/(o-r);else if(l===Bs)y=-2/(o-r),M=-(o+r)/(o-r);else if(l===ec)y=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=m,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=g,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ch.prototype.isMatrix4=!0;var Mn=Ch,Wa=new fe,Xs=new Mn,Sy=new fe(0,0,0),My=new fe(1,1,1),oo=new fe,Su=new fe,Ts=new fe,Rm=new Mn,Cm=new oi,Ji=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],m=s[9],g=s[2],u=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-In(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,x),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-m,x),this._y=0);break;default:pn("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var nc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wy=0,Im=new fe,Ga=new oi,Hr=new Mn,Mu=new fe,Xl=new fe,Ey=new fe,Ty=new oi,Pm=new fe(1,0,0),Lm=new fe(0,1,0),Dm=new fe(0,0,1),Nm={type:"added"},Ay={type:"removed"},qa={type:"childadded",child:null},Dd={type:"childremoved",child:null},Nd=!0,Ud=!0,mr=class i extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Ac(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new fe,t=new Ji,n=new oi,s=new fe(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mn},normalMatrix:{value:new yn}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=Nd,this.matrixWorldAutoUpdate=Ud,this.matrixWorldNeedsUpdate=!1,this.layers=new nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(Pm,e)}rotateY(e){return this.rotateOnAxis(Lm,e)}rotateZ(e){return this.rotateOnAxis(Dm,e)}translateOnAxis(e,t){return Im.copy(e).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pm,e)}translateY(e){return this.translateOnAxis(Lm,e)}translateZ(e){return this.translateOnAxis(Dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mu.copy(e):Mu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hr.lookAt(Xl,Mu,this.up):Hr.lookAt(Mu,Xl,this.up),this.quaternion.setFromRotationMatrix(Hr),s&&(Hr.extractRotation(s.matrixWorld),Ga.setFromRotationMatrix(Hr),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(hn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nm),qa.child=e,this.dispatchEvent(qa),qa.child=null):hn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ay),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nm),qa.child=e,this.dispatchEvent(qa),qa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,e,Ey),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,Ty,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,m=a.length;c<m;c++){let g=a[c];r(e.shapes,g)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),m=o(e.images),g=o(e.shapes),u=o(e.skeletons),x=o(e.animations),y=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),m.length>0&&(n.images=m),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(l){let a=[];for(let c in l){let m=l[c];delete m.metadata,a.push(m)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ud}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ud=e}};mr.DEFAULT_UP=new fe(0,1,0);var Et=class extends mr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ry={type:"move"},ll=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let d=t.getJointPose(M,n),f=this._getHandJoint(c,M);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let m=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],u=m.position.distanceTo(g.position),x=.02,y=.005;c.inputState.pinching&&u>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Fd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rs){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Cn.workingColorSpace){if(e=gy(e,1),t=In(t,0,1),n=In(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fd(o,r,e+1/3),this.g=Fd(o,r,e),this.b=Fd(o,r,e-1/3)}return Cn.colorSpaceToWorking(this,s),this}setStyle(e,t=Rs){function n(r){r!==void 0&&parseFloat(r)<1&&pn("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pn("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);pn("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rs){let n=Ig[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pn("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}copyLinearToSRGB(e){return this.r=il(e.r),this.g=il(e.g),this.b=il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rs){return Cn.workingToColorSpace($i.copy(this),e),Math.round(In($i.r*255,0,255))*65536+Math.round(In($i.g*255,0,255))*256+Math.round(In($i.b*255,0,255))}getHexString(e=Rs){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace($i.copy(this),t);let n=$i.r,s=$i.g,r=$i.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,m=(l+o)/2;if(l===o)a=0,c=0;else{let g=o-l;switch(c=m<=.5?g/(o+l):g/(2-o-l),o){case n:a=(s-r)/g+(s<r?6:0);break;case s:a=(r-n)/g+2;break;case r:a=(n-s)/g+4;break}a/=6}return e.h=a,e.s=c,e.l=m,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace($i.copy(this),t),e.r=$i.r,e.g=$i.g,e.b=$i.b,e}getStyle(e=Rs){Cn.workingToColorSpace($i.copy(this),e);let t=$i.r,n=$i.g,s=$i.b;return e!==Rs?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(Xo),Ys.s===0&&(Ys.h=Xo.h),Xo.s===0&&(Xo.h=Ys.h);let n=Rd(Ys.h,Xo.h,t),s=Rd(Ys.s,Xo.s,t),r=Rd(Ys.l,Xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$i=new Bn;Bn.NAMES=Ig;var jo=class extends mr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$s=new fe,Vr=new fe,Od=new fe,Wr=new fe,Xa=new fe,Ya=new fe,Um=new fe,Bd=new fe,kd=new fe,zd=new fe,Hd=new ti,Vd=new ti,Wd=new ti,ic=class i{constructor(e=new fe,t=new fe,n=new fe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$s.subVectors(e,t),s.cross($s);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$s.subVectors(s,t),Vr.subVectors(n,t),Od.subVectors(e,t);let o=$s.dot($s),l=$s.dot(Vr),a=$s.dot(Od),c=Vr.dot(Vr),m=Vr.dot(Od),g=o*c-l*l;if(g===0)return r.set(0,0,0),null;let u=1/g,x=(c*a-l*m)*u,y=(o*m-l*a)*u;return r.set(1-x-y,y,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wr)===null?!1:Wr.x>=0&&Wr.y>=0&&Wr.x+Wr.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,Wr)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Wr.x),a.addScaledVector(o,Wr.y),a.addScaledVector(l,Wr.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hd.setScalar(0),Vd.setScalar(0),Wd.setScalar(0),Hd.fromBufferAttribute(e,t),Vd.fromBufferAttribute(e,n),Wd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hd,r.x),o.addScaledVector(Vd,r.y),o.addScaledVector(Wd,r.z),o}static isFrontFacing(e,t,n,s){return $s.subVectors(n,t),Vr.subVectors(e,t),$s.cross(Vr).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $s.subVectors(this.c,this.b),Vr.subVectors(this.a,this.b),$s.cross(Vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Xa.subVectors(s,n),Ya.subVectors(r,n),Bd.subVectors(e,n);let a=Xa.dot(Bd),c=Ya.dot(Bd);if(a<=0&&c<=0)return t.copy(n);kd.subVectors(e,s);let m=Xa.dot(kd),g=Ya.dot(kd);if(m>=0&&g<=m)return t.copy(s);let u=a*g-m*c;if(u<=0&&a>=0&&m<=0&&a-m>0)return o=a/(a-m),t.copy(n).addScaledVector(Xa,o);zd.subVectors(e,r);let x=Xa.dot(zd),y=Ya.dot(zd);if(y>=0&&x<=y)return t.copy(r);let M=x*c-a*y;if(M<=0&&c>=0&&y<=0)return l=c/(c-y),t.copy(n).addScaledVector(Ya,l);let d=m*y-x*g;if(d<=0&&g-m>=0&&x-y>=0)return Um.subVectors(r,s),l=(g-m)/(g-m+(x-y)),t.copy(s).addScaledVector(Um,l);let f=1/(d+M+u);return o=M*f,l=u*f,t.copy(n).addScaledVector(Xa,o).addScaledVector(Ya,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gr=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Js.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Js.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Js.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Js):Js.fromBufferAttribute(r,o),Js.applyMatrix4(e.matrixWorld),this.expandByPoint(Js);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wu.copy(n.boundingBox)),wu.applyMatrix4(e.matrixWorld),this.union(wu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Js),Js.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yl),Eu.subVectors(this.max,Yl),$a.subVectors(e.a,Yl),Ja.subVectors(e.b,Yl),Za.subVectors(e.c,Yl),!Gd(Cy,$a,Ja,Za,Eu)))return!1;ao.subVectors(Ja,$a),lo.subVectors(Za,Ja),Yo.subVectors($a,Za);let t=[0,-ao.z,ao.y,0,-lo.z,lo.y,0,-Yo.z,Yo.y,ao.z,0,-ao.x,lo.z,0,-lo.x,Yo.z,0,-Yo.x,-ao.y,ao.x,0,-lo.y,lo.x,0,-Yo.y,Yo.x,0];return Gd(t,$a,Ja,Za,Eu)?(Tu.crossVectors(ao,lo),t=[Tu.x,Tu.y,Tu.z],Gd(t,$a,Ja,Za,Eu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Js).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Js).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gr=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],Js=new fe,wu=new gr,$a=new fe,Ja=new fe,Za=new fe,ao=new fe,lo=new fe,Yo=new fe,Yl=new fe,Eu=new fe,Tu=new fe,$o=new fe,Cy=[1,0,0,0,1,0,0,0,1];function Gd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$o.fromArray(i,r);let l=s.x*Math.abs($o.x)+s.y*Math.abs($o.y)+s.z*Math.abs($o.z),a=e.dot($o),c=t.dot($o),m=n.dot($o);if(Math.max(-Math.max(a,c,m),Math.min(a,c,m))>l)return!1}return!0}var Ei=new fe,Au=new Sn,Iy=0,Xn=class extends pr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eg,this.updateRanges=[],this.gpuType=Ps,this.version=0,this._normalizationScale=e!==void 0?Ip(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Au.fromBufferAttribute(this,t),Au.applyMatrix3(e),this.setXY(t,Au.x,Au.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix3(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yy(e,this.array)}};var sc=class extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rc=class extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yi=class extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Py=new gr,$l=new fe,qd=new fe,ho=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Py.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$l.subVectors(e,this.center);let t=$l.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($l,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($l.copy(e.center).add(qd)),this.expandByPoint($l.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ly=0,Os=new Mn,Xd=new mr,Ka=new fe,As=new gr,Jl=new gr,cr=new fe,Ru=new fe,Cu=new fe,pi=class i extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=Ac(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dy(e)?rc:sc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Os.makeRotationFromQuaternion(e),this.applyMatrix4(Os),this}rotateX(e){return Os.makeRotationX(e),this.applyMatrix4(Os),this}rotateY(e){return Os.makeRotationY(e),this.applyMatrix4(Os),this}rotateZ(e){return Os.makeRotationZ(e),this.applyMatrix4(Os),this}translate(e,t,n){return Os.makeTranslation(e,t,n),this.applyMatrix4(Os),this}scale(e,t,n){return Os.makeScale(e,t,n),this.applyMatrix4(Os),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ka).negate(),this.translate(Ka.x,Ka.y,Ka.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yi(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){hn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];As.setFromBufferAttribute(r),this.morphTargetsRelative?(Ru.addVectors(this.boundingBox.min,As.min),Cu.addVectors(this.boundingBox.max,As.max),this.boundingBox.expandByPoint(Ru),this.boundingBox.expandByPoint(Cu)):(this.boundingBox.expandByPoint(As.min),this.boundingBox.expandByPoint(As.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&hn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){hn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let n=this.boundingSphere.center;if(As.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];Jl.setFromBufferAttribute(l),this.morphTargetsRelative?(Ru.addVectors(As.min,Jl.min),Cu.addVectors(As.max,Jl.max),As.expandByPoint(Ru),As.expandByPoint(Cu)):(As.expandByPoint(Jl.min),As.expandByPoint(Jl.max))}As.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cr.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cr));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,m=l.count;c<m;c++)cr.fromBufferAttribute(l,c),a&&(Ka.fromBufferAttribute(e,c),cr.add(Ka)),s=Math.max(s,n.distanceToSquared(cr))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&hn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){hn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new fe,a[A]=new fe;let m=new fe,g=new fe,u=new fe,x=new Sn,y=new Sn,M=new Sn,d=new fe,f=new fe;function b(A,I,k){c[A]=c[I]=c[k]=1,m.fromBufferAttribute(n,A),g.fromBufferAttribute(n,I),u.fromBufferAttribute(n,k),x.fromBufferAttribute(r,A),y.fromBufferAttribute(r,I),M.fromBufferAttribute(r,k),g.sub(m),u.sub(m),y.sub(x),M.sub(x);let X=1/(y.x*M.y-M.x*y.y);isFinite(X)&&(d.copy(g).multiplyScalar(M.y).addScaledVector(u,-y.y).multiplyScalar(X),f.copy(u).multiplyScalar(y.x).addScaledVector(g,-M.x).multiplyScalar(X),l[A].add(d),l[I].add(d),l[k].add(d),a[A].add(f),a[I].add(f),a[k].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,I=S.length;A<I;++A){let k=S[A],X=k.start,U=k.count;for(let W=X,N=Math.min(e.count,X+U);W<N;W+=3)b(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let v=new fe,T=new fe,_=new fe,h=new fe;function E(A){_.fromBufferAttribute(s,A),h.copy(_);let I=l[A];v.copy(I),v.sub(_.multiplyScalar(_.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(h.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(h,v).normalize()),T.crossVectors(h,I);let X=T.dot(a[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,X)}for(let A=0,I=n.count;A<I;++A)c[A]&&E(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,x=n.count;u<x;u++)n.setXYZ(u,0,0,0);let s=new fe,r=new fe,o=new fe,l=new fe,a=new fe,c=new fe,m=new fe,g=new fe;if(e)for(let u=0,x=e.count;u<x;u+=3){let y=e.getX(u+0),M=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,d),m.subVectors(o,r),g.subVectors(s,r),m.cross(g),l.fromBufferAttribute(n,y),a.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),l.add(m),a.add(m),c.add(m),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,x=t.count;u<x;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),m.subVectors(o,r),g.subVectors(s,r),m.cross(g),n.setXYZ(u+0,m.x,m.y,m.z),n.setXYZ(u+1,m.x,m.y,m.z),n.setXYZ(u+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cr.fromBufferAttribute(e,t),cr.normalize(),e.setXYZ(t,cr.x,cr.y,cr.z)}toNonIndexed(){function e(l,a){let c=l.array,m=l.itemSize,g=l.normalized,u=new c.constructor(a.length*m),x=0,y=0;for(let M=0,d=a.length;M<d;M++){l.isInterleavedBufferAttribute?x=a[M]*l.data.stride+l.offset:x=a[M]*m;for(let f=0;f<m;f++)u[y++]=c[x++]}return new Xn(u,m,g)}if(this.index===null)return pn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let m=0,g=c.length;m<g;m++){let u=c[m],x=e(u,n);a.push(x)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],m=[];for(let g=0,u=c.length;g<u;g++){let x=c[g];m.push(x.toJSON(e.data))}m.length>0&&(s[a]=m,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let m=s[c];this.setAttribute(c,m.clone(t))}let r=e.morphAttributes;for(let c in r){let m=[],g=r[c];for(let u=0,x=g.length;u<x;u++)m.push(g[u].clone(t));this.morphAttributes[c]=m}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,m=o.length;c<m;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yd=new fe,Dy=new fe,Ny=new yn,Zs=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yd.subVectors(n,t).cross(Dy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Yd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ny.getNormalMatrix(e),s=this.coplanarPoint(Yd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Uy=0,Qo=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Ac(),this.name="",this.type="Material",this.blending=dl,this.side=go,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=op,this.blendDst=ap,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bn(0,0,0),this.blendAlpha=0,this.depthFunc=sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ju,this.stencilZFail=Ju,this.stencilZPass=Ju,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pn(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pn(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Sn().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Sn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var qr=new fe,$d=new fe,Iu=new fe,Pu=new fe,uh=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qr.copy(this.origin).addScaledVector(this.direction,t),qr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$d.copy(e).add(t).multiplyScalar(.5),Iu.copy(t).sub(e).normalize(),Pu.copy(this.origin).sub($d);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Iu),l=Pu.dot(this.direction),a=-Pu.dot(Iu),c=Pu.lengthSq(),m=Math.abs(1-o*o),g,u,x,y;if(m>0)if(g=o*a-l,u=o*l-a,y=r*m,g>=0)if(u>=-y)if(u<=y){let M=1/m;g*=M,u*=M,x=g*(g+o*u+2*l)+u*(o*g+u+2*a)+c}else u=r,g=Math.max(0,-(o*u+l)),x=-g*g+u*(u+2*a)+c;else u=-r,g=Math.max(0,-(o*u+l)),x=-g*g+u*(u+2*a)+c;else u<=-y?(g=Math.max(0,-(-o*r+l)),u=g>0?-r:Math.min(Math.max(-r,-a),r),x=-g*g+u*(u+2*a)+c):u<=y?(g=0,u=Math.min(Math.max(-r,-a),r),x=u*(u+2*a)+c):(g=Math.max(0,-(o*r+l)),u=g>0?r:Math.min(Math.max(-r,-a),r),x=-g*g+u*(u+2*a)+c);else u=o>0?-r:r,g=Math.max(0,-(o*u+l)),x=-g*g+u*(u+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy($d).addScaledVector(Iu,u),x}intersectSphere(e,t){if(e.radius<0)return null;qr.subVectors(e.center,this.origin);let n=qr.dot(this.direction),s=qr.dot(qr)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),m>=0?(r=(e.min.y-u.y)*m,o=(e.max.y-u.y)*m):(r=(e.max.y-u.y)*m,o=(e.min.y-u.y)*m),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(l=(e.min.z-u.z)*g,a=(e.max.z-u.z)*g):(l=(e.max.z-u.z)*g,a=(e.min.z-u.z)*g),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qr)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,m=l.z,g=e.x-o.x,u=e.y-o.y,x=e.z-o.z,y=t.x-o.x,M=t.y-o.y,d=t.z-o.z,f=n.x-o.x,b=n.y-o.y,S=n.z-o.z,v=Math.abs(a),T=Math.abs(c),_=Math.abs(m),h,E,A,I,k,X,U,W,N,B,z,G;if(v>=T&&v>=_?(A=a,X=g,N=y,G=f,a>=0?(h=c,E=m,I=u,k=x,U=M,W=d,B=b,z=S):(h=m,E=c,I=x,k=u,U=d,W=M,B=S,z=b)):T>=_?(A=c,X=u,N=M,G=b,c>=0?(h=m,E=a,I=x,k=g,U=d,W=y,B=S,z=f):(h=a,E=m,I=g,k=x,U=y,W=d,B=f,z=S)):(A=m,X=x,N=d,G=S,m>=0?(h=a,E=c,I=g,k=u,U=y,W=M,B=f,z=b):(h=c,E=a,I=u,k=g,U=M,W=y,B=b,z=f)),A===0)return null;let F=h/A,L=E/A,Y=1/A,de=I-F*X,Z=k-L*X,V=U-F*N,le=W-L*N,he=B-F*G,Re=z-L*G,K=he*le-Re*V,Se=de*Re-Z*he,ge=V*Z-le*de;if(s){if(K<0||Se<0||ge<0)return null}else if((K<0||Se<0||ge<0)&&(K>0||Se>0||ge>0))return null;let ae=K+Se+ge;if(ae===0)return null;let Ne=Y*(K*X+Se*N+ge*G);return(ae>0?Ne<0:Ne>0)?null:this.at(Ne/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hh=class extends Qo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fm=new Mn,Jo=new uh,Lu=new ho,Om=new fe,Du=new fe,Nu=new fe,Uu=new fe,Bm=new fe,km=new fe,zm=new fe,Fu=new Sn,Ou=new Sn,Bu=new Sn,Jd=new ti,ku=new ti,Hm=new fe,zu=new fe,mt=class extends mr{constructor(e=new pi,t=new hh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){ku.setScalar(0);for(let c=0,m=o.length;c<m;c++){let g=a[c];g!==0&&(Jd.fromBufferAttribute(o[c],t),l?ku.addScaledVector(Jd,g):ku.addScaledVector(Jd.sub(n),g))}n.add(ku)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lu.copy(n.boundingSphere),Lu.applyMatrix4(r),Jo.copy(e.ray).recast(e.near),!(Lu.containsPoint(Jo.origin)===!1&&(Jo.intersectSphere(Lu,Om)===null||Jo.origin.distanceToSquared(Om)>(e.far-e.near)**2))&&(Fm.copy(r).invert(),Jo.copy(e.ray).applyMatrix4(Fm),!(n.boundingBox!==null&&Jo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jo)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,g=r.attributes.normal,u=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,M=u.length;y<M;y++){let d=u[y],f=o[d.materialIndex],b=Math.max(d.start,x.start),S=Math.min(l.count,Math.min(d.start+d.count,x.start+x.count));for(let v=b,T=S;v<T;v+=3){let _=l.getX(v),h=l.getX(v+1),E=l.getX(v+2);s=Hu(this,f,e,n,c,m,g,_,h,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),M=Math.min(l.count,x.start+x.count);for(let d=y,f=M;d<f;d+=3){let b=l.getX(d),S=l.getX(d+1),v=l.getX(d+2);s=Hu(this,o,e,n,c,m,g,b,S,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let y=0,M=u.length;y<M;y++){let d=u[y],f=o[d.materialIndex],b=Math.max(d.start,x.start),S=Math.min(a.count,Math.min(d.start+d.count,x.start+x.count));for(let v=b,T=S;v<T;v+=3){let _=v,h=v+1,E=v+2;s=Hu(this,f,e,n,c,m,g,_,h,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),M=Math.min(a.count,x.start+x.count);for(let d=y,f=M;d<f;d+=3){let b=d,S=d+1,v=d+2;s=Hu(this,o,e,n,c,m,g,b,S,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Fy(i,e,t,n,s,r,o,l){let a;if(e.side===ki?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===go,l),a===null)return null;zu.copy(l),zu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zu);return c<t.near||c>t.far?null:{distance:c,point:zu.clone(),object:i}}function Hu(i,e,t,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Du),i.getVertexAttribute("position",a,Nu),i.getVertexAttribute("position",c,Uu);let m=Fy(i,e,t,n,Du,Nu,Uu,Hm);if(m){let g=new fe;ic.getBarycoord(Hm,Du,Nu,Uu,g),s&&(i.getVertexAttribute("uv",l,Fu),i.getVertexAttribute("uv",a,Ou),i.getVertexAttribute("uv",c,Bu),m.uv=new Sn().addScaledVector(Fu,g.x).addScaledVector(Ou,g.y).addScaledVector(Bu,g.z)),r&&(i.getVertexAttribute("uv1",l,Fu),i.getVertexAttribute("uv1",a,Ou),i.getVertexAttribute("uv1",c,Bu),m.uv1=new Sn().addScaledVector(Fu,g.x).addScaledVector(Ou,g.y).addScaledVector(Bu,g.z)),o&&(i.getVertexAttribute("normal",l,Bm),i.getVertexAttribute("normal",a,km),i.getVertexAttribute("normal",c,zm),m.normal=new fe().addScaledVector(Bm,g.x).addScaledVector(km,g.y).addScaledVector(zm,g.z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let u={a:l,b:a,c,normal:new fe,materialIndex:0};ic.getNormal(Du,Nu,Uu,u.normal),m.face=u,m.barycoord=g}return m}var Ks=class extends rs{constructor(e=null,t=1,n=1,s,r,o,l,a,c=si,m=si,g,u){super(null,o,l,a,c,m,s,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends Xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ja=new Mn,Vm=new Mn,Vu=[],Wm=new gr,Oy=new Mn,Zl=new mt,Kl=new ho,Bi=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ja),Wm.copy(e.boundingBox).applyMatrix4(ja),this.boundingBox.union(Wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ja),Kl.copy(e.boundingSphere).applyMatrix4(ja),this.boundingSphere.union(Kl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zl.geometry=this.geometry,Zl.material=this.material,Zl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kl.copy(this.boundingSphere),Kl.applyMatrix4(n),e.ray.intersectsSphere(Kl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ja),Vm.multiplyMatrices(n,ja),Zl.matrixWorld=Vm,Zl.raycast(e,Vu);for(let o=0,l=Vu.length;o<l;o++){let a=Vu[o];a.instanceId=r,a.object=this,t.push(a)}Vu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,Oh,Ps));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zo=new ho,By=new Sn(.5,.5),Wu=new fe,ta=class{constructor(e=new Zs,t=new Zs,n=new Zs,s=new Zs,r=new Zs,o=new Zs){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bs,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],m=r[4],g=r[5],u=r[6],x=r[7],y=r[8],M=r[9],d=r[10],f=r[11],b=r[12],S=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,x-m,f-y,T-b).normalize(),s[1].setComponents(c+o,x+m,f+y,T+b).normalize(),s[2].setComponents(c+l,x+g,f+M,T+S).normalize(),s[3].setComponents(c-l,x-g,f-M,T-S).normalize(),n)s[4].setComponents(a,u,d,v).normalize(),s[5].setComponents(c-a,x-u,f-d,T-v).normalize();else if(s[4].setComponents(c-a,x-u,f-d,T-v).normalize(),t===Bs)s[5].setComponents(c+a,x+u,f+d,T+v).normalize();else if(t===ec)s[5].setComponents(a,u,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zo)}intersectsSprite(e){Zo.center.set(0,0,0);let t=By.distanceTo(e.center);return Zo.radius=.7071067811865476+t,Zo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wu.x=s.normal.x>0?e.max.x:e.min.x,Wu.y=s.normal.y>0?e.max.y:e.min.y,Wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gm=new Mn,fh=class i{constructor(){this.coordinateSystem=Bs,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ta),n[s].setFromProjectionMatrix(Gm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ta),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oc=class extends rs{constructor(e=[],t=$r,n,s,r,o,l,a,c,m){super(e,t,n,s,r,o,l,a,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Yr=class extends rs{constructor(e,t,n=js,s,r,o,l=si,a=si,c,m=dr,g=1){if(m!==dr&&m!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,s,r,o,l,a,m,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ac=class extends Yr{constructor(e,t=js,n=$r,s,r,o=si,l=si,a,c=dr){let m={width:e,height:e,depth:1},g=[m,m,m,m,m,m];super(e,e,t,n,s,r,o,l,a,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lc=class extends rs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cl=class i extends pi{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],m=[],g=[],u=0,x=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,s,o,2),y("x","z","y",1,-1,e,n,-t,s,o,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new yi(c,3)),this.setAttribute("normal",new yi(m,3)),this.setAttribute("uv",new yi(g,2));function y(M,d,f,b,S,v,T,_,h,E,A){let I=v/h,k=T/E,X=v/2,U=T/2,W=_/2,N=h+1,B=E+1,z=0,G=0,F=new fe;for(let L=0;L<B;L++){let Y=L*k-U;for(let de=0;de<N;de++){let Z=de*I-X;F[M]=Z*b,F[d]=Y*S,F[f]=W,c.push(F.x,F.y,F.z),F[M]=0,F[d]=0,F[f]=_>0?1:-1,m.push(F.x,F.y,F.z),g.push(de/h),g.push(1-L/E),z+=1}}for(let L=0;L<E;L++)for(let Y=0;Y<h;Y++){let de=u+Y+N*L,Z=u+Y+N*(L+1),V=u+(Y+1)+N*(L+1),le=u+(Y+1)+N*L;a.push(de,Z,le),a.push(Z,V,le),G+=6}l.addGroup(x,G,A),x+=G,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cc=class i extends pi{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new fe,m=new Sn;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let g=0,u=3;g<=t;g++,u+=3){let x=n+g/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),m.x=(o[u]/e+1)/2,m.y=(o[u+1]/e+1)/2,a.push(m.x,m.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new yi(o,3)),this.setAttribute("normal",new yi(l,3)),this.setAttribute("uv",new yi(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var dh=class i extends pi{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),m(),this.setAttribute("position",new yi(r,3)),this.setAttribute("normal",new yi(r.slice(),3)),this.setAttribute("uv",new yi(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let S=new fe,v=new fe,T=new fe;for(let _=0;_<t.length;_+=3)x(t[_+0],S),x(t[_+1],v),x(t[_+2],T),a(S,v,T,b)}function a(b,S,v,T){let _=T+1,h=[];for(let E=0;E<=_;E++){h[E]=[];let A=b.clone().lerp(v,E/_),I=S.clone().lerp(v,E/_),k=_-E;for(let X=0;X<=k;X++)X===0&&E===_?h[E][X]=A:h[E][X]=A.clone().lerp(I,X/k)}for(let E=0;E<_;E++)for(let A=0;A<2*(_-E)-1;A++){let I=Math.floor(A/2);A%2===0?(u(h[E][I+1]),u(h[E+1][I]),u(h[E][I])):(u(h[E][I+1]),u(h[E+1][I+1]),u(h[E+1][I]))}}function c(b){let S=new fe;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(b),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function m(){let b=new fe;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let v=d(b)/2/Math.PI+.5,T=f(b)/Math.PI+.5;o.push(v,1-T)}y(),g()}function g(){for(let b=0;b<o.length;b+=6){let S=o[b+0],v=o[b+2],T=o[b+4],_=Math.max(S,v,T),h=Math.min(S,v,T);_>.9&&h<.1&&(S<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function x(b,S){let v=b*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function y(){let b=new fe,S=new fe,v=new fe,T=new fe,_=new Sn,h=new Sn,E=new Sn;for(let A=0,I=0;A<r.length;A+=9,I+=6){b.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),_.set(o[I+0],o[I+1]),h.set(o[I+2],o[I+3]),E.set(o[I+4],o[I+5]),T.copy(b).add(S).add(v).divideScalar(3);let k=d(T);M(_,I+0,b,k),M(h,I+2,S,k),M(E,I+4,v,k)}}function M(b,S,v,T){T<0&&b.x===1&&(o[S]=b.x-1),v.x===0&&v.z===0&&(o[S]=T/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var uc=class i extends dh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var hi=class i extends pi{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,m=a+1,g=e/l,u=t/a,x=[],y=[],M=[],d=[];for(let f=0;f<m;f++){let b=f*u-o;for(let S=0;S<c;S++){let v=S*g-r;y.push(v,-b,0),M.push(0,0,1),d.push(S/l),d.push(1-f/a)}}for(let f=0;f<a;f++)for(let b=0;b<l;b++){let S=b+c*f,v=b+c*(f+1),T=b+1+c*(f+1),_=b+1+c*f;x.push(S,v,_),x.push(v,T,_)}this.setIndex(x),this.setAttribute("position",new yi(y,3)),this.setAttribute("normal",new yi(M,3)),this.setAttribute("uv",new yi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hc=class i extends pi{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,m=[],g=new fe,u=new fe,x=[],y=[],M=[],d=[];for(let f=0;f<=n;f++){let b=[],S=f/n,v=o+S*l,T=e*Math.cos(v),_=Math.sqrt(e*e-T*T),h=0;f===0&&o===0?h=.5/t:f===n&&a===Math.PI&&(h=-.5/t);for(let E=0;E<=t;E++){let A=E/t,I=s+A*r;g.x=-_*Math.cos(I),g.y=T,g.z=_*Math.sin(I),y.push(g.x,g.y,g.z),u.copy(g).normalize(),M.push(u.x,u.y,u.z),d.push(A+h,1-S),b.push(c++)}m.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let S=m[f][b+1],v=m[f][b],T=m[f+1][b],_=m[f+1][b+1];(f!==0||o>0)&&x.push(S,v,_),(f!==n-1||a<Math.PI)&&x.push(v,T,_)}this.setIndex(x),this.setAttribute("position",new yi(y,3)),this.setAttribute("normal",new yi(M,3)),this.setAttribute("uv",new yi(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ra(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qm(s))s.isRenderTargetTexture?(pn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qm(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zi(i){let e={};for(let t=0;t<i.length;t++){let n=ra(i[t]);for(let s in n)e[s]=n[s]}return e}function qm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ky(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Cn.workingColorSpace}var Pg={clone:ra,merge:Zi},zy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Qo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zy,this.fragmentShader=Hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ra(e.uniforms),this.uniformsGroups=ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Bn().setHex(s.value);break;case"v2":this.uniforms[n].value=new Sn().fromArray(s.value);break;case"v3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ti().fromArray(s.value);break;case"m3":this.uniforms[n].value=new yn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ph=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mh=class extends Qo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends Qo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fo=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xh=class extends fo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kd,endingEnd:Kd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case jd:r=e,l=2*t-n;break;case Qd:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case jd:o=e,a=2*n-t;break;case Qd:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,m=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,m=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,x=this._weightNext,y=(n-t)/(s-t),M=y*y,d=M*y,f=-u*d+2*u*M-u*y,b=(1+u)*d+(-1.5-2*u)*M+(-.5+u)*y+1,S=(-1-x)*d+(1.5+x)*M+.5*y,v=x*d-x*M;for(let T=0;T!==l;++T)r[T]=f*o[m+T]+b*o[c+T]+S*o[a+T]+v*o[g+T];return r}},yh=class extends fo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,m=(n-t)/(s-t),g=1-m;for(let u=0;u!==l;++u)r[u]=o[c+u]*g+o[a+u]*m;return r}},vh=class extends fo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_h=class extends fo{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,m=this.inTangents,g=this.outTangents;if(!m||!g){let y=(n-t)/(s-t),M=1-y;for(let d=0;d!==l;++d)r[d]=o[c+d]*M+o[a+d]*y;return r}let u=l*2,x=e-1;for(let y=0;y!==l;++y){let M=o[c+y],d=o[a+y],f=x*u+y*2,b=g[f],S=g[f+1],v=e*u+y*2,T=m[v],_=m[v+1],h=Wy(n,t,b,T,s);r[y]=Lg(h,M,S,_,d)}return r}};function Lg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wy(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Lg(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Vy(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Cs=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Gu(e.settings)&&(n.settings={inTangents:Qa(e.settings.inTangents,Array),outTangents:Qa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _h(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jl:t=this.InterpolantFactoryMethodDiscrete;break;case rh:t=this.InterpolantFactoryMethodLinear;break;case $u:t=this.InterpolantFactoryMethodSmooth;break;case Zd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pn("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jl;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return $u;case this.InterpolantFactoryMethodBezier:return Zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Gu(this.settings)&&(Xm(this.settings.inTangents,e),Xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Gu(this.settings)&&(Ym(this.settings.inTangents,e),Ym(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(hn("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(hn("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){hn("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){hn("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&my(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){hn("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$u,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],m=e[l+1];if(c!==m&&(l!==1||c!==e[0]))if(s)a=!0;else{let g=l*n,u=g-n,x=g+n;for(let y=0;y!==n;++y){let M=t[g+y];if(M!==t[u+y]||M!==t[x+y]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let g=l*n,u=o*n;for(let x=0;x!==n;++x)t[u+x]=t[g+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Gu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ym(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cs.prototype.ValueTypeName="";Cs.prototype.TimeBufferType=Float32Array;Cs.prototype.ValueBufferType=Float32Array;Cs.prototype.DefaultInterpolation=rh;var po=class extends Cs{constructor(e,t,n){super(e,t,n)}};po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=jl;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}};bh.prototype.ValueTypeName="color";var Sh=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}};Sh.prototype.ValueTypeName="number";var Mh=class extends fo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let m=c+l;c!==m;c+=4)oi.slerpFlat(r,0,o,c-l,o,c,a);return r}},fc=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Cs{constructor(e,t,n){super(e,t,n)}};mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=jl;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}};wh.prototype.ValueTypeName="vector";var Zu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($m(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$m(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $m(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Eh=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){l++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,l),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),a?a(m):m},this.setURLModifier=function(m){return a=m,this},this.addHandler=function(m,g){return c.push(m,g),this},this.removeHandler=function(m){let g=c.indexOf(m);return g!==-1&&c.splice(g,2),this},this.getHandler=function(m){for(let g=0,u=c.length;g<u;g+=2){let x=c[g],y=c[g+1];if(x.global&&(x.lastIndex=0),x.test(m))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new Eh,ul=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var el=new WeakMap,Th=class extends ul{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=el.get(o);g===void 0&&(g=[],el.set(o,g)),g.push({onLoad:t,onError:s})}return o}let l=rl("img");function a(){m(),t&&t(this);let g=el.get(this)||[];for(let u=0;u<g.length;u++){let x=g[u];x.onLoad&&x.onLoad(this)}el.delete(this),r.manager.itemEnd(e)}function c(g){m(),s&&s(g),Zu.remove(`image:${e}`);let u=el.get(this)||[];for(let x=0;x<u.length;x++){let y=u[x];y.onError&&y.onError(g)}el.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function m(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Zu.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var dc=class extends ul{constructor(e){super(e)}load(e,t,n,s){let r=new rs,o=new Th(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var qu=new fe,Xu=new oi,ur=new fe,pc=class extends mr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=Bs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qu,Xu,ur),ur.x===1&&ur.y===1&&ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Xu,ur.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qu,Xu,ur),ur.x===1&&ur.y===1&&ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Xu,ur.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},co=new fe,Jm=new Sn,Zm=new Sn,Oi=class extends pc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ad*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oh*2*Math.atan(Math.tan(Ad*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){co.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(co.x,co.y).multiplyScalar(-e/co.z),co.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(co.x,co.y).multiplyScalar(-e/co.z)}getViewSize(e,t){return this.getViewBounds(e,Jm,Zm),t.subVectors(Zm,Jm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ad*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ah=class extends pc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=m*this.view.offsetY,a=l-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var mc=class extends pi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tl=-90,nl=1,hl=class extends mr{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oi(tl,nl,e,t);s.layers=this.layers,this.add(s);let r=new Oi(tl,nl,e,t);r.layers=this.layers,this.add(r);let o=new Oi(tl,nl,e,t);o.layers=this.layers,this.add(o);let l=new Oi(tl,nl,e,t);l.layers=this.layers,this.add(l);let a=new Oi(tl,nl,e,t);a.layers=this.layers,this.add(a);let c=new Oi(tl,nl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===Bs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===ec)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,m]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(g,u,x),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Rh=class extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lp="\\[\\]\\.:\\/",Gy=new RegExp("["+Lp+"]","g"),Dp="[^"+Lp+"]",qy="[^"+Lp.replace("\\.","")+"]",Xy=/((?:WC+[\/:])*)/.source.replace("WC",Dp),Yy=/(WCOD+)?/.source.replace("WCOD",qy),$y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dp),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dp),Zy=new RegExp("^"+Xy+Yy+$y+Jy+"$"),Ky=["material","materials","bones","map"],Yu=["__proto__","constructor","prototype"],ep=class{constructor(e,t,n){let s=n||ri.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ri=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(e){let t=Zy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ky.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pn("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yu.includes(n)||Yu.includes(t.objectIndex)||Yu.includes(s)||Yu.includes(r)){hn("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){hn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){hn("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){hn("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===c){c=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){hn("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){hn("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){hn("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){hn("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;hn("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){hn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){hn("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){hn("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ri.Composite=ep;ri.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ri.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ri.prototype.GetterByBindingType=[ri.prototype._getValue_direct,ri.prototype._getValue_array,ri.prototype._getValue_arrayElement,ri.prototype._getValue_toArray];ri.prototype.SetterByBindingTypeAndVersioning=[[ri.prototype._setValue_direct,ri.prototype._setValue_direct_setNeedsUpdate,ri.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_array,ri.prototype._setValue_array_setNeedsUpdate,ri.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_arrayElement,ri.prototype._setValue_arrayElement_setNeedsUpdate,ri.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ri.prototype._setValue_fromArray,ri.prototype._setValue_fromArray_setNeedsUpdate,ri.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kw=new Float32Array(1);var kp=class kp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};kp.prototype.isMatrix2=!0;var tp=kp;function Np(i,e,t,n){let s=jy(n);switch(t){case Sp:return i*e;case Oh:return i*e/s.components*s.byteLength;case Bh:return i*e/s.components*s.byteLength;case yo:return i*e*2/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case Mp:return i*e*3/s.components*s.byteLength;case as:return i*e*4/s.components*s.byteLength;case zh:return i*e*4/s.components*s.byteLength;case _c:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vh:case Gh:return Math.max(i,16)*Math.max(e,8)/4;case Hh:case Wh:return Math.max(i,8)*Math.max(e,8)/2;case qh:case Xh:case $h:case Jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yh:case wc:case Zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ef:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case of:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case af:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ff:case df:case pf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mf:case gf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ec:case xf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jy(i){switch(i){case Is:case yp:return{byteLength:1,components:1};case pl:case vp:case Qs:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case js:case Nh:case Ps:return{byteLength:4,components:1};case _p:case bp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tx(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ev(i){let e=new WeakMap;function t(a,c){let m=a.array,g=a.usage,u=m.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,m,g),a.onUploadCallback();let y;if(m instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=i.HALF_FLOAT;else if(m instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=i.SHORT;else if(m instanceof Uint32Array)y=i.UNSIGNED_INT;else if(m instanceof Int32Array)y=i.INT;else if(m instanceof Int8Array)y=i.BYTE;else if(m instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,m){let g=c.array,u=c.updateRanges;if(i.bindBuffer(m,a),u.length===0)i.bufferSubData(m,0,g);else{u.sort(s);let x=0;for(let y=1;y<u.length;y++){let M=u[x],d=u[y];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++x,u[x]=d)}u.length=x+1;for(let y=0,M=u.length;y<M;y++){let d=u[y];i.bufferSubData(m,d.start*g.BYTES_PER_ELEMENT,g,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let g=e.get(a);(!g||g.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let m=e.get(a);if(m===void 0)e.set(a,t(a,c));else if(m.version<a.version){if(m.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(m.buffer,a,c),m.version=a.version}}return{get:r,remove:o,update:l}}var tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nv=`#ifdef USE_ALPHAHASH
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
#endif`,iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pv=`#ifdef USE_IRIDESCENCE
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
#endif`,mv=`#ifdef USE_BUMPMAP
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Ev=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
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
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xv=`#ifdef USE_ANISOTROPY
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
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,jv=`uniform sampler2D dfgLUT;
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
}`,Qv=`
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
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
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,V_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tb=`uniform sampler2D t2D;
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform float backgroundBlurriness;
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
}`,sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`#include <common>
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
}`,ab=`#if DEPTH_PACKING == 3200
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
}`,lb=`#define DISTANCE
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
}`,cb=`#define DISTANCE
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`uniform float scale;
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
}`,db=`uniform vec3 diffuse;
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
}`,pb=`#include <common>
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
}`,mb=`uniform vec3 diffuse;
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
}`,gb=`#define LAMBERT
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
}`,xb=`#define LAMBERT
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
}`,yb=`#define MATCAP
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
}`,vb=`#define MATCAP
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
}`,_b=`#define NORMAL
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
}`,bb=`#define NORMAL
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
}`,Sb=`#define PHONG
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
}`,Mb=`#define PHONG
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
}`,wb=`#define STANDARD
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
}`,Eb=`#define STANDARD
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
}`,Tb=`#define TOON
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
}`,Ab=`#define TOON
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
}`,Rb=`uniform float size;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Ib=`#include <common>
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
}`,Pb=`uniform vec3 color;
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
}`,Lb=`uniform float rotation;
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
}`,Db=`uniform vec3 diffuse;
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
}`,En={alphahash_fragment:tv,alphahash_pars_fragment:nv,alphamap_fragment:iv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:ov,aomap_fragment:av,aomap_pars_fragment:lv,batching_pars_vertex:cv,batching_vertex:uv,begin_vertex:hv,beginnormal_vertex:fv,bsdfs:dv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:xv,clipping_planes_pars_vertex:yv,clipping_planes_vertex:vv,color_fragment:_v,color_pars_fragment:bv,color_pars_vertex:Sv,color_vertex:Mv,common:wv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Rv,emissivemap_pars_fragment:Cv,colorspace_fragment:Iv,colorspace_pars_fragment:Pv,envmap_fragment:Lv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Nv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:Xv,envmap_vertex:Fv,fog_vertex:Ov,fog_pars_vertex:Bv,fog_fragment:kv,fog_pars_fragment:zv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Gv,lights_pars_begin:qv,lights_toon_fragment:Yv,lights_toon_pars_fragment:$v,lights_phong_fragment:Jv,lights_phong_pars_fragment:Zv,lights_physical_fragment:Kv,lights_physical_pars_fragment:jv,lights_fragment_begin:Qv,lights_fragment_maps:e_,lights_fragment_end:t_,lightprobes_pars_fragment:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:o_,map_fragment:a_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:u_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:f_,morphinstance_vertex:d_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:y_,normal_fragment_maps:v_,normal_pars_fragment:__,normal_pars_vertex:b_,normal_vertex:S_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:I_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:D_,roughnessmap_fragment:N_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:k_,skinbase_vertex:z_,skinning_pars_vertex:H_,skinning_vertex:V_,skinnormal_vertex:W_,specularmap_fragment:G_,specularmap_pars_fragment:q_,tonemapping_fragment:X_,tonemapping_pars_fragment:Y_,transmission_fragment:$_,transmission_pars_fragment:J_,uv_pars_fragment:Z_,uv_pars_vertex:K_,uv_vertex:j_,worldpos_vertex:Q_,background_vert:eb,background_frag:tb,backgroundCube_vert:nb,backgroundCube_frag:ib,cube_vert:sb,cube_frag:rb,depth_vert:ob,depth_frag:ab,distance_vert:lb,distance_frag:cb,equirect_vert:ub,equirect_frag:hb,linedashed_vert:fb,linedashed_frag:db,meshbasic_vert:pb,meshbasic_frag:mb,meshlambert_vert:gb,meshlambert_frag:xb,meshmatcap_vert:yb,meshmatcap_frag:vb,meshnormal_vert:_b,meshnormal_frag:bb,meshphong_vert:Sb,meshphong_frag:Mb,meshphysical_vert:wb,meshphysical_frag:Eb,meshtoon_vert:Tb,meshtoon_frag:Ab,points_vert:Rb,points_frag:Cb,shadow_vert:Ib,shadow_frag:Pb,sprite_vert:Lb,sprite_frag:Db},Ic=class extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cl(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ki,blending:na});r.uniforms.tEquirect.value=t;let o=new mt(s,r),l=t.minFilter;return t.minFilter===vr&&(t.minFilter=vi),new hl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hl(1,10,null),this._boxMesh=new mt(new cl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$r||e.mapping===xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ug(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ng(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ug(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ng(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sf(i,e,t){return new Ic(i,{minFilter:vr,generateMipmaps:e,type:Qs,colorSpace:Ko,depthBuffer:t})}function gl(i,e,t){return new _i({name:i,uniforms:e,vertexShader:En.cube_vert,fragmentShader:t,side:ki,blending:na,depthTest:!1,depthWrite:!1})}function Ng(i){return gl(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ug(i){return gl(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nb=256,Fg=256,Ub=512,Vp=class{constructor(e){this._cubeMapGenerator=new bf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yf(6/r),16),Nb),l=Math.min(2*o,Fg),a=2/l,c=2/o,m=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Sf(o,!1,!1),n.texture.minFilter=vi);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fb());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(m*m),u.level.value=Math.log2(g.width/l),u.sourceSize.value=l,u.radius.value=o>16?Math.ceil(4*m/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$r||e.mapping===xo?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yf(s),Fg),Ub);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fb(){return gl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Bn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new Sn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new Bn(16777215)},opacity:{value:1},center:{value:new Sn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},Sr={basic:{uniforms:Zi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:En.meshbasic_vert,fragmentShader:En.meshbasic_frag},lambert:{uniforms:Zi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bn(0)},envMapIntensity:{value:1}}]),vertexShader:En.meshlambert_vert,fragmentShader:En.meshlambert_frag},phong:{uniforms:Zi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bn(0)},specular:{value:new Bn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:En.meshphong_vert,fragmentShader:En.meshphong_frag},standard:{uniforms:Zi([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Bn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:En.meshphysical_vert,fragmentShader:En.meshphysical_frag},toon:{uniforms:Zi([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Bn(0)}}]),vertexShader:En.meshtoon_vert,fragmentShader:En.meshtoon_frag},matcap:{uniforms:Zi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:En.meshmatcap_vert,fragmentShader:En.meshmatcap_frag},points:{uniforms:Zi([Ct.points,Ct.fog]),vertexShader:En.points_vert,fragmentShader:En.points_frag},dashed:{uniforms:Zi([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:En.linedashed_vert,fragmentShader:En.linedashed_frag},depth:{uniforms:Zi([Ct.common,Ct.displacementmap]),vertexShader:En.depth_vert,fragmentShader:En.depth_frag},normal:{uniforms:Zi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:En.meshnormal_vert,fragmentShader:En.meshnormal_frag},sprite:{uniforms:Zi([Ct.sprite,Ct.fog]),vertexShader:En.sprite_vert,fragmentShader:En.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:En.background_vert,fragmentShader:En.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:En.backgroundCube_vert,fragmentShader:En.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:En.cube_vert,fragmentShader:En.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:En.equirect_vert,fragmentShader:En.equirect_frag},distance:{uniforms:Zi([Ct.common,Ct.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:En.distance_vert,fragmentShader:En.distance_frag},shadow:{uniforms:Zi([Ct.lights,Ct.fog,{color:{value:new Bn(0)},opacity:{value:1}}]),vertexShader:En.shadow_vert,fragmentShader:En.shadow_frag}};Sr.physical={uniforms:Zi([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new Sn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new Bn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new Sn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new Bn(0)},specularColor:{value:new Bn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new Sn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:En.meshphysical_vert,fragmentShader:En.meshphysical_frag};var vf={r:0,b:0,g:0},Ob=new Mn,nx=new yn;nx.set(-1,0,0,0,1,0,0,0,1);function Bb(i,e,t,n,s,r){let o=new Bn(0),l=s===!0?0:1,a,c,m=null,g=0,u=null,x=new WeakMap,y=null;function M(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let h=_.mapping;(h===$r||h===xo||h===yc||h===vc)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=d(T):_=e.get(_)}return _}function d(T){let _=T.background,h=x.get(T);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(T,h));let E=T.backgroundBlurriness;if(h.texture!==_||h.version!==_.pmremVersion||h.blurriness!==E){let A=_.image;if(!(A&&(_.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;y===null&&(y=new Vp(i)),h.renderTarget=y.fromTexture(_,E,h.renderTarget),h.texture!==_&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),_.addEventListener("dispose",h.onTextureDispose),h.texture=_),h.version=_.pmremVersion,h.blurriness=E}return h.renderTarget.texture}function f(T){let _=!1,h=M(T);h===null?S(o,l):h&&h.isColor&&(S(h,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,_){let h=M(_);h&&h.isCubeTexture?(c===void 0&&(c=new mt(new cl(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:ra(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(_.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nx),c.material.toneMapped=Cn.getTransfer(h.colorSpace)!==Jn,(m!==h||g!==h.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,m=h,g=h.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(a===void 0&&(a=new mt(new hi(2,2),new _i({name:"BackgroundMaterial",uniforms:ra(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:go,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=h,a.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,a.material.toneMapped=Cn.getTransfer(h.colorSpace)!==Jn,h.matrixAutoUpdate===!0&&h.updateMatrix(),a.material.uniforms.uvTransform.value.copy(h.matrix),(m!==h||g!==h.version||u!==i.toneMapping)&&(a.material.needsUpdate=!0,m=h,g=h.version,u=i.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function S(T,_){T.getRGB(vf,Pp(i)),t.buffers.color.setClear(vf.r,vf.g,vf.b,_,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(T,_=1){o.set(T),l=_,S(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,S(o,l)},render:f,addToRenderList:b,dispose:v}}function kb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function l(k,X,U,W,N){let B=!1,z=g(k,W,U,X);r!==z&&(r=z,c(r.object)),B=x(k,W,U,N),B&&y(k,W,U,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(k,X,U,W),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function a(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function m(k){return i.deleteVertexArray(k)}function g(k,X,U,W){let N=W.wireframe===!0,B=n[X.id];B===void 0&&(B={},n[X.id]=B);let z=k.isInstancedMesh===!0?k.id:0,G=B[z];G===void 0&&(G={},B[z]=G);let F=G[U.id];F===void 0&&(F={},G[U.id]=F);let L=F[N];return L===void 0&&(L=u(a()),F[N]=L),L}function u(k){let X=[],U=[],W=[];for(let N=0;N<t;N++)X[N]=0,U[N]=0,W[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:U,attributeDivisors:W,object:k,attributes:{},index:null}}function x(k,X,U,W){let N=r.attributes,B=X.attributes,z=0,G=U.getAttributes();for(let F in G)if(G[F].location>=0){let Y=N[F],de=B[F];if(de===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(de=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(de=k.instanceColor)),Y===void 0||Y.attribute!==de||de&&Y.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==W}function y(k,X,U,W){let N={},B=X.attributes,z=0,G=U.getAttributes();for(let F in G)if(G[F].location>=0){let Y=B[F];Y===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor));let de={};de.attribute=Y,Y&&Y.data&&(de.data=Y.data),N[F]=de,z++}r.attributes=N,r.attributesNum=z,r.index=W}function M(){let k=r.newAttributes;for(let X=0,U=k.length;X<U;X++)k[X]=0}function d(k){f(k,0)}function f(k,X){let U=r.newAttributes,W=r.enabledAttributes,N=r.attributeDivisors;U[k]=1,W[k]===0&&(i.enableVertexAttribArray(k),W[k]=1),N[k]!==X&&(i.vertexAttribDivisor(k,X),N[k]=X)}function b(){let k=r.newAttributes,X=r.enabledAttributes;for(let U=0,W=X.length;U<W;U++)X[U]!==k[U]&&(i.disableVertexAttribArray(U),X[U]=0)}function S(k,X,U,W,N,B,z){z===!0?i.vertexAttribIPointer(k,X,U,N,B):i.vertexAttribPointer(k,X,U,W,N,B)}function v(k,X,U,W){M();let N=W.attributes,B=U.getAttributes(),z=X.defaultAttributeValues;for(let G in B){let F=B[G];if(F.location>=0){let L=N[G];if(L===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(L=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(L=k.instanceColor)),L!==void 0){let Y=L.normalized,de=L.itemSize,Z=e.get(L);if(Z===void 0)continue;let V=Z.buffer,le=Z.type,he=Z.bytesPerElement,Re=le===i.INT||le===i.UNSIGNED_INT||L.gpuType===Nh;if(L.isInterleavedBufferAttribute){let K=L.data,Se=K.isInterleavedBuffer===!0?K.stride:K.itemSize,ge=L.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)f(F.location+ae,K.meshPerAttribute);k.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ae=0;ae<F.locationSize;ae++)d(F.location+ae);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ae=0;ae<F.locationSize;ae++)S(F.location+ae,de/F.locationSize,le,Y,Se*he,(ge+de/F.locationSize*ae)*he,Re)}else{if(L.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)f(F.location+K,L.meshPerAttribute);k.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let K=0;K<F.locationSize;K++)d(F.location+K);i.bindBuffer(i.ARRAY_BUFFER,V);for(let K=0;K<F.locationSize;K++)S(F.location+K,de/F.locationSize,le,Y,de*he,de/F.locationSize*K*he,Re)}}else if(z!==void 0){let Y=z[G];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}b()}function T(){A();for(let k in n){let X=n[k];for(let U in X){let W=X[U];for(let N in W){let B=W[N];for(let z in B)m(B[z].object),delete B[z];delete W[N]}}delete n[k]}}function _(k){if(n[k.id]===void 0)return;let X=n[k.id];for(let U in X){let W=X[U];for(let N in W){let B=W[N];for(let z in B)m(B[z].object),delete B[z];delete W[N]}}delete n[k.id]}function h(k){for(let X in n){let U=n[X];for(let W in U){let N=U[W];if(N[k.id]===void 0)continue;let B=N[k.id];for(let z in B)m(B[z].object),delete B[z];delete N[k.id]}}}function E(k){for(let X in n){let U=n[X],W=k.isInstancedMesh===!0?k.id:0,N=U[W];if(N!==void 0){for(let B in N){let z=N[B];for(let G in z)m(z[G].object),delete z[G];delete N[B]}delete U[W],Object.keys(U).length===0&&delete n[X]}}}function A(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:E,releaseStatesOfProgram:h,initAttributes:M,enableAttribute:d,disableUnusedAttributes:b}}function zb(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,m){m!==0&&(i.drawArraysInstanced(n,a,c,m),t.update(c,n,m))}function l(a,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,m);let u=0;for(let x=0;x<m;x++)u+=c[x];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Hb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==as&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let E=h===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Is&&h!==Ps&&!E&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",m=a(c);m!==c&&(pn("WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&pn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&pn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,maxSamples:T,samples:_}}function Vb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zs,l=new yn,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let x=g.length!==0||u||n!==0||s;return s=u,n=g.length,x},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=m(g,u,0)},this.setState=function(g,u,x){let y=g.clippingPlanes,M=g.clipIntersection,d=g.clipShadows,f=i.get(g);if(!s||y===null||y.length===0||r&&!d)r?m(null):c();else{let b=r?0:n,S=b*4,v=f.clippingState||null;a.value=v,v=m(y,u,S,x);for(let T=0;T!==S;++T)v[T]=t[T];f.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(g,u,x,y){let M=g!==null?g.length:0,d=null;if(M!==0){if(d=a.value,y!==!0||d===null){let f=x+M*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(d===null||d.length<f)&&(d=new Float32Array(f));for(let S=0,v=x;S!==M;++S,v+=4)o.copy(g[S]).applyMatrix4(b,l),o.normal.toArray(d,v),d[v+3]=o.constant}a.value=d,a.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}var Og=256,Wb=3,Gb=20,ix=256,sx=16,qb=3,Xb=new fe,Yb=new Bn,Mf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Xb}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let g=a.autoClear,u=a.autoClearColor,x=a.autoClearDepth,y=a.autoClearStencil,M=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,M===null&&(e.background=a.getClearColor(Yb));let d=new hl(n,s,m);return d.position.copy(l),d.update(a,e),a.autoClear=g,a.autoClearColor=u,a.autoClearDepth=x,a.autoClearStencil=y,e.background=M,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Og,yf(e))}_fromTexture(e,t){e.mapping===$r||e.mapping===xo?this._setSize(e.image.length===0?Og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sf(e,!1,!1),n=Math.log2(e)-Wb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$b(),this._integrationMaterial=Jb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sx);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-qb)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=l>0?Math.log2(t)+.5*Math.log2(6/(ix*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function $b(){return gl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ix}u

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
	`)}function Jb(){return gl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sx}},`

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
	`)}function Zb(){return gl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gb}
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
	`)}function Kb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,x=!1){return u==null?null:x?o(u):r(u)}function r(u){if(u&&u.isTexture){let x=u.mapping;if(x===yc||x===vc)if(e.has(u)){let y=e.get(u).texture;return l(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let M=new Ic(y.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),l(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let x=u.mapping,y=x===yc||x===vc,M=x===$r||x===xo;if(y||M){let d=t.get(u),f=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Mf(i)),d=y?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{let b=u.image;return y&&b&&b.height>0||M&&b&&a(b)?(n===null&&(n=new Mf(i)),d=y?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",m),d.texture):null}}}return u}function l(u,x){return x===yc?u.mapping=$r:x===vc&&(u.mapping=xo),u}function a(u){let x=0,y=6;for(let M=0;M<y;M++)u[M]!==void 0&&x++;return x===y}function c(u){let x=u.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function m(u){let x=u.target;x.removeEventListener("dispose",m);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function Qb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){a(y.target)}function a(y){y.index!==null&&e.remove(y.index);for(let d in y.attributes)e.remove(y.attributes[d]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);let M=r.get(y);M&&(e.remove(M),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function m(y){let M=y.attributes;for(let d in M)e.update(M[d],i.ARRAY_BUFFER)}function g(y){let M=y.index,d=y.attributes.position,f=0;if(d===void 0)return;let b=M!==null?M.count:d.count-1,S=d.count>=65535?rc:sc,v=new S(Math.ceil(b/3)*6,1),T=v.array;if(M!==null){let h=M.array;f=M.version;for(let E=0,A=0;E<b;E+=3){let I=h[E+0],k=h[E+1],X=h[E+2];T[A++]=I,T[A++]=k,T[A++]=k,T[A++]=X,T[A++]=X,T[A++]=I}}else{f=d.version;for(let h=0,E=0;h<b;h+=3){let A=h+0,I=h+1,k=h+2;T[E++]=A,T[E++]=I,T[E++]=I,T[E++]=k,T[E++]=k,T[E++]=A}}v.version=f;let _=r.get(y);_&&e.remove(_),r.set(y,v)}function u(y){let M=r.get(y);if(M){let d=y.index;d!==null&&M.version<d.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let M=s[y].deref();M!==void 0&&a(M)}}return{get:c,update:m,getWireframeAttribute:u,dispose:x}}function eS(i,e,t){let n;function s(g){n=g}let r,o;function l(g){r=g.type,o=g.bytesPerElement}function a(g,u){i.drawElements(n,u,r,g*o),t.update(u,n,1)}function c(g,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,g*o,x),t.update(u,n,x))}function m(g,u,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,x);let M=0;for(let d=0;d<x;d++)M+=u[d];t.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=m}function tS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:hn("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nS(i,e,t){let n=new WeakMap,s=new ti;function r(o,l,a){let c=o.morphTargetInfluences,m=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=m!==void 0?m.length:0,u=n.get(l);if(u===void 0||u.count!==g){let A=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],S=0;x===!0&&(S=1),y===!0&&(S=2),M===!0&&(S=3);let v=l.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*T*4*g),h=new tc(_,v,T,g);h.type=Ps,h.needsUpdate=!0;let E=S*4;for(let I=0;I<g;I++){let k=d[I],X=f[I],U=b[I],W=v*T*4*I;for(let N=0;N<k.count;N++){let B=N*E;x===!0&&(s.fromBufferAttribute(k,N),_[W+B+0]=s.x,_[W+B+1]=s.y,_[W+B+2]=s.z,_[W+B+3]=0),y===!0&&(s.fromBufferAttribute(X,N),_[W+B+4]=s.x,_[W+B+5]=s.y,_[W+B+6]=s.z,_[W+B+7]=0),M===!0&&(s.fromBufferAttribute(U,N),_[W+B+8]=s.x,_[W+B+9]=s.y,_[W+B+10]=s.z,_[W+B+11]=U.itemSize===4?s.w:1)}}u={count:g,texture:h,size:new Sn(v,T)},n.set(l,u),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let M=0;M<c.length;M++)x+=c[M];let y=l.morphTargetsRelative?1:1-x;a.getUniforms().setValue(i,"morphTargetBaseInfluence",y),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function iS(i,e,t,n,s){let r=new WeakMap;function o(c){let m=s.render.frame,g=c.geometry,u=e.get(c,g);if(r.get(u)!==m&&(e.update(u),r.set(u,m)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==m&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,m))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==m&&(x.update(),r.set(x,m))}return u}function l(){r=new WeakMap}function a(c){let m=c.target;m.removeEventListener("dispose",a),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:o,dispose:l}}var sS={[cp]:"LINEAR_TONE_MAPPING",[up]:"REINHARD_TONE_MAPPING",[hp]:"CINEON_TONE_MAPPING",[fp]:"ACES_FILMIC_TONE_MAPPING",[pp]:"AGX_TONE_MAPPING",[mp]:"NEUTRAL_TONE_MAPPING",[dp]:"CUSTOM_TONE_MAPPING"};function rS(i,e,t,n,s,r){let o=new os(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,m=new pi;m.setAttribute("position",new yi([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new yi([0,2,0,0,2,0],2));let g=new ph({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new mt(m,g),x=new Ah(-1,1,1,-1,0,1),y=null,M=null,d=!1,f,b=null,S=[],v=!1,T=performance.now();this.setSize=function(_,h){o.setSize(_,h),l!==null&&l.setSize(_,h),a!==null&&a.setSize(_,h);for(let E=0;E<S.length;E++){let A=S[E];A.setSize&&A.setSize(_,h)}},this.setEffects=function(_){S=_,v=S.length>0&&S[0].isRenderPass===!0;let h=o.width,E=o.height;S.length>0&&l===null&&(l=new os(h,E,{type:Qs,depthBuffer:!1,stencilBuffer:!1}),a=new os(h,E,{type:Qs,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&S.some(I=>I.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Yr(h,E),r===!0&&(c.format=_r,c.type=sa)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let I=0;I<S.length;I++){let k=S[I];k.setSize&&k.setSize(h,E),A&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(_,h){if(d||_.toneMapping===yr&&S.length===0)return!1;if(b=h,h!==null){let E=h.width,A=h.height;(o.width!==E||o.height!==A)&&this.setSize(E,A)}return v===!1&&_.setRenderTarget(o),f=_.toneMapping,_.toneMapping=yr,!0},this.hasRenderPass=function(){return v},this.end=function(_){_.toneMapping=f,d=!0;let h=performance.now(),E=(h-T)/1e3;T=h;let A=o,I=l;for(let k=0;k<S.length;k++){let X=S[k];X.enabled!==!1&&(X.render(_,I,A,E),X.needsSwap!==!1&&(A=I,I=I===l?a:l))}if(y!==_.outputColorSpace||M!==_.toneMapping){y=_.outputColorSpace,M=_.toneMapping,g.defines={},Cn.getTransfer(y)===Jn&&(g.defines.SRGB_TRANSFER="");let k=sS[M];k&&(g.defines[k]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=A.texture,_.setRenderTarget(b),_.render(u,x),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),m.dispose(),g.dispose()}}var rx=new rs,ox=new Yr(1,1),ax=new ac(1),lx=new tc,cx=new ch,ux=new oc,Bg=[],kg=[],zg=new Float32Array(16),Hg=new Float32Array(9),Vg=new Float32Array(4);function xl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bg[s];if(r===void 0&&(r=new Float32Array(s),Bg[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function Ri(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ci(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ef(i,e){let t=kg[e];t===void 0&&(t=new Int32Array(e),kg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function oS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function aS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;i.uniform2fv(this.addr,e),Ci(t,e)}}function lS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ri(t,e))return;i.uniform3fv(this.addr,e),Ci(t,e)}}function cS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;i.uniform4fv(this.addr,e),Ci(t,e)}}function uS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ri(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ci(t,e)}else{if(Ri(t,n))return;Vg.set(n),i.uniformMatrix2fv(this.addr,!1,Vg),Ci(t,n)}}function hS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ri(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ci(t,e)}else{if(Ri(t,n))return;Hg.set(n),i.uniformMatrix3fv(this.addr,!1,Hg),Ci(t,n)}}function fS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ri(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ci(t,e)}else{if(Ri(t,n))return;zg.set(n),i.uniformMatrix4fv(this.addr,!1,zg),Ci(t,n)}}function dS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;i.uniform2iv(this.addr,e),Ci(t,e)}}function mS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;i.uniform3iv(this.addr,e),Ci(t,e)}}function gS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;i.uniform4iv(this.addr,e),Ci(t,e)}}function xS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ri(t,e))return;i.uniform2uiv(this.addr,e),Ci(t,e)}}function vS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ri(t,e))return;i.uniform3uiv(this.addr,e),Ci(t,e)}}function _S(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ri(t,e))return;i.uniform4uiv(this.addr,e),Ci(t,e)}}function Tf(i){return i.version===0&&(i.compareFunction=Ap,i.needsUpdate=!0),i}function bS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tf(ox):r=rx,t.setTexture2D(e||r,s)}function SS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cx,s)}function MS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tf(ax):r=ux,t.setTextureCube(e||r,s)}function wS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lx,s)}function ES(i){switch(i){case 5126:return oS;case 35664:return aS;case 35665:return lS;case 35666:return cS;case 35674:return uS;case 35675:return hS;case 35676:return fS;case 5124:case 35670:return dS;case 35667:case 35671:return pS;case 35668:case 35672:return mS;case 35669:case 35673:return gS;case 5125:return xS;case 36294:return yS;case 36295:return vS;case 36296:return _S;case 35678:case 36198:case 36298:case 36306:case 35682:return bS;case 35679:case 36299:case 36307:return SS;case 35680:case 36300:case 36308:case 36293:return MS;case 36289:case 36303:case 36311:case 36292:return wS}}function TS(i,e){i.uniform1fv(this.addr,e)}function AS(i,e){let t=xl(e,this.size,2);i.uniform2fv(this.addr,t)}function RS(i,e){let t=xl(e,this.size,3);i.uniform3fv(this.addr,t)}function CS(i,e){let t=xl(e,this.size,4);i.uniform4fv(this.addr,t)}function IS(i,e){let t=xl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function PS(i,e){let t=xl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function LS(i,e){let t=xl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function DS(i,e){i.uniform1iv(this.addr,e)}function NS(i,e){i.uniform2iv(this.addr,e)}function US(i,e){i.uniform3iv(this.addr,e)}function FS(i,e){i.uniform4iv(this.addr,e)}function OS(i,e){i.uniform1uiv(this.addr,e)}function BS(i,e){i.uniform2uiv(this.addr,e)}function kS(i,e){i.uniform3uiv(this.addr,e)}function zS(i,e){i.uniform4uiv(this.addr,e)}function HS(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Tf(ox):o=rx;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function VS(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cx,r[o])}function WS(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Tf(ax):o=ux;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function GS(i,e,t){let n=this.cache,s=e.length,r=Ef(t,s);Ri(n,r)||(i.uniform1iv(this.addr,r),Ci(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lx,r[o])}function qS(i){switch(i){case 5126:return TS;case 35664:return AS;case 35665:return RS;case 35666:return CS;case 35674:return IS;case 35675:return PS;case 35676:return LS;case 5124:case 35670:return DS;case 35667:case 35671:return NS;case 35668:case 35672:return US;case 35669:case 35673:return FS;case 5125:return OS;case 36294:return BS;case 36295:return kS;case 36296:return zS;case 35678:case 36198:case 36298:case 36306:case 35682:return HS;case 35679:case 36299:case 36307:return VS;case 35680:case 36300:case 36308:case 36293:return WS;case 36289:case 36303:case 36311:case 36292:return GS}}var Wp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ES(t.type)}},Gp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qS(t.type)}},qp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},zp=/(\w+)(\])?(\[|\.)?/g;function Wg(i,e){i.seq.push(e),i.map[e.id]=e}function XS(i,e,t){let n=i.name,s=n.length;for(zp.lastIndex=0;;){let r=zp.exec(n),o=zp.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Wg(t,c===void 0?new Wp(l,i,e):new Gp(l,i,e));break}else{let g=t.map[l];g===void 0&&(g=new qp(l),Wg(t,g)),t=g}}}var ml=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);XS(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var YS=37297,$S=0;function JS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var qg=new yn;function ZS(i){Cn._getMatrix(qg,Cn.workingColorSpace,i);let e=`mat3( ${qg.elements.map(t=>t.toFixed(4))} )`;switch(Cn.getTransfer(i)){case Ql:return[e,"LinearTransferOETF"];case Jn:return[e,"sRGBTransferOETF"];default:return pn("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+JS(i.getShaderSource(e),l)}else return r}function KS(i,e){let t=ZS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jS={[cp]:"Linear",[up]:"Reinhard",[hp]:"Cineon",[fp]:"ACESFilmic",[pp]:"AgX",[mp]:"Neutral",[dp]:"Custom"};function QS(i,e){let t=jS[e];return t===void 0?(pn("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _f=new fe;function eM(){Cn.getLuminanceCoefficients(_f);let i=_f.x.toFixed(4),e=_f.y.toFixed(4),t=_f.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function nM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Cc(i){return i!==""}function Yg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $g(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(i){return i.replace(sM,rM)}function rM(i,e){let t=En[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xp(t)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jg(i){return i.replace(oM,aM)}function aM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var lM={[gc]:"SHADOWMAP_TYPE_PCF",[fl]:"SHADOWMAP_TYPE_VSM"};function cM(i){return lM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[xo]:"ENVMAP_MODE_REFRACTION"};function hM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[lp]:"ENVMAP_BLENDING_MULTIPLY",[pg]:"ENVMAP_BLENDING_MIX",[mg]:"ENVMAP_BLENDING_ADD"};function dM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function pM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=cM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=hM(t),g=dM(t),u=tM(t),x=nM(r),y=s.createProgram(),M,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cc).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cc).join(`
`),d.length>0&&(d+=`
`)):(M=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),d=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yr?"#define TONE_MAPPING":"",t.toneMapping!==yr?En.tonemapping_pars_fragment:"",t.toneMapping!==yr?QS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",En.colorspace_pars_fragment,KS("linearToOutputTexel",t.outputColorSpace),eM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cc).join(`
`)),o=Xp(o),o=Yg(o,t),o=$g(o,t),l=Xp(l),l=Yg(l,t),l=$g(l,t),o=Jg(o),l=Jg(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",t.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=f+M+o,S=f+d+l,v=Gg(s,s.VERTEX_SHADER,b),T=Gg(s,s.FRAGMENT_SHADER,S);s.attachShader(y,v),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(y)||"",X=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(T)||"",W=k.trim(),N=X.trim(),B=U.trim(),z=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,v,T);else{let F=Xg(s,v,"vertex"),L=Xg(s,T,"fragment");hn("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+F+`
`+L)}else W!==""?pn("WebGLProgram: Program Info Log:",W):(N===""||B==="")&&(G=!1);G&&(I.diagnostics={runnable:z,programLog:W,vertexShader:{log:N,prefix:M},fragmentShader:{log:B,prefix:d}})}s.deleteShader(v),s.deleteShader(T),h=new ml(s,y),E=iM(s,y)}let h;this.getUniforms=function(){return h===void 0&&_(this),h};let E;this.getAttributes=function(){return E===void 0&&_(this),E};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(y,YS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$S++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=T,this}var mM=0,Yp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $p(e),t.set(e,n)),n}},$p=class{constructor(e){this.id=mM++,this.code=e,this.usedTimes=0}};function gM(i){return i===yo||i===wc||i===Ec}function xM(i,e,t,n,s,r){let o=new nc,l=new Yp,a=new Set,c=[],m=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return a.add(h),h===0?"uv":`uv${h}`}function y(h,E,A,I,k,X){let U=I.fog,W=k.geometry,N=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?I.environment:null,B=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,z=e.get(h.envMap||N,B),G=u[h.type],F=n.precision;h.precision!==null&&(F=n.getMaxPrecision(h.precision),F!==h.precision&&pn("WebGLProgram.getParameters:",h.precision,"not supported, using",F,"instead."));let L=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Y=L!==void 0?L.length:0,de=0;W.morphAttributes.position!==void 0&&(de=1),W.morphAttributes.normal!==void 0&&(de=2),W.morphAttributes.color!==void 0&&(de=3);let Z,V,le,he;if(G){let Qe=Sr[G];Z=Qe.vertexShader,V=Qe.fragmentShader}else{Z=h.vertexShader,V=h.fragmentShader;let Qe=l.getVertexShaderStage(h),ee=l.getFragmentShaderStage(h);l.update(h,Qe,ee),le=Qe.id,he=ee.id}let Re=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Se=k.isInstancedMesh===!0,ge=k.isBatchedMesh===!0,ae=!!h.map,Ne=!!h.matcap,Ve=!!z,Je=Ve&&z.isPMREMTexture===!0,p=!!h.aoMap,We=!!h.lightMap,Vt=!!h.bumpMap&&h.wireframe===!1,Ge=!!h.normalMap,Ce=!!h.displacementMap,ot=!!h.emissiveMap,je=!!h.metalnessMap,bt=!!h.roughnessMap,$e=h.anisotropy>0,D=h.clearcoat>0,qt=h.diffuseRoughness>0,rt=h.dispersion>0,tn=h.retroreflectivity>0,re=h.iridescence>0,Pe=h.sheen>0,ce=h.transmission>0,Oe=$e&&!!h.anisotropyMap,P=D&&!!h.clearcoatMap,R=D&&!!h.clearcoatNormalMap,$=D&&!!h.clearcoatRoughnessMap,pe=qt&&!!h.diffuseRoughnessMap,_e=re&&!!h.iridescenceMap,Be=re&&!!h.iridescenceThicknessMap,Ze=Pe&&!!h.sheenColorMap,be=Pe&&!!h.sheenRoughnessMap,Me=!!h.specularMap,st=!!h.specularColorMap,xt=!!h.specularIntensityMap,O=ce&&!!h.transmissionMap,we=ce&&!!h.thicknessMap,ze=!!h.gradientMap,it=!!h.alphaMap,ut=h.alphaTest>0,Ye=!!h.alphaHash,Pt=!!h.extensions,Fe=yr;h.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Xt=Je?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Tt={shaderID:G,shaderType:h.type,shaderName:h.name,vertexShader:Z,fragmentShader:V,defines:h.defines,customVertexShaderID:le,customFragmentShaderID:he,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:F,batching:ge,batchingColor:ge&&k._colorsTexture!==null,instancing:Se,instancingColor:Se&&k.instanceColor!==null,instancingMorph:Se&&k.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:ae,matcap:Ne,envMap:Ve,envMapMode:Ve&&z.mapping,envMapPMREM:Je,envMapMaxLod:Je?Xt.length-1:null,envMapSize:Je?Xt[0].width:null,aoMap:p,lightMap:We,bumpMap:Vt,normalMap:Ge,displacementMap:Ce,emissiveMap:ot,normalMapObjectSpace:Ge&&h.normalMapType===yg,normalMapTangentSpace:Ge&&h.normalMapType===wp,packedNormalMap:Ge&&h.normalMapType===wp&&gM(h.normalMap.format),metalnessMap:je,roughnessMap:bt,anisotropy:$e,anisotropyMap:Oe,clearcoat:D,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:qt,diffuseRoughnessMap:pe,dispersion:rt,retroreflection:tn,iridescence:re,iridescenceMap:_e,iridescenceThicknessMap:Be,sheen:Pe,sheenColorMap:Ze,sheenRoughnessMap:be,specularMap:Me,specularColorMap:st,specularIntensityMap:xt,transmission:ce,transmissionMap:O,thicknessMap:we,gradientMap:ze,opaque:h.transparent===!1&&h.blending===dl&&h.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:Ye,combine:h.combine,mapUv:ae&&x(h.map.channel),aoMapUv:p&&x(h.aoMap.channel),lightMapUv:We&&x(h.lightMap.channel),bumpMapUv:Vt&&x(h.bumpMap.channel),normalMapUv:Ge&&x(h.normalMap.channel),displacementMapUv:Ce&&x(h.displacementMap.channel),emissiveMapUv:ot&&x(h.emissiveMap.channel),metalnessMapUv:je&&x(h.metalnessMap.channel),roughnessMapUv:bt&&x(h.roughnessMap.channel),anisotropyMapUv:Oe&&x(h.anisotropyMap.channel),clearcoatMapUv:P&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(h.sheenRoughnessMap.channel),specularMapUv:Me&&x(h.specularMap.channel),specularColorMapUv:st&&x(h.specularColorMap.channel),specularIntensityMapUv:xt&&x(h.specularIntensityMap.channel),transmissionMapUv:O&&x(h.transmissionMap.channel),thicknessMapUv:we&&x(h.thicknessMap.channel),alphaMapUv:it&&x(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ge||$e),vertexNormals:!!W.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(ae||it),fog:!!U,useFog:h.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||W.attributes.normal===void 0&&Ge===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:K,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:de,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Qe=>Qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ae&&h.map.isVideoTexture===!0&&Cn.getTransfer(h.map.colorSpace)===Jn,decodeVideoTextureEmissive:ot&&h.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(h.emissiveMap.colorSpace)===Jn,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===xr,flipSided:h.side===ki,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Pt&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&h.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Tt.vertexUv1s=a.has(1),Tt.vertexUv2s=a.has(2),Tt.vertexUv3s=a.has(3),a.clear(),Tt}function M(h){let E=[];if(h.shaderID?E.push(h.shaderID):(E.push(h.customVertexShaderID),E.push(h.customFragmentShaderID)),h.defines!==void 0)for(let A in h.defines)E.push(A),E.push(h.defines[A]);return h.isRawShaderMaterial===!1&&(d(E,h),f(E,h)),E.push(h.customProgramCacheKey),E.join()}function d(h,E){h.push(E.precision),h.push(E.outputColorSpace),h.push(E.envMapMode),h.push(E.envMapPMREM),h.push(E.envMapMaxLod),h.push(E.envMapSize),h.push(E.mapUv),h.push(E.alphaMapUv),h.push(E.lightMapUv),h.push(E.aoMapUv),h.push(E.bumpMapUv),h.push(E.normalMapUv),h.push(E.displacementMapUv),h.push(E.emissiveMapUv),h.push(E.metalnessMapUv),h.push(E.roughnessMapUv),h.push(E.anisotropyMapUv),h.push(E.clearcoatMapUv),h.push(E.clearcoatNormalMapUv),h.push(E.clearcoatRoughnessMapUv),h.push(E.diffuseRoughnessMapUv),h.push(E.iridescenceMapUv),h.push(E.iridescenceThicknessMapUv),h.push(E.sheenColorMapUv),h.push(E.sheenRoughnessMapUv),h.push(E.specularMapUv),h.push(E.specularColorMapUv),h.push(E.specularIntensityMapUv),h.push(E.transmissionMapUv),h.push(E.thicknessMapUv),h.push(E.combine),h.push(E.fogExp2),h.push(E.sizeAttenuation),h.push(E.morphTargetsCount),h.push(E.numSunLights),h.push(E.numDirLights),h.push(E.numPointLights),h.push(E.numSpotLights),h.push(E.numSpotLightMaps),h.push(E.numHemiLights),h.push(E.numRectAreaLights),h.push(E.numSunLightShadows),h.push(E.numDirLightShadows),h.push(E.numPointLightShadows),h.push(E.numSpotLightShadows),h.push(E.numSpotLightShadowsWithMaps),h.push(E.numLightProbeGrids),h.push(E.shadowMapType),h.push(E.toneMapping),h.push(E.numClippingPlanes),h.push(E.numClipIntersection),h.push(E.depthPacking)}function f(h,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function b(h){let E=u[h.type],A;if(E){let I=Sr[E];A=Pg.clone(I.uniforms)}else A=h.uniforms;return A}function S(h,E){let A=m.get(E);return A!==void 0?++A.usedTimes:(A=new pM(i,E,h,s),c.push(A),m.set(E,A)),A}function v(h){if(--h.usedTimes===0){let E=c.indexOf(h);c[E]=c[c.length-1],c.pop(),m.delete(h.cacheKey),h.destroy()}}function T(h){l.remove(h)}function _(){l.dispose()}return{getParameters:y,getProgramCacheKey:M,getUniforms:b,acquireProgram:S,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:_}}function yM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let x=0;return u.isInstancedMesh&&(x+=2),u.isSkinnedMesh&&(x+=1),x}function l(u,x,y,M,d,f){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:x,material:y,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:d,group:f},i[e]=b):(b.id=u.id,b.object=u,b.geometry=x,b.material=y,b.materialVariant=o(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=d,b.group=f),e++,b}function a(u,x,y,M,d,f,b){b.reversedDepth===!0&&(d=-d);let S=l(u,x,y,M,d,f);y.transmission>0?n.push(S):y.transparent===!0?s.push(S):t.push(S)}function c(u,x,y,M,d,f){let b=l(u,x,y,M,d,f);y.transmission>0?n.unshift(b):y.transparent===!0?s.unshift(b):t.unshift(b)}function m(u,x){t.length>1&&t.sort(u||vM),n.length>1&&n.sort(x||Kg),s.length>1&&s.sort(x||Kg)}function g(){for(let u=e,x=i.length;u<x;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:g,sort:m}}function _M(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jg,i.set(n,[o])):s>=r.length?(o=new jg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new Bn};break;case"SpotLight":t={position:new fe,direction:new fe,color:new Bn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new Bn,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new Bn,groundColor:new Bn};break;case"RectAreaLight":t={color:new Bn,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return i[e.id]=t,t}}}function SM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Sn};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Sn};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Sn,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var MM=0;function wM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function EM(i){let e=new bM,t=SM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new Mn,o=new Mn;function l(c){let m=0,g=0,u=0,x=0,y=0,M=0,d=0,f=0,b=0,S=0,v=0,T=0,_=0,h=0,E=0,A=0;c.sort(wM);for(let k=0,X=c.length;k<X;k++){let U=c[k],W=U.color,N=U.intensity,B=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===yo?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)m+=W.r*N,g+=W.g*N,u+=W.b*N;else if(U.isSunLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let F=U.shadow,L=t.get(U);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[y]=L,n.sunShadowMap[y]=z;let Y=F.getViewportCount();for(let de=0;de<Y;de++)n.sunShadowMatrix[M+de]=F.getMatrix(de),n.sunShadowCascade[M+de]=F._cascadeData[de];M+=Y,y++}n.sun[x]=G,x++}else if(U.isDirectionalLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let F=U.shadow,L=t.get(U);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=U.shadow.matrix,T++}n.directional[d]=G,d++}else if(U.isSpotLight){let G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(W).multiplyScalar(N),G.distance=B,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,n.spot[b]=G;let F=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,F.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[b]=F.matrix,U.castShadow){let L=t.get(U);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,n.spotShadow[b]=L,n.spotShadowMap[b]=z,h++}b++}else if(U.isRectAreaLight){let G=e.get(U);G.color.copy(W).multiplyScalar(N),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),n.rectArea[S]=G,S++}else if(U.isPointLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){let F=U.shadow,L=t.get(U);L.shadowIntensity=F.intensity,L.shadowBias=F.bias,L.shadowNormalBias=F.normalBias,L.shadowRadius=F.radius,L.shadowMapSize=F.mapSize,L.shadowCameraNear=F.camera.near,L.shadowCameraFar=F.camera.far,n.pointShadow[f]=L,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=U.shadow.matrix,_++}n.point[f]=G,f++}else if(U.isHemisphereLight){let G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(N),G.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[v]=G,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=g,n.ambient[2]=u;let I=n.hash;(I.sunLength!==x||I.directionalLength!==d||I.pointLength!==f||I.spotLength!==b||I.rectAreaLength!==S||I.hemiLength!==v||I.numSunShadows!==y||I.numDirectionalShadows!==T||I.numPointShadows!==_||I.numSpotShadows!==h||I.numSpotMaps!==E)&&(n.sun.length=x,n.directional.length=d,n.spot.length=b,n.rectArea.length=S,n.point.length=f,n.hemi.length=v,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,I.sunLength=x,I.directionalLength=d,I.pointLength=f,I.spotLength=b,I.rectAreaLength=S,I.hemiLength=v,I.numSunShadows=y,I.numDirectionalShadows=T,I.numPointShadows=_,I.numSpotShadows=h,I.numSpotMaps=E,n.version=MM++)}function a(c,m){let g=0,u=0,x=0,y=0,M=0,d=0,f=m.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let v=c[b];if(v.isSunLight){let T=n.sun[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(f),g++}else if(v.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(v.isSpotLight){let T=n.spot[y];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),y++}else if(v.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let T=n.point[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),x++}else if(v.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(f),d++}}}return{setup:l,setupView:a,state:n}}function Qg(i){let e=new EM(i),t=[],n=[],s=[];function r(g){m.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function l(g){n.push(g)}function a(){e.setup(t),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function c(g){e.setupView(t,g)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function TM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Qg(i),e.set(s,[l])):r>=o.length?(l=new Qg(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`,CM=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],IM=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],ex=new Mn,Rc=new fe,Hp=new fe;function PM(i,e,t){let n=new ta,s=new Sn,r=new Sn,o=new ti,l=new mh,a=new gh,c={},m=t.maxTextureSize,g={[go]:ki,[ki]:go,[xr]:xr},u=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Sn},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),x=u.clone();x.defines.HORIZONTAL_PASS=1;let y=new pi;y.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new mt(y,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let f=this.type;this.render=function(_,h,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||_.length===0)return;this.type===Qm&&(pn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gc);let A=i.getRenderTarget(),I=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),X=i.state;X.setBlending(na),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let U=f!==this.type;U&&h.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(N=>N.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,N=_.length;W<N;W++){let B=_[W],z=B.shadow;if(z===void 0){pn("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let G=z.getFrameExtents();s.multiply(G),r.copy(z.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/G.y),s.y=r.y*G.y,z.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=F,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===fl){if(B.isPointLight){pn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new os(s.x,s.y,{format:yo,type:Qs,minFilter:vi,magFilter:vi,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Yr(s.x,s.y,Ps),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=dr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si}else B.isPointLight?(z.map=new Ic(s.x),z.map.depthTexture=new ac(s.x,js)):(z.map=new os(s.x,s.y),z.map.depthTexture=new Yr(s.x,s.y,js)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=dr,this.type===gc?(z.map.depthTexture.compareFunction=F?Tp:Ep,z.map.depthTexture.minFilter=vi,z.map.depthTexture.magFilter=vi):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=si,z.map.depthTexture.magFilter=si);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let L=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,E);let Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let de=0;de<L;de++){let Z=z.getCamera(de);if(B.isPointLight){let V=z.camera,le=z.matrix,he=B.distance||V.far;he!==V.far&&(V.far=he,V.updateProjectionMatrix()),Rc.setFromMatrixPosition(B.matrixWorld),V.position.copy(Rc),Hp.copy(V.position),Hp.add(CM[de]),V.up.copy(IM[de]),V.lookAt(Hp),V.updateMatrixWorld(),le.makeTranslation(-Rc.x,-Rc.y,-Rc.z),ex.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ex,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,de),i.clear();else{de===0&&(i.setRenderTarget(z.map),i.clear());let V=z.getViewport(de);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),X.viewport(o)}n=z.getFrustum(de),v(h,E,Z,B,Y,this.type)}z.isPointLightShadow!==!0&&this.type===fl&&b(z,E),z.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(A,I,k)};function b(_,h){let E=e.update(M);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,x.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,x.needsUpdate=!0),_.mapPass===null?_.mapPass=new os(s.x,s.y,{format:yo,type:Qs}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(h,null,E,u,M,null),x.uniforms.shadow_pass.value=_.mapPass.texture,x.uniforms.resolution.value.set(_.map.width,_.map.height),x.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(h,null,E,x,M,null)}function S(_,h,E,A){let I=null,k=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(k!==void 0)I=k;else if(I=E.isPointLight===!0?a:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let X=I.uuid,U=h.uuid,W=c[X];W===void 0&&(W={},c[X]=W);let N=W[U];N===void 0&&(N=I.clone(),W[U]=N,h.addEventListener("dispose",T)),I=N}if(I.visible=h.visible,I.wireframe=h.wireframe,A===fl?I.side=h.shadowSide!==null?h.shadowSide:h.side:I.side=h.shadowSide!==null?h.shadowSide:g[h.side],I.alphaMap=h.alphaMap,I.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,I.map=h.map,I.clipShadows=h.clipShadows,I.clippingPlanes=h.clippingPlanes,I.clipIntersection=h.clipIntersection,I.displacementMap=h.displacementMap,I.displacementScale=h.displacementScale,I.displacementBias=h.displacementBias,I.wireframeLinewidth=h.wireframeLinewidth,I.linewidth=h.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=i.properties.get(I);X.light=E}return I}function v(_,h,E,A,I,k){if(_.visible===!1)return;if(_.layers.test(I)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&k===fl)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let W=e.update(_),N=_.material;if(Array.isArray(N)){let B=W.groups;for(let z=0,G=B.length;z<G;z++){let F=B[z],L=N[F.materialIndex];if(L&&L.visible){let Y=S(_,L,A,k);_.onBeforeShadow(i,_,h,E,W,Y,F),i.renderBufferDirect(E,null,W,Y,_,F),_.onAfterShadow(i,_,h,E,W,Y,F)}}}else if(N.visible){let B=S(_,N,A,k);_.onBeforeShadow(i,_,h,E,W,B,null),i.renderBufferDirect(E,null,W,B,_,null),_.onAfterShadow(i,_,h,E,W,B,null)}}let U=_.children;for(let W=0,N=U.length;W<N;W++)v(U[W],h,E,A,I,k)}function T(_){_.target.removeEventListener("dispose",T);for(let E in c){let A=c[E],I=_.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}function LM(i,e){function t(){let O=!1,we=new ti,ze=null,it=new ti(0,0,0,0);return{setMask:function(ut){ze!==ut&&!O&&(i.colorMask(ut,ut,ut,ut),ze=ut)},setLocked:function(ut){O=ut},setClear:function(ut,Ye,Pt,Fe,Xt){Xt===!0&&(ut*=Fe,Ye*=Fe,Pt*=Fe),we.set(ut,Ye,Pt,Fe),it.equals(we)===!1&&(i.clearColor(ut,Ye,Pt,Fe),it.copy(we))},reset:function(){O=!1,ze=null,it.set(-1,0,0,0)}}}function n(){let O=!1,we=!1,ze=null,it=null,ut=null;return{setReversed:function(Ye){if(we!==Ye){let Pt=e.get("EXT_clip_control");Ye?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),we=Ye;let Fe=ut;ut=null,this.setClear(Fe)}},getReversed:function(){return we},setTest:function(Ye){Ye?K(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(Ye){ze!==Ye&&!O&&(i.depthMask(Ye),ze=Ye)},setFunc:function(Ye){if(we&&(Ye=Cg[Ye]),it!==Ye){switch(Ye){case Ku:i.depthFunc(i.NEVER);break;case ju:i.depthFunc(i.ALWAYS);break;case Qu:i.depthFunc(i.LESS);break;case sl:i.depthFunc(i.LEQUAL);break;case eh:i.depthFunc(i.EQUAL);break;case th:i.depthFunc(i.GEQUAL);break;case nh:i.depthFunc(i.GREATER);break;case ih:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Ye}},setLocked:function(Ye){O=Ye},setClear:function(Ye){ut!==Ye&&(ut=Ye,we&&(Ye=1-Ye),i.clearDepth(Ye))},reset:function(){O=!1,ze=null,it=null,ut=null,we=!1}}}function s(){let O=!1,we=null,ze=null,it=null,ut=null,Ye=null,Pt=null,Fe=null,Xt=null;return{setTest:function(Tt){O||(Tt?K(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Tt){we!==Tt&&!O&&(i.stencilMask(Tt),we=Tt)},setFunc:function(Tt,Qe,ee){(ze!==Tt||it!==Qe||ut!==ee)&&(i.stencilFunc(Tt,Qe,ee),ze=Tt,it=Qe,ut=ee)},setOp:function(Tt,Qe,ee){(Ye!==Tt||Pt!==Qe||Fe!==ee)&&(i.stencilOp(Tt,Qe,ee),Ye=Tt,Pt=Qe,Fe=ee)},setLocked:function(Tt){O=Tt},setClear:function(Tt){Xt!==Tt&&(i.clearStencil(Tt),Xt=Tt)},reset:function(){O=!1,we=null,ze=null,it=null,ut=null,Ye=null,Pt=null,Fe=null,Xt=null}}}let r=new t,o=new n,l=new s,a={},c=new WeakMap,m={},g={},u={},x=new WeakMap,y=[],M=null,d=!1,f=null,b=null,S=null,v=null,T=null,_=null,h=null,E=new Bn(0,0,0),A=0,I=!1,k=null,X=null,U=null,W=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=G>=2);let L=null,Y={},de=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),V=new ti().fromArray(de),le=new ti().fromArray(Z);function he(O,we,ze,it){let ut=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(O,Ye),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<ze;Pt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(we+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return Ye}let Re={};Re[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),K(i.DEPTH_TEST),o.setFunc(sl),Ge(!1),Ce(np),K(i.CULL_FACE),We(na);function K(O){m[O]!==!0&&(i.enable(O),m[O]=!0)}function Se(O){m[O]!==!1&&(i.disable(O),m[O]=!1)}function ge(O,we){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===we&&u[i.READ_FRAMEBUFFER]===we?!1:(i.bindFramebuffer(i.FRAMEBUFFER,we),u[i.DRAW_FRAMEBUFFER]=we,u[i.READ_FRAMEBUFFER]=we,!0):u[O]===we?!1:(i.bindFramebuffer(O,we),u[O]=we,!0)}function ae(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Ne(O,we){let ze=y,it=!1;if(O){ze=x.get(we),ze===void 0&&(ze=[],x.set(we,ze));let ut=O.textures;if(ze.length!==ut.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,Pt=ut.length;Ye<Pt;Ye++)ze[Ye]=i.COLOR_ATTACHMENT0+Ye;ze.length=ut.length,it=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,it=!0);it&&i.drawBuffers(ze)}function Ve(O){return M!==O?(i.useProgram(O),M=O,!0):!1}let Je={[ia]:i.FUNC_ADD,[eg]:i.FUNC_SUBTRACT,[tg]:i.FUNC_REVERSE_SUBTRACT};Je[ng]=i.MIN,Je[ig]=i.MAX;let p={[xc]:i.ZERO,[Ph]:i.ONE,[Lh]:i.SRC_COLOR,[op]:i.SRC_ALPHA,[cg]:i.SRC_ALPHA_SATURATE,[ag]:i.DST_COLOR,[rg]:i.DST_ALPHA,[sg]:i.ONE_MINUS_SRC_COLOR,[ap]:i.ONE_MINUS_SRC_ALPHA,[lg]:i.ONE_MINUS_DST_COLOR,[og]:i.ONE_MINUS_DST_ALPHA,[ug]:i.CONSTANT_COLOR,[hg]:i.ONE_MINUS_CONSTANT_COLOR,[fg]:i.CONSTANT_ALPHA,[dg]:i.ONE_MINUS_CONSTANT_ALPHA};function We(O,we,ze,it,ut,Ye,Pt,Fe,Xt,Tt){if(O===na){d===!0&&(Se(i.BLEND),d=!1);return}if(d===!1&&(K(i.BLEND),d=!0),O!==Ih){if(O!==f||Tt!==I){if((b!==ia||T!==ia)&&(i.blendEquation(i.FUNC_ADD),b=ia,T=ia),Tt)switch(O){case dl:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ip:i.blendFunc(i.ONE,i.ONE);break;case sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:hn("WebGLState: Invalid blending: ",O);break}else switch(O){case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ip:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sp:hn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:hn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:hn("WebGLState: Invalid blending: ",O);break}S=null,v=null,_=null,h=null,E.set(0,0,0),A=0,f=O,I=Tt}return}ut=ut||we,Ye=Ye||ze,Pt=Pt||it,(we!==b||ut!==T)&&(i.blendEquationSeparate(Je[we],Je[ut]),b=we,T=ut),(ze!==S||it!==v||Ye!==_||Pt!==h)&&(i.blendFuncSeparate(p[ze],p[it],p[Ye],p[Pt]),S=ze,v=it,_=Ye,h=Pt),(Fe.equals(E)===!1||Xt!==A)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Xt),E.copy(Fe),A=Xt),f=O,I=!1}function Vt(O,we){O.side===xr?Se(i.CULL_FACE):K(i.CULL_FACE);let ze=O.side===ki;we&&(ze=!ze),Ge(ze),O.blending===dl&&O.transparent===!1?We(na):We(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;l.setTest(it),it&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),je(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(O){k!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),k=O)}function Ce(O){O!==Km?(K(i.CULL_FACE),O!==X&&(O===np?i.cullFace(i.BACK):O===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),X=O}function ot(O){O!==U&&(z&&i.lineWidth(O),U=O)}function je(O,we,ze){O?(K(i.POLYGON_OFFSET_FILL),(W!==we||N!==ze)&&(W=we,N=ze,o.getReversed()&&(we=-we,ze=-ze),i.polygonOffset(we,ze))):Se(i.POLYGON_OFFSET_FILL)}function bt(O){O?K(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function $e(O){O===void 0&&(O=i.TEXTURE0+B-1),L!==O&&(i.activeTexture(O),L=O)}function D(O,we,ze){ze===void 0&&(L===null?ze=i.TEXTURE0+B-1:ze=L);let it=Y[ze];it===void 0&&(it={type:void 0,texture:void 0},Y[ze]=it),(it.type!==O||it.texture!==we)&&(L!==ze&&(i.activeTexture(ze),L=ze),i.bindTexture(O,we||Re[O]),it.type=O,it.texture=we)}function qt(){let O=Y[L];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(O){hn("WebGLState:",O)}}function tn(){try{i.compressedTexImage3D(...arguments)}catch(O){hn("WebGLState:",O)}}function re(){try{i.texSubImage2D(...arguments)}catch(O){hn("WebGLState:",O)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(O){hn("WebGLState:",O)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(O){hn("WebGLState:",O)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){hn("WebGLState:",O)}}function P(){try{i.texStorage2D(...arguments)}catch(O){hn("WebGLState:",O)}}function R(){try{i.texStorage3D(...arguments)}catch(O){hn("WebGLState:",O)}}function $(){try{i.texImage2D(...arguments)}catch(O){hn("WebGLState:",O)}}function pe(){try{i.texImage3D(...arguments)}catch(O){hn("WebGLState:",O)}}function _e(O){return g[O]!==void 0?g[O]:i.getParameter(O)}function Be(O,we){g[O]!==we&&(i.pixelStorei(O,we),g[O]=we)}function Ze(O){V.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),V.copy(O))}function be(O){le.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),le.copy(O))}function Me(O,we){let ze=c.get(we);ze===void 0&&(ze=new WeakMap,c.set(we,ze));let it=ze.get(O);it===void 0&&(it=i.getUniformBlockIndex(we,O.name),i.uniformBlockBinding(we,it,it),ze.set(O,it))}function st(O,we,ze){let ut=c.get(we).get(O);a[ut]!==ze&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,ze),a[ut]=ze)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},g={},L=null,Y={},u={},a={},x=new WeakMap,y=[],M=null,d=!1,f=null,b=null,S=null,v=null,T=null,_=null,h=null,E=new Bn(0,0,0),A=0,I=!1,k=null,X=null,U=null,W=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:K,disable:Se,bindFramebuffer:ge,getBoundFramebuffer:ae,drawBuffers:Ne,useProgram:Ve,setBlending:We,setMaterial:Vt,setFlipSided:Ge,setCullFace:Ce,setLineWidth:ot,setPolygonOffset:je,setScissorTest:bt,activeTexture:$e,bindTexture:D,unbindTexture:qt,compressedTexImage2D:rt,compressedTexImage3D:tn,texImage2D:$,texImage3D:pe,pixelStorei:Be,getParameter:_e,updateUBOMapping:Me,uniformBlockBinding:st,texStorage2D:P,texStorage3D:R,texSubImage2D:re,texSubImage3D:Pe,compressedTexSubImage2D:ce,compressedTexSubImage3D:Oe,scissor:Ze,viewport:be,reset:xt}}function DM(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Sn,m=new WeakMap,g=new Set,u,x=new WeakMap,y=new Set,M=new FinalizationRegistry(P=>y.delete(P)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,R){return d?new OffscreenCanvas(P,R):rl("canvas")}function b(P,R,$){let pe=1,_e=Oe(P);if((_e.width>$||_e.height>$)&&(pe=$/Math.max(_e.width,_e.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Be=Math.floor(pe*_e.width),Ze=Math.floor(pe*_e.height);u===void 0&&(u=f(Be,Ze));let be=R?f(Be,Ze):u;return be.width=Be,be.height=Ze,be.getContext("2d").drawImage(P,0,0,Be,Ze),pn("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Be+"x"+Ze+")."),be}else return"data"in P&&pn("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),P;return P}function S(P){return P.type===Ps&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,R,$,pe,_e,Be=!1){if(P!==null){if(i[P]!==void 0)return i[P];pn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ze;pe&&(Ze=e.get("EXT_texture_norm16"),Ze||pn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let be=R;if(R===i.RED&&($===i.FLOAT&&(be=i.R32F),$===i.HALF_FLOAT&&(be=i.R16F),$===i.UNSIGNED_BYTE&&(be=i.R8),$===i.UNSIGNED_SHORT&&Ze&&(be=Ze.R16_EXT),$===i.SHORT&&Ze&&(be=Ze.R16_SNORM_EXT)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(be=i.R8UI),$===i.UNSIGNED_SHORT&&(be=i.R16UI),$===i.UNSIGNED_INT&&(be=i.R32UI),$===i.BYTE&&(be=i.R8I),$===i.SHORT&&(be=i.R16I),$===i.INT&&(be=i.R32I)),R===i.RG&&($===i.FLOAT&&(be=i.RG32F),$===i.HALF_FLOAT&&(be=i.RG16F),$===i.UNSIGNED_BYTE&&(be=i.RG8),$===i.UNSIGNED_SHORT&&Ze&&(be=Ze.RG16_EXT),$===i.SHORT&&Ze&&(be=Ze.RG16_SNORM_EXT)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(be=i.RG8UI),$===i.UNSIGNED_SHORT&&(be=i.RG16UI),$===i.UNSIGNED_INT&&(be=i.RG32UI),$===i.BYTE&&(be=i.RG8I),$===i.SHORT&&(be=i.RG16I),$===i.INT&&(be=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(be=i.RGB8UI),$===i.UNSIGNED_SHORT&&(be=i.RGB16UI),$===i.UNSIGNED_INT&&(be=i.RGB32UI),$===i.BYTE&&(be=i.RGB8I),$===i.SHORT&&(be=i.RGB16I),$===i.INT&&(be=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(be=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(be=i.RGBA16UI),$===i.UNSIGNED_INT&&(be=i.RGBA32UI),$===i.BYTE&&(be=i.RGBA8I),$===i.SHORT&&(be=i.RGBA16I),$===i.INT&&(be=i.RGBA32I)),R===i.RGB&&($===i.UNSIGNED_SHORT&&Ze&&(be=Ze.RGB16_EXT),$===i.SHORT&&Ze&&(be=Ze.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(be=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(be=i.R11F_G11F_B10F)),R===i.RGBA){let Me=Be?Ql:Cn.getTransfer(_e);$===i.FLOAT&&(be=i.RGBA32F),$===i.HALF_FLOAT&&(be=i.RGBA16F),$===i.UNSIGNED_BYTE&&(be=Me===Jn?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Ze&&(be=Ze.RGBA16_EXT),$===i.SHORT&&Ze&&(be=Ze.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(be=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(be=i.RGB5_A1)}return(be===i.R16F||be===i.R32F||be===i.RG16F||be===i.RG32F||be===i.RGBA16F||be===i.RGBA32F)&&e.get("EXT_color_buffer_float"),be}function h(P,R){let $;return P?R===null||R===js||R===sa?$=i.DEPTH24_STENCIL8:R===Ps?$=i.DEPTH32F_STENCIL8:R===pl&&($=i.DEPTH24_STENCIL8,pn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===js||R===sa?$=i.DEPTH_COMPONENT24:R===Ps?$=i.DEPTH_COMPONENT32F:R===pl&&($=i.DEPTH_COMPONENT16),$}function E(P,R){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==si&&P.minFilter!==vi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function A(P){let R=new WeakRef(P);n.get(P).__ref=R,y.add(R),M.register(P,R,R)}function I(P){let R=n.get(P).__ref;R!==void 0&&(y.delete(R),M.unregister(R))}function k(P){U(P.target)}function X(P){W(P.target)}function U(P){P.removeEventListener("dispose",k),I(P),B(P),P.isVideoTexture&&m.delete(P),P.isHTMLTexture&&g.delete(P)}function W(P){P.removeEventListener("dispose",X),I(P),G(P)}function N(){for(let P of y){let R=P.deref();R!==void 0&&(R.isRenderTarget===!0?W(R):U(R))}y.clear(),g.clear()}function B(P){let R=n.get(P);if(R.__webglInit===void 0)return;let $=P.source,pe=x.get($);if(pe){let _e=pe[R.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&z(P),Object.keys(pe).length===0&&x.delete($)}n.remove(P)}function z(P){let R=n.get(P);i.deleteTexture(R.__webglTexture);let $=P.source,pe=x.get($);delete pe[R.__cacheKey],o.memory.textures--}function G(P){let R=n.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&U($),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(R.__webglFramebuffer[_e]))for(let Be=0;Be<R.__webglFramebuffer[_e].length;Be++)i.deleteFramebuffer(R.__webglFramebuffer[_e][Be]);else i.deleteFramebuffer(R.__webglFramebuffer[_e]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[_e])}else{if(Array.isArray(R.__webglFramebuffer))for(let _e=0;_e<R.__webglFramebuffer.length;_e++)i.deleteFramebuffer(R.__webglFramebuffer[_e]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _e=0;_e<R.__webglColorRenderbuffer.length;_e++)R.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[_e]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let pe=P.textures;for(let _e=0,Be=pe.length;_e<Be;_e++){let Ze=n.get(pe[_e]);Ze.__webglTexture&&(i.deleteTexture(Ze.__webglTexture),o.memory.textures--),n.remove(pe[_e])}n.remove(P)}let F=0;function L(){F=0}function Y(){return F}function de(P){F=P}function Z(){let P=F;return P>=s.maxTextures&&pn("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function V(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function le(P,R){let $=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let pe=P.image;if(pe===null)pn("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)pn("WebGLRenderer: Texture marked for update but image is incomplete");else{We($,P,R);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function he(P,R){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){We($,P,R);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function Re(P,R){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){We($,P,R);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function K(P,R){let $=n.get(P);if(P.version>0&&$.__version!==P.version){Vt($,P,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let Se={[uo]:i.REPEAT,[hr]:i.CLAMP_TO_EDGE,[sh]:i.MIRRORED_REPEAT},ge={[si]:i.NEAREST,[Dh]:i.NEAREST_MIPMAP_NEAREST,[xp]:i.NEAREST_MIPMAP_LINEAR,[vi]:i.LINEAR,[gg]:i.LINEAR_MIPMAP_NEAREST,[vr]:i.LINEAR_MIPMAP_LINEAR},ae={[_g]:i.NEVER,[Ap]:i.ALWAYS,[bg]:i.LESS,[Ep]:i.LEQUAL,[Sg]:i.EQUAL,[Tp]:i.GEQUAL,[Mg]:i.GREATER,[wg]:i.NOTEQUAL};function Ne(P,R){let $=R.magFilter,pe=R.minFilter;if(R.type===Ps&&R.format!==dr&&R.format!==_r&&e.has("OES_texture_float_linear")===!1&&(($!==si||pe!==si&&pe!==Dh)&&fr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=si,pe=pe!==si&&pe!==vi&&R.mipmaps.length>0?Dh:si),i.texParameteri(P,i.TEXTURE_WRAP_S,Se[R.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Se[R.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Se[R.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ge[$]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ge[pe]),R.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ae[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===si||R.minFilter!==xp&&R.minFilter!==vr||R.type===Ps&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ve(P,R){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",k),A(R));let pe=R.source,_e=x.get(pe);_e===void 0&&(_e={},x.set(pe,_e));let Be=V(R);if(Be!==P.__cacheKey){_e[Be]===void 0&&(_e[Be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),_e[Be].usedTimes++;let Ze=_e[P.__cacheKey];Ze!==void 0&&(_e[P.__cacheKey].usedTimes--,Ze.usedTimes===0&&z(R)),P.__cacheKey=Be,P.__webglTexture=_e[Be].texture}return $}function Je(P,R,$){return Math.floor(Math.floor(P/$)/R)}function p(P,R,$,pe){let Be=P.updateRanges;if(Be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,$,pe,R.data);else{Be.sort((xt,O)=>xt.start-O.start);let Ze=0;for(let xt=1;xt<Be.length;xt++){let O=Be[Ze],we=Be[xt],ze=O.start+O.count,it=Je(we.start,R.width,4),ut=Je(O.start,R.width,4);we.start<=ze+1&&it===ut&&Je(we.start+we.count-1,R.width,4)===it?O.count=Math.max(O.count,we.start+we.count-O.start):(++Ze,Be[Ze]=we)}Be.length=Ze+1;let be=t.getParameter(i.UNPACK_ROW_LENGTH),Me=t.getParameter(i.UNPACK_SKIP_PIXELS),st=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let xt=0,O=Be.length;xt<O;xt++){let we=Be[xt],ze=Math.floor(we.start/4),it=Math.ceil(we.count/4),ut=ze%R.width,Ye=Math.floor(ze/R.width),Pt=it,Fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,ut,Ye,Pt,Fe,$,pe,R.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,be),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function We(P,R,$){let pe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pe=i.TEXTURE_3D);let _e=Ve(P,R),Be=R.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+$);let Ze=n.get(Be);if(Be.version!==Ze.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Fe=Cn.getPrimaries(Cn.workingColorSpace),Xt=R.colorSpace===Jr?null:Cn.getPrimaries(R.colorSpace),Tt=R.colorSpace===Jr||Fe===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Me=b(R.image,!1,s.maxTextureSize);Me=ce(R,Me);let st=r.convert(R.format,R.colorSpace),xt=r.convert(R.type),O=_(R.internalFormat,st,xt,R.normalized,R.colorSpace,R.isVideoTexture);Ne(pe,R);let we,ze=R.mipmaps,it=R.isVideoTexture!==!0,ut=Ze.__version===void 0||_e===!0,Ye=Be.dataReady,Pt=E(R,Me);if(R.isDepthTexture)O=h(R.format===_r,R.type),ut&&(it?t.texStorage2D(i.TEXTURE_2D,1,O,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,O,Me.width,Me.height,0,st,xt,null));else if(R.isDataTexture)if(ze.length>0){it&&ut&&t.texStorage2D(i.TEXTURE_2D,Pt,O,ze[0].width,ze[0].height);for(let Fe=0,Xt=ze.length;Fe<Xt;Fe++)we=ze[Fe],it?Ye&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,we.width,we.height,st,xt,we.data):t.texImage2D(i.TEXTURE_2D,Fe,O,we.width,we.height,0,st,xt,we.data);R.generateMipmaps=!1}else it?(ut&&t.texStorage2D(i.TEXTURE_2D,Pt,O,Me.width,Me.height),Ye&&p(R,Me,st,xt)):t.texImage2D(i.TEXTURE_2D,0,O,Me.width,Me.height,0,st,xt,Me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){it&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,O,ze[0].width,ze[0].height,Me.depth);for(let Fe=0,Xt=ze.length;Fe<Xt;Fe++)if(we=ze[Fe],R.format!==as)if(st!==null)if(it){if(Ye)if(R.layerUpdates.size>0){let Tt=Np(we.width,we.height,R.format,R.type);for(let Qe of R.layerUpdates){let ee=we.data.subarray(Qe*Tt/we.data.BYTES_PER_ELEMENT,(Qe+1)*Tt/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,Qe,we.width,we.height,1,st,ee)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,we.width,we.height,Me.depth,st,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Fe,O,we.width,we.height,Me.depth,0,we.data,0,0);else pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,we.width,we.height,Me.depth,st,xt,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Fe,O,we.width,we.height,Me.depth,0,st,xt,we.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{it&&ut&&t.texStorage2D(i.TEXTURE_2D,Pt,O,ze[0].width,ze[0].height);for(let Fe=0,Xt=ze.length;Fe<Xt;Fe++)we=ze[Fe],R.format!==as?st!==null?it?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Fe,0,0,we.width,we.height,st,we.data):t.compressedTexImage2D(i.TEXTURE_2D,Fe,O,we.width,we.height,0,we.data):pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Ye&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,we.width,we.height,st,xt,we.data):t.texImage2D(i.TEXTURE_2D,Fe,O,we.width,we.height,0,st,xt,we.data)}else if(R.isDataArrayTexture)if(it){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,O,Me.width,Me.height,Me.depth),Ye)if(R.layerUpdates.size>0){let Fe=Np(Me.width,Me.height,R.format,R.type);for(let Xt of R.layerUpdates){let Tt=Me.data.subarray(Xt*Fe/Me.data.BYTES_PER_ELEMENT,(Xt+1)*Fe/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,Me.width,Me.height,1,st,xt,Tt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,st,xt,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,Me.width,Me.height,Me.depth,0,st,xt,Me.data);else if(R.isData3DTexture)it?(ut&&t.texStorage3D(i.TEXTURE_3D,Pt,O,Me.width,Me.height,Me.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,st,xt,Me.data)):t.texImage3D(i.TEXTURE_3D,0,O,Me.width,Me.height,Me.depth,0,st,xt,Me.data);else if(R.isFramebufferTexture){if(ut)if(it)t.texStorage2D(i.TEXTURE_2D,Pt,O,Me.width,Me.height);else{let Fe=Me.width,Xt=Me.height;for(let Tt=0;Tt<Pt;Tt++)t.texImage2D(i.TEXTURE_2D,Tt,O,Fe,Xt,0,st,xt,null),Fe>>=1,Xt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Fe=i.canvas;if(Fe.getAttribute("content")!=="drawable"&&Fe.setAttribute("content","drawable"),Me.hasAttribute("drawable")||Me.setAttribute("drawable",""),Me.parentNode!==Fe){Fe.appendChild(Me),g.add(R),Fe.onpaint=ee=>{let Ee=ee.changedElements;for(let ve of g)Ee.includes(ve.image)&&(ve.needsUpdate=!0)},Fe.requestPaint();return}let Xt;try{Xt=Fe.getElementImageDefaultSize(Me)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;Fe.requestPaint();return}let Tt=Math.ceil(Xt.width),Qe=Math.ceil(Xt.height);if(Tt===0||Qe===0)return;(ut||P.__width!==Tt||P.__height!==Qe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,Qe,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Tt,P.__height=Qe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Me,{width:Tt,height:Qe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ze.length>0){if(it&&ut){let Fe=Oe(ze[0]);t.texStorage2D(i.TEXTURE_2D,Pt,O,Fe.width,Fe.height)}for(let Fe=0,Xt=ze.length;Fe<Xt;Fe++)we=ze[Fe],it?Ye&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,st,xt,we):t.texImage2D(i.TEXTURE_2D,Fe,O,st,xt,we);R.generateMipmaps=!1}else if(it){if(ut){let Fe=Oe(Me);t.texStorage2D(i.TEXTURE_2D,Pt,O,Fe.width,Fe.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Me)}else t.texImage2D(i.TEXTURE_2D,0,O,st,xt,Me);S(R)&&R.mipmapsAutoUpdate===!0&&v(pe),Ze.__version=Be.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Vt(P,R,$){if(R.image.length!==6)return;let pe=Ve(P,R),_e=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let Be=n.get(_e);if(_e.version!==Be.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);let Ze=Cn.getPrimaries(Cn.workingColorSpace),be=R.colorSpace===Jr?null:Cn.getPrimaries(R.colorSpace),Me=R.colorSpace===Jr||Ze===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let st=R.isCompressedTexture||R.image[0].isCompressedTexture,xt=R.image[0]&&R.image[0].isDataTexture,O=[];for(let Qe=0;Qe<6;Qe++)!st&&!xt?O[Qe]=b(R.image[Qe],!0,s.maxCubemapSize):O[Qe]=xt?R.image[Qe].image:R.image[Qe],O[Qe]=ce(R,O[Qe]);let we=O[0],ze=r.convert(R.format,R.colorSpace),it=r.convert(R.type),ut=_(R.internalFormat,ze,it,R.normalized,R.colorSpace),Ye=R.isVideoTexture!==!0,Pt=Be.__version===void 0||pe===!0,Fe=_e.dataReady,Xt=E(R,we);Ne(i.TEXTURE_CUBE_MAP,R);let Tt;if(R.isDepthTexture){if(ut=h(R.format===_r,R.type),Pt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,we.width,we.height);else for(let Qe=0;Qe<6;Qe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,ut,we.width,we.height,0,ze,it,null)}else if(st){Ye&&Pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ut,we.width,we.height);for(let Qe=0;Qe<6;Qe++){Tt=O[Qe].mipmaps;for(let ee=0;ee<Tt.length;ee++){let Ee=Tt[ee];R.format!==as?ze!==null?Ye?Fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee,0,0,Ee.width,Ee.height,ze,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee,ut,Ee.width,Ee.height,0,Ee.data):pn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee,0,0,Ee.width,Ee.height,ze,it,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee,ut,Ee.width,Ee.height,0,ze,it,Ee.data)}}}else{if(Tt=R.mipmaps,Ye&&Pt){Tt.length>0&&Xt++;let Qe=Oe(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ut,Qe.width,Qe.height)}for(let Qe=0;Qe<6;Qe++)if(xt){Ye?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,O[Qe].width,O[Qe].height,ze,it,O[Qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,ut,O[Qe].width,O[Qe].height,0,ze,it,O[Qe].data);for(let ee=0;ee<Tt.length;ee++){let ve=Tt[ee].image[Qe].image;Ye?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee+1,0,0,ve.width,ve.height,ze,it,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee+1,ut,ve.width,ve.height,0,ze,it,ve.data)}}else{Ye?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,ze,it,O[Qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,ut,ze,it,O[Qe]);for(let ee=0;ee<Tt.length;ee++){let Ee=Tt[ee];Ye?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee+1,0,0,ze,it,Ee.image[Qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,ee+1,ut,ze,it,Ee.image[Qe])}}}S(R)&&R.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Be.__version=_e.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Ge(P,R,$,pe,_e,Be){let Ze=r.convert($.format,$.colorSpace),be=r.convert($.type),Me=_($.internalFormat,Ze,be,$.normalized,$.colorSpace),st=n.get(R),xt=n.get($);if(xt.__renderTarget=R,!st.__hasExternalTextures){let O=Math.max(1,R.width>>Be),we=Math.max(1,R.height>>Be);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Be,Me,O,we,R.depth,0,Ze,be,null):t.texImage2D(_e,Be,Me,O,we,0,Ze,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),re(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,_e,xt.__webglTexture,0,tn(R)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,_e,xt.__webglTexture,Be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),R.depthBuffer){let pe=R.depthTexture,_e=pe&&pe.isDepthTexture?pe.type:null,Be=h(R.stencilBuffer,_e),Ze=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(R),Be,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(R),Be,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ze,i.RENDERBUFFER,P)}else{let pe=R.textures;for(let _e=0;_e<pe.length;_e++){let Be=pe[_e],Ze=r.convert(Be.format,Be.colorSpace),be=r.convert(Be.type),Me=_(Be.internalFormat,Ze,be,Be.normalized,Be.colorSpace);re(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(R),Me,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(R),Me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Me,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(P,R,$){let pe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(R.depthTexture);_e.__renderTarget=R;let Be=pe?R.depthTexture.image[0]:R.depthTexture.image;(!_e.__webglTexture||Be.width!==R.width||Be.height!==R.height)&&(Be.width=R.width,Be.height=R.height,R.depthTexture.needsUpdate=!0),pe?K(R.depthTexture,0):le(R.depthTexture,0);let Ze=_e.__webglTexture,be=tn(R),Me=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,st=R.depthTexture.format===_r?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===dr)re(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Me,Ze,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,st,Me,Ze,0);else if(R.depthTexture.format===_r)re(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Me,Ze,0,be):i.framebufferTexture2D(i.FRAMEBUFFER,st,Me,Ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(P){let R=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let pe=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pe){let _e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pe.removeEventListener("dispose",_e)};pe.addEventListener("dispose",_e),R.__depthDisposeCallback=_e}R.__boundDepthTexture=pe}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let pe=0;pe<6;pe++)ot(R.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?ot(R.__webglFramebuffer[0],P,0):ot(R.__webglFramebuffer,P,0);else if($){R.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[pe]),R.__webglDepthbuffer[pe]===void 0)R.__webglDepthbuffer[pe]=i.createRenderbuffer(),Ce(R.__webglDepthbuffer[pe],P,!1);else{let _e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=R.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Be)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ce(R.__webglDepthbuffer,P,!1);else{let _e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Be),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(P,R,$){let pe=n.get(P);R!==void 0&&Ge(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&je(P)}function $e(P){let R=P.texture,$=n.get(P),pe=n.get(R);P.addEventListener("dispose",X),A(P);let _e=P.textures,Be=P.isWebGLCubeRenderTarget===!0,Ze=_e.length>1;if(Ze||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=R.version,o.memory.textures++),Be){$.__webglFramebuffer=[];for(let be=0;be<6;be++)if(R.mipmaps.length>0){$.__webglFramebuffer[be]=[];for(let Me=0;Me<R.mipmaps.length;Me++)$.__webglFramebuffer[be][Me]=i.createFramebuffer()}else $.__webglFramebuffer[be]=i.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let be=0;be<R.mipmaps.length;be++)$.__webglFramebuffer[be]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ze)for(let be=0,Me=_e.length;be<Me;be++){let st=n.get(_e[be]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&re(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let be=0;be<_e.length;be++){let Me=_e[be];$.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[be]);let st=r.convert(Me.format,Me.colorSpace),xt=r.convert(Me.type),O=_(Me.internalFormat,st,xt,Me.normalized,Me.colorSpace,P.isXRRenderTarget===!0),we=tn(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,we,O,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,$.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Be){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,R);for(let be=0;be<6;be++)if(R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)Ge($.__webglFramebuffer[be][Me],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Me);else Ge($.__webglFramebuffer[be],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);S(R)?v(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ze){for(let be=0,Me=_e.length;be<Me;be++){let st=_e[be],xt=n.get(st),O=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,xt.__webglTexture),Ne(O,st),Ge($.__webglFramebuffer,P,st,i.COLOR_ATTACHMENT0+be,O,0),S(st)&&v(O)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(be=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,pe.__webglTexture),Ne(be,R),R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)Ge($.__webglFramebuffer[Me],P,R,i.COLOR_ATTACHMENT0,be,Me);else Ge($.__webglFramebuffer,P,R,i.COLOR_ATTACHMENT0,be,0);S(R)?v(be):R.mipmaps.length>0&&i.texParameteri(be,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&je(P)}function D(P){let R=P.textures;for(let $=0,pe=R.length;$<pe;$++){let _e=R[$];if(S(_e)&&_e.mipmapsAutoUpdate===!0){let Be=T(P),Ze=n.get(_e).__webglTexture;t.bindTexture(Be,Ze),v(Be),t.unbindTexture()}}}let qt=[];function rt(P){if(P.samples>0){if(re(P)===!1){let R=P.textures,$=P.width,pe=P.height,_e=i.COLOR_BUFFER_BIT,Be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ze=n.get(P),be=R.length>1;if(be)for(let st=0;st<R.length;st++)t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let st=0;st<R.length;st++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[st]);let xt=n.get(R[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,$,pe,0,0,$,pe,_e,i.NEAREST),a===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+st),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&qt.push(Be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let st=0;st<R.length;st++){t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[st]);let xt=n.get(R[st]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&a){let R=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function tn(P){return Math.min(s.maxSamples,P.samples)}function re(P){let R=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Pe(P){let R=o.render.frame;m.get(P)!==R&&(m.set(P,R),P.update())}function ce(P,R){let $=P.colorSpace,pe=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Ko&&$!==Jr&&(Cn.getTransfer($)===Jn?(pe!==as||_e!==Is)&&pn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):hn("WebGLTextures: Unsupported texture color space:",$)),R}function Oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=L,this.getTextureUnits=Y,this.setTextureUnits=de,this.setTexture2D=le,this.setTexture2DArray=he,this.setTexture3D=Re,this.setTextureCube=K,this.rebindTextures=bt,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=re,this.dispose=N}function NM(i,e){function t(n,s=Jr){let r,o=Cn.getTransfer(s);if(n===Is)return i.UNSIGNED_BYTE;if(n===Uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yp)return i.BYTE;if(n===vp)return i.SHORT;if(n===pl)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===js)return i.UNSIGNED_INT;if(n===Ps)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===Sp)return i.ALPHA;if(n===Mp)return i.RGB;if(n===as)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===Bh)return i.RED_INTEGER;if(n===yo)return i.RG;if(n===kh)return i.RG_INTEGER;if(n===zh)return i.RGBA_INTEGER;if(n===_c||n===bc||n===Sc||n===Mc)if(o===Jn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_c)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hh||n===Vh||n===Wh||n===Gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===Xh||n===Yh||n===$h||n===Jh||n===wc||n===Zh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qh||n===Xh)return o===Jn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yh)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$h)return r.COMPRESSED_R11_EAC;if(n===Jh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wc)return r.COMPRESSED_RG11_EAC;if(n===Zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kh||n===jh||n===Qh||n===ef||n===tf||n===nf||n===sf||n===rf||n===of||n===af||n===lf||n===cf||n===uf||n===hf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kh)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jh)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qh)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ef)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===of)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===af)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hf)return o===Jn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ff||n===df||n===pf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ff)return o===Jn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===df)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mf||n===gf||n===Ec||n===xf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FM=`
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

}`,Jp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _i({vertexShader:UM,fragmentShader:FM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zp=class extends pr{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,m=null,g=null,u=null,x=null,y=null,M=typeof XRWebGLBinding<"u",d=new Jp,f={},b=t.getContextAttributes(),S=null,v=null,T=[],_=[],h=new Sn,E=null,A=null,I=new Oi;I.viewport=new ti;let k=new Oi;k.viewport=new ti;let X=[I,k],U=new Rh,W=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let le=T[V];return le===void 0&&(le=new ll,T[V]=le),le.getTargetRaySpace()},this.getControllerGrip=function(V){let le=T[V];return le===void 0&&(le=new ll,T[V]=le),le.getGripSpace()},this.getHand=function(V){let le=T[V];return le===void 0&&(le=new ll,T[V]=le),le.getHandSpace()};function B(V){let le=_.indexOf(V.inputSource);if(le===-1)return;let he=T[le];he!==void 0&&(he.update(V.inputSource,V.frame,c||o),he.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",G);for(let V=0;V<T.length;V++){let le=_[V];le!==null&&(_[V]=null,T[V].disconnect(le))}W=null,N=null,d.reset();for(let V in f)delete f[V];if(e.setRenderTarget(S),x=null,u=null,g=null,s=null,v=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(h.width,h.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&pn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,n.isPresenting===!0&&pn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:x},this.getBinding=function(){return g===null&&M&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(h),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Re=null,K=null;b.depth&&(K=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?_r:dr,Re=b.stencil?sa:js);let Se={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new os(u.textureWidth,u.textureHeight,{format:as,type:Is,depthTexture:new Yr(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let he={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new os(x.framebufferWidth,x.framebufferHeight,{format:as,type:Is,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(V){for(let le=0;le<V.removed.length;le++){let he=V.removed[le],Re=_.indexOf(he);Re>=0&&(_[Re]=null,T[Re].disconnect(he))}for(let le=0;le<V.added.length;le++){let he=V.added[le],Re=_.indexOf(he);if(Re===-1){for(let Se=0;Se<T.length;Se++)if(Se>=_.length){_.push(he),Re=Se;break}else if(_[Se]===null){_[Se]=he,Re=Se;break}if(Re===-1)break}let K=T[Re];K&&K.connect(he)}}function F(V,le){le===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(le.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let le=V.near,he=V.far;d.texture!==null&&(d.depthNear>0&&(le=d.depthNear),d.depthFar>0&&(he=d.depthFar)),U.near=k.near=I.near=le,U.far=k.far=I.far=he,(W!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,N=U.far),U.layers.mask=V.layers.mask|6,I.layers.mask=U.layers.mask&-5,k.layers.mask=U.layers.mask&-3;let Re=V.parent,K=U.cameras;F(U,Re);for(let Se=0;Se<K.length;Se++)F(K[Se],Re);U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),L(V,U,Re)};function L(V,le,he){he===null?V.matrix.copy(le.matrixWorld):(V.matrix.copy(he.matrixWorld),V.matrix.invert(),V.matrix.multiply(le.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(le.projectionMatrix),V.projectionMatrixInverse.copy(le.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=oh*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&x===null))return a},this.setFoveation=function(V){a=V,u!==null&&(u.fixedFoveation=V),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=V)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(V){return f[V]};let Y=null;function de(V,le){if(m=le.getViewerPose(c||o),y=le,m!==null){let he=m.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let Re=!1;he.length!==U.cameras.length&&(U.cameras.length=0,Re=!0);for(let ae=0;ae<he.length;ae++){let Ne=he[ae],Ve=null;if(x!==null)Ve=x.getViewport(Ne);else{let p=g.getViewSubImage(u,Ne);Ve=p.viewport,ae===0&&(e.setRenderTargetTextures(v,p.colorTexture,p.depthStencilTexture),e.setRenderTarget(v))}let Je=X[ae];Je===void 0&&(Je=new Oi,Je.layers.enable(ae),Je.viewport=new ti,X[ae]=Je),Je.matrix.fromArray(Ne.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Ne.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),ae===0&&(U.matrix.copy(Je.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Re===!0&&U.cameras.push(Je)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){g=n.getBinding();let ae=g.getDepthInformation(he[0]);ae&&ae.isValid&&ae.texture&&d.init(ae,s.renderState)}if(K&&K.includes("camera-access")&&M){e.state.unbindTexture(),g=n.getBinding();for(let ae=0;ae<he.length;ae++){let Ne=he[ae].camera;if(Ne){let Ve=f[Ne];Ve||(Ve=new lc,f[Ne]=Ve);let Je=g.getCameraImage(Ne);Ve.sourceTexture=Je}}}}for(let he=0;he<T.length;he++){let Re=_[he],K=T[he];Re!==null&&K!==void 0&&K.update(Re,le,c||o)}Y&&Y(V,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),y=null}let Z=new tx;Z.setAnimationLoop(de),this.setAnimationLoop=function(V){Y=V},this.dispose=function(){}}},OM=new Mn,hx=new yn;hx.set(-1,0,0,0,1,0,0,0,1);function BM(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,Pp(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,b,S,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),g(d,f)):f.isMeshPhongMaterial?(r(d,f),m(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),u(d,f),f.isMeshPhysicalMaterial&&x(d,f,v)):f.isMeshMatcapMaterial?(r(d,f),y(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),M(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&l(d,f)):f.isPointsMaterial?a(d,f,b,S):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===ki&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===ki&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let b=e.get(f),S=b.envMap,v=b.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(hx),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function l(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function a(d,f,b,S){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*b,d.scale.value=S*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function m(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function g(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function x(d,f,b){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ki&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,f){f.matcap&&(d.matcap.value=f.matcap)}function M(d,f){let b=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,e,t,n){let s={},r={};function o(b,S){let v=S.program;n.uniformBlockBinding(b,v,s[b.id])}function l(b,S){let v=s[b.id];v===void 0&&(y(b),v=a(b),s[b.id]=v,b.addEventListener("dispose",d));let T=S.program;n.updateUBOMapping(b,T);let _=e.render.frame;r[b.id]!==_&&(c(b),r[b.id]=_)}function a(b){let S=i.createBuffer(),v=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],v=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,h=v.length;_<h;_++){let E=v[_];if(Array.isArray(E))for(let A=0,I=E.length;A<I;A++)m(E[A],_,A,T);else m(E,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,S,v,T){if(u(b,S,v,T)===!0){let _=b.__offset,h=b.value;if(Array.isArray(h)){let E=0;for(let A=0;A<h.length;A++){let I=h[A],k=M(I,!0);g(I,b.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,b.__data)}}function g(b,S,v){typeof b=="number"||typeof b=="boolean"?S[v]=b:b.isMatrix3?(S[v]=b.elements[0],S[v+1]=b.elements[1],S[v+2]=b.elements[2],S[v+3]=0,S[v+4]=b.elements[3],S[v+5]=b.elements[4],S[v+6]=b.elements[5],S[v+7]=0,S[v+8]=b.elements[6],S[v+9]=b.elements[7],S[v+10]=b.elements[8],S[v+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-v),v):b.toArray(S,v)}function u(b,S,v,T){let _=b.value,h=S+"_"+v;if(Array.isArray(_)){T[h]===void 0&&(T[h]=[]);let E=T[h],A=!1;for(let I=0;I<_.length;I++)x(_[I],E,I)===!0&&(A=!0);return A}return x(_,T,h)}function x(b,S,v){if(S[v]===void 0)return typeof b=="number"||typeof b=="boolean"?S[v]=b:ArrayBuffer.isView(b)?S[v]=b.slice():S[v]=b.clone(),!0;{let T=S[v];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return S[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function y(b){let S=b.uniforms,v=0,T=16;for(let h=0,E=S.length;h<E;h++){let A=Array.isArray(S[h])?S[h]:[S[h]];for(let I=0,k=A.length;I<k;I++){let X=A[I],U=Array.isArray(X.value)?X.value:[X.value],W=Array.isArray(S[h])||Array.isArray(X.value),N=v;for(let z=0,G=U.length;z<G;z++){let F=U[z],L=M(F,W),Y=v%T,de=Y%L.boundary,Z=Y+de;v+=de,Z!==0&&T-Z<L.storage&&(v+=T-Z),z===0&&(N=v),v+=L.storage}let B=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new B((v-N)/Float32Array.BYTES_PER_ELEMENT),X.__offset=N}}let _=v%T;return _>0&&(v+=T-_),b.__size=v,b.__cache={},this}function M(b,S){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?pn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):pn("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(b){let S=b.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:l,dispose:f}}var zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),br=null;function HM(){return br===null&&(br=new Ks(zM,16,16,yo,Qs),br.name="DFG_LUT",br.minFilter=vi,br.magFilter=vi,br.wrapS=hr,br.wrapT=hr,br.generateMipmaps=!1,br.needsUpdate=!0),br}var wf=class{constructor(e={}){let{canvas:t=Tg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:x=Is}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let M=x,d=new Set([zh,kh,Bh]),f=new Set([Is,js,pl,sa,Uh,Fh]),b=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,h=[],E=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,X=null,U=null,W=null,N=null;this._outputColorSpace=Rs;let B=0,z=0,G=null,F=-1,L=null,Y=new ti,de=new ti,Z=null,V=new Bn(0),le=0,he=t.width,Re=t.height,K=1,Se=null,ge=null,ae=new ti(0,0,he,Re),Ne=new ti(0,0,he,Re),Ve=!1,Je=new ta,p=new fh,We=!1,Vt=!1,Ge=new Mn,Ce=new fe,ot=new ti,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function $e(){return G===null?K:1}let D=n;function qt(C,H){return t.getContext(C,H)}let rt,tn,re,Pe,ce,Oe,P,R,$,pe,_e,Be,Ze,be,Me,st,xt,O,we,ze,it,ut,Ye;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),D===null){let H="webgl2";if(D=qt(H,C),D===null)throw qt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(C){throw t.removeEventListener("webglcontextlost",Xt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),hn("WebGLRenderer: "+C.message),C}function Pt(){rt=new jb(D),rt.init(),it=new NM(D,rt),tn=new Hb(D,rt,e,it),re=new LM(D,rt),tn.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),U=D.createFramebuffer(),W=D.createFramebuffer(),N=D.createFramebuffer(),Pe=new tS(D),ce=new yM,Oe=new DM(D,rt,re,ce,tn,it,Pe),P=new Kb(I),R=new ev(D),ut=new kb(D,R),$=new Qb(D,R,Pe,ut),pe=new iS(D,$,R,ut,Pe),O=new nS(D,tn,Oe),Me=new Vb(ce),_e=new xM(I,P,rt,tn,ut,Me),Be=new BM(I,ce),Ze=new _M,be=new TM(rt),xt=new Bb(I,P,re,pe,y,a),st=new PM(I,pe,tn),Ye=new kM(D,Pe,tn,re),we=new zb(D,rt,Pe),ze=new eS(D,rt,Pe),Pe.programs=_e.programs,I.capabilities=tn,I.extensions=rt,I.properties=ce,I.renderLists=Ze,I.shadowMap=st,I.state=re,I.info=Pe}M!==Is&&(A=new rS(M,t.width,t.height,l,s,r));let Fe=new Zp(I,D);this.xr=Fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C===void 0||C===K||(K=C,this.setSize(he,Re,!1))},this.getSize=function(C){return C.set(he,Re)},this.setSize=function(C,H,se=!0){if(Fe.isPresenting){pn("WebGLRenderer: Can't change size while VR device is presenting.");return}he=C,Re=H,t.width=Math.floor(C*K),t.height=Math.floor(H*K),se===!0&&(t.style.width=C+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(he*K,Re*K).floor()},this.setDrawingBufferSize=function(C,H,se){he=C,Re=H,K=se,t.width=Math.floor(C*se),t.height=Math.floor(H*se),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(M===Is){hn("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){pn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Y)},this.getViewport=function(C){return C.copy(ae)},this.setViewport=function(C,H,se,ie){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,H,se,ie),re.viewport(Y.copy(ae).multiplyScalar($e()).round())},this.getScissor=function(C){return C.copy(Ne)},this.setScissor=function(C,H,se,ie){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,H,se,ie),re.scissor(de.copy(Ne).multiplyScalar($e()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(C){re.setScissorTest(Ve=C)},this.setOpaqueSort=function(C){Se=C},this.setTransparentSort=function(C){ge=C},this.getClearColor=function(C){return C.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,se=!0){let ie=0;if(C){let ue=!1;if(G!==null){let et=G.texture.format;ue=d.has(et)}if(ue){let et=G.texture.type,Ie=f.has(et),Xe=xt.getClearColor(),tt=xt.getClearAlpha(),gt=Xe.r,Dt=Xe.g,Yt=Xe.b;Ie?(b[0]=gt,b[1]=Dt,b[2]=Yt,b[3]=tt,D.clearBufferuiv(D.COLOR,0,b)):(S[0]=gt,S[1]=Dt,S[2]=Yt,S[3]=tt,D.clearBufferiv(D.COLOR,0,S))}else ie|=D.COLOR_BUFFER_BIT}H&&(ie|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&D.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),X=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Xt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),A!==null&&A.dispose(),xt.dispose(),Ze.dispose(),be.dispose(),Oe.dispose(),ce.dispose(),P.dispose(),pe.dispose(),$.dispose(),ut.dispose(),Ye.dispose(),_e.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",St),Fe.removeEventListener("sessionend",Wt),Qt.stop()};function Xt(C){C.preventDefault(),Cp("WebGLRenderer: Context Lost."),k=!0}function Tt(){Cp("WebGLRenderer: Context Restored."),k=!1;let C=Pe.autoReset,H=st.enabled,se=st.autoUpdate,ie=st.needsUpdate,ue=st.type;Pt(),Pe.autoReset=C,st.enabled=H,st.autoUpdate=se,st.needsUpdate=ie,st.type=ue}function Qe(C){hn("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ee(C){let H=C.target;H.removeEventListener("dispose",ee),Ee(H)}function Ee(C){ve(C),ce.remove(C)}function ve(C){let H=ce.get(C).programs;H!==void 0&&(H.forEach(function(se){_e.releaseProgram(se)}),(C.isShaderMaterial||C.isNodeMaterial)&&_e.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,se,ie,ue,et){H===null&&(H=je);let Ie=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Xe=At(C,H,se,ie,ue);re.setMaterial(ie,Ie);let tt=se.index,gt=1;if(ie.wireframe===!0){if(tt=$.getWireframeAttribute(se),tt===void 0)return;gt=2}let Dt=se.drawRange,Yt=se.attributes.position,yt=Dt.start*gt,zt=(Dt.start+Dt.count)*gt;et!==null&&(yt=Math.max(yt,et.start*gt),zt=Math.min(zt,(et.start+et.count)*gt)),tt!==null?(yt=Math.max(yt,0),zt=Math.min(zt,tt.count)):Yt!=null&&(yt=Math.max(yt,0),zt=Math.min(zt,Yt.count));let fn=zt-yt;if(fn<0||fn===1/0)return;ut.setup(ue,ie,Xe,se,tt);let dn,xn=we;if(tt!==null&&(dn=R.get(tt),xn=ze,xn.setIndex(dn)),ue.isMesh)ie.wireframe===!0?(re.setLineWidth(ie.wireframeLinewidth*$e()),xn.setMode(D.LINES)):xn.setMode(D.TRIANGLES);else if(ue.isLine){let ei=ie.linewidth;ei===void 0&&(ei=1),re.setLineWidth(ei*$e()),ue.isLineSegments?xn.setMode(D.LINES):ue.isLineLoop?xn.setMode(D.LINE_LOOP):xn.setMode(D.LINE_STRIP)}else ue.isPoints?xn.setMode(D.POINTS):ue.isSprite&&xn.setMode(D.TRIANGLES);if(ue.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))xn.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let ei=ue._multiDrawStarts,It=ue._multiDrawCounts,ui=ue._multiDrawCount,Mt=tt?R.get(tt).bytesPerElement:1,en=ce.get(ie).currentProgram.getUniforms();for(let rn=0;rn<ui;rn++)en.setValue(D,"_gl_DrawID",rn),xn.render(ei[rn]/Mt,It[rn])}else if(ue.isInstancedMesh)xn.renderInstances(yt,fn,ue.count);else if(se.isInstancedBufferGeometry){let ei=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,It=Math.min(se.instanceCount,ei);xn.renderInstances(yt,fn,It)}else xn.render(yt,fn)};function qe(C,H,se,ie){X!==null&&C.isNodeMaterial&&X.setObject(ie,C),We===!0&&Me.setState(C,se,!1),C.transparent===!0&&C.side===xr&&C.forceSinglePass===!1?(C.side=ki,C.needsUpdate=!0,Ae(C,H,ie),C.side=go,C.needsUpdate=!0,Ae(C,H,ie),C.side=xr):Ae(C,H,ie)}this.compile=function(C,H,se=null){se===null&&(se=C),X!==null&&X.renderStart(C,H,se),_=be.get(se),_.init(H),E.push(_),se.traverseVisible(function(ue){ue.isLight&&ue.layers.test(H.layers)&&(_.pushLight(ue),ue.castShadow&&_.pushShadow(ue))}),C!==se&&C.traverseVisible(function(ue){ue.isLight&&ue.layers.test(H.layers)&&(_.pushLight(ue),ue.castShadow&&_.pushShadow(ue))}),_.setupLights(),X!==null&&X.updateLights(_.state.lightsArray),Vt=this.localClippingEnabled,We=Me.init(this.clippingPlanes,Vt),We===!0&&Me.setGlobalState(this.clippingPlanes,H),X!==null&&st.render(_.state.shadowsArray,se,H);let ie=new Set;return C.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let et=ue.material;if(et)if(Array.isArray(et))for(let Ie=0;Ie<et.length;Ie++){let Xe=et[Ie];qe(Xe,se,H,ue),ie.add(Xe)}else qe(et,se,H,ue),ie.add(et)}),_=E.pop(),X!==null&&X.renderEnd(),ie},this.compileAsync=function(C,H,se=null){let ie=this.compile(C,H,se);return new Promise(ue=>{function et(){if(ie.forEach(function(Ie){let tt=ce.get(Ie).currentProgram;(tt===void 0||tt.isReady())&&ie.delete(Ie)}),ie.size===0){ue(C);return}setTimeout(et,10)}rt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let He=null;function dt(C){He&&He(C)}function St(){Qt.stop()}function Wt(){Qt.start()}let Qt=new tx;Qt.setAnimationLoop(dt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(C){He=C,Fe.setAnimationLoop(C),C===null?Qt.stop():Qt.start()},Fe.addEventListener("sessionstart",St),Fe.addEventListener("sessionend",Wt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){hn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;X!==null&&X.renderStart(C,H);let se=Fe.enabled===!0&&Fe.isPresenting===!0,ie=A!==null&&(G===null||se)&&A.begin(I,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(H),H=Fe.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,H,G),_=be.get(C,E.length),_.init(H),_.state.textureUnits=Oe.getTextureUnits(),E.push(_),Ge.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?p.setFromArrayCamera(H):Je.setFromProjectionMatrix(Ge,Bs,H.reversedDepth),Vt=this.localClippingEnabled,We=Me.init(this.clippingPlanes,Vt),T=Ze.get(C,h.length),T.init(),h.push(T),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){let Ie=I.xr.getDepthSensingMesh();Ie!==null&&Ot(Ie,H,-1/0,I.sortObjects)}Ot(C,H,0,I.sortObjects),T.finish(),X!==null&&X.updateLights(_.state.lightsArray),I.sortObjects===!0&&T.sort(Se,ge),bt=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,bt&&xt.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),We===!0&&Me.beginShadows();let ue=_.state.shadowsArray;if(st.render(ue,C,H),We===!0&&Me.endShadows(),(ie&&A.hasRenderPass())===!1){let Ie=T.opaque,Xe=T.transmissive;if(_.setupLights(),H.isArrayCamera){let tt=H.cameras;if(Xe.length>0)for(let gt=0,Dt=tt.length;gt<Dt;gt++){let Yt=tt[gt];Kt(Ie,Xe,C,Yt)}bt&&xt.render(C);for(let gt=0,Dt=tt.length;gt<Dt;gt++){let Yt=tt[gt];Bt(T,C,Yt,Yt.viewport)}}else Xe.length>0&&Kt(Ie,Xe,C,H),bt&&xt.render(C),Bt(T,C,H)}G!==null&&z===0&&(Oe.updateMultisampleRenderTarget(G),Oe.updateRenderTargetMipmap(G)),ie&&A.end(I),C.isScene===!0&&C.onAfterRender(I,C,H),ut.resetDefaultState(),F=-1,L=null,E.pop(),E.length>0?(_=E[E.length-1],Oe.setTextureUnits(_.state.textureUnits),We===!0&&Me.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,h.pop(),h.length>0?T=h[h.length-1]:T=null,X!==null&&X.renderEnd()};function Ot(C,H,se,ie){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let Ie=H.isArrayCamera?p:Je;if(!C.frustumCulled||C.intersectsFrustum(Ie)){ie&&ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ge);let Xe=pe.update(C),tt=C.material;tt.visible&&T.push(C,Xe,tt,se,ot.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Ie=H.isArrayCamera?p:Je;if(!C.frustumCulled||C.intersectsFrustum(Ie)){let Xe=pe.update(C),tt=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ot.copy(C.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ot.copy(Xe.boundingSphere.center)),ot.applyMatrix4(C.matrixWorld).applyMatrix4(Ge)),Array.isArray(tt)){let gt=Xe.groups;for(let Dt=0,Yt=gt.length;Dt<Yt;Dt++){let yt=gt[Dt],zt=tt[yt.materialIndex];zt&&zt.visible&&T.push(C,Xe,zt,se,ot.z,yt,H)}}else tt.visible&&T.push(C,Xe,tt,se,ot.z,null,H)}}}let et=C.children;for(let Ie=0,Xe=et.length;Ie<Xe;Ie++)Ot(et[Ie],H,se,ie)}function Bt(C,H,se,ie){let{opaque:ue,transmissive:et,transparent:Ie}=C;_.setupLightsView(se),We===!0&&Me.setGlobalState(I.clippingPlanes,se),ie&&re.viewport(Y.copy(ie)),ue.length>0&&Tn(ue,H,se),et.length>0&&Tn(et,H,se),Ie.length>0&&Tn(Ie,H,se),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Kt(C,H,se,ie){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ie.id]===void 0){let yt=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ie.id]=new os(1,1,{generateMipmaps:!0,type:yt?Qs:Is,minFilter:vr,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let et=_.state.transmissionRenderTarget[ie.id],Ie=ie.viewport||Y;et.setSize(Ie.z*I.transmissionResolutionScale,Ie.w*I.transmissionResolutionScale);let Xe=I.getRenderTarget(),tt=I.getActiveCubeFace(),gt=I.getActiveMipmapLevel();I.setRenderTarget(et),I.getClearColor(V),le=I.getClearAlpha(),le<1&&I.setClearColor(16777215,.5),I.clear(),bt&&xt.render(se);let Dt=I.toneMapping;I.toneMapping=yr;let Yt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),_.setupLightsView(ie),We===!0&&Me.setGlobalState(I.clippingPlanes,ie),Tn(C,se,ie),Oe.updateMultisampleRenderTarget(et),Oe.updateRenderTargetMipmap(et),rt.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let zt=0,fn=H.length;zt<fn;zt++){let dn=H[zt],{object:xn,geometry:ei,material:It,group:ui}=dn;if(It.side===xr&&xn.layers.test(ie.layers)){let Mt=It.side;It.side=ki,It.needsUpdate=!0,J(xn,se,ie,ei,It,ui),It.side=Mt,It.needsUpdate=!0,yt=!0}}yt===!0&&(Oe.updateMultisampleRenderTarget(et),Oe.updateRenderTargetMipmap(et))}I.setRenderTarget(Xe,tt,gt),I.setClearColor(V,le),Yt!==void 0&&(ie.viewport=Yt),I.toneMapping=Dt}function Tn(C,H,se){let ie=H.isScene===!0?H.overrideMaterial:null;for(let ue=0,et=C.length;ue<et;ue++){let Ie=C[ue],{object:Xe,geometry:tt,group:gt}=Ie,Dt=Ie.material;Dt.allowOverride===!0&&ie!==null&&(Dt=ie),Xe.layers.test(se.layers)&&J(Xe,H,se,tt,Dt,gt)}}function J(C,H,se,ie,ue,et){X!==null&&ue.isNodeMaterial&&X.setObject(C,ue),C.onBeforeRender(I,H,se,ie,ue,et),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ue.onBeforeRender(I,H,se,ie,C,et),ue.transparent===!0&&ue.side===xr&&ue.forceSinglePass===!1?(ue.side=ki,ue.needsUpdate=!0,I.renderBufferDirect(se,H,ie,ue,C,et),ue.side=go,ue.needsUpdate=!0,I.renderBufferDirect(se,H,ie,ue,C,et),ue.side=xr):I.renderBufferDirect(se,H,ie,ue,C,et),C.onAfterRender(I,H,se,ie,ue,et)}function Te(C){let H=0;for(let se of C)se.texture!==null&&H++;return H}function Ae(C,H,se){H.isScene!==!0&&(H=je);let ie=ce.get(C),ue=_.state.lights,et=_.state.shadowsArray,Ie=ue.state.version,Xe=_e.getParameters(C,ue.state,et,H,se,_.state.lightProbeGridArray),tt=_e.getProgramCacheKey(Xe),gt=ie.programs;ie.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,ie.fog=H.fog;let Dt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ie.envMap=P.get(C.envMap||ie.environment,Dt),ie.envMapRotation=ie.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,gt===void 0&&(C.addEventListener("dispose",ee),gt=new Map,ie.programs=gt,ie.programVariants=new Map);let Yt=gt.get(tt);if(Yt!==void 0){if(ie.currentProgram===Yt&&ie.lightsStateVersion===Ie)return pt(C,Xe),Yt}else Xe.uniforms=_e.getUniforms(C),X!==null&&C.isNodeMaterial&&X.build(C,se,Xe),C.onBeforeCompile(Xe,I),Yt=_e.acquireProgram(Xe,tt),gt.set(tt,Yt),ie.uniforms=Xe.uniforms;let yt=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(yt.clippingPlanes=Me.uniform),pt(C,Xe),ie.needsLights=Le(C),ie.lightsStateVersion=Ie,ie.needsLights&&(yt.ambientLightColor.value=ue.state.ambient,yt.sunLights.value=ue.state.sun,yt.sunLightShadows.value=ue.state.sunShadow,yt.directionalLights.value=ue.state.directional,yt.directionalLightShadows.value=ue.state.directionalShadow,yt.spotLights.value=ue.state.spot,yt.spotLightShadows.value=ue.state.spotShadow,yt.rectAreaLights.value=ue.state.rectArea,yt.ltc_1.value=ue.state.rectAreaLTC1,yt.ltc_2.value=ue.state.rectAreaLTC2,yt.pointLights.value=ue.state.point,yt.pointLightShadows.value=ue.state.pointShadow,yt.hemisphereLights.value=ue.state.hemi,yt.sunShadowMatrix.value=ue.state.sunShadowMatrix,yt.sunShadowCascade.value=ue.state.sunShadowCascade,yt.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,yt.spotLightMatrix.value=ue.state.spotLightMatrix,yt.spotLightMap.value=ue.state.spotLightMap,yt.pointShadowMatrix.value=ue.state.pointShadowMatrix),ie.numLightProbeGrids=Te(_.state.lightProbeGridArray),ie.currentProgram=Yt,ie.uniformsList=null,Yt}function ke(C,H,se,ie,ue){let et=ce.get(C),Ie=et.currentProgram.id+","+ie+","+ue,Xe=et.programVariants.get(Ie);return Xe===void 0?(Xe=Ae(C,H,se),et.programVariants.set(Ie,Xe)):(et.currentProgram=Xe,et.uniformsList=null,et.outputColorSpace=ie,et.toneMapping=ue),Xe}function at(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=ml.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function pt(C,H){let se=ce.get(C);se.outputColorSpace=H.outputColorSpace,se.batching=H.batching,se.batchingColor=H.batchingColor,se.instancing=H.instancing,se.instancingColor=H.instancingColor,se.instancingMorph=H.instancingMorph,se.skinning=H.skinning,se.morphTargets=H.morphTargets,se.morphNormals=H.morphNormals,se.morphColors=H.morphColors,se.morphTargetsCount=H.morphTargetsCount,se.numClippingPlanes=H.numClippingPlanes,se.numIntersection=H.numClipIntersection,se.vertexAlphas=H.vertexAlphas,se.vertexTangents=H.vertexTangents,se.toneMapping=H.toneMapping}function At(C,H,se,ie,ue){H.isScene!==!0&&(H=je),Oe.resetTextureUnits();let et=H.fog,Ie=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?H.environment:null,Xe=G===null?I.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Cn.workingColorSpace,tt=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,gt=P.get(ie.envMap||Ie,tt),Dt=ie.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Yt=!!se.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),yt=!!se.morphAttributes.position,zt=!!se.morphAttributes.normal,fn=!!se.morphAttributes.color,dn=yr;ie.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(dn=I.toneMapping);let xn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ei=xn!==void 0?xn.length:0,It=ce.get(ie),ui=_.state.lights;if(We===!0&&(Vt===!0||C!==L)){let ye=C===L&&ie.id===F;Me.setState(ie,C,ye)}let Mt=!1,en=!1;ie.version===It.__version?It.needsLights&&It.lightsStateVersion!==ui.state.version||ue.isBatchedMesh&&It.batching===!1||!ue.isBatchedMesh&&It.batching===!0||ue.isBatchedMesh&&It.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&It.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&It.instancing===!1||!ue.isInstancedMesh&&It.instancing===!0||ue.isSkinnedMesh&&It.skinning===!1||!ue.isSkinnedMesh&&It.skinning===!0||ue.isInstancedMesh&&It.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&It.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&It.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&It.instancingMorph===!1&&ue.morphTexture!==null||It.envMap!==gt||ie.fog===!0&&It.fog!==et||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Me.numPlanes||It.numIntersection!==Me.numIntersection)||It.vertexAlphas!==Dt||It.vertexTangents!==Yt||It.morphTargets!==yt||It.morphNormals!==zt||It.morphColors!==fn||It.morphTargetsCount!==ei||It.numLightProbeGrids!==Te(_.state.lightProbeGridArray)?Mt=!0:(It.outputColorSpace!==Xe||It.toneMapping!==dn)&&(en=!0):(Mt=!0,It.__version=ie.version);let rn=It.currentProgram;(Mt===!0||en===!0)&&(rn=en===!0?ke(ie,H,ue,Xe,dn):Ae(ie,H,ue),X&&ie.isNodeMaterial&&X.onUpdateProgram(ie,rn,It));let q=!1,me=!1,j=!1,te=rn.getUniforms(),Ue=It.uniforms;if(re.useProgram(rn.program)&&(q=!0,me=!0,j=!0),ie.id!==F&&(F=ie.id,me=!0),q||L!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),te.setValue(D,"projectionMatrix",C.projectionMatrix),te.setValue(D,"viewMatrix",C.matrixWorldInverse);let ft=te.map.cameraPosition;ft!==void 0&&ft.setValue(D,Ce.setFromMatrixPosition(C.matrixWorld)),tn.logarithmicDepthBuffer&&te.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&te.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),L!==C&&(L=C,me=!0,j=!0)}if(It.needsLights&&(ui.state.sunShadowMap.length>0&&te.setValue(D,"sunShadowMap",ui.state.sunShadowMap,Oe),ui.state.directionalShadowMap.length>0&&te.setValue(D,"directionalShadowMap",ui.state.directionalShadowMap,Oe),ui.state.spotShadowMap.length>0&&te.setValue(D,"spotShadowMap",ui.state.spotShadowMap,Oe),ui.state.pointShadowMap.length>0&&te.setValue(D,"pointShadowMap",ui.state.pointShadowMap,Oe)),ue.isSkinnedMesh){te.setOptional(D,ue,"bindMatrix"),te.setOptional(D,ue,"bindMatrixInverse");let ye=ue.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),te.setValue(D,"boneTexture",ye.boneTexture,Oe))}ue.isBatchedMesh&&(te.setOptional(D,ue,"batchingTexture"),te.setValue(D,"batchingTexture",ue._matricesTexture,Oe),te.setOptional(D,ue,"batchingIdTexture"),te.setValue(D,"batchingIdTexture",ue._indirectTexture,Oe),te.setOptional(D,ue,"batchingColorTexture"),ue._colorsTexture!==null&&te.setValue(D,"batchingColorTexture",ue._colorsTexture,Oe));let nt=se.morphAttributes;if((nt.position!==void 0||nt.normal!==void 0||nt.color!==void 0)&&O.update(ue,se,rn),(me||It.receiveShadow!==ue.receiveShadow)&&(It.receiveShadow=ue.receiveShadow,te.setValue(D,"receiveShadow",ue.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&H.environment!==null&&(Ue.envMapIntensity.value=H.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=HM()),me){if(te.setValue(D,"toneMappingExposure",I.toneMappingExposure),It.needsLights&&nn(Ue,j),et&&ie.fog===!0&&Be.refreshFogUniforms(Ue,et),Be.refreshMaterialUniforms(Ue,ie,K,Re,_.state.transmissionRenderTarget[C.id]),It.needsLights&&It.numLightProbeGrids>0){let ye=v,ft=0;for(let jt of _.state.lightProbeGridArray)jt.texture!==null&&(ye.textures[ft]=jt.texture,ye.min[ft]=jt.boundingBox.min,ye.max[ft]=jt.boundingBox.max,ye.resolution[ft]=jt.resolution,ye.intensity[ft]=jt.intensity,ft++);for(let jt in ye)ye[jt].length=ft;Ue.probesSH.value=ye.textures,Ue.probesMin.value=ye.min,Ue.probesMax.value=ye.max,Ue.probesResolution.value=ye.resolution,Ue.probesIntensity.value=ye.intensity}ml.upload(D,at(It),Ue,Oe)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ml.upload(D,at(It),Ue,Oe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&te.setValue(D,"center",ue.center),te.setValue(D,"modelViewMatrix",ue.modelViewMatrix),te.setValue(D,"normalMatrix",ue.normalMatrix),te.setValue(D,"modelMatrix",ue.matrixWorld),ie.uniformsGroups!==void 0){let ye=ie.uniformsGroups;for(let ft=0,jt=ye.length;ft<jt;ft++){let Nt=ye[ft];Ye.update(Nt,rn),Ye.bind(Nt,rn)}}return rn}function nn(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Le(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,H,se){let ie=ce.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),ce.get(C.texture).__webglTexture=H,ce.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:se,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let se=ce.get(C);se.__webglFramebuffer=H,se.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,se=0){G=C,B=H,z=se;let ie=null,ue=!1,et=!1;if(C){let Xe=ce.get(C);if(Xe.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(D.FRAMEBUFFER,Xe.__webglFramebuffer),Y.copy(C.viewport),de.copy(C.scissor),Z=C.scissorTest,re.viewport(Y),re.scissor(de),re.setScissorTest(Z),F=-1;return}else if(Xe.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(Xe.__hasExternalTextures)Oe.rebindTextures(C,ce.get(C.texture).__webglTexture,ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Dt=C.depthTexture;if(Xe.__boundDepthTexture!==Dt){if(Dt!==null&&ce.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let tt=C.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(et=!0);let gt=ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(gt[H])?ie=gt[H][se]:ie=gt[H],ue=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?ie=ce.get(C).__webglMultisampledFramebuffer:Array.isArray(gt)?ie=gt[se]:ie=gt,Y.copy(C.viewport),de.copy(C.scissor),Z=C.scissorTest}else Y.copy(ae).multiplyScalar(K).round(),de.copy(Ne).multiplyScalar(K).round(),Z=Ve;if(se!==0&&(ie=U),re.bindFramebuffer(D.FRAMEBUFFER,ie)&&re.drawBuffers(C,ie),re.viewport(Y),re.scissor(de),re.setScissorTest(Z),ue){let Xe=ce.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Xe.__webglTexture,se)}else if(et){let Xe=H;for(let tt=0;tt<C.textures.length;tt++){let gt=ce.get(C.textures[tt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+tt,gt.__webglTexture,se,Xe)}}else if(C!==null&&se!==0){let Xe=ce.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xe.__webglTexture,se)}F=-1};function xe(C){let H=ce.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=tn.textureFormatReadable(C.format),H.__typeReadable=tn.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,se,ie,ue,et,Ie,Xe=0){if(!(C&&C.isWebGLRenderTarget)){hn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(tt=tt[Ie]),Array.isArray(tt)&&(tt=tt[0]),tt){let gt=re.getBoundFramebuffer(D.READ_FRAMEBUFFER);re.bindFramebuffer(D.READ_FRAMEBUFFER,tt);try{let Dt=C.textures[Xe],Yt=Dt.format,yt=Dt.type;C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe);let zt=xe(Dt);if(zt.__formatReadable===!1){hn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){hn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-ie&&se>=0&&se<=C.height-ue&&D.readPixels(H,se,ie,ue,it.convert(Yt),it.convert(yt),et)}finally{re.bindFramebuffer(D.READ_FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(C,H,se,ie,ue,et,Ie,Xe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(tt=tt[Ie]),Array.isArray(tt)&&(tt=tt[0]),tt)if(H>=0&&H<=C.width-ie&&se>=0&&se<=C.height-ue){let gt=re.getBoundFramebuffer(D.READ_FRAMEBUFFER);re.bindFramebuffer(D.READ_FRAMEBUFFER,tt);let Dt=C.textures[Xe],Yt=Dt.format,yt=Dt.type;C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe);let zt=xe(Dt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,fn),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),D.readPixels(H,se,ie,ue,it.convert(Yt),it.convert(yt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(D.READ_FRAMEBUFFER,gt);let dn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rg(D,dn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,fn),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(fn),D.deleteSync(dn),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,se=0){let ie=Math.pow(2,-se),ue=Math.floor(C.image.width*ie),et=Math.floor(C.image.height*ie),Ie=H!==null?H.x:0,Xe=H!==null?H.y:0;Oe.setTexture2D(C,0),re.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,se,0,0,Ie,Xe,ue,et),re.unbindTexture()},this.copyTextureToTexture=function(C,H,se=null,ie=null,ue=0,et=0){let Ie,Xe,tt,gt,Dt,Yt,yt,zt,fn,dn=C.isCompressedTexture?C.mipmaps[et]:C.image;if(se!==null)Ie=se.max.x-se.min.x,Xe=se.max.y-se.min.y,tt=se.isBox3?se.max.z-se.min.z:1,gt=se.min.x,Dt=se.min.y,Yt=se.isBox3?se.min.z:0;else{let te=Math.pow(2,-ue);Ie=Math.floor(C.width*te),Xe=Math.floor(C.height*te),C.isDataArrayTexture?tt=dn.depth:C.isData3DTexture?tt=Math.floor(dn.depth*te):tt=1,gt=0,Dt=0,Yt=0}ie!==null?(yt=ie.x,zt=ie.y,fn=ie.z):(yt=0,zt=0,fn=0);let xn=it.convert(H.format),ei=it.convert(H.type),It;H.isData3DTexture?(Oe.setTexture3D(H,0),It=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Oe.setTexture2DArray(H,0),It=D.TEXTURE_2D_ARRAY):(Oe.setTexture2D(H,0),It=D.TEXTURE_2D),re.activeTexture(D.TEXTURE0),re.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),re.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),re.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let ui=re.getParameter(D.UNPACK_ROW_LENGTH),Mt=re.getParameter(D.UNPACK_IMAGE_HEIGHT),en=re.getParameter(D.UNPACK_SKIP_PIXELS),rn=re.getParameter(D.UNPACK_SKIP_ROWS),q=re.getParameter(D.UNPACK_SKIP_IMAGES);re.pixelStorei(D.UNPACK_ROW_LENGTH,dn.width),re.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn.height),re.pixelStorei(D.UNPACK_SKIP_PIXELS,gt),re.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),re.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);let me=C.isDataArrayTexture||C.isData3DTexture,j=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let te=ce.get(C),Ue=ce.get(H),nt=ce.get(te.__renderTarget),ye=ce.get(Ue.__renderTarget);re.bindFramebuffer(D.READ_FRAMEBUFFER,nt.__webglFramebuffer),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ft=0;ft<tt;ft++)me&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(C).__webglTexture,ue,Yt+ft),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ce.get(H).__webglTexture,et,fn+ft)),D.blitFramebuffer(gt,Dt,gt+Ie,Dt+Xe,yt,zt,yt+Ie,zt+Xe,D.DEPTH_BUFFER_BIT,D.NEAREST);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ue!==0||C.isRenderTargetTexture||ce.has(C)){let te=ce.get(C),Ue=ce.get(H);re.bindFramebuffer(D.READ_FRAMEBUFFER,W),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,N);for(let nt=0;nt<tt;nt++)me?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,te.__webglTexture,ue,Yt+nt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,te.__webglTexture,ue),j?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.__webglTexture,et,fn+nt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,et),ue!==0?D.blitFramebuffer(gt,Dt,gt+Ie,Dt+Xe,yt,zt,yt+Ie,zt+Xe,D.COLOR_BUFFER_BIT,D.NEAREST):j?D.copyTexSubImage3D(It,et,yt,zt,fn+nt,gt,Dt,Ie,Xe):D.copyTexSubImage2D(It,et,yt,zt,gt,Dt,Ie,Xe);re.bindFramebuffer(D.READ_FRAMEBUFFER,null),re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else j?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(It,et,yt,zt,fn,Ie,Xe,tt,xn,ei,dn.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(It,et,yt,zt,fn,dn.width,dn.height,tt,xn,dn.data):D.texSubImage3D(It,et,yt,zt,fn,Ie,Xe,tt,xn,ei,dn):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,yt,zt,Ie,Xe,xn,ei,dn.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,yt,zt,dn.width,dn.height,xn,dn.data):D.texSubImage2D(D.TEXTURE_2D,et,yt,zt,Ie,Xe,xn,ei,dn);re.pixelStorei(D.UNPACK_ROW_LENGTH,ui),re.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt),re.pixelStorei(D.UNPACK_SKIP_PIXELS,en),re.pixelStorei(D.UNPACK_SKIP_ROWS,rn),re.pixelStorei(D.UNPACK_SKIP_IMAGES,q),et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&D.generateMipmap(It),re.unbindTexture()},this.initRenderTarget=function(C){ce.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){B=0,z=0,G=null,re.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}};var An=[.6101936608636911,.7086119932610606,.3543059966305303],Af=[[-.93,.52,-1.78],[.93,.52,-1.78],[-.93,.52,1.28],[.93,.52,1.28]],Mr=[-.42,1.06,1.3],Zr={ute:5.2,gum1:11,gum2:11,gum3:8,spinifex:1.7,rock1:1.9,rock2:1.9,mound:3.4,dune:14},Pc={dinoRight:12,dinoLeft:12,stall:6,chest:4,ride:5.2,robot:7.5},Rf={daisy:12.5,bloom:10.5,tulip:10,wattle:12,brush:12,toadstool:6,tuft:5,clover:3.2,ladybird:2,can:9,snapPot:8.5},Lc={fig:14,fanpalm:12,treefern:8.5,bigleaf:5,fern:2.6,hibiscus:4,scute:2.8,walker:9,crocFace:24,thicket:8,banana:6.5},oa={sheep:2.4,graze:2.4,doze:2,turbine:20,shed:15,fence:4.6,bale:2.8,pine:12,homestead:10,signpost:9,bigBody:26,swing:20,posy:1.7,spike:1.8,snowman:4.6,welcome:13,gum1:11,gum2:11,gum3:8,rock1:1.9,cow:3.8,cowGraze:3.8},fx=[2.073639537722758,-2.073639537722758],dx={dino:[0,.44,.2],pack:[0,.74,.2],cape:[0,.96,.17],roo:[0,.42,.18],cat:[0,.42,.2],shark:[0,.52,.18]},wr={teal:"#189a93",alloy:"#c3c3d2",dark:"#2f2a48",tyre:"#37303a",hub:"#e9e4ec",red:"#ea2a20",cream:"#f6ecdd",seat:"#8a5a3c",shirt:"#dd2f26",navy:"#2c2f5c",skin:"#f3b48e",cheek:"#ee8a76",hair:"#5d3520",hat:"#a96a35",band:"#4a2c1c",yellow:"#f4bd1e",gold:"#f7bb1c",goldDeep:"#d98f0c",black:"#1d1820",bark:"#f0dcc0",barkPink:"#d9a583",leaf:"#7f9f4c",leafCool:"#8aa86a",dino:"#6fae45",dinoDark:"#4b8f3a",dinoBelly:"#a9cf6d",shark:"#74808f",wood:"#9a5a2c",woodDark:"#7c4522",pink:"#f27fb2",purple:"#9b6bd3",blue:"#4b9be0",tongue:"#ec7f8c",spin:"#cdb552",spinTip:"#e6d58a",rock:"#efb888",rockRed:"#cf6a43",mound:"#c9592f",hill:"#e0704a",hillFar:"#df7f58",hillPale:"#ec8d5e",sand:"#ff9d5c",sandDeep:"#f58c4e",cloud:"#fbe0cc",orange:"#f58a1f",cape:"#ff9a1c",tray:"#c3c3d1",suitWhite:"#eceef3",steel:"#b4bece",steelDark:"#8490a6",hero:"#7b4fc6",heroTrim:"#ffb21e",roo:"#c4875a",rooLight:"#eccb9c",cowHat:"#d8a05a",felt:"#c39d72",plait:"#5a3a26",vest:"#7a4526",denim:"#4a78b8",fire:"#e2a52a",fireBand:"#f1f4d8",helmet:"#df3324",robe:"#5546b4",cat:"#f486b8",catTrim:"#a472dc",sharkSkin:"#75869a",sharkBelly:"#eaf0f5",spike:"#f7c52c",pirate:"#342c44",stripe:"#d8342c",boot:"#5b3a24",cuff:"#8a5a34",skirt:"#f58cc0",shoe:"#8e63cf",tie:"#ff6fae",sock:"#fbf3e4",leather:"#6b4128",kerchief:"#d93a2c",panel:"#8d98ab",button:"#3d8fe0",wicker:"#d9a04e",wickerDark:"#a96a2e",blanket:"#189a94",rope:"#6b4129",tan:"#c98647",tanLight:"#f0cfa0",nose:"#e58f8a",bandana:"#dd3226",duck:"#ffcb1f",beak:"#f5821e",surf:"#fbeedb",surfPink:"#f27fb3",surfBlue:"#4b9be1",teddy:"#a8713f",teddyLight:"#dfb27c",horn:"#cfa56c",hornTip:"#5b4436",tabby:"#ee9238",tabbyDark:"#b85f1c",rocket:"#e23a2d",flameOut:"#ff8a1c",flameIn:"#ffd23c",frame:"#f27fb4",lens:"#241c2c",gift:"#8f5fd6",ribbon:"#ffc928",jar:"#a9d8e6",jarRim:"#6fb4cc",bread:"#f6dfb2",crust:"#c9843f",snag:"#a4502b",sauce:"#d92b20",fish:"#ff8f3a",fishFin:"#f4682a",stem:"#5a9c3c",stemDark:"#4f8c34",leafy:"#86bf48",petalWhite:"#fbf3e8",petal:"#f37fb4",tulip:"#ea4a5e",wattle:"#ffcd2a",wattleLeaf:"#86a86c",brush:"#df2a3b",brushTip:"#ffb84a",toad:"#e2382d",stalk:"#f3e4cc",blade:"#6fb23f",bladeTip:"#b7dc66",tin:"#c9523a",tinRim:"#9ad4e8",terra:"#c9683c",terraRim:"#dc8150",soil:"#5b3b2b",snap:"#64b53d",snapDark:"#3f8e37",snapPink:"#f0638e",bee:"#ffc41f",beeDark:"#3b2a31",wing:"#e2f1f6",grub:"#9ad14d",grubFoot:"#f5a42d",jungle:"#46a04a",jungleVein:"#8fcf62",picket:"#f8efe1",flutter:"#f58cc2",croc:"#6fa552",crocDark:"#3f7d49",crocPale:"#b9d27e",bark2:"#94604f",bark2Pale:"#bd8465",canopy:"#2f9d62",canopyLight:"#6cc258",palm:"#3fb163",palmDark:"#1f8157",frond:"#7ccb52",frondDark:"#2f9455",vine:"#4c9b45",hib:"#ff7fbe",hibDeep:"#d8488f",moon:"#fbe7ae",moonDent:"#c9a570",moonPink:"#ff9db6",ink:"#3b2a4a",star:"#ffe27a",eyeGold:"#ffc936",iris:"#58c27a",wool:"#fbf4e6",woolDark:"#4a3a44",gust:"#e4eefb",zed:"#f2ecff",fleece:"#fbf3e2",fleeceShade:"#e9dcc4",face:"#e8bd9c",faceLight:"#f4d6bd",hoof:"#6b4a3c",horn2:"#a87a48",skyBoard:"#6fb7e6",grassBoard:"#69ab3c",white2:"#f7f5f0",steel2:"#cfd8e2",tinPale:"#dc6f50",timber:"#b98250",timberDark:"#8c5a35",rail:"#cfa878",railDark:"#a67c50",straw:"#eac25a",strawDark:"#cf9e3c",pine:"#2f7d4d",pinePale:"#4fa35f",down:"#7dbb45",downPale:"#a5d160",downGold:"#dccb5a",downDark:"#5da041",creamWall:"#f4e6c8",tray2:"#f2efe6",posy:"#f48fc0",snow:"#f4f7fc",snowBlue:"#dbe6f5",carrot:"#f2852e",scarf:"#e2453a",cowWhite:"#f8f1e4",cowBlack:"#3b3436",cowBrown:"#a4552f",cowBrown2:"#8a4426",muzzle:"#eda79c",roo2:"#a86d44",rooBelly:"#ecd0ab",rooDark:"#5f4232",joey:"#d69c6c"};var{sin:Cf,cos:px,abs:VM,PI:Uc}=Math,Kr=(i,e,t)=>{let n=t<=i?0:t>=e?1:(t-i)/(e-i);return n*n*(3-2*n)},WM=480,vo=2*Uc/WM,ms=[[8,1,.9],[2.6,3,2.2]],mx=34,Dc=[180,330],Nc=[870,1020],If=204;var gx=5.6,Vn=i=>i<=Dc[0]||i>=Nc[1]?0:mx*(Kr(Dc[0],Dc[1],i)-Kr(Nc[0],Nc[1],i)),Yn=i=>ms[0][0]*Cf(ms[0][1]*vo*i+ms[0][2])+ms[1][0]*Cf(ms[1][1]*vo*i+ms[1][2]),aa=(i,e)=>Yn(i)+e*Vn(i),ct={on:!1,shift:0,m:0,lane:0};function ks(i,e){let t=ct.on&&i>330&&i<870,n=ct.on?Vn(i):0,s=VM(e)-n,r=0;if(t&&(r=Kr(0,.9,.5+.5*px((i-375)/90*2*Uc))*gx*(1-Kr(-22,-3,e))*(1-Kr(34,106,s))+(.5-.5*px((i-330)/60*2*Uc))*.9*Kr(3,22,e)*(1-Kr(30,70,s))),s>15&&s<104){let o=e<0?0:2.1;r+=Kr(15,58,s)*(1-Kr(62,104,s))*(5.2+3.1*Cf(i*vo*3+o)+1.5*Cf(i*vo*7+o*2.3))}return r}var Er=(i,e)=>{let t=ct.shift-e;return ks(t,i-Yn(t))},ji=i=>{let e=i.toFixed(9).replace(/0+$/,"");return e.endsWith(".")?e+"0":e},xx=`
uniform vec2 uHills; /* 0: no hills here. 1: a farm road without the split. 2: with it. And how far run is ahead of the loop */
float hillMid(float s) { return ${ji(ms[0][0])} * sin(${ji(ms[0][1]*vo)} * s + ${ji(ms[0][2])}) + ${ji(ms[1][0])} * sin(${ji(ms[1][1]*vo)} * s + ${ji(ms[1][2])}); }
float hill(vec2 p) {
  float run = uHills.y - p.y, u = p.x - hillMid(run), on = uHills.x > 1.5 ? 1.0 : 0.0, g = on * ${ji(mx)} * (smoothstep(${ji(Dc[0])}, ${ji(Dc[1])}, run) - smoothstep(${ji(Nc[0])}, ${ji(Nc[1])}, run)), inside = on * step(330.0, run) * step(run, 870.0), e = abs(u) - g, side = u < 0.0 ? 0.0 : 2.1;
  float big = smoothstep(0.0, 0.9, 0.5 + 0.5 * cos((run - 375.0) * ${ji(2*Uc/90)})), low = 0.5 - 0.5 * cos((run - 330.0) * ${ji(2*Uc/60)});
  return inside * (big * ${ji(gx)} * (1.0 - smoothstep(-22.0, -3.0, u)) * (1.0 - smoothstep(34.0, 106.0, e)) + low * 0.9 * smoothstep(3.0, 22.0, u) * (1.0 - smoothstep(30.0, 70.0, e))) + smoothstep(15.0, 58.0, e) * (1.0 - smoothstep(62.0, 104.0, e)) * (5.2 + 3.1 * sin(run * ${ji(vo*3)} + side) + 1.5 * sin(run * ${ji(vo*7)} + side * 2.3));
}
`;var jr=i=>{let e=[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)/255);return new fe(e[0]*e[0],e[1]*e[1],e[2]*e[2])};var Fc=new fe(Math.sin(1.08),.1,-Math.cos(1.08)).normalize(),GM="#f2b067",gn=(...i)=>new fe(...i),Qi=[{sky:[gn(.957,.694,.396),gn(.892,.7,.462),gn(.725,.69,.625),gn(.44,.655,.735),gn(.285,.615,.755),gn(1,.885,.63)],light:{uSunC:gn(1.12,.9,.66),uSkyC:gn(.4,.42,.56),uGndC:gn(.46,.24,.16),uRimC:gn(1,.55,.22),uFogC:jr(GM)},dust:[.8,.29,.12]},{sky:[gn(.985,.8,.765),gn(.955,.795,.8),gn(.825,.79,.86),gn(.555,.745,.9),gn(.36,.665,.88),gn(1,.945,.84)],light:{uSunC:gn(1.1,.97,.8),uSkyC:gn(.44,.47,.6),uGndC:gn(.3,.34,.17),uRimC:gn(.95,.66,.46),uFogC:jr("#f3cbbd")},dust:[.5,.25,.12]},{sky:[gn(.975,.62,.66),gn(.83,.525,.73),gn(.56,.415,.76),gn(.34,.335,.69),gn(.185,.215,.53),gn(.9,.7,.86)],light:{uSunC:gn(1,.93,.98),uSkyC:gn(.46,.46,.76),uGndC:gn(.27,.27,.34),uRimC:gn(.85,.66,1),uFogC:jr("#c08fc4")},mist:jr("#d3bfdb"),dust:[.42,.21,.17]},{sky:[gn(.975,.93,.815),gn(.9,.915,.87),gn(.745,.865,.92),gn(.455,.725,.925),gn(.255,.59,.88),gn(1,.965,.84)],light:{uSunC:gn(1.13,1.02,.82),uSkyC:gn(.43,.5,.62),uGndC:gn(.31,.36,.18),uRimC:gn(.95,.8,.54),uFogC:jr("#dfe5d6")},dust:[.56,.33,.16],dusk:[.36,.26,.34],snow:[gn(.93,.925,.945),gn(.89,.905,.94),gn(.825,.865,.93),gn(.69,.775,.89),gn(.56,.675,.84),gn(.985,.96,.945)]}],Rt={uL:{value:new fe(...An)},uSunDir:{value:Fc.clone()},uSunC:{value:Qi[0].light.uSunC.clone()},uSkyC:{value:Qi[0].light.uSkyC.clone()},uGndC:{value:Qi[0].light.uGndC.clone()},uRimC:{value:Qi[0].light.uRimC.clone()},uFogC:{value:Qi[0].light.uFogC.clone()},uTex:{value:null},uDent:{value:null},uBend:{value:0},uHeave:{value:new ti},uHills:{value:new Sn},uSnow:{value:0},uSoft:{value:null},uTime:{value:0},uStorm:{value:0},uFlash:{value:0},uShade:{value:1},uDusk:{value:gn(.36,.15,.27)},uMoon:{value:0},uWet:{value:0},uMist:{value:0},uSky:{value:Qi[0].sky}};function yx(){let e=new Uint8Array(262144),t=[[8,.55],[21,.3],[47,.15]],n=new Float32Array(4096),s=7;for(let a=0;a<4096;a++)s=s*16807%2147483647,n[a]=s/2147483647;let r=(a,c,m)=>n[a*57+c*911+m*1733+a*c%13*71&4095],o=new Float32Array(256*256*4);for(let[a,c]of t)for(let m=0;m<256;m++){let g=m/256*a,u=Math.floor(g),x=(u+1)%a,y=g-u;y=y*y*(3-2*y);for(let M=0;M<256;M++){let d=M/256*a,f=Math.floor(d),b=(f+1)%a,S=d-f;S=S*S*(3-2*S);for(let v=0;v<4;v++){let T=r(f,u,v+a),_=r(b,u,v+a),h=r(f,x,v+a),E=r(b,x,v+a),A=T+(_-T)*S;o[(m*256+M)*4+v]+=c*(A+(h+(E-h)*S-A)*y)}}}for(let a=0;a<o.length;a++)e[a]=Math.max(0,Math.min(255,o[a]*255));let l=new Ks(e,256,256,as);return l.wrapS=l.wrapT=uo,l.magFilter=vi,l.minFilter=vr,l.generateMipmaps=!0,l.anisotropy=2,l.needsUpdate=!0,l}var Kp=i=>i<0?0:i>1?1:i*i*(3-2*i);function vx(){let t=new Float32Array(262144),n=new Float32Array(512*512),s=new Uint8Array(512*512*4),r=11,o=()=>(r=r*16807%2147483647)/2147483647,l=(M,d,f)=>{let b=Float32Array.from({length:d*d},o);for(let S=0;S<512;S++){let v=S/512*d,T=v|0,_=(T+1)%d,h=v-T;h=h*h*(3-2*h);for(let E=0;E<512;E++){let A=E/512*d,I=A|0,k=(I+1)%d,X=A-I;X=X*X*(3-2*X);let U=b[T*d+I],W=b[T*d+k],N=b[_*d+I],B=b[_*d+k],z=U+(W-U)*X;M[S*512+E]+=f*(z+(N+(B-N)*X-z)*h-.5)}}};l(n,5,.75),l(n,13,.45),l(t,7,9),l(t,19,2.2);let a=Array.from({length:6},()=>o()*9);for(let M=0;M<120;M++){let d=o()*6.283,f=Math.cos(d),b=Math.sin(d),S=M%9===2,v=S?48+o()*30:24+o()*30,T=S?19+o()*9:v*(.6+o()*.3),_=Math.floor(o()*512),h=Math.floor(o()*512),E=2.3+o()*2.4,A=(o()-.5)*2.6,I=o()*9,k=M%11===3,X=Math.ceil(v*1.35),U=t[h*512+_];for(let W=-X;W<=X;W++)for(let N=-X;N<=X;N++){let B=(N*f+W*b)/v,z=(W*f-N*b)/T,G=1+.1*Math.sin(Math.atan2(z,B)*2+I)+.06*Math.sin(Math.atan2(z,B)*3+I*2),F=Math.sqrt(B*B+z*z)/G;if(F>1.34)continue;let L=(h+W&511)*512+(_+N&511),Y=Kp((1.12-F)/.62)*.82,de=Math.exp(-(F-1.06)*(F-1.06)*26);t[L]+=(U-E*(1-F*F*.8)+A*B-t[L])*Y+.42*de,k&&F<.7&&(t[L]+=.17*Kp((.7-F)/.4)*Math.sin(W*1.15+5*Math.exp(-N*N/160)+Math.sin(N*.2+a[M%6])*1.4)*Kp(.5+.7*Math.sin(N*.31+I)+.6*Math.sin(W*.23+I*2)))}}for(let M=0;M<16;M++){let d=o()*512,f=o()*512,b=o()*6.283,S=(o()-.5)*.12,v=7+o()*16;for(let T=0;T<v;T++){b+=S,d+=Math.cos(b),f+=Math.sin(b);let _=Math.sin((T+.5)/v*Math.PI);for(let h=-4;h<=4;h++)for(let E=-4;E<=4;E++){let A=Math.round(d)+E-d,I=Math.round(f)+h-f,k=A*A+I*I;t[(Math.round(f)+h&511)*512+(Math.round(d)+E&511)]-=.16*_*Math.exp(-k/2.6)}}}l(t,59,.4),l(t,101,.16);let c=M=>M/(1+Math.abs(M)*1.7),m=M=>Math.max(0,Math.min(255,Math.round(M*255)));for(let M=0;M<512;M++)for(let d=0;d<512;d++){let f=M*512+d,b=t[M*512+(d+1&511)]-t[M*512+(d-1&511)],S=t[(M+1&511)*512+d]-t[(M-1&511)*512+d];s[f*4]=m(.5+c(b*.44)),s[f*4+1]=m(.5+c(S*.44)),s[f*4+2]=m(.55+t[f]*.045),s[f*4+3]=m(.5+n[f])}let g=new Ks(s,512,512,as);g.wrapS=g.wrapT=uo,g.magFilter=vi,g.minFilter=vr,g.generateMipmaps=!0,g.anisotropy=2,g.needsUpdate=!0;let u=512/4,x=new Uint8Array(u*u*4);for(let M=0;M<u;M++)for(let d=0;d<u;d++)for(let f=0;f<4;f++){let b=0;for(let S=-2;S<6;S++)for(let v=-2;v<6;v++)b+=s[((M*4+S&511)*512+(d*4+v&511))*4+f];x[(M*u+d)*4+f]=Math.round(b/64)}let y=new Ks(x,u,u,as);return y.wrapS=y.wrapT=uo,y.magFilter=y.minFilter=vi,y.needsUpdate=!0,Rt.uSoft.value=y,g}var _x=25,jp=36e-5,qM=(i,e,t)=>jp*Math.max(0,Math.hypot(i-t.x,e-t.z)-_x)**2,la=44,bx=`uniform float uMist; float murk(float d) { return uMist * (0.10 + 0.90 * smoothstep(7.0, ${la}.0, d)); }`,Sx=12*Math.PI/480,Oc=i=>{let e=Rt.uHeave.value;return e.x*(.5-.5*Math.cos(i*Sx+e.y))},Qp=(i,e,t)=>Oc(e)+(Rt.uHills.value.x?Er(i,e):0)-Rt.uHeave.value.z*Math.min(50,Math.max(0,Math.abs(i-t.x)-14))**2,yl=(i,e,t)=>Qp(i,e,t)-qM(i,e,t),Pf=`uniform float uBend; uniform vec4 uHeave; ${xx}
vec3 bend(vec3 w, float hang) {
  vec2 q = w.xz - cameraPosition.xz; float r = length(q), d = max(r - ${_x}.0, 0.0), e = clamp(abs(q.x) - 14.0, 0.0, 50.0);
  #ifndef STIFF
    float up = hang > 0.5 ? 8.4 : clamp(w.y - 1.2, 0.0, 9.0);
    if (uHills.x > 0.5) { if (uHeave.w != 0.0) {
      #ifdef BAKED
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
  w.y += uHeave.x * (0.5 - 0.5 * cos(w.z * ${Sx.toFixed(8)} + uHeave.y)) * (1.0 - smoothstep(170.0, 235.0, r)) - uBend * d * d - uHeave.z * e * e; return w;
}
vec3 bend(vec3 w) { return bend(w, 0.0); }
`,XM=`
attribute vec4 nrm; attribute vec4 col;
uniform vec3 uTint; uniform float uFreq, uHaze, uTime, uStorm;
${bx}
invariant gl_Position; // so pieces drawn in different ways still meet exactly, with no pinholes between them
centroid varying vec3 vN; centroid varying vec3 vC; centroid varying vec3 vS; varying vec3 vV; varying vec2 vUv;
#ifdef ROUND
varying vec3 vO; varying vec3 vM;
#endif
#ifdef NECK
uniform vec3 uP[4];
#endif
${Pf}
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
}`,YM=`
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
}`;function lt({tint:i=[1,1,1],lump:e=.5,freq:t=.62,glow:n=0,ground:s=!1,water:r=!1,neck:o=null,paint:l=!1,round:a=l,backdrop:c=!1,up:m=!1,haze:g=.3,tracks:u=!1,foam:x=!1,melt:y=!1,baked:M=!1,stiff:d=!1,snowy:f=!1}={}){let b=new _i({vertexShader:XM,fragmentShader:YM,defines:{},uniforms:{...Rt,uTint:{value:new fe(...i)},uLump:{value:e},uFreq:{value:t},uGlow:{value:n},uHaze:{value:g}}});return(s||r)&&(b.defines.GROUND=1),r&&(b.defines.WATER=1),o&&(b.defines.NECK=1,b.uniforms.uP={value:o}),l&&(b.defines.PAINT=1,b.uniforms.uKind={value:0}),a&&(b.defines.ROUND=1),c&&(b.defines.BACKDROP=1),m&&(b.defines.UP=1),u&&(b.defines.TRACKS=1),x&&(b.defines.FOAM=1),M&&(b.defines.BAKED=1),d&&(b.defines.STIFF=1),f&&(b.defines.SNOWY=1),y&&(b.defines.MELT=1,b.uniforms.uMelt={value:1}),b}function Wn(i,e=.62,t=!1){return new _i({defines:t?{BAKED:1,STIFF:1}:{},blending:Ih,blendSrc:xc,blendDst:Lh,blendSrcAlpha:xc,blendDstAlpha:Ph,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:i},k:{value:e},uShade:Rt.uShade,uDusk:Rt.uDusk,uBend:Rt.uBend,uHeave:Rt.uHeave,uHills:Rt.uHills,uMist:Rt.uMist},vertexShader:`varying vec3 vT; ${Pf} ${bx}
    void main(){ mat4 m = modelMatrix;
      #ifdef USE_INSTANCING
        m = m * instanceMatrix;
      #endif
      vec4 w = m * vec4(position,1.0); float edge = sqrt(max(cameraPosition.y, 1.0) / max(uBend, 1e-5) + 625.0); vT = vec3(uv, 1.0 - smoothstep(0.7, 0.97, length(cameraPosition.xz - w.xz) / edge)); vT.z *= 1.0 - murk(distance(cameraPosition, w.xyz)); w.xyz = bend(w.xyz); if (uHills.x > 0.5) { vec3 c = cameraPosition - w.xyz; float l = length(c); w.xyz += c * min(0.5, (0.25 + 0.035 * l) / l); } /* among hills a shadow can be hidden behind one, so its depth counts, but it's held a little towards you, clear of the grass */ gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"uniform sampler2D map; uniform float k, uShade; uniform vec3 uDusk; varying vec3 vT; void main(){ gl_FragColor = vec4(mix(vec3(1.0), uDusk, texture2D(map, vT.xy).r * k * uShade * vT.z), 1.0); }"})}function Mx(){let i=new mt(new hc(1,48,20,0,Math.PI*2,0,Math.PI*.6),new _i({side:ki,depthWrite:!1,uniforms:{uSoft:Rt.uSoft,uSunDir:Rt.uSunDir,uFogC:Rt.uFogC,uStorm:Rt.uStorm,uFlash:Rt.uFlash,uMist:Rt.uMist,uSky:Rt.uSky,uMoon:Rt.uMoon},vertexShader:`varying vec3 vD; varying vec2 vT; void main(){ vD = position; float across = atan(position.x, abs(position.z) + 1e-4); vT = vec2(across * 0.55 + position.y * 0.5, position.y * 1.35 + 0.42); // mirrored behind you, so there's no join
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
      }`}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Lf(i){let e=new Uint32Array(i,0,1)[0],t=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,e))),n=4+e,s={};for(let r in t){let o=t[r],l=new Int16Array(i,n+o.p,o.n*4),a=new Float32Array(o.n*3),c=o.s/32767;for(let m=0;m<o.n;m++)a[m*3]=l[m*4]*c,a[m*3+1]=l[m*4+1]*c,a[m*3+2]=l[m*4+2]*c;s[r]={n:o.n,pos:a,nrm:new Int8Array(i,n+o.r,o.n*4),col:new Uint8Array(i,n+o.c,o.n*4),idx:new Uint16Array(i,n+o.i,o.t)}}return s}function kt(i){let e=new pi;return e.setAttribute("position",new Xn(i.pos,3)),e.setAttribute("nrm",new Xn(i.nrm,4,!0)),e.setAttribute("col",new Xn(i.col,4,!0)),e.setIndex(new Xn(i.idx,1)),e.computeBoundingSphere(),e}function ni(i){let e=0,t=0;for(let o of i)e+=o.m.n,t+=o.m.idx.length;let n={n:e,pos:new Float32Array(e*3),nrm:new Int8Array(e*4),col:new Uint8Array(e*4),idx:e>65535?new Uint32Array(t):new Uint16Array(t)},s=0,r=0;for(let{m:o,x:l=0,y:a=0,z:c=0,s:m=1,r:g=0,tint:u=1}of i){let x=Math.cos(g)*m,y=Math.sin(g)*m,M=Math.cos(g),d=Math.sin(g);for(let f=0;f<o.n;f++){let b=s+f,S=o.pos[f*3],v=o.pos[f*3+2],T=o.nrm[f*4],_=o.nrm[f*4+2];n.pos[b*3]=S*x+v*y+l,n.pos[b*3+1]=o.pos[f*3+1]*m+a,n.pos[b*3+2]=v*x-S*y+c,n.nrm[b*4]=T*M+_*d,n.nrm[b*4+1]=o.nrm[f*4+1],n.nrm[b*4+2]=_*M-T*d,n.nrm[b*4+3]=o.nrm[f*4+3];for(let h=0;h<3;h++)n.col[b*4+h]=Math.min(255,o.col[f*4+h]*u);n.col[b*4+3]=o.col[f*4+3]}for(let f=0;f<o.idx.length;f++)n.idx[r+f]=o.idx[f]+s;s+=o.n,r+=o.idx.length}return n}var cn=480,wt=60,Pn=4.7,gs=450,Ex=8,ca=205,So=275,Ls=160,wx=(i,e)=>(i=(i%cn+cn)%cn,Math.abs(i-gs)<17||Math.abs(i-ca)<17&&Math.abs(e)<24||Math.abs(i-So)<14&&e>2&&e<15||Math.abs(i-Ls)<14&&Math.abs(e)<9),Qr=Math.PI*2/cn,Tx=[[[15,1,0],[6,3,1]],[[9,2,.6],[4.5,3,2.4]],[[12,2,.5236],[4,5,.5236]],ms],[_o,bo]=Tx[0],er=i=>{[_o,bo]=Tx[i]},mn=i=>_o[0]*Math.sin(_o[1]*Qr*i+_o[2])+bo[0]*Math.sin(bo[1]*Qr*i+bo[2])+(ct.m?ct.m*Vn(i+ct.shift):0),ls=i=>_o[0]*_o[1]*Qr*Math.cos(_o[1]*Qr*i+_o[2])+bo[0]*bo[1]*Qr*Math.cos(bo[1]*Qr*i+bo[2])+(ct.m?ct.m*(Vn(i+ct.shift+.5)-Vn(i+ct.shift-.5)):0),Ii=i=>()=>(i=i*16807%2147483647,i/2147483647),vl=(i,e)=>.22*Math.sin(Qr*17*i+e)+.14*Math.sin(Qr*41*i+e*2.3)+.075*Math.sin(Qr*97*i+e*5.1),Rn=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),i0=Rn("#ff9d5c"),Ax=Rn("#c45f40"),$M=Rn("#ad4f36"),JM=Rn("#db7a50"),ZM=[i0,Ax,$M,JM],s0=([i,e,t,n])=>[[-Pn-.16,0,.15,i,1],[-Pn-.03,.02,1.1,i,1],[-Pn,.05,1.5,n,1],[-Pn+.14,.13,.55,n,1],[-Pn+.36,.15,-.1,e,1],[-Pn+.68,.07,-.32,e,1],[-Pn+1.15,0,-.04,e,1],[-1.62,.02,.1,e],[-1.42,.02,-.55,e,0,.3],[-1.28,0,-.2,t,0,1],[-.68,0,.2,t,0,1],[-.54,.02,.55,e,0,.3],[-.34,.02,-.1,e],[.34,.02,.1,e],[.54,.02,-.55,e,0,.3],[.68,0,-.2,t,0,1],[1.28,0,.2,t,0,1],[1.42,.02,.55,e,0,.3],[1.62,.02,-.1,e],[Pn-1.15,0,.04,e,2],[Pn-.68,.07,.32,e,2],[Pn-.36,.15,.1,e,2],[Pn-.14,.13,-.55,n,2],[Pn,.05,-1.5,n,2],[Pn+.03,.02,-1.1,i,2],[Pn+.16,0,-.15,i,2]];function Bc(i,e,t=ZM,n=!0,s=[75,52,32,14]){let r=t[0],o=[...s.map(x=>[-x,0,0,r]),...s0(t),...s.slice().reverse().map(x=>[x,0,0,r])],l=(e+1)*o.length,a=new Float32Array(l*3),c=new Int8Array(l*4),m=new Uint8Array(l*4),g=[],u=0;for(let x=0;x<=e;x++)for(let y=0;y<o.length;y++,u++){let M=i*wt+x/e*wt,[d,f,b,S,v,T=0]=o[y],_=n?Math.min(1,Math.max(0,(Math.abs((M%cn+cn)%cn-gs)-9.6)/3)):1,h=f*_,E=b*_;a.set([mn(M)+d+(v?vl(M,v):0),h,-x/e*wt],u*3);let A=Math.hypot(E,1);if(c.set([-E/A*127,127/A,0,127-32*T],u*4),m.set([S[0],S[1],S[2],255],u*4),x<e&&y<o.length-1){let I=u,k=u+o.length;g.push(I,I+1,k,k,I+1,k+1)}}return{n:l,pos:a,nrm:c,col:m,idx:new Uint16Array(g)}}function kc(){let n=cn/.25,s=new Uint8Array(93*n),r=(o,l)=>l<-46||l>46?0:s[(o%n+n)%n*93+l+46];return{press(o,l){let a=o.attributes.position.array,c=o.index.array;for(let m=0;m<c.length;m+=3){let g=c[m]*3,u=c[m+1]*3,x=c[m+2]*3,y=a[g+1],M=a[u+1],d=a[x+1];if(Math.max(y,M,d)<.012)continue;let f=a[g],b=a[u],S=a[x],v=-a[g+2],T=-a[u+2],_=-a[x+2],h=(T-_)*(f-S)+(S-b)*(v-_);if(!(Math.abs(h)<1e-9))for(let E=Math.ceil(Math.min(v,T,_)/.25);E<=Math.max(v,T,_)/.25;E++){let A=E*.25,I=mn(l*wt+A);for(let k=Math.max(-46,Math.ceil((Math.min(f,b,S)-I)/.25));k<=Math.min(46,(Math.max(f,b,S)-I)/.25);k++){let X=I+k*.25,U=((T-_)*(X-S)+(S-b)*(A-_))/h,W=((_-v)*(X-S)+(f-S)*(A-_))/h;if(U<-.001||W<-.001||U+W>1.001)continue;let N=Math.round((U*y+W*M+(1-U-W)*d)*500),B=((E+l*wt/.25)%n+n)%n*93+k+46;N>s[B]&&(s[B]=Math.min(255,N))}}}},at(o,l){let a=o/.25,c=l/.25,m=Math.floor(a),g=Math.floor(c),u=a-m,x=c-g;return((r(m,g)*(1-x)+r(m,g+1)*x)*(1-u)+(r(m+1,g)*(1-x)+r(m+1,g+1)*x)*u)/500}}}var e0=i=>gs+6*Math.sin(i*.03)*Math.min(1,Math.abs(i)/14),t0=i=>Ex+1.4*Math.sin(i*.06+1)*Math.min(1,Math.abs(i)/10);function KM(i){let e=[230,185,145,115,92,75,60,52,45,39,34,29,25,21,18,15,12.5,10,8,6,Pn+.01,Pn,3,1.5],t=[...e.map(d=>-d),0,...e.slice().reverse()],n=Rn("#c98350"),s=Rn("#9c4a30"),r=Rn("#3f9fd8"),o=Rn("#2f86c6"),l=e0,a=t0,c=[],m=[],g=[],u=[],x=(d,f,b,S,v)=>{let T=Math.abs(f)<Pn+.1&&Math.abs(f)>Pn-.1;c.push(mn(d)+f+(T?vl(d,f<0?1:2):0),b,-(d-420));let _=Math.hypot(1,S);m.push(0,127/_,S/_*127,127),g.push(...v,255)},y=d=>{let f=c.length/3;d.forEach((b,S)=>t.forEach((v,T)=>{if(b(v),S&&T){let _=f+S*t.length+T,h=_-t.length,E=c[_*3+2]<c[h*3+2];u.push(...E?[h-1,h,_-1,h,_,_-1]:[h-1,_-1,h,h,_-1,_])}}))},M=d=>Math.abs(d)<=Pn;if(i)y([-1,-.6,0,.6,1].map(d=>f=>x(l(f)+d*(a(f)-.1),f,.075,0,Math.abs(d)===1?r:o)));else for(let d of[-1,1])y([[3.6,-.03,0],[2.2,.1,-.1],[1.1,.2,0],[.3,.13,.35],[-.5,-.06,.3]].map(([f,b,S],v)=>T=>x(l(T)+d*(a(T)+f),T,b<0?b:b*(M(T)?.45:1),S*d*(M(T)?.5:1),M(T)?v>2?s:Ax:v>2?n:i0)));return{n:c.length/3,pos:new Float32Array(c),nrm:new Int8Array(m),col:new Uint8Array(g),idx:new Uint16Array(u)}}function n0(i,e,t,n,s,r){let o=(t+1)*n,l={n:o,pos:new Float32Array(o*3),nrm:new Int8Array(o*4),col:new Uint8Array(o*4),idx:new Uint16Array(t*(n-1)*6)},a=Rn(s),c=Rn(r),m=(g,u)=>{let x=Math.min(1,Math.max(0,g/t)),y=i(x),M=i(Math.min(1,x+.01)),d=i(Math.max(0,x-.01)),f=M[0]-d[0],b=M[1]-d[1],S=Math.hypot(f,b)||1,v=-.25+u/(n-1)*(Math.PI+.5),T=e(x,v);return[y[0]-b/S*Math.cos(v)*T,Math.sin(v)*T*.82,y[1]+f/S*Math.cos(v)*T]};for(let g=0,u=0,x=0;g<=t;g++)for(let y=0;y<n;y++,u++){let M=m(g,y),d=m(Math.max(0,g-.3),y),f=m(Math.min(t,g+.3),y),b=m(g,y-.3),S=m(g,y+.3),v=f.map((A,I)=>A-d[I]),T=S.map((A,I)=>A-b[I]),_=[v[1]*T[2]-v[2]*T[1],v[2]*T[0]-v[0]*T[2],v[0]*T[1]-v[1]*T[0]],h=Math.hypot(..._)||1;_=_.map(A=>A/h),_[1]<0&&y>0&&y<n-1&&(_=_.map(A=>-A));let E=Math.min(1,Math.max(0,1.15-M[1]/(e(.5,1.5)*.6)));l.pos.set(M,u*3),l.nrm.set([_[0]*127,_[1]*127,_[2]*127,127-E*45],u*4),l.col.set([...a.map((A,I)=>A+(c[I]-A)*E),255-E*105],u*4),g&&y&&(l.idx.set([u-n-1,u-1,u-n,u-n,u-1,u],x),x+=6)}return l}function jM(){let i=Ii(77),e=[];for(let t=0;t<4;t++)for(let n=-64+i()*5;n<64;n+=6.4+i()*3.6){let s=e0(n)+((t-1.5)/1.9+(i()-.5)*.12)*(t0(n)-.6),r=1.5+i()*1.5,o=i()*9,l=(i()-.5)*.22,a=.2+i()*.1,c=Math.abs(n)<36,m=g=>.3*Math.sin((g*2-1)*2.4+o);for(let g of[0,1]){let u=r*(g?.78:1),x=g?-.3-a*.5:0;e.push({m:n0(y=>[-Math.cos(y*Math.PI)*u+x*.7,m(.5-.5*Math.cos(y*Math.PI))+x],(y,M)=>a*(g?1.05:1)*Math.sqrt(Math.sin(y*Math.PI))*(1-.25*Math.cos(y*Math.PI)**2)*(1+.13*Math.sin(y*9+o)+.08*Math.sin(y*17+M*2+o))+.004,c?11:7,c?6:5,g?"#4fa3d8":"#a3d3ea","#2f7fbd"),x:mn(s)+n,y:.075,z:-(s-420),r:l})}}for(let t of[-1,1])e.push({m:n0(n=>{let s=-66+n*132,r=e0(s)+t*(t0(s)+.04+.07*Math.sin(s*1.7+t));return[mn(r)+s,-(r-420)]},(n,s)=>{let r=-66+n*132;return .25*(1+.16*Math.sin(r*2.1+t)+.12*Math.sin(r*3.3+t*2+s)+.06*Math.sin(r*.7))*Math.min(1,(66.3-Math.abs(r))/6)},180,5,"#9fd0e8","#4a92c4"),y:.045});return ni(e)}function QM(){let i=[];for(let e of[-1,1])for(let t of[-1,1]){let n=Ex+.35,s=15,r=n0(o=>{let l=gs+t*ew(n,s,o);return[mn(l)+e*(Pn-.3)+vl(l,e<0?1:2),-(l-420)]},o=>.36*Math.min(1,o*7+.35,(1-o)*2.2+.1)*(1+.07*Math.sin(o*11+e+t)),18,7,"#cd6847","#c86244");for(let o=3;o<r.nrm.length;o+=4)r.nrm[o]=127,r.col[o]=255;i.push({m:r,y:-.13})}return i}var ew=(i,e,t)=>i+(e-i)*t;function Tr(i,e,t,n=e){let s=Ii(i*7919+13),r=[2,3,5].map(y=>[y,s()*6.283,.13/Math.sqrt(y)*(.6+.8*s())]),o=18,l=[[1,-.02,1.4],[.975,.7,.8],[.9,1,.08]],a=[],c=[],m=[],g=[];l.forEach(([y,M,d],f)=>{for(let b=0;b<=o;b++){let S=b/o*Math.PI*2,v=y*r.reduce((_,[h,E,A])=>_+A*Math.sin(h*S+E),1),T=Math.hypot(1,d);if(a.push(Math.cos(S)*v,M*t,Math.sin(S)*v*.8),c.push(Math.cos(S)*d/T*127,127/T,Math.sin(S)*d/T*127,127),m.push(...f<2?n:e,f?255:190),f&&b<o){let _=f*(o+1)+b,h=_-o-1;g.push(h,_,h+1,h+1,_,_+1)}}});let u=a.length/3,x=(l.length-1)*(o+1);a.push(0,t*.92,0),c.push(0,127,0,127),m.push(...e,255);for(let y=0;y<o;y++)g.push(x+y,u,x+y+1);return{n:u+1,pos:new Float32Array(a),nrm:new Int8Array(c),col:new Uint8Array(m),idx:new Uint16Array(g)}}function r0(i,e,t=Zr,n=1){if(n>1)return tw(i,e,t,n);let s=i.length,r=new Float32Array(s*12),o=new Float32Array(s*8),l=new Uint16Array(s*6);i.forEach(({name:c,x:m,z:g,s:u},x)=>{let y=t[c]*u,M=e.indexOf(c),d=M%4/4,f=1-(M>>2)/4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([b,S],v)=>{r.set([m+b*y,.02,g+S*y],(x*4+v)*3),o.set([d+(b+1)/8,f-(S+1)/8],(x*4+v)*2)}),l.set([0,2,1,0,3,2].map(b=>b+x*4),x*6)});let a=new pi;return a.setAttribute("position",new Xn(r,3)),a.setAttribute("uv",new Xn(o,2)),a.setIndex(new Xn(l,1)),a.computeBoundingSphere(),a}function tw(i,e,t,n){let s=[],r=[],o=[];for(let{name:a,x:c,z:m,s:g}of i){let u=t[a]*g,x=e.indexOf(a),y=s.length/3,M=u>4?n:1;for(let d=0;d<=M;d++)for(let f=0;f<=M;f++){let b=f/M*2-1,S=d/M*2-1;if(s.push(c+b*u,.02,m+S*u),r.push(x%4/4+(b+1)/8,1-(x>>2)/4-(S+1)/8),f<M&&d<M){let v=y+d*(M+1)+f,T=v+M+1;o.push(v,T,v+1,v+1,T,T+1)}}}let l=new pi;return l.setAttribute("position",new Xn(new Float32Array(s),3)),l.setAttribute("uv",new Xn(new Float32Array(r),2)),l.setIndex(s.length/3>65535?new Xn(new Uint32Array(o),1):new Xn(new Uint16Array(o),1)),l.computeBoundingSphere(),l}function ua(i,e){let n=[],s=[],r=[],o=[],l=[30,50,70,90,110,130,155,190,240,320];l.forEach((c,m)=>{for(let g=0;g<=40;g++){let u=g/40*Math.PI*2;if(n.push(Math.sin(u)*c,-.3,-Math.cos(u)*c),s.push(0,127,0,127),r.push(...i,255),m<l.length-1&&g<40){let x=m*41+g,y=x+40+1;o.push(x,x+1,y,y,x+1,y+1)}}});let a=new mt(kt({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),e);return a.frustumCulled=!1,a.renderOrder=-8,a}function Rx(i,e,t){let n=kc(),s={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.014,haze:.06}),foam:lt({foam:!0,round:!0,lump:.6,freq:.3}),shade:Wn(t,.6)};s.shade.depthTest=!1,s.dunes.uniforms.uTint=s.floor.uniforms.uTint=s.ground.uniforms.uTint;let r=new Et;i.add(r);let o=lt({water:!0,lump:.5}),l=lt({ground:!0,lump:.4}),a=Object.keys(Zr),c=[],m=[],g=null,u=Rn("#3f97cc"),x=Rn("#7cc3e6");for(let _=0;_<cn/wt;_++){let h=Ii(1e3+_*77),E=[],A=[],I=[],k=[],X=[],U=Ii(500+_*131),W=(Y,de,Z,V,le,he,Re=.25)=>{for(let K=0;K<12;K++){let Se=h()*wt,ge=_*wt+Se,ae=de*(Z+(V-Z)*Math.pow(h(),1.4)),Ne=le+(he-le)*h(),Ve=mn(ge)+ae,Je=-Se,p=(Y.startsWith("gum")?5.5:1.6)*Ne;if(!(wx(ge,ae)||Math.abs(ae)-Math.abs(ls(ge))*2<Z-.5||E.some(We=>Math.hypot(We.x-Ve,We.z-Je)<p+We.room))){E.push({n:Y,x:Ve,z:Je,s:Ne,r:(h()-.5)*Re*2,tint:.94+h()*.1,room:p*.6}),Zr[Y]&&A.push({name:Y,x:Ve,z:Je,s:Ne});return}}},N=()=>h()<.5?-1:1,B=Y=>Y[Math.floor(h()*Y.length)];for(let Y of[-1,1])if(U()<.75){let de=U()*wt,Z=_*wt+de,V=Y*(34+U()*22),le=.8+U()*.6;if(Math.abs((Z%cn+cn)%cn-gs)<32)continue;let he=mn(Z)+V;E.push({x:he,z:-de,room:11*le}),k.push({x:he,z:-de,s:le,r:(U()-.5)*.9}),A.push({name:"dune",x:he,z:-de,s:le})}for(let Y=0;Y<13;Y++){let de=U()*wt,Z=_*wt+de,V=1.6+U()*U()*5,le=U()<.5?-1:1,he=le*(Pn+3.6+V*1.3+U()*34);if(Math.abs((Z%cn+cn)%cn-gs)<14+V*1.3||Math.abs(he)-Math.abs(ls(Z))*V<Pn+V*1.3)continue;let Re=[[238,124,68],[255,184,122],[226,112,62],[255,172,104]][Math.floor(U()*4)];I.push({m:Tr(_*20+Y,Re,.15/V),x:mn(Z)+he,z:-de,s:V,r:U()*6})}for(let Y=0;Y<5;Y++){let de=(Y+.2+U()*.6)*wt/5,Z=_*wt+de,V=.7+U()*.9,le=(U()-.5)*2*(Y%2?9:3.6);wx(Z,le)||(X.push({m:Tr(_*9+Y+700,u,.06/V,x),x:mn(Z)+le,z:-de,s:V,r:U()*6,y:.012}),m.push({s:Z,o:le,r:V}))}for(let Y=0;Y<6;Y++)W(B(["gum1","gum2","gum3"]),Y%2?1:-1,12,52,.85,1.2);for(let Y=0;Y<13;Y++)W("spinifex",N(),11,34,.8,1.45,3);for(let Y=0;Y<4;Y++)W(B(["rock1","rock2"]),Y%2?1:-1,12.8,28,.7,1.7);W("mound",N(),13,26,.9,1.3);for(let Y=0;Y<26;Y++){let de=h()*wt,Z=_*wt+de,V=N(),le=V*(Pn+.5+h()*h()*6.5),he=.12+h()*.24,Re=h()<.5?[205,98,62]:[240,188,138];Math.abs(Z-gs)<13||E.push({n:"crumb",c:Re,x:mn(Z)+le,y:he*.25,z:-de,s:he,r:h()*6,room:0})}let z=new Et,G=["","Far"].map(Y=>{let de=new Et,Z=new mt(kt(ni([{m:Bc(_,Y?24:60)},...I,..._===Math.floor(gs/wt)?QM():[]])),s.floor);if(Z.renderOrder=-7,Y||n.press(Z.geometry,_),de.add(Z,new mt(kt(ni(E.filter(V=>V.n).map(({n:V,c:le,...he})=>{let Re=e[V+Y];return{...he,m:le?{...Re,col:Re.col.map((K,Se)=>(Se&3)===3?K:le[Se&3])}:Re}}))),s.stuff)),k.length){let V=new mt(kt(ni(k.map(le=>({...le,m:e["dune"+Y]})))),s.dunes);V.renderOrder=-1,de.add(V)}return z.add(de),de}),F=new mt(r0(A,a),s.shade);if(F.renderOrder=-4,z.add(F),_===Math.floor(gs/wt)&&(g=new mt(kt(jM()),s.foam),g.frustumCulled=!1,z.add(g)),_===Math.floor(gs/wt))for(let Y of[!1,!0]){let de=new mt(kt(KM(Y)),Y?o:s.ground);de.renderOrder=Y?-5:-6,z.add(de)}let L=new mt(kt(ni(X)),l);L.renderOrder=-5,L.visible=!1,z.add(L),r.add(z),c.push({g:z,detail:G,pool:L})}let y=Ii(5),M=[];[[-.75,1,1],[-.2,2,.9],[.3,1,1.25],[.62,2,1.25],[1.25,1,.9],[1.9,2,1.1],[2.5,1,1.05],[3.1,2,1],[3.7,1,1.1],[4.35,2,1.2],[4.95,1,.8]].forEach(([_,h,E])=>M.push({m:e["hill"+h],x:Math.sin(_)*265,z:-Math.cos(_)*265,y:5,s:E,r:-_}));let d=new Et;for(let _ of M){let h=new mt(kt(ni([_])),s.back);h.renderOrder=-9,d.add(h)}let f=[];for(let _=0;_<11;_++){let h=_/11*6.283+y()*.3-.2,E=(_%3?30:48)+y()*20;f.push({m:e[_%2?"cloud1":"cloud2"],x:Math.sin(h)*270,y:E,z:-Math.cos(h)*270,s:1.5+y()*1,r:-h})}let b=new mt(kt(ni(f)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));b.frustumCulled=!1;let S=ua(i0,s.ground),v=!1,T=!1;return b.renderOrder=-9,r.add(d,b,S),{root:r,ground:s.ground,clouds:b.material,pools:m,under:n,foggy(_){T=_,d.visible=b.visible=!_},rainy(_){for(let h of c)h.pool.visible=v||_},update(_,h,E,A=!1,I=!1){let k=A?380:130,X=A?-240:-wt-40,U=A?-360:-wt-18;for(let N=0;N<c.length;N++){let B=I?_-(N+1)*wt:N*wt-_;B-=Math.floor((B+k)/cn)*cn;let z=c[N],G=B>62||B<X;z.g.position.z=I?B+wt-_:-(_+B),z.g.visible=v||(T?B<la+8&&B>U:B<300&&B>U),z.detail[0].visible=v||!G,z.detail[1].visible=v||G}let W=g.parent.position.z-h.z;g.visible=v||(A||I?W>-62&&W<220:W>-220&&W<62),d.position.set(h.x*.85,0,h.z),S.position.set(h.x,0,h.z),b.position.copy(d.position),b.rotation.y=E*.002},showAll(_){v=_,_&&(d.visible=b.visible=!0);for(let h of c)h.pool.visible=_;for(let h of c)h.g.traverse(E=>{E.frustumCulled=!_})}}}var{sin:zc,cos:Hc,abs:xs,min:Lx,max:nw,floor:Df,PI:o0,hypot:Cx}=Math,iw=(i,e,t)=>nw(e,Lx(t,i)),Dx=Rn("#8cc04c"),sw=[Dx,Rn("#a86d47"),Rn("#93593a"),Rn("#c18a5c")],Nx=[[120,178,66],[160,207,92],[110,168,62],[172,214,104]],ha=[{at:120,side:1},{at:475,side:-1},{at:860,side:1}],eo=[{at:370,dir:1},{at:590,dir:-1},{at:950,dir:1}],Vc=(i,e)=>{let t=xs(((i-e)%cn+cn)%cn);return Math.min(t,cn-t)},Ix=(i,e)=>Vc(i,ca)<17&&xs(e)<24||Vc(i,So)<14&&e>2&&e<15||Vc(i,Ls)<14&&xs(e)<9||eo.some(t=>Vc(i,t.at)<5&&xs(e)<19)||ha.some(t=>Vc(i,t.at)<7&&xs(e)<14),Ds=(i,e,t)=>{let n=Rn(wr[e]),s=Rn(t),r=i.col.slice();for(let o=0;o<r.length;o+=4)xs(r[o]-n[0])+xs(r[o+1]-n[1])+xs(r[o+2]-n[2])<24&&(r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2]);return{...i,col:r}},rw="#f37fb4",ow="#a67be2",aw="#5ea9ee",lw=24,cw={bloom:["petal",rw,ow,aw,"#ff9d4d"],tulip:["tulip","#ea4a5e","#ffca3c","#f58cc2","#8f6fe0"],toadstool:["toad","#e2382d","#9b62d2","#f08a3c"],daisy:["petalWhite","#fbf3e8","#ffd9ea"]},Px=(i,e)=>({...i,col:i.col.map((t,n)=>(n&3)===3?t:e[n&3])});function a0(i,{k:e,under:t,mats:n,models:s,kinds:r,shadows:o,blue:l,items:a,dark:c,pads:m,humps:g=[],wet:u,ground:x,cut:y}){let M=new Et,d=["","Far","Dot"].map(v=>{let T=v&&"Far",_=new Et,h=new mt(kt(ni([{m:x(v?24:60)},...typeof m=="function"?m(v):m])),n.floor);if(h.renderOrder=-7,v||t.press(h.geometry,e),_.add(h),g.length){let E=new mt(kt(ni(g.map(A=>({...A,m:Px(s["dune"+T],Nx[1])})))),n.dunes);E.renderOrder=-1,_.add(E)}return M.add(_),_}),f=[0,1].map(v=>["","Far","Dot"].map(T=>{let _=new mt(kt(ni(a.filter(h=>h.n&&-h.z>=wt/2==!!v).map(({n:h,c:E,v:A,away:I,...k})=>({...k,m:E?Px(s[h+(T&&"Far")],E):r[h+(T||(I?"Far":""))][A]})))),n.stuff);return M.add(_),_})),b=new mt(r0(c,Object.keys(o),o,y),n.shade);b.renderOrder=-4,M.add(b);let S=new mt(kt(ni(u)),l);return S.renderOrder=-5,S.visible=!1,M.add(S),i.add(M),{g:M,detail:d,halves:f,pool:S}}function Ux(i,e,t){er(1);let n=kc(),s=new Et;i.add(s);let r={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,lump:.6,freq:.02,haze:.1}),shade:Wn(t,.6),melt:[0,1,2,3].map(()=>lt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.dunes.uniforms.uTint=r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=lt({ground:!0,lump:.4}),l=[],a=[],c=Rn("#3f97cc"),m=Rn("#7cc3e6"),g={};for(let v of["daisy","bloom","tulip","wattle","brush","toadstool","tuft","clover","ladybird","can"])for(let T of["","Far","Dot"]){let _=cw[v];g[v+T]=_?_.slice(1).map(h=>Ds(e[v+T],_[0],h)):[e[v+T]]}for(let v=0;v<cn/wt;v++){let T=Ii(3100+v*91),_=Ii(900+v*137),h=[],E=[],A=[],I=[],k=[],X=()=>T()<.5?-1:1,U=(N,B,z,G,F,L,Y,de)=>{for(let Z=0;Z<14;Z++){let V=T()*wt,le=v*wt+V,he=B*(z+(G-z)*Math.pow(T(),1.35)),Re=F+(L-F)*T(),K=mn(le)+he,Se=-V,ge=Y*Re;if(!(Ix(le,he)||xs(he)-xs(ls(le))*2<z-.5||h.some(ae=>Cx(ae.x-K,ae.z-Se)<ge+ae.room))){h.push({n:N,away:xs(he)>lw,v:Df(T()*g[N].length),x:K,z:Se,s:Re,r:de===void 0?T()*6.28:(T()-.5)*de+(T()<.3?o0:0),tint:.95+T()*.08,room:ge*.6}),E.push({name:N,x:K,z:Se,s:Re});return}}};if(v===5){let N=v*wt+26,B=-23,z=mn(N)+B;h.push({n:"can",v:0,x:z,z:-26,s:1.5,r:.5,tint:1,room:8}),E.push({name:"can",x:z,z:-26,s:1.5})}for(let N of[-1,1])if(_()<.8){let B=_()*wt,z=v*wt+B,G=N*(36+_()*22),F=.8+_()*.6,L=mn(z)+G;if(h.some(Y=>Cx(Y.x-L,Y.z+B)<18))continue;I.push({x:L,z:-B,s:F,r:(_()-.5)*.9,tint:.97+_()*.06}),h.push({x:L,z:-B,room:10*F})}for(let N=0;N<13;N++){let B=_()*wt,z=v*wt+B,G=1.6+_()*_()*5,F=(_()<.5?-1:1)*(Pn+3.6+G*1.3+_()*34);xs(F)-xs(ls(z))*G<Pn+G*1.3||A.push({m:Tr(v*20+N+400,Nx[Df(_()*4)],.15/G),x:mn(z)+F,z:-B,s:G,r:_()*6})}for(let N=0;N<5;N++){let B=(N+.2+_()*.6)*wt/5,z=v*wt+B,G=.7+_()*.9,F=(_()-.5)*2*(N%2?9:3.6);Ix(z,F)||(k.push({m:Tr(v*9+N+900,c,.06/G,m),x:mn(z)+F,z:-B,s:G,r:_()*6,y:.012}),a.push({s:z,o:F,r:G}))}let W=["daisy","bloom","tulip","bloom","wattle","daisy","brush","tulip"];for(let N=0;N<14;N++)U(W[(N*3+v)%8],N%2?1:-1,N<9?12:24,N<9?24:56,.88,1.2,N<9?2.9:3.6,1);for(let N=0;N<2;N++)U("toadstool",N%2?1:-1,13.5,30,.6,1.25,3);for(let N=0;N<8;N++)U("tuft",X(),12.2,38,.8,1.4,1.5);for(let N=0;N<5;N++)U("clover",X(),11.5,24,.75,1.25,1.4,1.4);v%2&&U("ladybird",X(),12,15.5,1.1,1.5,1.4);for(let N=0;N<16;N++){let B=T()*wt,z=v*wt+B,G=X()*(Pn+.5+T()*T()*5.5),F=.14+T()*.26;h.push({n:"crumb",c:[[214,200,184],[186,170,160],[236,222,200]][Df(T()*3)],x:mn(z)+G,y:F*.25,z:-B,s:F,r:T()*6,room:0})}l.push(a0(s,{k:v,under:n,mats:r,models:e,kinds:g,shadows:Rf,blue:o,items:h,dark:E,pads:A,humps:I,wet:k,ground:N=>Bc(v,N,sw,!1)}))}er(0);let u=Ii(8),x=new Et,y=18,M=2*o0,d=(v,T,_)=>{let h=[],E=[],A=[],I=[];for(let U=0;U<=4;U++){let W=v+(T-v)*U/4;[[_-2,.2],[_-1.4,0],[_+1.4,0],[_+2,-.6]].forEach(([N,B],z)=>{if(h.push(zc(W)*268,N,-Hc(W)*268),E.push(-zc(W)*120,-B*127,Hc(W)*120,90),A.push(248,239,225,z?235:190),U&&z){let G=U*4+z,F=G-4;I.push(F-1,G-1,F,F,G-1,G)}})}return{n:h.length/3,pos:new Float32Array(h),nrm:new Int8Array(E),col:new Uint8Array(A),idx:new Uint16Array(I)}};for(let v=0;v<y;v++){let T=M/y,_=-T/2,h=T/2,E=[{m:d(_,h,13)},{m:d(_,h,27)}];for(let I=0;I<6;I++){let k=_+(I+.5)/6*(h-_);E.push({m:e.picket,x:zc(k)*266,z:-Hc(k)*266,y:-4+u()*1.2,s:1.95+u()*.1,r:-k+(u()-.5)*.06})}for(let I=0;I<2;I++){let k=_+(I+.5)/2*(h-_),X=238+I%2*11,U=1.85+u()*.45;E.push({m:e.hedge,x:zc(k)*X,z:-Hc(k)*X,y:1+u()*2,s:U,r:-k+(u()<.5?o0:0)+(u()-.5)*.12,tint:.92+u()*.1})}let A=new mt(kt(ni(E)),r.back);A.renderOrder=-9,A.rotation.y=-(v+.5)*T,x.add(A)}let f=[];for(let v=0;v<11;v++){let T=v/11*6.283+u()*.3,_=(v%3?36:54)+u()*20;f.push({m:e[v%2?"cloud1":"cloud2"],x:zc(T)*275,y:_,z:-Hc(T)*275,s:1.5+u()*1,r:-T})}let b=new mt(kt(ni(f)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.12}));b.frustumCulled=!1,b.renderOrder=-8.9;let S=ua(Dx,r.ground);return s.add(x,b,S),Wc({root:s,under:n,mats:r,chunks:l,pools:a,back:x,clouds:b,plain:S})}function Wc({root:i,under:e,mats:t,chunks:n,pools:s,back:r,clouds:o,plain:l,at:a=null,aside:c=null,sky:m=null,lod:[g,u,x,y,M]=[54,150,330,-240,-370]}){let d=!1,f=!1,b=.35,S=[null,null];return{root:i,ground:t.ground,clouds:o.material,pools:s,under:e,foggy(v){f=v,r.visible=o.visible=!v,m&&v&&(m.visible=!1)},rainy(v){for(let T of n)T.pool.visible=d||v;m&&(m.visible=d||!v)},update(v,T,_,h=!1,E=!1){let A=h?380:130,I=h?y:-wt-40,k=h?M:-wt-18;for(let X=0;X<n.length;X++){let U=n[X],W=E?v-(X+1)*wt:X*wt-v;W-=Df((W+A)/cn)*cn,a&&(W=a(U,v,E,W));let N=W>140||W<I-60?2:W>50||W<I?1:0;U.g.position.z=E?W+wt-v:-(v+W),U.g.visible=d||(f?W<la+8&&W>k:W<x&&W>k),U.detail.forEach((B,z)=>{B.visible=d||z===N}),U.halves.forEach((B,z)=>{let G=W+(E?1-(z&1):z&1)*wt/2,F=c?c(U,z):0,L=G>u-F||G<I-60?2:G>g-F||G<I?1:0,Y=G>k+wt/2;if(L!==B.use){let Z=Lx(L,B.use);B.melt=null,G>0&&xs(L-B.use)===1&&(S[Z]&&(S[Z].melt=null),S[Z]=B,B.melt={p:Z,t:_}),B.use=L}let de=B.melt?(_-B.melt.t)/b:1;if((d||!(de>=0&&de<1))&&(B.melt=null),B.forEach((Z,V)=>{Z.visible=d||V===L&&Y,d||(Z.material=t.stuff)}),B.melt){let Z=B.melt.p,V=iw(L===Z?de:1-de,.01,.99);[0,1].forEach(le=>{let he=B[Z+le];he.visible=Y,he.material=t.melt[Z*2+le],he.material.uniforms.uMelt.value=le?-V:V})}})}r.position.set(T.x*.85,0,T.z),l.position.x=T.x,l.position.z=T.z,o.position.copy(r.position),o.rotation.y=_*.002,m&&m.position.copy(r.position)},showAll(v){d=v,v&&n[0].halves[0].forEach((T,_)=>{T.material=t.melt[_]}),v&&(r.visible=o.visible=!0),m&&v&&(m.visible=!0);for(let T of n)T.pool.visible=v;for(let T of[...n.map(_=>_.g),r])T.traverse(_=>{_.frustumCulled=!v})}}}var{sin:es,cos:Mo,abs:fa,max:uw,floor:Nf,PI:c0,hypot:Fx}=Math,hw=Rn("#4d8a5c"),fw=[hw,Rn("#b0705f"),Rn("#965a50"),Rn("#c98b74")],dw=["#6cab61","#7cb863","#5c9d5d","#8ac26b","#66a874"].map(Rn),pw=[75,62,52,44,37,31,25,20,15,10.5],da=[{at:120,dir:1},{at:370,dir:-1},{at:590,dir:1},{at:880,dir:-1}],Gc=[{at:205},{at:685}],pa=[{at:450,side:1},{at:812,side:-1},{at:985,side:1}],u0=13.8,h0=[35,70,104,228,318,408,432],Uf=(i,e)=>{let t=fa(((i-e)%cn+cn)%cn);return Math.min(t,cn-t)},mw=Ls+u0+3,l0=(i,e)=>Uf(i,So)<14&&e>2&&e<15||Uf(i,mw)<25&&fa(e)<14||da.some(t=>Uf(i,t.at)<6&&fa(e)<20)||pa.some(t=>Uf(i,t.at)<7&&e*t.side>0&&fa(e)<26),gw={hibiscus:["hib","#ff7fbe","#a77bf2","#62aef8","#ff7fbe"]};function xw(i,e,t,n){let s=Ii(i*6151+7),r=[2,3].map(y=>[y,s()*6.283,.05]),o=t>9?[[1,-.02,1.5],[.93,.8,.7]]:[[1,.1,.9]],l=[],a=[],c=[],m=[],g=e.map(y=>y*.86);o.forEach(([y,M,d],f)=>{for(let b=0;b<=t;b++){let S=b/t*c0*2,v=y*(1+.05*Mo(6*S)+r.reduce((_,[h,E,A])=>_+A*es(h*S+E),0)),T=Fx(1,d);if(l.push(Mo(S)*v,M*n,es(S)*v*.87),a.push(Mo(S)*d/T*127,127/T,es(S)*d/T*127,127),c.push(...f||t<10?e:g,f||t<10?255:170),f&&b<t){let _=f*(t+1)+b,h=_-t-1;m.push(h,_,h+1,h+1,_,_+1)}}});let u=l.length/3,x=(o.length-1)*(t+1);l.push(0,n*1.25,0),a.push(0,127,0,127),c.push(...e,255);for(let y=0;y<t;y++)m.push(x+y,u,x+y+1);return{n:u+1,pos:new Float32Array(l),nrm:new Int8Array(a),col:new Uint8Array(c),idx:new Uint16Array(m)}}function Ox(i,e,t){er(2);let n=kc(),s=new Et;i.add(s);let r={ground:lt({ground:!0,lump:.5}),floor:lt({ground:!0,tracks:!0,lump:.5}),dunes:lt({round:!0,lump:.55,freq:.085}),stuff:lt({lump:.5,freq:.24}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.02,haze:.26}),shade:Wn(t,.6),melt:[0,1,2,3].map(()=>lt({lump:.5,freq:.24,melt:!0}))};r.shade.depthTest=!1,r.floor.uniforms.uTint=r.ground.uniforms.uTint;let o=lt({ground:!0,lump:.4}),l=[],a=[],c=Rn("#3f7fcc"),m=Rn("#86a8ea"),g={};for(let S of["fig","fanpalm","treefern","bigleaf","fern","hibiscus","scute","thicket","garland","banana"])for(let v of["","Far","Dot"]){let T=gw[S];g[S+v]=T?T.slice(1).map(_=>Ds(e[S+v],T[0],_)):[e[S+v]]}for(let S of["","Far","Dot"])g["garland"+S]=g["garland"+S].map(v=>{let T=v.nrm.slice();for(let _=3;_<T.length;_+=4)T[_]=-uw(1,T[_]);return{...v,nrm:T}});for(let S=0;S<cn/wt;S++){let v=Ii(5200+S*97),T=Ii(1700+S*149),_=[],h=[],E=[],A=()=>v()<.5?-1:1,I=(N,B,z,G,F,L,Y,de)=>{for(let Z=0;Z<14;Z++){let V=v()*wt,le=S*wt+V,he=B*(z+(G-z)*Math.pow(v(),1.3)),Re=F+(L-F)*v(),K=mn(le)+he,Se=-V,ge=Y*Re;if(!(l0(le,he)||fa(he)-fa(ls(le))*2<z-.5||_.some(ae=>Fx(ae.x-K,ae.z-Se)<ge+ae.room))){_.push({n:N,away:fa(he)>24,v:Nf(v()*g[N].length),x:K,z:Se,s:Re,r:de===void 0?v()*6.28:(v()-.5)*de,tint:.95+v()*.08,room:ge*.6}),h.push({name:N,x:K,z:Se,s:Re});return}}};for(let N of[-1,1])for(let B=0;B<12;B++){let z=(B+.5+(N>0?.25:-.1))*5,G=S*wt+z,F=N*(11.6+.25*es(B*2.1+S)),L=.98+.26*es(B*1.9+S*2+N);l0(G,F)||(_.push({n:"scute",v:0,x:mn(G)+F,z:-z,s:L,r:-Math.atan(ls(G))+.1*es(B*3.3),tint:.96+.06*es(B*2.7),room:.7}),h.push({name:"scute",x:mn(G)+F,z:-z,s:L}))}let k=N=>{let B=[],z=N==="Dot"?3:N?4:5,G=N==="Dot"?5:N?6:12;for(let F=0;F<18;F++)for(let L of[-1,1])for(let Y=0;Y<z;Y++){let de=Ii(S*5e3+F*40+Y*2+(L>0?1:0)+3),Z=(F+.25+Y%2*.5)*wt/18,V=S*wt+Z,le=1.72+.2*de(),he=L*(7.5+Y*3.15+.2*de());B.push({m:xw(F*31+Y*7+S,dw[Nf(de()*5)],G,.17/le),x:mn(V)+he,z:-Z,s:le,r:(de()-.5)*.3})}return B};for(let N=0;N<5;N++){let B=(N+.2+T()*.6)*wt/5,z=S*wt+B,G=.7+T()*.9,F=(T()-.5)*2*3.6;l0(z,F)||(E.push({m:Tr(S*9+N+1100,c,.06/G,m),x:mn(z)+F,z:-B,s:G,r:T()*6,y:.012}),a.push({s:z,o:F,r:G}))}let X=(N,B,z,G,F,L=0,Y=!0)=>{let de=mn(B)+z,Z=-(B-S*wt);_.push({n:N,away:!1,v:0,x:de,z:Z,s:G,r:F-Math.atan(ls(B)),tint:.95+v()*.08,room:L}),Y&&h.push({name:N,x:de,z:Z,s:G})},U=h0.filter(N=>Nf(N/wt)===S);for(let N of U){X("garland",N,0,1,0,0,!1);for(let B of[-1,1])X("fig",N,B*(15.4+.4*es(N)),1.12+.08*es(N*B),B+N,2.6)}for(let N of[-1,1])for(let B=0;B<7;B++){let z=S*wt+(B+.5)*wt/7;X("thicket",z,N*(21.8+.9*es(B*2.4+S+N)),1.04+.16*es(B*1.7+S*3+N),-N*c0/2+.12*es(B*3.1),0)}let W=["fig","fanpalm","treefern","banana","fanpalm","treefern","banana"];for(let N=0;N<12-U.length*2;N++)I(W[(N*2+S)%7],N%2?1:-1,13.9,18.2,.95,1.25,2.3,1.2);for(let N=0;N<4;N++)I(["fig","fanpalm","fig"][N%3],N%2?1:-1,25,33,1.1,1.4,2.6,1.2);for(let N=0;N<6;N++)I("bigleaf",N%2?1:-1,13.2,18.6,.9,1.35,1.5,1);for(let N=0;N<4;N++)I("hibiscus",N%2?1:-1,13.2,17,.8,1.15,1.5,.9);for(let N=0;N<8;N++)I("fern",A(),13,18.5,.8,1.35,1.1);for(let N=0;N<14;N++){let B=v()*wt,z=S*wt+B,G=A()*(Pn+.4+v()*v()*4.5),F=.14+v()*.22;_.push({n:"crumb",c:[[214,176,200],[170,140,180],[232,205,214]][Nf(v()*3)],x:mn(z)+G,y:F*.25,z:-B,s:F,r:v()*6,room:0})}l.push(a0(s,{k:S,under:n,mats:r,models:e,kinds:g,shadows:Lc,blue:o,items:_,dark:h,pads:k,wet:E,cut:4,ground:N=>Bc(S,N,fw,!1,pw)}))}er(0);let u=Ii(15),x=new Et;for(let S=0;S<12;S++){let v=S/12*2*c0+u()*.2-.3,T=.85+u()*.4,_=new mt(kt(e["ridge"+(1+S%2)]),r.back);_.position.set(es(v)*262,-3,-Mo(v)*262),_.rotation.y=-v,_.scale.setScalar(T),_.renderOrder=-9,x.add(_)}let y=[],M=[];for(let S=0;S<9;S++){let v=S/9*6.283+u()*.3,T=(S%3?34:56)+u()*18;y.push({m:e[S%2?"cloud1":"cloud2"],x:es(v)*285,y:T,z:-Mo(v)*285,s:1.2+u()*.8,r:-v,tint:1})}for(let S of y)S.m={...S.m,col:S.m.col.map((v,T)=>v*[.93,.7,.9,1][T&3])};for(let S=0;S<64;S++){let v=S*2.39996,T=.055+.62*Math.pow(u(),1.5),_=330;M.push({m:e.star,x:es(v)*Mo(T)*_,y:es(T)*_,z:-Mo(v)*Mo(T)*_,s:1.5+u()*1.7,r:-v})}let d=new mt(kt(ni(y)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.1}));d.frustumCulled=!1,d.renderOrder=-8.9;let f=new mt(kt(ni(M)),lt({backdrop:!0,up:!0,round:!0,lump:.4,freq:.3,haze:0,glow:.42}));f.frustumCulled=!1,f.renderOrder=-9.6;let b=ua(Rn("#3f7d63"),r.ground);return b.position.y=-2.4,s.add(x,d,f,b),Wc({root:s,under:n,mats:r,chunks:l,pools:a,back:x,clouds:d,plain:b,sky:f,lod:[32,98,262,-70,-262]})}var{sin:Ar,cos:_l,abs:Pi,min:Bf,max:zf,floor:zs,ceil:kx,PI:yw,hypot:p0}=Math,to=2*yw,qc=(i,e,t)=>i+(e-i)*t,Rr=44,zi=122,ga=232,bi={at:570,lane:1},bl=[{at:412,lane:1},{at:846,lane:1}],wo=[{at:465,lane:-1},{at:825,lane:-1}],x0=[{at:555,lane:-1},{at:655,lane:1}],Yc=[{at:76},{at:735,lane:-1},{at:748,lane:1}],zx=[{at:172},{at:512,lane:-1},{at:690,lane:-1},{at:482,lane:1},{at:800,lane:1},{at:1042}],xa=300,Sl=698,Eo={from:886,to:1030,off:7.6},Hx=[375,645],Hf=Rn("#83b84a"),vw=[Hf,Rn("#b3835a"),Rn("#9a6c48"),Rn("#c99c6e")],m0=["#83b84a","#9cc957","#74a944","#adcf62","#8fbf4e"].map(Rn),Bx=[112,96,80,66,54,44,35,27,20,14,8.5],Xc=Pn+.16,Ff=7,ma=s0(vw),g0=i=>{if(i<=ma[0][0]||i>=ma[ma.length-1][0])return[0,0,Hf,0];let e=1;for(;ma[e][0]<i;)e++;let t=ma[e-1],n=ma[e],s=(i-t[0])/(n[0]-t[0]);return[qc(t[1],n[1],s),qc(t[2],n[2],s),t[3].map((r,o)=>qc(r,n[3][o],s)),qc(t[5]||0,n[5]||0,s)]},_w=(i,e)=>{let t=.5+.3*Ar(i*to/480*9+e*.055)+.26*Ar(i*to/480*23-e*.09+1)+.14*Ar(e*.21+i*to/480*5),n=zf(0,Bf(3.999,t*4)),s=zs(n);return m0[s].map((r,o)=>qc(r,m0[s+1][o],n-s))};function bw(i,e){let n=[],s=[],r=[],o=[],l=[];for(let m of e?[-1,1]:[0]){let g=[...m<=0?Bx.map(M=>({out:-M})):[],...m>0?Array.from({length:Ff},(M,d)=>({f:1-d/Ff})):[],...ma.map(M=>({p:M})),...m<0?Array.from({length:Ff},(M,d)=>({f:(d+1)/Ff})):[],...m>=0?Bx.slice().reverse().map(M=>({out:M})):[]],u=g.length,x=n.length/3;for(let M=0;M<=40;M++){let d=i+M/40*wt,f=e?Vn(d):0,b=Yn(d),S=Yn(d+.5);for(let v of g){let T,_=0,h=0,E=null,A=0;if(v.out)T=m*f+v.out;else if(v.p){let[B,,,,z]=v.p,G=B+(z?vl(d,z):0);T=m*f+G,[,_,h,E,,A=0]=v.p,m&&T*m<0&&(T=0,[_,h,E,A]=g0(-m*f))}else{let B=Bf(Xc+v.f*zf(0,f-Xc),f);T=m*(f-B),f<=Xc&&([_,h,E,A]=g0(-m*f))}let I=ks(d,T),k=b+T,X=(ks(d,T+.5)-I)*2,U=(ks(d+.5,k-S)-I)*2,W=h+X,N=p0(W,1,U);(!E||E===Hf)&&(E=_w(d,T)),n.push(k,I+_,-(d-i)),s.push(-W/N*127,127/N,U/N*127,127-32*A),r.push(E[0],E[1],E[2],255)}}let y=(M,d)=>{for(let f=40-d;f>=0;f-=d)for(let b=0;b<u-1;b++){let S=x+f*u+b,v=S+d*u;M.push(S,S+1,v,v,S+1,v+1)}};y(o,1),y(l,2)}let a=kt({pos:new Float32Array(n),nrm:new Int8Array(s),col:new Uint8Array(r),idx:new Uint16Array(o)}),c=new pi;for(let m of["position","nrm","col"])c.setAttribute(m,a.attributes[m]);return c.setIndex(new Xn(new Uint16Array(l),1)),c.boundingSphere=a.boundingSphere,[a,c]}var f0=({m:i,x:e,z:t,s:n=1,r:s=0,tint:r},o)=>{let l=_l(s)*n,a=Ar(s)*n,c=new Float32Array(i.n*3),m=i.nrm.slice(),g=_l(s),u=Ar(s);for(let x=0;x<i.n;x++){let y=i.pos[x*3],M=i.pos[x*3+2],d=y*l+M*a+e,f=M*l-y*a+t,b=o-f;c[x*3]=d,c[x*3+1]=i.pos[x*3+1]*n+ks(b,d-Yn(b)),c[x*3+2]=f;let S=i.nrm[x*4],v=i.nrm[x*4+2];m[x*4]=S*g+v*u,m[x*4+2]=v*g-S*u}return{m:{...i,pos:c,nrm:m},tint:r}},Vx=Object.keys(oa),Sw=kx(Vx.length/4);function Mw(i,e){let t=[],n=[],s=[];for(let{name:o,x:l,z:a,s:c}of i){let m=oa[o]*c,g=Vx.indexOf(o),u=zf(1,kx(m*2/3.6)),x=t.length/3;for(let y=0;y<=u;y++)for(let M=0;M<=u;M++){let d=M/u*2-1,f=y/u*2-1,b=l+d*m,S=a+f*m,v=e-S;if(t.push(b,.04+ks(v,b-Yn(v)),S),n.push((g%4+(d+1)/2)/4,1-(zs(g/4)+(f+1)/2)/Sw),M<u&&y<u){let T=x+y*(u+1)+M,_=T+u+1;s.push(T,_,T+1,T+1,_,_+1)}}}let r=new pi;return r.setAttribute("position",new Xn(new Float32Array(t),3)),r.setAttribute("uv",new Xn(new Float32Array(n),2)),r.setIndex(new Xn(t.length/3>65535?new Uint32Array(s):new Uint16Array(s),1)),r.computeBoundingSphere(),r}var Of=(i,e,t)=>t-(i.lane||0)*Vn(e),kf=(i,e)=>Pi(i-Rr)<5&&Pi(e)<10.5||Yc.some(t=>{let n=Of(t,i,e);return Pi(i-t.at)<14&&n>2&&n<15.5})||Pi(i-zi)<13&&Pi(e)<13||Pi(i-ga)<7&&Pi(e)<9||bl.some(t=>Pi(i-t.at)<21&&Pi(Of(t,i,e))<15)||Pi(i-bi.at)<15&&Pi(Of(bi,i,e))<18||wo.some(t=>{let n=Of(t,i,e);return Pi(i-t.at)<20&&n>-14&&n<7.5})||Pi(i-(cn*2+Ls))<15&&Pi(e)<11,d0={posy:["posy","#ff7fb8","#ffd23f","#fff4ea","#a987ee","#ff8f5a","#6fb2f5"],spike:["posy","#8a6fe8","#e85fa6","#5a9df0","#f7f0ff"]};function Wx(i,e,t){er(3);let n=new Et;i.add(n);let s={baked:!0,snowy:!0},r={...s,stiff:!0},o={lump:.5,freq:.24,...s},l={ground:lt({ground:!0,lump:.5,...r}),floor:lt({ground:!0,tracks:!0,lump:.5,...r}),stuff:lt(o),stiff:lt({...o,stiff:!0}),back:lt({backdrop:!0,round:!0,lump:.6,freq:.03,haze:.14,...r}),shade:Wn(t,.6,!0),melt:[0,1,2,3].map(()=>lt({...o,melt:!0}))};l.floor.uniforms.uTint=l.ground.uniforms.uTint;let a=lt({ground:!0,lump:.4,...r}),c=[],m=[],g=Rn("#3f97cc"),u=Rn("#7cc3e6"),x={},y=[],M=(F,L)=>e[F+L]||e[F+"Far"]||e[F];for(let F of["posy","spike","sheep","graze","doze","cow","cowGraze","fence","bale","pine","homestead","turbine","gum1","gum2","gum3","rock1","snowman"])for(let L of["","Far","Dot",...d0[F]?["Low"]:[]]){let Y=d0[F],de=M(F,L);x[F+L]=Y?Y.slice(1).map(Z=>Ds(de,Y[0],Z)):[de]}let d=["turbine","homestead","rock1","bale","fence"],f=[...Array.from({length:cn/wt},(F,L)=>({k:L,base:L*wt,split:!1})),...Array.from({length:14},(F,L)=>({k:L%8,base:180+L*wt,split:!0}))];for(let{k:F,base:L,split:Y}of f){ct.on=Y;let de=L+(Y?7e3:0),Z=Ii(5100+de*13),V=Ii(2300+de*7),le=[],he=[],Re=[],K=[],Se=[],ge=Y?[-1,1]:[0],ae=(re,Pe)=>{let ce=Y?Vn(re):0;return Bf(Pi(Pe+ce),Pi(Pe-ce))},Ne=(re,Pe)=>kf(re,Pe)||!Y&&kf(re+cn*2,Pe),Ve=(re,Pe,ce,Oe,P,R=0,$=0,pe={})=>{let _e=Yn(Pe)+ce,Be=-(Pe-L);return le.push({n:re,v:$,x:_e,z:Be,s:Oe,r:P,tint:.95+Z()*.08,room:R,away:ae(Pe,ce)>21,...pe}),oa[re]&&he.push({name:re,x:_e,z:Be,s:Oe}),le[le.length-1]},Je=(re,Pe,ce)=>{for(let Oe=0;Oe<12;Oe++){let P=L+Z()*wt,R=ge[zs(Z()*ge.length)],$=Y?Vn(P):0,pe=re+(Pe-re)*Math.pow(Z(),1.25),_e=R?Z()<.42?-R:R:Z()<.5?-1:1,Be=R*$+_e*pe;if(ae(P,Be)<re-.1||Ne(P,Be))continue;let Ze=Yn(P)+Be,be=-(P-L);if(!le.some(Me=>p0(Me.x-Ze,Me.z-be)<ce+Me.room))return{run:P,u:Be,e:ae(P,Be)}}return null};for(let re of ge)for(let Pe of[-1,1])for(let ce=0;ce<10;ce++){let Oe=L+(ce+.5)*6,P=$=>Yn($)+re*(Y?Vn($):0)+Pe*12.3,R=P(Oe)-Yn(Oe);ae(Oe,R)<12||Ne(Oe,R)||le.push({n:"fence",v:0,x:P(Oe),z:-(Oe-L),s:1,r:Math.atan2(1,(P(Oe+3)-P(Oe-3))/6),tint:.94+Z()*.1,room:1.4,away:!1,drape:!0})}let p=Y?[...L>=300&&L<840?[[-1,27+6*Z(),1.15]]:[],[F%2?1:-1,56+6*Z(),1.5]]:[[F%2?1:-1,55+7*Z(),1.5],...F%3===1?[[F%2?-1:1,60,1.35]]:[]];for(let[re,Pe,ce]of p){let Oe=L+12+Z()*36,P=re*((Y?Vn(Oe):0)+Pe);if(Ne(Oe,P))continue;let R=-re*.25+(Z()-.5)*.5,$=Ve("turbine",Oe,P,ce,R,5*ce);$.away=Pe>40,y.push({c:c.length,x:$.x,y:ks(Oe,P)+15*ce,z:$.z,s:ce,yaw:R,turn:Z()*to,pace:.8+Z()*.4})}if(L===600&&Y){Ve("homestead",622,2,1.5,.4,13);for(let[re,Pe]of[[606,-6],[602,4],[640,9],[643,-2]])Ve("pine",re,Pe,1+.2*Z(),Z()*6,2.4)}!Y&&F===5&&Ve("homestead",L+30,-33,1.4,.5,13);for(let re=0;re<5;re++){let Pe=Je(16,52,3.4);Pe&&Ve("gum"+(1+zs(Z()*3)),Pe.run,Pe.u,.95+Z()*.45,(Z()-.5)*1.2,2.4)}if(V()<.7){let re=Je(24,46,5);if(re)for(let Pe=-2;Pe<=2;Pe++){let ce=re.run+Pe*4.4,Oe=re.u+Pe*1.1;ce>L&&ce<L+wt&&ae(ce,Oe)>17&&!Ne(ce,Oe)&&Ve("pine",ce,Oe,.85+Z()*.3,Z()*6,1.8)}}for(let re=0;re<4;re++){let Pe=Je(15.5,40,3.2);if(!Pe)continue;let ce=3+zs(Z()*4);for(let Oe=0;Oe<ce;Oe++){let P=Oe*2.4+re,R=1.5+.9*Oe**.7,$=Pe.run+R*_l(P),pe=Pe.u+R*Ar(P);$<L+.5||$>L+wt-.5||ae($,pe)<14||Ne($,pe)||Ve(["graze","sheep","graze","doze"][zs(Z()*4)],$,pe,.95+Z()*.25,Z()*to,.6)}}if(Y?F%2===0||F===5:F%3!==2){let re=Je(18,34,5);if(re)for(let Pe=0,ce=2+zs(V()*3);Pe<ce;Pe++){let Oe=Pe*2.1+V(),P=Pe?3.4+V():0,R=re.run+P*_l(Oe),$=re.u+P*Ar(Oe);R<L+2||R>L+wt-2||ae(R,$)<15.5||Ne(R,$)||Ve(Pe%2?"cowGraze":"cow",R,$,1+V()*.15,V()*to,1.8,0,{away:!0})}}if(V()<.6){let re=Je(15.5,30,3);if(re)for(let Pe=0;Pe<3;Pe++)Ve("bale",re.run+Pe*2.3,re.u+.5*Ar(Pe*2),1,.3+Pe*.2,1.1)}let We=(re,Pe,ce,Oe,P,R,$,pe)=>{for(let _e=0;_e<P;_e++){let Be=ce+(Z()+Z()-1)*$,Ze=Oe+(Z()+Z()-1)*R,be=ae(Be,Ze);Be<L+.3||Be>L+wt-.3||be<9.7||Pi(be-12.3)<.75||Ne(Be,Ze)||Ve(re,Be,Ze,.62+Z()*.5,Z()*to,pe,Pe,{away:be>15})}};for(let re of ge)for(let Pe of[-1,1])for(let ce=0;ce<(Y?3:4);ce++){let Oe=L+(ce+.2+.6*Z())*wt/(Y?3:4),P=Z()<.62?"posy":"spike";We(P,zs(Z()*x[P].length),Oe,re*(Y?Vn(Oe):0)+Pe*10.6,5,1,5.5,0)}for(let re=0;re<(Y?9:7);re++){let Pe=Je(16,46,1.4),ce=Z()<.7?"posy":"spike";Pe&&We(ce,zs(Z()*x[ce].length),Pe.run,Pe.u,8,3.6,3.6,0)}for(let re=0;re<2;re++){let Pe=Je(14.5,34,2);Pe&&Ve("rock1",Pe.run,Pe.u,1+Z(),Z()*6,1)}for(let re of ge)for(let Pe=0;Pe<12;Pe++){let ce=L+Z()*wt,Oe=re*(Y?Vn(ce):0)+(Z()<.5?-1:1)*(Pn+.5+Z()*Z()*4),P=.13+Z()*.2;ae(ce,Oe)<Pn+.4||le.push({n:"crumb",c:[[222,204,176],[178,158,134],[240,228,206]][zs(Z()*3)],x:Yn(ce)+Oe,y:P*.25,z:-(ce-L),s:P,r:Z()*6,room:0})}if(Y?F%3===1:F%4===1){let re=Je(10.2,11,1.2)||Je(14,17,1.2);if(re){let Pe=Yn(re.run)+re.u,ce=Y?Math.sign(re.u)||1:0,Oe=re.u-ce*(Y?Vn(re.run):0);Se.push({m:e.snowman,x:Pe,y:ks(re.run,re.u),z:-(re.run-L),s:1.05,r:-Math.sign(Oe)*.5}),le.push({x:Pe,z:-(re.run-L),room:2})}}for(let re=0;re<16;re++){let Pe=L+V()*wt,ce=1.8+V()*V()*5,Oe=ge[zs(V()*ge.length)],P=Oe*(Y?Vn(Pe):0)+(V()<.5?-1:1)*(11+ce+V()*38);ae(Pe,P)<10+ce||Pe-L<ce||L+wt-Pe<ce||K.push(f0({m:Tr(de+re+40,m0[zs(V()*5)],.14/ce),x:Yn(Pe)+P,z:-(Pe-L),s:ce,r:V()*6},L))}for(let re of ge)for(let Pe=0;Pe<4;Pe++){let ce=L+(Pe+.2+V()*.6)*wt/4,Oe=.7+V()*.8,P=(V()-.5)*6.8,R=re*(Y?Vn(ce):0)+P;Ne(ce,R)||Y&&Vn(ce)<9||Re.push(f0({m:Tr(de+Pe+900+re*9,g,.06/Oe,u),x:Yn(ce)+R,z:-(ce-L),s:Oe,r:V()*6},L))}let Vt=new Et,Ge=bw(L,Y).map(re=>{let Pe=new mt(re,l.floor);return Pe.renderOrder=-7,Pe}),Ce=K.length?kt(ni(K)):null,ot=({x:re,z:Pe,y:ce=0})=>ce+ks(L-Pe,re-Yn(L-Pe))-.03,je=({n:re,c:Pe,v:ce,away:Oe,room:P,drape:R,...$},pe)=>{let _e=Pe?{...M(re,pe&&"Far"),col:M(re,pe&&"Far").col.map((Be,Ze)=>(Ze&3)===3?Be:Pe[Ze&3])}:x[re+(pe||(Oe?d0[re]?"Low":"Far":""))][ce];return R?f0({...$,m:_e},L):{...$,m:_e,y:ot($)}},bt=["","Far","Dot"].map((re,Pe)=>{let ce=new Et,Oe=le.filter(P=>d.includes(P.n)).map(P=>je(P,re));if(ce.add(Pe?new mt(Ge[1].geometry,l.floor):Ge[0]),ce.children[0].renderOrder=-7,Ce){let P=new mt(Ce,l.floor);P.renderOrder=-6.8,ce.add(P)}return Oe.length&&ce.add(new mt(kt(ni(Oe)),l.stiff)),Vt.add(ce),ce}),$e=re=>re.x<Yn(L-re.z),D=(Y?[0,1,2,3]:[0,1]).map(re=>{let Pe=le.filter(ce=>ce.n&&!d.includes(ce.n)&&-ce.z>=wt/2==!!(re&1)&&(!Y||$e(ce)===re<2));return["","Far","Dot"].map(ce=>{let Oe=new mt(kt(ni(Pe.map(P=>je(P,ce)))),l.stuff);return Vt.add(Oe),Oe})}),qt=new mt(Mw(he,L),l.shade);qt.renderOrder=-4,Vt.add(qt);let rt=new mt(kt(ni(Re)),a);rt.renderOrder=-5,rt.visible=!1,Vt.add(rt);let tn=Se.length?new mt(kt(ni(Se)),l.stiff):null;tn&&(tn.visible=!1,Vt.add(tn)),n.add(Vt),c.push({g:Vt,detail:bt,halves:D,pool:rt,snow:tn,run:Y?L:void 0,base:L})}er(0),ct.on=!1;let b=[["rotor",6],["rotorFar",26]].map(([F,L])=>{let Y=new Bi(kt(e[F]),lt({lump:.5,freq:.24,baked:!0,stiff:!0}),L);return Y.frustumCulled=!1,n.add(Y),Y}),S=new Mn,v=new Mn,T=new Mn,_=new fe,h=Ii(27),E=new Et;for(let F=0;F<11;F++){let L=F/11*to+h()*.2-.2,Y=1.55+h()*.5,de=new mt(kt(e[F%2?"down1":"down2"]),l.back);de.position.set(Ar(L)*268,-6,-_l(L)*268),de.rotation.y=-L,de.scale.setScalar(Y),de.renderOrder=-9,E.add(de)}let A=[];for(let F=0;F<12;F++){let L=F/12*to+h()*.3,Y=(F%3?40:62)+h()*22;A.push({m:e[F%2?"cloud1":"cloud2"],x:Ar(L)*285,y:Y,z:-_l(L)*285,s:1.4+h()*1.1,r:-L})}let I=new mt(kt(ni(A)),lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.05,glow:.16,stiff:!0}));I.frustumCulled=!1,I.renderOrder=-8.9;let k=ua(Hf,l.ground);n.add(E,I,k);let W=Wc({root:n,under:{at(F,L){let Y=0,de=0,Z=F;if(ct.on){Z=F+ct.shift,de=Vn(Z);let le=ct.m*de+L;Y=le<0?-1:1,L=le-Y*de,de<Xc&&L*Y<-de&&(L=-Y*de)}let V=Pi(L);return V>Xc+.5?0:g0(V>3.4?L-vl(Z,L<0?1:2):L)[0]}},mats:l,chunks:c,pools:m,back:E,clouds:I,plain:k,at:(F,L,Y,de)=>{if(!ct.on)return F.run===void 0?de:999;let Z=L+ct.shift,V=le=>Y?Z-le-wt:le-Z;if(F.run!==void 0)return V(F.run);for(let le of[-1,0,2,3]){let he=F.base+le*cn;if(he>=180&&he<1020)continue;let Re=V(he);if(Re>-150&&Re<345)return Re}return 999},aside:(F,L)=>F.run===void 0||L<2==ct.m<0?0:1.4*Vn(F.run+(L&1?45:15)),lod:[30,96,318,-70,-330]}),N=0,B=.7,z=!1,G=!1;return{...W,windy(F){B=.7+2.1*F},snowy(F){z=F;for(let L of c)L.snow&&(L.snow.visible=G||F)},update(F,L,Y,de,Z){W.update(F,L,Y,de,Z);let V=[0,0],le=Bf(.1,zf(0,Y-N));N=Y;for(let he of c)if(he.g.visible){let Re=Pi(he.g.position.z-wt/2+F);for(let K of he.detail)K.children[0].renderOrder=-7-Re*4e-4,K.children[1]&&K.children[1].renderOrder<-6&&(K.children[1].renderOrder=-6.8-Re*4e-4)}for(let he of y){he.turn-=le*B*he.pace;let Re=c[he.c];if(!Re.g.visible)continue;let K=he.z+Re.g.position.z,Se=p0(he.x-L.x,K-L.z)>62?1:0,ge=b[Se];V[Se]>=(Se?26:6)||(S.makeTranslation(he.x,he.y,K).multiply(v.makeRotationY(he.yaw)).multiply(T.makeRotationZ(he.turn)).scale(_.setScalar(he.s)),S.multiply(T.makeTranslation(0,0,2.6)),ge.setMatrixAt(V[Se]++,S))}b.forEach((he,Re)=>{he.count=G?1:V[Re],he.instanceMatrix.needsUpdate=!0})},showAll(F){G=F,W.showAll(F);for(let L of b)L.count=1,L.visible=!0;for(let L of c)L.snow&&(L.snow.visible=F||z)}}}var Tl=["#f3b48e","#fbd3b6","#dc9c70","#bb7a4b","#8d5836","#633f29"],ya=["#5d3520","#2b2226","#ecbd55","#cf6a2f","#9a6533","#e9e2d8","#f27fb2","#5a8fe0","#8d5fd0"],_a=[null,"#ea3a2c","#f58a1f","#f7c325","#5fb04a","#1fa39b","#3f86dd","#8a5fd0","#f27fb2","#3a3446","#f4eee4"],ys={none:{},bush:{m:"hatBush",over:"top",dye:{hat:1,band:.45}},felt:{m:"hatFelt",over:"top",dye:{felt:1,plait:.45}},cap:{m:"hatCap",over:"top"},pink:{m:"hatPink",over:"top",dye:{pink:1}},dino:{m:"hatDino",over:"all",dye:{dino:1,dinoDark:.7}},astro:{m:"hatAstro",over:"all",dye:{suitWhite:1}},pirate:{m:"hatPirate",over:"top",dye:{pirate:1}},hero:{m:"hatHero",dye:{heroTrim:1}},cow:{m:"hatCow",over:"top",dye:{cowHat:1}},roo:{m:"hatRoo",over:"all",dye:{roo:1,rooLight:1.5}},fire:{m:"hatFire",over:"top",dye:{helmet:1}},cat:{m:"hatCat",over:"all",dye:{cat:1}},shark:{m:"hatShark",over:"all",dye:{sharkSkin:1}},knight:{m:"hatKnight",over:"all",dye:{stripe:1}},wizard:{m:"hatWizard",over:"top",dye:{robe:1}}},Al=Object.values(ys).filter(i=>i.m).map(i=>i.m),Gx=i=>Object.values(ys).find(e=>e.m===i)||{},Ml={short:"hairShort",long:"hairLong",curly:"hairCurly",pigs:"hairPigs",spiky:"hairSpiky",bun:"hairBun",pony:"hairPony",bob:"hairBob",mohawk:"hairMohawk",bald:null},va={tee:{m:"body",arm:["shirt"],dye:{shirt:1}},stripes:{m:"bodyStripes",arm:["shirt"],dye:{shirt:1}},overalls:{m:"bodyOveralls",arm:["shirt"],dye:{shirt:1}},dino:{m:"bodyDino",back:"dino",arm:["dino","dino"],dye:{dino:1,dinoBelly:1.5}},astro:{m:"bodyAstro",back:"pack",arm:["suitWhite","button"],dye:{suitWhite:1}},pirate:{m:"bodyPirate",arm:["stripe"],dye:{stripe:1}},hero:{m:"bodyHero",back:"cape",arm:["hero","heroTrim"],dye:{hero:1}},cow:{m:"bodyCow",arm:["denim"],dye:{denim:1}},roo:{m:"bodyRoo",back:"roo",arm:["roo","roo"],dye:{roo:1,rooLight:1.5}},fire:{m:"bodyFire",arm:["fire","leather"],dye:{fire:1}},cat:{m:"bodyCat",back:"cat",arm:["cat","cat"],dye:{cat:1}},shark:{m:"bodyShark",back:"shark",arm:["sharkSkin","sharkSkin"],dye:{sharkSkin:1}},knight:{m:"bodyKnight",arm:["steel","steelDark"],dye:{button:1}},wizard:{m:"bodyWizard",arm:["robe"],dye:{robe:1}}},wl={pants:{m:"legs"},shorts:{m:"legsShorts",bare:!0},skirt:{m:"legsSkirt",bare:!0,dye:{skirt:1}},dino:{m:"legsPaws",dye:{dino:1}},astro:{m:"legsBoots",paint:{navy:"suitWhite",boot:"panel",cuff:"button"},dye:{navy:1}},pirate:{m:"legsBoots",paint:{navy:"pirate",boot:"boot",cuff:"leather"}},hero:{m:"legsBoots",paint:{navy:"hero",boot:"heroTrim",cuff:"heroTrim"},dye:{navy:1}},cow:{m:"legsBoots",paint:{navy:"denim"},dye:{}},roo:{m:"legsPaws",paint:{dino:"roo"},dye:{dino:1}},fire:{m:"legsBoots",paint:{navy:"fire",boot:"pirate",cuff:"fireBand"},dye:{navy:1}},cat:{m:"legsPaws",paint:{dino:"cat"},dye:{dino:1}},shark:{m:"legsPaws",paint:{dino:"sharkSkin"},dye:{dino:1}},knight:{m:"legsBoots",paint:{navy:"steel",boot:"steelDark",cuff:"steel"}},wizard:{m:"legsRobe",dye:{robe:1}}},Rl=[{id:"plain",wear:{hat:"bush",top:"tee",legs:"pants"}},{id:"dino"},{id:"astro"},{id:"pirate"},{id:"hero"},{id:"cow"},{id:"fire"},{id:"roo"},{id:"cat"},{id:"shark",price:30},{id:"knight",price:40},{id:"wizard",price:50}].map(i=>({...i,wear:i.wear||{hat:i.id,top:i.id,legs:i.id}})),v0=[{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:0},{hat:"bush",hair:"short",top:"tee",legs:"pants",skin:0,tint:0,dye:3}],Cr=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)),y0=i=>i[0]<<16|i[1]<<8|i[2],ww=(i,e)=>Cr(i).map(t=>Math.round(e>1?t+(255-t)*(e-1):t*e));function _0(i){for(let u in i)if(u.startsWith("hat")){let x=i[u];if(!x.lit){x.lit=!0;for(let y=3;y<x.col.length;y+=4)x.col[y]=Math.max(x.col[y],118),x.nrm[y]=Math.sign(x.nrm[y]||1)*Math.max(Math.abs(x.nrm[y]),34)}}let e={},t=new Map,n=u=>e[u]||(e[u]=kt(i[u])),s={},r=56,o=.76,l=u=>Math.floor((u/o+1)*r/2),a=u=>{if(s[u])return s[u];let{pos:x,idx:y}=i[u],M=s[u]=new Float32Array(r*r).fill(9);for(let d=0;d<y.length;d+=3){let[f,b,S]=[y[d]*3,y[d+1]*3,y[d+2]*3],v=(_,h)=>Math.hypot(x[_]-x[h],x[_+2]-x[h+2]),T=Math.min(24,Math.ceil(Math.max(v(f,b),v(b,S),v(S,f))/(o/r)));for(let _=0;_<=T;_++)for(let h=0;h<=T-_;h++){let E=_/T,A=h/T,I=1-E-A,k=l(x[f]*I+x[b]*E+x[S]*A),X=l(x[f+2]*I+x[b+2]*E+x[S+2]*A);k>=0&&X>=0&&k<r&&X<r&&(M[X*r+k]=Math.min(M[X*r+k],x[f+1]*I+x[b+1]*E+x[S+1]*A))}}return M},c={hatCap:[.455,.47,.34],hatPirate:[.44,.44,.28]},m=(u,x)=>{let y=`${u}<${x}`;if(e[y])return e[y];let M=i[u.slice(0,-3)],d=M.pos.slice(),[f,b,S]=c[x],v=u==="hairBunHat"?1:u==="hairMohawkHat"?.56:b;for(let T=0;T<d.length;T+=3){let _=d[T+1],h=Math.hypot(d[T],d[T+2]);if(!(_<=f))if(h<v){let E=Math.min(1,S/h);d[T]*=E,d[T+2]*=E,d[T+1]=Math.min(_,f+.05)}else d[T+1]=f+.09*Math.tanh((_-f)/.09)}return e[y]=kt({...M,pos:d})},g=(u,x)=>{if(c[x])return m(u,x);let y=`${u}<${x}`;if(e[y])return e[y];let M=a(x),d=i[u].pos.slice();for(let f=0;f<d.length;f+=3){let b=l(d[f]*1.015),S=l(d[f+2]*1.015);if(b<0||S<0||b>=r||S>=r)continue;let v=9;for(let T=-1;T<2;T++)for(let _=-1;_<2;_++)b+T>=0&&S+_>=0&&b+T<r&&S+_<r&&(v=Math.min(v,M[(S+_)*r+b+T]));d[f+1]=Math.min(d[f+1],v-.012)}return e[y]=kt({...i[u],pos:d})};return{get(u,x,y){let M=x?Object.keys(x):[];if(!M.length)return n(u);let d=u+JSON.stringify(x)+(y||""),f=t.get(d);if(f)return f;let b=y?g(u,y):n(u),S=new Map(M.map(T=>[y0(Cr(wr[T])),x[T]])),v=new Uint8Array(i[c[y]?u.slice(0,-3):u].col);for(let T=0;T<v.length;T+=4){let _=S.get(v[T]<<16|v[T+1]<<8|v[T+2]);_&&(v[T]=_[0],v[T+1]=_[1],v[T+2]=_[2])}return f=new pi,f.setAttribute("position",b.attributes.position),f.setAttribute("nrm",b.attributes.nrm),f.setAttribute("col",new Xn(v,4,!0)),f.setIndex(b.index),f.boundingSphere=b.boundingSphere,t.set(d,f),f}}}var Vf=(i,e)=>{let t={};for(let n in i.paint||{})t[n]=Cr(wr[i.paint[n]]);if(e)for(let n in i.dye||{})t[n]=ww(e,i.dye[n]);return t},Wf=(i,e)=>{let t=ys[e.hat];return t&&t.m?i.get(t.m,Vf(t,_a[e.dye])):null};function $c(i,e,{seated:t=!1}={}){let n=new Et,s=new Et,r=new Et,o=new Et,l=d=>{let f=new mt(i.get("face"),e);return f.frustumCulled=!1,d.add(f),f},a=l(n);n.add(s);let c=l(s);s.add(r,o),r.position.y=.98;let m=l(r),g=l(r),u=l(r),x=l(o),y=[-1,1].map(d=>{let f=l(s);return f.position.set(d*.27,.9,0),f});a.visible=!t,g.scale.set(1.015,1,1.015);let M={root:n,chest:s,head:r,legs:a,arms:y,back:o,hat:u,look:null,kind:null,wear(d,f){M.look=d;let b=va[d.top]||va.tee,S=wl[d.legs]||wl.pants,v=_a[d.dye],T=Vf(b,v),_=Cr(Tl[d.skin]);c.geometry=i.get(b.m,T),a.geometry=i.get(S.m,S.bare?{...Vf(S,v),skin:_}:Vf(S,v));let[h,E]=b.arm,A=I=>T[I]||Cr(wr[I]);y.forEach(I=>{I.geometry=i.get("arm",{shirt:A(h),skin:E?A(E):_})}),m.geometry=i.get("face",{skin:_,cheek:_.map((I,k)=>Math.round(I*[.98,.76,.83][k]))}),M.kind=b.back||null,x.visible=!!b.back&&!t,x.visible&&(x.geometry=i.get("back"+b.back[0].toUpperCase()+b.back.slice(1),b.back==="cape"?{}:T),o.position.set(...dx[b.back])),M.setHat(f?null:Wf(i,d),(ys[d.hat]||{}).over,(ys[d.hat]||{}).m)},air(d,f){if(!u.visible)return;let b=d>.02;if(u.position.y=.66*d+(b?.025*Math.sin(f*3)*d:0),u.rotation.set(.1*d,0,.1*d*Math.sin(f*2.1)),b===M.up)return;M.up=b;let S=Ml[M.look.hair],v=b?null:(ys[M.look.hat]||{}).over;g.visible=!!S&&v!=="all",g.visible&&(g.geometry=i.get(v==="top"?S+"Hat":S,{hair:Cr(ya[M.look.tint])},v==="top"&&ys[M.look.hat].m))},setHat(d,f,b){M.up=!1,u.visible=!!d,d&&(u.geometry=d);let S=Ml[M.look.hair],v=d?f:null;if(g.visible=!!S&&v!=="all",g.visible&&(g.geometry=i.get(v==="top"?S+"Hat":S,{hair:Cr(ya[M.look.tint])},v==="top"&&b)),t&&d&&M.open)u.scale.y=1,u.position.y=0;else if(t&&d){let T=d.boundingBox||(d.computeBoundingBox(),d.boundingBox),_=T.max.y>.76?.31/(T.max.y-.45):1;u.scale.y=_,u.position.y=.45*(1-_)}},sway(d,f){x.visible&&(M.kind==="cape"?o.rotation.set(-.02-f*.022-.05*Math.sin(d*9),0,.03*Math.sin(d*5)):M.kind!=="pack"?o.rotation.set(.05*Math.sin(d*7),.28*Math.sin(d*5),0):o.rotation.set(0,0,0))}};return M}var vs=["surf","dog","flag","cat","pinwheel","balloons","duck","flowers","horns","rockets","teddy","sunnies"].map(i=>({id:i})),ba=100,Jc=20,tr=[{id:"teal",c:"#189a93"},{id:"red",c:"#e23a2c"},{id:"yellow",c:"#f6b91d"},{id:"green",c:"#5aa83f"},{id:"blue",c:"#3a7fd8"},{id:"purple",c:"#8a5fd0"},{id:"pink",c:"#f07db0"},{id:"white",c:"#efe8dc"},{id:"flames",c:"#33293f",kind:2},{id:"spots",c:"#7cb944",kind:3},{id:"rainbow",c:"#ffffff",kind:1,price:30},{id:"gold",c:"#f7b91a",kind:4,price:60}];function El(i,e,t,n,s=i.get(t)){let r=y0(Cr(wr[n])),o=e[t].col,l=[],a=[],c=s.index.array;for(let m=0;m<c.length;m+=3){let g=c[m]*4;(y0([o[g],o[g+1],o[g+2]])===r?l:a).push(c[m],c[m+1],c[m+2])}return[l,a].map(m=>{let g=new pi;for(let u of["position","nrm","col"])g.setAttribute(u,s.attributes[u]);return g.setIndex(m),g})}function qx(i,e){let[t,n]=El(i,e,"uteFront","teal"),[s,r]=El(i,e,"uteBack","tray");return{panels:t,front:n,tray:s,back:r}}function Xx(){let i=["teal","tray"].map(t=>{let n=lt({lump:.45,freq:.36,paint:!0});return n.userData.own=Cr(wr[t]).map(s=>s/255),n}),e=t=>{let n=tr.find(r=>r.id===t)||tr[0],s=Cr(n.c).map(r=>r/255);i.forEach((r,o)=>{let l=o===1&&!n.kind,a=l?r.userData.own:s;r.uniforms.uTint.value.set(...a.map((c,m)=>(c/r.userData.own[m])**2)),r.uniforms.uKind.value=l?0:n.kind||0})};return e("teal"),{mats:i,set:e}}var Yx="outback-treasure-hunt",$x=()=>4+Math.floor(Math.random()*3),b0=()=>11+Math.floor(Math.random()*2),S0=()=>21+Math.floor(Math.random()*14),ht={coins:0,owned:[],looks:v0.map(i=>({...i})),ute:"teal",dry:4,mist:b0(),snow:3,ride:S0(),won:[],toys:[],bare:1,found:0,place:0,robot:0},Ir=(i,e)=>Number.isInteger(i)&&i>=0&&i<e?i:0,Ew=(i,e)=>{i=i&&typeof i=="object"?i:{};let t=(n,s)=>Object.prototype.hasOwnProperty.call(s,i[n])?i[n]:e[n];return{hat:t("hat",ys),hair:t("hair",Ml),top:t("top",va),legs:t("legs",wl),skin:Ir(i.skin,Tl.length),tint:Ir(i.tint,ya.length),dye:i.dye===void 0?e.dye:Ir(i.dye,_a.length)}};try{let i=JSON.parse(localStorage.getItem(Yx));if(i&&typeof i=="object"){ht.coins=Number.isInteger(i.coins)&&i.coins>=0?Math.min(i.coins,ba):0;let e=[...Rl,...tr].filter(n=>n.price).map(n=>n.id);ht.owned=Array.isArray(i.owned)?e.filter(n=>i.owned.includes(n)):[],ht.found=Ir(i.found,4),ht.place=Ir(i.place,ht.found+1),ht.robot=Ir(i.robot,3),i.dry!==void 0&&(ht.dry=Ir(i.dry,6)),Number.isInteger(i.mist)&&(ht.mist=Ir(i.mist,13)),Number.isInteger(i.snow)&&(ht.snow=Ir(i.snow,7)),Number.isInteger(i.ride)&&(ht.ride=Ir(i.ride,36));let t=n=>Array.isArray(n)?vs.map(s=>s.id).filter(s=>n.includes(s)):[];ht.won=t(i.won),ht.toys=i.bare===1?t(i.toys).filter(n=>ht.won.includes(n)):[],ht.looks=v0.map((n,s)=>Ew(Array.isArray(i.looks)?i.looks[s]:null,n)),tr.some(n=>n.id===i.ute&&(!n.price||ht.owned.includes(n.id)))&&(ht.ute=i.ute)}}catch{}var Gf=0,Sa=()=>{clearTimeout(Gf),Gf=0;try{localStorage.setItem(Yx,JSON.stringify(ht))}catch{}},Pr=()=>{Gf||(Gf=setTimeout(Sa,1500))};addEventListener("pagehide",Sa);document.addEventListener("visibilitychange",()=>{document.hidden&&Sa()});var Gt,Hs,Cl;function Ao(){if(Gt){Gt.state==="suspended"&&Gt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Gt=new i,Hs=Gt.createGain(),Hs.gain.value=.5,Hs.connect(Gt.destination);let e=Gt.createOscillator(),t=Gt.createOscillator(),n=Gt.createBiquadFilter(),s=Gt.createGain(),r=Gt.createOscillator(),o=Gt.createGain();e.type="sawtooth",e.frequency.value=52,t.type="triangle",t.frequency.value=104,n.type="lowpass",n.frequency.value=260,s.gain.value=0,r.frequency.value=13,o.gain.value=.02,r.connect(o),o.connect(s.gain),e.connect(n),t.connect(n),n.connect(s),s.connect(Hs),e.start(),t.start(),r.start(),Cl={o1:e,o2:t,g:s,putt:r,pg:o}}function M0(i,e){if(!Gt)return;let t=Gt.currentTime;Cl.g.gain.setTargetAtTime(i?.075:0,t,.2),Cl.pg.gain.setTargetAtTime(i?.025:0,t,.2),Cl.o1.frequency.setTargetAtTime(50+e*16,t,.12),Cl.o2.frequency.setTargetAtTime(100+e*32,t,.12),Cl.putt.frequency.setTargetAtTime(12+e*5,t,.12)}function Ht(i,e,t,n,s="sine",r=1){if(!Gt)return;let o=Gt.currentTime+e,l=Gt.createOscillator(),a=Gt.createGain();l.type=s,l.frequency.setValueAtTime(i,o),r!==1&&l.frequency.exponentialRampToValueAtTime(i*r,o+t),a.gain.setValueAtTime(1e-4,o),a.gain.exponentialRampToValueAtTime(n,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(a),a.connect(Hs),l.start(o),l.stop(o+t+.02)}var Tw=[523,587,659,784,880,1047,1175,1319,1568,1760],Zc=i=>{let e=Tw[i%10];Ht(e,0,.12,.3,"triangle"),Ht(e*1.5,.07,.35,.28,"triangle"),Ht(e*3,.07,.25,.06)},Ro=()=>Ht(260,0,.12,.16,"sine",2.2),Hi=()=>Ht(150,0,.12,.2,"sine",.6),Lr=()=>{Ht(420,0,.09,.3,"triangle",1.5),Ht(840,.06,.16,.2,"triangle")},no=()=>[523,659,784,1047,784,1047,1319].forEach((i,e)=>{Ht(i,.18+e*.1,e===6?.6:.16,.24,"triangle"),Ht(i/2,.18+e*.1,.16,.12,"square")}),Jx=i=>{Gt&&(i?Gt.suspend():Gt.resume())},qf,Ma,Xf=()=>{if(!qf){qf=Gt.createBuffer(1,Gt.sampleRate,Gt.sampleRate);let e=qf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=Gt.createBufferSource();return i.buffer=qf,i.loop=!0,i};function Kc(i){if(!Gt||!Ma&&i<.01)return;if(!Ma){let n=Xf(),s=Gt.createBiquadFilter(),r=Gt.createBiquadFilter(),o=Gt.createGain();r.type="highpass",r.frequency.value=260,s.type="lowpass",s.frequency.value=1500,s.Q.value=.2,o.gain.value=0,n.connect(r),r.connect(s),s.connect(o),o.connect(Hs),n.start(),Ma={g:o,v:0}}if(Math.abs(i-Ma.v)<.02&&(i>0||Ma.v===0))return;Ma.v=i;let e=Ma.g.gain,t=Gt.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(i*.055,t,.4),i>0&&e.setTargetAtTime(i*.016,t+4,2.5)}function Zx(i=1){if(!Gt)return;let e=Gt.currentTime,t=Xf(),n=Gt.createBiquadFilter(),s=Gt.createGain();t.playbackRate.value=.5,n.type="lowpass",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(90,e+3),s.gain.setValueAtTime(1e-4,e),[[.18,.75],[.42,.4],[.75,.62],[1.15,.3],[1.5,.42],[2.2,.14],[3.3,1e-4]].forEach(([r,o])=>s.gain.exponentialRampToValueAtTime(Math.max(1e-4,o*i),e+r)),t.connect(n),n.connect(s),s.connect(Hs),t.start(e,Math.random()*.5),t.stop(e+3.4)}function Zn(i,e,t,n,s,r=1){if(!Gt)return;let o=Gt.currentTime+i,l=Xf(),a=Gt.createBiquadFilter(),c=Gt.createGain();a.type="bandpass",a.Q.value=r,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(s,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(t,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(a),a.connect(c),c.connect(Hs),l.start(o,Math.random()*.5),l.stop(o+e+.02)}var jc=()=>{Zn(0,.7,.5,1800,500,.7),Zn(.08,.5,.25,3500,1200,.8)},w0=()=>{Ht(150,0,.55,.3,"sawtooth",.7),Ht(226,.02,.5,.14,"triangle",.7)},E0=()=>{Zn(0,.12,.7,900,300,2),Ht(120,0,.14,.4,"triangle",.5),Zn(.14,.08,.4,700,300,2)},T0=()=>{for(let i=0;i<4;i++)Zn(.45+i*.32,.12,.35,650,350,2)},A0=()=>{for(let i=0;i<6;i++)Zn(i*.07,.07,.35,i%2?2600:1700,i%2?1800:2600,5)},Il=()=>{Zn(0,.25,.4,400,1500,3),Ht(180,.02,.2,.35,"sine",2.6),Ht(520,.2,.12,.25,"triangle",1.5)},io=()=>{Ht(440,0,.16,.22,"triangle",.8),Ht(330,.15,.3,.22,"triangle",.7)},Kx=i=>{for(let e=0;e<i;e++)Ht(1500+e*379%900,.06+e*.07,.14,.12,"triangle")},Yf=i=>{for(let e=0;e<i;e++)Ht(1100-e*60,e*.11,.12,.2,"triangle");Ht(1320,i*.11+.05,.4,.25,"triangle"),Ht(1980,i*.11+.05,.35,.12)},Pl=()=>{Ht(190,0,.6,.12,"sawtooth",1.7),Zn(0,.5,.12,500,900,6)},Ll=()=>[1047,1319,1568,2093,2637,3136].forEach((i,e)=>Ht(i,.35+e*.07,.5,.13)),Dl=()=>{Ht(300,0,1.1,.25,"triangle",4),Ht(303,0,1.1,.15,"sine",4)},jx=i=>{Ht(i?74:86,0,.13,.42,"sine",.55),Zn(0,.06,.1,420,200,1)},Qx=()=>{for(let i=0;i<11;i++)Ht(170+i*9,i*.085,.07,.1+i*.018,"triangle",.7)},$f=()=>{Zn(0,.18,.5,700,2600,1.5),[784,988,1175,1568,1976,2349].forEach((i,e)=>Ht(i,.04+e*.055,.5,.15,"triangle"))},To;function Qc(i){if(!(!Gt||!To&&i<.02)){if(!To){let e=Gt.createOscillator(),t=Gt.createOscillator(),n=Gt.createGain(),s=Gt.createBiquadFilter(),r=Gt.createGain();e.type="sawtooth",e.frequency.value=128,t.frequency.value=7,n.gain.value=9,t.connect(n),n.connect(e.frequency),s.type="lowpass",s.frequency.value=620,r.gain.value=0,e.connect(s),s.connect(r),r.connect(Hs),e.start(),t.start(),To={o:e,g:r,v:0}}Math.abs(i-To.v)<.015&&(i>0||To.v===0)||(To.v=i,To.g.gain.setTargetAtTime(i*.075,Gt.currentTime,.08),To.o.frequency.setTargetAtTime(118+i*52,Gt.currentTime,.1))}}var e1=()=>{Ht(190,0,.5,.16,"sawtooth",1.9),Ht(196,.02,.5,.12,"triangle",1.9)},nr=()=>[620,740,660,800,700,900].forEach((i,e)=>Ht(i,.18+e*.075,.09,.14,"triangle",1.25)),Ea=()=>{Ht(120,0,.4,.26,"sawtooth",1.8),Ht(300,.3,.22,.2,"triangle",.6),Ht(180,.46,.25,.22,"triangle",1.7)},t1=()=>Ht(900,0,.75,.2,"triangle",.3),n1=i=>{Ht(i%2?74:66,0,.09,.2,"square",.7),Zn(0,.05,.1,500,260,1.5)},R0=()=>{Ht(440,0,.12,.2,"square"),Ht(554,0,.12,.14,"square"),Ht(440,.18,.28,.2,"square"),Ht(554,.18,.28,.14,"square")},Nl=()=>Ht(330,0,.22,.24,"triangle",2.1),eu=()=>{Zn(0,.07,.6,1600,500,1),Ht(700,0,.09,.3,"triangle",.4)},Jf=()=>{Ht(380,0,.35,.2,"sine",1.9),Zn(0,.2,.12,900,2200,1)},Zf=()=>{T0(),Ht(294,.5,.28,.22,"triangle",1.25),Ht(392,.85,.5,.24,"triangle",.85)},i1=()=>{Zn(0,.9,.35,1500,420,1.6),Ht(250,0,.6,.12,"sawtooth",.6)},cs=()=>{Ht(210,0,.32,.3,"triangle",2.4),Ht(330,.16,.22,.2,"sine",1.7)},C0=(i,e)=>{if(i){Zn(0,2.5,.2*e,130,240,2.5);for(let t=0;t<12;t++)Ht(50+t*1.2,.15+t*.17,.15,.15*e,"sawtooth",.85)}else Zn(0,1.7,.14*e,640,230,1.2),Ht(420,.1,1.2,.025*e,"sine",.6)},s1=i=>{Zn(0,.5+.1*i,.1+.07*i,380+90*i,800+260*i,2.2),Ht(130+26*i,0,.45+.1*i,.07+.035*i,"sawtooth",1.45)},r1=()=>{Zn(0,.1,.45,2600,3800,1.5),Zn(.1,1.5,.75,1500,210,.7),Ht(210,.1,.55,.3,"sawtooth",.4),Ht(105,.12,.7,.3,"triangle",.45)},I0=i=>Zn(0,.45,.34*i,300,1500,1.1),Kf=()=>{Zn(0,.07,.7,1500,900,.9),Ht(520,.05,.12,.2,"triangle",1.6)},o1=()=>{Ht(150,0,.7,.13,"sawtooth",1.9),Ht(230,.55,.3,.16,"triangle",1.5)},P0=()=>{Ht(880,0,.12,.2,"triangle",1.3),Ht(1320,.11,.4,.22,"triangle")};function Vs(i=1,e=1,t=0){if(!Gt)return;let n=Gt.currentTime+t,s=.5+.35/i*.5,r=Gt.createOscillator(),o=Gt.createBiquadFilter(),l=Gt.createGain(),a=Gt.createOscillator(),c=Gt.createGain(),m=Gt.createGain();r.type="sawtooth",r.frequency.setValueAtTime(330*i,n),r.frequency.linearRampToValueAtTime(385*i,n+.09),r.frequency.linearRampToValueAtTime(290*i,n+s),o.type="bandpass",o.Q.value=1.1,o.frequency.value=950*Math.sqrt(i),a.frequency.value=8.5*Math.sqrt(i),c.gain.value=.42,m.gain.value=.58,a.connect(c),c.connect(m.gain),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.42*e,n+.05),l.gain.setValueAtTime(.42*e,n+s*.6),l.gain.exponentialRampToValueAtTime(1e-4,n+s),r.connect(o),o.connect(m),m.connect(l),l.connect(Hs),r.start(n),a.start(n),r.stop(n+s+.03),a.stop(n+s+.03)}var a1=()=>{Ht(1500,0,.16,.2,"sine",1.5),Ht(2250,.17,.12,.16,"sine",.72),Ht(1500,.32,.34,.22,"sine",1.75)},l1=(i=0)=>{Zn(0,.05,.5,2600,1300,3),Ht(300+i*34,0,.09,.26,"triangle",.8),Ht(620+i*60,.05,.08,.12,"square",.9)},L0=i=>{(i?[196,247,294,370,440,587]:[587,440,370,294,247,196]).forEach((t,n)=>{Ht(t,n*.13,.15,.16,"square",i?1.25:.8),Ht(t/2,n*.13,.16,.24,"triangle",i?1.3:.75),Zn(n*.13,.08,.35,i?500+n*260:1800-n*220,i?1400+n*300:700,2)})},c1=()=>[[880,0],[1175,.13],[988,.26],[1568,.42]].forEach(([i,e],t)=>Ht(i,e,t===3?.3:.1,.13,"square",t===3?1.2:1)),u1=()=>{Ht(92,0,.32,.6,"sine",.45),Zn(0,.16,.4,420,120,1)},h1=i=>Zn(0,.34,.13,i?900:1050,i?1700:1500,1.2),jf=()=>{for(let i of[0,.24])Ht(392,i,.17,.14,"square"),Ht(494,i,.17,.12,"square")},f1=()=>{for(let i=0;i<9;i++)Zn(i*.1,.05,.2,3200,5200,4),Zn(i*.1+.05,.04,.16,5200,3e3,4)},D0=(i,e)=>{Zn(0,e,.34*i,260,900,1.4),Zn(e*.3,e,.26*i,700,240,1.2)},wa;function tu(i){if(!(!Gt||!wa&&i<.01)){if(!wa){let e=Xf(),t=Gt.createBiquadFilter(),n=Gt.createGain(),s=Gt.createOscillator(),r=Gt.createGain();t.type="bandpass",t.frequency.value=420,t.Q.value=.9,s.frequency.value=.23,r.gain.value=170,s.connect(r),r.connect(t.frequency),n.gain.value=0,e.connect(t),t.connect(n),n.connect(Hs),e.start(),s.start(),wa={g:n,v:0}}Math.abs(i-wa.v)<.03&&(i>0||wa.v===0)||(wa.v=i,wa.g.gain.setTargetAtTime(i*.1,Gt.currentTime,.4))}}function Qf(i=1,e=1){if(!Gt)return;let t=Gt.currentTime,n=1.25,s=Gt.createOscillator(),r=Gt.createBiquadFilter(),o=Gt.createGain();s.type="sawtooth",s.frequency.setValueAtTime(128*i,t),s.frequency.linearRampToValueAtTime(172*i,t+.35),s.frequency.linearRampToValueAtTime(140*i,t+n),r.type="lowpass",r.Q.value=3,r.frequency.setValueAtTime(260,t),r.frequency.linearRampToValueAtTime(760,t+.4),r.frequency.linearRampToValueAtTime(420,t+n),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.22*e,t+.14),o.gain.setValueAtTime(.22*e,t+n*.6),o.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(r),r.connect(o),o.connect(Hs),s.start(t),s.stop(t+n+.05)}var{min:Aw,max:Ns,abs:Dr,sin:$n,cos:N0,exp:F0,floor:d1,atan2:Rw,PI:ts}=Math,Nr=(i,e,t)=>i<e?e:i>t?t:i,Ul=(i,e,t)=>i+(e-i)*t,U0=(i,e)=>1-F0(-i*e),Co=i=>(i=Nr(i,0,1),i*i*(3-2*i)),Aa=(i=0,e=0,t=0)=>new fe(i,e,t);function p1({scene:i,M:e,blob:t,G:n,act:s,X:r,Z:o,seen:l,camera:a,next:c,onward:m,met:g}){let u=new Et;i.add(u);let x=lt({lump:.55,freq:.45,round:!0}),y=lt({lump:.4,freq:.6,round:!0}),M=(Ge,Ce,ot)=>{let je=new mt(Ge,Ce);return je.frustumCulled=!1,ot.add(je),je},d=new hi(1,1);d.rotateX(-ts/2);let f=Ge=>{let Ce=M(d,Wn(t,Ge),u);return Ce.renderOrder=-3,Ce.position.y=.07,Ce},b=1.3,S=4.5,v=new Et;v.rotation.order="YXZ",v.scale.setScalar(b),u.add(v),M(kt(e.beeBody),x,v);let T=kt(e.beeWing),_=[0,1].map(Ge=>{let Ce=M(T,y,v);return Ce.position.set(Ge?-.42:.42,.74,0),Ce}),h=f(.95),E=Aa(),A=Aa(),I=Aa(),k=Aa(),X=Aa(),U=null;function W(Ge,Ce){let ot=n.mode==="title",je=ot?ha[0]:c(ha,30);if(v.visible=h.visible=!!je&&(ot||Dr(je.at-n.run)<l()),!v.visible)return U=null,0;(!U||U.b!==je)&&(U={b:je,lock:null,how:null,t:0,said:!1},E.set(r(je.at)+je.side*7,5,o(je.at+1))),I.copy(E);let bt=je.side,$e=je.at-n.run,D=($e-S)/Ns(n.speed,4),qt=3.5,rt=ts,tn=0,re=0;if(ot)k.set(.64+.03*$n(Ce*.7),.36+.05*$n(Ce*1.9),.5).unproject(a).sub(a.position).normalize().multiplyScalar(17).add(a.position),k.distanceTo(E)>8&&E.copy(k),qt=7,rt=Rw(E.x-a.position.x,E.z-a.position.z)+.35*$n(Ce*.8),tn=.14*$n(Ce*2.6);else if(U.how){let pe=U.t+=Ge;if(U.how==="fed"&&pe<2.6){let _e=pe-U.wait,Be=Ns(n.run+9,je.at-14);k.set(r(Be)+bt*3.2+(_e>0?1.7*$n(_e*5.2):0),4.4+(_e>0?1.4*(1-N0(_e*5.2)):0),o(Be)),qt=_e>0?9:6,tn=_e>0?.4*$n(_e*11):0}else if(U.how==="hit"&&pe<1.9){let _e=Co(pe/.7),Be=n.run+S+.2+8.3*_e;k.set(r(Be)+Ul(U.lock,n.o*.4+3.4*$n(pe*4.4),_e),2+2.8*Co(pe/.45)+.6*_e*$n(pe*8),o(Be+1.5*_e*N0(pe*4.4))),qt=60,tn=.55*$n(pe*4.4+1.5)}else if(U.how==="miss"&&pe<.8){let _e=U.lock-n.o;k.set(r(je.at)+U.lock+(_e<0?-1:1)*Ns(0,2.75-Dr(_e)),1.15,o(je.at)),qt=14,rt=ts+pe*9,tn=.4*$n(pe*20)}else k.set(r(Ns(je.at,n.run+16))+bt*26,15,o(Ns(je.at,n.run+16))),qt=1.7,rt=bt>0?-ts/2:ts/2}else if(n.tall||!m()||g.has(je)){U.lock=null,U.said=!1;let pe=Co((26-$e)/14);k.set(r(je.at)+bt*Ul(6.6,4.6,pe)+.6*$n(Ce*3),5+.5*pe+.4*$n(Ce*2.3),o(je.at+1)),tn=.3*pe*$n(Ce*7)}else if(D>2.5)k.set(r(je.at)+bt*(6.4+.9*$n(Ce*.9)),5+.45*$n(Ce*2),o(je.at+1));else if(D>.95){U.said||(U.said=!0,e1());let pe=Co((2.5-D)/.9);k.set(r(je.at)+Ul(bt*6.4,n.o*.7+bt*1.6,pe),5.2+1.7*pe+.25*$n(Ce*9),o(je.at+1)),qt=5,tn=.28*pe*$n(Ce*13),re=-.25*pe}else{U.lock===null&&(U.lock=Nr(n.o+n.vo*.12,-6.5,6.5),X.copy(E),X.z-=o(je.at));let pe=Nr((.95-D)/.95,0,1),_e=pe*pe*(2.2-1.2*pe);if(k.set(Ul(X.x,r(je.at)+U.lock,Co(pe*1.15)),Ul(X.y,2,_e),o(je.at)+Ul(X.z,0,pe)),qt=60,re=-.75*$n(Aw(1,pe*1.2)*ts),$e<S+.1){let Be=Dr(n.o-U.lock)<2.3?"hit":"miss";g.add(je),U.how=Be,U.t=0,Be==="hit"?(s.spill(),s.hop(3),n.shock=.9,s.slow(8,.4),s.count("bee")):(s.puffs(k.set(r(je.at)+U.lock,.3,o(je.at)),7),Hi(),s.count("beemiss")),k.copy(E)}}E.lerp(k,U0(qt,Ge));let Pe=Nr((E.x-I.x)/Ns(Ge,.001)*.05,-.6,.6);v.position.copy(E);let ce=(rt-v.rotation.y)%(2*ts);ce>ts&&(ce-=2*ts),ce<-ts&&(ce+=2*ts);let Oe=U0(8,Ge);v.rotation.y+=ce*Oe,v.rotation.z+=(tn+Pe-v.rotation.z)*Oe,v.rotation.x+=(re-v.rotation.x)*Oe;let P=.3+.62*$n(Ce*47);_[0].rotation.z=P,_[1].rotation.z=ts-P;let R=E.y/An[1],$=Nr(4.4-E.y*.3,1.6,3.8);return h.position.x=E.x-An[0]*R*.5,h.position.z=E.z-An[2]*R*.5,h.scale.set($,1,$),ot?0:Nr(1.15-Dr($e)/34,0,1)*(U.lock!==null&&!U.how?1.4:1)}let N=8,B=1.16,z=1.12,G=new Et;u.add(G);let F=["#f58cc2","#a67be2","#5ea9ee"].map(Ge=>kt(Ds(e.grubSeg,"grub",Ge))),L=M(kt(Ds(e.grubHead,"grub","#f58cc2")),y,G),Y=(Ge,Ce,ot)=>{let je=new Bi(Ge,Ce,ot);return je.frustumCulled=!1,G.add(je),je};L.rotation.order="YXZ";let de=F.map(Ge=>Y(Ge,y,3)),Z=Y(d,Wn(t,.8),N+1),V=Array.from({length:N+1},(Ge,Ce)=>({row:Ce?de[Ce%3]:null,at:d1((Ce-1)/3),sq:0,v:0,x:0,y:0})),le=new Mn,he=new oi,Re=Aa(),K=Aa(0,1,0);Z.renderOrder=-3,de.forEach((Ge,Ce)=>{Ge.count=V.filter(ot=>ot.row===Ge).length});let Se=null,ge=.7;function ae(Ge,Ce){let ot=n.mode==="title",je=ot?null:c(eo,24);if(G.visible=!!je&&Dr(je.at-n.run)<l(),!G.visible){Se=null;return}if(!Se||Se.g!==je){Se={g:je,o:-8.5,over:null,t:0,shy:0,f:n.f};for(let $ of V)$.sq=$.v=0}let bt=je.dir,$e=(n.run-je.at)*n.f,D=-$e/Ns(n.speed,4);Se.f!==n.f&&!(n.turn>0)&&(Se.f=n.f,Dr($e)>5&&(Se.over=null,Se.t=0));let qt=eo.indexOf(je),rt=0;n.f<0?rt=$e>8||Se.o>ge+.4?1.6:0:$e<-9?rt=Nr((ge-Se.o)/Ns(D-.7,.15),0,2.4):$e>8&&(rt=1.6),Se.o+=rt*Ge,Se.over===null&&$e>-4.6&&(Se.over=!n.tall&&bt*n.o<Se.o+2&&bt*n.o>Se.o-11,Se.over||s.count("dodge")),Se.over&&Se.t===0?$e<-2.2?(n.y=Ns(n.y,.75*Co(($e+4.6)/2.4)),n.vy=0,n.nose=.42):(Se.t=.001,n.y=Ns(n.y,.75),n.vy=6.6,n.nose=0,s.party(1.1),cs(),nr(),s.count("bounce")):Se.t>0&&(Se.t+=Ge);let tn=Se.over===!1&&$e>-8&&$e<5?Ns(0,Se.o+2.1-bt*n.o):0;Se.shy+=(tn-Se.shy)*U0(14,Ge);let re=Ce*5.2,Pe=Nr(rt,0,1),ce=Se.t>0?F0(-Se.t*1.6):0,Oe=o(je.at),P=r(je.at);V.forEach(($,pe)=>{let _e=Se.o-Se.shy*F0(-pe*.5)-(pe?1.36+(pe-1)*B:0)-.1*$n(re-pe*.8)*Pe,Be=P+bt*_e,Ze=Se.over&&$e>-3.4&&$e<2.8&&Dr(bt*_e-n.o)<1.7?.42*Co(($e+3.4)/1.6):0;$.v+=((Ze-$.sq)*260-$.v*11)*Ge,$.sq+=$.v*Ge;let be=Nr($.sq,-.25,.5),Me=Oe+.45*$n(pe*.75+.6)*(pe?1:0),st=.16*Ns(0,$n(re-pe*.8))*Pe+ce*.3*Dr($n(Se.t*13-pe*.7));$.x=Be,$.y=st,Re.set(z*(1+be*.55),z*(1-be),z*(1+be*.55)),$.row?$.row.setMatrixAt($.at,le.compose(A.set(Be,st,Me),he.setFromAxisAngle(K,-bt*ts/2),Re)):(L.position.set(Be,st,Me),L.scale.copy(Re)),Z.setMatrixAt(pe,le.compose(A.set(Be-.35,.07,Me-.2),he.identity(),Re.set(pe?2.5:2.9,1,pe?2.4:2.8)))});for(let $ of[...de,Z])$.instanceMatrix.needsUpdate=!0;let R=Co(($e+24)/12)*($e<6?1:0);L.rotation.y=-bt*ts/2*(1-R)+-bt*ts*.92*R,L.rotation.x=.1*$n(Ce*2.3)*Pe,L.rotation.z=ce*.25*$n(Se.t*12),!(!n.tall||$e<-3||$e>3||Se.t)&&(Se.t=.001,nr())}let Ne=58,Ve=["#f58cc2","#5ea9ee","#ffb04a"].map(Ge=>kt(Ds(e.flutter,"flutter",Ge))),Je=kt(e.flutterBody),p=[0,1,2].map(Ge=>{let Ce=new Et,ot=[0,1].map(()=>M(Ve[Ge%3],y,Ce));return M(Je,y,Ce),Ce.rotation.order="YXZ",u.add(Ce),ot[0].position.x=.05,ot[1].position.x=-.05,{g:Ce,w:ot,shade:f(.6)}}),We=(Ge,Ce)=>{let ot=$n(Ge*91.7+Ce*47.3)*9301.7;return ot-d1(ot)};function Vt(Ge,Ce){let ot=n.mode==="title"||n.back?130:8,je=Math.ceil((n.s-ot)/Ne),bt=Rt.uWet.value>0;p.forEach(($e,D)=>{let qt=je+((D-je)%3+3)%3,rt=(qt%11+11)%11,tn=qt*Ne;if($e.g.visible=$e.shade.visible=!bt&&Dr(tn-n.s)<l(),!$e.g.visible)return;let re=Ce*.7+rt*2,Pe=qt%2?1:-1,ce=mn(tn)+Pe*(8.6+1.2*We(rt,1))+1.7*$n(re),Oe=3.4+1.6*We(rt,2)+.7*$n(re*2.1)+.12*$n(Ce*15+D),P=-tn+1.7*N0(re*.8),R=.95*Dr($n(Ce*8.5+D*1.3))+.12;$e.g.position.set(ce,Oe,P),$e.g.rotation.set(.5,re*.6+rt,.2*$n(re)),$e.g.scale.setScalar(1.15),$e.w[0].rotation.z=R,$e.w[1].rotation.z=ts-R,$e.shade.position.set(ce-An[0]*Oe*.6,.07,P-An[2]*Oe*.6),$e.shade.scale.set(1.5,1,1.5)})}return{root:u,step(Ge,Ce){let ot=W(Ge,Ce);ae(Ge,Ce),Vt(Ge,Ce),Qc(ot)},fresh(){U=Se=null,Qc(0)},hungry(Ge){let Ce=U&&!U.how&&!g.has(U.b)&&v.visible?U.b:null,ot=Ce?(Ce.at-n.run-S)/Ns(n.speed,4):9;return ot<Ge&&ot>.12?Ce:null},feed(Ge){U.how="fed",U.t=0,U.wait=Ge},mouth(Ge){return Ge.set(E.x,E.y-.5,E.z)},shift(Ge){E.z+=Ge},drift(Ge){return eo.forEach((Ce,ot)=>{let je=Ce.at-n.run;je<34&&je>-5&&(Ge=n.plan.grub===ot?Nr(Ge,-1,0)*Ce.dir:Ce.dir*5.6)}),ha.forEach(Ce=>{let ot=Ce.at-n.run;ot<24&&ot>-3&&(Ge=0)}),Ge},showAll(Ge){for(let Ce of u.children)Ce.visible=Ge},test:{get fly(){return U},get walk(){return Se},bee:v,parts:V,p:E}}}var{min:Ra,max:us,abs:_s,sin:kn,cos:Ur,exp:B0,floor:O0,atan2:m1,PI:Io,random:Ti,hypot:g1}=Math,ed=cn*2+Ls,Fr=(i,e,t)=>i<e?e:i>t?t:i,Po=(i,e,t)=>i+(e-i)*t,ir=(i,e)=>1-B0(-i*e),sr=i=>(i=Fr(i,0,1),i*i*(3-2*i)),Lo=(i=0,e=0,t=0)=>new fe(i,e,t),k0=2.1;function x1({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:m,next:g,onward:u,met:x}){let y=new Et;i.add(y);let M=lt({lump:.42,freq:.55,round:!0}),d=lt({lump:.5,freq:.13,round:!0}),f=(ee,Ee,ve)=>{let qe=new mt(typeof ee=="string"?kt(e[ee]):ee,Ee);return qe.frustumCulled=!1,ve.add(qe),qe},b=new hi(1,1);b.rotateX(-Io/2);let S=(ee,Ee,ve,qe=y)=>{let He=new Bi(ee,Ee,ve);return He.frustumCulled=!1,qe.add(He),He},v=ee=>{let Ee=Lc[ee],ve=12,qe=new hi(Ee*2,Ee*2,ve,ve),He=Object.keys(Lc).indexOf(ee),dt=qe.attributes.uv;qe.rotateX(-Io/2);for(let Wt=0;Wt<dt.count;Wt++)dt.setXY(Wt,(He%4+dt.getX(Wt))/4,(3-O0(He/4)+dt.getY(Wt))/4);let St=f(qe,Wn(n,.6),y);return St.position.y=.06,St.renderOrder=-4,St},T=new Mn,_=new oi,h=new Ji,E=Lo(),A=Lo(),I=Lo(),k=()=>r.mode==="collect"||r.mode==="both",X=(ee,Ee)=>{let ve=kn(ee*91.7+Ee*47.3)*9301.7;return ve-O0(ve)},U=(ee,Ee,ve,qe,He,dt,St=0,Wt=0,Qt=0)=>ee.setMatrixAt(Ee,T.compose(A.set(ve,qe,He),_.setFromEuler(h.set(St,Wt,Qt)),E.set(dt,dt,dt))),W=44,N=["#46a04a","#7dc84c"].map(ee=>S(kt(Ds(e.jungleLeaf,"jungle",ee)),M,W/2)),B=Array.from({length:W},()=>({t:9,life:1}));function z(ee,Ee,ve,qe,He,dt,St=0){for(let Wt of B){if(!ee)break;if(Wt.t<Wt.life)continue;ee--;let Qt=Ti()*6.283;Object.assign(Wt,{t:0,life:1.1+Ti()*.8,x:Ee+(Ti()-.5)*He,y:ve+(Ti()-.5)*He*.6,z:qe+(Ti()-.5)*2,vx:Ur(Qt)*dt,vy:dt*(.3+Ti()*.7),vz:kn(Qt)*dt+St,r:Ti()*6,w:(Ti()-.5)*12,k:.32+Ti()*.3,fall:St?1.5:7})}}function G(ee){let Ee=[0,0];B.forEach((ve,qe)=>{if(ve.t+=ee,ve.t>=ve.life)return;ve.vy-=ve.fall*ee,ve.vx*=B0(-.8*ee),ve.x+=ve.vx*ee,ve.y=us(.1,ve.y+ve.vy*ee),ve.z+=ve.vz*ee,ve.r+=ve.w*ee;let He=qe%2;U(N[He],Ee[He]++,ve.x,ve.y,ve.z,ve.k*Ra(1,ve.t*8,(ve.life-ve.t)*4),ve.r,ve.r*.7,ve.r*.4)}),N.forEach((ve,qe)=>{ve.count=Ee[qe],ve.visible=Ee[qe]>0,ve.instanceMatrix.needsUpdate=!0})}let F={p:0,swell:0,wind:0},L=null;function Y(ee){let Ee=F.p%1;F.p+=ee/6.8;let ve=F.p%1,qe=ve<.42?sr(ve/.42):1-sr((ve-.5)/.42),He=ed-r.run,dt=r.mode==="title"?.35:sr((170-He)/95),St=r.mode==="title"?.35:.35+.65*sr((190-He)/150);!(L&&L.big>0)&&re.wake<.2&&(ve<Ee&&C0(!0,St),Ee<.5&&ve>=.5&&C0(!1,St));let Wt=L?L.big:0;F.swell+=(Wt-F.swell)*ir(Wt>F.swell?3:9,ee),F.wind+=((L?L.wind:0)-F.wind)*ir(L&&L.wind>0?14:3,ee),Rt.uHeave.value.set((.75+1.75*qe)*(1-.8*dt)+1.5*F.swell,0,.0028,F.wind*(1+.13*kn(Rt.uTime.value*11)))}let de=1.12,Z=-1.7,V=(ee,Ee)=>{let ve=new Et,qe=new Et;y.add(ve),ve.scale.setScalar(ee),ve.add(qe),f(kt(Ee?Ee(e.walker):e.walker),M,qe);let He=new Et;He.position.set(0,2.9,.93),qe.add(He);let dt=f("walkerEyes",M,He),St=f("walkerLids",M,He),Wt=[-.5,.5].map(Ot=>{let Bt=f("walkerLeg",M,ve);return Bt.position.x=Ot,Bt}),Qt=[-1,1].map(Ot=>{let Bt=f(kt(Ee?Ee(e.walkerArm):e.walkerArm),M,qe);return Bt.position.set(Ot*.82,2.95,.15),Bt.rotation.y=Ot<0?Io:0,Bt});return{g:ve,body:qe,eyes:dt,lids:St,legs:Wt,arms:Qt,size:ee,shade:v("walker"),up:0,vu:0,eye:0,raise:[0,0]}},le=ee=>{let Ee=ee.col.slice();for(let ve=0;ve<Ee.length;ve+=4){let[qe,He,dt]=[Ee[ve],Ee[ve+1],Ee[ve+2]];if(He>qe*1.15&&He>110){let St=Fr((qe-40)/75,0,1);Ee[ve]=Po(214,255,St),Ee[ve+1]=Po(96,146,St),Ee[ve+2]=Po(190,214,St)}}return{...ee,col:Ee}},he=V(de,null),Re=V(.52,le),K=null,Se=new Et,ge=lt({lump:.5,freq:.62,glow:.1});y.add(Se),[[0,.52,0],[-.52,.12,.16],[.52,.12,.1]].forEach(([ee,Ee,ve],qe)=>{let He=f(s.coin,ge,Se);He.position.set(ee,Ee,ve),He.rotation.z=[0,.35,-.35][qe]});let ae=0;function Ne(ee,Ee,ve,qe,He,dt,St,Wt,Qt,Ot,Bt){ee.vu+=(((Wt?1:0)-ee.up)*150-ee.vu*11)*Qt,ee.up+=ee.vu*Qt,ee.eye+=((Wt?1:0)-ee.eye)*ir(11,Qt);let Kt=Fr(ee.vu*.035,-.12,.12),Tn=kn(Ot*.9+ee.size*9)>.988;ee.g.position.set(Ee,qe,ve),ee.g.rotation.y=He,ee.body.position.y=ee.up+.1*_s(kn(St))*dt,ee.body.rotation.z=.09*kn(St)*dt+.02*kn(Ot*1.1),ee.body.scale.set(1-Kt*.5,1+Kt,1-Kt*.5),ee.eyes.visible=ee.eye>.15&&!Tn,ee.eyes.scale.set(1,us(.12,ee.eye),1),ee.lids.visible=!ee.eyes.visible,ee.legs.forEach((J,Te)=>{let Ae=St+Te*Io;J.position.y=ee.up+us(0,Ur(Ae))*.22*dt,J.rotation.x=kn(Ae)*.55*dt,J.visible=ee.up>.05}),ee.arms.forEach((J,Te)=>{let Ae=Bt&&Bt[0]===(Te?1:-1)?Bt[1]:0;ee.raise[Te]+=(Ae-ee.raise[Te])*ir(12,Qt),J.rotation.z=-1.25+.25*kn(St+Te*Io)*dt+ee.raise[Te]}),ee.shade.position.set(Ee,.06,ve),ee.shade.scale.setScalar(ee.size*(1-Ra(.5,qe*.08)))}function Ve(ee,Ee){let ve=r.mode==="title"?null:g(da,26),qe=!!ve&&_s(ve.at-r.run)<c();for(let xe of[he,Re])xe.g.visible=xe.shade.visible=qe;if(!qe){K=null,ae=0,Se.visible=!1;return}if(!K||K.g!==ve){K={g:ve,o:-11,y:0,vy:0,how:null,five:!1,said:!1,stride:0,f:r.f,calm:0,aside:0};for(let xe of[he,Re])xe.up=xe.vu=xe.eye=0}let He=ve.dir,dt=(r.run-ve.at)*r.f,St=-dt/us(r.speed,4),Wt=dt>-54||K.said;Wt&&!K.said&&(K.said=!0,o1()),K.f!==r.f&&!(r.turn>0)&&(K.f=r.f,_s(dt)>7&&(K.how=null,K.five=!1));let Qt=0;K.how==="bump"?Qt=Fr((K.aside-K.o)*9,-15,15):he.up>.8&&(Qt=r.f<0||dt>6?K.o<12.5?2.4:0:dt<-6.5?Fr((Z-K.o)/us(St-.6,.15),0,3.6):0),K.o+=Qt*ee,K.stride+=(2+Ra(9,_s(Qt))*2.2)*ee*(_s(Qt)>.05?1:0);let Ot=He*r.o,Bt=Ot>K.o+2.3||Ot<K.o-5.6,Kt=u()&&!r.tall&&(!x.has(ve)||K.five);K.calm=us(0,(K.calm||0)-ee),!K.how&&dt>-5&&(K.how="pass",Bt&&Kt&&!K.five&&o.count("dodge")),!k()&&K.how==="pass"&&Bt&&Kt&&!K.five&&dt<-1&&(K.five=!0,x.add(ve)),Wt&&[[0,0,r.tall?2.7:2.15],[-3.5,1.1,r.tall?2.3:1.7]].forEach(([xe,C,H])=>{let se=Ot-(K.o+xe),ie=-3.6-C*r.f-(r.tall?.6:0),ue=se<0?-1:1;if(!(_s(se)>=H||K.y>2||dt<ie||dt>2.4)){if(dt>-1.6){r.o+=He*ue*(H-_s(se))*ir(16,ee),r.vo*He*ue<0&&(r.vo=0);return}K.calm>0||(K.calm=.7,K.how="bump",K.five=!1,K.aside=r.f<0?us(K.o,Ot+8):Ra(K.o-2,Ot-4.6),K.vy=7.5,he.vu-=7,Re.vu-=7,o.bump(),z(16,l(ve.at)+He*K.o,4.6,a(ve.at)+1.5*r.f,4,4),x.has(ve)||o.spill(),x.add(ve),nr(),o.count("bump"))}}),(K.vy||K.y>0)&&(K.vy-=25*ee,K.y+=K.vy*ee,K.y<=0&&(K.y=K.vy=0,he.vu-=5,Re.vu-=5,Hi())),K.five&&!K.done&&dt>-.8&&(K.done=!0,o.hand(I),z(9,I.x,I.y,I.z,.8,3.4),Kf(),o.treat(Se.position,3),o.party(1.1),o.count("five"),he.vu+=6,Re.vu+=7);let Tn=Fr(_s(Qt),0,1),J=sr((dt+26)/16)*(dt<5?1:0),Te=He*Po(.95,.12,J)*(Tn||J?1:.3),Ae=Wt&&he.up>.6&&dt<1.6&&!r.tall&&u()&&K.how!=="bump",ke=Ae?[He,K.five&&dt>-3.4?.36:1.15+.12*kn(Ee*8)]:dt>0&&dt<14?[He,1.7+.35*kn(Ee*9)]:null,at=l(ve.at)+He*K.o,pt=a(ve.at);Ne(he,at,pt,K.y,Te,Tn,K.stride,Wt,ee,Ee,ke);let At=Ae&&!K.done&&(K.five||!x.has(ve));if(ae+=((At?1:0)-ae)*ir(At?9:30,ee),Se.visible=ae>.03,Se.visible){let xe=he.arms[He>0?1:0];xe.updateWorldMatrix(!0,!1),xe.localToWorld(Se.position.set(2,1.25,0)),Se.position.y+=.35,Se.position.z+=.65,Se.rotation.set(0,.5*kn(Ee*2.2),.05*kn(Ee*3)),Se.scale.setScalar(1.5*ae)}let nn=K.o-3.5,Le=K.o>-10.9?Tn:0;Ne(Re,l(ve.at)+He*nn,pt+1.1,K.y*.8+.22*_s(kn(K.stride*1.9))*Le,Te,Le,K.stride*1.9,Wt&&dt>-48,ee,Ee+1,dt>-20&&dt<14?[He,1.6+.4*kn(Ee*11)]:null)}let Je=[Lo(),Lo(),Lo(),Lo()],p=new Et;y.add(p),f("crocTail",lt({lump:.5,freq:.3,round:!0,neck:Je}),p);let We=9,Vt=S(b,Wn(t,.62),We);Vt.renderOrder=-3;let Ge=17.5,Ce=null,ot=Lo();function je(ee,Ee){let ve=r.mode==="title"?null:g(pa,26),qe=!!ve&&_s(ve.at-r.run)<c();if(p.visible=Vt.visible=qe,!qe){Ce=null;return}(!Ce||Ce.q!==ve)&&(Ce={q:ve,how:null,phi:1.1,h:1.2,jump:!1,n:0});let He=ve.side,dt=(r.run-ve.at)*r.f,St=-dt/us(r.speed,4),Wt=u()&&!Ce.how&&!x.has(ve),Qt=.55,Ot=17.8;Ce.jump&&Wt&&o.hang(St);let Bt=(Ce.how?-1:1)*(1.1+.1*kn(Ee*1.3)),Kt=1.1+.45*kn(Ee*1.9),Tn=4,J=3.2,Te=He*r.o>-1.7;if(Wt&&St<3.6&&St>Qt){let pt=(3.6-St)*2.75;Bt=1-.42*(.5-.5*Ur(pt)),Kt=5+.5*kn(pt),J=6.4,Tn=7;let At=O0(pt/Io);At>Ce.n&&(Ce.n=At,At%2&&I0(.5))}else if((Wt||Ce.how)&&St<=Qt&&St>-Qt){Ce.sung||(Ce.sung=!0,I0(1));let pt=(Qt-St)/(2*Qt);Bt=Po(1,-1,sr(pt)),Kt=Po(4.4,r.tall?.9:k()&&(Te||Ce.jump)?2.75:1.35,sr(pt*2.6)),J=4.6,Tn=40}Wt&&r.tall&&St<.36&&(Ce.leap||(Ce.leap=!0,o.hop(6.6))),Wt&&St<.03&&(x.add(ve),r.tall?Ce.how="over":Ce.jump?(Ce.how="over",o.mateHead(I),o.treat(I.setY(I.y-1),3),o.party(1.2),o.count("over")):Te?(Ce.how="swish",r.whirl=1.5,o.spill(),o.hop(4.6),o.slow(5,1),r.shock=1.3,cs(),Dl(),o.count("swish")):(Ce.how="miss",o.count("missed")));let Ae=ir(Tn,ee);Ce.phi+=(Bt-Ce.phi)*Ae,Ce.h+=(Kt-Ce.h)*Ae,Ce.arch=(Ce.arch??J)+(J-(Ce.arch??J))*ir(Tn,ee);let ke=Ce.phi,at=.1*kn(Ee*2.1);p.position.set(l(ve.at)+He*Ge,0,a(ve.at)),p.rotation.y=He*Io/2,Je[0].set(0,-.2,0),Je[1].set(He*kn(ke*.35)*Ot*.3,Ce.arch,-Ur(ke*.35)*Ot*.3),Je[2].set(He*kn(ke*.75+at)*Ot*.72,Ce.arch*.75+Ce.h*.4,-Ur(ke*.75+at)*Ot*.72),Je[3].set(He*kn(ke)*Ot,Ce.h,-Ur(ke)*Ot);for(let pt=0;pt<We;pt++){let At=(pt+.5)/We,nn=1-At;ot.set(0,0,0).addScaledVector(Je[0],nn*nn*nn).addScaledVector(Je[1],3*nn*nn*At).addScaledVector(Je[2],3*nn*At*At).addScaledVector(Je[3],At*At*At);let Le=p.position.x+He*ot.z,xe=p.position.z-He*ot.x,C=ot.y/An[1],H=Po(4.2,2,At)*(1+ot.y*.05);Vt.setMatrixAt(pt,T.compose(A.set(Le-An[0]*C*.6,.075,xe-An[2]*C*.6),_.identity(),E.set(H,1,H)))}Vt.instanceMatrix.needsUpdate=!0}let bt=new Et;y.add(bt);let $e=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([ee,Ee,ve])=>{let qe=f("curl",lt({lump:.4,freq:.6,round:!0,glow:.16}),bt);return qe.position.set(ee,Ee,0),qe.scale.setScalar(ve),qe}),D=f(b,Wn(t,.7),y);D.renderOrder=-3,D.position.y=.07;let qt=f(s.hatBush,M,y),rt={t:9};function tn(ee,Ee){let ve=r.mode==="title"?null:g(Gc,24);if(qt.visible=rt.t<2,qt.visible){let Ot=rt.t+=ee,Bt=Ra(1,Ot/1.7);qt.position.set(rt.x+rt.s*4.5*Bt,rt.y+5.5*Ot-2.2*Ot*Ot,rt.z+(4+9*Ot)*Ot),qt.rotation.set(Ot*5,Ot*7,Ot*3),qt.scale.setScalar(Ra(1,(2-Ot)*4))}if(!ve||_s(ve.at-r.run)>110){L=null,bt.visible=D.visible=!1;return}(!L||L.q!==ve)&&(L={q:ve,n:0,big:0,wind:0,how:null,held:!1,lock:null,t:0});let qe=L,He=(ve.at-r.run)/us(r.speed,4);if(u()&&!qe.how&&!x.has(ve)){for(let[Ot,Bt,Kt]of[[1,5,.35],[2,3.9,.65],[3,2.8,1]])He<Bt&&qe.n<Ot&&(qe.n=Ot,qe.big=Kt,qe.wind=-.35*Ot,s1(Ot));He<1.55&&qe.n===3&&(qe.n=4,qe.big=0,qe.wind=1.5,qe.t=0,r.quake=1,r1(),be.wake=3,qe.lock=Fr(r.o+r.vo*.15,-6,6)),qe.n<4&&qe.n>1&&Ti()<ee*9*qe.n&&z(1,l(r.run+8)+(Ti()-.5)*22,2+Ti()*4,a(r.run+4+Ti()*16),1,.6,-13),qe.n===4&&He<.02&&(qe.how=r.tall?"pass":_s(r.o-qe.lock)>2.7?"miss":qe.held?"held":"blown",x.add(ve),qe.how==="held"?(o.mateHead(I),o.treat(I.setY(I.y+.8),3),o.party(1.2),nr(),o.count("held")):qe.how==="blown"?(o.mateHead(I),r.shock=1.4,o.slow(5,.9),z(8,I.x,I.y,I.z,2,3),io(),r.hat?(qt.geometry=s[r.hat],Object.assign(rt,{t:0,x:I.x,y:I.y,z:I.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat")):o.count("blown")):o.count("miss"))}else!qe.how&&qe.n<4&&(qe.n=0,qe.big=qe.wind=0);if(qe.n===4&&(qe.t+=ee,qe.wind=1.5*B0(-us(0,qe.t-.9)*2.4),qe.t<1.5)){for(let Ot=0;Ot<2;Ot++)if(Ti()<.55){let Bt=34+Ti()*14;z(1,l(r.run+Bt)+(Ti()-.5)*26,1+Ti()*5,a(r.run+Bt),1,1.2,30+Ti()*10)}}let St=qe.n===4?qe.how?qe.t0=(qe.t0??0)-ee*34:He*(us(r.speed,4)+24):99;if(bt.visible=D.visible=qe.n===4&&St>-22&&St<60&&qe.lock!==null,!bt.visible)return;let Wt=r.run+St,Qt=Ra(1,qe.t*5);bt.position.set(l(Wt)+qe.lock,1.75+.15*kn(Ee*17),a(Wt)),bt.scale.setScalar(1.25*Qt),$e.forEach((Ot,Bt)=>{Ot.rotation.z=-Ee*(9+Bt*2)+Bt}),D.position.x=bt.position.x,D.position.z=bt.position.z,D.scale.set(5*Qt,1,3.4*Qt),Ti()<ee*26&&z(1,bt.position.x,1.6,bt.position.z,3,2,20)}let re={wake:0,look:[0,0],lids:[.42,.42]},Pe=new Et;y.add(Pe);let ce=f("crocFace",d,Pe),Oe=f("crocFaceFar",d,Pe),P=v("crocFace"),R=.46,$=lt({lump:.18,freq:.3,round:!0,glow:.06}),pe=[-5.1,5.1].map(ee=>{let Ee=new Et;Ee.position.set(ee,6.7,-4.6),Pe.add(Ee);let ve=f("crocEye",$,Ee),qe=f("crocLid",d,Ee);return ve.rotation.order="YXZ",{g:Ee,ball:ve,lid:qe,open:0,v:0}}),_e=S(kt(e.zed),lt({lump:.4,freq:.6,round:!0,glow:.22}),3);function Be(ee,Ee){let ve=ed-r.run,qe=r.mode!=="title"&&ve<c();if(Pe.visible=P.visible=_e.visible=qe,!qe){re.wake=0;return}let He=l(ed),dt=a(ed)-u0,St=r.chestT||0,Wt=r.stage;ce.visible=ve<90,Oe.visible=!ce.visible,Pe.position.set(He,0,dt),P.position.set(He,.06,dt),Pe.scale.set(1,1+.018*kn(F.p*2*Io-.6),1);let Qt=0,Ot=0;if(Wt==="go")Qt=ve<46&&ve>27?.34:0;else if(Wt==="chest")Qt=St>2&&St%4>2.9?.3:0;else if(Wt==="open")Qt=St<.8?0:1,St>2.05&&St<2.4&&(Qt=0),St>.8&&St<.8+ee*1.5&&Pl(),St>2.05&&St<2.05+ee*1.5&&P0();else if(Wt==="end"){let Kt=(St+.6)%5;Qt=Kt>4.4&&Kt<4.7?0:.85,Kt>4.4&&Kt-ee<=4.4&&P0()}else Wt==="leap"&&(Qt=St<2.7?1:0,Ot=St<2.6?1:0);let Bt=Wt==="open"?St>.7:Wt==="end"||Wt==="leap"&&St<2.7;re.wake+=((Bt?1:0)-re.wake)*ir(5,ee),Wt==="open"&&St>.6&&!re.told&&(re.told=!0,be.wake=6),Wt==="go"&&(re.told=!1),I.set(l(r.run)+r.o,1.6,a(r.run)),pe.forEach((Kt,Tn)=>{let J=Tn?Qt:Ot;Kt.v+=((J-Kt.open)*190-Kt.v*22)*ee,Kt.open+=Kt.v*ee,Kt.lid.rotation.x=Po(R,-.72,Fr(Kt.open,0,1.1));let Te=I.x-(He+Kt.g.position.x),Ae=I.y-6.7,ke=I.z-(dt-4.6),at=Fr(m1(Te,ke),-.45,.45),pt=Fr(-m1(Ae,g1(Te,ke)),-.2,.26),At=ir(6,ee);Kt.ball.rotation.y+=(at-Kt.ball.rotation.y)*At,Kt.ball.rotation.x+=(pt-Kt.ball.rotation.x)*At});for(let Kt=0;Kt<3;Kt++){let Tn=(Ee/5.4+Kt/3)%1,J=sr(Tn*5)*sr((1-Tn)*4)*(1-re.wake)*(.8+1.7*Tn);U(_e,Kt,He+8.6+3.2*Tn+.7*kn(Tn*9+Kt),9.4+9*Tn,dt-3+2*Tn,J,0,.25*kn(Ee+Kt),.22*kn(Ee*1.4+Kt*2))}_e.instanceMatrix.needsUpdate=!0}let Ze=lt({backdrop:!0,up:!0,round:!0,lump:.07,freq:.3,haze:0,glow:.13}),be={wake:0,next:9,flick:0},Me=new Et;y.add(Me);let st=["moonCat","moonShut","moonOpen","moonTail"].map(ee=>{let Ee=f(ee,Ze,Me);return Ee.renderOrder=-9.5,Ee}),[,xt,O,we]=st;we.position.set(2.7,-4,-.6);let ze=[.05,.088,4.9],it=[-1.925,.034,3.3];Me.rotation.order="YXZ";function ut(ee,Ee){Me.visible=Rt.uStorm.value<.3&&!Rt.uMist.value,Rt.uMoon.value=Me.visible?1:0;let[ve,qe,He]=r.mode==="title"?it:ze;I.set(kn(ve)*Ur(qe),kn(qe),-Ur(ve)*Ur(qe)),Rt.uSunDir.value.copy(I),Me.position.copy(m.position).addScaledVector(I,300),Me.rotation.set(qe,-ve,0),Me.scale.setScalar(He),be.wake=us(0,be.wake-ee),(be.next-=ee)<0&&(be.next=13+Ti()*10,be.wake=us(be.wake,1.8));let dt=be.wake>0;be.flick+=((dt?1:0)-be.flick)*ir(4,ee),O.visible=dt,xt.visible=!dt,we.rotation.z=.16*be.flick*kn(Ee*2.6)}let Ye=24,Pt=3.4,Fe=S(kt(e.crumbFar),lt({lump:.4,freq:.6,round:!0,glow:.62,tint:[1,.8,.3]}),Ye);function Xt(ee){if(Fe.visible=Rt.uWet.value===0,!Fe.visible)return;let Ee=Math.ceil((r.s-(r.mode==="title"||r.back?72:8))/Pt);for(let ve=0;ve<Ye;ve++){let qe=Ee+((ve-Ee)%Ye+Ye)%Ye,He=(qe%141+141)%141,dt=qe*Pt,St=ee*(.5+.3*X(He,3))+He,Wt=mn(dt)+(He%2?1:-1)*(6.4+5*X(He,1))+1.3*kn(St),Qt=sr((_s(dt-r.s)<72?72-_s(dt-r.s):0)/14)*sr((g1(Wt-m.position.x,-dt-m.position.z)-4)/4);U(Fe,ve,Wt,1.2+2.6*X(He,2)+.6*kn(St*1.7),-dt+1.2*Ur(St*.9),(.2+.09*kn(ee*2.2+He*2))*Qt)}Fe.instanceMatrix.needsUpdate=!0}function Tt(){if(!u()||r.stage!=="go"||!k()||r.tall)return null;let ee=us(r.speed,4);if(Ce&&!Ce.how&&!Ce.jump&&!x.has(Ce.q)&&p.visible){let Ee=(Ce.q.at-r.run)/ee;if(Ee<1.7&&Ee>.08&&Ce.q.side*r.o>-2.4)return{kind:"jump",tb:Ee}}if(L&&!L.how&&!L.held&&!x.has(L.q)&&L.n>2)return{kind:"hold"};if(K&&!K.how&&!K.five&&!x.has(K.g)){let Ee=r.run-K.g.at,ve=-Ee/ee;if(ve<2.2&&ve>.1&&K.g.dir*r.o>K.o+2.3)return{kind:"five"}}return null}function Qe(){let ee=Tt();return ee?(o.count("fed"),ee.kind==="jump"?(Ce.jump=!0,o.leap(us(0,ee.tb-.45)),"jump"):ee.kind==="hold"?(L.held=!0,Ea(),"hold"):(K.five=!0,x.add(K.g),Jf(),"five")):!1}return{root:y,step(ee,Ee){Y(ee),Ve(ee,Ee),je(ee,Ee),tn(ee,Ee),Be(ee,Ee),ut(ee,Ee),Xt(Ee),G(ee)},fresh(){K=Ce=L=null,rt.t=9,qt.visible=!1;for(let ee of B)ee.t=9;for(let ee of pe)ee.open=ee.v=0;re.wake=0,be.wake=0,F.swell=F.wind=0,y.visible=r.place===2,r.place!==2&&(Rt.uHeave.value.set(0,0,0,0),Rt.uSunDir.value.copy(Fc),Rt.uMoon.value=0)},shift(ee){for(let Ee of B)Ee.z+=ee;rt.z+=ee},meal:Tt,press:Qe,get five(){let ee=Tt();return ee&&ee.kind==="five"||K&&K.five&&r.run-K.g.at<.8?-K.g.dir:0},get holding(){return!!L&&L.held&&!L.how},drift(ee){return da.forEach(Ee=>{let ve=Ee.at-r.run;ve<36&&ve>-5&&(ee=Ee.dir*1.5)}),pa.forEach(Ee=>{let ve=Ee.at-r.run;ve<32&&ve>-4&&(ee=Ee.side*1.2)}),Gc.forEach(Ee=>{let ve=Ee.at-r.run;ve<30&&ve>-4&&(ee=0)}),ee},coinAt(ee){let Ee=da.find(qe=>ee>qe.at-28&&ee<qe.at+10);if(Ee)return Ee.dir*3.6;let ve=pa.find(qe=>ee>qe.at-28&&ee<qe.at+9);return ve?-ve.side*3.6:0},showAll(ee){for(let Ee of y.children)Ee.visible=ee;ee&&(y.visible=O.visible=xt.visible=!0)},test:{get walk(){return K},get lash(){return Ce},get blow(){return L},face:re,moon:be,mum:he,kid:Re,tail:p,head:Pe,eyes:pe,cat:Me,lungs:F,leaves:B,puff:bt,hat:qt}}}var{min:bs,max:Ws,abs:un,sin:ln,cos:Li,exp:Oo,floor:z0,atan2:Do,PI:ai,random:ii,hypot:H0}=Math,No=2*ai,Cw=cn*2+Ls,rr=(i,e,t)=>i<e?e:i>t?t:i,V0=(i,e,t)=>i+(e-i)*t,Uo=(i,e)=>1-Oo(-i*e),Fo=i=>(i=rr(i,0,1),i*i*(3-2*i)),nu=(i=0,e=0,t=0)=>new fe(i,e,t),y1=1.12;function v1({scene:i,M:e,blob:t,sheet:n,geo:s,G:r,act:o,X:l,Z:a,seen:c,camera:m,onward:g,met:u}){let x=new Et;i.add(x),x.visible=!1;let y=lt({lump:.42,freq:.55,round:!0}),M=lt({lump:.45,freq:.3,round:!0,snowy:!0,stiff:!0}),d=lt({lump:.5,freq:.13,round:!0,snowy:!0,stiff:!0}),f=lt({lump:.5,freq:.24,round:!0,snowy:!0,stiff:!0,baked:!0}),b=lt({lump:.5,freq:.62,glow:.1,baked:!0,stiff:!0}),S=(q,me,j=x)=>{let te=new mt(typeof q=="string"?kt(e[q]):q,me);return te.frustumCulled=!1,j.add(te),te},v=(q=x)=>{let me=new Et;return q.add(me),me},T=new hi(1,1);T.rotateX(-ai/2);let _=(q,me,j)=>{let te=new Bi(typeof q=="string"?kt(e[q]):q,me,j);return te.frustumCulled=!1,te.instanceMatrix.setUsage(Tc),x.add(te),te},h=Object.keys(oa),E=Math.max(4,Math.ceil(h.length/4)),A=(q,me=1)=>{let j=oa[q]*me,te=12,Ue=new hi(j*2,j*2,te,te),nt=h.indexOf(q),ye=Ue.attributes.uv;Ue.rotateX(-ai/2);for(let jt=0;jt<ye.count;jt++)ye.setXY(jt,(nt%4+ye.getX(jt))/4,(E-1-z0(nt/4)+ye.getY(jt))/E);let ft=S(Ue,Wn(n,.6));return ft.position.y=.06,ft.renderOrder=-4,ft},I=new Mn,k=new oi,X=new Ji(0,0,0,"YXZ"),U=nu(),W=nu(),N=nu(),B=()=>r.mode==="collect"||r.mode==="both",z=(q,me)=>{let j=ln(q*91.7+me*47.3)*9301.7;return j-z0(j)},G=(q,me,j,te,Ue,nt,ye=nt,ft=nt,jt=0,Nt=0,on=0)=>q.setMatrixAt(me,I.compose(W.set(j,te,Ue),k.setFromEuler(X.set(jt,Nt,on)),U.set(nt,ye,ft))),F=q=>q.lane&&ct.on?aa(q.at,q.lane):l(q.at),L=q=>!q.lane||q.lane===ct.lane,Y=()=>r.mode!=="title",de=(q,me)=>{let j=q.filter(L);return r.back?j.findLast(te=>te.at<r.run+me):j.find(te=>r.run<te.at+me)},Z=q=>q.reduce((me,j)=>!me||un(j.at-r.run)<un(me.at-r.run)?j:me,null),V=()=>Ws(r.speed,4),le=q=>Y()&&un(q-r.run)<c(),he=60,Re=_("woolTuft",y,he),K=Array.from({length:he},()=>({t:9,life:1}));function Se(q,me,j,te,Ue,nt,ye=0){for(let ft of K){if(!q)break;if(ft.t<ft.life)continue;q--;let jt=ii()*No;Object.assign(ft,{t:0,life:1.3+ii()*1,x:me+(ii()-.5)*Ue,y:j+(ii()-.5)*Ue*.5,z:te+(ii()-.5)*Ue,vx:Li(jt)*nt,vy:nt*(.3+ii()*.7),vz:ln(jt)*nt+ye,r:ii()*6,w:(ii()-.5)*7,k:.5+ii()*.55})}}function ge(q){let me=0;for(let j of K)j.t+=q,!(j.t>=j.life)&&(j.vy-=5*q,j.vx*=Oo(-.9*q),j.x+=j.vx*q,j.y=Ws(.15,j.y+j.vy*q),j.z+=j.vz*q,j.r+=j.w*q,G(Re,me++,j.x,j.y,j.z,j.k*bs(1,j.t*8,(j.life-j.t)*4,Ws(0,H0(j.x-m.position.x,j.z-m.position.z)-1.5)/4),void 0,void 0,j.r,j.r*.7,j.r*.4));Re.count=me,Re.visible=me>0,Re.instanceMatrix.needsUpdate=!0}let ae=[["sheepFine",10],["sheep",22],["sheepFar",26],["sheepDot",26]].map(([q,me])=>_(q,y,me)),Ne=_(T,Wn(t,.62),60),Ve=[0,0,0,0],Je=0;Ne.renderOrder=-3;let p=(q,me,j,te,{pitch:Ue=0,k:nt=1,squash:ye=0,fine:ft=!1,top:jt=0}={})=>{let Nt=H0(q-m.position.x,j-m.position.z),on=ft?0:Nt<36?1:Nt<105?2:3,Nn=ae[on];if(Ve[on]<Nn.instanceMatrix.count&&G(Nn,Ve[on]++,q,me,j,nt*(1+ye*.5),nt*(1-ye),nt*(1+ye*.5),Ue,te),jt||Je>=60||Nt>170)return;let zn=Ws(0,me)/An[1]*.7,Lt=(2.5+me*.12)*nt;G(Ne,Je++,q-An[0]*zn,.05,j-An[2]*zn,Lt,1,Lt)},We=19,Vt={said:0,next:0,moo:8};function Ge(q,me){Vt.next-=q,Vt.moo-=q,Vt.moo<0&&Y()&&(Vt.moo=14+ii()*14,Qf(.9+ii()*.25,.35+ii()*.3));let j=Y()?r.run:r.s,te=Y()&&!r.back?24:150,Ue=Math.ceil((j-(r.back?280:te))/We),nt=z0((j+(r.back?24:Y()?285:60))/We);for(let ye=Ue;ye<=nt&&ye<Ue+24;ye++){let ft=ye*We+6*z(ye,1),jt=ct.on?Vn(ft):0,Nt=jt?ye%2?1:-1:0,on=Nt&&jt<26?Nt:z(ye,2)<.5?-1:1,Nn=Nt*jt+on*(10.3+.7*z(ye,3));if(z(ye,5)<.22||kf(ft,Nn)||Y()&&ft>Cw-20)continue;let zn=Yn(ft)+Nn,Lt=Y()?a(ft):-ft,_n=ft-j,Fn=un(_n)<24&&(!Nt||Nt===ct.lane||!ct.lane),bn=Fn?Fo((24-un(_n))/8):0,Mi=me*8.5+ye*2,Ni=un(ln(Mi))*bn*.95,Ho=Do(-(l(r.run)+r.o-zn),-(-r.s-Lt)),fs=z(ye,4)*No;p(zn,Ni,Lt,fs+Do(ln(Ho-fs),Li(Ho-fs))*bn,{k:1.08,pitch:.16*Li(Mi)*bn,squash:.1*bn*(un(ln(Mi))<.25?1:-.4)}),Fn&&Vt.said!==ye&&Vt.next<0&&_n<16&&Y()&&(Vt.said=ye,Vt.next=6+ii()*6,Vs(.9+.35*z(ye,6),.5))}}let Ce=S("welcome",M),ot=A("welcome"),je=S("signpost",M),bt=A("signpost",1.25);je.scale.setScalar(1.25);function $e(q){if(Ce.visible=ot.visible=le(Rr),Ce.visible){let me=Yn(Rr),j=a(Rr),te=Fo((26-un(Rr-r.run))/10);Ce.position.set(me,0,j),ot.position.set(me,.06,j),[[-4.6,.5],[5.2,-.4]].forEach(([Ue,nt],ye)=>{let ft=q*8+ye*1.7;p(me+Ue,11.46+un(ln(ft))*.6*te,j,ai+nt,{k:.95,pitch:.12*Li(ft)*te,top:1})})}je.visible=bt.visible=le(ga),je.visible&&(je.position.set(Yn(ga),0,a(ga)),bt.position.set(Yn(ga),.06,a(ga)))}let D=["shed","shedFar","shedDot"].map(q=>{let me=S(q,M);return me.scale.setScalar(y1),me}),qt=A("shed",y1),rt={cut:!1,done:!1};function tn(q){let me=zi-r.run,j=le(zi),te=un(me)<62?0:un(me)<150?1:2;D.forEach((Ue,nt)=>{Ue.visible=j&&nt===te,Ue.position.set(Yn(zi),0,a(zi))}),qt.visible=j,qt.position.set(Yn(zi),.06,a(zi)),!(!j||!g())&&(!rt.cut&&me<11&&me>0&&(rt.cut=!0,f1()),rt.cut&&!rt.done&&me>-8&&ii()<q*26&&Se(1,l(r.run)+r.o+(ii()-.5)*3,1.2+ii()*2.4,a(r.run+2),1,2.4),!rt.done&&me<.5&&me>-20&&(rt.done=!0,r.tall||(o.wool(!0),o.party(1.5),o.count("woolly")),Se(24,l(r.run)+r.o,2,a(r.run),2.6,4.4,-r.speed*.6),Vs(.75,1)))}let re=8,Pe=1.15,ce=null,Oe=0;function P(q,me){let j=Y()?de(bl,26)||Z(bl):null;if(!j||!ct.on||un(j.at-r.run)>c()){ce=null;return}(!ce||ce.q!==j)&&(ce={q:j,how:null,wait:0,said:!1,crew:Array.from({length:re},(ye,ft)=>({i:ft,run:j.at-11+ft*3.1,o:-10.6-2.4*z(ft,1),y:0,t:-1,done:!1,yaw:0,paid:!1}))});let te=L(j)&&ct.lane&&g()&&!u.has(j),Ue=j.at-r.run;te&&Ue<74&&!ce.said&&(ce.said=!0,Vs(.8,.9),Vs(1.1,.7,.25)),te&&!ce.how&&(!B()&&Ue<30?R():r.speed<1.2&&Ue<22&&(ce.wait+=q,ce.wait>3.2&&(ce.how="shoo",u.add(j),jf(),o.count("shoo")))),ce.how==="leap"&&Ue<-16&&u.add(j);let nt=r.tall?7.6:5;for(let ye of ce.crew){let ft=F(j)-Yn(j.at),jt=()=>Yn(ye.run)+j.lane*Vn(ye.run)+ye.o,Nt=a(ye.run),on=ye.o,Nn=5.2,zn=0,Lt=0,_n=ai/2*.2*(ye.i%3-1),Fn=0;if(ye.t>=0){ye.t+=q/Pe;let bn=bs(1,ye.t);ye.o=V0(ye.from,ye.to,bn),ye.y=nt*4*bn*(1-bn),zn=.75*(.5-bn),_n=-ai/2,Lt=-.1,!ye.paid&&bn>.5&&(ye.paid=!0,ye.i%2&&o.treat(N.set(jt(),ye.y,Nt),1)),bn>=1&&(ye.t=-1,ye.y=0,ye.done=!0,ye.land=0,Hi())}else{ce.how==="leap"&&!ye.done?(on=-6.3,Nn=13,te&&ye.run-r.run<V()*Pe*.5+3.6&&ye.run>r.run-3&&(ye.t=0,ye.from=ye.o,ye.to=2*r.o-ye.o,Nl(),Vs(.9+ye.i*.07,.6),o.count("leaps"))):ce.how==="shoo"?(on=9.2+2*z(ye.i,2),Nn=6):ye.done?(on=Ws(ye.o,8.4+2*z(ye.i,2)),Nn=3):te&&Ue<66&&(on=(ye.i%3-1)*2.7+.8*z(ye.i,3));let bn=rr((on-ye.o)*6,-Nn,Nn);ye.o+=bn*q,Fn=bs(1,un(bn)/2),Fn>.2?_n=bn>0?-ai/2:ai/2:ye.done?_n=-ai/2+1.2*z(ye.i,4):_n=ai+.5*ln(ye.i*2),ye.y=un(ln(me*11+ye.i))*.42*Fn,zn=.1*ln(me*11+ye.i)*Fn,ye.land=(ye.land??9)+q,ye.land<.5&&(Lt=.22*Oo(-ye.land*8)*Li(ye.land*24))}ye.yaw+=Do(ln(_n-ye.yaw),Li(_n-ye.yaw))*Uo(12,q),p(jt(),ye.y,Nt,ye.yaw,{pitch:zn,squash:Lt,fine:ye.t>=0||un(ye.run-r.run)<9&&ce.how==="leap",k:1.12})}}let R=()=>{ce.how="leap",a1(),o.party(.9),o.count("whistle")},$=[0,1].map(()=>{let q=v(),me=v(q),j=S("rooLegs",y,me),te=S("rooTail",y,me);S("rooBody",y,me),j.position.set(0,1.1,.18),te.position.set(0,.95,.62),q.rotation.order="YXZ";let Ue=S(T,Wn(t,.66));return Ue.renderOrder=-3,{g:q,body:me,legs:j,tail:te,sh:Ue,q:null}}),pe=.56,_e=[],Be=()=>{_e=zx.filter(()=>ii()<.38).map(q=>({...q,side:ii()<.5?-1:1,early:1.75+ii()*.75,stops:ii()<.4}))};function Ze(q,me){let j=Y()?_e.filter(te=>ct.on&&un(te.at-r.run)<c()&&(te.at>r.run-40||r.back)).sort((te,Ue)=>un(te.at-r.run)-un(Ue.at-r.run)).slice(0,2):[];for(let te of $)if(!j.includes(te.q)){let Ue=j.find(nt=>!$.some(ye=>ye.q===nt));te.q=null,Ue&&Object.assign(te,{q:Ue,o:Ue.side*11.4,y:0,k:0,how:null,wait:0,yaw:-Ue.side*.6,hop:0,land:9,calm:0})}for(let te of $){if(te.g.visible=te.sh.visible=!!te.q,!te.q)continue;let Ue=te.q,nt=Ue.at-r.run,ye=nt/V(),ft=L(Ue)&&g()&&!u.has(Ue)&&(Ue.lane?!!ct.lane:!0),jt=0,Nt=.95,on=-Ue.side*.6+.3*ln(me*.7);ft&&!te.how&&ye<Ue.early&&nt>3&&(te.how="go",cs()),ft&&te.how==="go"&&Ue.stops&&!te.stopped&&un(te.o)<1.4&&te.hop===0&&nt>2&&(te.stopped=!0,te.how="stare"),te.how==="stare"&&(te.wait+=q,(te.wait>1.5||nt<-4)&&(te.how="go")),te.how&&(te.calm-=q,nt<-10&&u.add(Ue)),te.how==="go"?jt=6.4:te.how==="away"?(jt=8.6,Nt=1.7):te.how==="over"&&(jt=9.5,Nt=4.2);let Nn=te.dir||-Ue.side,zn=te.o*Nn>13.5;if(jt&&!zn){let fs=te.how==="over"?.95:te.how==="away"?.72:pe;te.hop+=q/fs,te.o+=Nn*jt*q,te.y=Nt*4*te.hop*(1-te.hop),on=Nn>0?-ai/2:ai/2,te.hop>=1&&(te.hop=0,te.y=0,te.land=0,un(nt)<40&&Nl(),te.how!=="go"&&(te.how="away"))}else te.hop>0?(te.hop=bs(1,te.hop+q/pe),te.y=Nt*4*te.hop*(1-te.hop),te.hop>=1&&(te.hop=0,te.land=0)):(te.y=0,te.how==="stare"?on=ai:zn&&(on=Nn>0?-2.4:2.4));let Lt=te.o-r.o;ft&&te.how&&te.how!=="away"&&te.how!=="over"&&!r.tall&&te.y<2&&nt>.5&&nt<4.4&&un(Lt)<1.95?(u.add(Ue),te.how="over",te.hop=.02,te.dir=Lt<0?-1:1,o.bump(),o.spill(),nr(.4),o.count("roo")):ft&&te.how&&nt<.4&&(u.add(Ue),o.count("rooPast")),te.land+=q,te.yaw+=Do(ln(on-te.yaw),Li(on-te.yaw))*Uo(10,q);let _n=te.hop,Fn=_n>0?ln(_n*ai):0,bn=.16*Oo(-te.land*7)*Li(te.land*22),Mi=F(Ue)+te.o,Ni=a(Ue.at);te.g.position.set(Mi,te.y,Ni),te.g.rotation.y=te.yaw,te.g.scale.set(1+bn*.5,1-bn,1+bn*.5),te.body.rotation.x=-.42*Fn+.03*ln(me*1.7),te.legs.rotation.x=_n>0?(_n<.6?-1*ln(_n/.6*ai*.5):V0(-1,.45,(_n-.6)/.4))+.42*Fn:0,te.tail.rotation.x=_n>0?-.45*Fn+.42*Fn:0;let Ho=te.y/An[1]*.7;te.sh.position.set(Mi-An[0]*Ho,.06,Ni-An[2]*Ho),te.sh.scale.set(2.9+te.y*.2,1,2.9+te.y*.2)}}let be=()=>ct.lane||1,Me=[],st=["bale","baleFar"].map(q=>{let me=kt(e[q]);return me.computeBoundingBox(),Me.push(me.boundingBox.max.y),_(me,M,3)}),xt=[0,1,2].map(q=>({k:q*.37,n:q,land:9})),O=!1;function we(q,me){let j=le(xa)&&ct.on,te=xa-r.run,Ue=un(te)>60?1:0;st.forEach((nt,ye)=>{nt.visible=j&&ye===Ue}),j&&(xt.forEach((nt,ye)=>{let ft=xa+(ye-1)*3.9,jt=be()*(Vn(ft)+8.5),Nt=Yn(ft)+jt,on=a(ft),Nn=2.6+.7*z(nt.n,2);nt.k+=q/(.92+.1*Nn),nt.land+=q,nt.k>=1&&(nt.k-=1,nt.n++,nt.land=0,un(te)<26&&!ye&&cs());let zn=Oo(-nt.land*7),Lt=Me[0]*(1-.26*zn*Li(nt.land*16))-.06+Nn*4*nt.k*(1-nt.k),_n=nt.n%2?No*Fo((nt.k-.12)/.76):0,Fn=be()*.9+.7*ln(nt.n*2.1+ye),bn=.95;G(st[Ue],ye,Nt,0,on,1.05*(1+.1*zn),1-.26*zn*Li(nt.land*16),1.05*(1+.1*zn),0,.5+ye*.4);let Mi=_n+.1*ln(nt.k*No),Ni=bn*ln(Mi);p(Nt-Ni*ln(Fn),Lt+bn-bn*Li(Mi),on-Ni*Li(Fn),Fn,{pitch:Mi,squash:nt.land<.4?.22*zn*Li(nt.land*22):0,k:1}),G(Ne,Je++,Nt,.05,on,3.1,1,3.1)}),st[Ue].instanceMatrix.needsUpdate=!0,!O&&g()&&te<3&&(O=!0,o.treat(N.set(F({at:xa,lane:ct.lane})+be()*8,4.5,a(xa)),2),o.party(1.1),Vs(1.15,.8),nr(.3),o.count("bales")))}let ze=v(),it=["cow","cowFar","cowDot"].map(q=>S(q,y,ze)),ut=[[0,.1,0],[.12,1.3,2.4],[-.1,.8,4.4]].flatMap(([q,me,j],te)=>["balloons","bunchFar"].map(Ue=>{let nt=S(Ue,y,ze);return nt.position.set(q,2.2,me-.5),nt.scale.setScalar(1.75),nt.rotation.y=j,nt.i=te,nt.far=Ue==="bunchFar",nt})),Ye=0;ze.rotation.order="YXZ";function Pt(q){let me=Sl-r.run;if(!(ze.visible=le(Sl)&&ct.on&&!!ct.lane))return;let te=Yn(Sl)+ct.lane*Vn(Sl)-7.4-rr(me,-40,110)*.1+.9*ln(q*.37),Ue=5.6+.6*ln(q*.8),nt=a(Sl),ye=un(me)<26?0:un(me)<80?1:2;it.forEach((ft,jt)=>{ft.visible=jt===ye}),ze.position.set(te,Ue,nt),ze.rotation.set(.1*ln(q*.9),-1.15+.25*ln(q*.31),.13*ln(q*.7));for(let ft of ut)ft.visible=ft.far===un(me)>34,ft.rotation.z=.06*ln(q*1.3+ft.i*2)-.08*ln(q*.7);G(Ne,Je++,te-An[0]*4,.05,nt-An[2]*4,4.6,1,4.6),g()&&me<48&&Ye<1&&(Ye=1,Qf(.85,.8)),g()&&me<5&&Ye<2&&(Ye=2,Qf(1.2,.9),o.treat(N.set(te,Ue+.6,nt),3),o.party(1.1),o.count("daisy"))}let Fe=v(),Xt=["","Far"],Tt=Xt.map(q=>S("tractor"+q,y,Fe)),Qe=v(Fe),ee=Xt.map(q=>S("cart"+q,y,Qe)),Ee=v(Fe),ve=Xt.map(q=>S("farmer"+q,y,Ee)),qe=1.28;Fe.rotation.order="YXZ",Qe.position.set(0,0,qe);for(let q of ee)q.position.z=-qe;Ee.position.set(0,.98,.62);let He=[[-.8,.8,.52,1.54],[.8,.8,.52,1.54],[-.66,.42,-1.32,.8],[.66,.42,-1.32,.8]].map(([q,me,j,te])=>{let Ue=S("wheel",y,Fe);return Ue.position.set(q,me,j),Ue.scale.setScalar(te),Ue.k=te,Ue}).concat([-.9,.9].map(q=>{let me=S("wheel",y,Qe);return me.position.set(q,.46,2.45-qe),me.scale.setScalar(.88),me.k=.88,me})),dt={run:Eo.from,v:0,next:0,left:7,rear:9,beat:0,roll:0,met:!1,bye:!1};function St(q,me){let j=dt,te=j.run-r.run;if(!(Fe.visible=le(j.run)&&ct.on&&!!ct.lane))return;let nt=g()&&r.stage==="go"&&te<34&&te>-6&&j.run<Eo.to-.3,ye=nt?rr(r.speed+(9.5-te)*.9,te>14?3.5:0,19):0;ye=bs(ye,(Eo.to-j.run)*1.3),j.v+=(ye-j.v)*Uo(ye>j.v?2.2:4,q),j.run+=Ws(0,j.v)*q,j.rear+=q;let ft=_n=>Yn(_n)+ct.lane*(Vn(_n)+Eo.off+.35*ln(_n*.16)),jt=ft(j.run),Nt=Do(-(ft(j.run+1.5)-ft(j.run-1.5)),3),on=bs(1,j.v/9),Nn=j.rear<1.3?.42*ln(bs(1,j.rear/1.3)*ai):0,zn=un(te)<34?0:1,Lt=un(ln(me*13))*.05*on+(j.v<1&&un(te)<30?.12*un(ln(me*6)):0);Fe.position.set(jt,.8*(1-Li(Nn))+.03*on*ln(me*29)-.02,a(j.run)),Fe.rotation.set(Nn,Nt,.03*on*ln(me*11)),Qe.rotation.x=-Nn+.02*on*ln(me*9),Qe.rotation.y=.5*(Do(-(ft(j.run-1.4)-ft(j.run-4.4)),3)-Nt),Ee.position.y=.98+Lt,Ee.rotation.y=j.v<1&&un(te)<30?.3*ln(me*1.4):0;for(let _n of[Tt,ee,ve])_n.forEach((Fn,bn)=>{Fn.visible=bn===zn});j.roll-=j.v*q;for(let _n of He)_n.visible=!zn,_n.rotation.x=j.roll/(.52*_n.k);for(let[_n,Fn]of[[0,4],[2.5,3.2]])G(Ne,Je++,jt-An[0]*.6+ln(Nt)*_n,.05,a(j.run)-An[2]*.6+Li(Nt)*_n,Fn,1,Fn*1.1);j.v>1&&un(te)<45&&(j.beat+=q*(5+j.v*.35),j.beat>=1&&(j.beat-=1,j.n=(j.n||0)+1,n1(j.n),j.n%4===0&&o.puffs(N.set(jt,0,a(j.run)+1),1))),nt&&(!j.met&&te<20&&(j.met=!0,R0(),Vs(1.1,.7,.5),o.count("tractor")),j.met&&!B()&&j.rear>9&&j.run>(Eo.from+Eo.to)/2&&!j.tooted&&Wt(),(j.next-=q)<0&&te<15&&j.left>0&&j.v>3&&(j.left--,j.next=.95,o.treat(N.set(jt+ln(Nt)*2.4,1.7,a(j.run)+2.4),1),eu(),o.count("spill2")))}let Wt=()=>{dt.tooted=!0,dt.rear=0,R0(),Vs(1.3,.8,.4),o.party(1.2),o.treat(N.set(l(dt.run),2.6,a(dt.run)),2),o.count("wheelie")},Qt=()=>$.find(q=>q.q&&L(q.q)&&g()&&!u.has(q.q)&&(q.how==="go"||q.how==="stare")&&q.q.at-r.run>3&&(q.q.at-r.run)/V()<1.9&&un(q.o)<6),Ot=v(),Bt=["bigBody","bigBodyFar"].map(q=>S(q,d,Ot)),Kt=v(Ot),Tn=[S("bigHead",d,Kt),S("bigEyes",y,Kt),S("bigLids",d,Kt),S("bigHeadFar",d,Kt)],J=S("bigTail",d,Ot),Te=A("bigBody");Kt.position.set(-10.8,14.6,1.6),J.position.set(9,14,0),Kt.rotation.order="YXZ";let Ae={shake:9,said:!1,tickle:!1};function ke(q,me){let j=bi.at-r.run,te=ct.on&&le(bi.at);if(Ot.visible=Te.visible=te,!te)return;let Ue=F(bi),nt=a(bi.at),ye=L(bi)&&ct.lane&&g()&&!u.has(bi),ft=Fo((26-un(j))/14)*(ct.lane===1?1:0);Ae.shake+=q;let jt=Oo(-Ae.shake*1.4)*ln(Ae.shake*17);Ot.position.set(Ue,0,nt),Ot.rotation.z=.022*jt,Ot.scale.set(1,1+.008*ln(me*1.2)+.02*jt,1),Te.position.set(Ue,.06,nt),Bt.forEach((bn,Mi)=>{bn.visible=un(j)>95==!!Mi}),Tn[0].visible=un(j)<=95,Tn[3].visible=!Tn[0].visible,ye&&j<62&&!Ae.said&&(Ae.said=!0,Vs(.42,1)),o.mateHead(N);let Nt=N.x-(Ue-10.8),on=N.y-14.6,Nn=N.z-(nt+1.6),zn=rr(Do(Nt,un(Nn)+6),-.85,1),Lt=rr(-Do(on,H0(Nt,Nn)),-.2,.62),_n=Uo(3.5,q);Kt.rotation.y+=((j>-4?zn:.2)-Kt.rotation.y)*_n,Kt.rotation.x+=((j>-4?Lt*V0(.5,1,ft):0)-Kt.rotation.x)*_n,Kt.rotation.z=.05*ln(me*1.1)+.05*jt;let Fn=ln(me*.8)>.985||Ae.shake<.9;if(Tn[1].visible=!Fn,Tn[2].visible=Fn,J.rotation.z=(.1+.32*Oo(-Ae.shake*.6))*ln(me*(Ae.shake<4?11:3)),ye&&j<.4){u.add(bi);let bn=Ae.tickle||!B();Ae.shake=bn?0:2,bn?(o.treat(N.set(l(r.run)+r.o,6.6,a(r.run)-1),4),o.party(1.6),nr(),Vs(.5,1,.35),Se(14,l(r.run)+r.o,6.6,a(r.run+1),4,1.6,-r.speed*.7),o.count("tickle")):(Vs(.42,.8),o.count("under"))}}let at=14.6,pt=15,At=8.75,nn=.42,Le=6.4,xe=S("swing",f),C=S("bigRotor",f),H=S("dish",f),se=A("swing"),ie=S(T,Wn(t,.7));C.rotation.order="YXZ",ie.renderOrder=-3;let ue=[55,115,180,245,305],et=_(s.coin,b,ue.length),Ie={q:null,a:0,t:-1,got:0};function Xe(q,me){let j=Y()?de(wo,60)||Z(wo):null,te=!!j&&ct.on&&un(j.at-r.run)<c();for(let Fn of[xe,C,H,se,ie,et])Fn.visible=te;if(!te){Ie.q=null,r.fly=null;return}Ie.q!==j&&(Ie={q:j,a:ct.lane?0:1,t:-1,got:0});let Ue=F(j),nt=a(j.at),ye=ks(j.at,j.lane*Vn(j.at)),ft=j.at-r.run,jt=tt(j),Nt=null;if(Ie.t>=0){let Fn=Ie.a;Ie.t+=q;let bn=bs(1,Ie.t/Le);for(Ie.a=No*(bn-.85*ln(No*bn)/No),Fn<.35&&Ie.a>=.35&&Dl(),Fn<ai&&Ie.a>=ai&&(Ll(),o.party(1.6));Ie.got<ue.length&&Ie.a>ue[Ie.got]*ai/180;){let Mi=ue[Ie.got++]*ai/180;o.treat(N.set(Ue,ye+pt-(at-4.6)*Li(Mi),nt-(at-4.6)*ln(Mi)),1)}bn>=1&&(Ie.t=-1,Ie.a=0,Ie.done=!0,u.add(j),Hi(),o.count("ride"))}else jt?(Ie.a+=(.035*ln(me*1.4)*Fo((un(ft)-9)/6)-Ie.a)*Uo(2.5,q),ft<.14&&ft>-2&&un(Ie.a)<.05&&(Ie.t=0,Pl(),o.party(1.2))):ct.lane!==j.lane?Ie.a=(Ie.a+q*.45)%No:(ft<-5.5||ft>9||!Ie.done)&&(Ie.a+=(ai-Ie.a)*Uo(1.8,q));let on=Ie.a,Nn=Ue,zn=ye+pt-at*Li(on),Lt=nt-at*ln(on);xe.position.set(Ue-At,ye,nt),xe.rotation.y=ai/2,C.position.set(Ue-At+6,ye+pt,nt),C.rotation.set(0,ai/2,ai+on),H.position.set(Nn,zn,Lt),H.rotation.set(.04*ln(me*2.3),on,.05*ln(me*1.7)*(Ie.t>=0?1:.3)),se.position.set(Ue-At,.06,nt);let _n=zn-ye-.4;ie.position.set(Nn-An[0]*_n*.35,.07,Lt-An[2]*_n*.35),ie.scale.set(7.2+_n*.05,1,7.2+_n*.05),et.visible=!u.has(j)&&ct.lane===j.lane&&!r.tall,ue.forEach((Fn,bn)=>{let Mi=Fn*ai/180,Ni=bn<Ie.got;G(et,bn,Ue,ye+pt-(at-4.6)*Li(Mi),nt-(at-4.6)*ln(Mi),Ni?0:1.1,void 0,void 0,0,me*2+bn)}),et.instanceMatrix.needsUpdate=!0,L(j)&&ct.lane&&(Ie.t>=0||Ie.done||jt)&&un(ft)<6&&(Nt={y:Ie.t>=0?at*(1-Li(on))+nn:nn*Fo((4.9-un(ft))/1.3),z:Ie.t>=0?-at*ln(on):0,on:Ie.t>=0}),r.fly=Nt}let tt=q=>L(q)&&!!ct.lane&&g()&&!r.tall&&!u.has(q)&&r.stage==="go",gt=v(),Dt=[[-1.1,.9,1],[1.2,.5,.85],[.1,-.6,1.1],[.2,1.9,.7]].map(([q,me,j])=>{let te=S("curl",lt({lump:.4,freq:.6,round:!0,glow:.16,stiff:!0}),gt);return te.position.set(q,me,0),te.scale.setScalar(j),te}),Yt=S(T,Wn(t,.7));Yt.renderOrder=-3,Yt.position.y=.07;let yt=S(s.hatBush,y),zt={t:9},fn=null,dn=0;function xn(q,me){if(yt.visible=zt.t<2,yt.visible){let ye=zt.t+=q,ft=bs(1,ye/1.7);yt.position.set(zt.x+zt.s*4.5*ft,zt.y+5.5*ye-2.2*ye*ye,zt.z+(4+9*ye)*ye),yt.rotation.set(ye*5,ye*7,ye*3),yt.scale.setScalar(bs(1,(2-ye)*4))}let j=o.sky().wind||0,te=Y()&&ct.on&&ct.lane?de(x0,24):null,Ue=te&&un(te.at-r.run)<100?fn&&fn.q===te?fn:fn={q:te,big:0,n:0,how:null,held:!1,lock:null,t:0}:fn=null,nt=j*(.42+.2*ln(me*1.3)+.12*ln(me*3.1))-.05*ln(me*.9);if(gt.visible=Yt.visible=!1,Ue){let ye=(te.at-r.run)/V();if(g()&&!Ue.how&&!u.has(te)){if(ye<3.6&&Ue.n<1&&(Ue.n=1,Ue.big=.55,D0(.5,2.6)),ye<1.6&&Ue.n===1&&(Ue.n=2,Ue.big=1.7,Ue.t=0,Ue.lock=rr(r.o+r.vo*.15,-6,6),D0(1,2)),Ue.n===2&&ye<.02){u.add(te),o.mateHead(N);let jt=un(r.o-Ue.lock)<2.9;o.woolly()&&(o.wool(!1),Se(46,l(r.run)+r.o,2,a(r.run),3.2,4.6,9),eu(),o.count("fleeced")),Ue.how=r.tall?"pass":Ue.held?"held":jt?"blown":"miss",Ue.how==="held"?(o.treat(N.setY(N.y+.8),3),o.party(1.2),nr(),o.count("held")):Ue.how==="blown"?(r.shock=1.3,o.slow(5.5,.9),io(),r.hat&&(yt.geometry=s[r.hat],Object.assign(zt,{t:0,x:N.x,y:N.y,z:N.z,s:r.o>0?-1:1}),r.hat=null,r.lost=!0,o.count("hat"))):o.count("miss")}}else Ue.how||(Ue.n=0,Ue.big=0);if(Ue.n===2){Ue.t+=q,Ue.big=1.7*Oo(-Ws(0,Ue.t-1.7)*2.2),Ue.t<2.2&&ii()<q*14&&Se(1,l(r.run+20+ii()*20)+(ii()-.5)*22,1+ii()*4,a(r.run+24+ii()*14),1,1.2,26+ii()*10);let jt=Ue.how?Ue.d0=(Ue.d0??0)-q*34:ye*(V()+22);gt.visible=Yt.visible=jt>-22&&jt<60;let Nt=r.run+jt,on=bs(1,Ue.t*5);gt.position.set(l(Nt)+Ue.lock,1.75+.15*ln(me*17),a(Nt)),gt.scale.setScalar(1.3*on),Dt.forEach((Nn,zn)=>{Nn.rotation.z=-me*(9+zn*2)+zn}),Yt.position.x=gt.position.x,Yt.position.z=gt.position.z,Yt.scale.set(5*on,1,3.4*on),ii()<q*20&&Se(1,gt.position.x,1.6,gt.position.z,3,2,18)}nt=Ws(nt,Ue.big*(1+.12*ln(me*11)))}dn+=(nt-dn)*Uo(nt>dn?5:2.2,q),Rt.uHeave.value.set(0,0,0,dn),o.mills(rr(Ws(j*.7,dn*.8),0,1.4)),tu(Y()?rr(j*.6+(Ue?Ue.big*.35:0),0,1):0)}let ei=null;function It(){let q=Hx.find(me=>r.run>me+2&&r.run<me+7);q&&q!==ei&&ct.lane===-1&&g()&&r.stage==="go"&&r.speed>6&&r.y<.05&&(ei=q,o.hop(4.4),cs(),o.party(.7),o.count("hop"))}function ui(){if(!g()||r.stage!=="go"||!B())return null;if(ce&&!ce.how&&L(ce.q)&&ct.lane&&!u.has(ce.q)){let q=ce.q.at-r.run;if(q<44&&q>8)return{kind:"whistle"}}if(dt.met&&!dt.tooted&&dt.v>3&&un(dt.run-r.run)<16)return{kind:"toot"};if(Qt())return{kind:"horn"};if(!Ae.tickle&&L(bi)&&ct.lane&&!u.has(bi)){let q=(bi.at-r.run)/V();if(q<1.9&&q>.1)return{kind:"tickle",tb:q}}return fn&&!fn.how&&!fn.held&&fn.n>0&&!r.tall&&!u.has(fn.q)?{kind:"hold"}:null}function Mt(){let q=ui();if(!q)return!1;if(o.count("fed"),q.kind==="whistle")R();else if(q.kind==="toot")jf(),Wt();else if(q.kind==="horn"){let me=Qt();u.add(me.q),me.how="over",me.hop=Ws(me.hop,.02),me.dir=me.o-r.o<0?-1:1,jf(),o.party(1),o.treat(N.set(F(me.q)+me.o,2.4,a(me.q.at)),2),o.count("toot")}else q.kind==="tickle"?(Ae.tickle=!0,o.leap(Ws(.1,q.tb))):(fn.held=!0,Ea());return q.kind}let en=()=>Ie.t>=0,rn={on:!1,p:nu(),l:nu()};return{root:x,meal:ui,press:Mt,step(q,me){Ve.fill(0),Je=0,$e(me),tn(q),P(q,me),Ze(q,me),we(q,me),Pt(me),St(q,me),ke(q,me),Xe(q,me),xn(q,me),It(),Ge(q,me),ge(q),ae.forEach((j,te)=>{j.count=Ve[te],j.visible=Ve[te]>0,j.instanceMatrix.needsUpdate=!0}),Ne.count=Je,Ne.visible=Je>0,Ne.instanceMatrix.needsUpdate=!0},fresh(){x.visible=r.place===3,ce=fn=ei=null,Be();for(let q of $)q.q=null;O=!1,Ye=0,dt={run:Eo.from,v:0,next:0,left:7,rear:9.5,beat:0,roll:0,met:!1},Ae={shake:9,said:!1,tickle:!1},Ie={q:null,a:0,t:-1,got:0},rt={cut:!1,done:!1},zt.t=9,yt.visible=!1,dn=0,r.fly=null,o.wool(!1);for(let q of K)q.t=9;r.place===3?Rt.uHeave.value.set(0,0,0,0):tu(0)},shift(q){for(let me of K)me.z+=q;zt.z+=q},five:0,get holding(){return!!fn&&fn.held&&!fn.how},get tied(){return en()||!!Ie.q&&tt(Ie.q)&&un(Ie.q.at-r.run)<9},speed(q){if(en())return 0;let me=j=>{let te=j-r.run;te>-2&&(q=bs(q,Ws(te*1.5,te<.12?0:.8)))};if(Ie.q&&tt(Ie.q)&&me(un(Ie.a)<.12||Ie.q.at-r.run<6?Ie.q.at:Ie.q.at-9),ce&&L(ce.q)&&ct.lane&&g()){let j=ce.q.at-r.run;!ce.how&&!u.has(ce.q)&&j<60?me(ce.q.at-17):ce.how==="leap"&&j<20&&j>-14?q=bs(q,7.2):ce.how==="shoo"&&j>4&&ce.crew.some(te=>te.o<5)&&(q=bs(q,1.5))}return q},edge(q,me,j){if(j(Rr,2,5.4),j(zi,8,3.3),me===ct.lane&&(j(xa,7,5.4),j(dt.run,4,5)),ct.lane===1&&j(bi.at,8,3.8),ct.lane===-1)for(let te of wo)me<0&&j(te.at,5,4.4);return q},inner(q){let me=Vn(r.run);return ct.lane&&q===-ct.lane&&me>.8?rr(me-7,1.4,8.8):8.8},drift(q){return Ie.q&&tt(Ie.q)&&Ie.q.at-r.run<24?0:r.run>zi-20&&r.run<zi+10?rr(q,-2.6,2.6):q},wander(q){return q*.8},gaze(q){let me=ce&&ce.how==="leap"&&ce.q.at+12>r.run||Y()&&ct.lane===1&&!r.back&&r.run>bi.at-75&&r.run<bi.at-6;return Oe+=((me?1:0)-Oe)*Uo(2,q),Oe},low(){return Fo((r.run-zi+12)/8)*Fo((zi+24-r.run)/8)},busy(q,me){return un(q-zi)<16||[bi,...bl,...x0].some(j=>j.lane===me&&q>j.at-46&&q<j.at+18)||_e.some(j=>(j.lane||0)===me&&q>j.at-24&&q<j.at+8)},tight(q,me){return un(q-zi)<11||un(q-Rr)<3||[bi,...wo].some(j=>j.lane===me&&un(q-j.at)<11)||bl.some(j=>j.lane===me&&q>j.at-18&&q<j.at+17)},camera(q,me){if(!en()&&!(rn.on&&Ie.done&&Ie.q.at-r.run>-3))return rn.on=!1,!1;rn.on=!0;let j=r.fly||{y:0,z:0},te=F(Ie.q),Ue=a(Ie.q.at);return q.set(te+18.5,5.4+.62*j.y,Ue+15.5+.35*j.z),me.set(te-1.5,2.6+.8*j.y,Ue-1+.7*j.z),!0},showAll(q){for(let me of x.children)me.visible=q;if(q){x.visible=!0;for(let me of[...ae,Ne,Re,et])me.count=1}},test:{roos:$,get leaps(){return _e},set leaps(q){_e=q},get mob(){return ce},get huge(){return Ae},get wheel(){return Ie},get blow(){return fn},get shorn(){return rt},get air(){return dn}}}}var fi=cn*2+Ls,Ia=[{at:ca,side:-1},{at:ca+cn,side:1}],ko=[{at:gs,sharks:1},{at:gs+cn,sharks:2}],W0=[{at:So},{at:So+cn}],Ol=i=>i.place===3?Yc.filter(e=>!e.lane||e.lane===ct.lane):W0,su=i=>i.place?[]:ko,_1=fi-8.5,td=1.7,b1=1,Iw=8.5,iu=2.5,S1=5,{min:Or,max:Si,abs:gi,sin:sn,cos:Ca,exp:E1,atan2:Pw,asin:Lw,floor:nd,PI:Ai,random:Ss,sign:Dw}=Math,Di=(i,e,t)=>i<e?e:i>t?t:i,Bo=(i,e,t)=>i+(e-i)*t,Br=(i,e)=>1-E1(-i*e),Ms=i=>(i=Di(i,0,1),i*i*(3-2*i)),xi=(i=0,e=0,t=0)=>new fe(i,e,t),M1=[[Ia[0],{...Ia[0],at:ca-cn}],[ko[0],{...ko[0],at:gs-cn}]],w1=(i,e,t)=>i<e&&i>-t,Fl=()=>Rt.uMist.value?la+12:290;function T1({scene:i,M:e,geo:t,bigShadow:n,greenShadow:s,wildShadow:r,farmShadow:o,blob:l,G:a,ptr:c,camera:m,act:g}){let u=(J,Te,Ae)=>{let ke=new mt(t[J]||(t[J]=kt(e[J])),Te);return ke.frustumCulled=!1,Ae.add(ke),ke},x=(J,Te=1,Ae=Pc,ke=n,at=2)=>{let pt=Ae[J]*Te,At=new hi(pt*2,pt*2,6,6),nn=Object.keys(Ae).indexOf(J),Le=At.attributes.uv;At.rotateX(-Ai/2);for(let C=0;C<Le.count;C++)Le.setXY(C,(nn%4+Le.getX(C))/4,(at-1-nd(nn/4)+Le.getY(C))/at);let xe=new mt(At,Wn(ke,.66));return xe.position.y=.06,xe.renderOrder=-4,xe.frustumCulled=!1,i.add(xe),xe},y=(J,Te)=>a.back?J.findLast(Ae=>Ae.at<a.run+Te):J.find(Ae=>a.run<Ae.at+Te),M=J=>gi(J.at-a.run)<Fl(),d=()=>a.f>0&&!(a.turn>0),f=new Set,b=J=>mn(a.s+J-a.run),S=J=>-(a.s+J-a.run),v=J=>J.lane&&ct.on?aa(J.at,J.lane):b(J.at),T=()=>a.place===3?Ee:ee,_=lt({lump:.5,freq:.2,round:!0}),h=lt({lump:.4,freq:.6,round:!0}),E=(J,Te,Ae,ke,at,pt,At)=>{let nn=new Et,Le=new Et,xe=[xi(),xi(),xi(),xi()];i.add(nn),u(J,_,nn),u(Te,lt({lump:.5,freq:.2,round:!0,neck:xe}),nn),Le.rotation.order="YXZ",Le.scale.setScalar(pt),nn.add(Le),u(Ae,h,Le);let C=u(ke,h,Le),H=u("hatBush",h,Le);return C.position.set(...at),H.visible=!1,{root:nn,head:Le,jaw:C,snack:H,bend:xe,shades:At}},A=x("snapPot",1,Rf,s,4),I=[E("dinoBody","dinoNeck","dinoHead","dinoJaw",[0,-.08,0],1,[x("dinoLeft"),x("dinoRight")]),E("snapPot","snapStalk","snapHead","snapJaw",[0,-.04,-.1],1.18,[A,A])],k=new hi(1,1);k.rotateX(-Ai/2);let X=new mt(k,Wn(l,.85));X.renderOrder=-3,X.frustumCulled=!1,i.add(X);let U=xi(),W=xi(),N=xi(),B=xi(),z=xi(),G=null;function F(J,Te){if(a.place>1){for(let en of I){en.root.visible=!1;for(let rn of en.shades)rn.visible=!1}X.visible=!1,G=null;return}let Ae=a.place===1,ke=I[a.place],at=ke.root,pt=ke.head,{jaw:At,snack:nn,bend:Le}=ke,xe=I[1-a.place];xe.root.visible=!1;for(let en of xe.shades)en.visible=!1;let C=a.mode==="title",H=C?M1[0].find(en=>w1(en.at-a.run,80,Fl())):y(Ia,34);at.visible=!!H&&M(H);let se=!C&&!a.tall&&d()&&!(H&&f.has(H));if(ke.shades.forEach((en,rn)=>{en.visible=at.visible&&(Ae||(H.side<0?rn===0:rn===1))}),X.visible=at.visible,!at.visible){G=null;return}let ie=H.side,ue=b(H.at)+ie*10.6,et=S(H.at+2.6),Ie=b(H.at);(!G||G.d!==H)&&(G={d:H,t:99,how:null,lock:null},U.set(Ie+ie*6.5,7.2,S(H.at-1)),nn.visible=!1),at.position.set(ue,Ae?0:.06*sn(Te*1.7),et),at.rotation.y=fx[ie>0?0:1],ke.shades.forEach(en=>{en.position.x=ue,en.position.z=et});let Xe=(H.at+1.3-a.run)/Si(a.speed,4);g.mateHead(z);let tt=3,gt=Ae?.16+.14*Si(0,sn(Te*2.2)):.08+.05*sn(Te*2),Dt=Ae?.1*sn(Te*1.6):0;if(W.set(Ie+ie*(6.2+.7*sn(Te*.9)),7.1+.35*sn(Te*1.3),S(H.at-1)),N.copy(z),!C&&a.bot.up&&Xe<.45&&Xe>-.5&&!G.high&&(G.high=!0,g.five(ie),g.treat(U,3),g.party(1.2),g.count("high5")),!C&&a.tall){let en=Ms((26-(H.at-a.run))/14)*Ms((a.run-H.at+24)/6+1);Xe<2.6&&!G.said&&(G.said=!0,(Ae?Ea:w0)()),N.set(b(a.run+3)+a.o,4,S(a.run+3)),W.lerp(B.set(Ie+ie*Si(4.4,ie*a.o+2.6),4.9+.25*sn(Te*5),S(H.at-1)),en),tt=4.5,gt+=.3*en*gi(sn(Te*6)),Dt=.12*en*sn(Te*7)}else if(!se&&!G.how)G.lock=null,G.said=!1,!C&&gi(H.at-a.run)<30&&(gt+=.12*Si(0,sn(Te*5)),Dt+=.1*sn(Te*3));else if(!G.how){let en=rn=>ie*Di(ie*rn,0,4.5);if(Xe<2.7&&Xe>.72)G.said||(G.said=!0,(Ae?Ea:w0)()),W.set(Ie+en(a.o)+ie*.5,5.3+.2*sn(Te*6),S(H.at-.6)),tt=4.5,gt=.35+.15*sn(Te*7);else if(Xe<=.72){G.lock===null&&(G.lock=en(a.o+a.vo*.12),G.rear=0),G.rear+=J,gt=.85;let rn=gi(a.o-G.lock),q=Ae&&a.hat?rn<2.9?"hat":"miss":rn<1.3?"hit":rn<2.9&&a.hat?"hat":"miss";Xe>.42?(W.set(Ie+G.lock+ie*.8,6.4,S(H.at-.2)),tt=9):(tt=13,Xe>.14||q==="miss"?W.set(Ie+G.lock,q==="miss"?1.9:4.6,S(H.at)-.5):(W.copy(z),W.x+=ie*.5,W.y+=q==="hat"?1.75:2,W.z-=.7),N.set(W.x,W.y-3,W.z+1.2)),q==="hat"&&Xe<.26&&U.lerp(B.copy(z).add(L[a.place]),Ms(1-Xe/.26)),Xe<.09&&q==="hat"&&(gt=.1),Xe<=0&&Y(H,q)}}if(G.how){G.t+=J;let en=G.t;if(G.how==="hat"&&en<2.3){W.set(Ie+ie*Bo(1.5,3.2,Ms(en)),Bo(4.2,5.4,Ms(en*1.4)),S(Or(H.at+5.5,a.run+1.5+en*1.6))),tt=6,N.copy(m.position),gt=en<.35?.1:.25+.25*sn(en*20),Dt=.12*sn(en*10);let rn=en<1.6?1-nd(Si(0,en-.4)/.32)*.16:Si(0,1-(en-1.6)*5);nn.visible=rn>.02,nn.scale.setScalar(Si(rn,.01));let q=-1.15+.2*sn(en*20),me=.8*rn;nn.position.set(0,-.2-me*Ca(q),-1.75-.35*rn-me*sn(q)),nn.rotation.set(q,0,0)}else if(G.how==="fed"&&en<3.6){let rn=en-G.wait;W.set(Ie+ie*4.2,5.1+(rn>0?.25*sn(rn*9):0),S(H.at+.4)),tt=7,N.copy(rn<0&&He?He.p:z),gt=rn<0?.95:rn<.18?.06:rn<2?.22+.24*sn(rn*20):.16,Dt=rn>2?.22*sn(rn*10):.06*sn(rn*10),rn>=0&&!G.ate&&(G.ate=!0,g.treat(U,3),g.party(1.2));let q=rn<0?0:1-nd(Si(0,rn-.25)/.36)*.24;nn.visible=q>.05,nn.scale.setScalar(Si(q,.01)*1.05),nn.position.set(0,-.14,-1.42),nn.rotation.set(.1,0,.1*sn(rn*20))}else G.how==="miss"&&en<1.2?(W.set(Ie+G.lock+ie*.4*Ms(en*2),en<.45?1.8:3.4,S(H.at)-.5),tt=8,N.set(W.x,en<.45?-1.5:1.5,W.z+2),Dt=en>.45?.5*sn(en*24):0,gt=.05+(en>.45?.2:0)):G.how==="hit"&&en<1.2?(W.set(Ie+ie*3,5.6,S(H.at+2)),tt=7,gt=.2+.2*gi(sn(en*14))):nn.visible=!1}U.lerp(W,Br(tt,J)),U.y=Si(U.y,.7),at.updateMatrixWorld(),B.copy(U),at.worldToLocal(B),pt.position.copy(B);let Yt=B.x,yt=B.y,zt=B.z;B.copy(N),at.worldToLocal(B),B.x-=Yt,B.y-=yt,B.z-=zt,B.normalize();let fn=Di(Pw(-B.x,-B.z),-1.5,1.5)*.8,dn=Di(Lw(Di(B.y,-1,1)),-1.2,.4),xn=Br(10,J);pt.rotation.y+=(fn+Dt-pt.rotation.y)*xn,pt.rotation.x+=(dn-pt.rotation.x)*xn,pt.rotation.z=Dt*.6,At.rotation.x+=(-gt-At.rotation.x)*Br(22,J),Le[0].set(0,Ae?2.7:3.55,Ae?0:.1),Le[3].set(Yt,yt,zt);let ei=pt.rotation.y,It=pt.rotation.x;Le[2].set(Yt+sn(ei)*2.2*Ca(It),yt+Si(.5,-sn(It)*2.4+.5),zt+Ca(ei)*2.2*Ca(It)),Ae?Le[1].set(Yt*.05+.35*sn(Te*1.3),7.2,zt*.05):Le[1].set(Yt*.12,Si(6.6,Bo(6.6,yt+.6,.35)),-2.9);let ui=U.y/An[1]*.6,Mt=Di(3.8-U.y*.2,1.8,3.6);X.position.set(U.x-An[0]*ui,.07,U.z-An[2]*ui),X.scale.set(Mt,1,Mt)}let L=[xi(0,1.75,-.7),xi(0,1.75,-.7)];function Y(J,Te){f.add(J),G.how=Te,G.t=0,E0(),Te==="hat"?(I[a.place].snack.geometry=t[a.hat],a.hat=null,a.lost=!0,a.shock=2,g.slow(2.6,1.9),T0(),g.count("hat")):Te==="hit"?(g.hop(5),a.shock=1.2,g.slow(6,.7),g.spill(),g.count("hit")):(g.puffs(B.set(b(J.at)+G.lock,.3,S(J.at)),9),Hi(),g.count("miss"))}let de=-3.4,Z=lt({lump:.6,freq:.5,round:!0}),V=lt({lump:.5,freq:.35,round:!0}),le=[0,1].map(()=>{let J=new Et;u("shark",V,J),i.add(J);let Te=u("foam",Z,i);return J.rotation.order="YXZ",{g:J,f:Te,o:4,dir:1,y:de,vy:0,v:0,turn:-Ai/2,pitch:0,froth:0,duck:null,duckT:0}}),he=2.25,Re=1.75,K=.02,Se=-.16,ge=null,ae=new Set;function Ne(J,Te){if(a.place){for(let Le of le)Le.g.visible&&(Le.g.visible=Le.f.visible=!1,Le.y=de,Le.vy=Le.froth=Le.pitch=0,Le.duck=null);return!1}let Ae=a.mode==="title",ke=Ae?M1[1].find(Le=>w1(Le.at-a.run,100,170)):y(ko,26),at=ko.indexOf(ke),pt=ke&&gi(ke.at-a.run)<100,At=ke&&f.has(ke)?ke.side||1:0,nn=!1;if(le.forEach((Le,xe)=>{if(Le.g.visible=!!pt&&xe<ke.sharks,Le.f.visible=Le.g.visible,!Le.g.visible){Le.y=de,Le.vy=Le.froth=Le.pitch=0,Le.duck=null;return}let C=ke.sharks>1?xe?1.7:-5.6:-5.2,H=ke.sharks>1?xe?5.6:-1.7:5.2,se=(ke.at-a.run)*a.f,ie=ge&&ge.k===Le,ue=Bo(C,H,.5+.5*sn(Te*.8+xe*2.2)),et=3.4;se<-3&&(ue=Di(ue,C,H)),At?(ue=At*(ke.sharks>1&&At>0==(xe===0)?5.2:7.9),et=7.5):!Ae&&se<40&&se>-1&&(a.mode==="collect"?ue=a.plan.cut===at&&xe===0?Di(a.o,C,H):ke.sharks>1?xe?H:C:a.dodge>0?C+1:H-1:(ue=Di(a.o,C,H),et=ke.sharks>1?2:2.4));let Ie=Di((ue-Le.o)*3,-et,et);Le.v+=(Ie-Le.v)*Br(5,J),ie||(Le.o+=Le.v*J),gi(Le.v)>.7&&(Le.dir=Dw(Le.v)),!Ae&&!Le.duck&&!(At&&gi(Le.o-a.o)>2.7)&&se>-2&&(se<9||(se-2.6)/Si(a.speed,4)<1.15)?(Le.duck=ke,Le.duckT=0):Le.duck&&(Le.duck!==ke||se<-12||At&&gi(Le.o-a.o)>3.2)&&(Le.duck=null);let Xe=ke.at,tt=0,gt=Le.y;if(ie){let dn=ge.t;tt=Ms((dn-.12)/.6)*(1-Ms((dn-1.6)/.55)),Le.y=Bo(de,Se+.05*sn(dn*21),tt),Le.vy=0,Xe=a.run+K,Le.dir=1,Le.turn=-Ai/2,Le.v=0,Le.o=a.o-.2+.45*tt*sn(dn*10.5)}else{let dn=Le.duckT;Le.duck&&(Le.duckT+=J);let xn=Le.duck?dn<.18?-.6:de:At?-1+.8*gi(sn(Te*5+xe*1.4)):-1.45+.65*sn(Te*3.2+xe*2.6);Le.vy+=((xn-Le.y)*42-13*Le.vy)*J,Le.y+=Le.vy*J}let Dt=-2.75,Yt=b(Xe)+Le.o;(gt-Dt)*(Le.y-Dt)<0&&g.drops(B.set(Yt,.2,S(Xe)),9,2.4),Le.pitch+=(Di((Le.y-gt)/Si(J,.001)*.1,-.55,.4)+tt*(.07+.045*sn(ge?ge.t*10.5+1.2:0))-Le.pitch)*Br(9,J);let yt=Le.dir>0?-Ai/2:Ai/2;Le.turn+=Di((yt-Le.turn)*6,-4.5,4.5)*J,Le.g.position.set(Yt,Le.y,S(Xe)),Le.g.rotation.set(Le.pitch,Le.turn+(ie?0:.12*sn(Te*7+xe)),ie?0:.08*sn(Te*3.1));let zt=ie?tt>.1?1:0:Le.duck?Le.duckT<.3?1.15:se>4.5?.55:0:1;Le.froth+=(zt-Le.froth)*Br(ie?7:9,J);let fn=Le.froth;if(Le.f.visible=fn>.02,Le.f.position.set(Yt,.06,S(Xe)),Le.f.rotation.y=Le.turn,Le.f.scale.set(fn*(1+.08*sn(Te*9)),fn*(1+.25*sn(Te*7+xe)),fn*(1+.05*sn(Te*8+1))),Le.drip=(Le.drip||0)-J,Le.drip<0&&Le.y>-2.2&&(Le.drip=.07,g.drops(B.set(Yt+(Ss()-.5)*1.4,.15,S(Xe)+(Ss()-.5)*.5),1,1.6,!0)),!Ae&&!ge&&!ae.has(at)&&d()&&a.run>=ke.at-.25&&xe===ke.sharks-1){ae.add(at);let dn=!At&&a.run<ke.at+3&&le.slice(0,ke.sharks).find(xn=>gi(xn.o-a.o)<1.65);dn&&!a.tall?(ge={k:dn,t:0},A0(),g.slow(1.3,2.4),a.shock=2.6,g.count("cut")):g.count("swim")}}),ke&&gi(ke.at-a.run)<10&&(nn=!0),ge){let Le=ge.t;ge.t+=J;let xe=ge.t;for(let C of[.65,1.1,1.55])Le<C&&xe>=C&&A0();Le<.7&&xe>=.7&&g.spill(),Le<he&&xe>=he&&Il(),a.gap=xe<he?Re*Ms((xe-.02)/.3)+.03*sn(xe*40):Re*(1-Ms((xe-he)/.16))-.14*sn(Di((xe-he-.16)/.3,0,1)*Ai),Le<he+.16&&xe>=he+.16&&(g.hop(3.6),g.drops(B.set(b(a.run)+a.o,.3,S(a.run)),14,4)),xe>he+.6&&(ge=null,a.gap=0)}return nn}let Ve=new Et;i.add(Ve),u("stall",lt({lump:.45,freq:.4,round:!0}),Ve).scale.setScalar(b1);let Je=x("stall",b1),p=1.382,We=-.16,Vt=new WeakMap,Ge=["hatBush","hatCow"],Ce=(J,Te)=>{if(Vt.has(J))return Vt.get(J);let Ae=J.attributes.position,ke=Ca(We),at=sn(We),pt=9,At=-9,nn=0;for(let xe of new Set(J.index.array)){let C=Ae.getX(xe),H=Ae.getY(xe),se=Ae.getZ(xe);if(At=Si(At,H),nn=Si(nn,gi(C),gi(se)),!(Te&&Math.hypot(C,se)<.62))for(let ie of[Ai-.2,Ai,Ai+.2])pt=Or(pt,H*ke-(se*Ca(ie)-C*sn(ie))*at)}let Le={low:pt,wide:nn,mid:(pt+At)/2,up:Di(.98-(At-pt),.05,.3)};return Vt.set(J,Le),Le},ot=new WeakMap,je=J=>{let Te=t[J];if(J!=="hatPirate")return Te;if(ot.has(Te))return ot.get(Te);let Ae=Te.attributes.position,ke=Te.attributes.col,at=Te.index.array,pt=Le=>Ae.getY(Le)<.53&&ke.getX(Le)<.32&&ke.getY(Le)<.32,At=[];for(let Le=0;Le<at.length;Le+=3)pt(at[Le])&&pt(at[Le+1])&&pt(at[Le+2])||At.push(at[Le],at[Le+1],at[Le+2]);let nn=Te.clone();return nn.setIndex(At),ot.set(Te,nn),nn},bt=Al.slice(0,3).map((J,Te)=>{let Ae=u(J,h,Ve);Ae.renderOrder=2;let ke=new mt(k,Wn(l,.62));return ke.renderOrder=1,ke.frustumCulled=!1,Ve.add(ke),{n:J,m:Ae,dark:ke,up:0,x:(Te-1)*1.42}}),$e=null,D=null,qt=()=>{let J=bt.map(Ae=>Ae.n),Te=Al.filter(Ae=>!J.includes(Ae)&&Ae!==a.hat);bt.forEach(Ae=>{Ae.n=Te.splice(nd(Ss()*Te.length),1)[0]})},rt=u("hatBush",h,i);rt.visible=!1;function tn(J,Te){let Ae=y(Ol(a),30);if(Ae!==D&&(D=Ae,Ae&&qt()),Ve.visible=Je.visible=a.mode!=="title"&&!!Ae&&M(Ae),!Ve.visible)return;Ve.position.set(v(Ae)+Iw,0,S(Ae.at)),Je.position.x=Ve.position.x,Je.position.z=Ve.position.z,a.stage==="go"&&a.lost&&!$e&&d()&&Ae.at+1-a.run<.4&&Ae.at+1-a.run>-3&&($e={q:Ae,t:0,pick:1,done:-1},a.stage="shop",document.body.classList.add("shop"),g.price(Or(S1,ht.coins)));let ke=$e&&$e.done<0;if($e&&($e.t+=J),ke&&c.seen){let at=re();at>=0&&($e.pick=at)}if(bt.forEach((at,pt)=>{let At=ke&&$e.pick===pt;at.up+=((At?1:0)-at.up)*Br(12,J);let nn=Ce(at.m.geometry=je(at.n),Ge.includes(at.n));at.low=p-nn.low,at.mid=nn.mid;let Le=nn.wide*2.5*(1-.35*at.up);at.dark.position.set(at.x+.05,p+.01,.1),at.dark.scale.set(Le,1,Le*.9),at.dark.visible=at.m.visible=!($e&&$e.done>=0&&$e.pick===pt),at.m.position.set(at.x,at.low+at.up*nn.up*(1+.45*gi(sn(Te*5))),.12+at.up*.4),at.m.rotation.set(We,Ai+Bo(.2*sn(Te+pt),.55*sn(Te*3),at.up),0)}),$e&&$e.done>=0){let at=$e.done;$e.done+=J;let pt=Di(($e.done-.35)/.7,0,1);g.mateHead(z,!0);let At=bt[$e.pick];pt<1?(rt.visible=!0,B.set(Ve.position.x+At.x,1.3,Ve.position.z+.12).lerp(z,Ms(pt)),B.y+=sn(pt*Ai)*2.6,rt.position.copy(B),rt.rotation.set(0,Ai+Ms(pt)*Ai*5,0)):(rt.visible=!1,a.hat||(a.hat=At.n,a.lost=!1,g.party(1.4),Zc(6))),$e.done>1.9&&($e=null,a.stage="go",document.body.classList.remove("shop"))}}let re=()=>{let J=-1,Te=.34;return bt.forEach((Ae,ke)=>{Ae.m.getWorldPosition(B),B.y+=(Ae.mid||.6)+yl(B.x,B.z,m.position),B.project(m);let at=Math.hypot((B.x-c.x)*m.aspect,B.y-c.y);at<Te&&(Te=at,J=ke)}),J},Pe=new Et,ce=new Et;i.add(Pe),Pe.scale.setScalar(td),Pe.add(ce),ce.position.set(0,1.4,-1);let Oe=u("chestBase",lt({lump:.45,freq:.5,round:!0}),Pe);Oe.geometry.computeBoundingBox();let P=Oe.geometry.boundingBox.max.x*td,R=Oe.geometry.boundingBox.max.z*td;u("chestLid",lt({lump:.45,freq:.5,round:!0}),ce);let $=x("chest",td),pe=["#46a04a","#7dbb3c","#2f8a6b"],_e=[["flowerPink","flowerPurple","flowerBlue"].map(J=>kt(e[J])),pe.map(J=>kt(Ds(e.jungleLeaf,"jungle",J))),[0,1,2].map(()=>kt(e.lamb)),[0,1,2].map(()=>kt(e.cog))],Be=9,Ze=9,be=_e[0].map(J=>{let Te=new Bi(J,lt({lump:.4,freq:.8,glow:.05}),Ze);return Te.frustumCulled=!1,i.add(Te),Te}),Me=[],st=(J,Te)=>{if(a.place!==2)return 0;let Ae=Si(gi(J)/5.4,Te/2.9);return k0*(1-Ms((Ae-.82)/.26))},xt=9,O={t:0,lid:0,vl:0,hopT:9},we=new Mn,ze=new oi,it=new Ji,ut=xi();function Ye(J,Te){for(let Ae=0;Ae<J;Ae++)Me.push({yaw:Ai+(Ss()-.5)*2.4,x:(Ss()-.5)*2.6,y:2.4+a.high,z:(Ss()-.5)*1.2,vx:(Ss()-.5)*8,vy:Te+Ss()*4.5,vz:(Ss()-.35)*6,r:Ss()*6,w:(Ss()-.5)*9,k:(.55+Ss()*.45)*(a.place===2?1.5:1),t:0});for(;Me.length>Ze*3;)Me.shift()}function Pt(J,Te){let Ae=a.mode!=="title"&&fi-a.run<Fl();if(Pe.visible=$.visible=Ae,be.forEach(xe=>{xe.visible=Ae&&Me.length>0}),!Ae)return;a.stage==="gone"&&g.travel();let ke=b(fi),at=S(fi);O.t+=J,O.hopT+=J,xt+=J,a.chestT=O.t;let pt=a.place===2;a.stage==="go"&&a.run>=_1-.4&&(a.stage="chest",O.t=0,document.body.classList.add("chest"),Ll());let At=0,nn=0,Le=0;if(a.stage==="chest"){let xe=O.t%1.5;nn=xe<.5?.45*sn(xe/.5*Ai):0,Le=xe<.5?.05*sn(xe*38):0,At=xe<.5?.12*sn(xe/.5*Ai):0}if(a.stage==="open"&&(At=1.95,O.t>(pt?3.3:O.show||1.5)&&(a.stage="end",O.t=0,document.body.classList.remove("chest"),document.body.classList.add("end"),g.ended())),a.stage==="end"&&(At=1.95),a.stage==="leap"&&(At=O.t>iu+.05?0:1.95,O.t>iu*.6&&!O.stuck&&(O.stuck=!0,Il(),g.party(.9)),O.t>iu+.05&&!O.shut&&(O.shut=!0,O.hopT=0,Hi(),Ll(),Ye(pt?3:12,5)),O.t>iu+1.4)){a.stage="gone";return}O.hopT<.45&&(nn=.7*sn(O.hopT/.45*Ai),Le=.07*sn(O.hopT*40)),O.vl+=((At-O.lid)*160-O.vl*13)*J,O.lid=Si(0,O.lid+O.vl*J),ce.rotation.x=-O.lid,Pe.position.set(ke,nn+a.high,at),Pe.rotation.z=Le,$.position.set(ke,.06+a.high,at),$.scale.setScalar(pt?.62:1),Me.forEach(xe=>{xe.t+=J;let C=st(xe.x,xe.z)+(pt?0:.16);pt&&xe.y<=C+.01&&xe.vy<=0&&Ss()<J*.55&&(xe.vy=3.4,xe.turn=(Ss()-.5)*2),xe.turn&&(xe.yaw+=xe.turn*J*2,xe.y<=C&&(xe.turn=0)),(xe.y>C||xe.vy>0)&&(xe.vy-=12*J,xe.x+=xe.vx*J,xe.y+=xe.vy*J,xe.z+=xe.vz*J,xe.r+=xe.w*J,xe.y<C&&(xe.y=C,xe.vy=xe.vy<-3?-xe.vy*.35:0,xe.vx*=.5,xe.vz*=.5,xe.vy||(xe.vx=xe.vz=0)))}),Me.forEach((xe,C)=>{if(xe.vy>0)return;let H=.8*xe.k,se=Br(7,J);for(let et=0;et<C;et++){let Ie=Me[et];if(Ie.vy>0)continue;let Xe=xe.x-Ie.x,tt=xe.z-Ie.z,gt=H+.8*Ie.k,Dt=Math.hypot(Xe,tt)||.01;if(Dt>=gt)continue;let Yt=(gt-Dt)/Dt*.5*se;Xe=(Xe||.01)*Yt,tt*=Yt,xe.x+=Xe,xe.z+=tt,Ie.x-=Xe,Ie.z-=tt}let ie=P+H-gi(xe.x),ue=R+H-gi(xe.z);if(ie>0&&ue>0&&(ie<ue?xe.x+=(xe.x<0?-ie:ie)*se*1.6:xe.z+=(xe.z<0?-ue:ue)*se*1.6),pt&&a.stage!=="leap"){let et=xe.x-a.o,Ie=xe.z-(fi-a.run),Xe=1.3+H-gi(et),tt=3+H-gi(Ie);Xe>0&&tt>0&&(xe.x+=(et<0?-Xe:Xe)*se*1.6)}}),be.forEach((xe,C)=>{for(let H=0;H<Ze;H++){let se=Me[H*3+C];if(!se)we.makeScale(0,0,0);else{let ie=pt?se.landed=se.landed||se.y<st(se.x,se.z)+.02:se.y<=.17?1:0;se.flat=(se.flat||0)+(ie-(se.flat||0))*Br(8,J),we.compose(B.set(ke+se.x,se.y,at+se.z),pt?ze.setFromEuler(it.set(sn(se.r)*.9*(1-se.flat),se.yaw,Ca(se.r)*.9*(1-se.flat))):ze.setFromEuler(it.set(-1.35*se.flat,0,se.r)),ut.setScalar(se.k*Or(1,se.t*6)))}xe.setMatrixAt(H,we)}xe.instanceMatrix.needsUpdate=!0})}let Fe=[[xi(4.4,8.4,24),xi(0,3.5,-4)],[xi(7.4,7,8.5),xi(3.9,5.7,-18)],[xi(7.6,8.4,30),xi(-.6,4.3,-2)]],Xt={on:!1,p:xi(),l:xi()},Tt=0,Qe=p1({scene:i,M:e,blob:l,G:a,act:g,X:b,Z:S,seen:Fl,camera:m,next:y,onward:d,met:f}),ee=x1({scene:i,M:e,blob:l,sheet:r,geo:t,G:a,act:g,X:b,Z:S,seen:Fl,camera:m,next:y,onward:d,met:f}),Ee=v1({scene:i,M:e,blob:l,sheet:o,geo:t,G:a,act:g,X:b,Z:S,seen:Fl,camera:m,onward:d,met:f}),ve={snag:u("snag",h,i),fish:u("fish",h,i),flower:u("flowerPink",h,i)},qe=3.2;for(let J in ve)ve[J].visible=!1;let He=null,dt=0,St=null,Wt=xi(),Qt=xi(),Ot=()=>{if(a.place>1||!d()||a.stage!=="go"||a.mode!=="collect"&&a.mode!=="both"||a.tall||ge||He)return null;let J=Si(a.speed,4),Te=G&&!G.how&&!f.has(G.d)&&I[a.place].root.visible?G.d:null,Ae=Te?(Te.at+1.3-a.run)/J:9;if(Ae<qe&&Ae>.1)return{food:"snag",long:Or(.55,Si(.12,Ae*.7)),who:Te};if(a.place){let pt=Qe.hungry(qe);return pt?{food:"flower",long:.5,who:pt}:null}let ke=ko.find(pt=>a.run<pt.at),at=ke?(ke.at-a.run)/J:9;return ke&&!f.has(ke)&&at<qe+.4&&at>.35?{food:"fish",long:.75,who:ke}:null};function Bt(){if(a.place>1)return T().press();let J=Ot();return J?(g.hand(Wt),He={...J,t:0,from:Wt.clone(),p:Wt.clone(),done:!1},f.add(J.who),Jf(),g.count("fed"),J.food==="snag"?(G.how="fed",G.t=0,G.ate=!1,G.wait=J.long,I[a.place].snack.geometry=t.snag):J.food==="flower"?Qe.feed(J.long):J.who.side=a.o>0?-1:1,!0):!1}function Kt(J,Te){let Ae=Ot();dt+=((Ae?1:0)-dt)*Br(14,J),a.hold=!!Ae,a.five=a.place>1?T().five:0,a.brace=a.place>1&&T().holding,Ae&&(St=Ae.food);for(let At in ve)ve[At].visible=!1;if(g.hand(Wt),St&&dt>.03&&!He){let At=ve[St];At.visible=!0,At.scale.setScalar(.72*dt),At.position.set(Wt.x,Wt.y+(St==="flower"?.5:St==="fish"?.42:.22)*dt+.06*sn(Te*9),Wt.z),At.rotation.set(St==="fish"?1.2:0,St==="fish"?0:.3,(St==="fish"?.35:.16)*sn(Te*(St==="fish"?24:9)))}if(!He)return;let ke=ve[He.food],at=I[a.place].head;He.t+=J;let pt=Or(1,He.t/He.long);He.food==="snag"?(W.set(0,-.14,-1.42),at.updateWorldMatrix(!0,!1),at.localToWorld(W)):He.food==="flower"?Qe.mouth(W):W.set(b(He.who.at)+He.who.side*7,.1,S(He.who.at)),He.done||(Qt.copy(He.p),He.p.lerpVectors(He.from,W,pt),He.p.y+=sn(pt*Ai)*(He.food==="fish"?3:1.5),ke.visible=!0,ke.scale.setScalar(Bo(.72,1.05,pt)),ke.position.copy(He.p),ke.rotation.set(He.t*9,He.food==="fish"?Ai/2*-He.who.side:0,0)),pt>=1&&!He.done&&(He.done=!0,He.food==="snag"?(E0(),Zf()):He.food==="fish"?(jc(),Zf(),g.drops(W,16,4),g.treat(B.copy(W).setY(1),3),g.party(1.2)):(Zf(),g.treat(W,3),g.party(1.2))),He.done&&He.food==="flower"&&Qe.root.visible&&He.t<5?(ke.visible=!0,ke.scale.setScalar(1),ke.position.copy(W),ke.position.y-=.35,ke.rotation.set(.5,0,.3*sn(Te*6))):He.done&&(He=null)}function Tn(J){if(a.stage==="shop"&&$e&&$e.done<0&&$e.t>.5){if(J){let Ae=re();if(Ae<0)return!0;$e.pick=Ae}let Te=Or(S1,ht.coins);return $e.done=0,rt.geometry=t[bt[$e.pick].n],g.pay(Te,B.set(Ve.position.x,2.4,Ve.position.z)),Yf(Te),g.price(0),!0}return a.stage==="chest"&&O.t>.4?(a.stage="open",O.t=0,O.vl=6,Pl(),Ll(),a.place===3?O.show=g.reveal():no(),Ye(a.place===2?Be:Ze*3,6),g.burst(B.set(b(fi),2.6+a.high,S(fi)),26,6),a.place!==3&&g.party(2),!0):(a.stage==="open"&&(xt=0),a.stage!=="go")}return{press:Tn,skipShop(){$e&&$e.done<0&&($e=null,a.stage="go",document.body.classList.remove("shop"),g.price(0))},pick(J){$e&&$e.done<0&&(c.seen=!1,$e.pick=Di($e.pick+J,0,2),Ro())},fresh(){be.forEach((J,Te)=>{J.geometry=_e[a.place][Te]}),a.high=a.place===2?k0:0,Qe.root.visible=a.place===1,Qe.fresh(),ee.fresh(),Ee.fresh(),f.clear(),He=null,dt=0,St=null,a.hold=!1;for(let J in ve)ve[J].visible=!1;G=null,ge=null,ae.clear(),$e=D=null,rt.visible=I[0].snack.visible=I[1].snack.visible=!1,Me.length=0,O={t:0,lid:0,vl:0,hopT:9};for(let J of le)J.o=4,J.y=de,J.v=J.vy=J.froth=J.pitch=0,J.duck=null;a.gap=0},speed(J){if(a.stage!=="go")return 0;if(a.f<0)return J;let Te=Ae=>{let ke=Ae-a.run;ke>-3&&(J=Or(J,Si(ke*1.5,.8)))};if(a.place===3&&(J=Ee.speed(J)),a.lost)for(let Ae of Ol(a))a.run<Ae.at+1.5&&Te(Ae.at+1.2);return a.run>fi-60&&Te(_1+.2),J},edge(J){let Te=8.8,Ae=(ke,at,pt)=>{let At=gi(ke-a.run)-at;At<28&&(Te=Or(Te,Bo(pt,8.8,Ms(Di(At/28,0,1)))))};for(let ke of Ol(a))J>0&&Ae(ke.at,5,5);if(a.place===3)return Ee.edge(Te,J,Ae),Or(Te,Ee.inner(J));if(a.place<2)for(let ke of Ia)ke.side===J&&Ae(ke.at,9,7.2);for(let ke of su(a))Ae(ke.at,9,7.2);return Te},drift(J){if(a.f<0)return J;if(a.run>fi-45)return 0;if(a.lost){for(let Te of Ol(a))if(gi(Te.at-6-a.run)<16)return 3.3}return a.place===3?Ee.drift(a.mode==="collect"?Ee.wander(J):J):a.mode!=="collect"?J:a.place>1?ee.drift(J):(Ia.forEach(Te=>{Te.at-a.run<36&&a.run<Te.at+3&&(J=-Te.side*2)}),a.place?Qe.drift(J):(ko.forEach((Te,Ae)=>{let ke=Te.at-a.run;ke<40&&ke>-4&&(ke>38&&(a.dodge=le[0].o>0?-1:1),J=a.plan.cut===Ae?le[0].o:Te.sharks>1?0:3.3*a.dodge)}),J))},get lookAtStall(){return!!$e},get friend(){return a.f>0&&a.place<2&&I[a.place].root.visible&&U.z<S(a.run-6)?U:null},get cutting(){return!!ge},get tied(){return a.place===3&&Ee.tied},coinAt(J){if(a.place===3)return 0;if(a.place>1)return ee.coinAt(J);let Te=Ia.find(ke=>J>ke.at-30&&J<ke.at+10);if(Te)return-Te.side*3.3;if(!a.place)return 0;let Ae=eo.find(ke=>J>ke.at-26&&J<ke.at+9);return Ae?Ae.dir*4.4:0},get hungry(){return!!(a.place>1?T().meal():Ot())},feed:Bt,shift(J){U.z+=J,Qe.shift(J),ee.shift(J),Ee.shift(J),He&&(He.from.z+=J,He.p.z+=J)},busy(J,Te){return a.place===3?Ee.busy(J,Te):(a.place>1?[...da,...pa,...Gc]:[...Ia,...a.place?ha:ko]).some(Ae=>J>Ae.at-42&&J<Ae.at+14)},step(J,Te){Tt=J,Kt(J,Te),F(J,Te),a.place===1&&Qe.step(J,Te),a.place===2&&ee.step(J,Te),a.place===3&&Ee.step(J,Te);let Ae=Ne(J,Te);return tn(J,Te),Pt(J,Te),Ae},leap(){return a.stage==="leap"?Di(O.t/iu,0,1):a.stage==="gone"?1:-1},get choosing(){return a.stage==="end"&&O.t>.4&&xt>.7},poke(){xt=0},dive(){this.choosing&&(a.stage="leap",O.t=0,g.fold(),document.body.classList.remove("end"),document.body.classList.add("chest"),Dl())},camera(J,Te){if($e)return J.set(v($e.q)+5.9,3.1,S($e.q.at)+7.6),Te.set(v($e.q)+6.5,1.95,S($e.q.at)),!0;if(ge&&ge.t<he+.15)return J.set(b(a.run)+a.o+8.2,4.2,S(a.run)+6.2),Te.set(b(a.run)+a.o-.3,1.2,S(a.run)+.2),!0;if(a.place===3&&Ee.camera(J,Te))return!0;if(a.stage!=="go"&&a.stage!=="shop"&&a.place===2){let Ae=b(fi),ke=S(fi),at=a.stage==="end"?Fe[2]:a.stage==="open"&&O.t>.75&&O.t<2.85?Fe[1]:Fe[0],pt=Xt.on?1-E1(-3.4*Tt):1;return Xt.on=!0,Xt.p.lerp(at[0],pt),Xt.l.lerp(at[1],pt),J.set(Ae,0,ke).add(Xt.p),Te.set(Ae,0,ke).add(Xt.l),!0}if(Xt.on=!1,a.stage!=="go"&&a.stage!=="shop"){let Ae=b(fi),ke=S(fi);return a.stage==="end"?(J.set(Ae+11.6,6,ke+20.6),Te.set(Ae-1.3,1.5,ke+3.4)):(J.set(Ae+9.6,5,ke+16.2),Te.set(Ae-1.2,2.3,ke+3)),!0}return!1},hint(J){return a.stage==="chest"&&O.t>1?(J.set(b(fi)+.4,1.2+a.high,S(fi)+1.6),!0):$e&&$e.done<0&&$e.t>2.5&&!c.seen?(bt[$e.pick].m.getWorldPosition(J),J.y+=.4,!0):!1},showAll(J){Qe.showAll(J),ee.showAll(J),Ee.showAll(J),J&&(Qe.root.visible=!0);for(let Te of[X,...I.flatMap(Ae=>[Ae.root,Ae.snack,...Ae.shades]),...le.flatMap(Ae=>[Ae.g,Ae.f]),Ve,Je,rt,...Object.values(ve),Pe,$,...be])Te.visible=J;J&&Me.push({x:0,y:1,z:0,vx:0,vy:0,vz:0,r:0,w:0,k:1,t:1})},gaze:J=>a.place===3?Ee.gaze(J):0,tight:(J,Te)=>a.place===3&&Ee.tight(J,Te),low:()=>a.place===3&&a.mode!=="title"?Ee.low():0,test:{sharks:le,critters:Qe,wild:ee,flock:Ee,met:f,FOOD:ve,hp:U,SIP:L,BEASTS:I,get toss(){return He},get bite(){return G},get shop(){return $e},get chest(){return O},petals:Me,hats:bt}}}var{sin:Vi,cos:Nw,max:Pa,min:A1,abs:G0,exp:R1,PI:ru}=Math,$0=(i,e,t)=>i<e?e:i>t?t:i,di=(i,e,t)=>i+(e-i)*t,id=(i,e)=>1-R1(-i*e),Uw=i=>(i=$0(i,0,1),i*i*(3-2*i)),q0=i=>(i=$0(i,0,1)-1,1+2.4*i*i*i+1.4*i*i),Bl=.53,sd=3.4,X0=.72,zo=-.3,Y0=.88,rd=[0,1.36,2.66],od=.78;function C1(i,e,t,n,s){let r=new Et,o=new Et,l=[...Mr];r.visible=!1,r.add(o);let a=(h,E,A)=>{let I=new mt(h,E);return I.frustumCulled=!1,A.add(I),I},c=h=>{let E=new Et;return h.add(E),E},m={},g=(h,E,A,I=n)=>{let[k,X]=m[h]||(m[h]=El(i,e,h,E));return a(k,t.mats[E==="teal"?0:1],A),a(X,I,A),A},u=g("botCab","teal",c(o)),x=g("botNose","teal",c(o)),y=a(i.get("botHips"),n,o),M=g("botHead","teal",c(o),s);M.rotation.order="YXZ";let d=[-1,1].map(h=>{let E=g("botArm","teal",c(o),s),A=c(E);a(m.botFore?m.botFore[0]:(m.botFore=El(i,e,"botFore","tray"))[0],t.mats[1],A);let I=m.botCuff||(m.botCuff=El(i,e,"botFore","teal",m.botFore[1]));return a(I[0],t.mats[0],A),a(I[1],s,A),A.position.y=-1.02,{g:E,fore:A,s:h,x:0,z:.2,b:.5}}),f=[-1,1].map((h,E)=>{let A=c(r),I=g(E?"botLegR":"botLegL","tray",c(A)),k=g("botBoot","teal",c(A)),X=[E,E+2].map(U=>({m:a(i.get("wheel"),s,A),from:Af[U],z:U<2?-.6:.6}));return{g:A,tray:I,boot:k,wheels:X,s:h,x:0,z:0}}),b=a(i.get("key"),s,o),S=0,v=0,T=0,_=0;return{root:r,torso:o,head:M,seat:l,key:b,land(h){v=A1(1,h)},step(h,E,{k:A,speed:I,steer:k=0,lean:X=0,up:U=0,party:W=!1,five:N=0,face:B=0,look:z=0,spin:G=0,roll:F=0,still:L=!1}){let Y=(We,Vt)=>Uw((A-We)/(Vt-We)),de=q0(Y(.08,.66)),Z=Y(.1,.6),V=Y(.3,.66),le=q0((A-.48)/.34),he=q0((A-.7)/.3),Re=A1(1,I/9)*Y(.8,1),K=Math.floor(S*2);S+=h*(I>.5?.55+.35*Re:0);let Se=Vi(S*2*ru)*Re,ge=U>.5&&A>.8?1:0;v*=R1(-5*h),_+=(ge-_)*id(12,h);let ae=v*Nw(v*9)*.16;r.scale.set(di(1,Y0,de)*(1+ae*.4),di(1,Y0,de)*(1-ae),di(1,Y0,de)*(1+ae*.4)),T+=(B-T)*id(5,h),r.rotation.set(0,T,0),r.position.x=.24*Se*Y(.8,1);let Ne=L?.05*G0(Vi(E*5.2))+(W?.22*G0(Vi(E*7)):0):.1*G0(Se),Ve=di(Bl,sd,de);o.position.set(0,Ve+(Ne-.16*Y(0,.1)*(1-Y(.1,.3)))*(A<1?A:1),zo),o.rotation.set((.1*Re-.16*_)*Y(.7,1),-.16*Se,(-X*1.4-.1*Se+(L?(W?.1:.03)*Vi(E*(W?7:2.1)):0))*Y(.6,1),"YXZ"),u.position.set(0,-Bl,-zo),x.position.set(0,-Bl,-zo+.95*Y(.34,.74)),y.scale.setScalar(Pa(.01,V)),M.position.set(0,di(.9,1.77,he),-.34),M.scale.setScalar(Pa(.01,he)),M.rotation.set(-.1*Re+.05*Vi(E*2.3)+.12*_,$0(z-k*1.2,-1,1),.07*Vi(E*1.7)+.1*Se),d.forEach(We=>{let Vt=We.s*Se,Ge=.75*Vt,Ce=.3+.12*Re,ot=.75+.35*Vt;_>.5?(Ge=-.2,Ce=2.35+.18*Vi(E*17+We.s),ot=.25):N===We.s?(Ge=.55,Ce=1.75+.1*Vi(E*9),ot=.35):W?(Ge=.2,Ce=We.s>0?2.45+.35*Vi(E*9):1.5+.35*Vi(E*7),ot=We.s>0?.35+.3*Vi(E*9):.9):L&&(Ge=.08*Vi(E*2.1),Ce=.28+.05*Vi(E*2.1+We.s),ot=.45);let je=id(11,h);We.x+=(Ge-We.x)*je,We.z+=(Ce-We.z)*je,We.b+=(ot-We.b)*je,We.g.position.set(We.s*di(.5,1.42,le),di(.9,1.47,le),di(0,-.25,le)),We.g.scale.setScalar(Pa(.01,le)),We.g.rotation.set(We.x,0,We.s*We.z*Y(.5,.95)),We.fore.rotation.set(We.b,0,0)}),f.forEach(We=>{let Vt=Pa(0,-We.s*Se),Ge=Pa(0,We.s*Se),Ce=_*We.s,ot=-.42*Vt+.16*Ge,je=.26*Vt;_>.01&&(ot=di(ot,.75*Ce,_),je=di(je,.1,_)),L&&W&&(ot=0,je=.1*Pa(0,We.s*Vi(E*7)));let bt=id(ge?10:16,h),$e=Y(.7,1);We.x+=(ot-We.x)*bt,We.z+=(je-We.z)*bt,We.g.position.set(We.s*X0,Ve,zo),We.g.rotation.set(We.x*$e,-We.s*.3*Vt*$e,We.s*We.z*$e),We.tray.position.set(-We.s*di(X0,.6,Z),di(-Bl,.1,Z),di(-zo,-1.05,Z)),We.tray.rotation.x=ru/2*Z,We.tray.scale.z=di(1,.77,Z),We.boot.position.set(0,-sd,-.05),We.boot.scale.setScalar(Pa(.01,V)),V<1&&(We.boot.position.y=di(-Ve+.5,-sd,V)),We.wheels.forEach(D=>{let qt=Y(.12,.6);D.m.position.set(di(D.from[0]-We.s*X0,0,qt),di(D.from[1]-Ve,.52-sd,qt)+.5*Vi(qt*ru),di(D.from[2]-zo,D.z-.05,qt)),D.m.rotation.x=F})});let Je=Y(.2,.62);b.position.set(0,di(rd[1]-Bl,.7,Je)+.6*Vi(Je*ru),di(rd[2]-zo,.52,Je)),b.rotation.z=G,b.scale.setScalar(di(od,1.15,Je));let p=Y(.18,.78);return l[0]=di(Mr[0],-1.42,p),l[1]=di(Mr[1]-Bl,1.84,p)+1.3*Vi(p*ru),l[2]=di(Mr[2]-zo,-.25,p),Re>.2&&!ge&&Math.floor(S*2)!==K}}}var{sin:ns,cos:I1,max:P1,min:Fw,abs:L1,exp:Ow,PI:kl}=Math,ou=(i=0,e=0,t=0)=>new fe(i,e,t),au=(i,e)=>1-Ow(-i*e),lu=(i,e,t)=>i+(e-i)*t,D1=.55,J0={mate:[0,2.76,.86],driver:[0,2.66,-.22]},Bw=[[-1,-.9],[1,-.9],[-1,2],[1,2]],kw=[0,.5,.55,.05];function N1(i){let e=new Et,t=new Et,n=new Et,s=new Et,r=[ou(),ou(),ou(),ou()],o=lt({lump:.5,freq:.2,round:!0}),l=lt({lump:.4,freq:.6,round:!0}),a=(f,b,S)=>{let v=new mt(i.get(f),b);return v.frustumCulled=!1,S.add(v),v};e.add(t,s),t.scale.setScalar(D1),t.add(n),a("rideBody",o,n),a("dinoNeck",lt({lump:.5,freq:.2,round:!0,neck:r}),n);let c=new Et;c.rotation.order="YXZ",n.add(c),a("dinoHead",l,c);let m=a("dinoJaw",l,c);m.position.y=-.08;let g=Bw.map(([f,b])=>{let S=new Et;return S.position.set(f,3,b),a("rideLeg",o,S),t.add(S),S}),u=a("saddle",lt({lump:.4,freq:.5,round:!0}),s),x=ou(0,8.3,-4.9),y=0,M=0,d=0;return e.visible=!1,{root:e,deck:s,head:c,colour(f){u.geometry=i.get("saddle",{blanket:f})},step(f,b,{speed:S,steer:v,up:T,shock:_,party:h,look:E,dive:A=0,low:I=!1}){let k=Fw(1,S/9),X=S>.4?.9+k*1.75:0,U=Math.floor(y*2);y+=X*f;let W=.12+.46*k,N=T>.4;g.forEach((Y,de)=>{let Z=(y+kw[de])*2*kl,V=N?de<2?lu(.75,1.5,A):-.75:X?ns(Z)*W:0;Y.rotation.x+=(V-Y.rotation.x)*au(N?9:30,f),Y.position.y=3+(N||!X?0:P1(0,I1(Z))*.42*k)});let B=X?L1(ns(y*2*kl+.6)):0,z=B*.34*k+.05*ns(b*2.1);n.position.y=z,n.rotation.set(X?.035*k*ns(y*4*kl):0,0,.03*k*ns(y*2*kl)),s.position.y=z*D1,s.rotation.set(n.rotation.x*.8,0,n.rotation.z*.8);let G=.55*ns(b*.7)*P1(0,ns(b*.23)),F=E!==null?E:-v*1.5+G;d+=(F-d)*au(4,f),x.x+=(-ns(d)*2.6-x.x)*au(5,f),x.y+=((_?9:(I?6.6:8.3)+.35*ns(y*4*kl)*k+.15*ns(b*1.4))-x.y)*au(8,f),x.z=lu(I?-5.3:-4.9,-4.2,L1(ns(d))),A&&(x.x*=1-A,x.y=lu(x.y,3.7,A),x.z=lu(x.z,-7.2,A),d*=1-A),c.position.copy(x);let L=_?.35:-.12+.1*ns(y*4*kl+1)*k;return c.rotation.set(L,d*.9,.06*ns(b*1.9)),M+=((_||h?.55+.2*ns(b*14):.1+.05*ns(b*2.4))-M)*au(14,f),m.rotation.x=-M,r[0].set(0,3.55,.1),r[3].copy(x),r[2].set(x.x+ns(d)*1.9,x.y+.7*(1-A),x.z+I1(d)*2.2),r[1].set(x.x*.12,lu(I?5.9:6.6,3.7,A),-2.7),X&&!N&&Math.floor(y*2)!==U}}}var{sin:kr,exp:zw,max:Hw,min:Vw,PI:Ww}=Math;function U1(i,e,t){let n=lt({lump:.4,freq:.7,round:!0}),s={},r=(f,b,S=[0,0,0])=>{let v=new mt(i.get(f),n);return v.position.set(...S),v.frustumCulled=!1,b.add(v),v},o=(f,b,S=[0,0,0])=>{let v=new Et;return v.position.set(...S),v.visible=!1,b.add(v),s[f]={g:v,at:S,t:9},v};r("toySurf",o("surf",e)),r("toyDuck",o("duck",e)),r("toyTeddy",o("teddy",e)),r("toyHorns",o("horns",e)),r("toyPuss",o("cat",e)),r("toySunnies",o("sunnies",e)),r("toyGarland",o("flowers",t));let l=o("dog",t,[.5,1.07,1.72]),a=r("pup",l),c=r("pupHead",l,[0,.78,-.06]),m=r("pupTail",l,[0,.2,.33]);l.rotation.y=-.25;let g=o("flag",t,[-1,2.44,.14]);r("toyFlag",g);let u=o("balloons",t,[-1.08,1.5,2.5]);r("balloons",u);let x=o("pinwheel",t,[.96,2.44,.14]);r("pinStick",x);let y=r("pinWheel",x,[0,.9,.07]),M=o("rockets",t);r("toyRockets",M);let d=[-1.36,1.36].map(f=>r("flame",M,[f,1.18,2.1]));return{show(f){for(let{id:b}of vs)s[b].g.visible=f.includes(b)},pop(f){let b=s[f];b.g.visible=!0,b.t=0},step(f,b,S,v,T){let _=Vw(1,S/9),h=.2+.8*_;for(let{id:E}of vs){let A=s[E];if(A.t>1.2)continue;A.t+=f;let I=A.t>1.2?1:Hw(.01,1-zw(-A.t*6)*Math.cos(A.t*15)*1);A.g.scale.setScalar(I),A.g.position.set(A.at[0],A.at[1]+(A.at[1]?0:(1-I)*1.5),A.at[2])}l.visible&&(c.rotation.set(.1*kr(b*2.3),T*.8,.1*kr(b*1.3)),m.rotation.z=.7*kr(b*13),a.rotation.z=-v*.25,l.position.y=s.dog.at[1]+.03*Math.abs(kr(b*9))*_),g.visible&&g.rotation.set(.1*h+.05*kr(b*7),.35*kr(b*6)*h,.07*kr(b*5)-v*.4),u.visible&&u.rotation.set(.32*h+.08*kr(b*2.7),0,.12*kr(b*2.1)-v*.6+.12),x.visible&&(y.rotation.z-=f*(1.2+S*1.1)),M.visible&&d.forEach((E,A)=>{E.scale.set(1,1,.45+.75*_+.18*kr(b*31+A*2)),E.rotation.z=Math.floor(b*12+A)*1.3%(Ww*2)})}}}var Gw=[.88,.604,.852,.8,.904,.768,.855,.788,.809,.843],La=(i,e)=>{let t=String(e);i.dataset.n!==t&&(i.dataset.n=t,i.setAttribute("aria-label",t),i.setAttribute("role","img"),i.replaceChildren(...[...t].map(n=>{let s=document.createElement("i"),r=Gw[n];return s.className="digit",s.style.backgroundPosition=`${n*100/9}% 0`,s.style.margin=`-.1em ${((r-1.2)/2).toFixed(3)}em`,s})))};var Wi=i=>document.getElementById(i),{sin:Gi,cos:ad,PI:Da,min:ld,max:F1,exp:B1,abs:O1}=Math,Z0=(i,e)=>1-B1(-i*e),cd=["hat","hair","top","legs"],qw={hat:ys,hair:Ml,top:va,legs:wl};function k1({kit:i,near:e,blob:t,shadowMap:n,ute:s,paint:r,toys:o,onDone:l,onCoins:a,worn:c}){let m=new jo,g=new Oi(17,16/9,1,200),u=Wi("builder"),x=new mt(new hi(2,2),new _i({depthWrite:!1,depthTest:!1,uniforms:{a:{value:1.78},uDent:Rt.uDent},vertexShader:"varying vec2 p; void main(){ p = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform float a; uniform sampler2D uDent; varying vec2 p; void main(){ vec2 q = vec2(p.x * a, p.y); vec4 t = texture2D(uDent, q * 0.42 + 0.2), s = texture2D(uDent, q * vec2(0.10, 0.25) + 0.6); // rolled flat and patted down by hand, paler where the light falls
      float d = length((p - vec2(-0.49, 0.05)) * vec2(a, 1.15)) + (s.a - 0.5) * 0.5; vec3 c = mix(vec3(0.99, 0.87, 0.62), vec3(0.94, 0.65, 0.40), smoothstep(0.1, 1.5, d)); c = mix(c, vec3(0.86, 0.50, 0.33), smoothstep(-0.55, -1.25, p.y + (s.z - 0.55) * 0.3) * 0.8);
      gl_FragColor = vec4(c * (1.0 + dot(vec2(0.5) - t.xy, vec2(-0.6, 0.8)) * 0.62 + (t.z - 0.55) * 0.20), 1.0); }`}));x.renderOrder=-10,x.frustumCulled=!1,m.add(x);let y=lt({lump:.4,freq:.7,round:!0}),M=$c(e,y),d=new mt(i.get("stand"),lt({lump:.4,freq:.4,round:!0}));m.add(M.root,d);let f=new hi(1,1);f.rotateX(-Da/2);let b=new mt(f,Wn(t,.8));b.position.y=.012,b.renderOrder=-4,d.renderOrder=-8,m.add(b);let S=new cc(3.7,40);S.rotateX(-Da/2);{let ge=S.attributes.position,ae=Zr.ute;for(let Ne=0;Ne<ge.count;Ne++)S.attributes.uv.setXY(Ne,(ge.getX(Ne)/ae+1)/8,1-(ge.getZ(Ne)/ae+1)/8)}let v=new mt(S,Wn(n,.8));v.renderOrder=-4,m.add(v);let T=new fe(0,-1,0),_=new fe,h=new oi,E=new fe,A={on:!1,who:0,t:0,air:0,up:0,pop:9,party:0,home:null,look:null,before:null,ute:"teal",turn:0,box:!1,back:!1},I=(ge,ae)=>{let Ne=document.createElement("div");Ne.innerHTML=ge;let Ve=Ne.firstElementChild;return ae.appendChild(Ve),Ve},k=cd.flatMap((ge,ae)=>[-1,1].map(Ne=>{let Ve=I(`<button class="arr r${ae} ${Ne<0?"l":""}" aria-label="${Ne<0?"previous":"next"} ${ge}"><img src="${u.dataset.arrow}" alt=""></button>`,u);return Ve.onclick=()=>le(ge,Ne),Ve}));cd.forEach((ge,ae)=>{let Ne=I(`<img class="what r${ae}" src="${u.dataset[ge]}" alt="">`,u);Ne.onclick=()=>le(ge,1)});let X=Array.from({length:12},(ge,ae)=>{let Ne=I('<button class="tile"><i></i><span></span></button>',Wi("shelf"));return Ne.onclick=()=>Re(ae),Ne}),W=["skin","tint","dye"].map(ge=>{let ae=Wi("pot-"+ge);return ae.onclick=()=>K(ge),ae}).map(ge=>{let ae=ge.querySelector("canvas"),Ne=ae.getContext("2d"),Ve=new Image,Je="#fff",p=()=>{if(!Ve.naturalWidth)return;let[We,Vt]=[ae.width,ae.height];Ne.globalCompositeOperation="source-over",Ne.clearRect(0,0,We,Vt),Ne.drawImage(Ve,0,0,We,Vt),Ne.globalCompositeOperation="multiply",Ne.fillStyle=Je,Ne.fillRect(0,0,We,Vt),Ne.globalCompositeOperation="destination-in",Ne.drawImage(Ve,0,0,We,Vt)};return Ve.onload=p,Ve.src=ae.dataset.pot,We=>{We!==Je&&(Je=We,p())}}),N=[0,1,2].map(ge=>{let ae=Wi("who"+ge);return ae.onclick=()=>{A.who!==ge&&(L(),de(ge),Lr())},ae});Wi("done").onclick=()=>{L(),Y(),l()},Wi("buy").onclick=Se,Wi("tabpaint").onclick=()=>B(!1),Wi("tabtoys").onclick=()=>B(!0);let B=ge=>{A.box!==ge&&(L(),A.box=ge,A.back=!1,Lr(),Z())},z=ge=>!ge.price||ht.owned.includes(ge.id),G=ge=>Rl.find(ae=>ae.id===ge&&!z(ae)),F=()=>A.who===2?tr.find(ge=>ge.id===A.ute&&!z(ge)):A.look&&["hat","top","legs"].map(ge=>G(A.look[ge])).find(Boolean);function L(){if(A.who===2)F()&&(A.ute=ht.ute),ht.ute=A.ute,r.set(A.ute);else if(A.look){for(let ge of["hat","top","legs"])G(A.look[ge])&&(A.look[ge]=A.before[ge]);ht.looks[A.who]=A.look}}let Y=()=>Sa();function de(ge){A.who=ge,A.ute=ht.ute,A.back=!1,ge<2?(A.look={...ht.looks[ge]},A.before={...A.look},M.wear(A.look)):A.look=null,M.root.visible=ge<2,s.visible=ge===2,A.pop=0,u.classList.toggle("car",ge===2),N.forEach((ae,Ne)=>ae.classList.toggle("on",Ne===ge)),Z()}function Z(){let ge=A.who===2?tr:Rl,ae=F(),Ne=A.who===2&&A.box;if(Wi("tabpaint").classList.toggle("on",!A.box),Wi("tabtoys").classList.toggle("on",A.box),X.forEach((Ve,Je)=>{if(Ve.classList.toggle("toy",Ne),Ve.classList.toggle("shut",Ne&&!ht.won.includes(vs[Je].id)),Ne){let{id:Ge}=vs[Je],Ce=ht.won.includes(Ge),ot=Ce?Je:12;Ve.firstChild.style.backgroundPosition=`${ot%7*100/6}% ${Math.floor(ot/7)*100}%, center`,Ve.classList.toggle("on",Ce&&c().includes(Ge)),Ve.lastChild.textContent="",delete Ve.lastChild.dataset.n,Ve.setAttribute("aria-label",Ce?Ge:"a present still to win");return}let p=ge[Je],We=Je+(A.who===2?12:0),Vt=A.who===2?A.ute===p.id:cd.every(Ge=>Ge==="hair"||A.look[Ge]===p.wear[Ge]);Ve.firstChild.style.backgroundPosition=`${We%6*20}% ${Math.floor(We/6)*100/3}%`,Ve.classList.toggle("on",Vt),z(p)?(Ve.lastChild.textContent="",delete Ve.lastChild.dataset.n):La(Ve.lastChild,p.price),Ve.setAttribute("aria-label",p.id)}),A.look){let Ve=va[A.look.top],Je=wr[Object.keys(Ve.dye)[0]];[Tl[A.look.skin],ya[A.look.tint],_a[A.look.dye]||Je].forEach((p,We)=>W[We](p))}Wi("buy").style.display=ae?"":"none",ae&&(La(Wi("cost2"),ae.price),Wi("buy").classList.toggle("poor",ht.coins<ae.price)),La(Wi("jar"),ht.coins),Wi("heap2").style.transform=`translateY(${(100-96*ld(1,ht.coins/ba)**.9).toFixed(1)}%)`}let V=()=>{A.look?M.wear(A.look):r.set(A.ute),A.pop=0,Z()};function le(ge,ae){{let Ne=Object.keys(qw[ge]).filter(Je=>!G(Je)),Ve=Ne.indexOf(A.look[ge]);A.look[ge]=Ne[(Ve+ae+Ne.length)%Ne.length]}A.air=ge==="hair"?4:0,Ro(),V()}let he=["dog","flag","balloons","pinwheel","rockets","flowers"];function Re(ge){if(A.who===2&&A.box){let{id:ae}=vs[ge];if(!ht.won.includes(ae)){Hi();let Ve=X[ge];Ve.classList.remove("no"),Ve.offsetWidth,Ve.classList.add("no");return}let Ne=c().indexOf(ae);for(let Ve of new Set([ht.toys,c()])){let Je=Ve.indexOf(ae);Ne<0&&Je<0?Ve.push(ae):Ne>=0&&Je>=0&&Ve.splice(Je,1)}o.show(c()),A.back=he.includes(ae),Ne<0?(o.pop(ae),cs()):Ro(),Sa(),A.pop=0,Z();return}if(A.who===2){let ae=tr[ge];if(A.ute===ae.id&&!z(ae))return Se();A.ute=ae.id}else{let ae=Rl[ge];if(!z(ae)&&cd.every(Ne=>Ne==="hair"||A.look[Ne]===ae.wear[Ne]))return Se();Object.assign(A.look,ae.wear,{dye:ge?0:A.look.dye})}A.air=0,Il(),V()}function K(ge){let ae={skin:Tl,tint:ya,dye:_a}[ge].length;A.air=ge==="tint"?4:0,ge==="tint"&&A.look.hair==="bald"?A.look.hair="short":A.look[ge]=(A.look[ge]+1)%ae,Il(),V()}function Se(){let ge=F();if(!ge)return;let ae=Ne=>{Ne.classList.remove("no"),Ne.offsetWidth,Ne.classList.add("no")};if(ht.coins<ge.price){io(),ae(Wi("buy")),ae(Wi("jar").parentNode);return}ht.coins-=ge.price,ht.owned.push(ge.id),a(),Yf(ld(8,ge.price)),no(),A.party=2.2,A.pop=0,L(),Sa(),Z()}return{S:A,scene:m,camera:g,redress(){A.look&&M.wear(A.look)},open(ge=0){A.on=!0,A.t=0,A.air=A.up=0,A.home=s.parent,m.add(s),s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);for(let ae of s.children)ae.position.z=0,ae.rotation.x=0;document.body.classList.add("build"),de(ge)},close(){A.on=!1,A.home.add(s),s.visible=!0,document.body.classList.remove("build")},step(ge){A.t+=ge,A.pop+=ge,A.party=F1(0,A.party-ge);let ae=A.t,Ne=A.who===2,Ve=innerHeight,Je=ld(Ve/100,innerWidth/178),p=Ne?8.4:3.3,We=Ne?28.7:11.3;Rt.uTime.value=ae;let Vt=A.pop<.55?Gi(A.pop/.55*Da):0,Ge=A.pop<.9?.1*Gi(A.pop*16)*B1(-A.pop*4):0;if(Ne)s.position.y=.22*Vt+(A.party>0?.2*O1(Gi(ae*9)):0),s.scale.set(1-Ge*.3,1+Ge*.7,1-Ge*.3),A.turn+=((A.back?1.75:0)-A.turn)*Z0(3.5,ge),o.step(ge,ae,3,0,.6*Gi(ae*.8));else{let re=ld(1,A.pop/.75),Pe=(1-(1-re)*(1-re))*Da*2,ce=A.party>0;M.root.rotation.y=Da+.35+.42*Gi(ae*.6)+(A.pop<.75?Pe:0),M.root.position.y=.24*Vt+(ce?.18*O1(Gi(ae*9)):0),M.root.scale.set(1-Ge*.5,1+Ge,1-Ge*.5),M.head.rotation.set(0,.1*Gi(ae*.9),.05*Gi(ae*1.7)),M.legs.rotation.y=0,M.sway(ae,3+4*Vt),A.air=F1(0,A.air-ge),A.up+=((A.air>0?1:0)-A.up)*Z0(A.air>0?9:12,ge),!A.air&&A.up<.02&&(A.up=0),M.air(A.up,ae),M.arms.forEach((Oe,P)=>{let R=P?1:-1;ce||A.pop<.5?_.set(R*(.6+.2*Gi(ae*16)),1,.1):P&&ae%9<1.6?_.set(.7+.3*Gi(ae*9),1,-.15):_.set(R*.62,-.8+.05*Gi(ae*2.2),-.05),h.setFromUnitVectors(T,_.normalize()),Oe.quaternion.slerp(h,Z0(12,ge))})}let Ce=Ne?3.75:.86;d.scale.set(Ce,Ne?1.6:1,Ce),b.scale.set(1.35,1,1.35),b.position.y=.014,b.visible=!Ne,v.visible=Ne,v.position.set(-An[0]*s.position.y*.6,.03,-An[2]*s.position.y*.6);let ot=Ne?Da+.8+A.turn+(.55-.1*A.turn)*Gi(ae*.45):.35,je=43.5/100*p,bt=Ne?.3:.12,$e=ad(ot),D=Ne?Gi(ot):-Gi(ot),qt=Ne?-Gi(ot):Gi(ot),rt=ad(ot),tn=Ne?1.75:1.3;g.aspect=innerWidth/Ve,g.fov=2*Math.atan(p/2*(Ve/(100*Je))/We)*180/Da,g.near=We*.7,g.far=We*1.5,g.updateProjectionMatrix(),x.material.uniforms.a.value=g.aspect,E.set($e*je,tn,D*je),g.position.set(E.x+qt*We*ad(bt),tn+Gi(bt)*We,E.z+rt*We*ad(bt)),g.lookAt(E)}}}var{min:iR,max:Xw,sin:cu,cos:z1,random:so}=Math,Yw=i=>i<0?0:i>1?1:i,ud=i=>(i=Yw(i),i*i*(3-2*i)),is=(...i)=>new fe(...i),H1={uSunC:is(.56,.52,.54),uSkyC:is(.46,.48,.58),uGndC:is(.36,.25,.22),uRimC:is(.34,.33,.42),uFogC:jr("#ad948f")},K0={uSunC:is(.5,.46,.45),uSkyC:is(.6,.59,.62),uGndC:is(.46,.39,.36),uRimC:is(.4,.38,.4),uFogC:jr("#dccdbb")},$w={uSunC:is(.88,.88,.92),uSkyC:is(.56,.62,.76),uGndC:is(.46,.5,.6),uRimC:is(.7,.76,.95),uFogC:jr("#e3e8ef")},V1=Qi[0].light,Jw=K0.uFogC,W1=40;function zl(i,e,t,n="vec3(0.055, 0.21, 0.44)",s="vec3(0.13, 0.36, 0.58)"){let r=kt(i),o=new mc;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("nrm",r.attributes.nrm),o.instanceCount=e;let l=new Float32Array(e*4),a=11;for(let m=0;m<l.length;m++)a=a*16807%2147483647,l[m]=m%4===3?((m-3)/4+.5)/e:a/2147483647;o.setAttribute("seed",new ea(l,4));let c=new mt(o,new _i({uniforms:{uTime:Rt.uTime,uL:Rt.uL,uSunC:Rt.uSunC,uSkyC:Rt.uSkyC,uGndC:Rt.uGndC,uFogC:Rt.uFogC,uDent:Rt.uDent,uBend:Rt.uBend,uHeave:Rt.uHeave,uHills:Rt.uHills,uRain:{value:0}},vertexShader:`attribute vec4 seed, nrm; uniform float uTime, uRain; varying vec3 vN, vC; varying vec2 vT; varying float vF; ${Pf}
      vec2 around(vec2 p){ return vec2(mod(p.x - cameraPosition.x, 40.0) - 20.0 + cameraPosition.x, mod(p.y - cameraPosition.z, ${W1}.0) - 35.0 + cameraPosition.z); }
      mat2 turn(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
      void main(){ vec3 w, N = nrm.xyz; ${t} vN = N; vT = (position.xy + position.zz * vec2(0.55, 0.45)) * 0.17 + seed.xz * 7.0; float shade = fract(seed.y * 23.0); vC = mix(${n}, ${s}, shade); vF = smoothstep(60.0, 260.0, distance(w, cameraPosition)) * 0.44; w = bend(w); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,fragmentShader:`uniform sampler2D uDent; uniform vec3 uL, uSunC, uSkyC, uGndC, uFogC; varying vec3 vN, vC; varying vec2 vT; varying float vF;
      void main(){ vec4 t = texture2D(uDent, vT); vec3 N = normalize(normalize(vN) + vec3(0.5 - t.x, 0.5 - t.y, t.x - 0.5) * 1.5); vec3 sun = clamp(dot(N, uL) * vec3(0.74, 0.80, 0.83) + vec3(0.26, 0.20, 0.17), 0.0, 1.0);
      vec3 c = vC * (0.80 + 0.4 * t.z) * (uSunC * sun * 1.25 + mix(uGndC, uSkyC, N.y * 0.5 + 0.5) + 0.07); gl_FragColor = vec4(sqrt(mix(c, uFogC, vF)), 1.0); }`}));return c.frustumCulled=!1,c.visible=!1,c}function G1({scene:i,M:e,world:t,camera:n}){let s=(Z,V,le,he)=>`float big = fract(seed.x * 53.0); vec2 q = ${Z===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${Z}.0 - cameraPosition.x, ${Z}.0) - ${Z/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float y = mod(seed.y * ${V}.0 - uTime * (14.0 + 5.0 * big), ${V}.0);
    float k = smoothstep(${le}, distance(q, cameraPosition.xz)) * step(seed.w, uRain) * (0.75 + 0.5 * big) * ${he}; vec3 p = position * vec3(0.15, 0.22 + 0.12 * fract(seed.z * 17.0), 0.15);
    mat2 spin = turn(seed.y * 40.0), tip = turn(-0.16 + (fract(seed.y * 37.0) - 0.5) * 1.1); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + y * 0.16, y, q.y) + p * k;`,r=zl(e.crumb,190,s(40,16,"2.5, 6.0","1.0")),o=zl(e.crumbFar,460,s(120,30,"28.0, 40.0","2.2")),l=zl(e.splat,90,`float t = uTime * 1.15 + seed.x * 7.0, id = floor(t), f = floor(fract(t) * 11.0) / 11.0; vec2 h = fract(sin(vec2(dot(vec2(id, seed.x), vec2(12.7, 311.7)), dot(vec2(id, seed.z), vec2(26.9, 183.3)))) * 4375.85), q = around(h * vec2(40.0, ${W1}.0));
    float on = step(seed.w, uRain) * smoothstep(3.0, 6.0, distance(q, cameraPosition.xz)), out1 = f < 0.05 ? 0.45 : f < 0.14 ? 0.85 : 1.0, k = on * out1 * (1.0 - smoothstep(0.40, 0.88, f)) * (0.20 + 0.13 * fract(seed.y * 91.0)); float tall = f < 0.05 ? 2.6 : f < 0.14 ? 1.3 : 0.8;
    mat2 spin = turn(h.x * 40.0); vec3 p = position; p.xz = spin * p.xz; N.xz = spin * N.xz; w = vec3(q.x, 0.02, q.y) + vec3(p.x, p.y * tall, p.z) * k;`),a=(Z,V,le)=>`float big = fract(seed.x * 53.0); vec2 q = ${Z===40?"around(seed.xz * 40.0)":`vec2(mod(seed.x * ${Z}.0 - cameraPosition.x, ${Z}.0) - ${Z/2}.0 + cameraPosition.x, mod(seed.z * 120.0 - cameraPosition.z, 120.0) - 122.0 + cameraPosition.z)`}; float high = ${Z===40?"15.0":"30.0"}, y = mod(seed.y * high - uTime * (1.7 + 1.1 * big), high), a = uTime * (0.7 + 0.5 * big) + seed.y * 40.0;
    float k = smoothstep(${V}, distance(q, cameraPosition.xz)) * (0.7 + 0.6 * big) * ${le}; vec3 p = position * vec3(0.17, 0.15, 0.17); mat2 spin = turn(a * 0.8), tip = turn(seed.x * 30.0 + a * 0.5); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x + 0.7 * sin(a), y, q.y + 0.6 * cos(a * 0.8)) + p * k;`,c=new uc(.5).attributes.position,m={n:c.count,pos:c.array,nrm:Int8Array.from({length:c.count*4},(Z,V)=>V%4===3?127:c.array[(V>>2)*3+V%4]*254),col:new Uint8Array(c.count*4).fill(255),idx:Uint16Array.from({length:c.count},(Z,V)=>V)},g=["vec3(0.74, 0.80, 0.92)","vec3(0.94, 0.96, 1.0)"],u=[zl(e.crumbFar,240,a(40,"2.0, 5.0","1.0"),...g),zl(m,420,a(120,"28.0, 40.0","1.2"),...g)],x=zl(e.jungleLeaf,34,"vec2 q = around(vec2(seed.x * 40.0 + uTime * (4.5 + 3.0 * seed.y), seed.z * 40.0 + uTime * 2.2)); float a = uTime * (2.4 + 2.0 * seed.y) + seed.x * 40.0, y = 0.5 + 3.6 * seed.y + 0.7 * sin(a * 0.6); vec3 p = position * (0.17 + 0.10 * fract(seed.x * 31.0)) * smoothstep(3.0, 7.0, distance(q, cameraPosition.xz)); mat2 spin = turn(a), tip = turn(a * 0.7 + seed.z * 9.0); p.xz = spin * p.xz; N.xz = spin * N.xz; p.xy = tip * p.xy; N.xy = tip * N.xy; w = vec3(q.x, y, q.y) + p;","vec3(0.90, 0.28, 0.46)","vec3(1.0, 0.80, 0.36)"),y=new Et,M=lt({backdrop:!0,up:!0,round:!0,lump:.7,freq:.05,haze:.12,tint:[.33,.345,.43],glow:.03}),d=[],f=7,b=()=>(f=f*16807%2147483647)/2147483647;for(let[Z,V,le,he]of[[215,33,1.75,.15],[170,32.5,1.6,.17],[128,31,1.35,.2]])for(let Re=-1.75+b()*.1;Re<1.75;Re+=he*(.85+.3*b())){let K=Z+b()*14,Se=V+(b()-.5)*5;d.push({m:e[b()<.5?"cloud1Far":"cloud2Far"],x:cu(Re)*K,y:Se,z:-z1(Re)*K,s:le*(.85+.4*b()),r:-Re+(b()-.5)*.5,tint:.8+b()*.2})}let S=new mt(kt(ni(d)),M);S.frustumCulled=!1;let v={uDown:{value:0}},T=["bolt1","bolt2"].map(Z=>new mt(kt(e[Z]),new _i({uniforms:v,vertexShader:"attribute vec4 nrm; varying vec3 vN; varying float vH; void main(){ vH = position.y; vN = normalize(mat3(modelViewMatrix) * nrm.xyz); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform float uDown; varying vec3 vN; varying float vH; void main(){ if (vH < 1.0 - uDown) discard; vec3 N = normalize(vN); float l = clamp(dot(N, vec3(-0.55, 0.45, 0.70)) * 0.75 + 0.25, 0.0, 1.0); gl_FragColor = vec4(mix(vec3(0.93, 0.58, 0.16), vec3(1.0, 0.93, 0.56), l), 1.0); }"}))),_=[r,o,l],h=new Et;h.add(...T),h.visible=!1,y.add(S,h),y.visible=!1,i.add(..._,...u,x,y);for(let Z of[...u,x])Z.renderOrder=8;for(let Z of T)Z.frustumCulled=!1;T.forEach(Z=>{Z.renderOrder=-8.4}),S.renderOrder=-8.3,l.renderOrder=-2,r.renderOrder=o.renderOrder=8;let E=12,A=6,I=lt({up:!0,round:!0,lump:.6,freq:.1,tint:[.98,.95,.94],glow:.16}),k=new Bi(kt(e.cloud1Far),I,E);k.frustumCulled=!1,k.visible=!1,i.add(k);let X=new Mn,U=is(),W=is(),N=new oi,B=is(0,1,0),z=(Z,V)=>{let le=cu(Z*127.1+V*311.7)*43758.5;return le-Math.floor(le)},G=Z=>{let V=Math.floor(-n.position.z/A)-1;for(let le=0;le<E;le++){let he=V+le,Re=(he%80+80)%80,K=he%2?1:-1,Se=he*A,ge=K*(11+9*z(Re,1))+1.8*cu(Z*.16+Re),ae=.22+.13*z(Re,2);k.setMatrixAt(le,X.compose(U.set(mn(Se)+ge,ae*3.1+.2*cu(Z*.3+Re*2)+Qp(mn(Se)+ge,-Se,n.position),-Se),N.setFromAxisAngle(B,z(Re,3)*6.28),W.set(ae*1.15,ae*1.45,ae*1.5)))}k.instanceMatrix.needsUpdate=!0},F=is(),L={kind:"sun",cloud:0,wet:0,mist:0,snow:0,wind:0,place:0,next:0,flash:9,boom:0},Y=(Z,V,le,he=0)=>{for(let Se in H1)Rt[Se].value.lerpVectors(V1[Se],H1[Se],Z),he&&Rt[Se].value.lerp(K0[Se],he),L.snow&&Rt[Se].value.lerp($w[Se],L.snow);Rt.uMist.value=he,Rt.uSkyC.value.addScalar(V*.3),Rt.uSunC.value.addScalar(V*.16),Rt.uStorm.value=Z,Rt.uFlash.value=V,Rt.uShade.value=(1-.55*Z)*(1-.45*he),Rt.uWet.value=le,M.uniforms.uGlow.value=.03+.22*V;let Re=1-.3*le;t.ground.uniforms.uTint.value.set(Re,Re*.99,1-.24*le);let K=1-.5*Z;t.clouds.uniforms.uTint.value.set(K,K,K*1.04)},de=Z=>{L.kind=Z,L.mist=Z==="fog"?1:0,L.wet=Z==="rain"||Z==="storm"?1:0,L.cloud=L.wet?Z==="storm"?1:.78:0,L.snow=Z==="snow"?1:0,L.wind=Z==="wind"?1:0,Rt.uSnow.value=L.snow,Rt.uSky.value=L.snow&&Qi[L.place].snow||Qi[L.place].sky,t.snowy(L.snow>0),L.next=3,L.flash=9,L.boom=0,t.rainy(L.wet>0),t.foggy(L.mist>0)};return{S:L,plan(Z,V){if(!Z)return de("sun");let le=Se=>ht[Se]>0?(ht[Se]--,!1):!V,he=le("dry"),Re=le("mist");L.place===3&&le("snow")?(ht.snow=$x(),de("snow")):Re?(ht.mist=b0(),de("fog")):he?(ht.dry=so()<.5?4:5,de(so()<.55?"rain":"storm")):L.place===3&&!V&&so()<.22?de("wind"):de("sun"),Pr()},go(Z){L.place=Z,V1=Qi[Z].light,K0.uFogC=Qi[Z].mist||Jw,Rt.uSky.value=Qi[Z].sky},force:de,clear(){let Z=L.snow;L.snow=0,Y(0,0,0),L.snow=Z,Kc(0)},step(Z){if(L.flash+=Z,L.kind==="storm"&&(L.next-=Z)<=0){L.next=8+so()*7,L.flash=0,L.boom=.9+so()*.9,n.getWorldDirection(F);let K=Math.atan2(F.x,-F.z)+(so()-.5)*.75,Se=36,ge=176,ae=Se*(1.15+so()*.3),Ne=so()<.5;h.position.set(cu(K)*ge,-.075*ge,-z1(K)*ge),h.rotation.y=-K,h.scale.set(so()<.5?-ae:ae,Se+.075*ge-1,ae),T.forEach((Ve,Je)=>{Ve.visible=Je===0===Ne})}L.boom>0&&(L.boom-=Z)<=0&&Zx(.9);let V=L.flash,le=V<.12?ud(V/.12):Math.exp(-(V-.12)*4.2);v.uDown.value=ud(V/.13)*(V<.5?1.1:Xw(0,1.1*(1-ud((V-.5)/.3)))),Y(ud(L.cloud),V<2?le:0,L.wet,L.mist),k.visible=L.mist>0,L.mist&&G(Rt.uTime.value);let he=L.wet>0,Re=L.kind==="storm"?1:he?.7:0;for(let K of _)K.visible=he,K.material.uniforms.uRain.value=Re;Kc(Re);for(let K of u)K.visible=L.snow>0;x.visible=L.wind>0,y.visible=he,he&&y.position.set(n.position.x,0,n.position.z),h.visible=V<1.6},get wet(){return L.wet},get slip(){return L.wet||L.snow*.6},showAll(Z){for(let V of[..._,...u,x,k,y,h,...T])V.visible=Z}}}var q1=[.36,.15,.27],Zt=i=>document.getElementById(i),j0=i=>window.ASSETS&&window.ASSETS[i]||`${i}?v=${25}`,{min:li,max:Gn,abs:vn,sin:Jt,cos:qi,exp:Ua,atan2:Na,floor:zr,PI:ci,hypot:Hl,random:Kn}=Math,Ln=(i,e,t)=>i<e?e:i>t?t:i,Dn=(i,e,t)=>i+(e-i)*t,hs=(i,e)=>1-Ua(-i*e),ws=(i=0,e=0,t=0)=>new fe(i,e,t);window.addEventListener("error",i=>{Zt("stats").textContent=`problem: ${i.message} \xB7 v${25}`});window.addEventListener("unhandledrejection",i=>{Zt("stats").textContent=`problem: ${i.reason&&i.reason.message||i.reason} \xB7 v${25}`});async function Zw(){let i=Zt("view"),e;try{e=new wf({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Zt("loading").classList.add("no"),Zt("stats").textContent=`no 3D \xB7 v${25} \xB7 ${navigator.userAgent}`;return}e.outputColorSpace=Ko,e.setPixelRatio(1),e.setClearColor(15771752,1);let t=new jo,n=new Oi(46,16/9,.5,700);Rt.uTex.value=yx(),Rt.uDent.value=vx(),Rt.uBend.value=jp;let s=w=>new Promise((Q,oe)=>new dc().load(j0(w),Q,void 0,()=>oe(new Error(w)))),r=async w=>{if(window.ASSETS)return Lf(Uint8Array.from(atob(window.ASSETS[w].split(",")[1]),oe=>oe.charCodeAt(0)).buffer);let Q=await fetch(j0(w));if(!Q.ok)throw new Error(`${w} ${Q.status}`);return Lf(await Q.arrayBuffer())},[o,l,a,c,m,g,u,x,y]=await Promise.all([r("models.bin"),r("garden.bin"),r("jungle.bin"),r("farm.bin"),s("shadows.png"),s("shadows2.png"),s("shadows3.png"),s("shadows4.png"),s("shadows5.png")]),M={...o,...l,...a,...c},d={};for(let w of["coin","coinFar","puff","loon"])d[w]=kt(M[w]);let f=_0(M);for(let w of Al)d[w]=f.get(w);let b=[Rx(t,M,m),Ux(t,M,u),Ox(t,M,x),Wx(t,M,y)],S=b[0];t.add(Mx());let v=G1({scene:t,M,camera:n,world:{get ground(){return S.ground},get clouds(){return S.clouds},rainy:w=>S.rainy(w),foggy:w=>S.foggy(w),snowy:w=>{S.snowy&&S.snowy(w)}}}),T=lt({lump:.45,freq:.36,round:!0}),_=lt({lump:.4,freq:.7,round:!0}),h=new Et;h.name="ute",t.add(h);let E=qx(f,M),A=Xx();A.set(ht.ute);let I=[["panels","front"],["tray","back"]].map((w,Q)=>{let oe=new Et,De=new Et;return De.add(new mt(E[w[0]],A.mats[Q]),new mt(E[w[1]],T)),oe.add(De),h.add(oe),{g:oe,shell:De}}),k=I[1].shell,X=Af.map(([w,Q,oe],De)=>{let Ke=new Et,vt=new mt(f.get("wheel"),_);return Ke.position.set(w,Q,oe),Ke.add(vt),I[De<2?0:1].g.add(Ke),{hub:Ke,w:vt,x:w,y:Q,z:oe,up:0}}),U={y:0,pitch:0,roll:0},W=(w,Q,oe)=>{let De=0;for(let Ke of[-.24,0,.24,oe])for(let vt of[-.11,.11])De=Gn(De,S.under.at(Ke-Q,w+vt-mn(Ke-Q))-(vn(Ke)===.24?.05:0));return De},N=(w,Q,oe,De,Ke)=>{let vt=qi(oe),Ut=Jt(oe),Ft=p.speed*.045*(qi(p.spin)<0?-1:1);for(let Qn of X){let Es=De*W(w+Qn.x*vt+Qn.z*Ut,Q-Qn.x*Ut+Qn.z*vt,Ft);Qn.up+=(Es-Qn.up)*hs(Es>Qn.up?30:12,Ke)}let[_t,$t,Hn,On]=X.map(Qn=>Qn.up),jn=($t-_t+On-Hn)/4/.93,Xi=(Hn+On-_t-$t)/2/3.06,ps=(_t+$t+Hn+On)/4+.25*Xi;U.y=ps,U.roll=.6*jn,U.pitch=-.6*Xi;for(let Qn of X)Qn.hub.position.y=Qn.y+Ln(Qn.up-ps-.6*(jn*Qn.x+Xi*Qn.z),-.14,.14)},B=null,z=!1,G={get:(w,Q)=>(z&&B?B:f).get(w,Q)},F=$c(G,_),{root:L,chest:Y,head:de,arms:Z}=F;L.position.set(...Mr),k.add(L);let V=[.74,.7,.72],le=lt({lump:.4,freq:.7,round:!0,tint:V}),he=$c(f,le,{seated:!0}),Re=U1(f,I[0].shell,k),K=N1(f);h.add(K.root);let Se,ge=Mr,ae=!1,Ne=()=>p.mode==="title"?ht.toys:p.toys,Ve=()=>{},Je=w=>{Ve(),ae=w,I.forEach(Q=>{Q.g.visible=!w}),K.root.visible=w,ge=w?J0.mate:Mr,(w?K.deck:k).add(L),(w?K.deck:I[0].shell).add(he.root),L.position.set(...ge),he.root.position.set(...w?J0.driver:[.44,.85,-.5]),he.root.scale.setScalar(w?1:.82),le.uniforms.uTint.value.set(...w?[1,1,1]:V),he.open=w,he.look&&he.wear(he.look)},p={stage:"go",run:20,hat:null,lost:!1,y:0,vy:0,gap:0,shock:0,slowT:0,slowV:0,peek:0,dodge:1,wet:!1,plan:{hat:0,cut:1},tally:{},toys:[],mode:"title",s:20,o:0,vo:0,skid:0,drift:0,place:0,nose:0,tilt:0,speed:8,wheel:0,steer:0,yaw:0,lean:0,count:0,grab:0,party:0,view:0,time:0,camYaw:ls(20),puffT:0,face:.5,fly:null,f:1,turn:0,spin:0,look:0,from0:0,swing:1,tapped:-9,whirl:0,quake:0,high:0,brace:!1,five:0,bump:0,asked:0,roam:0};Je(!1);let We=w=>{if(w=w&&!!B,w!==z){z=w;for(let Q of Al)d[Q]=G.get(Q);d.mine=Wf(G,ht.looks[0]),F.wear(ht.looks[0]),Se=void 0}},Vt=()=>{d.mine=Wf(G,ht.looks[0]),F.wear(ht.looks[0]),he.wear(ht.looks[1]),he.arms.forEach((Q,oe)=>{let De=oe?1:-1;Q.quaternion.setFromUnitVectors(ws(0,-1,0),ws(-De*.06,-.16,-1).normalize())}),A.set(ht.ute),Re.show(Ne());let w=tr.find(Q=>Q.id===ht.ute);K.colour([1,3,5].map(Q=>parseInt((w.id==="rainbow"?"#f07db0":w.c).slice(Q,Q+2),16))),Se=void 0};Vt();let Ge=(()=>{let w=new hi(Zr.ute*2,Zr.ute*2,5,5);w.rotateX(-ci/2);let Q=w.attributes.uv;for(let De=0;De<Q.count;De++)Q.setXY(De,Q.getX(De)/4,.75+Q.getY(De)/4);let oe=new mt(w,Wn(m,.66));return oe.position.y=.055,oe.renderOrder=-3,oe.material.depthTest=!1,oe.frustumCulled=!1,t.add(oe),oe})(),[Ce,ot]=["ride","robot"].map(w=>{let Q=Pc[w],oe=new hi(Q*2,Q*2,5,5),De=Object.keys(Pc).indexOf(w),Ke=oe.attributes.uv;oe.rotateX(-ci/2);for(let Ut=0;Ut<Ke.count;Ut++)Ke.setXY(Ut,(De%4+Ke.getX(Ut))/4,(1-zr(De/4)+Ke.getY(Ut))/2);let vt=new mt(oe,Wn(g,.66));return vt.position.y=.055,vt.renderOrder=-3,vt.material.depthTest=!1,vt.frustumCulled=!1,vt.visible=!1,t.add(vt),vt}),je=new mt(kt(M.woolly),_);je.visible=!1,je.t=9,I[0].shell.add(je);let bt=new mt(f.get("gift"),_);bt.visible=!1,h.add(bt);let $e=C1(f,M,A,T,_),D={k:0,to:0,left:0,wind:1,rate:1,show:-1,clicks:0,spin:0,dash:0,quake:0,five:0,fiveT:0,face:0,wiggle:0,up:!1};h.add($e.root),p.bot=D,Object.defineProperty(p,"tall",{get:()=>ae||D.k>.5});let qt=new mt(f.get("key"),_);qt.position.set(...rd),qt.scale.setScalar(od),qt.visible=!1,k.add(qt);let rt=new mt(qt.geometry,_);rt.visible=!1,rt.frustumCulled=!1,t.add(rt);let tn=w=>{if(w!==D.up&&(D.up=w,$e.root.visible=w,I.forEach(Q=>{Q.g.visible=!w}),(w?$e.torso:k).add(L),(w?$e.torso:I[0].shell).add(he.root),ge=w?$e.seat:Mr,L.position.set(...ge),he.root.position.set(.44,w?.32:.85,w?-.2:-.5),!w)){Re.show(Ne());for(let Q of Ne())Re.pop(Q)}};Ve=()=>{D.k=D.to=D.dash=D.face=0,D.show=-1,rt.visible=!1,tn(!1)};for(let w of[h])w.traverse(Q=>{Q.frustumCulled=!1});let re=14,Pe=48,ce=56,Oe=40,P=56,R=(w,Q,oe)=>{let De=new Bi(w,Q,oe);return De.frustumCulled=!1,De.instanceMatrix.setUsage(Tc),t.add(De),De},$=R(d.coin,lt({lump:.5,freq:.62,glow:.07}),Pe),pe=R(d.coinFar,$.material,Pe),_e=lt({lump:.4,freq:.4,round:!0}),Be=[null,[150,104,214],[84,156,226]].map(w=>R(w?f.get("loon",{pink:w}):d.loon,_e,6)),Ze=R(d.puff,lt({tint:[.8,.29,.12],lump:.6,freq:.32,glow:.12}),ce),be=R(kt(M.crumb),lt({tint:[.93,.5,.012],lump:.8,freq:.3,glow:.12}),Oe),Me=(()=>{let Q=new Uint8Array(4096);for(let De=0;De<1024;De++){let Ke=Hl(De%32-15.5,zr(De/32)-15.5)/15.5;Q[De*4]=255*Ln(1-Ke,0,1)**1.3*1,Q[De*4+3]=255}let oe=new Ks(Q,32,32);return oe.magFilter=oe.minFilter=vi,oe.needsUpdate=!0,oe})(),st=new hi(1,1);st.rotateX(-ci/2);let xt=R(st,Wn(Me,.7),Pe);xt.position.y=.07,xt.renderOrder=-3,xt.material.depthTest=!1;let O=R(kt(M.crumb),lt({tint:[.1,.31,.54],lump:.8,freq:.3,glow:.12}),P),we=[],ze=[],it=[],ut=[];for(let w=0;w<P;w++)ut.push({t:9,life:1});for(let w=0;w<ce;w++)ze.push({t:9,life:1});for(let w=0;w<Oe;w++)it.push({t:9,life:1});p.hat=d.mine?"mine":null;let Ye={x:0,y:0,seen:!1},Pt={l:0,r:0},Fe=w=>Object.assign(w,{fly:-1,big:1,drop:1,pay:-1,dur:0,wait:0,gone:!!w.extra}),Xt=w=>p.s+w.run-p.run,Tt=w=>(w.lane?aa(w.run,w.lane):mn(Xt(w)))+w.o,Qe=w=>!w.lane||!ct.lane||w.lane===ct.lane,ee=w=>(w.run-p.run)*p.f,Ee=w=>w.kind==="high"||w.kind==="loon";function ve(){we.length=0;for(let vt=0;vt<re;vt++)we.push(Fe({extra:!0,i:vt,run:0,o:0,y:1.35}));if(p.mode==="title")return;let w=0,Q=ge[1]+3.5,oe=(vt,Ut,Ft,_t)=>we.push(Fe({i:we.length,run:vt,o:Ut,y:Ft,kind:_t,lane:w})),De=(vt,Ut=vt)=>!Lt.tight(vt,w)&&!Lt.tight(Ut,w)&&!su(p).some(Ft=>vt<Ft.at+13&&Ut>Ft.at-13)&&!(p.place===3?Yc.filter(Ft=>!Ft.lane||Ft.lane===w):W0).some(Ft=>vt<Ft.at+8&&Ut>Ft.at-8),Ke=(vt,Ut)=>Lt.coinAt(vt)||3.4*Jt(Ut*.95)+.9*Jt(Ut*2.3);for(let[vt,Ut,Ft]of p.place===3?[[0,34,208],[-1,214,1004],[1,214,1004],[0,1012,fi-26]]:[[0,34,fi-26]]){w=vt;for(let _t=Ut,$t=0,Hn=0;_t<Ft;$t++){if(!De(_t)){_t+=3,$t--;continue}if(p.mode==="drive"){oe(_t,Ke(_t,$t),1.35,"road"),_t+=17;continue}let On="ccaccl"[Hn%6],jn=!Lt.busy(_t,w)&&De(_t,_t+6);if(Hn++,On==="a"&&jn){let Xi=p.mode==="both"?Ln(Ke(_t,$t),-2.2,2.2):0;[-.2,.15,-.2].forEach((ps,Qn)=>oe(_t+Qn*2.7,Xi+.25*(Qn-1),Q+ps,"high")),_t+=5.4+14}else On==="l"&&jn?(oe(_t,p.mode==="both"?Ln(Ke(_t,$t),-2.2,2.2):.3*Jt($t),Q+1.15,"loon"),_t+=15):p.mode==="both"?(oe(_t,Ke(_t,$t),1.35,"road"),_t+=14):(oe(_t,($t%2?1:-1)*(3.3+2.9*vn(Jt($t*1.7))),1.9+1.7*vn(Jt($t*2.9+1)),"side"),_t+=13)}}}let qe=Kn()<.5?1:-1;function He(w){let Q=p.place===3;if(ct.on=Q&&p.mode!=="title",ct.shift=p.run-p.s,Rt.uHills.value.set(Q?ct.on?2:1:0,ct.shift),!ct.on){ct.m=ct.lane=0;return}let oe=Vn(p.run),De=ct.m*oe+p.o,Ke=p.mode!=="collect";if(p.run<If-14)ct.lane=0;else if(p.run>=If&&p.run<1020&&(!ct.lane||Ke&&p.run<If+10&&De*ct.lane<-.5)){let Ut=ct.lane;ct.lane=Ke&&vn(De)>.6?Math.sign(De):Ut||p.plan.lane,Ut||(qe=-ct.lane)}let vt=ct.m+Ln(ct.lane-ct.m,-w/.6,w/.6);p.o-=(vt-ct.m)*oe,ct.m=vt}function dt(w){p.place=w,er(w),S=b[w],b.forEach(oe=>{oe.root.visible=oe===S}),v.go(w),Rt.uDusk.value.set(...Qi[w].dusk||q1),Ze.material.uniforms.uTint.value.set(...Qi[w].dust);for(let oe of[Ge,Ce,ot,xt])oe.material.depthTest=w===3;let Q=document.documentElement.classList;b.forEach((oe,De)=>Q.toggle("in"+De,De===w))}function St(w,Q=!1){let{hat:oe,lost:De}=p,Ke=Q&&p.place<b.length-1;Q&&(ht.place=Ke?p.place+1:0,ht.found=Gn(ht.found,ht.place),Pr()),dt(ht.place),p.paused=!1,p.mode=w,p.stage="go",document.body.className=w;let vt=w!=="title",Ut=Ke?ae:p.next==="ride"||ht.ride===0;Ke||(p.rode=p.next==="ride",vt&&!Ut&&ht.ride--),Ut!==ae&&Je(Ut),p.riding=Ut,Ve(),D.wind=1,D.dash=D.quake=D.think=0,p.gift&&(p.gift=null,bt.visible=!1),Zt("prize").className="",Zt("counter").classList.remove("full"),Yt(),Ke||(p.toys=[...ht.toys]),Re.show(Ne()),Object.assign(p,{s:vt?0:20,run:vt?0:20,o:0,vo:0,skid:0,drift:0,yaw:0,y:0,vy:0,gap:0,shock:0,slowT:0,peek:0,party:0,grab:0,nose:0,tilt:0,f:1,turn:0,spin:0,look:0,tapped:-9,whirl:0,quake:0,bump:0,asked:0,roam:0,brace:!1,chestT:0,target:null,hat:d.mine?"mine":null,lost:!1,view:vt?1:0,speed:vt?2:8,tally:{},plan:{hat:Kn()<.6?0:1,cut:Kn()<.4?0:1,bee:zr(Kn()*3),grub:zr(Kn()*3),lane:qe},fly:null}),Ke&&Object.assign(p,{hat:oe,lost:De}),Q&&(Object.assign(p,{y:10.5,vy:-1,party:1.6}),t1()),ct.m=ct.lane=0,He(0),p.camYaw=ls(p.s),vt&&p.next&&!Ut?v.force(p.next):v.plan(vt,Ut),v.S.snow&&Ze.material.uniforms.uTint.value.set(.86,.9,.98),vt&&(p.next=null,Dt());for(let Ft of[ze,it,ut])for(let _t of Ft)_t.t=9;Lt&&Lt.fresh(),Bt.price(0),xe.t=-1,xe.long=C,Mt.pad=null,Ot(Ke?p.count:0,!0),ve(),ye.fresh(),Ye.x=0,Ye.seen=!1,pt=null,h.visible=!0}let Wt=(w,Q,oe)=>{w.style.transform=`translateY(${(100-96*li(1,Q/oe)**.9).toFixed(1)}%)`},Qt=w=>{ht.coins=Ln(ht.coins+w,0,ba),Pr(),Wt(Zt("heap2"),ht.coins,ba)},Ot=(w,Q)=>{p.count=w,p.gift&&p.gift.t<1.3&&(w=Jc),La(Zt("count"),w),Wt(Zt("heap"),w,Jc);let oe=Zt("counter");oe.classList.remove("bump"),oe.offsetWidth,w&&!Q&&oe.classList.add("bump")},Bt={travel(){zt(()=>St(p.mode,!0),!0)},mateHead(w,Q){de.updateWorldMatrix(!0,!1),w.set(0,Q?0:.3,0).applyMatrix4(de.matrixWorld)},leap(w){xe.t=0,xe.got=!0,xe.kind=0,xe.long=Ln(w+C/2,C,1.9),Nl(),Bt.count("jump")},hang(w){xe.t>=0&&(xe.long=Gn(xe.long,xe.t+w+C/2))},bump(){p.bump=14,p.speed=0,p.vy=3.4,p.y=Gn(p.y,.01),p.nose=.1,p.shock=.9,cs()},slow(w,Q){p.slowV=w,p.slowT=Q},hop(w){p.vy=w,p.y=Gn(p.y,.01)},party(w){p.party=w},count(w){p.tally[w]=(p.tally[w]||0)+1},price(w){Zt("price").style.display=w?"":"none",La(Zt("cost"),w)},spill(){let w=li(5,p.count);if(!w){io();return}let Q=0;Bt.mateHead(Ni);for(let oe of Kt(w))Object.assign(Fe(oe),{gone:!1,run:p.run+14+Q*5,o:Ln(p.o*.5+(Q%2?1:-1)*(.6+Kn()*2.4),-4,4),y:1.35,drop:0,wait:Q*.05,from:Ni.clone()}),Q++;Ot(p.count-Q),Qt(-Q),io(),Kx(Q)},pay(w,Q){let oe=0;Bt.mateHead(Ni);for(let De of Kt(w))Object.assign(Fe(De),{gone:!1,pay:0,wait:oe*.11,from:Ni.clone(),to:Q.clone()}),oe++;Ot(Gn(0,p.count-w)),Qt(-w)},treat(w,Q){let oe=0;for(let De of Kt(Q))Object.assign(Fe(De),{gone:!1,run:p.run,fly:0,dur:.45+oe*.16,from:ws(w.x+(oe-(Q-1)/2)*.5,w.y+.3*(oe%2),w.z)}),oe++},puffs(w,Q){for(let oe of ze){if(!Q)break;if(oe.t<oe.life)continue;Q--;let De=Kn()*6.283;Object.assign(oe,{t:0,life:.7+Kn()*.4,x:w.x+qi(De)*.4,y:.25,z:w.z+Jt(De)*.4,vx:qi(De)*3,vy:.8+Kn(),vz:Jt(De)*3,size:.45+Kn()*.4,r:Kn()*6})}},drops(w,Q,oe,De){for(let Ke of ut){if(!Q)break;if(Ke.t<Ke.life)continue;Q--;let vt=Kn()*6.283,Ut=.4+Kn()*.6;Object.assign(Ke,{t:0,life:De?.45:.8,x:w.x,y:w.y,z:w.z,vx:qi(vt)*oe*Ut,vz:Jt(vt)*oe*Ut,vy:(De?1.6:3)+Kn()*oe,size:(De?.1:.16)+Kn()*.14})}},wool(w){w?(je.t=0,je.visible=!ae):je.visible=!1},woolly:()=>je.visible,sky:()=>v.S,mills:w=>{S.windy&&S.windy(w)},reveal(){return D.show=0,ht.robot||(ht.robot=1,Pr()),ae?4.4:j1},fold(){D.show=-1,D.face=0,Wl=0,p.party=0,rt.visible=!1,D.up&&fu(.45)},five(w){D.five=w,D.fiveT=1.1,Kf()},burst:(...w)=>ke(...w),hand:w=>w.copy(fs),ended(){let w=Zt("won");w.innerHTML="",p.toys.forEach(Q=>{let oe=vs.findIndex(Ke=>Ke.id===Q),De=document.createElement("i");De.style.backgroundPosition=`${oe%7*100/6}% ${zr(oe/7)*100}%`,w.appendChild(De)}),Zt("end").classList.toggle("loot",p.toys.length>0)}},Kt=w=>{let Q=we.filter(oe=>oe.extra&&oe.fly<0&&oe.pay<0&&oe.drop>=1);return[...Q.filter(oe=>oe.gone),...Q.filter(oe=>!oe.gone&&ee(oe)<-14)].slice(0,w)};function Tn(w,Q){if(w.gone||w.fly>=0||w.drop<1)return;let oe=Xt(w);if(Ee(w)&&Bt.count("high"),w.kind==="loon"){w.gone=!0,wn.set(Tt(w),w.y,-oe),ke(wn,16,5),eu(),Bt.treat(wn.setY(w.y-1.2),2),Bt.count("pop");return}w.fly=0,w.dur=0,w.from=ws(Tt(w),w.y,-oe),p.grab=.45,p.target=w,Q||Ro()}function J(){let w=vs.map(vt=>vt.id),Q=w.filter(vt=>!p.toys.includes(vt)),oe=Q.filter(vt=>!ht.won.includes(vt)),De=oe.length&&Kn()<.6?oe:Q.length?Q:w,Ke=De[zr(Kn()*De.length)];ht.won.includes(Ke)||ht.won.push(Ke),p.toys.includes(Ke)||p.toys.push(Ke),p.gift={id:Ke,t:0},Ot(Gn(0,p.count-Jc),!0),Pr(),Qx(),Zt("counter").classList.add("full")}function Te(w,Q){let oe=p.gift;if(!oe)return;let De=oe.t;oe.t+=w;let Ke=oe.t,vt=ae?5.6:3.7,Ut=Ft=>De<Ft&&Ke>=Ft;if(Ut(1.3)&&(Zt("counter").classList.remove("full"),Ot(p.count,!0),Bt.party(3.2)),bt.visible=Ke>1&&Ke<2.5,bt.visible){let Ft=li(1,(Ke-1)/.45),_t=Gn(0,Ke-1.45),$t=.22*Ua(-_t*6)*qi(_t*24)*(Ke>1.45?1:0),Hn=Ke>2.25?1+(Ke-2.25)*1.6:1;bt.position.set(0,Dn(vt+7,vt,Ft*Ft),.6),bt.scale.set(Hn*(1+$t*.6),Hn*(1-$t),Hn*(1+$t*.6)),bt.rotation.set(0,.5,Ke>1.6?.13*Jt((Ke-1.6)*34)*li(1,(Ke-1.6)*2):0)}if(Ut(1.45)&&Hi(),Ut(2.5)){bt.getWorldPosition(Ni),Bt.burst(Ni.clone(),40,8),$f(),no(),Re.show(Ne()),Re.pop(oe.id);let Ft=vs.findIndex(_t=>_t.id===oe.id);Zt("prize").firstElementChild.style.backgroundPosition=`${Ft%7*100/6}% ${zr(Ft/7)*100}%`,Zt("prize").className="on"}Ut(2.7)&&cs(),Ke>5.4&&(Zt("prize").className="",p.gift=null)}function Ae(w,Q){Ot(p.count+1),Qt(1),Zc(p.count-1),w.gone=!0,ke(Q,7,3),p.count>=Jc&&!p.gift?J():p.count%10===0&&(p.party=2.2,no(),ke(Q,26,6))}function ke(w,Q,oe){for(let De of it){if(!Q)break;if(De.t<De.life)continue;Q--;let Ke=Kn()*6.283,vt=Kn();De.t=0,De.life=.6+Kn()*.5,De.x=w.x,De.y=w.y,De.z=w.z,De.vx=qi(Ke)*oe*vt,De.vz=Jt(Ke)*oe*vt-p.speed*p.f*.8,De.vy=2+Kn()*oe,De.size=.12+Kn()*.14}}let at=()=>{let w=null,Q=1,oe=ws(),De=n.aspect;for(let Ke of we){if(Ke.gone||Ke.fly>=0||Ke.drop<1||!Qe(Ke))continue;let vt=ee(Ke),Ut=Xt(Ke),Ft=Tt(Ke);if(vt>(v.S.mist?40:62)||vt<-9||(oe.set(Ft,Ke.y+yl(Ft,-Ut,n.position),-Ut).project(n),oe.z>1||vn(oe.x)>1.1))continue;let _t=Hl(n.position.x-Ft,n.position.z+Ut),$t=.6/(_t*.4245),Hn=Hl((oe.x-Ye.x)*De,oe.y-Ye.y)/Gn(.17,$t*1.7);Hn<Q&&(Q=Hn,w=Ke)}return w},pt=null,At="remote",nn=w=>{At="remote",Ye.x=w.clientX/innerWidth*2-1,Ye.y=1-w.clientY/innerHeight*2,Ye.seen=Ye.steer=!0,Pt.l=Pt.r=0},Le=window.PointerEvent?"pointer":"mouse";addEventListener(Le+"move",nn,{passive:!0}),addEventListener(Le+"down",w=>{nn(w),Ao(),!(Nt.S.on||p.paused)&&(w.target.closest&&w.target.closest("button")||Lt.press(!0)||se("pointer"))});let xe={t:-1,kind:3,land:9,got:!1},C=.9,H=1.55;function se(w){if(!(p.mode==="title"||p.stage!=="go"||p.paused||Nt.S.on||p.tapBy!==w&&p.time-p.tapped<.3)&&(p.tapped=p.time,p.tapBy=w,!(ht.robot&&!ae&&(p.mode==="drive"||w==="driver")&&(tm()||w==="driver")))){if(Lt.feed(fs)){p.grab=.35,p.target=null;return}if(w==="pointer"&&p.mode==="collect"){let Q=at();if(Q&&!Ee(Q)){Tn(Q);return}}xe.t<0&&(xe.t=0,xe.got=!1,xe.long=C,xe.kind=(xe.kind+1)%4,Nl(),Bt.count("jump"))}}let ie=1.5,ue=()=>we.some(w=>!w.gone&&Qe(w)&&w.fly<0&&ee(w)<-5&&ee(w)>-170),et=()=>p.mode!=="title"&&p.stage==="go"&&!p.paused&&!(p.turn>0)&&p.y<.2&&p.run<fi-58&&!Lt.cutting&&!Lt.tied&&(p.f<0||p.run>14),Ie=()=>{p.turn>0||(p.asked=1.6,Xe())},Xe=()=>{if(et()){let w=p.f>0;p.asked=0,tt(),p.roam=w&&!ue()?7:0}};function tt(){et()&&(p.turn=ie,p.from0=p.spin,p.swing=p.o*p.f>0?1:-1,Ye.steer=!1,Ye.x=0,i1(),Bt.count("turn"))}Zt("bot").onclick=()=>{se("driver"),Zt("bot").blur()},Zt("turn").onclick=()=>{Ie(),Zt("turn").blur()};let gt="",Dt=()=>{Zt("about").textContent=p.next?`next drive: ${{fog:"fog",rain:"rain",storm:"thunderstorm",ride:"dinosaur ride",wind:"windy",snow:"snow"}[p.next]}`:gt};Zt("corner").onclick=()=>{if(p.mode!=="title"||yt)return;let w=[null,"fog","rain","storm","ride",...p.place===3?["wind","snow"]:[]];p.next=w[(w.indexOf(p.next||null)+1)%w.length],Ao(),Lr(),Dt();let Q=p.next==="ride"||ht.ride===0;Q!==ae&&(Je(Q),p.riding=Q)};let Yt=()=>{let w=p.mode!=="title"&&Mt.on;Zt("tip").className=w?"on":"",p.tip=w?8:0},yt=!1,zt=(w,Q)=>{yt||(yt=!0,Q||(Ao(),Lr(),w!=="title"&&fn()),Zt("wipe").className="on",setTimeout(()=>{typeof w=="function"?w():St(w),setTimeout(()=>{Zt("wipe").className="",yt=!1},90)},230))},fn=()=>{try{if(!document.fullscreenElement){let w=document.documentElement.requestFullscreen();w&&w.catch(()=>{})}}catch{}};Zt("drive").onclick=()=>zt("drive"),Zt("collect").onclick=()=>zt("collect"),Zt("both").onclick=()=>zt("both"),Zt("build").onclick=Zt("me").onclick=()=>zt(()=>Nt.open(p.mode==="drive"?1:0)),Zt("home").onclick=()=>zt("title"),Zt("again").onclick=()=>{Lt.choosing?zt(p.mode):Lt.poke()},Zt("next").onclick=()=>{if(!Lt.choosing||yt){Lt.poke();return}Lr(),Lt.dive(),Zt("next").blur()},b.forEach((w,Q)=>{Zt("to"+Q).onclick=()=>{Q===p.place?(Ao(),cs(),p.party=1.2):zt(()=>{ht.place=Q,ht.found=Gn(ht.found,Q),Pr(),St("title")})}}),Zt("pads").onclick=()=>{Ao(),Lr(),setTimeout(()=>{location.href=`pads.html?v=${25}`},150)};let dn={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},xn=()=>Nt.S.on||p.paused||p.mode==="title"||p.stage==="end",ei=()=>{M0(!1,0),Kc(0),Qc(0),tu(0)},It=w=>{w===!!p.paused||w&&(yt||Nt.S.on||p.mode==="title"||p.stage==="end")||(p.paused=w,document.body.classList.toggle("paused",w),w?(ei(),Pt.l=Pt.r=0):(Ye.seen=!1,document.activeElement&&document.activeElement.blur()),Lr())};Zt("onward").onclick=()=>It(!1),Zt("home3").onclick=()=>zt("title"),Zt("halt").onclick=()=>It(!0),Zt("me3").onclick=Zt("me").onclick,addEventListener("keydown",w=>{let Q=dn[w.key];if(w.key==="Enter"&&!xn()&&!(document.activeElement&&document.activeElement.closest("button"))&&!w.repeat){w.preventDefault(),Lt.press(!1)||se("key");return}if(Q){if(Q[1]>0&&!xn()&&!w.repeat&&!(Mt.on&&vn(Mt.y)>.3)&&Ie(),w.preventDefault(),xn()){At="pad",w.repeat||ui(...Q);return}Q[0]&&(Q[0]<0?Pt.l=1:Pt.r=1,w.repeat||Lt.pick(Q[0]))}});function ui(w,Q){let oe=document.activeElement,De=[...document.querySelectorAll("button")].filter($t=>$t.offsetWidth&&getComputedStyle($t).visibility!=="hidden"),Ke=$t=>{let Hn=$t.getBoundingClientRect();return[Hn.left+Hn.width/2,Hn.top+Hn.height/2]};if(!De.includes(oe)){(Nt.S.on?Zt("shelf").firstChild:p.paused?Zt("onward"):p.stage==="end"?Zt("next"):w>0?Zt("collect"):Zt("drive")).focus({focusVisible:!0});return}let[vt,Ut]=Ke(oe),Ft=null,_t=1e9;for(let $t of De){if($t===oe)continue;let[Hn,On]=Ke($t),jn=(Hn-vt)*w+(On-Ut)*Q,Xi=vn((Hn-vt)*Q)+vn((On-Ut)*w);if(jn<8||Xi>jn*2.2)continue;let ps=jn*(Xi<(w?oe.offsetHeight:oe.offsetWidth)*.4?.4:1)+Xi*1.8;ps<_t&&(_t=ps,Ft=$t)}Ft&&(Ft.focus({focusVisible:!0}),Ro())}let Mt={x:0,y:0,tilt:0,on:!1,down:!1,side:0,wait:0,back:!1,again:0,pad:null,pull:0},en=()=>{let w=document.activeElement&&document.activeElement.closest("button");return w&&w.offsetWidth&&getComputedStyle(w).visibility!=="hidden"?w:null},rn=!1,q=()=>{let w=At==="pad"&&xn();if(w!==rn&&(rn=w,document.documentElement.classList.toggle("steer",w)),w&&!yt&&!en()){let Q=Nt.S.on?Zt("shelf").firstChild:p.paused?Zt("onward"):p.stage==="end"?Zt("next"):Zt("drive");Q&&Q.focus({focusVisible:!0})}};function me(w){if(q(),(Mt.wait-=w)>0)return;let Q=null,oe=0,De=0,Ke=!1,vt=!1,Ut=!1;try{for(let On of navigator.getGamepads?navigator.getGamepads():[])if(On&&On.connected&&On.axes.length>1&&On.buttons.length){let jn=Es=>!!(On.buttons[Es]&&On.buttons[Es].pressed),Xi=(jn(15)?1:0)-(jn(14)?1:0)||On.axes[0],ps=(jn(13)?1:0)-(jn(12)?1:0)||On.axes[1];Q=On;let Qn=p.mode==="both"&&!xn();Qn&&Mt.pad===null&&(vn(Xi)>.5||vn(ps)>.5)&&(Mt.pad=On.index),(!Qn||Mt.pad===null||Mt.pad===On.index)&&(vn(Xi)>vn(oe)&&(oe=Xi),vn(ps)>vn(De)&&(De=ps));{let Es=jn(0)||jn(1)||jn(2)||jn(3);Qn&&ht.robot&&Mt.pad===On.index?Ut=Ut||Es:Ke=Ke||Es}vt=vt||jn(8)||jn(9)||jn(16)||jn(17)||jn(4)&&jn(5)}}catch{Q=null}if(!!Q!==Mt.on&&(Mt.on=!!Q,document.documentElement.classList.toggle("pad",Mt.on),Yt()),!Q){Mt.wait=.5,Mt.x=Mt.y=0,Mt.pad=null;return}Mt.y=De;let Ft=At==="pad";(Ke||Ut||vt||vn(oe)>.5||vn(De)>.5)&&(At="pad"),Mt.x=vn(oe)<.15?0:(oe-.15*Math.sign(oe))/.85;let _t=vn(De)>vn(oe)&&vn(De)>.6?Math.sign(De):0,$t=_t?0:oe>.6?1:oe<-.6?-1:0,Hn=($t||_t)&&($t!==Mt.side||_t!==Mt.tilt);if(Hn?Mt.again=.45:($t||_t)&&xn()&&(Mt.again-=w)<=0&&(Mt.again=.17,Hn=!0),Hn&&(xn()?Ft&&en()&&ui($t,_t):$t&&p.stage!=="go"&&Lt.pick($t)),Mt.side=$t,Mt.tilt=_t,De>.5&&De>vn(oe)*.85&&!xn()){let On=Mt.pull;Mt.pull+=w,On<.13&&Mt.pull>=.13&&Ie()}else De<.35&&(Mt.pull=0);if(Ke&&!Mt.down)if(Ao(),xn()){let On=en();On&&rn&&On.click()}else Lt.press(!1)||se("pad");Ut&&!Mt.drv&&(Ao(),Lt.press(!1)||se("driver")),Mt.drv=Ut,Mt.down=Ke,vt&&!Mt.back&&(Nt.S.on?Zt("done").click():p.stage==="end"?zt("title"):It(!p.paused)),Mt.back=vt,q()}addEventListener("keyup",w=>{w.key==="ArrowLeft"&&(Pt.l=0),w.key==="ArrowRight"&&(Pt.r=0)}),addEventListener("contextmenu",w=>w.preventDefault());let j=[720,810,900,1080],te=[24,25,30,48,50,60,72,75,90,100,120,144,165],Ue=+new URLSearchParams(location.search).get("q")||0,nt=!1,ye={size:j.length-1,good:0,need:4,wait:30,hold:0,slow:0,sum:0,trial:null,n:0,t0:0,last:0,low:0,skip:2,fps:0,hz:60,work:0,gaps:[],fresh(){this.low=0,this.skip=2,this.slow=this.sum=0,this.trial&&(this.size=this.trial.from,this.trial=null,ft())},to(w){this.size=w,this.slow=this.sum=this.good=0,this.skip=1,ft()},tick(w,Q=0){if(!this.t0){this.t0=this.last=w;return}this.gaps.push(w-this.last),this.last=w,this.work+=Q,this.n++;let oe=w-this.t0;if(oe<1e3)return;this.fps=this.n*1e3/oe;let De=this.work/this.n,Ke=this.gaps.sort((Ft,_t)=>Ft-_t),vt=1e3/Ke[zr(Ke.length*.25)],Ut=te.find(Ft=>vn(Ft-vt)<Ft*.03);this.hz=Ut||Math.round(vt),this.n=0,this.t0=w,this.work=0,this.gaps.length=0,this.skip>0?this.skip--:((!this.low||this.fps<this.low)&&(this.low=this.fps),!Ue&&!nt&&this.judge(this.fps)),Zt("stats").textContent=`${Math.round(this.fps)} fps${this.low?` \xB7 lowest ${Math.round(this.low)}`:""} \xB7 ${i.height}p \xB7 screen ${this.hz} \xB7 work ${De.toFixed(1)} \xB7 v${25}`},judge(w){this.hold--;let Q=this.hz>=48&&this.hz<60?this.hz:60;if(this.trial){let oe=this.trial;if(oe.sum+=w,++oe.n<2)return;this.trial=null,oe.sum/2>oe.before+2.5?(this.need=li(90,this.need*4),this.good=0):(this.hold=this.wait,this.wait=li(600,this.wait*4),this.to(oe.from))}else w<Q*.9?(this.good=0,this.sum+=w,++this.slow>=2&&this.size>0&&this.hold<=0&&(this.trial={from:this.size,before:this.sum/this.slow,n:0,sum:0},this.to(Gn(0,this.size-(this.size===j.length-1?2:1))))):(this.slow=this.sum=0,w>Q*.95&&++this.good>=this.need&&this.size<j.length-1&&this.to(this.size+1))}};function ft(){let w=innerWidth/innerHeight,Q=Math.round(innerHeight*(devicePixelRatio||1)),oe=Ue||li(nt?1440:j[ye.size],Q);e.setSize(Math.round(oe*w),oe,!1),n.aspect=w,n.fov=w<1.4?62:46,n.updateProjectionMatrix()}addEventListener("resize",ft),ft(),document.addEventListener("visibilitychange",()=>{Jx(document.hidden),ye.n=0,ye.t0=0,ye.work=0,ye.gaps.length=0,ye.skip=2});let Nt=k1({kit:f,near:{get:(w,Q,oe)=>(B||f).get(w,Q,oe)},blob:Me,shadowMap:m,ute:h,paint:A,toys:Re,worn:Ne,onCoins:()=>Qt(0),onDone:()=>zt(()=>{let w=Nt.S.hatWas,Q=ht.looks[0];Nt.close(),nt=!1,on&&(on.dispose(),on=null),ye.fresh(),ft(),Vt();let oe=Q.hat+Q.dye;((p.mode==="title"||!p.lost)&&(p.hat==="mine"||!p.hat)||oe!==w)&&(p.hat=d.mine?"mine":null,p.lost=!1,Lt.skipShop()),Ot(p.count,!0),ae!==p.riding&&Je(p.riding),p.paused&&(Oa(1e-4),ei()),Ye.seen=!1,Pt.l=Pt.r=0,pd=performance.now()})}),on=null,Nn=new mt(new hi(2,2),new _i({depthTest:!1,depthWrite:!1,uniforms:{map:{value:null}},vertexShader:"varying vec2 p; void main(){ p = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D map; varying vec2 p; void main(){ gl_FragColor = vec4(texture2D(map, p).rgb, 1.0); }"}));Nn.frustumCulled=!1,Nt.paint=()=>{let w=i.width,Q=i.height;on?(on.width!==w||on.height!==Q)&&on.setSize(w,Q):(on=new os(w,Q,{samples:4,minFilter:si,magFilter:si}),e.properties.get(on).__useRenderToTexture=!1),e.setRenderTarget(on),e.render(Nt.scene,Nt.camera),e.setRenderTarget(null),Nn.material.uniforms.map.value=on.texture,e.render(Nn,Nt.camera)};let zn=Nt.open;Nt.open=w=>{Nt.S.hatWas=ht.looks[0].hat+ht.looks[0].dye,ei(),v.clear(),Rt.uHeave.value.set(0,0,0,0),Rt.uHills.value.set(0,0),Rt.uDusk.value.set(...q1),Rt.uSunDir.value.copy(Fc),Ve(),ae&&Je(!1),Ce.visible=ot.visible=!1,zn(w),nt=!0,ye.fresh(),ft()};let Lt=T1({scene:t,M,geo:d,bigShadow:g,greenShadow:u,wildShadow:x,farmShadow:y,blob:Me,G:p,ptr:Ye,camera:n,act:Bt}),_n=new Mn,Fn=new oi,bn=new oi,Mi=new Ji,Ni=ws(),Ho=ws(),fs=ws(),Ui=ws(),X1=ws(0,-1,0),ds=ws(),Q0=ws(),em=ws(),wn=ws(),Vo=(w,Q,oe,De,Ke,vt,Ut,Ft,_t=0,$t=0,Hn=0)=>{w.setMatrixAt(Q,_n.compose(Ni.set(oe,De,Ke),Fn.setFromEuler(Mi.set(_t,$t,Hn)),Ho.set(vt,Ut,Ft)))},ss=w=>(w=Ln(w,0,1),w*w*(3-2*w)),Y1=w=>{let Q=Ln((w-.6)/.2,0,1),oe=Jt(Q*ci);return{along:ss(w/.46),y:w<.3?5.7*Jt(w/.3*ci/2):w<.6?Dn(5.7,2.3,((w-.3)/.3)**2):w<.8?2.3+.1*Jt(Q*38)*oe:Dn(2.3,-5.2,((w-.8)/.2)**2),pitch:w<.14?.5*ss(w/.14):Dn(.5,-ci/2,ss((w-.14)/.38)),roll:.13*Jt(Q*32)*oe}},uu=w=>{let Q=(oe,De,Ke)=>w>oe-De&&w<oe+Ke;return w>fi-62||p.place===3&&(Q(Rr,24,4)||Q(zi,28,14)||wo.some(oe=>oe.lane===ct.lane&&Q(oe.at,38,10)))||p.lost&&Ol(p).some(oe=>Q(oe.at,34,6))},Vl=()=>!!ht.robot&&!ae&&!D.up&&D.wind>=1&&p.mode!=="title"&&p.stage==="go"&&!(p.turn>0)&&!Lt.cutting&&!Lt.tied&&!p.fly&&p.y<.3&&p.run>6&&[0,15,30,45].every(w=>!uu(p.run+w*p.f));function hu(w=1.25){tn(!0),Object.assign(D,{to:1,k:0,rate:w,wind:0,left:p.mode==="collect"?8:14,clicks:0}),p.stage==="go"&&(p.vy=2.8,p.y=Gn(p.y,.01)),L0(!0),Bt.count("robot"),je.visible&&(Bt.wool(!1),Bt.puffs(h.position,12)),h.getWorldPosition(wn),Bt.burst(wn.setY(wn.y+1.4).clone(),22,6)}let fu=(w=.95)=>{D.to&&(D.to=0,D.rate=w,L0(!1))},$1=()=>p.place===2?h0.some(w=>{let Q=vn(w-p.s)%cn;return li(Q,cn-Q)<17}):p.place===3&&ct.lane===1&&vn(bi.at-p.run)<24,hd=w=>{p.y>.02||(p.vy=$1()?li(w,4.6):w,p.y=.01,cs(),Bt.count("bound"))};function J1(){$e.land(1),D.quake=1,u1(),Bt.puffs(wn.set(mn(p.s)+p.o,0,-p.s-.5),12);for(let w of we)!w.gone&&w.fly<0&&w.pay<0&&w.drop>=1&&Qe(w)&&!Ee(w)&&ee(w)>-7&&ee(w)<13&&Tn(w,!0)}function tm(){return D.up?(D.to&&D.k>.85&&!(p.turn>0)&&hd(9.4),!0):Vl()?(hu(),ht.robot<2&&(ht.robot=2,Pr()),!0):(D.wiggle=.5,!1)}function Z1(w){if(D.show>=0)Q1(w);else if(D.up){let Q=su(p).find(oe=>(oe.at-p.run)*p.f>-12&&(oe.at-p.run)*p.f<44);if(D.to&&D.k>=1&&(D.left-=w,D.left<=0&&p.y<=0&&!Q&&!(p.turn>0)&&fu()),D.to&&(uu(p.run)||p.stage!=="go")&&fu(.8),D.to&&D.k>.9&&p.y<=0&&!(p.turn>0)){let oe=Q?(Q.at-p.run)*p.f:99;if(oe<12.5&&oe>-9.5){let De=(oe+12.5)/15.5;oe<9&&(jc(),Bt.puffs(wn.set(mn(p.s)+p.o,0,-p.s),6)),hd(Gn(5,8.5*De)),D.dash=De,p.speed=Gn(p.speed,15.5),Bt.count("river")}else p.place===1&&eo.some(De=>(De.at-p.run)*p.f<6.5&&(De.at-p.run)*p.f>2)&&hd(9.4)}}else if(ht.robot&&p.mode!=="title"&&!ae&&p.stage==="go"){if(D.wind<1&&p.speed>1){let Q=zr(D.wind*12);D.wind=li(1,D.wind+w/(p.mode==="collect"?20:9)),zr(D.wind*12)>Q&&(D.turnTo=(D.turnTo||0)-ci/3),D.wind>=1&&(Zc(7),qt.getWorldPosition(wn),Bt.burst(wn.clone(),8,3))}if(p.mode==="collect"&&(D.think=(D.think||0)-w)<=0){D.think=.4;let Q=su(p)[1],oe=Q?Q.at-p.run:0;p.f>0&&Vl()&&(oe>44&&oe<58||!(oe>-10&&oe<260)&&[0,12,24,36,48,60,72].every(De=>!uu(p.run+De)&&!Lt.busy(p.run+De,ct.lane)))&&hu()}}D.up&&(D.k=Ln(D.k+(D.to?w:-w)/D.rate,0,1),!D.to&&D.k<=0&&tn(!1)),D.fiveT=Gn(0,D.fiveT-w),D.wiggle=Gn(0,D.wiggle-w),qt.visible=!!ht.robot&&!rt.visible&&!D.up,D.spin+=((D.turnTo||0)-D.spin)*hs(14,w),D.up&&D.to&&D.show<0&&(D.turnTo=(D.turnTo||0)+w*2.4),qt.rotation.z=D.spin+.4*D.wiggle*Jt(p.time*40)}function K1(w,Q,oe,De){if(!D.up)return;let Ke=Lt.friend,vt=0;Ke&&(vt=Ln(Na(-(Ke.x-h.position.x),-(Ke.z-h.position.z)),-1,1)),$e.step(w,Q,{k:D.k,speed:De>=0?0:p.speed,steer:p.steer,lean:p.lean,up:oe,party:p.party>0&&(p.stage!=="go"||p.speed<1),five:D.fiveT>0?D.five:0,face:D.face,look:vt,spin:D.spin,roll:p.wheel,still:p.speed<.6})&&(D.foot=!D.foot,h1(D.foot))}let Wo=2.5,fd=4.3,dd=6.3,j1=9.2;function Q1(w){let Q=D.show;D.show+=w;let oe=D.show,De=_t=>Q<_t&&oe>=_t,Ke=fi-p.run,vt=mn(p.s+Ke),Ut=-(p.s+Ke),Ft=Er(vt,Ut);if(ae){rt.visible=oe>.4&&oe<3.4;let _t=ss((oe-.4)/.9),$t=ss((oe-1.7)/1);Bt.mateHead(wn),rt.position.set(Dn(vt,wn.x,$t),Dn(Ft+Dn(1.6,5.8,_t),wn.y+2.4,$t),Dn(Ut,wn.z,$t)),rt.rotation.set(0,oe*5,0),rt.scale.setScalar(1.5*_t),De(.45)&&$f(),De(3.4)&&(Bt.burst(rt.position.clone(),40,8),no(),Bt.party(3),D.show=-1);return}if(rt.visible=oe>.4&&oe<Wo,rt.visible){let _t=ss((oe-.4)/.8),$t=ss((oe-1.3)/(Wo-1.3)),Hn=$t*$t;qt.getWorldPosition(wn),rt.position.set(Dn(vt,wn.x,$t)+2.6*Jt($t*ci),Dn(Ft+Dn(1.6,5.4,_t),wn.y,Hn)+1.8*Jt($t*ci),Dn(Ut,wn.z+1.4*Jt($t*ci),$t)),rt.rotation.set(0,(1-$t)*oe*6,0),rt.scale.setScalar(Dn(2.1*_t+.01,od,Hn))}De(.45)&&$f(),De(Wo)&&(Hi(),Lr(),D.turnTo=D.spin=0,p.vy=1.6,p.y=Gn(p.y,.01),qt.getWorldPosition(wn),Bt.burst(wn.clone(),14,4));for(let _t=0;_t<6;_t++)De(Wo+.25+_t*.27)&&(l1(_t),D.turnTo-=ci*.72,D.quake=.3+_t*.08);if(oe>Wo&&oe<fd&&!D.up?Wl=.05*((oe-Wo)/(fd-Wo)):Wl=0,De(fd)&&(hu(1.9),D.turnTo=0),De(dd-.4)){let _t=n.position.x-h.position.x,$t=n.position.z-h.position.z;D.face=Na(-_t,-$t)+p.yaw}De(dd)&&(c1(),D.quake=.5),De(dd+.55)&&(Bt.party(1e3),no(),h.getWorldPosition(wn),Bt.burst(wn.setY(wn.y+5).clone(),40,8))}let Wl=0,nm=.5;function Oa(w){p.time+=w,Rt.uTime.value=p.time,me(w),Z1(w);let Q=p.mode!=="title",oe=p.mode==="drive"||p.mode==="both",De=Lt.leap(),Ke=p.mode==="drive"?13:p.mode==="both"?10:p.mode==="collect"?8.5:8;p.slowT=Gn(0,p.slowT-w),p.shock=Gn(0,p.shock-w),p.wet&&!D.up&&(Ke=li(Ke,8.5)),p.slowT>0&&(Ke=li(Ke,p.slowV));let vt=Ke;Q&&(Ke=Lt.speed(Ke)),D.dash>0&&(D.dash-=w,Ke=Gn(Ke,15.5));let Ut=p.turn>0;Ut&&(Ke=li(Ke,4.2)),p.speed+=(Ke-p.speed)*hs(p.slowT>0||Ke<vt?7:1.7,w),Ke===0&&p.speed<.05&&(p.speed=0),p.bump>0&&(p.speed=0,p.bump=p.bump<.6?0:p.bump*Ua(-4.6*w),p.bump||(p.nose=0)),De>=0&&(p.speed=0);let Ft=De>=0?Y1(De):null;Ft?p.from||(p.from={o:p.o,run:p.run}):p.from=null,Ft&&(p.vo=0,p.o=Dn(p.from.o,0,Ft.along));let _t=1.2*Jt(p.time*.5),$t=null;oe&&(p.mode==="drive"&&(Pt.l||Pt.r)&&p.stage==="go"&&(Ye.x=Ln(Ye.x+(Pt.r-Pt.l)*w*1.4,-.75,.75),Ye.seen=Ye.steer=!0),Mt.x?($t=p.f*Math.sign(Mt.x)*Math.pow(vn(Mt.x),1.4),_t=p.o+$t*3,Ye.steer=!1):p.mode==="drive"&&Ye.seen&&Ye.steer!==!1?_t=p.f*Ye.x*n.aspect*.4245*10.5/(1-nm):(_t=Mt.on?p.o:0,Mt.on&&($t=0)),_t=Ln(_t,-Lt.edge(-1),Lt.edge(1)));let Hn=_t;Q&&(_t=Lt.drift(_t));let On=oe&&p.stage==="go"&&_t===Hn,jn=Math.sign(p.vo),Xi=Q&&On?v.slip:0,ps=jn&&p.o*jn>Lt.edge(jn)-.6?1:1-.62*Xi,Qn;if(On&&$t!==null){let ne=Ln($t*6.5,(-Lt.edge(-1)-p.o)*3,(Lt.edge(1)-p.o)*3);Qn=(ne-p.vo)*(vn(ne)<vn(p.vo)?8:5)*ps,p.skid=ne-p.vo}else{let ne=On?4.4:oe&&p.stage==="go"?6.5:2.4,an=(_t-p.o)*ne/2;Qn=((On?Ln(an,-7.5,7.5):an)-p.vo)*2*ne*ps,p.skid=Ln(an,-7.5,7.5)-p.vo}let Es=p.f;Ut&&(p.turn=Gn(0,p.turn-w),p.spin=p.from0+p.swing*ci*ss(1-p.turn/ie),Es=qi(p.spin),p.f=Es<0?-1:1,Qn=0,p.skid=0,p.vo=-Jt(p.spin)*p.speed,_t=p.o,!p.turn&&vn(p.spin)>4&&(p.look-=p.spin,p.spin=0)),p.asked>0&&(p.asked-=w,Xe()),p.look+=(p.spin-p.look)*hs(Ut?3.2:4.5,w),p.back=Q&&qi(p.look)<0,p.f<0&&!Ut&&(p.run<14||!we.some(ne=>!ne.gone&&Qe(ne)&&ee(ne)>-3&&ee(ne)<170)&&!((p.roam-=w)>0))?(p.done1=(p.done1||0)+w)>.35&&(p.done1=0,tt()):p.done1=0,p.drift+=(Ln(p.skid*p.f*.055,-.26,.26)*Xi-p.drift)*hs(6,w),p.vo=Ln(p.vo+Qn*w,-11,11),p.stage==="go"||De>=0?p.o+=p.vo*w:p.vo=0;{let ne=(p.speed*Es-p.bump*p.f)*w;p.s+=ne,p.run+=ne}let lm=p.s>cn?1:p.s<0?-1:0;if(lm){let ne=lm*cn;p.s-=ne,Q||(p.run-=ne);for(let an of we)an.from&&(an.from.z+=ne),an.to&&(an.to.z+=ne);for(let an of[ze,it,ut])for(let Un of an)Un.z+=ne;Lt.shift(ne)}He(w),(p.y>0||p.vy>0)&&(p.vy-=17*w,p.y+=p.vy*w,p.y<=0&&(p.y=0,D.up&&p.vy<-5?(p.vy=0,J1()):p.vy<-2.4?(p.vy*=-.38,p.y=.01,Hi(),vn(p.o)<Pn&&!p.wet&&Bt.puffs(wn.set(mn(p.s)+p.o,0,-p.s+1),5)):p.vy=0));let cm=ls(p.s),or=mn(p.s)+p.o,ar=-p.s,ty=Na(cm*Gn(p.speed,1)+(Ut?0:p.f*p.vo),Gn(p.speed,1));p.yaw+=(ty-p.yaw)*hs(16,w),p.steer+=((Ut?-.55*p.swing:Ln(p.f*(_t-p.o)*.16+(ls(p.s+6*p.f)-cm)*1.2,-.55,.55))-p.steer)*hs(18,w),p.lean+=((Ut?.08*p.swing*Jt(ci*p.turn/ie):Ln(-Qn*p.f*.0016,-.09,.09))-p.lean)*hs(9,w);let um=vn(p.o)<Pn-.6,md=um?.012:.03,qn=p.time,lr=Ft?null:p.fly,Gl=Ft?Ft.y+p.high*Ft.along:p.y+(lr?lr.y+(lr.z?Er(or,ar)-Er(or,ar+lr.z):0):0),du=Ft?ar-Ft.along*(fi-1.5-p.from.run):ar+(lr?lr.z:0),pu=Ft?Dn(or,mn(p.s+fi-p.run),Ft.along):or;h.visible=De<1,p.whirl=Gn(0,p.whirl-w);let Ba=(p.spin-p.yaw-p.drift+4*ci*(p.whirl>0?ss(1-p.whirl/1.5):0))*(Ft?1-Ft.along:1);N(pu,du,Ba,Ft?1-Ft.along:lr&&lr.on?0:1,w),h.position.set(pu,Gl+U.y,du),Ft?h.rotation.set(Ft.pitch,Ba,Ft.roll,"YXZ"):(p.tilt+=((p.y>.02?p.nose:0)-p.tilt)*hs(11,w),h.rotation.set(Ln(p.vy*.02,-.12,.12)+p.tilt+(p.tall?0:U.pitch),Ba,p.tall?0:U.roll,"YXZ")),Ge.position.set(pu-An[0]*Gl*.6,.055,du-An[2]*Gl*.6),Ge.rotation.y=Ce.rotation.y=Ba-(qi(p.spin)<0?ci:0),Ce.position.copy(Ge.position),ot.position.copy(Ge.position),ot.rotation.y=Ce.rotation.y+D.face,ot.visible=De<.36&&D.k>.4,ot.scale.setScalar(Ln(D.k*1.4-.4,.1,1)),Ge.visible=De<.36&&!ae&&D.k<=.4&&!(lr&&lr.on),Ce.visible=De<.36&&ae,je.t<1.5&&(je.t+=w,je.scale.setScalar(Gn(.4,1-Ua(-je.t*5)*qi(je.t*16)*.5)));let gd=li(1,p.speed/6),ny=md*(Jt(qn*21)+Jt(qn*33.7))*gd+.006*Jt(qn*40)+.012;for(let ne of I)ne.shell.rotation.set(md*.35*Jt(qn*17)*gd,0,-p.lean+md*.4*Jt(qn*13.3)*gd),ne.shell.position.y=ny+.9*vn(ne.shell.rotation.z)+1.7*vn(ne.shell.rotation.x);if(Wl)for(let ne of I)ne.shell.rotation.z+=Wl*Jt(qn*47);if(I[0].g.position.z=-p.gap,I[1].g.position.z=p.gap*.85,I[0].g.rotation.x=Ln(p.gap,-.2,1.3)*.14,I[1].g.rotation.x=-Ln(p.gap,-.2,1.3)*.12,h.scale.z=p.gap<0?1+p.gap:1,p.wheel-=p.speed*w/.52,X.forEach((ne,an)=>{ne.w.rotation.x=p.wheel,ne.hub.rotation.y=an<2?-p.steer:0}),ae){let ne=Lt.friend,an=null;if(ne){let Un=Na(-(ne.x-pu),-(ne.z-du));an=Ln(Na(Jt(Un-Ba),qi(Un-Ba)),-1.25,1.25)}K.root.rotation.z=-p.lean*1.2,K.root.position.y=Ft?-.9*Ft.along:0,K.step(w,qn,{speed:p.speed,steer:p.steer,up:Gl,shock:p.shock>0,party:p.party>0,look:an,dive:Ft?Ft.along:0,low:!Q})&&Q&&jx(p.foot=!p.foot),!p.rode&&p.run>240&&Q&&(p.rode=!0,ht.ride=S0(),Pr())}else D.up||Re.step(w,qn,p.speed,p.steer,Ln(-p.face,-1.2,1.2));K1(w,qn,Ft?0:Gl,De),Te(w,qn),p.tip>0&&(p.tip-=w)<=0&&(Zt("tip").className="");let ka=p.grab>0&&p.target?p.target:null,hm=1e9;if(!ka&&Q)for(let ne of we){let an=ee(ne);!ne.gone&&Qe(ne)&&ne.fly<0&&ne.pay<0&&ne.drop>=1&&an>-2&&an<26&&an<hm&&(hm=an,ka=ne)}p.grab=Gn(0,p.grab-w),p.party=Gn(0,p.party-w),h.updateMatrixWorld();let za=.35*Jt(qn*.6),mu=0,ql=0,iy=0;if(ka){let ne=Xt(ka);Ui.set(Tt(ka),ka.y,-ne),L.worldToLocal(Ui),za=Ln(Na(Ui.x,-Ui.z+1.5)*1.15,-1.7,1.7),ql=Ln(1-(Hl(Ui.x,Ui.z)-3)/14,.25,1),mu=Ln((Ui.y-1)*.12,0,.5)}p.mode==="title"&&(za=Jt(qn*.7)*.5),Lt.lookAtStall?(za=1.25,mu=.15,ql=0):(p.stage==="chest"||p.stage==="open"||p.stage==="end")&&(za=0,ql=0),p.party>0&&(za=p.party>.5?ci-.35:0),We(p.stage==="shop"),p.hat!==Se&&(Se=p.hat,F.setHat(p.hat?d[p.hat]:null,p.hat==="mine"?(ys[ht.looks[0].hat]||{}).over:Gx(p.hat).over,p.hat==="mine"?(ys[ht.looks[0].hat]||{}).m:p.hat)),F.sway(qn,p.speed*.5),he.head.rotation.y=Ln(-p.steer*.7,-.4,.4),p.face+=(za-p.face)*hs(p.party?7:8,w),Y.rotation.y=-p.face,de.rotation.set(-mu*.6,0,.05*Jt(qn*3)),F.legs.rotation.y=-p.face*.75;let fm=0,Go=0;xe.t>=0&&(xe.t+=w,Go=li(1,xe.t/xe.long),fm=(H+.9*(xe.long-C))*(1-Math.pow(vn(2*Go-1),2+2.4*(xe.long-C))),Go>=1&&(xe.t=-1,xe.land=0,Hi())),xe.land+=w,(p.party>0||p.stage!=="go")&&(xe.land=9);let xd=xe.t>=0&&xe.kind===1?-2*ci*ss((Go-.12)/.72):0,sy=xe.t>=0&&xe.kind===2?2*ci*ss((Go-.08)/.8):0,dm=xe.t>=0&&xe.kind===3?Jt(Go*ci):0,yd=xe.t>=0?-.1*Jt(li(1,Go*3)*ci)-.2*dm:xe.land<.6?.2*Ua(-xe.land*7)*qi(xe.land*22):0;L.rotation.set(xd,sy,.35*dm*Jt(qn*20)),L.scale.set(1+yd*.5,1-yd,1+yd*.5),L.position.x=ge[0],L.position.z=ge[2]-1*Jt(xd),L.position.y=ge[1]+fm+1*(1-qi(xd))+(p.party>0&&xe.t<0?vn(Jt(qn*9))*.28:0)+(ae||D.up?0:Gn(0,k.position.y));let gu=p.grab>0;Z.forEach((ne,an)=>{let Un=an?1:-1,mi=an===1;iy=mi,p.shock>0?Ui.set(Un*(.35+.1*Jt(qn*30)),1,-.1):xe.t>=0?Ui.set(Un*(xe.kind===0?1.1:xe.kind===3?.25:.45),xe.kind===3?.2:1,xe.kind===3?-.9:-.1):p.brace?Ui.set(Un*.16,1,.02):p.five===Un?Ui.set(Un*.95,.85+.12*Jt(qn*9),-.35):p.hold&&mi?Ui.set(.42+.22*Jt(qn*9),1,-.25):p.party>0?Ui.set(Un*(.55+.25*Jt(qn*16)),1,.1):p.mode==="title"&&mi?Ui.set(.75+.35*Jt(qn*7),1,-.2):mi&&(ql>0||gu)?Ui.set(.25,Dn(-.1,.75,gu?1:ql)+mu,gu?-1.1:-.75):Ui.set(Un*.85,-.75+.08*Jt(qn*5),.15),bn.setFromUnitVectors(X1,Ui.normalize()),ne.quaternion.slerp(bn,hs(gu?26:9,w))}),Z[1].updateWorldMatrix(!0,!1),fs.set(0,-.55,0).applyMatrix4(Z[1].matrixWorld),pt=p.mode==="collect"&&Ye.seen&&p.stage==="go"?at():null;let vd=p.camYaw-p.look,ry=Ut||vn(p.spin-p.look)>.3,_d=[0,0,0],Us=0,pm=0,mm=0;if(we.forEach(ne=>{if(ne.gone)return;let an=ee(ne);if(ne.fly<0&&ne.pay<0&&ne.drop>=1&&(an>95||an<(ry?-95:-12)))return;let Un=Xt(ne),mi=Tt(ne),qs=ne.y+(Ee(ne)?3.4*ss(D.k):0)+.12*Jt(qn*2.6+ne.i),Fs=-Un,wi=1,Ha=.55*Jt(qn*2.1+ne.i*.8);if(ne.pay>=0){ne.wait-=w,ne.wait<0&&(ne.pay+=w/.55);let Fi=li(1,ne.pay);mi=Dn(ne.from.x,ne.to.x,Fi),qs=Dn(ne.from.y,ne.to.y,Fi)+Jt(Fi*ci)*1.6,Fs=Dn(ne.from.z,ne.to.z,Fi),wi=ne.pay>0?.75:0,Ha=Fi*10,ne.pay>=1&&(ne.pay=-1,ne.gone=!0,wi=0)}else if(ne.drop<1){ne.wait-=w,ne.wait<0&&(ne.drop=li(1,ne.drop+w/.75));let Fi=ne.drop;mi=Dn(ne.from.x,mi,Fi),Fs=Dn(ne.from.z,Fs,Fi),qs=Dn(ne.from.y,ne.y,Fi)+Jt(Fi*ci)*3,wi=ne.wait<0?li(1,Fi*8):0,Ha=Fi*12}else if(ne.fly<0){let Fi=xe.t>=0&&p.stage==="go",ro=vn(mi-or);(Ee(ne)?Fi&&vn(an)<3.2&&ro<4.2:oe&&p.stage==="go"&&vn(an-.6)<2.3&&ro<2.7+1.3*D.k)?Tn(ne,!0):Fi&&p.mode==="collect"&&!Ee(ne)&&Qe(ne)&&!xe.got&&an>-3&&an<10&&(xe.got=!0,Tn(ne)),ne.big+=((ne===pt?1.4:p.mode==="collect"?1.12:1)-ne.big)*hs(14,w),wi=p.mode==="title"?0:ne.big*Ln((95-vn(an))/15,0,1)}if(ne.fly>=0){let Fi=ne.from.distanceTo(fs);ne.dur=ne.dur&&ne.fly>0?ne.dur:Ln(Fi*.018,.2,.5),ne.fly+=w/ne.dur;let ro=li(1,ne.fly),bu=ro*ro*(3-2*ro);mi=Dn(ne.from.x,fs.x,bu),qs=Dn(ne.from.y,fs.y+.35,bu)+Jt(ro*ci)*.8,Fs=Dn(ne.from.z,fs.z,bu),wi=Dn(ne.big,.55,bu),Ha=ro*9,p.grab=Gn(p.grab,.1),p.target=ne,ne.fly>=1&&(ne.fly=-1,ne.dur=0,Ae(ne,fs),wi=0)}an<0&&wi>0&&(wi*=Ln((Hl(n.position.x-mi,n.position.y-qs,n.position.z-Fs)-1.6)/3,0,1));let bm=.22*Jt(ne.i*2.3),Sm=1+.045*Jt(ne.i*3.7);if(wi<.01||ne.gone||Us>=Pe)return;let fy=Us++,Td=ne.i%3;ne.kind==="loon"?_d[Td]<6&&Vo(Be[Td],_d[Td]++,mi,qs,Fs,wi,wi,wi,.05*Jt(qn*1.7+ne.i),Ha*.6-vd,.1*Jt(qn*1.3+ne.i*2)):ne.fly<0&&vn(an)>24?Vo(pe,mm++,mi,qs,Fs,wi,wi*Sm,wi,0,-vd+Ha,bm):Vo($,pm++,mi,qs,Fs,wi,wi*Sm,wi,0,-vd+Ha,bm);let Mm=qs/An[1];Vo(xt,fy,mi-An[0]*Mm,0,Fs-An[2]*Mm,1.5*wi,1,1.15*wi)}),Be.forEach((ne,an)=>{ne.count=_d[an],ne.instanceMatrix.needsUpdate=!0}),xt.count=Us,$.count=pm,pe.count=mm,pe.instanceMatrix.needsUpdate=$.instanceMatrix.needsUpdate=xt.instanceMatrix.needsUpdate=!0,p.puffT-=w,p.puffT<=0&&v.wet>.35&&!p.wet&&p.speed>3&&p.y<.1&&De<0){p.puffT=.11-.07*li(1,vn(p.drift)*4),p.side=!p.side;let ne=p.side?1:-1;Bt.drops(wn.set(or+ne*1,.12,ar+1.7*p.f),1,.9,!0)}if(p.puffT<=0&&um&&!p.wet&&p.speed>1&&p.y<.1&&De<0){p.puffT=(Ut?.14:.34)/p.speed,p.side=!p.side;let ne=ze.find(an=>an.t>=an.life);if(ne){let an=p.side?1:-1,Un=qi(p.yaw-p.spin),mi=Jt(p.yaw-p.spin),qs=an*.98,Fs=1.75+Kn()*.3;Object.assign(ne,{t:0,life:.75+Kn()*.5,x:or+qs*Un-Fs*mi,y:.16,z:ar+Fs*Un+qs*mi,vx:an*(.9+Kn()*1.9)+p.vo*.4,vy:.5+Kn()*1,vz:-p.speed*Es*.8,size:.3+Kn()*.32,r:Kn()*6})}}Us=0,ze.forEach(ne=>{if(ne.t+=w,ne.t>=ne.life)return;let an=Us++,Un=ne.t/ne.life,mi=ne.size*li(1,Un*5)*(.45+Un*1.5)*li(1,(1-Un)*2.2);ne.vz*=Ua(-1.5*w),ne.vx*=Ua(-1.2*w),ne.x+=ne.vx*w,ne.y+=ne.vy*w,ne.z+=ne.vz*w,Vo(Ze,an,ne.x,ne.y,ne.z,mi,mi*.86,mi,ne.r+Un*1.5,ne.r,Un)}),Ze.count=Us,Ze.instanceMatrix.needsUpdate=!0,Us=0,it.forEach(ne=>{if(ne.t+=w,ne.t>=ne.life)return;let an=Us++;ne.vy-=9*w,ne.x+=ne.vx*w,ne.y+=ne.vy*w,ne.z+=ne.vz*w;let Un=ne.size*li(1,(1-ne.t/ne.life)*3);Vo(be,an,ne.x,ne.y,ne.z,Un*1.25,Un*(.75+an%3*.15),Un,ne.t*7,ne.t*5,an)}),be.count=Us,be.instanceMatrix.needsUpdate=!0,Us=0,ut.forEach(ne=>{if(ne.t+=w,ne.t>=ne.life||ne.y<0){ne.t=9;return}let an=Us++;ne.vy-=12*w,ne.x+=ne.vx*w,ne.y+=ne.vy*w,ne.z+=ne.vz*w;let Un=ne.size*li(1,(1-ne.t/ne.life)*3);Vo(O,an,ne.x,ne.y,ne.z,Un,Un*1.25,Un,ne.t*4,0,0)}),O.count=Us,O.instanceMatrix.needsUpdate=!0;let bd=Lt.step(w,qn);if(bd&&!p.wet&&Q&&jc(),p.wet=bd&&!(D.up&&p.y>.6),bd&&p.speed>1&&(p.sprayT=(p.sprayT||0)-w)<0){p.sprayT=.045,p.side=!p.side;let ne=p.side?1:-1;Bt.drops(wn.set(or+ne*1.05,.15,ar+(Kn()-.4)*3),1,1.8)}let oy=(p.place!==2?1:Q?.55:0)*Na(p.f*(mn(p.s+16*p.f)-mn(p.s)),16);p.camYaw+=(oy-p.camYaw)*hs(3,w),p.view+=((Q?1:0)-p.view)*hs(2.6,w),vn(p.view-(Q?1:0))<.002&&(p.view=Q?1:0);let Gs=p.view,qo=ae?1:1.25*ss(D.k),ay=Dn(ci+.86+(p.place===2?0:.1*Jt(qn*.25)),0,Gs),gm=Dn(10.4+2.6*qo,9.3+2.4*qo,Gs)+Jt(Gs*ci)*2.5,ly=Dn(2.3+.5*qo,4.7+2.1*qo,Gs),cy=Dn(1,nm,Gs),xm=(p.run-bi.at)*p.f,uy=Q&&p.place===3&&ct.lane===1?ss((xm+14)/10)*ss((32-xm)/9):0,ym=mn(p.s)+cy*p.o,Sd=p.camYaw-p.look,vm=Sd+ay;n.position.set(ym-Jt(vm)*gm,ly+.8*Jt(p.look)**2-Lt.low()*(ae?2:.7)-uy*2.1*qo,ar+qi(vm)*gm);let _m=Dn(0,7,Gs);ds.set(ym+Jt(Sd)*_m,Dn(.1+1.1*qo,1.15+.3*qo,Gs),ar-qi(Sd)*_m),n.lookAt(ds);let Md=Q&&Lt.camera(Q0,em);if(p.peek+=((Md?1:0)-p.peek)*hs(Lt.cutting?6:Md?2.6:3.2,w),!Md&&p.peek<.003&&(p.peek=0),p.peek>0){let ne=p.peek*p.peek*(3-2*p.peek);n.position.lerp(Q0,ne),ds.lerp(em,ne)}if(p.place===2&&(p.quake=Gn(0,p.quake-w*1.6),n.position.y+=Oc(n.position.z)+.1*p.quake*Jt(qn*38),ds.y+=Oc(ds.z)+.55*Gs*(1-p.peek)),p.place===3){let ne=Er(or,ar),an=Er(n.position.x,n.position.z);n.position.y+=Dn(Gn(Dn(ne,an,.45),an-1.4),ne,p.peek),ds.y+=Dn(Dn(ne,Er(ds.x,ds.z),.5),ne,p.peek)+1.1*Lt.gaze(w)*(1-p.peek)}if(D.up&&p.y>0&&!Ft&&(n.position.y+=.5*p.y*(1-p.peek),ds.y+=.62*p.y*(1-p.peek)),D.quake>0&&(D.quake=Gn(0,D.quake-w*2.6),n.position.y+=.16*D.quake*Jt(qn*40)),Gs<1){let ne=ds.x-n.position.x,an=ds.z-n.position.z,Un=Hl(ne,an);ds.x+=an/Un*1.15*(1-Gs),ds.z-=ne/Un*1.15*(1-Gs)}n.lookAt(ds),n.updateMatrixWorld();let xu=Zt("hint"),yu=Q&&Lt.hint(wn);yu&&(wn.y+=yl(wn.x,wn.z,n.position),wn.project(n),xu.style.transform=`translate(${((wn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-wn.y)/2*innerHeight).toFixed(1)}px)`),yu!==xu.on&&(xu.on=yu,xu.style.display=yu?"block":"none");let hy=p.mode==="collect"||p.mode==="both",vu=p.mode==="drive"&&ht.robot===1&&Vl()||Q&&hy&&p.stage==="go"&&p.f>0&&!Ut&&xe.t<0&&(Lt.hungry||(p.tally.high||0)<5&&we.some(ne=>!ne.gone&&Ee(ne)&&ne.fly<0&&ee(ne)>-1&&ee(ne)<9&&Qe(ne)&&vn(Tt(ne)-or)<4.2)),_u=Zt("tap");vu&&(Bt.mateHead(wn),wn.y+=yl(wn.x,wn.z,n.position),wn.project(n),_u.style.transform=`translate(${((wn.x+1)/2*innerWidth).toFixed(1)}px, ${((1-wn.y)/2*innerHeight).toFixed(1)}px)`),vu!==_u.on&&(_u.on=vu,_u.className=vu?"on":"");let wd=oe&&Vl();wd!==D.shown&&(D.shown=wd,document.body.classList.toggle("botready",wd));let Ed=Q&&p.stage==="go"&&p.run<fi-58&&!Lt.cutting&&!Lt.tied&&(p.f<0||Ut||p.run>14&&ue());Ed!==p.able&&(p.able=Ed,document.body.classList.toggle("turnable",Ed)),S.update(p.s,n.position,qn,!Q,p.back),v.step(w),M0(Q&&De<0&&!ae&&!D.up,Ln(vn(p.vo)/8,0,1))}let ey=function(){this.array=null};for(let w of b)w.root.traverse(Q=>{if(Q.geometry&&Q.geometry.boundingSphere)for(let oe of[...Object.values(Q.geometry.attributes),Q.geometry.index])oe&&oe.onUpload(ey)});i.addEventListener("webglcontextlost",()=>location.reload());for(let w of b)w.showAll(!0);Je(!0),K.colour([24,154,148]),bt.visible=!0,Re.show(vs.map(w=>w.id)),Oa(.016),I.forEach(w=>{w.g.visible=!0}),Ce.visible=ot.visible=$e.root.visible=rt.visible=qt.visible=bt.visible=je.visible=!0,Lt.showAll(!0),v.showAll(!0);for(let w of[$,pe,xt,...Be,Ze,be,O])w.count=1;e.compile(t,n),e.render(t,n),zn(0),Nt.step(.016),h.visible=!0,e.compile(Nt.scene,Nt.camera),Nt.paint(),Nt.close(),on.dispose(),on=null,v.showAll(!1),ot.visible=$e.root.visible=rt.visible=qt.visible=!1,p.riding=ht.ride===0,Je(p.riding),bt.visible=je.visible=!1,Vt(),Qt(0),Ot(0,!0),Oa(.016);for(let w of b)w.showAll(!1);Lt.showAll(!1),dt(ht.place),p.camYaw=ls(p.s),Lt.fresh(),v.force("sun"),Oa(.016),document.body.className="title",Zt("loading").remove();let pd=performance.now(),im=0;window.ASSETS||fetch(j0("people.bin")).then(w=>w.ok?w.arrayBuffer():Promise.reject(w.status)).then(w=>{B=_0(Lf(w)),Nt.redress()}).catch(()=>{});function sm(w){requestAnimationFrame(sm);let Q=Ln((w-pd)/1e3,.001,.05);pd=w;let oe=performance.now();ye.tick(w,im),Nt.S.on?(me(Q),Nt.step(Q),Nt.paint()):p.paused?(me(Q),e.render(t,n)):(Oa(Q),e.render(t,n)),im=performance.now()-oe}requestAnimationFrame(sm);let rm=e.getContext(),om=rm.getExtension("WEBGL_debug_renderer_info"),am=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent);gt=`${am?"Chromium "+am[1]:"browser ?"} \xB7 ${om?rm.getParameter(om.UNMASKED_RENDERER_WEBGL):"?"} \xB7 ${innerWidth}\xD7${innerHeight}`,Dt(),window.__game={bot:$e,B:D,canStand:Vl,noRoom:uu,standUp:hu,foldUp:fu,robotPress:tm,tailKey:qt,flyKey:rt,fork:ct,gap:Vn,mid:Yn,laneX:aa,hillAt:Er,split:He,wool:je,coinX:Tt,layCoins:ve,heave:Oc,ute:h,roadX:mn,settle:dt,lands:b,mount:Je,ride:K,toys:Re,spring:xe,tap:se,turnRound:tt,grabCoin:Tn,coinS:Xt,ahead:ee,full:J,gift:bt,about:Dt,get riding(){return ae},G:p,coins:we,renderer:e,stats:ye,ptr:Ye,camera:n,step:Oa,scene:t,level:Lt,go:St,act:Bt,choose:zt,stick:Mt,builder:Nt,saved:ht,dress:Vt,buddy:F,driver:he,weather:v},window.ASSETS||fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(w=>w.json()).then(({version:w})=>{w!==25&&new URLSearchParams(location.search).get("v")!==String(w)&&location.replace(`?v=${w}`)}).catch(()=>{})}Zw();})();
