(()=>{var Sp=0,wu=1,Tp=2;var xr=1,wp=2,pa=3,ki=0,yn=1,fn=2,_r=0,ma=1,Eu=2,Au=3,Ru=4,cc=5;var vr=100,Ep=101,Ap=102,Rp=103,Cp=104,Ip=200,hc=201,Pp=202,Lp=203,Cu=204,wo=205,Dp=206,Np=207,Up=208,Fp=209,Op=210,zp=211,Bp=212,kp=213,Hp=214,Nl=0,Ul=1,Fl=2,Zr=3,Ol=4,zl=5,Bl=6,kl=7,Iu=0,Gp=1,Vp=2,hi=0,Pu=1,Lu=2,Du=3,Nu=4,Uu=5,Fu=6,Ou=7,fu="attached",Wp="detached",zu=300,fs=301,Ls=302,yr=303,Eo=304,Qn=1e3,En=1001,$r=1002,qt=1003,ga=1004;var Ao=1005;var Rt=1006,uc=1007;var zn=1008;var Cn=1009,Bu=1010,ku=1011,xa=1012,dc=1013,ii=1014,pn=1015,Mn=1016,fc=1017,pc=1018,Mr=1020,Hu=35902,Gu=35899,Vu=1021,Wu=1022,In=1023,Di=1026,Hi=1027,mc=1028,gc=1029,Ds=1030,xc=1031;var _c=1033,Ro=33776,Co=33777,Io=33778,Po=33779,vc=35840,yc=35841,Mc=35842,bc=35843,Sc=36196,Tc=37492,wc=37496,Ec=37488,Ac=37489,Lo=37490,Rc=37491,Cc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Oc=37816,zc=37817,Bc=37818,kc=37819,Hc=37820,Gc=37821,Vc=36492,Wc=36494,qc=36495,Xc=36283,Yc=36284,Do=36285,Kc=36286,Zc=2200,qp=2201,Xp=2202,tr=2300,nr=2301,Ll=2302,pu=2303,js=2400,Qs=2401,Ya=2402,$c=2500,Yp=2501,qu=0,No=1,_a=2,Kp=3200,Jc=3201;var jc=0,Zp=1,ps="",tn="srgb",dn="srgb-linear",Ka="linear",Ut="srgb";var Dl=7680;var $p=519,Jp=512,jp=513,Qp=514,Xu=515,em=516,tm=517,Yu=518,Ku=519,Zu=35044;var $u="300 es",oi=2e3,Jr=2001;function r0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var a0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(a0.Float16Array=Float16Array);function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=jr("canvas");return i.style.display="block",i}var Rf={},Qr=null;function Za(...i){let e="THREE."+i.shift();Qr?Qr("log",e,...i):console.log(e,...i)}function im(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=im(i);let e="THREE."+i.shift();if(Qr)Qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=im(i);let e="THREE."+i.shift();if(Qr)Qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function li(...i){let e=i.join(" ");e in Rf||(Rf[e]=!0,Xe(...i))}function sm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rm={[Nl]:Nl,[Fl]:Bl,[Ol]:Ol,[Zr]:zl,[Ul]:Ul,[Bl]:Fl,[kl]:kl,[zl]:Zr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cf=1234567,Va=Math.PI/180,ir=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Ju(i,e){return(i%e+e)%e}function l0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function c0(i,e,t){return i!==e?(t-i)/(e-i):0}function Wa(i,e,t){return(1-t)*i+t*e}function h0(i,e,t,n){return Wa(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(Ju(i,e*2)-e)}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function p0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function m0(i,e){return i+Math.random()*(e-i)}function g0(i){return i*(.5-Math.random())}function x0(i){i!==void 0&&(Cf=i);let e=Cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(i){return i*Va}function v0(i){return i*ir}function y0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function M0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Uo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function b0(i,e,t,n,s){let r=Math.cos,a=Math.sin,l=r(t/2),o=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(l*h,o*u,o*d,l*c);break;case"YZY":i.set(o*d,l*h,o*u,l*c);break;case"ZXZ":i.set(o*u,o*d,l*h,l*c);break;case"XZX":i.set(l*h,o*m,o*f,l*c);break;case"YXY":i.set(o*f,l*h,o*m,l*c);break;case"ZYZ":i.set(o*m,o*f,l*h,l*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var eh={DEG2RAD:Va,RAD2DEG:ir,generateUUID:Ti,clamp:dt,euclideanModulo:Ju,mapLinear:l0,inverseLerp:c0,lerp:Wa,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:x0,degToRad:_0,radToDeg:v0,isPowerOfTwo:y0,ceilPowerOfTwo:M0,floorPowerOfTwo:Uo,setQuaternionFromProperEuler:b0,normalize:Qu,denormalize:ju},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||o!==d||c!==f||h!==m){let p=o*d+c*f+h*m+u*g;p<0&&(d=-d,f=-f,m=-m,g=-g,p=-p);let x=1-l;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);x=Math.sin(x*v)/T,l=Math.sin(l*v)/T,o=o*x+d*l,c=c*x+f*l,h=h*x+m*l,u=u*x+g*l}else{o=o*x+d*l,c=c*x+f*l,h=h*x+m*l,u=u*x+g*l;let v=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=v,c*=v,h*=v,u*=v}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=l*m+h*u+o*f-c*d,e[t+1]=o*m+h*d+c*u-l*f,e[t+2]=c*m+h*f+l*d-o*u,e[t+3]=h*m-l*u-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=o(n/2),f=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new z,If=new nt,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],p=s[3],x=s[6],v=s[1],T=s[4],M=s[7],S=s[2],b=s[5],_=s[8];return r[0]=a*g+l*v+o*S,r[3]=a*p+l*T+o*b,r[6]=a*x+l*M+o*_,r[1]=c*g+h*v+u*S,r[4]=c*p+h*T+u*b,r[7]=c*x+h*M+u*_,r[2]=d*g+f*v+m*S,r[5]=d*p+f*T+m*b,r[8]=d*x+f*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*r,f=c*r-a*o,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(l*n-s*a)*g,e[3]=d*g,e[4]=(h*t-s*o)*g,e[5]=(s*r-l*t)*g,e[6]=f*g,e[7]=(n*o-c*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new lt,Pf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var vt=S0();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=jr("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T0=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(kh(s[a].image)):r.push(kh(s[a]))}else r=kh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var w0=0,Hh=new z,nn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=Rt,a=zn,l=In,o=Cn,c=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Ti(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qn:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qn:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=zu;nn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],m=o[9],g=o[2],p=o[6],x=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(f+1)/2,S=(x+1)/2,b=(h+d)/4,_=(u+g)/4,y=(m+p)/4;return T>M&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=_/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,h,u,d,f,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,u,d,f,m,g,p)}set(e,t,n,s,r,a,l,o,c,h,u,d,f,m,g,p){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=m,x[11]=g,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=l*h,g=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=f+m*c,t[5]=d-g*c,t[9]=-l*o,t[2]=g-d*c,t[6]=m+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,m=c*h,g=c*u;t[0]=d+g*l,t[4]=m*l-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=f*l-m,t[6]=g+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,m=c*h,g=c*u;t[0]=d-g*l,t[4]=-a*u,t[8]=m+f*l,t[1]=f+m*l,t[5]=a*h,t[9]=g-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=l*h,g=l*u;t[0]=o*h,t[4]=m*c-f,t[8]=d*c+g,t[1]=o*u,t[5]=g*c+d,t[9]=f*c-m,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,m=l*o,g=l*c;t[0]=o*h,t[4]=g-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*o,f=a*c,m=l*o,g=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=l*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,A0)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),bs.crossVectors(n,Jn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),bs.crossVectors(n,Jn)),bs.normalize(),el.crossVectors(Jn,bs),s[0]=bs.x,s[4]=el.x,s[8]=Jn.x,s[1]=bs.y,s[5]=el.y,s[9]=Jn.y,s[2]=bs.z,s[6]=el.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],p=n[10],x=n[14],v=n[3],T=n[7],M=n[11],S=n[15],b=s[0],_=s[4],y=s[8],I=s[12],R=s[1],L=s[5],U=s[9],D=s[13],N=s[2],H=s[6],X=s[10],G=s[14],ne=s[3],q=s[7],J=s[11],de=s[15];return r[0]=a*b+l*R+o*N+c*ne,r[4]=a*_+l*L+o*H+c*q,r[8]=a*y+l*U+o*X+c*J,r[12]=a*I+l*D+o*G+c*de,r[1]=h*b+u*R+d*N+f*ne,r[5]=h*_+u*L+d*H+f*q,r[9]=h*y+u*U+d*X+f*J,r[13]=h*I+u*D+d*G+f*de,r[2]=m*b+g*R+p*N+x*ne,r[6]=m*_+g*L+p*H+x*q,r[10]=m*y+g*U+p*X+x*J,r[14]=m*I+g*D+p*G+x*de,r[3]=v*b+T*R+M*N+S*ne,r[7]=v*_+T*L+M*H+S*q,r[11]=v*y+T*U+M*X+S*J,r[15]=v*I+T*D+M*G+S*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],g=e[7],p=e[11],x=e[15],v=o*f-c*d,T=l*f-c*u,M=l*d-o*u,S=a*f-c*h,b=a*d-o*h,_=a*u-l*h;return t*(g*v-p*T+x*M)-n*(m*v-p*S+x*b)+s*(m*T-g*S+x*_)-r*(m*M-g*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],g=e[13],p=e[14],x=e[15],v=t*l-n*a,T=t*o-s*a,M=t*c-r*a,S=n*o-s*l,b=n*c-r*l,_=s*c-r*o,y=h*g-u*m,I=h*p-d*m,R=h*x-f*m,L=u*p-d*g,U=u*x-f*g,D=d*x-f*p,N=v*D-T*U+M*L+S*R-b*I+_*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return e[0]=(l*D-o*U+c*L)*H,e[1]=(s*U-n*D-r*L)*H,e[2]=(g*_-p*b+x*S)*H,e[3]=(d*b-u*_-f*S)*H,e[4]=(o*R-a*D-c*I)*H,e[5]=(t*D-s*R+r*I)*H,e[6]=(p*M-m*_-x*T)*H,e[7]=(h*_-d*M+f*T)*H,e[8]=(a*U-l*R+c*y)*H,e[9]=(n*R-t*U-r*y)*H,e[10]=(m*b-g*M+x*v)*H,e[11]=(u*M-h*b-f*v)*H,e[12]=(l*I-a*L-o*y)*H,e[13]=(t*L-n*I+s*y)*H,e[14]=(g*T-m*S-p*v)*H,e[15]=(h*S-u*T+d*v)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,u=l+l,d=r*c,f=r*h,m=r*u,g=a*h,p=a*u,x=l*u,v=o*c,T=o*h,M=o*u,S=n.x,b=n.y,_=n.z;return s[0]=(1-(g+x))*S,s[1]=(f+M)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(d+x))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(m+T)*_,s[9]=(p-v)*_,s[10]=(1-(d+g))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),l=Ur.set(s[4],s[5],s[6]).length(),o=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/l,u=1/o;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=oi,o=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o)m=r/(a-r),g=a*r/(a-r);else if(l===oi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(l===Jr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=oi,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,g;if(o)m=1/(a-r),g=a/(a-r);else if(l===oi)m=-2/(a-r),g=-(a+r)/(a-r);else if(l===Jr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new z,mi=new Ze,E0=new z(0,0,0),A0=new z(1,1,1),bs=new z,el=new z,Jn=new z,Df=new Ze,Nf=new nt,$t=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Df,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},R0=0,Uf=new z,Fr=new nt,Ji=new Ze,tl=new z,La=new z,C0=new z,I0=new nt,Ff=new z(1,0,0),Of=new z(0,1,0),zf=new z(0,0,1),Bf={type:"added"},P0={type:"removed"},Or={type:"childadded",child:null},Gh={type:"childremoved",child:null},Vh=!0,Wh=!0,sn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new $t,n=new nt,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new lt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Vh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Ff,e)}rotateY(e){return this.rotateOnAxis(Of,e)}rotateZ(e){return this.rotateOnAxis(zf,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ff,e)}translateY(e){return this.translateOnAxis(Of,e)}translateZ(e){return this.translateOnAxis(zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tl.copy(e):tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(La,tl,this.up):Ji.lookAt(tl,La,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bf),Or.child=e,this.dispatchEvent(Or),Or.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bf),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,C0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=e}};sn.DEFAULT_UP=new z(0,1,0);var Yt=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),x=this._getHandJoint(c,g);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function qh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Ju(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qh(a,r,e+1/3),this.g=qh(a,r,e),this.b=qh(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return vt.workingToColorSpace(wn.copy(this),e),Math.round(dt(wn.r*255,0,255))*65536+Math.round(dt(wn.g*255,0,255))*256+Math.round(dt(wn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=tn){vt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ys),gi.s===0&&(gi.h=Ys.h),Ys.s===0&&(Ys.h=gi.h);let n=Wa(gi.h,Ys.h,t),s=Wa(gi.s,Ys.s,t),r=Wa(gi.l,Ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ye;Ye.NAMES=am;var Ja=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new z,ji=new z,Xh=new z,Qi=new z,zr=new z,Br=new z,kf=new z,Yh=new z,Kh=new z,Zh=new z,$h=new Lt,Jh=new Lt,jh=new Lt,ja=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),ji.subVectors(n,t),Xh.subVectors(e,t);let a=xi.dot(xi),l=xi.dot(ji),o=xi.dot(Xh),c=ji.dot(ji),h=ji.dot(Xh),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,m=(a*h-l*o)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,Qi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Qi.x),o.addScaledVector(a,Qi.y),o.addScaledVector(l,Qi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return $h.setScalar(0),Jh.setScalar(0),jh.setScalar(0),$h.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($h,r.x),a.addScaledVector(Jh,r.y),a.addScaledVector(jh,r.z),a}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),ji.subVectors(e,t),xi.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),xi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;zr.subVectors(s,n),Br.subVectors(r,n),Yh.subVectors(e,n);let o=zr.dot(Yh),c=Br.dot(Yh);if(o<=0&&c<=0)return t.copy(n);Kh.subVectors(e,s);let h=zr.dot(Kh),u=Br.dot(Kh);if(h>=0&&u<=h)return t.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(zr,a);Zh.subVectors(e,r);let f=zr.dot(Zh),m=Br.dot(Zh);if(m>=0&&f<=m)return t.copy(r);let g=f*c-o*m;if(g<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(Br,l);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return kf.subVectors(r,s),l=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(kf,l);let x=1/(p+g+d);return a=g*x,l=d*x,t.copy(n).addScaledVector(zr,a).addScaledVector(Br,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nl.copy(n.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Da),il.subVectors(this.max,Da),kr.subVectors(e.a,Da),Hr.subVectors(e.b,Da),Gr.subVectors(e.c,Da),!Qh(D0,kr,Hr,Gr,il)))return!1;Ss.subVectors(Hr,kr),Ts.subVectors(Gr,Hr),Ks.subVectors(kr,Gr);let t=[0,-Ss.z,Ss.y,0,-Ts.z,Ts.y,0,-Ks.z,Ks.y,Ss.z,0,-Ss.x,Ts.z,0,-Ts.x,Ks.z,0,-Ks.x,-Ss.y,Ss.x,0,-Ts.y,Ts.x,0,-Ks.y,Ks.x,0];return Qh(t,kr,Hr,Gr,il)?(sl.crossVectors(Ss,Ts),t=[sl.x,sl.y,sl.z],Qh(t,kr,Hr,Gr,il)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new z,new z,new z,new z,new z,new z,new z,new z],_i=new z,nl=new ei,kr=new z,Hr=new z,Gr=new z,Ss=new z,Ts=new z,Ks=new z,Da=new z,il=new z,sl=new z,Zs=new z,D0=[1,0,0,0,1,0,0,0,1];function Qh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let l=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),o=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var ln=new z,rl=new ue,N0=0,Wt=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.array)}};var na=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},U0=new ei,Na=new z,eu=new z,Wn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):U0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(eu)),this.expandByPoint(Na.copy(e.center).sub(eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},F0=0,ai=new Ze,tu=new sn,Vr=new z,jn=new ei,Ua=new ei,Ii=new z,al=new z,ol=new z,Ft=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(r0(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,jn.min),ol.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ua.setFromBufferAttribute(l),this.morphTargetsRelative?(al.addVectors(jn.min,Ua.min),ol.addVectors(jn.max,Ua.max),jn.expandByPoint(al),jn.expandByPoint(ol)):(jn.expandByPoint(Ua.min),jn.expandByPoint(Ua.max))}jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ii));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ii.fromBufferAttribute(l,c),o&&(Vr.fromBufferAttribute(e,c),Ii.add(Vr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new z,o[I]=new z;let h=new z,u=new z,d=new z,f=new ue,m=new ue,g=new ue,p=new z,x=new z;function v(I,R,L){c[I]=c[R]=c[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),g.sub(f);let U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(U),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(U),l[I].add(p),l[R].add(p),l[L].add(p),o[I].add(x),o[R].add(x),o[L].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,R=T.length;I<R;++I){let L=T[I],U=L.start,D=L.count;for(let N=U,H=Math.min(e.count,U+D);N<H;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new z,S=new z,b=new z,_=new z;function y(I){b.fromBufferAttribute(s,I),_.copy(b);let R=l[I];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),S.crossVectors(_,R);let U=S.dot(o[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,l=new z,o=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),l.add(h),o.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,m=0;for(let g=0,p=o.length;g<p;g++){l.isInterleavedBufferAttribute?f=o[g]*l.data.stride+l.offset:f=o[g]*h;for(let x=0;x<h;x++)d[m++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new z,ra=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Qc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.data.array)}},nu=new z,O0=new z,z0=new lt,vi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nu.subVectors(n,t).cross(O0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),s=this.coplanarPoint(nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},B0=0,qn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=ma,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=wo,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new z,iu=new z,ll=new z,cl=new z,rr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){iu.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),cl.copy(this.origin).sub(iu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ll),l=cl.dot(this.direction),o=-cl.dot(ll),c=cl.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*o-l,d=a*l-o,m=r*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-m?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(iu).addScaledVector(ll,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,x=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(o),S=Math.abs(c),b=Math.abs(h),_,y,I,R,L,U,D,N,H,X,G,ne;if(M>=S&&M>=b?(I=o,U=u,H=m,ne=x,o>=0?(_=c,y=h,R=d,L=f,D=g,N=p,X=v,G=T):(_=h,y=c,R=f,L=d,D=p,N=g,X=T,G=v)):S>=b?(I=c,U=d,H=g,ne=v,c>=0?(_=h,y=o,R=f,L=u,D=p,N=m,X=T,G=x):(_=o,y=h,R=u,L=f,D=m,N=p,X=x,G=T)):(I=h,U=f,H=p,ne=T,h>=0?(_=o,y=c,R=u,L=d,D=m,N=g,X=x,G=v):(_=c,y=o,R=d,L=u,D=g,N=m,X=v,G=x)),I===0)return null;let q=_/I,J=y/I,de=1/I,me=R-q*U,Ge=L-J*U,j=D-q*H,Se=N-J*H,Fe=X-q*ne,Z=G-J*ne,Y=Fe*Se-Z*j,Q=me*Z-Ge*Fe,je=j*Ge-Se*me;if(s){if(Y<0||Q<0||je<0)return null}else if((Y<0||Q<0||je<0)&&(Y>0||Q>0||je>0))return null;let pe=Y+Q+je;if(pe===0)return null;let Re=de*(Y*U+Q*H+je*ne);return(pe>0?Re<0:Re>0)?null:this.at(Re/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gf=new Ze,$s=new rr,hl=new Wn,Vf=new z,ul=new z,dl=new z,fl=new z,Wf=new z,qf=new z,Xf=new z,pl=new ue,ml=new ue,gl=new ue,su=new Lt,xl=new Lt,Yf=new z,_l=new z,at=class extends sn{constructor(e=new Ft,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){xl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(su.fromBufferAttribute(a[c],t),l?xl.addScaledVector(su,u):xl.addScaledVector(su.sub(n),u))}n.add(xl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(hl.containsPoint($s.origin)===!1&&($s.intersectSphere(hl,Vf)===null||$s.origin.distanceToSquared(Vf)>(e.far-e.near)**2))&&(Gf.copy(r).invert(),$s.copy(e.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let p=d[m],x=a[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,S=T;M<S;M+=3){let b=l.getX(M),_=l.getX(M+1),y=l.getX(M+2);s=vl(this,x,e,n,c,h,u,b,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=m,x=g;p<x;p+=3){let v=l.getX(p),T=l.getX(p+1),M=l.getX(p+2);s=vl(this,a,e,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let p=d[m],x=a[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,S=T;M<S;M+=3){let b=M,_=M+1,y=M+2;s=vl(this,x,e,n,c,h,u,b,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=m,x=g;p<x;p+=3){let v=p,T=p+1,M=p+2;s=vl(this,a,e,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function k0(i,e,t,n,s,r,a,l){let o;if(e.side===yn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===ki,l),o===null)return null;_l.copy(l),_l.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:i}}function vl(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,ul),i.getVertexAttribute("position",o,dl),i.getVertexAttribute("position",c,fl);let h=k0(i,e,t,n,ul,dl,fl,Yf);if(h){let u=new z;ja.getBarycoord(Yf,ul,dl,fl,u),s&&(i.getVertexAttribute("uv",l,pl),i.getVertexAttribute("uv",o,ml),i.getVertexAttribute("uv",c,gl),h.uv=new ue().addScaledVector(pl,u.x).addScaledVector(ml,u.y).addScaledVector(gl,u.z)),r&&(i.getVertexAttribute("uv1",l,pl),i.getVertexAttribute("uv1",o,ml),i.getVertexAttribute("uv1",c,gl),h.uv1=new ue().addScaledVector(pl,u.x).addScaledVector(ml,u.y).addScaledVector(gl,u.z)),a&&(i.getVertexAttribute("normal",l,Wf),i.getVertexAttribute("normal",o,qf),i.getVertexAttribute("normal",c,Xf),h.normal=new z().addScaledVector(Wf,u.x).addScaledVector(qf,u.y).addScaledVector(Xf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new z,materialIndex:0};ja.getNormal(ul,dl,fl,d.normal),h.face=d,h.barycoord=u}return h}var Fa=new Lt,Kf=new Lt,Zf=new Lt,$f=new Lt,Oa=new Lt,yl=new z,ru=new Wn,Jf=new Ze,au=new rr,ar=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingBox.expandByPoint(yl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yl),this.boundingSphere.expandByPoint(yl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(s),e.ray.intersectsSphere(ru)!==!1&&(Jf.copy(s).invert(),au.copy(e.ray).applyMatrix4(Jf),!(this.boundingBox!==null&&au.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,au)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Oa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Oa),n.x=Oa.x,n.y=Oa.y,n.z=Oa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Kf.fromBufferAttribute(s.attributes.skinIndex,e),Zf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Fa.copy(t),t.set(0,0,0,0)):(Fa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Zf.getComponent(r);if(a!==0){let l=Kf.getComponent(r);$f.copy(Fa).applyMatrix4(n.boneInverses[l]).applyMatrix4(n.bones[l].matrixWorld),t.addScaledVector($f,a)}}return t.isVector4&&(t.w=Fa.w),t.applyMatrix4(this.bindMatrixInverse)}},aa=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ui=class extends nn{constructor(e=null,t=1,n=1,s,r,a,l,o,c=qt,h=qt,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jf=new Ze,H0=new Ze,or=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let l=e[r]?e[r].matrixWorld:H0;jf.multiplyMatrices(l,t[r]),jf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ui(t,e,e,In,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new aa),this.bones.push(a),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let l=n[s];e.boneInverses.push(l.toArray())}return e}},An=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Ze,Qf=new Ze,Ml=[],ep=new ei,G0=new Ze,za=new at,Ba=new Wn,Mi=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new An(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),ep.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Ba.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),e.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Qf.multiplyMatrices(n,Wr),za.matrixWorld=Qf,za.raycast(e,Ml);for(let a=0,l=Ml.length;a<l;a++){let o=Ml[a];o.instanceId=r,o.object=this,t.push(o)}Ml.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new An(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,mc,pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Wn,V0=new ue(.5,.5),bl=new z,As=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],p=r[10],x=r[11],v=r[12],T=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,x-m,S-v).normalize(),s[1].setComponents(c+a,f+h,x+m,S+v).normalize(),s[2].setComponents(c+l,f+u,x+g,S+T).normalize(),s[3].setComponents(c-l,f-u,x-g,S-T).normalize(),n)s[4].setComponents(o,d,p,M).normalize(),s[5].setComponents(c-o,f-d,x-p,S-M).normalize();else if(s[4].setComponents(c-o,f-d,x-p,S-M).normalize(),t===oi)s[5].setComponents(c+o,f+d,x+p,S+M).normalize();else if(t===Jr)s[5].setComponents(o,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=V0.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bl.x=s.normal.x>0?e.max.x:e.min.x,bl.y=s.normal.y>0?e.max.y:e.min.y,bl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new Ze,Wl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oa=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ql=new z,Xl=new z,np=new Ze,ka=new rr,Sl=new Wn,ou=new z,ip=new z,lr=class extends sn{constructor(e=new Ft,t=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ql.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ql.distanceTo(Xl);e.setAttribute("lineDistance",new ft(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;np.copy(s).invert(),ka.copy(e.ray).applyMatrix4(np);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,p=m-1;g<p;g+=c){let x=h.getX(g),v=h.getX(g+1),T=Tl(this,e,ka,o,x,v,g);T&&t.push(T)}if(this.isLineLoop){let g=h.getX(m-1),p=h.getX(f),x=Tl(this,e,ka,o,g,p,m-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,p=m-1;g<p;g+=c){let x=Tl(this,e,ka,o,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=Tl(this,e,ka,o,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Tl(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(ql.fromBufferAttribute(l,s),Xl.fromBufferAttribute(l,r),t.distanceSqToSegment(ql,Xl,ou,ip)>n)return;ou.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ou);if(!(c<e.near||c>e.far))return{distance:c,point:ip.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var sp=new z,rp=new z,Qa=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sp.fromBufferAttribute(t,s),rp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sp.distanceTo(rp);e.setAttribute("lineDistance",new ft(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},eo=class extends lr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},la=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new Ze,mu=new rr,wl=new Wn,El=new z,to=class extends sn{constructor(e=new Ft,t=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,e.ray.intersectsSphere(wl)===!1)return;ap.copy(s).invert(),mu.copy(e.ray).applyMatrix4(ap);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,g=f;m<g;m++){let p=c.getX(m);El.fromBufferAttribute(u,p),op(El,p,o,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,g=f;m<g;m++)El.fromBufferAttribute(u,m),op(El,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function op(i,e,t,n,s,r,a){let l=mu.distanceSqToPoint(i);if(l<t){let o=new z;mu.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var no=class extends nn{constructor(e=[],t=fs,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rs=class extends nn{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends nn{constructor(e,t,n=ii,s,r,a,l=qt,o=qt,c,h=Di,u=1){if(h!==Di&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},io=class extends bi{constructor(e,t=ii,n=fs,s,r,a=qt,l=qt,o,c=Di){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},so=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fi=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function m(g,p,x,v,T,M,S,b,_,y,I){let R=M/_,L=S/y,U=M/2,D=S/2,N=b/2,H=_+1,X=y+1,G=0,ne=0,q=new z;for(let J=0;J<X;J++){let de=J*L-D;for(let me=0;me<H;me++){let Ge=me*R-U;q[g]=Ge*v,q[p]=de*T,q[x]=N,c.push(q.x,q.y,q.z),q[g]=0,q[p]=0,q[x]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(me/_),u.push(1-J/y),G+=1}}for(let J=0;J<y;J++)for(let de=0;de<_;de++){let me=d+de+H*J,Ge=d+de+H*(J+1),j=d+(de+1)+H*(J+1),Se=d+(de+1)+H*J;o.push(me,Ge,Se),o.push(Ge,j,Se),ne+=6}l.addGroup(f,ne,I),f+=ne,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ti=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,g=[],p=n/2,x=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function v(){let M=new z,S=new z,b=0,_=(t-e)/n;for(let y=0;y<=r;y++){let I=[],R=y/r,L=R*(t-e)+e;for(let U=0;U<=s;U++){let D=U/s,N=D*o+l,H=Math.sin(N),X=Math.cos(N);S.x=L*H,S.y=-R*n+p,S.z=L*X,u.push(S.x,S.y,S.z),M.set(H,_,X).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-R),I.push(m++)}g.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let R=g[I][y],L=g[I+1][y],U=g[I+1][y+1],D=g[I][y+1];(e>0||I!==0)&&(h.push(R,L,D),b+=3),(t>0||I!==r-1)&&(h.push(L,U,D),b+=3)}c.addGroup(x,b,0),x+=b}function T(M){let S=m,b=new ue,_=new z,y=0,I=M===!0?e:t,R=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let U=0;U<=s;U++){let N=U/s*o+l,H=Math.cos(N),X=Math.sin(N);_.x=I*X,_.y=p*R,_.z=I*H,u.push(_.x,_.y,_.z),d.push(0,R,0),b.x=H*.5+.5,b.y=X*.5*R+.5,f.push(b.x,b.y),m++}for(let U=0;U<s;U++){let D=S+U,N=L+U;M===!0?h.push(N,N+1,D):h.push(N+1,N,D),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new ue:new z);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],l=new z,o=new Ze;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ca=class extends ni{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends ca{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let d=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,f*=h,s(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var lp=new z,cp=new z,lu=new ed,cu=new ed,hu=new ed,ci=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(cp.subVectors(s[0],s[1]).add(s[0]),c=cp);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(lp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),lu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,g,p),cu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,g,p),hu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(lu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),cu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),hu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(lu.calc(o),cu.calc(o),hu.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function W0(i,e){let t=1-i;return t*t*e}function q0(i,e){return 2*(1-i)*i*e}function X0(i,e){return i*i*e}function qa(i,e,t,n){return W0(i,e)+q0(i,t)+X0(i,n)}function Y0(i,e){let t=1-i;return t*t*t*e}function K0(i,e){let t=1-i;return 3*t*t*i*e}function Z0(i,e){return 3*(1-i)*i*i*e}function $0(i,e){return i*i*i*e}function Xa(i,e,t,n,s){return Y0(i,e)+K0(i,t)+Z0(i,n)+$0(i,s)}var ro=class extends ni{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Xa(e,s.x,r.x,a.x,l.x),Xa(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kl=class extends ni{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Xa(e,s.x,r.x,a.x,l.x),Xa(e,s.y,r.y,a.y,l.y),Xa(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends ni{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends ni{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends ni{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends ni{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(hp(l,o.x,c.x,h.x,u.x),hp(l,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},$l=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:ci,CubicBezierCurve:ro,CubicBezierCurve3:Kl,EllipseCurve:ca,LineCurve:ao,LineCurve3:Zl,QuadraticBezierCurve:oo,QuadraticBezierCurve3:lo,SplineCurve:co}),Jl=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $l[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ho=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ao(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oo(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new ro(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new ca(e,t,n,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cs=class extends ho{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ho().fromJSON(s))}return this}};function J0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=om(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=nx(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let h=l,u=o;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<l&&(l=f),m<o&&(o=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return uo(r,a,t,l,o,c,0),a}function om(i,e,t,n,s){let r;if(s===fx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=up(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=up(a/n|0,i[a],i[a+1],r);return r&&ha(r,r.next)&&(po(r),r=r.next),r}function cr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ha(t,t.next)||Zt(t.prev,t,t.next)===0)){if(po(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function uo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ox(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?Q0(i,n,s,r):j0(i)){e.push(o.i,i.i,c.i),po(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=ex(cr(i),e),uo(i,e,t,n,s,r,2)):a===2&&tx(i,e,t,n,s,r):uo(cr(i),e,t,n,s,r,1);break}}}function j0(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(l,o,c),d=Math.max(s,r,a),f=Math.max(l,o,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ha(s,l,r,o,a,c,m.x,m.y)&&Zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Q0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Zt(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(l,o,c),m=Math.min(h,u,d),g=Math.max(l,o,c),p=Math.max(h,u,d),x=gu(f,m,e,t,n),v=gu(g,p,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=x&&M&&M.z<=v;){if(T.x>=f&&T.x<=g&&T.y>=m&&T.y<=p&&T!==s&&T!==a&&Ha(l,h,o,u,c,d,T.x,T.y)&&Zt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=g&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ha(l,h,o,u,c,d,M.x,M.y)&&Zt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=x;){if(T.x>=f&&T.x<=g&&T.y>=m&&T.y<=p&&T!==s&&T!==a&&Ha(l,h,o,u,c,d,T.x,T.y)&&Zt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=g&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ha(l,h,o,u,c,d,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ex(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ha(n,s)&&cm(n,t,t.next,s)&&fo(n,s)&&fo(s,n)&&(e.push(n.i,t.i,s.i),po(t),po(t.next),t=i=s),t=t.next}while(t!==i);return cr(t)}function tx(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&hx(a,l)){let o=hm(a,l);a=cr(a,a.next),o=cr(o,o.next),uo(a,e,t,n,s,r,0),uo(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function nx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=om(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(cx(c))}s.sort(ix);for(let r=0;r<s.length;r++)t=sx(s[r],t);return t}function ix(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sx(i,e){let t=rx(i,e);if(!t)return e;let n=hm(t,i);return cr(n,n.next),cr(t,t.next)}function rx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ha(i,t))return t;do{if(ha(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&lm(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);fo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ax(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function ax(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function ox(i,e,t,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lm(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function Ha(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&lm(i,e,t,n,s,r,a,l)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ux(i,e)&&(fo(i,e)&&fo(e,i)&&dx(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||ha(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ha(i,e){return i.x===e.x&&i.y===e.y}function cm(i,e,t,n){let s=Rl(Zt(i,e,t)),r=Rl(Zt(i,e,n)),a=Rl(Zt(t,n,i)),l=Rl(Zt(t,n,e));return!!(s!==r&&a!==l||s===0&&Al(i,t,e)||r===0&&Al(i,n,e)||a===0&&Al(t,i,n)||l===0&&Al(t,e,n))}function Al(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Rl(i){return i>0?1:i<0?-1:0}function ux(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fo(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function dx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hm(i,e){let t=xu(i.i,i.x,i.y),n=xu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function up(i,e,t,n){let s=xu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _u=class{static triangulate(e,t,n=2){return J0(e,t,n)}},er=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];dp(e),fp(n,e);let a=e.length;t.forEach(dp);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,fp(n,t[o]);let l=_u.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function dp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hr=class i extends Ft{constructor(e=new Cs([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:px,T,M=!1,S,b,_,y;if(x){T=x.getSpacedPoints(h),M=!0,d=!1;let re=x.isCatmullRomCurve3?x.closed:!1;S=x.computeFrenetFrames(h,re),b=new z,_=new z,y=new z}d||(p=0,f=0,m=0,g=0);let I=l.extractPoints(c),R=I.shape,L=I.holes;!er.isClockWise(R)&&(R=R.reverse());for(let re=0,_e=L.length;re<_e;re++){let fe=L[re];er.isClockWise(fe)&&(L[re]=fe.reverse())}function D(re){let fe=10000000000000001e-36,Ue=re[0];for(let ve=1;ve<=re.length;ve++){let it=ve%re.length,He=re[it],Mt=He.x-Ue.x,Tt=He.y-Ue.y,Dt=Mt*Mt+Tt*Tt,k=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Ue.x),Math.abs(Ue.y)),an=fe*k*k;if(Dt<=an){re.splice(it,1),ve--;continue}Ue=He}}D(R),L.forEach(D);let N=L.length,H=R;for(let re=0;re<N;re++){let _e=L[re];R=R.concat(_e)}function X(re,_e,fe){return _e||tt("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(_e,fe)}let G=R.length;function ne(re,_e,fe){let Ue,ve,it,He=re.x-_e.x,Mt=re.y-_e.y,Tt=fe.x-re.x,Dt=fe.y-re.y,k=He*He+Mt*Mt,an=He*Dt-Mt*Tt;if(Math.abs(an)>Number.EPSILON){let bt=Math.sqrt(k),kt=Math.sqrt(Tt*Tt+Dt*Dt),ye=_e.x-Mt/bt,jt=_e.y+He/bt,et=fe.x-Dt/kt,ot=fe.y+Tt/kt,P=((et-ye)*Dt-(ot-jt)*Tt)/(He*Dt-Mt*Tt);Ue=ye+He*P-re.x,ve=jt+Mt*P-re.y;let w=Ue*Ue+ve*ve;if(w<=2)return new ue(Ue,ve);it=Math.sqrt(w/2)}else{let bt=!1;He>Number.EPSILON?Tt>Number.EPSILON&&(bt=!0):He<-Number.EPSILON?Tt<-Number.EPSILON&&(bt=!0):Math.sign(Mt)===Math.sign(Dt)&&(bt=!0),bt?(Ue=-Mt,ve=He,it=Math.sqrt(k)):(Ue=He,ve=Mt,it=Math.sqrt(k/2))}return new ue(Ue/it,ve/it)}let q=[];for(let re=0,_e=H.length,fe=_e-1,Ue=re+1;re<_e;re++,fe++,Ue++)fe===_e&&(fe=0),Ue===_e&&(Ue=0),q[re]=ne(H[re],H[fe],H[Ue]);let J=[],de,me=q.concat();for(let re=0,_e=N;re<_e;re++){let fe=L[re];de=[];for(let Ue=0,ve=fe.length,it=ve-1,He=Ue+1;Ue<ve;Ue++,it++,He++)it===ve&&(it=0),He===ve&&(He=0),de[Ue]=ne(fe[Ue],fe[it],fe[He]);J.push(de),me=me.concat(de)}let Ge;if(p===0)Ge=er.triangulateShape(H,L);else{let re=[],_e=[];for(let fe=0;fe<p;fe++){let Ue=fe/p,ve=f*Math.cos(Ue*Math.PI/2),it=m*Math.sin(Ue*Math.PI/2)+g;for(let He=0,Mt=H.length;He<Mt;He++){let Tt=X(H[He],q[He],it);Q(Tt.x,Tt.y,-ve),Ue===0&&re.push(Tt)}for(let He=0,Mt=N;He<Mt;He++){let Tt=L[He];de=J[He];let Dt=[];for(let k=0,an=Tt.length;k<an;k++){let bt=X(Tt[k],de[k],it);Q(bt.x,bt.y,-ve),Ue===0&&Dt.push(bt)}Ue===0&&_e.push(Dt)}}Ge=er.triangulateShape(re,_e)}let j=Ge.length,Se=m+g;for(let re=0;re<G;re++){let _e=d?X(R[re],me[re],Se):R[re];M?(_.copy(S.normals[0]).multiplyScalar(_e.x),b.copy(S.binormals[0]).multiplyScalar(_e.y),y.copy(T[0]).add(_).add(b),Q(y.x,y.y,y.z)):Q(_e.x,_e.y,0)}for(let re=1;re<=h;re++)for(let _e=0;_e<G;_e++){let fe=d?X(R[_e],me[_e],Se):R[_e];M?(_.copy(S.normals[re]).multiplyScalar(fe.x),b.copy(S.binormals[re]).multiplyScalar(fe.y),y.copy(T[re]).add(_).add(b),Q(y.x,y.y,y.z)):Q(fe.x,fe.y,u/h*re)}for(let re=p-1;re>=0;re--){let _e=re/p,fe=f*Math.cos(_e*Math.PI/2),Ue=m*Math.sin(_e*Math.PI/2)+g;for(let ve=0,it=H.length;ve<it;ve++){let He=X(H[ve],q[ve],Ue);Q(He.x,He.y,u+fe)}for(let ve=0,it=L.length;ve<it;ve++){let He=L[ve];de=J[ve];for(let Mt=0,Tt=He.length;Mt<Tt;Mt++){let Dt=X(He[Mt],de[Mt],Ue);M?Q(Dt.x,Dt.y+T[h-1].y,T[h-1].x+fe):Q(Dt.x,Dt.y,u+fe)}}}Fe(),Z();function Fe(){let re=s.length/3;if(d){let _e=0,fe=G*_e;for(let Ue=0;Ue<j;Ue++){let ve=Ge[Ue];je(ve[2]+fe,ve[1]+fe,ve[0]+fe)}_e=h+p*2,fe=G*_e;for(let Ue=0;Ue<j;Ue++){let ve=Ge[Ue];je(ve[0]+fe,ve[1]+fe,ve[2]+fe)}}else{for(let _e=0;_e<j;_e++){let fe=Ge[_e];je(fe[2],fe[1],fe[0])}for(let _e=0;_e<j;_e++){let fe=Ge[_e];je(fe[0]+G*h,fe[1]+G*h,fe[2]+G*h)}}n.addGroup(re,s.length/3-re,0)}function Z(){let re=s.length/3,_e=0;Y(H,_e),_e+=H.length;for(let fe=0,Ue=L.length;fe<Ue;fe++){let ve=L[fe];Y(ve,_e),_e+=ve.length}n.addGroup(re,s.length/3-re,1)}function Y(re,_e){let fe=re.length;for(;--fe>=0;){let Ue=fe,ve=fe-1;ve<0&&(ve=re.length-1);for(let it=0,He=h+p*2;it<He;it++){let Mt=G*it,Tt=G*(it+1),Dt=_e+Ue+Mt,k=_e+ve+Mt,an=_e+ve+Tt,bt=_e+Ue+Tt;pe(Dt,k,an,bt)}}}function Q(re,_e,fe){o.push(re),o.push(_e),o.push(fe)}function je(re,_e,fe){Re(re),Re(_e),Re(fe);let Ue=s.length/3,ve=v.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);Qe(ve[0]),Qe(ve[1]),Qe(ve[2])}function pe(re,_e,fe,Ue){Re(re),Re(_e),Re(Ue),Re(_e),Re(fe),Re(Ue);let ve=s.length/3,it=v.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Qe(it[0]),Qe(it[1]),Qe(it[3]),Qe(it[1]),Qe(it[2]),Qe(it[3])}function Re(re){s.push(o[re*3+0]),s.push(o[re*3+1]),s.push(o[re*3+2])}function Qe(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $l[s.type]().fromJSON(s)),new i(n,e.options)}},px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(l,o),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],g=e[r*3],p=e[r*3+1],x=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new ue(a,1-o),new ue(c,1-u),new ue(d,1-m),new ue(g,1-x)]:[new ue(l,1-o),new ue(h,1-u),new ue(f,1-m),new ue(p,1-x)]}};function mx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mo=class i extends Ft{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/t,u=new z,d=new ue,f=new z,m=new z,g=new z,p=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-p,f.z=x*0,g.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case e.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:p=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=x*1,f.y=-p,f.z=x*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),o.push(f.x,f.y,f.z),g.copy(m)}for(let v=0;v<=t;v++){let T=n+v*h*s,M=Math.sin(T),S=Math.cos(T);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*M,u.y=e[b].y,u.z=e[b].x*S,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),l.push(d.x,d.y);let _=o[3*b+0]*M,y=o[3*b+1],I=o[3*b+0]*S;c.push(_,y,I)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let M=T+v*e.length,S=M,b=M+e.length,_=M+e.length+1,y=M+1;r.push(S,b,y),r.push(_,y,b)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(l,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Oi=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=e/l,d=t/o,f=[],m=[],g=[],p=[];for(let x=0;x<h;x++){let v=x*d-a;for(let T=0;T<c;T++){let M=T*u-r;m.push(M,-v,0),g.push(0,0,1),p.push(T/l),p.push(1-x/o)}}for(let x=0;x<o;x++)for(let v=0;v<l;v++){let T=v+c*x,M=v+c*(x+1),S=v+1+c*(x+1),b=v+1+c*x;f.push(T,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new z,d=new z,f=[],m=[],g=[],p=[];for(let x=0;x<=n;x++){let v=[],T=x/n,M=a+T*l,S=e*Math.cos(M),b=Math.sqrt(e*e-S*S),_=0;x===0&&a===0?_=.5/t:x===n&&o===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){let I=y/t,R=s+I*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(I+_,1-T),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let T=h[x][v+1],M=h[x][v],S=h[x+1][v],b=h[x+1][v+1];(x!==0||a>0)&&f.push(T,M,b),(x!==n-1||o<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new ft(m,3)),this.setAttribute("normal",new ft(g,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ur=class i extends Ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],u=[],d=new z,f=new z,m=new z;for(let g=0;g<=n;g++){let p=a+g/n*l;for(let x=0;x<=s;x++){let v=x/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let x=(s+1)*g+p-1,v=(s+1)*(g-1)+p-1,T=(s+1)*(g-1)+p,M=(s+1)*g+p;o.push(x,v,M),o.push(v,T,M)}this.setIndex(o),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var as=class i extends Ft{constructor(e=new lo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new z,o=new z,c=new ue,h=new z,u=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function g(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),v(),x()}function p(T){h=e.getPointAt(T/t,h);let M=a.normals[T],S=a.binormals[T];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,y=Math.sin(_),I=-Math.cos(_);o.x=I*M.x+y*S.x,o.y=I*M.y+y*S.y,o.z=I*M.z+y*S.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=h.x+n*o.x,l.y=h.y+n*o.y,l.z=h.z+n*o.z,u.push(l.x,l.y,l.z)}}function x(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let S=(s+1)*(T-1)+(M-1),b=(s+1)*T+(M-1),_=(s+1)*T+M,y=(s+1)*(T-1)+M;m.push(S,b,y),m.push(b,_,y)}}function v(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pp(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pp(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function td(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var um={clone:br,merge:Pn},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=_x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jl=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var dr=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let l=t[r]*e;for(let o=0;o!==e;++o)s[a++]=i[l+o]}return s}function yx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:js,endingEnd:js}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Qs:r=e,l=2*t-n;break;case Ya:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Qs:a=e,o=2*n-t;break;case Ya:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),g=m*m,p=g*m,x=-d*p+2*d*g-d*m,v=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*m+1,T=(-1-f)*p+(1.5+f)*g+.5*m,M=f*p-f*g;for(let S=0;S!==l;++S)r[S]=x*a[h+S]+v*a[c+S]+T*a[o+S]+M*a[u+S];return r}},go=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},tc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),g=1-m;for(let p=0;p!==l;++p)r[p]=a[c+p]*g+a[o+p]*m;return r}let d=l*2,f=e-1;for(let m=0;m!==l;++m){let g=a[c+m],p=a[o+m],x=f*d+m*2,v=u[x],T=u[x+1],M=e*d+m*2,S=h[M],b=h[M+1],_=bx(n,t,v,S,s);r[m]=dm(_,g,T,b,p)}return r}};function dm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=dm(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=Mx(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ga(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ga(this.settings)&&(gp(this.settings.inTangents,e),gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ga(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){tt("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){tt("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&o0(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[d+m]||g!==t[f+m]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=nr;var os=class extends Xn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=tr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="color";var ls=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ls.prototype.ValueTypeName="number";var ic=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)nt.slerpFlat(r,0,a,c-l,a,c,o);return r}},cs=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Xn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=tr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Is.prototype.ValueTypeName="vector";var fr=class{constructor(e="",t=-1,n=[],s=$c){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,l=n.length;a!==l;++a)t.push(Tx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let l=0;l<r;l++){let o=[],c=[];o.push((l+r-1)%r,l,(l+1)%r),c.push(0,1,0);let h=vx(o);o=mp(o,1,h),c=mp(c,1,h),!s&&o[0]===0&&(o.push(r),c.push(c[0])),a.push(new ls(".morphTargetInfluences["+t[l].name+"]",o,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let l=0,o=e.length;l<o;l++){let c=e[l],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let l in s)a.push(this.CreateFromMorphTargetSequence(l,s[l],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return Is;case"color":return xo;case"quaternion":return cs;case"bool":case"boolean":return os;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sx(i.type);if(i.times===void 0){let n=[],s=[];yx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ga(i.settings)&&(t.settings={inTangents:Es(i.settings.inTangents,Float32Array),outTangents:Es(i.settings.outTangents,Float32Array)}),t}var Li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_p(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_p(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _p(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sc=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new sc,Si=class{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},pr=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:s});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,o=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ns[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,g=0,p=new ReadableStream({start(x){v();function v(){u.read().then(({done:T,value:M})=>{if(T)x.close();else{g+=M.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let b=0,_=h.length;b<_;b++){let y=h[b];y.onProgress&&y.onProgress(S)}x.enqueue(M),v()}},T=>{x.error(T)})}}});return new Response(p)}else throw new vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Li.add(`file:${e}`,c);let h=ns[e];delete ns[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ns[e];if(h===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=new WeakMap,rc=class extends Si{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=qr.get(a);u===void 0&&(u=[],qr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let l=jr("img");function o(){h(),t&&t(this);let u=qr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Li.remove(`image:${e}`);let d=qr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",o,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",o,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var _o=class extends Si{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ui,l=new pr(this.manager);return l.setPriority(this.priority),l.setCache(this.cache),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setPath(this.path),l.setWithCredentials(r.withCredentials),l.load(e,function(o){let c;try{c=r.parse(o)}catch(h){s!==void 0?s(h):tt(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new Ui;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:En,e.wrapT=t.wrapT!==void 0?t.wrapT:En,e.magFilter=t.magFilter!==void 0?t.magFilter:Rt,e.minFilter=t.minFilter!==void 0?t.minFilter:Rt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=zn),t.mipmapCount===1&&(e.minFilter=Rt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},vo=class extends Si{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new rc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ua=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var uu=new Ze,vp=new z,yp=new z,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vp.setFromMatrixPosition(e.matrixWorld),t.position.copy(vp),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=new z,Il=new nt,Pi=new z,yo=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Il,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Il,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cl,Il,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Il,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new z,Mp=new ue,bp=new ue,un=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Mp,bp),t.subVectors(bp,Mp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Va*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yu=class extends da{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Mo=class extends ua{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mu=class extends da{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},mr=class extends ua{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},us=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends da{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bo=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var du=new WeakMap,So=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Li.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{du.has(a)===!0?(s&&s(du.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Li.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),du.set(o,c),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Xr=-90,Yr=1,fa=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Xr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new un(Xr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new un(Xr,Yr,e,t);a.layers=this.layers,this.add(a);let l=new un(Xr,Yr,e,t);l.layers=this.layers,this.add(l);let o=new un(Xr,Yr,e,t);o.layers=this.layers,this.add(o);let c=new un(Xr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ac=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let l=0;l!==s;++l)n[r+l]=n[l];a=t}else{a+=t;let l=t/a;this._mixBufferRegion(n,r,0,l,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=t*this._origIndex;this._mixBufferRegion(n,s,o,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let o=t,c=t+t;o!==c;++o)if(n[o]!==n[o+t]){l.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){nt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;nt.multiplyQuaternionsFlat(e,a,e,t,e,n),nt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let l=0;l!==r;++l){let o=t+l;e[o]=e[o]*a+e[n+l]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]+e[n+a]*s}}},nd="\\[\\]\\.:\\/",wx=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",Ex="[^"+nd.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",id),Rx=/(WCOD+)?/.source.replace("WCOD",Ex),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),Px=new RegExp("^"+Ax+Rx+Cx+Ix+"$"),Lx=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],Su=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(e){let t=Px.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(n)||Pl.includes(t.objectIndex)||Pl.includes(s)||Pl.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Su;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,l=new Array(a),o={endingStart:js,endingEnd:js};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);l[c]=h,h.settings=o}this._interpolantSettings=o,this._interpolants=l,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=qp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,l=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=s._lendControlInterpolant(),this._timeScaleInterpolant=l);let o=l.parameterPositions,c=l.sampleValues;return o[0]=r,o[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let o=(e-r)*n;o<0||n===0?t=0:(this._startTime=null,t=n*o)}t*=this._updateTimeScale(e);let a=this._updateTime(t),l=this._updateWeight(e);if(l>0){let o=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Yp:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(a),c[h].accumulateAdditive(l);break;case $c:default:for(let h=0,u=o.length;h!==u;++h)o[h].evaluate(a),c[h].accumulate(s,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Xp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Zc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let l=Math.floor(s/t);s-=t*l,r+=Math.abs(l);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(o===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Qs,s.endingEnd=Qs):(e?s.endingStart=this.zeroSlopeAtStart?Qs:js:s.endingStart=Ya,t?s.endingEnd=this.zeroSlopeAtEnd?Qs:js:s.endingEnd=Ya),s.endingStart!==r||s.endingEnd!==a){let l=this._interpolants;for(let o=0,c=l.length;o!==c;++o)l[o]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let l=a.parameterPositions,o=a.sampleValues;return l[0]=r,o[0]=t,l[1]=r+e,o[1]=n,this}},Dx=new Float32Array(1),To=class extends yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,l=e._interpolants,o=n.uuid,c=this._bindingsByRootAndName,h=c.get(o);h===void 0&&(h=new Map,c.set(o,h));for(let u=0;u!==r;++u){let d=s[u],f=d.name,m=h.get(f);if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,o,f));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;m=new oc(zt.create(n,f,g),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,o,f),a[u]=m}l[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let l=a.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,l=a.get(r),o=l.knownActions,c=o[o.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,o[h]=c,o.pop(),e._byClipCacheIndex=null;let u=l.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),o.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,l=a.get(s),o=t[t.length-1],c=e._cacheIndex;o._cacheIndex=c,t[c]=o,t.pop(),l.delete(r),l.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new go(new Float32Array(2),new Float32Array(2),1,Dx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?fr.findByName(s,e):e,l=a!==null?a.uuid:e,o=this._actionsByClip.get(l),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=$c),o!==void 0){let u=o.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=o.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new lc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,l,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?fr.findByName(n,e):e,a=r?r.uuid:e,l=this._actionsByClip.get(a);return l!==void 0&&l.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let l=this._bindings,o=this._nActiveBindings;for(let c=0;c!==o;++c)l[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let l=0,o=a.length;l!==o;++l){let c=a[l];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let l=a.actionByRoot.get(t);l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var is=Nx();function Nx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Ux(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=dt(i,-65504,65504),is.floatView[0]=i;let e=is.uint32View[0],t=e>>23&511;return is.baseTable[t]+((e&8388607)>>is.shiftTable[t])}function Fx(i){let e=i>>10;return is.uint32View[0]=is.mantissaTable[is.offsetTable[e]+(i&1023)]+is.exponentTable[e],is.floatView[0]}var Ps=class{static toHalfFloat(e){return Ux(e)}static fromHalfFloat(e){return Fx(e)}};function sd(i,e,t,n){let s=Ox(n);switch(t){case Vu:return i*e;case mc:return i*e/s.components*s.byteLength;case gc:return i*e/s.components*s.byteLength;case Ds:return i*e*2/s.components*s.byteLength;case xc:return i*e*2/s.components*s.byteLength;case Wu:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case _c:return i*e*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:case bc:return Math.max(i,16)*Math.max(e,8)/4;case vc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case Sc:case Tc:case Ec:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:case Lo:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Wc:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Do:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ox(i){switch(i){case Cn:case Bu:return{byteLength:1,components:1};case xa:case ku:case Mn:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case ii:case dc:case pn:return{byteLength:4,components:1};case Hu:case Gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Um(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bx(i){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let g=d[f],p=d[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,g=d.length;m<g;m++){let p=d[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var kx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hx=`#ifdef USE_ALPHAHASH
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
#endif`,Gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kx=`#ifdef USE_BATCHING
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
#endif`,Zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qx=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,l_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c_=`#define PI 3.141592653589793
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
} // validated`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P_=`#ifdef USE_ANISOTROPY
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
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F_=`PhysicalMaterial material;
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
#endif`,O_=`uniform sampler2D dfgLUT;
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
}`,z_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,G_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z_=`#if defined( USE_POINTS_UV )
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
#endif`,$_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q_=`#if defined( USE_MORPHCOLORS )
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
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rv=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform float backgroundBlurriness;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,Yv=`#define DISTANCE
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
}`,Kv=`#define DISTANCE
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$v=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,d1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:kx,alphahash_pars_fragment:Hx,alphamap_fragment:Gx,alphamap_pars_fragment:Vx,alphatest_fragment:Wx,alphatest_pars_fragment:qx,aomap_fragment:Xx,aomap_pars_fragment:Yx,batching_pars_vertex:Kx,batching_vertex:Zx,begin_vertex:$x,beginnormal_vertex:Jx,bsdfs:jx,iridescence_fragment:Qx,bumpmap_pars_fragment:e_,clipping_planes_fragment:t_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:a_,color_pars_vertex:o_,color_vertex:l_,common:c_,defaultnormal_vertex:h_,displacementmap_pars_vertex:u_,displacementmap_vertex:d_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:x_,envmap_common_pars_fragment:__,envmap_pars_fragment:v_,envmap_pars_vertex:y_,envmap_physical_pars_fragment:P_,envmap_vertex:M_,fog_vertex:b_,fog_pars_vertex:S_,fog_fragment:T_,fog_pars_fragment:w_,gradientmap_pars_fragment:E_,lightmap_pars_fragment:A_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:I_,lights_toon_fragment:L_,lights_toon_pars_fragment:D_,lights_phong_fragment:N_,lights_phong_pars_fragment:U_,lights_physical_fragment:F_,lights_physical_pars_fragment:O_,lights_fragment_begin:z_,lights_fragment_maps:B_,lights_fragment_end:k_,lightprobes_pars_fragment:H_,logdepthbuf_fragment:G_,logdepthbuf_pars_fragment:V_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:q_,map_fragment:X_,map_pars_fragment:Y_,map_particle_fragment:K_,map_particle_pars_fragment:Z_,metalnessmap_fragment:$_,metalnessmap_pars_fragment:J_,morphinstance_vertex:j_,morphcolor_vertex:Q_,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:av,normal_vertex:ov,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:xv,dithering_pars_fragment:_v,roughnessmap_fragment:vv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:bv,shadowmap_vertex:Sv,shadowmask_pars_fragment:Tv,skinbase_vertex:wv,skinning_pars_vertex:Ev,skinning_vertex:Av,skinnormal_vertex:Rv,specularmap_fragment:Cv,specularmap_pars_fragment:Iv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Lv,transmission_fragment:Dv,transmission_pars_fragment:Nv,uv_pars_fragment:Uv,uv_pars_vertex:Fv,uv_vertex:Ov,worldpos_vertex:zv,background_vert:Bv,background_frag:kv,backgroundCube_vert:Hv,backgroundCube_frag:Gv,cube_vert:Vv,cube_frag:Wv,depth_vert:qv,depth_frag:Xv,distance_vert:Yv,distance_frag:Kv,equirect_vert:Zv,equirect_frag:$v,linedashed_vert:Jv,linedashed_frag:jv,meshbasic_vert:Qv,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:a1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:d1,points_vert:f1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},zo=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:_r});r.uniforms.tEquirect.value=t;let a=new at(s,r),l=t.minFilter;return t.minFilter===zn&&(t.minFilter=Rt),new fa(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ih=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fa(1,10,null),this._boxMesh=new at(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===fs||e.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sh(i,e,t){return new zo(i,{minFilter:zn,generateMipmaps:e,type:Mn,colorSpace:dn,depthBuffer:t})}function Ma(i,e,t){return new Rn({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:yn,blending:_r,depthTest:!1,depthWrite:!1})}function pm(i){return Ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mm(i){return Ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,gm=256,y1=512,od=class{constructor(e){this._cubeMapGenerator=new ih(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Uo(6/r),16),v1),l=Math.min(2*a,gm),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sh(a,!1,!1),n.texture.minFilter=Rt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===fs||e.mapping===Ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Uo(s),gm),y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M1(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Vi={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Vi.physical={uniforms:Pn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var th={r:0,b:0,g:0},b1=new Ze,Fm=new lt;Fm.set(-1,0,0,0,1,0,0,0,1);function S1(i,e,t,n,s,r){let a=new Ye(0),l=s===!0?0:1,o,c,h=null,u=0,d=null,f=new WeakMap,m=null;function g(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let _=b.mapping;(_===fs||_===Ls||_===yr||_===Eo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=e.get(b)}return b}function p(S){let b=S.background,_=f.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(S,_));let y=S.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==y){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new od(i)),_.renderTarget=m.fromTexture(b,y,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function x(S){let b=!1,_=g(S);_===null?T(a,l):_&&_.isColor&&(T(_,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,b){let _=g(b);_&&_.isCubeTexture?(c===void 0&&(c=new at(new Fi(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:br(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fm),c.material.toneMapped=vt.getTransfer(_.colorSpace)!==Ut,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new at(new Oi(2,2),new Rn({name:"BackgroundMaterial",uniforms:br(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=vt.getTransfer(_.colorSpace)!==Ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null))}function T(S,b){S.getRGB(th,td(i)),t.buffers.color.setClear(th.r,th.g,th.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),l=b,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,T(a,l)},render:x,addToRenderList:v,dispose:M}}function T1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(L,U,D,N,H){let X=!1,G=u(L,N,D,U);r!==G&&(r=G,c(r.object)),X=f(L,N,D,H),X&&m(L,N,D,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(L,U,D,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function o(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,D,N){let H=N.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let G=L.isInstancedMesh===!0?L.id:0,ne=X[G];ne===void 0&&(ne={},X[G]=ne);let q=ne[D.id];q===void 0&&(q={},ne[D.id]=q);let J=q[H];return J===void 0&&(J=d(o()),q[H]=J),J}function d(L){let U=[],D=[],N=[];for(let H=0;H<t;H++)U[H]=0,D[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,U,D,N){let H=r.attributes,X=U.attributes,G=0,ne=D.getAttributes();for(let q in ne)if(ne[q].location>=0){let de=H[q],me=X[q];if(me===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(me=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(me=L.instanceColor)),de===void 0||de.attribute!==me||me&&de.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function m(L,U,D,N){let H={},X=U.attributes,G=0,ne=D.getAttributes();for(let q in ne)if(ne[q].location>=0){let de=X[q];de===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(de=L.instanceColor));let me={};me.attribute=de,de&&de.data&&(me.data=de.data),H[q]=me,G++}r.attributes=H,r.attributesNum=G,r.index=N}function g(){let L=r.newAttributes;for(let U=0,D=L.length;U<D;U++)L[U]=0}function p(L){x(L,0)}function x(L,U){let D=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;D[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),H[L]!==U&&(i.vertexAttribDivisor(L,U),H[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let D=0,N=U.length;D<N;D++)U[D]!==L[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function T(L,U,D,N,H,X,G){G===!0?i.vertexAttribIPointer(L,U,D,H,X):i.vertexAttribPointer(L,U,D,N,H,X)}function M(L,U,D,N){g();let H=N.attributes,X=D.getAttributes(),G=U.defaultAttributeValues;for(let ne in X){let q=X[ne];if(q.location>=0){let J=H[ne];if(J===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let de=J.normalized,me=J.itemSize,Ge=e.get(J);if(Ge===void 0)continue;let j=Ge.buffer,Se=Ge.type,Fe=Ge.bytesPerElement,Z=Se===i.INT||Se===i.UNSIGNED_INT||J.gpuType===dc;if(J.isInterleavedBufferAttribute){let Y=J.data,Q=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,je=J.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)x(q.location+pe,Y.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pe=0;pe<q.locationSize;pe++)p(q.location+pe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let pe=0;pe<q.locationSize;pe++)T(q.location+pe,me/q.locationSize,Se,de,Q*Fe,(je+me/q.locationSize*pe)*Fe,Z)}else{if(J.isInstancedBufferAttribute){for(let Y=0;Y<q.locationSize;Y++)x(q.location+Y,J.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Y=0;Y<q.locationSize;Y++)p(q.location+Y);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Y=0;Y<q.locationSize;Y++)T(q.location+Y,me/q.locationSize,Se,de,me*Fe,me/q.locationSize*Y*Fe,Z)}}else if(G!==void 0){let de=G[ne];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(q.location,de);break;case 3:i.vertexAttrib3fv(q.location,de);break;case 4:i.vertexAttrib4fv(q.location,de);break;default:i.vertexAttrib1fv(q.location,de)}}}}v()}function S(){I();for(let L in n){let U=n[L];for(let D in U){let N=U[D];for(let H in N){let X=N[H];for(let G in X)h(X[G].object),delete X[G];delete N[H]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let D in U){let N=U[D];for(let H in N){let X=N[H];for(let G in X)h(X[G].object),delete X[G];delete N[H]}}delete n[L.id]}function _(L){for(let U in n){let D=n[U];for(let N in D){let H=D[N];if(H[L.id]===void 0)continue;let X=H[L.id];for(let G in X)h(X[G].object),delete X[G];delete H[L.id]}}}function y(L){for(let U in n){let D=n[U],N=L.isInstancedMesh===!0?L.id:0,H=D[N];if(H!==void 0){for(let X in H){let G=H[X];for(let ne in G)h(G[ne].object),delete G[ne];delete H[X]}delete D[N],Object.keys(D).length===0&&delete n[U]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function w1(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function E1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==In&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){let y=_===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Cn&&_!==pn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:S,samples:b}}function A1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vi,l=new lt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,T=v*4,M=x.clippingState||null;o.value=M,M=h(m,d,T,f);for(let S=0;S!==T;++S)M[S]=t[S];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=o.value,m!==!0||p===null){let x=f+g*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let T=0,M=f;T!==g;++T,M+=4)a.copy(u[T]).applyMatrix4(v,l),a.normal.toArray(p,M),p[M+3]=a.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var xm=256,R1=3,C1=20,Om=256,zm=16,I1=3,P1=new z,L1=new Ye,ya=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=P1}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,m=o.autoClearStencil,g=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null&&(e.background=o.getClearColor(L1));let p=new fa(n,s,h);return p.position.copy(l),p.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=m,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xm,Uo(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Ls?this._setSize(e.image.length===0?xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sh(e,!1,!1),n=Math.log2(e)-R1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=N1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-I1)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Om*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function D1(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Om}u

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
	`)}function N1(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function U1(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C1}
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
	`)}function F1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yr||f===Eo)if(e.has(d)){let m=e.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let g=new zo(m.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",c),l(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===yr||f===Eo,g=f===fs||f===Ls;if(m||g){let p=t.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ya(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||g&&v&&o(v)?(n===null&&(n=new ya(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function l(d,f){return f===yr?d.mapping=fs:f===Eo&&(d.mapping=Ls),d}function o(d){let f=0,m=6;for(let g=0;g<m;g++)d[g]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function O1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function z1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(e.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",l),s[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)e.update(g[p],i.ARRAY_BUFFER)}function u(m){let g=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let v=g!==null?g.count:p.count-1,T=p.count>=65535?ia:na,M=new T(Math.ceil(v/3)*6,1),S=M.array;if(g!==null){let _=g.array;x=g.version;for(let y=0,I=0;y<v;y+=3){let R=_[y+0],L=_[y+1],U=_[y+2];S[I++]=R,S[I++]=L,S[I++]=L,S[I++]=U,S[I++]=U,S[I++]=R}}else{x=p.version;for(let _=0,y=0;_<v;_+=3){let I=_+0,R=_+1,L=_+2;S[y++]=I,S[y++]=R,S[y++]=R,S[y++]=L,S[y++]=L,S[y++]=I}}M.version=x;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function d(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let g=s[m].deref();g!==void 0&&o(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function B1(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let g=0;for(let p=0;p<f;p++)g+=d[p];t.update(g,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function k1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function H1(i,e,t){let n=new WeakMap,s=new Lt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let I=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),g===!0&&(T=3);let M=l.attributes.position.count*T,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*S*4*u),_=new sr(b,M,S,u);_.type=pn,_.needsUpdate=!0;let y=T*4;for(let R=0;R<u;R++){let L=p[R],U=x[R],D=v[R],N=M*S*4*R;for(let H=0;H<L.count;H++){let X=H*y;f===!0&&(s.fromBufferAttribute(L,H),b[N+X+0]=s.x,b[N+X+1]=s.y,b[N+X+2]=s.z,b[N+X+3]=0),m===!0&&(s.fromBufferAttribute(U,H),b[N+X+4]=s.x,b[N+X+5]=s.y,b[N+X+6]=s.z,b[N+X+7]=0),g===!0&&(s.fromBufferAttribute(D,H),b[N+X+8]=s.x,b[N+X+9]=s.y,b[N+X+10]=s.z,b[N+X+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ue(M,S)},n.set(l,d),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let m=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",m),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function G1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var V1={[Pu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Du]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function W1(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Ft;h.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ft([0,2,0,0,2,0],2));let u=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new at(h,u),f=new us(-1,1,1,-1,0,1),m=null,g=null,p=!1,x,v=null,T=[],M=!1,S=performance.now();this.setSize=function(b,_){a.setSize(b,_),l!==null&&l.setSize(b,_),o!==null&&o.setSize(b,_);for(let y=0;y<T.length;y++){let I=T[y];I.setSize&&I.setSize(b,_)}},this.setEffects=function(b){T=b,M=T.length>0&&T[0].isRenderPass===!0;let _=a.width,y=a.height;T.length>0&&l===null&&(l=new cn(_,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),o=new cn(_,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new bi(_,y),r===!0&&(c.format=Hi,c.type=Mr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let L=T[R];L.setSize&&L.setSize(_,y),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===hi&&T.length===0)return!1;if(v=_,_!==null){let y=_.width,I=_.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return M===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,p=!0;let _=performance.now(),y=(_-S)/1e3;S=_;let I=a,R=l;for(let L=0;L<T.length;L++){let U=T[L];U.enabled!==!1&&(U.render(b,R,I,y),U.needsSwap!==!1&&(I=R,R=R===l?o:l))}if(m!==b.outputColorSpace||g!==b.toneMapping){m=b.outputColorSpace,g=b.toneMapping,u.defines={},vt.getTransfer(m)===Ut&&(u.defines.SRGB_TRANSFER="");let L=V1[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bm=new nn,km=new bi(1,1),Hm=new io(1),Gm=new sr,Vm=new Vl,Wm=new no,_m=[],vm=[],ym=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);function ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ah(i,e){let t=vm[e];t===void 0&&(t=new Int32Array(e),vm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function Z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),gn(t,n)}}function $1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Mm.set(n),i.uniformMatrix3fv(this.addr,!1,Mm),gn(t,n)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),gn(t,n)}}function j1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function oh(i){return i.version===0&&(i.compareFunction=Ku,i.needsUpdate=!0),i}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oh(km):r=Bm,t.setTexture2D(e||r,s)}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vm,s)}function ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oh(Hm):r=Wm,t.setTextureCube(e||r,s)}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gm,s)}function hy(i){switch(i){case 5126:return q1;case 35664:return X1;case 35665:return Y1;case 35666:return K1;case 35674:return Z1;case 35675:return $1;case 35676:return J1;case 5124:case 35670:return j1;case 35667:case 35671:return Q1;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,e){i.uniform1fv(this.addr,e)}function dy(i,e){let t=ba(e,this.size,2);i.uniform2fv(this.addr,t)}function fy(i,e){let t=ba(e,this.size,3);i.uniform3fv(this.addr,t)}function py(i,e){let t=ba(e,this.size,4);i.uniform4fv(this.addr,t)}function my(i,e){let t=ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gy(i,e){let t=ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xy(i,e){let t=ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _y(i,e){i.uniform1iv(this.addr,e)}function vy(i,e){i.uniform2iv(this.addr,e)}function yy(i,e){i.uniform3iv(this.addr,e)}function My(i,e){i.uniform4iv(this.addr,e)}function by(i,e){i.uniform1uiv(this.addr,e)}function Sy(i,e){i.uniform2uiv(this.addr,e)}function Ty(i,e){i.uniform3uiv(this.addr,e)}function wy(i,e){i.uniform4uiv(this.addr,e)}function Ey(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oh(km):a=Bm;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Ay(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vm,r[a])}function Ry(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oh(Hm):a=Wm;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Cy(i,e,t){let n=this.cache,s=e.length,r=ah(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gm,r[a])}function Iy(i){switch(i){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return vy;case 35668:case 35672:return yy;case 35669:case 35673:return My;case 5125:return by;case 36294:return Sy;case 36295:return Ty;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}var ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hy(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iy(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function Sm(i,e){i.seq.push(e),i.map[e.id]=e}function Py(i,e,t){let n=i.name,s=n.length;for(rd.lastIndex=0;;){let r=rd.exec(n),a=rd.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Sm(t,c===void 0?new ld(l,i,e):new cd(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new hd(l),Sm(t,u)),t=u}}}var va=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Py(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ly=37297,Dy=0;function Ny(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var wm=new lt;function Uy(i){vt._getMatrix(wm,vt.workingColorSpace,i);let e=`mat3( ${wm.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Em(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ny(i.getShaderSource(e),l)}else return r}function Fy(i,e){let t=Uy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Oy={[Pu]:"Linear",[Lu]:"Reinhard",[Du]:"Cineon",[Nu]:"ACESFilmic",[Fu]:"AgX",[Ou]:"Neutral",[Uu]:"Custom"};function zy(i,e){let t=Oy[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nh=new z;function By(){vt.getLuminanceCoefficients(nh);let i=nh.x.toFixed(4),e=nh.y.toFixed(4),t=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Hy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Oo(i){return i!==""}function Am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(i){return i.replace(Vy,Wy)}function Wy(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(i){return i.replace(qy,Xy)}function Xy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Yy={[xr]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Ky(i){return Yy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[Ls]:"ENVMAP_MODE_REFRACTION"};function $y(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[Gp]:"ENVMAP_BLENDING_MIX",[Vp]:"ENVMAP_BLENDING_ADD"};function jy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[i.combine]||"ENVMAP_BLENDING_NONE"}function Qy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Ky(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$y(t),u=jy(t),d=ky(t),f=Hy(r),m=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),p.length>0&&(p+=`
`)):(g=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),p=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?xt.tonemapping_pars_fragment:"",t.toneMapping!==hi?zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Fy("linearToOutputTexel",t.outputColorSpace),By(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=ud(a),a=Am(a,t),a=Rm(a,t),l=ud(l),l=Am(l,t),l=Rm(l,t),a=Cm(a),l=Cm(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+g+a,T=x+p+l,M=Tm(s,s.VERTEX_SHADER,v),S=Tm(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(S)||"",N=L.trim(),H=U.trim(),X=D.trim(),G=!0,ne=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let q=Em(s,M,"vertex"),J=Em(s,S,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+q+`
`+J)}else N!==""?Xe("WebGLProgram: Program Info Log:",N):(H===""||X==="")&&(ne=!1);ne&&(R.diagnostics={runnable:G,programLog:N,vertexShader:{log:H,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(M),s.deleteShader(S),_=new va(s,m),y=Gy(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Ly)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var eM=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fd(e),t.set(e,n)),n}},fd=class{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}};function tM(i){return i===Ds||i===Lo||i===Do}function nM(i,e,t,n,s,r){let a=new $a,l=new dd,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return o.add(_),_===0?"uv":`uv${_}`}function m(_,y,I,R,L,U){let D=R.fog,N=L.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||H,X),ne=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=J!==void 0?J.length:0,me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Ge,j,Se,Fe;if(ne){let Ie=Vi[ne];Ge=Ie.vertexShader,j=Ie.fragmentShader}else{Ge=_.vertexShader,j=_.fragmentShader;let Ie=l.getVertexShaderStage(_),gt=l.getFragmentShaderStage(_);l.update(_,Ie,gt),Se=Ie.id,Fe=gt.id}let Z=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Q=L.isInstancedMesh===!0,je=L.isBatchedMesh===!0,pe=!!_.map,Re=!!_.matcap,Qe=!!G,re=Qe&&G.isPMREMTexture===!0,_e=!!_.aoMap,fe=!!_.lightMap,Ue=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,it=!!_.displacementMap,He=!!_.emissiveMap,Mt=!!_.metalnessMap,Tt=!!_.roughnessMap,Dt=_.anisotropy>0,k=_.clearcoat>0,an=_.diffuseRoughness>0,bt=_.dispersion>0,kt=_.retroreflectivity>0,ye=_.iridescence>0,jt=_.sheen>0,et=_.transmission>0,ot=Dt&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,w=k&&!!_.clearcoatNormalMap,V=k&&!!_.clearcoatRoughnessMap,le=an&&!!_.diffuseRoughnessMap,se=ye&&!!_.iridescenceMap,Me=ye&&!!_.iridescenceThicknessMap,Te=jt&&!!_.sheenColorMap,te=jt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,be=!!_.specularColorMap,ze=!!_.specularIntensityMap,O=et&&!!_.transmissionMap,ee=et&&!!_.thicknessMap,ce=!!_.gradientMap,ge=!!_.alphaMap,Ae=_.alphaTest>0,Ce=!!_.alphaHash,st=!!_.extensions,he=hi;_.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(he=i.toneMapping);let mt=re?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,qe={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:j,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:je,batchingColor:je&&L._colorsTexture!==null,instancing:Q,instancingColor:Q&&L.instanceColor!==null,instancingMorph:Q&&L.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:Re,envMap:Qe,envMapMode:Qe&&G.mapping,envMapPMREM:re,envMapMaxLod:re?mt.length-1:null,envMapSize:re?mt[0].width:null,aoMap:_e,lightMap:fe,bumpMap:Ue,normalMap:ve,displacementMap:it,emissiveMap:He,normalMapObjectSpace:ve&&_.normalMapType===Zp,normalMapTangentSpace:ve&&_.normalMapType===jc,packedNormalMap:ve&&_.normalMapType===jc&&tM(_.normalMap.format),metalnessMap:Mt,roughnessMap:Tt,anisotropy:Dt,anisotropyMap:ot,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:an,diffuseRoughnessMap:le,dispersion:bt,retroreflection:kt,iridescence:ye,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:jt,sheenColorMap:Te,sheenRoughnessMap:te,specularMap:ie,specularColorMap:be,specularIntensityMap:ze,transmission:et,transmissionMap:O,thicknessMap:ee,gradientMap:ce,opaque:_.transparent===!1&&_.blending===ma&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Ce,combine:_.combine,mapUv:pe&&f(_.map.channel),aoMapUv:_e&&f(_.aoMap.channel),lightMapUv:fe&&f(_.lightMap.channel),bumpMapUv:Ue&&f(_.bumpMap.channel),normalMapUv:ve&&f(_.normalMap.channel),displacementMapUv:it&&f(_.displacementMap.channel),emissiveMapUv:He&&f(_.emissiveMap.channel),metalnessMapUv:Mt&&f(_.metalnessMap.channel),roughnessMapUv:Tt&&f(_.roughnessMap.channel),anisotropyMapUv:ot&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:be&&f(_.specularColorMap.channel),specularIntensityMapUv:ze&&f(_.specularIntensityMap.channel),transmissionMapUv:O&&f(_.transmissionMap.channel),thicknessMapUv:ee&&f(_.thicknessMap.channel),alphaMapUv:ge&&f(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ve||Dt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(pe||ge),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Ut,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=o.has(1),qe.vertexUv2s=o.has(2),qe.vertexUv3s=o.has(3),o.clear(),qe}function g(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)y.push(I),y.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(y,_),x(y,_)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function x(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let y=d[_.type],I;if(y){let R=Vi[y];I=um.clone(R.uniforms)}else I=_.uniforms;return I}function T(_,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new Qy(i,y,_,s),c.push(I),h.set(y,I)),I}function M(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){l.remove(_)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function iM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,m,g,p,x){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:p,group:x},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=g,v.renderOrder=d.renderOrder,v.z=p,v.group=x),e++,v}function o(d,f,m,g,p,x,v){v.reversedDepth===!0&&(p=-p);let T=l(d,f,m,g,p,x);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(d,f,m,g,p,x){let v=l(d,f,m,g,p,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||sM),n.length>1&&n.sort(f||Pm),s.length>1&&s.sort(f||Pm)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function rM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Lm,i.set(n,[a])):s>=r.length?(a=new Lm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function aM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ye};break;case"SpotLight":t={position:new z,direction:new z,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function oM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lM=0;function cM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hM(i){let e=new aM,t=oM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ze,a=new Ze;function l(c){let h=0,u=0,d=0,f=0,m=0,g=0,p=0,x=0,v=0,T=0,M=0,S=0,b=0,_=0,y=0,I=0;c.sort(cM);for(let L=0,U=c.length;L<U;L++){let D=c[L],N=D.color,H=D.intensity,X=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ds?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=N.r*H,u+=N.g*H,d+=N.b*H;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=G;let de=q.getViewportCount();for(let me=0;me<de;me++)n.sunShadowMatrix[g+me]=q.getMatrix(me),n.sunShadowCascade[g+me]=q._cascadeData[me];g+=de,m++}n.sun[f]=ne,f++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=D.shadow.matrix,S++}n.directional[p]=ne,p++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(N).multiplyScalar(H),ne.distance=X,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,n.spot[v]=ne;let q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=q.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=G,_++}v++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(N).multiplyScalar(H),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),n.rectArea[T]=ne,T++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let q=D.shadow,J=t.get(D);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[x]=J,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=D.shadow.matrix,b++}n.point[x]=ne,x++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(H),ne.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=ne,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==T||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=x,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=p,R.pointLength=x,R.spotLength=v,R.rectAreaLength=T,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=y,n.version=lM++)}function o(c,h){let u=0,d=0,f=0,m=0,g=0,p=0,x=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),d++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),m++}else if(M.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(x),p++}}}return{setup:l,setupView:o,state:n}}function Dm(i){let e=new hM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function uM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Dm(i),e.set(s,[l])):r>=a.length?(l=new Dm(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,pM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],mM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Nm=new Ze,Fo=new z,ad=new z;function gM(i,e,t){let n=new As,s=new ue,r=new ue,a=new Lt,l=new dr,o=new Ql,c={},h=t.maxTextureSize,u={[ki]:yn,[yn]:ki,[fn]:fn},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:dM,fragmentShader:fM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new at(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let x=this.type;this.render=function(b,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===wp&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(_r),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=x!==this.type;D&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=b.length;N<H;N++){let X=b[N],G=X.shadow;if(G===void 0){Xe("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ne=G.getFrameExtents();s.multiply(ne),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,G.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===pa){if(X.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new cn(s.x,s.y,{format:Ds,type:Mn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new bi(s.x,s.y,pn),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Di,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt}else X.isPointLight?(G.map=new zo(s.x),G.map.depthTexture=new io(s.x,ii)):(G.map=new cn(s.x,s.y),G.map.depthTexture=new bi(s.x,s.y,ii)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Di,this.type===xr?(G.map.depthTexture.compareFunction=q?Yu:Xu,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,y);let de=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let me=0;me<J;me++){let Ge=G.getCamera(me);if(X.isPointLight){let j=G.camera,Se=G.matrix,Fe=X.distance||j.far;Fe!==j.far&&(j.far=Fe,j.updateProjectionMatrix()),Fo.setFromMatrixPosition(X.matrixWorld),j.position.copy(Fo),ad.copy(j.position),ad.add(pM[me]),j.up.copy(mM[me]),j.lookAt(ad),j.updateMatrixWorld(),Se.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Nm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Nm,j.coordinateSystem,j.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,me),i.clear();else{me===0&&(i.setRenderTarget(G.map),i.clear());let j=G.getViewport(me);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=G.getFrustum(me),M(_,y,Ge,X,de,this.type)}G.isPointLightShadow!==!0&&this.type===pa&&v(G,y),G.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,L)};function v(b,_){let y=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(s.x,s.y,{format:Ds,type:Mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,y,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,y,f,g,null)}function T(b,_,y,I){let R=null,L=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=y.isPointLight===!0?o:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=R.uuid,D=_.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let H=N[D];H===void 0&&(H=R.clone(),N[D]=H,_.addEventListener("dispose",S)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,I===pa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=y}return R}function M(b,_,y,I,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===pa)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let N=e.update(b),H=b.material;if(Array.isArray(H)){let X=N.groups;for(let G=0,ne=X.length;G<ne;G++){let q=X[G],J=H[q.materialIndex];if(J&&J.visible){let de=T(b,J,I,L);b.onBeforeShadow(i,b,_,y,N,de,q),i.renderBufferDirect(y,null,N,de,b,q),b.onAfterShadow(i,b,_,y,N,de,q)}}}else if(H.visible){let X=T(b,H,I,L);b.onBeforeShadow(i,b,_,y,N,X,null),i.renderBufferDirect(y,null,N,X,b,null),b.onAfterShadow(i,b,_,y,N,X,null)}}let D=b.children;for(let N=0,H=D.length;N<H;N++)M(D[N],_,y,I,R,L)}function S(b){b.target.removeEventListener("dispose",S);for(let y in c){let I=c[y],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function xM(i,e){function t(){let O=!1,ee=new Lt,ce=null,ge=new Lt(0,0,0,0);return{setMask:function(Ae){ce!==Ae&&!O&&(i.colorMask(Ae,Ae,Ae,Ae),ce=Ae)},setLocked:function(Ae){O=Ae},setClear:function(Ae,Ce,st,he,mt){mt===!0&&(Ae*=he,Ce*=he,st*=he),ee.set(Ae,Ce,st,he),ge.equals(ee)===!1&&(i.clearColor(Ae,Ce,st,he),ge.copy(ee))},reset:function(){O=!1,ce=null,ge.set(-1,0,0,0)}}}function n(){let O=!1,ee=!1,ce=null,ge=null,Ae=null;return{setReversed:function(Ce){if(ee!==Ce){let st=e.get("EXT_clip_control");Ce?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),ee=Ce;let he=Ae;Ae=null,this.setClear(he)}},getReversed:function(){return ee},setTest:function(Ce){Ce?Y(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Ce){ce!==Ce&&!O&&(i.depthMask(Ce),ce=Ce)},setFunc:function(Ce){if(ee&&(Ce=rm[Ce]),ge!==Ce){switch(Ce){case Nl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ce}},setLocked:function(Ce){O=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,ee&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){O=!1,ce=null,ge=null,Ae=null,ee=!1}}}function s(){let O=!1,ee=null,ce=null,ge=null,Ae=null,Ce=null,st=null,he=null,mt=null;return{setTest:function(qe){O||(qe?Y(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!O&&(i.stencilMask(qe),ee=qe)},setFunc:function(qe,Ie,gt){(ce!==qe||ge!==Ie||Ae!==gt)&&(i.stencilFunc(qe,Ie,gt),ce=qe,ge=Ie,Ae=gt)},setOp:function(qe,Ie,gt){(Ce!==qe||st!==Ie||he!==gt)&&(i.stencilOp(qe,Ie,gt),Ce=qe,st=Ie,he=gt)},setLocked:function(qe){O=qe},setClear:function(qe){mt!==qe&&(i.clearStencil(qe),mt=qe)},reset:function(){O=!1,ee=null,ce=null,ge=null,Ae=null,Ce=null,st=null,he=null,mt=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],g=null,p=!1,x=null,v=null,T=null,M=null,S=null,b=null,_=null,y=new Ye(0,0,0),I=0,R=!1,L=null,U=null,D=null,N=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ne=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=ne>=2);let J=null,de={},me=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),j=new Lt().fromArray(me),Se=new Lt().fromArray(Ge);function Fe(O,ee,ce,ge){let Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(O,Ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let st=0;st<ce;st++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(ee+st,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}let Z={};Z[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Zr),ve(!1),it(wu),Y(i.CULL_FACE),fe(_r);function Y(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Q(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function je(O,ee){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ee&&d[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),d[i.DRAW_FRAMEBUFFER]=ee,d[i.READ_FRAMEBUFFER]=ee,!0):d[O]===ee?!1:(i.bindFramebuffer(O,ee),d[O]=ee,!0)}function pe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function Re(O,ee){let ce=m,ge=!1;if(O){ce=f.get(ee),ce===void 0&&(ce=[],f.set(ee,ce));let Ae=O.textures;if(ce.length!==Ae.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,st=Ae.length;Ce<st;Ce++)ce[Ce]=i.COLOR_ATTACHMENT0+Ce;ce.length=Ae.length,ge=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ce)}function Qe(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let re={[vr]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Ap]:i.FUNC_REVERSE_SUBTRACT};re[Rp]=i.MIN,re[Cp]=i.MAX;let _e={[Ip]:i.ZERO,[hc]:i.ONE,[Pp]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Up]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[wo]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Np]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Hp]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,ee,ce,ge,Ae,Ce,st,he,mt,qe){if(O===_r){p===!0&&(Q(i.BLEND),p=!1);return}if(p===!1&&(Y(i.BLEND),p=!0),O!==cc){if(O!==x||qe!==R){if((v!==vr||S!==vr)&&(i.blendEquation(i.FUNC_ADD),v=vr,S=vr),qe)switch(O){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",O);break}else switch(O){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",O);break}T=null,M=null,b=null,_=null,y.set(0,0,0),I=0,x=O,R=qe}return}Ae=Ae||ee,Ce=Ce||ce,st=st||ge,(ee!==v||Ae!==S)&&(i.blendEquationSeparate(re[ee],re[Ae]),v=ee,S=Ae),(ce!==T||ge!==M||Ce!==b||st!==_)&&(i.blendFuncSeparate(_e[ce],_e[ge],_e[Ce],_e[st]),T=ce,M=ge,b=Ce,_=st),(he.equals(y)===!1||mt!==I)&&(i.blendColor(he.r,he.g,he.b,mt),y.copy(he),I=mt),x=O,R=!1}function Ue(O,ee){O.side===fn?Q(i.CULL_FACE):Y(i.CULL_FACE);let ce=O.side===yn;ee&&(ce=!ce),ve(ce),O.blending===ma&&O.transparent===!1?fe(_r):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ge=O.stencilWrite;l.setTest(ge),ge&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Mt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function it(O){O!==Sp?(Y(i.CULL_FACE),O!==U&&(O===wu?i.cullFace(i.BACK):O===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),U=O}function He(O){O!==D&&(G&&i.lineWidth(O),D=O)}function Mt(O,ee,ce){O?(Y(i.POLYGON_OFFSET_FILL),(N!==ee||H!==ce)&&(N=ee,H=ce,a.getReversed()&&(ee=-ee,ce=-ce),i.polygonOffset(ee,ce))):Q(i.POLYGON_OFFSET_FILL)}function Tt(O){O?Y(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function Dt(O){O===void 0&&(O=i.TEXTURE0+X-1),J!==O&&(i.activeTexture(O),J=O)}function k(O,ee,ce){ce===void 0&&(J===null?ce=i.TEXTURE0+X-1:ce=J);let ge=de[ce];ge===void 0&&(ge={type:void 0,texture:void 0},de[ce]=ge),(ge.type!==O||ge.texture!==ee)&&(J!==ce&&(i.activeTexture(ce),J=ce),i.bindTexture(O,ee||Z[O]),ge.type=O,ge.texture=ee)}function an(){let O=de[J];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ye(){try{i.texSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function jt(){try{i.texSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function P(){try{i.texStorage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function V(){try{i.texImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function le(){try{i.texImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function se(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function Me(O,ee){u[O]!==ee&&(i.pixelStorei(O,ee),u[O]=ee)}function Te(O){j.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function te(O){Se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Se.copy(O))}function ie(O,ee){let ce=c.get(ee);ce===void 0&&(ce=new WeakMap,c.set(ee,ce));let ge=ce.get(O);ge===void 0&&(ge=i.getUniformBlockIndex(ee,O.name),i.uniformBlockBinding(ee,ge,ge),ce.set(O,ge))}function be(O,ee,ce){let Ae=c.get(ee).get(O);o[Ae]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ce),o[Ae]=ce)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,de={},d={},o={},f=new WeakMap,m=[],g=null,p=!1,x=null,v=null,T=null,M=null,S=null,b=null,_=null,y=new Ye(0,0,0),I=0,R=!1,L=null,U=null,D=null,N=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Y,disable:Q,bindFramebuffer:je,getBoundFramebuffer:pe,drawBuffers:Re,useProgram:Qe,setBlending:fe,setMaterial:Ue,setFlipSided:ve,setCullFace:it,setLineWidth:He,setPolygonOffset:Mt,setScissorTest:Tt,activeTexture:Dt,bindTexture:k,unbindTexture:an,compressedTexImage2D:bt,compressedTexImage3D:kt,texImage2D:V,texImage3D:le,pixelStorei:Me,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:be,texStorage2D:P,texStorage3D:w,texSubImage2D:ye,texSubImage3D:jt,compressedTexSubImage2D:et,compressedTexSubImage3D:ot,scissor:Te,viewport:te,reset:ze}}function _M(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,g=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return p?new OffscreenCanvas(P,w):jr("canvas")}function v(P,w,V){let le=1,se=ot(P);if((se.width>V||se.height>V)&&(le=V/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(le*se.width),Te=Math.floor(le*se.height);d===void 0&&(d=x(Me,Te));let te=w?x(Me,Te):d;return te.width=Me,te.height=Te,te.getContext("2d").drawImage(P,0,0,Me,Te),Xe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Me+"x"+Te+")."),te}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function T(P){return P.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,w,V,le,se,Me=!1){if(P!==null){if(i[P]!==void 0)return i[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Te;le&&(Te=e.get("EXT_texture_norm16"),Te||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8),V===i.UNSIGNED_SHORT&&Te&&(te=Te.R16_EXT),V===i.SHORT&&Te&&(te=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),w===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8),V===i.UNSIGNED_SHORT&&Te&&(te=Te.RG16_EXT),V===i.SHORT&&Te&&(te=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&Te&&(te=Te.RGB16_EXT),V===i.SHORT&&Te&&(te=Te.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),w===i.RGBA){let ie=Me?Ka:vt.getTransfer(se);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=ie===Ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Te&&(te=Te.RGBA16_EXT),V===i.SHORT&&Te&&(te=Te.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(P,w){let V;return P?w===null||w===ii||w===Mr?V=i.DEPTH24_STENCIL8:w===pn?V=i.DEPTH32F_STENCIL8:w===xa&&(V=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ii||w===Mr?V=i.DEPTH_COMPONENT24:w===pn?V=i.DEPTH_COMPONENT32F:w===xa&&(V=i.DEPTH_COMPONENT16),V}function y(P,w){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==qt&&P.minFilter!==Rt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);n.get(P).__ref=w,m.add(w),g.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function L(P){D(P.target)}function U(P){N(P.target)}function D(P){P.removeEventListener("dispose",L),R(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",U),R(P),ne(P)}function H(){for(let P of m){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):D(w))}m.clear(),u.clear()}function X(P){let w=n.get(P);if(w.__webglInit===void 0)return;let V=P.source,le=f.get(V);if(le){let se=le[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&G(P),Object.keys(le).length===0&&f.delete(V)}n.remove(P)}function G(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let V=P.source,le=f.get(V);delete le[w.__cacheKey],a.memory.textures--}function ne(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&D(V),P.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let Me=0;Me<w.__webglFramebuffer[se].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[se][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)i.deleteFramebuffer(w.__webglFramebuffer[se]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let le=P.textures;for(let se=0,Me=le.length;se<Me;se++){let Te=n.get(le[se]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(le[se])}n.remove(P)}let q=0;function J(){q=0}function de(){return q}function me(P){q=P}function Ge(){let P=q;return P>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,P}function j(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Se(P,w){let V=n.get(P);if(P.isVideoTexture&&jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let le=P.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(V,P,w);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function Fe(P,w){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){fe(V,P,w);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Z(P,w){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){fe(V,P,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function Y(P,w){let V=n.get(P);if(P.version>0&&V.__version!==P.version){Ue(V,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Q={[Qn]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},je={[qt]:i.NEAREST,[ga]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},pe={[Jp]:i.NEVER,[Ku]:i.ALWAYS,[jp]:i.LESS,[Xu]:i.LEQUAL,[Qp]:i.EQUAL,[Yu]:i.GEQUAL,[em]:i.GREATER,[tm]:i.NOTEQUAL};function Re(P,w){let V=w.magFilter,le=w.minFilter;if(w.type===pn&&w.format!==Di&&w.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((V!==qt||le!==qt&&le!==ga)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=qt,le=le!==qt&&le!==Rt&&w.mipmaps.length>0?ga:qt),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,je[V]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,je[le]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qt||w.minFilter!==Ao&&w.minFilter!==zn||w.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L),I(w));let le=w.source,se=f.get(le);se===void 0&&(se={},f.set(le,se));let Me=j(w);if(Me!==P.__cacheKey){se[Me]===void 0&&(se[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),se[Me].usedTimes++;let Te=se[P.__cacheKey];Te!==void 0&&(se[P.__cacheKey].usedTimes--,Te.usedTimes===0&&G(w)),P.__cacheKey=Me,P.__webglTexture=se[Me].texture}return V}function re(P,w,V){return Math.floor(Math.floor(P/V)/w)}function _e(P,w,V,le){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,le,w.data);else{Me.sort((ze,O)=>ze.start-O.start);let Te=0;for(let ze=1;ze<Me.length;ze++){let O=Me[Te],ee=Me[ze],ce=O.start+O.count,ge=re(ee.start,w.width,4),Ae=re(O.start,w.width,4);ee.start<=ce+1&&ge===Ae&&re(ee.start+ee.count-1,w.width,4)===ge?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++Te,Me[Te]=ee)}Me.length=Te+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ze=0,O=Me.length;ze<O;ze++){let ee=Me[ze],ce=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),Ae=ce%w.width,Ce=Math.floor(ce/w.width),st=ge,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ce,st,he,V,le,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function fe(P,w,V){let le=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=i.TEXTURE_3D);let se=Qe(P,w),Me=w.source;t.bindTexture(le,P.__webglTexture,i.TEXTURE0+V);let Te=n.get(Me);if(Me.version!==Te.__version||se===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=vt.getPrimaries(vt.workingColorSpace),mt=w.colorSpace===ps?null:vt.getPrimaries(w.colorSpace),qe=w.colorSpace===ps||he===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,s.maxTextureSize);ie=et(w,ie);let be=r.convert(w.format,w.colorSpace),ze=r.convert(w.type),O=b(w.internalFormat,be,ze,w.normalized,w.colorSpace,w.isVideoTexture);Re(le,w);let ee,ce=w.mipmaps,ge=w.isVideoTexture!==!0,Ae=Te.__version===void 0||se===!0,Ce=Me.dataReady,st=y(w,ie);if(w.isDepthTexture)O=_(w.format===Hi,w.type),Ae&&(ge?t.texStorage2D(i.TEXTURE_2D,1,O,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,O,ie.width,ie.height,0,be,ze,null));else if(w.isDataTexture)if(ce.length>0){ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,st,O,ce[0].width,ce[0].height);for(let he=0,mt=ce.length;he<mt;he++)ee=ce[he],ge?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,be,ze,ee.data):t.texImage2D(i.TEXTURE_2D,he,O,ee.width,ee.height,0,be,ze,ee.data);w.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(i.TEXTURE_2D,st,O,ie.width,ie.height),Ce&&_e(w,ie,be,ze)):t.texImage2D(i.TEXTURE_2D,0,O,ie.width,ie.height,0,be,ze,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,O,ce[0].width,ce[0].height,ie.depth);for(let he=0,mt=ce.length;he<mt;he++)if(ee=ce[he],w.format!==In)if(be!==null)if(ge){if(Ce)if(w.layerUpdates.size>0){let qe=sd(ee.width,ee.height,w.format,w.type);for(let Ie of w.layerUpdates){let gt=ee.data.subarray(Ie*qe/ee.data.BYTES_PER_ELEMENT,(Ie+1)*qe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ie,ee.width,ee.height,1,be,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,ie.depth,be,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,O,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,ie.depth,be,ze,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,O,ee.width,ee.height,ie.depth,0,be,ze,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(i.TEXTURE_2D,st,O,ce[0].width,ce[0].height);for(let he=0,mt=ce.length;he<mt;he++)ee=ce[he],w.format!==In?be!==null?ge?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,be,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,he,O,ee.width,ee.height,0,ee.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,be,ze,ee.data):t.texImage2D(i.TEXTURE_2D,he,O,ee.width,ee.height,0,be,ze,ee.data)}else if(w.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,O,ie.width,ie.height,ie.depth),Ce)if(w.layerUpdates.size>0){let he=sd(ie.width,ie.height,w.format,w.type);for(let mt of w.layerUpdates){let qe=ie.data.subarray(mt*he/ie.data.BYTES_PER_ELEMENT,(mt+1)*he/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,ie.width,ie.height,1,be,ze,qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,ze,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ie.width,ie.height,ie.depth,0,be,ze,ie.data);else if(w.isData3DTexture)ge?(Ae&&t.texStorage3D(i.TEXTURE_3D,st,O,ie.width,ie.height,ie.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,ze,ie.data)):t.texImage3D(i.TEXTURE_3D,0,O,ie.width,ie.height,ie.depth,0,be,ze,ie.data);else if(w.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(i.TEXTURE_2D,st,O,ie.width,ie.height);else{let he=ie.width,mt=ie.height;for(let qe=0;qe<st;qe++)t.texImage2D(i.TEXTURE_2D,qe,O,he,mt,0,be,ze,null),he>>=1,mt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==he){he.appendChild(ie),u.add(w),he.onpaint=gt=>{let on=gt.changedElements;for(let fi of u)on.includes(fi.image)&&(fi.needsUpdate=!0)},he.requestPaint();return}let mt;try{mt=he.getElementImageDefaultSize(ie)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;he.requestPaint();return}let qe=Math.ceil(mt.width),Ie=Math.ceil(mt.height);if(qe===0||Ie===0)return;(Ae||P.__width!==qe||P.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=qe,P.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:qe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ge&&Ae){let he=ot(ce[0]);t.texStorage2D(i.TEXTURE_2D,st,O,he.width,he.height)}for(let he=0,mt=ce.length;he<mt;he++)ee=ce[he],ge?Ce&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,be,ze,ee):t.texImage2D(i.TEXTURE_2D,he,O,be,ze,ee);w.generateMipmaps=!1}else if(ge){if(Ae){let he=ot(ie);t.texStorage2D(i.TEXTURE_2D,st,O,he.width,he.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,ze,ie)}else t.texImage2D(i.TEXTURE_2D,0,O,be,ze,ie);T(w)&&w.mipmapsAutoUpdate===!0&&M(le),Te.__version=Me.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ue(P,w,V){if(w.image.length!==6)return;let le=Qe(P,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let Me=n.get(se);if(se.version!==Me.__version||le===!0){t.activeTexture(i.TEXTURE0+V);let Te=vt.getPrimaries(vt.workingColorSpace),te=w.colorSpace===ps?null:vt.getPrimaries(w.colorSpace),ie=w.colorSpace===ps||Te===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let be=w.isCompressedTexture||w.image[0].isCompressedTexture,ze=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Ie=0;Ie<6;Ie++)!be&&!ze?O[Ie]=v(w.image[Ie],!0,s.maxCubemapSize):O[Ie]=ze?w.image[Ie].image:w.image[Ie],O[Ie]=et(w,O[Ie]);let ee=O[0],ce=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),Ae=b(w.internalFormat,ce,ge,w.normalized,w.colorSpace),Ce=w.isVideoTexture!==!0,st=Me.__version===void 0||le===!0,he=se.dataReady,mt=y(w,ee);Re(i.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(Ae=_(w.format===Hi,w.type),st)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,ee.width,ee.height,0,ce,ge,null)}else if(be){Ce&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ae,ee.width,ee.height);for(let Ie=0;Ie<6;Ie++){qe=O[Ie].mipmaps;for(let gt=0;gt<qe.length;gt++){let on=qe[gt];w.format!==In?ce!==null?Ce?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt,0,0,on.width,on.height,ce,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt,Ae,on.width,on.height,0,on.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt,0,0,on.width,on.height,ce,ge,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt,Ae,on.width,on.height,0,ce,ge,on.data)}}}else{if(qe=w.mipmaps,Ce&&st){qe.length>0&&mt++;let Ie=ot(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ae,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(ze){Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,O[Ie].width,O[Ie].height,ce,ge,O[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,O[Ie].width,O[Ie].height,0,ce,ge,O[Ie].data);for(let gt=0;gt<qe.length;gt++){let fi=qe[gt].image[Ie].image;Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt+1,0,0,fi.width,fi.height,ce,ge,fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt+1,Ae,fi.width,fi.height,0,ce,ge,fi.data)}}else{Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ce,ge,O[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ae,ce,ge,O[Ie]);for(let gt=0;gt<qe.length;gt++){let on=qe[gt];Ce?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt+1,0,0,ce,ge,on.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,gt+1,Ae,ce,ge,on.image[Ie])}}}T(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Me.__version=se.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ve(P,w,V,le,se,Me){let Te=r.convert(V.format,V.colorSpace),te=r.convert(V.type),ie=b(V.internalFormat,Te,te,V.normalized,V.colorSpace),be=n.get(w),ze=n.get(V);if(ze.__renderTarget=w,!be.__hasExternalTextures){let O=Math.max(1,w.width>>Me),ee=Math.max(1,w.height>>Me);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Me,ie,O,ee,w.depth,0,Te,te,null):t.texImage2D(se,Me,ie,O,ee,0,Te,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ye(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,se,ze.__webglTexture,0,kt(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,se,ze.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let le=w.depthTexture,se=le&&le.isDepthTexture?le.type:null,Me=_(w.stencilBuffer,se),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(w),Me,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(w),Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,P)}else{let le=w.textures;for(let se=0;se<le.length;se++){let Me=le[se],Te=r.convert(Me.format,Me.colorSpace),te=r.convert(Me.type),ie=b(Me.internalFormat,Te,te,Me.normalized,Me.colorSpace);ye(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(w),ie,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(P,w,V){let le=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(w.depthTexture);se.__renderTarget=w;let Me=le?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),le?Y(w.depthTexture,0):Se(w.depthTexture,0);let Te=se.__webglTexture,te=kt(w),ie=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,be=w.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Di)ye(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Te,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Te,0);else if(w.depthTexture.format===Hi)ye(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ie,Te,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,be,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(P){let w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=le}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)He(w.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?He(w.__webglFramebuffer[0],P,0):He(w.__webglFramebuffer,P,0);else if(V){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=i.createRenderbuffer(),it(w.__webglDepthbuffer[le],P,!1);else{let se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,P,!1);else{let se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(P,w,V){let le=n.get(P);w!==void 0&&ve(le.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Mt(P)}function Dt(P){let w=P.texture,V=n.get(P),le=n.get(w);P.addEventListener("dispose",U),I(P);let se=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Te=se.length>1;if(Te||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=w.version,a.memory.textures++),Me){V.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){V.__webglFramebuffer[te]=[];for(let ie=0;ie<w.mipmaps.length;ie++)V.__webglFramebuffer[te][ie]=i.createFramebuffer()}else V.__webglFramebuffer[te]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)V.__webglFramebuffer[te]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Te)for(let te=0,ie=se.length;te<ie;te++){let be=n.get(se[te]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ye(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ie=se[te];V.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[te]);let be=r.convert(ie.format,ie.colorSpace),ze=r.convert(ie.type),O=b(ie.internalFormat,be,ze,ie.normalized,ie.colorSpace,P.isXRRenderTarget===!0),ee=kt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,O,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,V.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),it(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Re(i.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)ve(V.__webglFramebuffer[te][ie],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else ve(V.__webglFramebuffer[te],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let te=0,ie=se.length;te<ie;te++){let be=se[te],ze=n.get(be),O=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,ze.__webglTexture),Re(O,be),ve(V.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+te,O,0),T(be)&&M(O)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,le.__webglTexture),Re(te,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)ve(V.__webglFramebuffer[ie],P,w,i.COLOR_ATTACHMENT0,te,ie);else ve(V.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,te,0);T(w)?M(te):w.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Mt(P)}function k(P){let w=P.textures;for(let V=0,le=w.length;V<le;V++){let se=w[V];if(T(se)&&se.mipmapsAutoUpdate===!0){let Me=S(P),Te=n.get(se).__webglTexture;t.bindTexture(Me,Te),M(Me),t.unbindTexture()}}}let an=[];function bt(P){if(P.samples>0){if(ye(P)===!1){let w=P.textures,V=P.width,le=P.height,se=i.COLOR_BUFFER_BIT,Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(P),te=w.length>1;if(te)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let be=0;be<w.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ze=n.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,V,le,0,0,V,le,se,i.NEAREST),o===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&an.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Te.__webglColorRenderbuffer[be]);let ze=n.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function kt(P){return Math.min(s.maxSamples,P.samples)}function ye(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function jt(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function et(P,w){let V=P.colorSpace,le=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==dn&&V!==ps&&(vt.getTransfer(V)===Ut?(le!==In||se!==Cn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",V)),w}function ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=J,this.getTextureUnits=de,this.setTextureUnits=me,this.setTexture2D=Se,this.setTexture2DArray=Fe,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=Tt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ye,this.dispose=H}function vM(i,e){function t(n,s=ps){let r,a=vt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===ku)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===In)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===Io||n===Po)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===yc||n===Mc||n===bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Tc||n===wc||n===Ec||n===Ac||n===Lo||n===Rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===Tc)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===zc||n===Bc||n===kc||n===Hc||n===Gc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Wc||n===qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===Yc||n===Do||n===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new so(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:yM,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,m=null,g=typeof XRWebGLBinding<"u",p=new pd,x={},v=t.getContextAttributes(),T=null,M=null,S=[],b=[],_=new ue,y=null,I=null,R=new un;R.viewport=new Lt;let L=new un;L.viewport=new Lt;let U=[R,L],D=new ac,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Se=S[j];return Se===void 0&&(Se=new ta,S[j]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(j){let Se=S[j];return Se===void 0&&(Se=new ta,S[j]=Se),Se.getGripSpace()},this.getHand=function(j){let Se=S[j];return Se===void 0&&(Se=new ta,S[j]=Se),Se.getHandSpace()};function X(j){let Se=b.indexOf(j.inputSource);if(Se===-1)return;let Fe=S[Se];Fe!==void 0&&(Fe.update(j.inputSource,j.frame,c||a),Fe.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ne);for(let j=0;j<S.length;j++){let Se=b[j];Se!==null&&(b[j]=null,S[j].disconnect(Se))}N=null,H=null,p.reset();for(let j in x)delete x[j];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Z=null,Y=null;v.depth&&(Y=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=v.stencil?Hi:Di,Z=v.stencil?Mr:ii);let Q={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Q),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new cn(d.textureWidth,d.textureHeight,{format:In,type:Cn,depthTexture:new bi(d.textureWidth,d.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new cn(f.framebufferWidth,f.framebufferHeight,{format:In,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(j){for(let Se=0;Se<j.removed.length;Se++){let Fe=j.removed[Se],Z=b.indexOf(Fe);Z>=0&&(b[Z]=null,S[Z].disconnect(Fe))}for(let Se=0;Se<j.added.length;Se++){let Fe=j.added[Se],Z=b.indexOf(Fe);if(Z===-1){for(let Q=0;Q<S.length;Q++)if(Q>=b.length){b.push(Fe),Z=Q;break}else if(b[Q]===null){b[Q]=Fe,Z=Q;break}if(Z===-1)break}let Y=S[Z];Y&&Y.connect(Fe)}}function q(j,Se){Se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Se=j.near,Fe=j.far;p.texture!==null&&(p.depthNear>0&&(Se=p.depthNear),p.depthFar>0&&(Fe=p.depthFar)),D.near=L.near=R.near=Se,D.far=L.far=R.far=Fe,(N!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,H=D.far),D.layers.mask=j.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Z=j.parent,Y=D.cameras;q(D,Z);for(let Q=0;Q<Y.length;Q++)q(Y[Q],Z);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),J(j,D,Z)};function J(j,Se,Fe){Fe===null?j.matrix.copy(Se.matrixWorld):(j.matrix.copy(Fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Se.projectionMatrix),j.projectionMatrixInverse.copy(Se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ir*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(j){o=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(j){return x[j]};let de=null;function me(j,Se){if(h=Se.getViewerPose(c||a),m=Se,h!==null){let Fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Z=!1;Fe.length!==D.cameras.length&&(D.cameras.length=0,Z=!0);for(let pe=0;pe<Fe.length;pe++){let Re=Fe[pe],Qe=null;if(f!==null)Qe=f.getViewport(Re);else{let _e=u.getViewSubImage(d,Re);Qe=_e.viewport,pe===0&&(e.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(M))}let re=U[pe];re===void 0&&(re=new un,re.layers.enable(pe),re.viewport=new Lt,U[pe]=re),re.matrix.fromArray(Re.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Re.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),pe===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Z===!0&&D.cameras.push(re)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let pe=u.getDepthInformation(Fe[0]);pe&&pe.isValid&&pe.texture&&p.init(pe,s.renderState)}if(Y&&Y.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let pe=0;pe<Fe.length;pe++){let Re=Fe[pe].camera;if(Re){let Qe=x[Re];Qe||(Qe=new so,x[Re]=Qe);let re=u.getCameraImage(Re);Qe.sourceTexture=re}}}}for(let Fe=0;Fe<S.length;Fe++){let Z=b[Fe],Y=S[Fe];Z!==null&&Y!==void 0&&Y.update(Z,Se,c||a)}de&&de(j,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),m=null}let Ge=new Um;Ge.setAnimationLoop(me),this.setAnimationLoop=function(j){de=j},this.dispose=function(){}}},bM=new Ze,qm=new lt;qm.set(-1,0,0,0,1,0,0,0,1);function SM(i,e){function t(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,td(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,v,T,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&f(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),g(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&l(p,x)):x.isPointsMaterial?o(p,x,v,T):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,t(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===yn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,t(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===yn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,t(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,t(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=e.get(x),T=v.envMap,M=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qm),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform))}function l(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function o(p,x,v,T){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=T*.5,x.map&&(p.map.value=x.map,t(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,t(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,t(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function f(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function g(p,x){let v=e.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function TM(i,e,t,n){let s={},r={};function a(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function l(v,T){let M=s[v.id];M===void 0&&(m(v),M=o(v),s[v.id]=M,v.addEventListener("dispose",p));let S=T.program;n.updateUBOMapping(v,S);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function o(v){let T=i.createBuffer(),M=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,_=M.length;b<_;b++){let y=M[b];if(Array.isArray(y))for(let I=0,R=y.length;I<R;I++)h(y[I],b,I,S);else h(y,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,M,S){if(d(v,T,M,S)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let I=0;I<_.length;I++){let R=_[I],L=g(R,!0);u(R,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function d(v,T,M,S){let b=v.value,_=T+"_"+M;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let y=S[_],I=!1;for(let R=0;R<b.length;R++)f(b[R],y,R)===!0&&(I=!0);return I}return f(b,S,_)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let S=T[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let T=v.uniforms,M=0,S=16;for(let _=0,y=T.length;_<y;_++){let I=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,L=I.length;R<L;R++){let U=I[R],D=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(T[_])||Array.isArray(U.value),H=M;for(let G=0,ne=D.length;G<ne;G++){let q=D[G],J=g(q,N),de=M%S,me=de%J.boundary,Ge=de+me;M+=me,Ge!==0&&S-Ge<J.storage&&(M+=S-Ge),G===0&&(H=M),M+=J.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let b=M%S;return b>0&&(M+=S-b),v.__size=M,v.__cache={},this}function g(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:l,dispose:x}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function EM(){return Gi===null&&(Gi=new Ui(wM,16,16,Ds,Mn),Gi.name="DFG_LUT",Gi.minFilter=Rt,Gi.magFilter=Rt,Gi.wrapS=En,Gi.wrapT=En,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var rh=class{constructor(e={}){let{canvas:t=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=f,p=new Set([_c,xc,gc]),x=new Set([Cn,ii,xa,Mr,fc,pc]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,_=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,U=null,D=null,N=null,H=null;this._outputColorSpace=tn;let X=0,G=0,ne=null,q=-1,J=null,de=new Lt,me=new Lt,Ge=null,j=new Ye(0),Se=0,Fe=t.width,Z=t.height,Y=1,Q=null,je=null,pe=new Lt(0,0,Fe,Z),Re=new Lt(0,0,Fe,Z),Qe=!1,re=new As,_e=new Wl,fe=!1,Ue=!1,ve=new Ze,it=new z,He=new Lt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Dt(){return ne===null?Y:1}let k=n;function an(E,B){return t.getContext(E,B)}let bt,kt,ye,jt,et,ot,P,w,V,le,se,Me,Te,te,ie,be,ze,O,ee,ce,ge,Ae,Ce;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),k===null){let B="webgl2";if(k=an(B,E),k===null)throw an(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(E){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),tt("WebGLRenderer: "+E.message),E}function st(){bt=new O1(k),bt.init(),ge=new vM(k,bt),kt=new E1(k,bt,e,ge),ye=new xM(k,bt),kt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),D=k.createFramebuffer(),N=k.createFramebuffer(),H=k.createFramebuffer(),jt=new k1(k),et=new iM,ot=new _M(k,bt,ye,et,kt,ge,jt),P=new F1(R),w=new Bx(k),Ae=new T1(k,w),V=new z1(k,w,jt,Ae),le=new G1(k,V,w,Ae,jt),O=new H1(k,kt,ot),ie=new A1(et),se=new nM(R,P,bt,kt,Ae,ie),Me=new SM(R,et),Te=new rM,te=new uM(bt),ze=new S1(R,P,ye,le,m,o),be=new gM(R,le,kt),Ce=new TM(k,jt,kt,ye),ee=new w1(k,bt,jt),ce=new B1(k,bt,jt),jt.programs=se.programs,R.capabilities=kt,R.extensions=bt,R.properties=et,R.renderLists=Te,R.shadowMap=be,R.state=ye,R.info=jt}g!==Cn&&(I=new W1(g,t.width,t.height,l,s,r));let he=new md(R,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E===void 0||E===Y||(Y=E,this.setSize(Fe,Z,!1))},this.getSize=function(E){return E.set(Fe,Z)},this.setSize=function(E,B,$=!0){if(he.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=E,Z=B,t.width=Math.floor(E*Y),t.height=Math.floor(B*Y),$===!0&&(t.style.width=E+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Fe*Y,Z*Y).floor()},this.setDrawingBufferSize=function(E,B,$){Fe=E,Z=B,Y=$,t.width=Math.floor(E*$),t.height=Math.floor(B*$),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(g===Cn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(de)},this.getViewport=function(E){return E.copy(pe)},this.setViewport=function(E,B,$,W){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,B,$,W),ye.viewport(de.copy(pe).multiplyScalar(Dt()).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,B,$,W){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,B,$,W),ye.scissor(me.copy(Re).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(E){ye.setScissorTest(Qe=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){je=E},this.getClearColor=function(E){return E.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,$=!0){let W=0;if(E){let K=!1;if(ne!==null){let we=ne.texture.format;K=p.has(we)}if(K){let we=ne.texture.type,Be=x.has(we),Ee=ze.getClearColor(),Ne=ze.getClearAlpha(),$e=Ee.r,rt=Ee.g,wt=Ee.b;Be?(v[0]=$e,v[1]=rt,v[2]=wt,v[3]=Ne,k.clearBufferuiv(k.COLOR,0,v)):(T[0]=$e,T[1]=rt,T[2]=wt,T[3]=Ne,k.clearBufferiv(k.COLOR,0,T))}else W|=k.COLOR_BUFFER_BIT}B&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),I!==null&&I.dispose(),ze.dispose(),Te.dispose(),te.dispose(),ot.dispose(),et.dispose(),P.dispose(),le.dispose(),V.dispose(),Ae.dispose(),Ce.dispose(),se.dispose(),he.dispose(),he.removeEventListener("sessionstart",_f),he.removeEventListener("sessionend",vf),Ws.stop()};function mt(E){E.preventDefault(),Za("WebGLRenderer: Context Lost."),L=!0}function qe(){Za("WebGLRenderer: Context Restored."),L=!1;let E=jt.autoReset,B=be.enabled,$=be.autoUpdate,W=be.needsUpdate,K=be.type;st(),jt.autoReset=E,be.enabled=B,be.autoUpdate=$,be.needsUpdate=W,be.type=K}function Ie(E){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function gt(E){let B=E.target;B.removeEventListener("dispose",gt),on(B)}function on(E){fi(E),et.remove(E)}function fi(E){let B=et.get(E).programs;B!==void 0&&(B.forEach(function($){se.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&se.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,$,W,K,we){B===null&&(B=Mt);let Be=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=n0(E,B,$,W,K);ye.setMaterial(W,Be);let Ne=$.index,$e=1;if(W.wireframe===!0){if(Ne=V.getWireframeAttribute($),Ne===void 0)return;$e=2}let rt=$.drawRange,wt=$.attributes.position,Ve=rt.start*$e,St=(rt.start+rt.count)*$e;we!==null&&(Ve=Math.max(Ve,we.start*$e),St=Math.min(St,(we.start+we.count)*$e)),Ne!==null?(Ve=Math.max(Ve,0),St=Math.min(St,Ne.count)):wt!=null&&(Ve=Math.max(Ve,0),St=Math.min(St,wt.count));let Qt=St-Ve;if(Qt<0||Qt===1/0)return;Ae.setup(K,W,Ee,$,Ne);let Vt,Ht=ee;if(Ne!==null&&(Vt=w.get(Ne),Ht=ce,Ht.setIndex(Vt)),K.isMesh)W.wireframe===!0?(ye.setLineWidth(W.wireframeLinewidth*Dt()),Ht.setMode(k.LINES)):Ht.setMode(k.TRIANGLES);else if(K.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),ye.setLineWidth(bn*Dt()),K.isLineSegments?Ht.setMode(k.LINES):K.isLineLoop?Ht.setMode(k.LINE_LOOP):Ht.setMode(k.LINE_STRIP)}else K.isPoints?Ht.setMode(k.POINTS):K.isSprite&&Ht.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let bn=K._multiDrawStarts,ke=K._multiDrawCounts,Un=K._multiDrawCount,Nt=Ne?w.get(Ne).bytesPerElement:1,qs=et.get(W).currentProgram.getUniforms();for(let Sn=0;Sn<Un;Sn++)qs.setValue(k,"_gl_DrawID",Sn),Ht.render(bn[Sn]/Nt,ke[Sn])}else if(K.isInstancedMesh)Ht.renderInstances(Ve,Qt,K.count);else if($.isInstancedBufferGeometry){let bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ke=Math.min($.instanceCount,bn);Ht.renderInstances(Ve,Qt,ke)}else Ht.render(Ve,Qt)};function xf(E,B,$,W){U!==null&&E.isNodeMaterial&&U.setObject(W,E),fe===!0&&ie.setState(E,$,!1),E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Pa(E,B,W),E.side=ki,E.needsUpdate=!0,Pa(E,B,W),E.side=fn):Pa(E,B,W)}this.compile=function(E,B,$=null){$===null&&($=E),U!==null&&U.renderStart(E,B,$),b=te.get($),b.init(B),y.push(b),$.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),E!==$&&E.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Ue=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Ue),fe===!0&&ie.setGlobalState(this.clippingPlanes,B),U!==null&&be.render(b.state.shadowsArray,$,B);let W=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let we=K.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){let Ee=we[Be];xf(Ee,$,B,K),W.add(Ee)}else xf(we,$,B,K),W.add(we)}),b=y.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(E,B,$=null){let W=this.compile(E,B,$);return new Promise(K=>{function we(){if(W.forEach(function(Be){let Ne=et.get(Be).currentProgram;(Ne===void 0||Ne.isReady())&&W.delete(Be)}),W.size===0){K(E);return}setTimeout(we,10)}bt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Fh=null;function e0(E){Fh&&Fh(E)}function _f(){Ws.stop()}function vf(){Ws.start()}let Ws=new Um;Ws.setAnimationLoop(e0),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(E){Fh=E,he.setAnimationLoop(E),E===null?Ws.stop():Ws.start()},he.addEventListener("sessionstart",_f),he.addEventListener("sessionend",vf),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(E,B);let $=he.enabled===!0&&he.isPresenting===!0,W=I!==null&&(ne===null||$)&&I.begin(R,ne);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(B),B=he.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,ne),b=te.get(E,y.length),b.init(B),b.state.textureUnits=ot.getTextureUnits(),y.push(b),ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?_e.setFromArrayCamera(B):re.setFromProjectionMatrix(ve,oi,B.reversedDepth),Ue=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Ue),S=Te.get(E,_.length),S.init(),_.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&Oh(Be,B,-1/0,R.sortObjects)}Oh(E,B,0,R.sortObjects),S.finish(),U!==null&&U.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Q,je),Tt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Tt&&ze.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ie.beginShadows();let K=b.state.shadowsArray;if(be.render(K,E,B),fe===!0&&ie.endShadows(),(W&&I.hasRenderPass())===!1){let Be=S.opaque,Ee=S.transmissive;if(b.setupLights(),B.isArrayCamera){let Ne=B.cameras;if(Ee.length>0)for(let $e=0,rt=Ne.length;$e<rt;$e++){let wt=Ne[$e];Mf(Be,Ee,E,wt)}Tt&&ze.render(E);for(let $e=0,rt=Ne.length;$e<rt;$e++){let wt=Ne[$e];yf(S,E,wt,wt.viewport)}}else Ee.length>0&&Mf(Be,Ee,E,B),Tt&&ze.render(E),yf(S,E,B)}ne!==null&&G===0&&(ot.updateMultisampleRenderTarget(ne),ot.updateRenderTargetMipmap(ne)),W&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),Ae.resetDefaultState(),q=-1,J=null,y.pop(),y.length>0?(b=y[y.length-1],ot.setTextureUnits(b.state.textureUnits),fe===!0&&ie.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,U!==null&&U.renderEnd()};function Oh(E,B,$,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Be=B.isArrayCamera?_e:re;if(!E.frustumCulled||E.intersectsFrustum(Be)){W&&He.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let Ee=le.update(E),Ne=E.material;Ne.visible&&S.push(E,Ee,Ne,$,He.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Be=B.isArrayCamera?_e:re;if(!E.frustumCulled||E.intersectsFrustum(Be)){let Ee=le.update(E),Ne=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),He.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),He.copy(Ee.boundingSphere.center)),He.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Ne)){let $e=Ee.groups;for(let rt=0,wt=$e.length;rt<wt;rt++){let Ve=$e[rt],St=Ne[Ve.materialIndex];St&&St.visible&&S.push(E,Ee,St,$,He.z,Ve,B)}}else Ne.visible&&S.push(E,Ee,Ne,$,He.z,null,B)}}}let we=E.children;for(let Be=0,Ee=we.length;Be<Ee;Be++)Oh(we[Be],B,$,W)}function yf(E,B,$,W){let{opaque:K,transmissive:we,transparent:Be}=E;b.setupLightsView($),fe===!0&&ie.setGlobalState(R.clippingPlanes,$),W&&ye.viewport(de.copy(W)),K.length>0&&jo(K,B,$),we.length>0&&jo(we,B,$),Be.length>0&&jo(Be,B,$),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Mf(E,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ve=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:Ve?Mn:Cn,minFilter:zn,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let we=b.state.transmissionRenderTarget[W.id],Be=W.viewport||de;we.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Ne=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor(j),Se=R.getClearAlpha(),Se<1&&R.setClearColor(16777215,.5),R.clear(),Tt&&ze.render($);let rt=R.toneMapping;R.toneMapping=hi;let wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),fe===!0&&ie.setGlobalState(R.clippingPlanes,W),jo(E,$,W),ot.updateMultisampleRenderTarget(we),ot.updateRenderTargetMipmap(we),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let St=0,Qt=B.length;St<Qt;St++){let Vt=B[St],{object:Ht,geometry:bn,material:ke,group:Un}=Vt;if(ke.side===fn&&Ht.layers.test(W.layers)){let Nt=ke.side;ke.side=yn,ke.needsUpdate=!0,bf(Ht,$,W,bn,ke,Un),ke.side=Nt,ke.needsUpdate=!0,Ve=!0}}Ve===!0&&(ot.updateMultisampleRenderTarget(we),ot.updateRenderTargetMipmap(we))}R.setRenderTarget(Ee,Ne,$e),R.setClearColor(j,Se),wt!==void 0&&(W.viewport=wt),R.toneMapping=rt}function jo(E,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let K=0,we=E.length;K<we;K++){let Be=E[K],{object:Ee,geometry:Ne,group:$e}=Be,rt=Be.material;rt.allowOverride===!0&&W!==null&&(rt=W),Ee.layers.test($.layers)&&bf(Ee,B,$,Ne,rt,$e)}}function bf(E,B,$,W,K,we){U!==null&&K.isNodeMaterial&&U.setObject(E,K),E.onBeforeRender(R,B,$,W,K,we),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,B,$,W,E,we),K.transparent===!0&&K.side===fn&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,R.renderBufferDirect($,B,W,K,E,we),K.side=ki,K.needsUpdate=!0,R.renderBufferDirect($,B,W,K,E,we),K.side=fn):R.renderBufferDirect($,B,W,K,E,we),E.onAfterRender(R,B,$,W,K,we)}function Sf(E){let B=0;for(let $ of E)$.texture!==null&&B++;return B}function Pa(E,B,$){B.isScene!==!0&&(B=Mt);let W=et.get(E),K=b.state.lights,we=b.state.shadowsArray,Be=K.state.version,Ee=se.getParameters(E,K.state,we,B,$,b.state.lightProbeGridArray),Ne=se.getProgramCacheKey(Ee),$e=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let rt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=P.get(E.envMap||W.environment,rt),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,$e===void 0&&(E.addEventListener("dispose",gt),$e=new Map,W.programs=$e,W.programVariants=new Map);let wt=$e.get(Ne);if(wt!==void 0){if(W.currentProgram===wt&&W.lightsStateVersion===Be)return wf(E,Ee),wt}else Ee.uniforms=se.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,$,Ee),E.onBeforeCompile(Ee,R),wt=se.acquireProgram(Ee,Ne),$e.set(Ne,wt),W.uniforms=Ee.uniforms;let Ve=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ie.uniform),wf(E,Ee),W.needsLights=s0(E),W.lightsStateVersion=Be,W.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.sunLights.value=K.state.sun,Ve.sunLightShadows.value=K.state.sunShadow,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.sunShadowMatrix.value=K.state.sunShadowMatrix,Ve.sunShadowCascade.value=K.state.sunShadowCascade,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),W.numLightProbeGrids=Sf(b.state.lightProbeGridArray),W.currentProgram=wt,W.uniformsList=null,wt}function t0(E,B,$,W,K){let we=et.get(E),Be=we.currentProgram.id+","+W+","+K,Ee=we.programVariants.get(Be);return Ee===void 0?(Ee=Pa(E,B,$),we.programVariants.set(Be,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=W,we.toneMapping=K),Ee}function Tf(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=va.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function wf(E,B){let $=et.get(E);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function n0(E,B,$,W,K){B.isScene!==!0&&(B=Mt),ot.resetTextureUnits();let we=B.fog,Be=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,Ee=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:vt.workingColorSpace,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,$e=P.get(W.envMap||Be,Ne),rt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,wt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!$.morphAttributes.position,St=!!$.morphAttributes.normal,Qt=!!$.morphAttributes.color,Vt=hi;W.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let Ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=Ht!==void 0?Ht.length:0,ke=et.get(W),Un=b.state.lights;if(fe===!0&&(Ue===!0||E!==J)){let Xt=E===J&&W.id===q;ie.setState(W,E,Xt)}let Nt=!1,qs=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Un.state.version||K.isBatchedMesh&&ke.batching===!1||!K.isBatchedMesh&&ke.batching===!0||K.isBatchedMesh&&ke.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ke.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ke.instancing===!1||!K.isInstancedMesh&&ke.instancing===!0||K.isSkinnedMesh&&ke.skinning===!1||!K.isSkinnedMesh&&ke.skinning===!0||K.isInstancedMesh&&ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ke.instancingMorph===!1&&K.morphTexture!==null||ke.envMap!==$e||W.fog===!0&&ke.fog!==we||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ie.numPlanes||ke.numIntersection!==ie.numIntersection)||ke.vertexAlphas!==rt||ke.vertexTangents!==wt||ke.morphTargets!==Ve||ke.morphNormals!==St||ke.morphColors!==Qt||ke.morphTargetsCount!==bn||ke.numLightProbeGrids!==Sf(b.state.lightProbeGridArray)?Nt=!0:(ke.outputColorSpace!==Ee||ke.toneMapping!==Vt)&&(qs=!0):(Nt=!0,ke.__version=W.version);let Sn=ke.currentProgram;(Nt===!0||qs===!0)&&(Sn=qs===!0?t0(W,B,K,Ee,Vt):Pa(W,B,K),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Sn,ke));let Qo=!1,Ms=!1,Xs=!1,Pt=Sn.getUniforms(),xn=ke.uniforms;if(ye.useProgram(Sn.program)&&(Qo=!0,Ms=!0,Xs=!0),W.id!==q&&(q=W.id,Ms=!0),Qo||J!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(k,"projectionMatrix",E.projectionMatrix),Pt.setValue(k,"viewMatrix",E.matrixWorldInverse);let hn=Pt.map.cameraPosition;hn!==void 0&&hn.setValue(k,it.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&Pt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Ms=!0,Xs=!0)}if(ke.needsLights&&(Un.state.sunShadowMap.length>0&&Pt.setValue(k,"sunShadowMap",Un.state.sunShadowMap,ot),Un.state.directionalShadowMap.length>0&&Pt.setValue(k,"directionalShadowMap",Un.state.directionalShadowMap,ot),Un.state.spotShadowMap.length>0&&Pt.setValue(k,"spotShadowMap",Un.state.spotShadowMap,ot),Un.state.pointShadowMap.length>0&&Pt.setValue(k,"pointShadowMap",Un.state.pointShadowMap,ot)),K.isSkinnedMesh){Pt.setOptional(k,K,"bindMatrix"),Pt.setOptional(k,K,"bindMatrixInverse");let Xt=K.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Pt.setValue(k,"boneTexture",Xt.boneTexture,ot))}K.isBatchedMesh&&(Pt.setOptional(k,K,"batchingTexture"),Pt.setValue(k,"batchingTexture",K._matricesTexture,ot),Pt.setOptional(k,K,"batchingIdTexture"),Pt.setValue(k,"batchingIdTexture",K._indirectTexture,ot),Pt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Pt.setValue(k,"batchingColorTexture",K._colorsTexture,ot));let pi=$.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&O.update(K,$,Sn),(Ms||ke.receiveShadow!==K.receiveShadow)&&(ke.receiveShadow=K.receiveShadow,Pt.setValue(k,"receiveShadow",K.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(xn.envMapIntensity.value=B.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=EM()),Ms){if(Pt.setValue(k,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&i0(xn,Xs),we&&W.fog===!0&&Me.refreshFogUniforms(xn,we),Me.refreshMaterialUniforms(xn,W,Y,Z,b.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Xt=M,hn=0;for(let Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(Xt.textures[hn]=Ci.texture,Xt.min[hn]=Ci.boundingBox.min,Xt.max[hn]=Ci.boundingBox.max,Xt.resolution[hn]=Ci.resolution,Xt.intensity[hn]=Ci.intensity,hn++);for(let Ci in Xt)Xt[Ci].length=hn;xn.probesSH.value=Xt.textures,xn.probesMin.value=Xt.min,xn.probesMax.value=Xt.max,xn.probesResolution.value=Xt.resolution,xn.probesIntensity.value=Xt.intensity}va.upload(k,Tf(ke),xn,ot)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(va.upload(k,Tf(ke),xn,ot),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pt.setValue(k,"center",K.center),Pt.setValue(k,"modelViewMatrix",K.modelViewMatrix),Pt.setValue(k,"normalMatrix",K.normalMatrix),Pt.setValue(k,"modelMatrix",K.matrixWorld),W.uniformsGroups!==void 0){let Xt=W.uniformsGroups;for(let hn=0,Ci=Xt.length;hn<Ci;hn++){let Af=Xt[hn];Ce.update(Af,Sn),Ce.bind(Af,Sn)}}return Sn}function i0(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function s0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(E,B,$){let W=et.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),et.get(E.texture).__webglTexture=B,et.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let $=et.get(E);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,$=0){ne=E,X=B,G=$;let W=null,K=!1,we=!1;if(E){let Ee=et.get(E);if(Ee.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),de.copy(E.viewport),me.copy(E.scissor),Ge=E.scissorTest,ye.viewport(de),ye.scissor(me),ye.setScissorTest(Ge),q=-1;return}else if(Ee.__webglFramebuffer===void 0)ot.setupRenderTarget(E);else if(Ee.__hasExternalTextures)ot.rebindTextures(E,et.get(E.texture).__webglTexture,et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(Ee.__boundDepthTexture!==rt){if(rt!==null&&et.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(we=!0);let $e=et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[B])?W=$e[B][$]:W=$e[B],K=!0):E.samples>0&&ot.useMultisampledRTT(E)===!1?W=et.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[$]:W=$e,de.copy(E.viewport),me.copy(E.scissor),Ge=E.scissorTest}else de.copy(pe).multiplyScalar(Y).round(),me.copy(Re).multiplyScalar(Y).round(),Ge=Qe;if($!==0&&(W=D),ye.bindFramebuffer(k.FRAMEBUFFER,W)&&ye.drawBuffers(E,W),ye.viewport(de),ye.scissor(me),ye.setScissorTest(Ge),K){let Ee=et.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,$)}else if(we){let Ee=B;for(let Ne=0;Ne<E.textures.length;Ne++){let $e=et.get(E.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,$e.__webglTexture,$,Ee)}}else if(E!==null&&$!==0){let Ee=et.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,$)}q=-1};function Ef(E){let B=et.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=kt.textureFormatReadable(E.format),B.__typeReadable=kt.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,$,W,K,we,Be,Ee=0){if(!(E&&E.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let $e=ye.getBoundFramebuffer(k.READ_FRAMEBUFFER);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);try{let rt=E.textures[Ee],wt=rt.format,Ve=rt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);let St=Ef(rt);if(St.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&$>=0&&$<=E.height-K&&k.readPixels(B,$,W,K,ge.convert(wt),ge.convert(Ve),we)}finally{ye.bindFramebuffer(k.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,B,$,W,K,we,Be,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(B>=0&&B<=E.width-W&&$>=0&&$<=E.height-K){let $e=ye.getBoundFramebuffer(k.READ_FRAMEBUFFER);ye.bindFramebuffer(k.READ_FRAMEBUFFER,Ne);let rt=E.textures[Ee],wt=rt.format,Ve=rt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);let St=Ef(rt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.bufferData(k.PIXEL_PACK_BUFFER,we.byteLength,k.STREAM_READ),k.readPixels(B,$,W,K,ge.convert(wt),ge.convert(Ve),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(k.READ_FRAMEBUFFER,$e);let Vt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sm(k,Vt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,we),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Qt),k.deleteSync(Vt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,$=0){let W=Math.pow(2,-$),K=Math.floor(E.image.width*W),we=Math.floor(E.image.height*W),Be=B!==null?B.x:0,Ee=B!==null?B.y:0;ot.setTexture2D(E,0),ye.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Be,Ee,K,we),ye.unbindTexture()},this.copyTextureToTexture=function(E,B,$=null,W=null,K=0,we=0){let Be,Ee,Ne,$e,rt,wt,Ve,St,Qt,Vt=E.isCompressedTexture?E.mipmaps[we]:E.image;if($!==null)Be=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Ne=$.isBox3?$.max.z-$.min.z:1,$e=$.min.x,rt=$.min.y,wt=$.isBox3?$.min.z:0;else{let Pt=Math.pow(2,-K);Be=Math.floor(E.width*Pt),Ee=Math.floor(E.height*Pt),E.isDataArrayTexture?Ne=Vt.depth:E.isData3DTexture?Ne=Math.floor(Vt.depth*Pt):Ne=1,$e=0,rt=0,wt=0}W!==null?(Ve=W.x,St=W.y,Qt=W.z):(Ve=0,St=0,Qt=0);let Ht=ge.convert(B.format),bn=ge.convert(B.type),ke;B.isData3DTexture?(ot.setTexture3D(B,0),ke=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ot.setTexture2DArray(B,0),ke=k.TEXTURE_2D_ARRAY):(ot.setTexture2D(B,0),ke=k.TEXTURE_2D),ye.activeTexture(k.TEXTURE0),ye.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let Un=ye.getParameter(k.UNPACK_ROW_LENGTH),Nt=ye.getParameter(k.UNPACK_IMAGE_HEIGHT),qs=ye.getParameter(k.UNPACK_SKIP_PIXELS),Sn=ye.getParameter(k.UNPACK_SKIP_ROWS),Qo=ye.getParameter(k.UNPACK_SKIP_IMAGES);ye.pixelStorei(k.UNPACK_ROW_LENGTH,Vt.width),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Vt.height),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,$e),ye.pixelStorei(k.UNPACK_SKIP_ROWS,rt),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,wt);let Ms=E.isDataArrayTexture||E.isData3DTexture,Xs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Pt=et.get(E),xn=et.get(B),pi=et.get(Pt.__renderTarget),Xt=et.get(xn.__renderTarget);ye.bindFramebuffer(k.READ_FRAMEBUFFER,pi.__webglFramebuffer),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let hn=0;hn<Ne;hn++)Ms&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.get(E).__webglTexture,K,wt+hn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,et.get(B).__webglTexture,we,Qt+hn)),k.blitFramebuffer($e,rt,$e+Be,rt+Ee,Ve,St,Ve+Be,St+Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||et.has(E)){let Pt=et.get(E),xn=et.get(B);ye.bindFramebuffer(k.READ_FRAMEBUFFER,N),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let pi=0;pi<Ne;pi++)Ms?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.__webglTexture,K,wt+pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pt.__webglTexture,K),Xs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xn.__webglTexture,we,Qt+pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xn.__webglTexture,we),K!==0?k.blitFramebuffer($e,rt,$e+Be,rt+Ee,Ve,St,Ve+Be,St+Ee,k.COLOR_BUFFER_BIT,k.NEAREST):Xs?k.copyTexSubImage3D(ke,we,Ve,St,Qt+pi,$e,rt,Be,Ee):k.copyTexSubImage2D(ke,we,Ve,St,$e,rt,Be,Ee);ye.bindFramebuffer(k.READ_FRAMEBUFFER,null),ye.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xs?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(ke,we,Ve,St,Qt,Be,Ee,Ne,Ht,bn,Vt.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,we,Ve,St,Qt,Vt.width,Vt.height,Ne,Ht,Vt.data):k.texSubImage3D(ke,we,Ve,St,Qt,Be,Ee,Ne,Ht,bn,Vt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,we,Ve,St,Be,Ee,Ht,bn,Vt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,we,Ve,St,Vt.width,Vt.height,Ht,Vt.data):k.texSubImage2D(k.TEXTURE_2D,we,Ve,St,Be,Ee,Ht,bn,Vt);ye.pixelStorei(k.UNPACK_ROW_LENGTH,Un),ye.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt),ye.pixelStorei(k.UNPACK_SKIP_PIXELS,qs),ye.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),ye.pixelStorei(k.UNPACK_SKIP_IMAGES,Qo),we===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(ke),ye.unbindTexture()},this.initRenderTarget=function(E){et.get(E).__webglFramebuffer===void 0&&ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ot.setTextureCube(E,0):E.isData3DTexture?ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ot.setTexture2DArray(E,0):ot.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){X=0,G=0,ne=null,ye.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};function lh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new Ft;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,m,h),c+=m}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=Xm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let m=Xm(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(m)}}}return o}function Xm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),l=new Wt(a,t,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=o/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let g=h.getComponent(d,m);l.setComponent(d+u,m,g)}}else a.set(h.array,o);o+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var AM=new Float64Array(1),j2=new Int32Array(AM.buffer);function gd(i,e){if(e===qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===_a||e===No){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===_a)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ch(i){let e=new Map,t=new Map,n=i.clone();return Ym(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),l=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=l.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ym(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Ym(i.children[n],e.children[n],t)}var hh=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new uh(t,yt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new uh(t,yt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Od(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ds.extractUrlBase(e);a=ds.resolveURL(c,this.path)}else a=ds.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},o=new pr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},l={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===jm){try{a[yt.KHR_BINARY_GLTF]=new zd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case yt.KHR_MATERIALS_UNLIT:a[u]=new Md;break;case yt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Bd(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:a[u]=new kd;break;case yt.KHR_MESH_QUANTIZATION:a[u]=new Hd;break;default:d.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(l),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function RM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Jt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yd=class{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ye(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],dn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":c=new gr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new mr(h),c.distance=u;break;case"spot":c=new Mo(h),c.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,c.angle=o.spot.outerConeAngle,c.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return c.position.set(0,0,0),Wi(c,o),o.intensity!==void 0&&(c.intensity=o.intensity),c.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],l=(r.extensions&&r.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(o){return n._getNodeRef(t.cache,l,o)})}},Md=class{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ni}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,tn))}return Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(r,r)}return Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,tn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],dn),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,tn)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ud=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},Fd=class{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],l=s.images[a.source],o=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(o=c)}return n.loadTextureImage(e,a.source,o)}},uh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(l){let o=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(l,o,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Od=class{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ui.TRIANGLES&&c.mode!==ui.TRIANGLE_STRIP&&c.mode!==ui.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,l=[],o={};for(let c in a)l.push(this.parser.getDependency("accessor",a[c]).then(h=>(o[c]=h,o[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let g=new Ze,p=new z,x=new nt,v=new z(1,1,1),T=new Mi(m.geometry,m.material,d);for(let S=0;S<d;S++)o.TRANSLATION&&p.fromBufferAttribute(o.TRANSLATION,S),o.ROTATION&&x.fromBufferAttribute(o.ROTATION,S),o.SCALE&&v.fromBufferAttribute(o.SCALE,S),T.setMatrixAt(S,g.compose(p,x,v));let M=null;for(let S in o)if(S==="_COLOR_0"){let b=o[S];T.instanceColor=new An(b.array,b.itemSize,b.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(M===null){let _=T.geometry;M=new Ft,M.name=_.name;for(let y in _.attributes)M.setAttribute(y,_.attributes[y]);for(let y in _.morphAttributes)M.morphAttributes[y]=_.morphAttributes[y];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let y of _.groups)M.addGroup(y.start,y.count,y.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),T.geometry=M}let b=o[S];M.setAttribute(S,new An(b.array,b.itemSize,b.normalized))}sn.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},jm="glTF",Bo=12,Km={JSON:1313821514,BIN:5130562},zd=class{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Bo,r=new DataView(e,Bo),a=0;for(;a<s;){let l=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===Km.JSON){let c=new Uint8Array(e,Bo+a,l);this.content=n.decode(c)}else if(o===Km.BIN){let c=Bo+a;this.body=e.slice(c,c+l)}a+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,l={},o={},c={};for(let h in a){let u=Vd[h]||h.toLowerCase();l[u]=a[h]}for(let h in e.attributes){let u=Vd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Sa[d.componentType];c[u]=f.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let g=f.attributes[m],p=o[m];p!==void 0&&(g.normalized=p)}u(f)},l,c,dn,d)})})}},kd=class{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}},dh=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=l*2,c=l*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,g=m-c,p=-2*f+3*d,x=f-d,v=1-p,T=x-d+u;for(let M=0;M!==l;M++){let S=a[g+M+l],b=a[g+M+o]*h,_=a[m+M+l],y=a[m+M]*h;r[M]=v*S+T*b+p*_+x*y}return r}},CM=new nt,Gd=class extends dh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return CM.fromArray(r).normalize().toArray(r),r}},ui={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zm={9728:qt,9729:Rt,9984:ga,9985:uc,9986:Ao,9987:zn},$m={33071:En,33648:$r,10497:Qn},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},IM={CUBICSPLINE:void 0,LINEAR:nr,STEP:tr},_d={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function PM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new At({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ki})),i.DefaultMaterial}function Tr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function LM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],l=[],o=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function DM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function NM(i){let e,t=i.extensions&&i.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vd(t.attributes):e=i.indices+":"+vd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+vd(i.targets[n]);return e}function vd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function UM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var FM=new Ze,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new RM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let o=l.match(/Version\/(\d+)/);s=n&&o?parseInt(o[1],10):-1,r=l.indexOf("Firefox")>-1,a=r?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let l={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Tr(r,l,s),Wi(l,s),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(l)})).then(function(){for(let o of l.scenes)o.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let l=0,o=a.length;l<o;l++)e[a[l]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,l)=>{let o=this.associations.get(a);o!=null&&this.associations.set(l,o);for(let[c,h]of a.children.entries())r(h,l.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=xd[s.type],l=Sa[s.componentType],o=s.normalized===!0,c=new l(s.count*a);return Promise.resolve(new Wt(c,a,o))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let l=a[0],o=xd[s.type],c=Sa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*o,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,g,p;if(f&&f!==u){let x=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,T=t.cache.get(v);T||(g=new c(l,x*f,s.count*f/h),T=new sa(g,f/h),t.cache.add(v,T)),p=new ra(T,o,d%f/h,m)}else l===null?g=new c(s.count*o):g=new c(l,d,s.count*o),p=new Wt(g,o,m);if(s.sparse!==void 0){let x=xd.SCALAR,v=Sa[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,S=new v(a[1],T,s.sparse.count*x),b=new c(a[2],M,s.sparse.count*o);l!==null&&(p=new Wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,y=S.length;_<y;_++){let I=S[_];if(p.setX(I,b[_*o]),o>=2&&p.setY(I,b[_*o+1]),o>=3&&p.setZ(I,b[_*o+2]),o>=4&&p.setW(I,b[_*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],l=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(l=o)}return this.loadTextureImage(e,r,l)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],l=r.images[t],o=(l.uri||l.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zm[d.magFilter]||Rt,h.minFilter=Zm[d.minFilter]||zn,h.wrapS=$m[d.wrapS]||Qn,h.wrapT=$m[d.wrapT]||Qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qt&&h.minFilter!==Rt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],l=self.URL||self.webkitURL,o=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return o=l.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(d){return new Promise(function(f,m){let g=f;t.isImageBitmapLoader===!0&&(g=function(p){let x=new nn(p);x.needsUpdate=!0,f(x)}),t.load(ds.resolveURL(d,r.path),g,void 0,m)})})}let u=h.then(function(d){return c===!0&&l.revokeObjectURL(o),Wi(d,a),d.userData.mimeType=a.mimeType||UM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let o=r.associations.get(a);a=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(a,l),r.associations.set(a,o)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new la,qn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(l,o)),n=o}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,o=this.cache.get(l);o||(o=new oa,qn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(l,o)),n=o}if(s||r||a){let l="ClonedMaterial:"+n.uuid+":";s&&(l+="derivative-tangents:"),r&&(l+="vertex-colors:"),a&&(l+="flat-shading:");let o=this.cache.get(l);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(l,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return At}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,l={},o=r.extensions||{},c=[];if(o[yt.KHR_MATERIALS_UNLIT]){let u=s[yt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(l,r,t))}else{let u=r.pbrMetallicRoughness||{};if(l.color=new Ye(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],dn),l.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,tn)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}r.doubleSided===!0&&(l.side=fn);let h=r.alphaMode||_d.OPAQUE;if(h===_d.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===_d.MASK&&(l.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ni&&(c.push(t.assignTexture(l,"normalMap",r.normalTexture)),l.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;l.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ni&&(c.push(t.assignTexture(l,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ni){let u=r.emissiveFactor;l.emissive=new Ye().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&a!==Ni&&c.push(t.assignTexture(l,"emissiveMap",r.emissiveTexture,tn)),Promise.all(c).then(function(){let u=new a(l);return r.name&&(u.name=r.name),Wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Tr(s,u,r),u})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(l){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(o){return Jm(o,l,t)})}let a=[];for(let l=0,o=e.length;l<o;l++){let c=e[l],h=NM(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Jm(new Ft,c,t),c.mode===ui.TRIANGLE_STRIP?d=d.then(f=>gd(f,No)):c.mode===ui.TRIANGLE_FAN&&(d=d.then(f=>gd(f,_a))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,l=[];for(let o=0,c=a.length;o<c;o++){let h=a[o].material===void 0?PM(this.cache):this.getDependency("material",a[o].material);l.push(h)}return l.push(t.loadGeometries(a)),Promise.all(l).then(async function(o){let c=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let g=h[f],p=a[f],x,v=c[f];if(p.mode===ui.TRIANGLES||p.mode===ui.TRIANGLE_STRIP||p.mode===ui.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,M=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");T&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=T&&M?new ar(g,v):new at(g,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(p.mode===ui.LINES)x=new Qa(g,v);else if(p.mode===ui.LINE_STRIP)x=new lr(g,v);else if(p.mode===ui.LINE_LOOP)x=new eo(g,v);else if(p.mode===ui.POINTS)x=new to(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(x.geometry.morphAttributes).length>0&&DM(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Wi(x,r),p.extensions&&Tr(s,x,p),t.assignFinalMaterial(x),u.push(x)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Tr(s,u[0],r),u[0];let d=new Yt;r.extensions&&Tr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(eh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,l=[],o=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){l.push(u);let d=new Ze;r!==null&&d.fromArray(r.array,c*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new or(l,o)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],l=[],o=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],g=f.target,p=g.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;g.node!==void 0&&(a.push(this.getDependency("node",p)),l.push(this.getDependency("accessor",x)),o.push(this.getDependency("accessor",v)),c.push(m),h.push(g))}return Promise.all([Promise.all(a),Promise.all(l),Promise.all(o),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],g=u[3],p=u[4],x=[];for(let T=0,M=d.length;T<M;T++){let S=d[T],b=f[T],_=m[T],y=g[T],I=p[T];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let R=n._createAnimationTracks(S,b,_,y,I);if(R)for(let L=0;L<R.length;L++)x.push(R[L])}let v=new fr(r,void 0,x);return Wi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(l){if(l.isMesh)for(let o=0,c=s.weights.length;o<c;o++)l.morphTargetInfluences[o]=s.weights[o]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],l=s.children||[];for(let c=0,h=l.length;c<h;c++)a.push(n.getDependency("node",l[c]));let o=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),o]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,FM)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new z().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",l=[],o=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return o&&l.push(o),r.camera!==void 0&&l.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(r.isBone===!0?h=new aa:c.length>1?h=new Yt:c.length===1?h=c[0]:h=new sn,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Wi(h,r),r.extensions&&Tr(n,h,r),r.matrix!==void 0){let u=new Ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Yt;n.name&&(r.name=s.createUniqueName(n.name)),Wi(r,n),n.extensions&&Tr(t,r,n);let a=n.nodes||[],l=[];for(let o=0,c=a.length;o<c;o++)l.push(s.getDependency("node",a[o]));return Promise.all(l).then(function(o){for(let h=0,u=o.length;h<u;h++){let d=o[h];d.parent!==null?r.add(ch(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof qn||d instanceof nn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],l=e.name?e.name:e.uuid,o=[];function c(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Ns[r.path]===Ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):o.push(l);let h;switch(Ns[r.path]){case Ns.weights:h=ls;break;case Ns.rotation:h=cs;break;case Ns.translation:case Ns.scale:h=Is;break;default:n.itemSize===1?h=ls:h=Is;break}let u=s.interpolation!==void 0?IM[s.interpolation]:nr,d=this._getArrayFromAccessor(n);for(let f=0,m=o.length;f<m;f++){let g=new h(o[f]+"."+Ns[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof cs?Gd:dh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function OM(i,e,t){let n=e.attributes,s=new ei;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],o=l.min,c=l.max;if(o!==void 0&&c!==void 0){if(s.set(new z(o[0],o[1],o[2]),new z(c[0],c[1],c[2])),l.normalized){let h=Wd(Sa[l.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let l=new z,o=new z;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let g=Wd(Sa[d.componentType]);o.multiplyScalar(g)}l.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(l)}i.boundingBox=s;let a=new Wn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jm(i,e,t){let n=e.attributes,s=[];function r(a,l){return t.getDependency("accessor",a).then(function(o){i.setAttribute(l,o)})}for(let a in n){let l=Vd[a]||a.toLowerCase();l in i.attributes||s.push(r(n[a],l))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});s.push(a)}return vt.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${vt.workingColorSpace}" not supported.`),Wi(i,e),OM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?LM(i,e.targets,t):i})}var fh=class extends _o{constructor(e){super(e),this.type=Mn}parse(e){let a=function(y,I){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},u=function(y,I,R){I=I||1024;let U=y.pos,D=-1,N=0,H="",X=String.fromCharCode.apply(null,new Uint16Array(y.subarray(U,U+128)));for(;0>(D=X.indexOf(`
`))&&N<I&&U<y.byteLength;)H+=X,N+=X.length,U+=128,X=String.fromCharCode.apply(null,new Uint16Array(y.subarray(U,U+128)));return-1<D?(R!==!1&&(y.pos+=N+D+1),H+X.slice(0,D)):!1},d=function(y){let I=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,X;for((y.pos>=y.byteLength||!(H=u(y)))&&a(1,"no header found"),(X=H.match(I))||a(3,"bad initial token"),N.valid|=1,N.programtype=X[1],N.string+=H+`
`;H=u(y),H!==!1;){if(N.string+=H+`
`,H.charAt(0)==="#"){N.comments+=H+`
`;continue}if((X=H.match(R))&&(N.gamma=parseFloat(X[1])),(X=H.match(L))&&(N.exposure=parseFloat(X[1])),(X=H.match(U))&&(N.valid|=2,N.format=X[1]),(X=H.match(D))&&(N.valid|=4,N.height=parseInt(X[1],10),N.width=parseInt(X[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||a(3,"missing format specifier"),N.valid&4||a(3,"missing image size specifier"),N},f=function(y,I,R){let L=I;if(L<8||L>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);L!==(y[2]<<8|y[3])&&a(3,"wrong scanline width");let U=new Uint8Array(4*I*R);U.length||a(4,"unable to allocate buffer space");let D=0,N=0,H=4*L,X=new Uint8Array(4),G=new Uint8Array(H),ne=R;for(;ne>0&&N<y.byteLength;){N+4>y.byteLength&&a(1),X[0]=y[N++],X[1]=y[N++],X[2]=y[N++],X[3]=y[N++],(X[0]!=2||X[1]!=2||(X[2]<<8|X[3])!=L)&&a(3,"bad rgbe scanline format");let q=0,J;for(;q<H&&N<y.byteLength;){J=y[N++];let me=J>128;if(me&&(J-=128),(J===0||q+J>H)&&a(3,"bad scanline data"),me){let Ge=y[N++];for(let j=0;j<J;j++)G[q++]=Ge}else G.set(y.subarray(N,N+J),q),q+=J,N+=J}let de=L;for(let me=0;me<de;me++){let Ge=0;U[D]=G[me+Ge],Ge+=L,U[D+1]=G[me+Ge],Ge+=L,U[D+2]=G[me+Ge],Ge+=L,U[D+3]=G[me+Ge],D+=4}ne--}return U},m=function(y,I,R,L){let U=y[I+3],D=Math.pow(2,U-128)/255;R[L+0]=y[I+0]*D,R[L+1]=y[I+1]*D,R[L+2]=y[I+2]*D,R[L+3]=1},g=function(y,I,R,L){let U=y[I+3],D=Math.pow(2,U-128)/255;R[L+0]=Ps.toHalfFloat(Math.min(y[I+0]*D,65504)),R[L+1]=Ps.toHalfFloat(Math.min(y[I+1]*D,65504)),R[L+2]=Ps.toHalfFloat(Math.min(y[I+2]*D,65504)),R[L+3]=Ps.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let x=d(p),v=x.width,T=x.height,M=f(p.subarray(p.pos),v,T),S,b,_;switch(this.type){case pn:_=M.length/4;let y=new Float32Array(_*4);for(let R=0;R<_;R++)m(M,R*4,y,R*4);S=y,b=pn;break;case Mn:_=M.length/4;let I=new Uint16Array(_*4);for(let R=0;R<_;R++)g(M,R*4,I,R*4);S=I,b=Mn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:T,data:S,header:x.string,gamma:x.gamma,exposure:x.exposure,type:b,colorSpace:dn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var F=(i=0,e=0,t=0)=>new z(i,e,t),ct=(i,e,t)=>i<e?e:i>t?t:i,De=(i,e,t)=>i+(e-i)*t,Et=(i,e,t)=>(t=ct((t-i)/(e-i),0,1),t*t*(3-2*t)),Ta=7,xe=()=>{Ta|=0,Ta=Ta+1831565813|0;let i=Math.imul(Ta^Ta>>>15,1|Ta);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},A=(i,e)=>i+(e-i)*xe(),ph=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Gt=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r);return De(De(ph(t,n),ph(t+1,n),a),De(ph(t,n+1),ph(t+1,n+1),a),l)},wi=(i,e,t=4)=>{let n=0,s=.5;for(let r=0;r<t;r++)n+=s*Gt(i,e),i=i*2.03+7.1,e=e*2.03+3.7,s*=.5;return n},zM=23,Ea=[[-9,-30,3.6],[7,-47,4.2],[-3,-66,3.4],[19,-60,4],[-24,-52,3.8],[26,-33,3.2],[-40,-70,4],[38,-78,4.2],[-15,-84,3.2],[12,-82,3],[-4,-127,4.6],[9,-131,5.2],[-17,-126,3.6],[18,-127,3.4],[-24,-141,4.4],[15,-141,3.6],[38,-134,4.8],[-40,-130,5],[-13,-167,4.8],[4,-172,5.4],[-32,-176,5],[13,-181,4.4],[33,-172,5.2],[-6,-187,4.6],[-25,-193,4.4],[6,-198,4],[29,-199,4.6],[-41,-160,4.6],[42,-152,4],[-14,-201,3.2],[17,-164,3],[-3,-214,2.6],[28,-231,3.4],[-31,-228,3.2],[2,-237,3.6]].map(i=>({x:i[0],z:i[1],r:i[2]})),Bn=i=>110+3*Math.sin(i*.055+1)+5*(wi(i*.05+11,2.5,3)-.45)+1.2*Gt(i*.33,6.1),Qm=(i,e)=>{let t=1-Math.abs(2*Gt(i,e)-1);return t*t};function ko(i,e){return Bn(i)-.5+e*.115-1.9*Qm(i*.13+3,e*.05+8)-.9*Qm(i*.37,e*.11+4)-.55*Gt(i*.1+e*.02,e*1.15+.9*Gt(i*.16,e*.2))-.5*wi(i*.9+2,e*.95,3)}var wa=[[0,-151,7.6,6.4,2.2],[-31,-160,7,6,2],[28,-152,5.6,5.6,1.6],[-20,-179,2.2,2,1],[20,-197,2.2,2,1],[-17,-241,4.6,6.2,2],[19,-247,4.6,6.2,2]],gh=[[[-31,-121.5],[-29,-127],[-22,-131],[-20,-137],[-12.5,-141],[-12.5,-152],[-9.5,-161],[0,-162.5],[10,-161],[14,-168],[22,-171],[24,-180],[17,-187],[18,-193]],[[30,-121.5],[28,-128],[32,-134],[27,-140],[28,-145]],[[-9.5,-161],[-19,-165],[-21,-174]]],BM=(i,e,t)=>{let n=99;for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[l,o]=t[s+1],c=l-r,h=o-a,u=ct(((i-r)*c+(e-a)*h)/(c*c+h*h),0,1),d=(i-r-c*u)**2+(e-a-h*u)**2;d<n&&(n=d)}return Math.sqrt(n)},Ar=(i,e)=>{if(e>-119||e<-197||i<-36||i>36)return 99;let t=99;for(let n of gh)t=Math.min(t,BM(i,e,n));return t},eg=(i,e)=>zM+3.6+.012*(e-115)+3.4*(wi(i*.028+4,e*.026,3)-.45)+.5*(wi(i*.15,e*.15,3)-.45),Ho=wa.map(i=>eg(i[0],-i[1])+.15);function tg(i,e){let t=-e,n;t<0?n=t*.045:n=2.1*Math.pow(ct(t/95,0,1),1.15);let s=t+3*Math.sin(i*.05)+2*Gt(i*.07,3.3);if(n+=2*Et(95,101,s)-.35*Et(102,106,s),n+=(wi(i*.11,e*.05,3)-.44)*.55*Et(-4,16,t)*(1-.4*Et(80,100,t))+(Gt(i*.9,e*.9)-.5)*.07*Et(0,10,t),t>101){let r=Bn(i);n+=1.9*Gt(i*.16,7.7)*Et(r-6,r,t)+.9*Gt(i*.5,e*.5)*Et(r-5,r,t);let a=Et(r+1.6,r+3.4,t);if(a>0){let l=eg(i,t),o=Et(r+10,r+2.5,t);l-=o*(1.1*Gt(i*.22,1.3)+.2);for(let h=0;h<wa.length;h++){let u=wa[h],d=Math.max(Math.abs(i-u[0])-u[2],Math.abs(e-u[1])-u[3]);d<u[4]&&(l=De(Ho[h],l,Et(0,u[4],d)))}for(let h of[-1,1]){let u=Math.hypot((i-h*9.6)/2.6,(e+151)/6);u<1&&(l+=2.3*(1-u*u))}l-=1.1*Et(3.6,1.6,Math.abs(t-214.5))*Et(56,50,Math.abs(i));let c=Ar(i,e);c<2.6&&(l-=1.62*(1-Et(.72,1.15,c)),l+=.42*Math.exp(-((c-1.75)**2)*3.2)*(.7+.6*Gt(i*.7,e*.7))),n=De(n,l,a)}}for(let r of Ea){let a=Math.hypot(i-r.x,e-r.z)/r.r;if(a<1.7){let l=r.z<-115&&Ar(i,e)<2?0:1;n+=a<1?-(1-a*a)*r.r*(r.z<-115?.34:.27)*l:0,n+=Math.exp(-((a-1.08)**2)*22)*r.r*.1*l}}return n}var ng=-76,ig=-290,mh=.4,Er=381,Yd=756,wr=null;function sg(){wr=new Float32Array(Er*Yd);for(let i=0;i<Yd;i++)for(let e=0;e<Er;e++)wr[i*Er+e]=tg(ng+e*mh,ig+i*mh)}function Pe(i,e){if(wr){let t=(i-ng)/mh,n=(e-ig)/mh;if(t>=0&&n>=0&&t<Er-1.001&&n<Yd-1.001){let s=t|0,r=n|0,a=t-s,l=n-r,o=r*Er+s;return(wr[o]*(1-a)+wr[o+1]*a)*(1-l)+(wr[o+Er]*(1-a)+wr[o+Er+1]*a)*l}}return tg(i,e)}var Rr=(i,e,t=.4)=>F(Pe(i-t,e)-Pe(i+t,e),2*t,Pe(i,e-t)-Pe(i,e+t)).normalize(),_t={};function Ln(i,e,t={}){return new At({map:_t[i+"_d"],normalMap:_t[i+"_n"],roughnessMap:_t[i+"_r"]||null,roughness:1,metalness:0,...t})}var si=(i,e,t)=>(i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,${e})*vec3(${t});`)},i);function Kd(i,e=1){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*2);for(let r=0;r<t.count;r+=3){let a=Math.abs(n.getX(r)),l=Math.abs(n.getY(r)),o=Math.abs(n.getZ(r));for(let c=r;c<r+3;c++){let h=t.getX(c),u=t.getY(c),d=t.getZ(c),f=a>l&&a>o?[d,u]:l>o?[h,d]:[h,u];s[c*2]=f[0]*e,s[c*2+1]=f[1]*e}}return i.setAttribute("uv",new Wt(s,2)),i}function ae(i,e,t,n=0,s=0,r=0,a=0,l=0,o=0){let c=new Fi(i,e,t);return c.applyMatrix4(new Ze().compose(F(n,s,r),new nt().setFromEuler(new $t(a,l,o)),F(1,1,1))),c}var Ot=(i,e)=>{i=i.map(n=>{n=n.index?n.toNonIndexed():n;for(let s in n.attributes)s!=="position"&&s!=="normal"&&s!=="uv"&&n.deleteAttribute(s);return n});let t=lh(i);return e?Kd(t,e):t};function Xd(i,e){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(e*e*4*i.length);i.forEach((a,l)=>{n.drawImage(_t[a].image,0,0,e,e),s.set(n.getImageData(0,0,e,e).data,l*e*e*4)});let r=new sr(s,e,e,i.length);return r.format=In,r.wrapS=r.wrapT=Qn,r.minFilter=zn,r.magFilter=Rt,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function kM(){let t=document.createElement("canvas");t.width=576,t.height=1248;let n=t.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,576,1248),n.globalCompositeOperation="lighter";let s=o=>(o+72)*4,r=o=>(12-o)*4,a=(o,c,h,u,d=1,f=1)=>{n.save(),n.translate(s(o),r(c)),n.scale(1,f);let m=n.createRadialGradient(0,0,0,0,0,h*4);m.addColorStop(0,`rgba(${u},${d})`),m.addColorStop(.45,`rgba(${u},${d*.85})`),m.addColorStop(1,`rgba(${u},0)`),n.fillStyle=m,n.fillRect(-h*4,-h*4,h*8,h*8),n.restore()};for(let o of Ea)a(o.x,o.z,o.r*1.75,"255,0,0",.95),o.z<-115&&a(o.x,o.z,o.r*2.3,"0,255,0",.95);n.lineCap=n.lineJoin="round";for(let o of gh)for(let[c,h]of[[22,.35],[14,.6],[8,.9]])n.strokeStyle=`rgba(0,255,0,${h})`,n.lineWidth=c,n.beginPath(),o.forEach((u,d)=>d?n.lineTo(s(u[0]),r(u[1])):n.moveTo(s(u[0]),r(u[1]))),n.stroke();n.strokeStyle="rgba(0,255,0,.55)",n.lineWidth=15,n.beginPath(),n.moveTo(0,r(-214.5)),n.lineTo(576,r(-214.5)),n.stroke(),n.lineWidth=11,n.beginPath(),[[-3.5,-205],[-3.5,-214],[10,-216],[10,-224],[3,-232],[-12,-236]].forEach((o,c)=>c?n.lineTo(s(o[0]),r(o[1])):n.moveTo(s(o[0]),r(o[1]))),n.stroke(),n.beginPath(),n.moveTo(s(3),r(-232)),n.lineTo(s(15),r(-241)),n.stroke();for(let o of wa)a(o[0],o[1],Math.max(o[2],o[3])*1.9,"0,255,0",.9);for(let o=0;o<46;o++)a(A(-50,50),A(-262,-118),A(2,6),"0,255,0",A(.2,.5));let l=new Rs(t);return l.flipY=!1,l.anisotropy=4,l}var Cr=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}`;function rg(i,e){let t=e?270:170,n=[],s=(g,p,x)=>{for(let v=g;v>p;v-=x)n.push(v)};s(70,-34,e?.8:1.4),s(-34,-100,e?.6:1.1),s(-100,-119,e?.45:.8),s(-119,-200,e?.48:.8),s(-200,-268,e?.8:1.3),s(-268,-420,6);let r=[];for(let g=0;g<=t;g++){let p=g/t*2-1;r.push(Math.sign(p)*(Math.abs(p)*56+Math.pow(Math.abs(p),5)*190))}let a=new Float32Array(r.length*n.length*3),l=[],o=0;for(let g of n)for(let p of r)a[o++]=p,a[o++]=Pe(p,g),a[o++]=g;let c=r.length;for(let g=0;g<n.length-1;g++)for(let p=0;p<c-1;p++){let x=g*c+p;l.push(x,x+1,x+c,x+1,x+c+1,x+c)}let h=new Ft;h.setAttribute("position",new Wt(a,3)),h.setIndex(l),h.computeVertexNormals();let u=new At({roughness:1,metalness:0,normalMap:_t.sand_n});h.setAttribute("uv",new Wt(new Float32Array(a.length/3*2),2));let d=e?1024:512,f=["sand","wet","peb","grass","cliff","mud"];i.tD={value:Xd(f.map(g=>g+"_d"),d)},i.tN={value:Xd(f.map(g=>g+"_n"),d)},i.tR={value:Xd(f.map(g=>g+"_r"),d/2)},i.tM={value:kM()},u.onBeforeCompile=g=>{Object.assign(g.uniforms,i),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vWn=normal;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW;varying vec3 vWn;precision highp sampler2DArray;uniform sampler2DArray tD,tN,tR;uniform float uT;uniform sampler2D tM;${Cr}
      vec4 gW;float gC,gWet,gPud,gScorch;vec2 gA,gB;float gM;vec3 gG;float gR;
      vec3 td(float l,vec2 a,vec2 b,float m){vec3 c=mix(texture(tD,vec3(a,l)).rgb,texture(tD,vec3(b,l)).rgb,m);return pow(c,vec3(2.2));}
      vec3 tn(float l,vec2 a,vec2 b,float m){return mix(texture(tN,vec3(a,l)).rgb,texture(tN,vec3(b,l)).rgb,m);}`).replace("#include <map_fragment>",`
      vec2 p=vW.xz;float d=-p.y;float n1=fb(p*.09),n2=vn(p*.6),n3=fb(p*.35+9.);gM=smoothstep(.35,.65,vn(p*.23));gA=p*.30;gB=mat2(.8,.6,-.6,.8)*p*.19+.37;
      float w=d+3.*sin(p.x*.05)+2.*n1;float slope=1.-normalize(vWn).y;
      float peb=smoothstep(92.,97.,w+n3*5.)*(1.-smoothstep(103.,109.,w+n3*6.));peb=max(peb,smoothstep(.60,.68,n3)*.8*smoothstep(12.,30.,d)*(1.-smoothstep(100.,104.,d)));
      float top=vW.y>14.?1.:0.;float gr=top;float cl=smoothstep(.36,.50,slope+n3*.14)*step(103.,d)*(1.-top);
      gWet=1.-smoothstep(26.,88.,d+n1*30.-12.);
      gPud=smoothstep(.50,.56,fb(vec2(p.x*.10,p.y*.045)+3.))*(1.-smoothstep(38.,72.,d))*smoothstep(-2.,6.,d)*(1.-peb);
      vec3 mk=texture2D(tM,vec2((p.x+72.)/144.,(12.-p.y)/312.)).rgb;gScorch=smoothstep(.12,.75,mk.r*1.15+n3*.35-.2);float mud=top*smoothstep(.30,.62,mk.g+(n3-.5)*.55+smoothstep(.20,.42,slope)*.8);
      vec3 cs=mix(td(0.,gA,gB,gM)*1.18,td(1.,gA*.8,gB*.9,gM)*vec3(1.12,1.06,1.0),clamp(gWet*.75+.25*smoothstep(.45,.6,n1),0.,1.));
      vec3 cp=td(2.,p*.42,gB*2.2,gM)*vec3(.66,.66,.65);vec3 cg=td(3.,gA*1.1,gB,gM);cg=mix(vec3(dot(cg,vec3(.3,.6,.1))),cg,.75)*vec3(.82,1.22,.72);
      vec2 cu=vec2(p.x+p.y*.4,vW.y*1.3)*.11;vec3 cc=pow(texture(tD,vec3(cu,4.)).rgb,vec3(2.2));cc=mix(vec3(dot(cc,vec3(.3,.6,.1))),cc,.22)*vec3(.62,.58,.47);
      cg*=.55+.9*fb(p*.16+20.);
      vec3 cm=td(5.,gA*1.25,gB*1.1,gM)*vec3(1.55,1.34,1.05);cg=mix(cg,cm,mud);
      vec3 c=mix(cs,cp,peb);c=mix(c,cg,gr);c=mix(c,cc,cl);
      vec3 q=mix(tn(0.,gA,gB,gM),tn(1.,gA*.8,gB*.9,gM),gWet);q=mix(q,tn(2.,p*.42,gB*2.2,gM),peb);q=mix(q,mix(tn(3.,gA*1.1,gB,gM),tn(5.,gA*1.25,gB*1.1,gM),mud),gr);q=mix(q,texture(tN,vec3(cu,4.)).rgb,cl);
      // \uBB3C\uACB0 \uC790\uAD6D
      float rp=sin((p.y+2.2*n1*2.+.25*sin(p.x*1.3))*9.);q.y+=rp*.055*smoothstep(.35,.6,n1)*(1.-peb)*(1.-gr)*smoothstep(6.,20.,d);
      gR=mix(.95,.60,gWet);gR=mix(gR,.75,peb);gR=mix(gR,mix(.96,.74,mud),gr);{float l_=dot(c,vec3(.3,.6,.1));float bl_=smoothstep(.30,.62,fb(p*vec2(.05,.13)+7.));vec3 dry=vec3(1.20,.98,.72),dmp=vec3(1.10,.86,.62);vec3 sc_=mix(vec3(l_),c,.55)*mix(dry,dmp,gWet);sc_=pow(max(sc_,0.),vec3(1.18))*1.22;sc_*=mix(1.04,.60,bl_*.75);
      // \uBC1C\uC790\uAD6D\uACFC \uB04C\uB9B0 \uC790\uAD6D
      vec2 f_=p*vec2(1.5,1.15);vec2 fi=floor(f_),ff=fract(f_)-.5;float hh=h21(fi+3.);vec2 of=vec2(hh-.5,h21(fi+9.)-.5)*.5;float ft=1.-smoothstep(.10,.24,length((ff-of)*vec2(1.7,1.)));ft*=step(.45,hh)*smoothstep(.44,.56,fb(p*.12+31.))*(1.-peb)*(1.-gr);sc_*=1.-.42*ft;q.xy+=(ff-of)*ft*.9;
      c=mix(mix(sc_,c*vec3(1.04,.97,.86),peb),c,max(gr,cl));c*=mix(1.,.66,gWet*(1.-gr)*(1.-gPud*.3));}
      float swash=smoothstep(3.5,-1.,d+1.4*sin(uT*.55+p.x*.03)+n1*2.);gPud=max(gPud,swash*.9);
      c=mix(c,c*vec3(.42,.40,.38),gScorch*.75);gPud*=1.-gScorch*.6;
      c*=mix(1.,.50,gPud);gR=mix(gR,.13,gPud);q=mix(q,vec3(.5,.5,1.),gPud*.93);c*=.86+.3*n1;gG=q*2.-1.;
      c*=mix(vec3(.88,.86,.83),vec3(1.),gr);c*=1.-gr*.62*smoothstep(.50,.60,fb(p*.21+40.))*smoothstep(112.,124.,d);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","vec3 wn=normalize(vWn);vec3 tt=normalize(vec3(1,0,0)-wn*wn.x),bb=normalize(cross(tt,wn));wn=normalize(tt*gG.x*1.25+bb*-gG.y*1.25+wn*max(gG.z,.2));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);")};let m=new at(h,u);return m.receiveShadow=!0,m}function ag(i){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=new Float32Array(256*256),a=[];for(let p=0;p<46;p++){let x=1+Math.floor(Math.pow(xe(),1.6)*26),v=xe()*6.28;a.push([Math.round(Math.cos(v)*x),Math.round(Math.sin(v)*x),xe()*6.28,1/Math.pow(x,1.05)])}for(let p=0;p<256;p++)for(let x=0;x<256;x++){let v=0;for(let T of a){let M=Math.sin((x*T[0]+p*T[1])/256*6.28318+T[2]);v+=T[3]*(1-Math.abs(M))*1.6}r[p*256+x]=v}for(let p=0;p<256;p++)for(let x=0;x<256;x++){let v=r[p*256+(x+1)%256]-r[p*256+(x+256-1)%256],T=r[(p+1)%256*256+x]-r[(p+256-1)%256*256+x],M=F(-v*3,-T*3,1).normalize(),S=(p*256+x)*4;s.data[S]=M.x*127+128,s.data[S+1]=M.y*127+128,s.data[S+2]=M.z*127+128,s.data[S+3]=255}n.putImageData(s,0,0);let l=new Rs(t);l.wrapS=l.wrapT=Qn,l.anisotropy=8,l.generateMipmaps=!0,i.tW={value:l},i.uB={value:Array.from({length:8},()=>new z(0,9999,0))};let o=[],c=[];for(let p=-6;p<30;p+=.7)o.push(p);for(let p=30;p<180;p+=1.6)o.push(p);for(let p=180;p<2600;p*=1.12)o.push(p);for(let p=0;p<=150;p++){let x=p/75-1;c.push(Math.sign(x)*(Math.abs(x)*70+Math.pow(Math.abs(x),4)*2400))}let h=[],u=[];for(let p of o)for(let x of c)h.push(x,0,p);let d=c.length;for(let p=0;p<o.length-1;p++)for(let x=0;x<d-1;x++){let v=p*d+x;u.push(v,v+d,v+1,v+1,v+d,v+d+1)}let f=new Ft;f.setAttribute("position",new ft(h,3)),f.setIndex(u),f.computeVertexNormals(),f.setAttribute("uv",new ft(new Float32Array(h.length/3*2),2));let m=new At({color:1845802,roughness:.12,metalness:0,transparent:!0,normalMap:l,envMapIntensity:1.15});m.onBeforeCompile=p=>{Object.assign(p.uniforms,i);let x=`uniform float uT;
    vec3 wave(vec2 p,out vec2 gd){float a=smoothstep(-4.,26.,p.y)*.9+.1;float t=uT;float h=0.;gd=vec2(0.);vec4 A[5];A[0]=vec4(.05,-.16,1.0,.34);A[1]=vec4(-.09,-.27,1.35,.20);A[2]=vec4(.31,-.33,1.8,.10);A[3]=vec4(-.42,-.21,2.0,.08);A[4]=vec4(.12,-.75,2.7,.05);
      for(int i=0;i<5;i++){float f=dot(A[i].xy,p)*-1.+t*A[i].z;float q=sin(f);h+=A[i].w*q*a;gd+=A[i].w*a*cos(f)*-A[i].xy;}
      return vec3(0.,h,0.);}`;p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vH;`+x).replace("#include <begin_vertex>","vec2 gd;vec3 wo=wave(position.xz,gd);vec3 transformed=position+wo;vW=transformed;vH=wo.y;"),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vH;uniform sampler2D tW;uniform vec3 uB[8];`+x+Cr).replace("#include <map_fragment>",`vec2 p=vW.xz;for(int i=0;i<8;i++){vec2 q=p-uB[i].xy;float s_=sin(uB[i].z),c_=cos(uB[i].z);q=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y);if(abs(q.x)<1.58&&abs(q.y)<5.12)discard;}float dep=p.y*.045+vW.y;float fo=fb(p*.8+vec2(uT*.12,-uT*.3)),fd=fb(p*2.6-vec2(0.,uT*.35));
      float lace=smoothstep(.42,.62,fo*.55+fd*.5);float ph=fract((p.y+3.*vn(p*.06)+uT*1.7)/13.);float br=smoothstep(26.,4.,p.y)*smoothstep(.55,.98,ph)*(1.-smoothstep(.985,1.,ph));
      float edge=smoothstep(.34,.0,dep);float cap=smoothstep(.34,.62,vH)*smoothstep(8.,40.,p.y);float foam=clamp(br*1.1*lace+edge*lace*1.0+cap*smoothstep(.5,.75,fd)*.45*smoothstep(160.,40.,length(p-cameraPosition.xz))+smoothstep(16.,0.,p.y)*smoothstep(.5,.7,fd)*.3,0.,1.);
      diffuseColor.rgb=mix(mix(vec3(.034,.042,.040),vec3(.10,.095,.07),smoothstep(28.,2.,p.y)),vec3(.44,.46,.45),foam);diffuseColor.a=clamp(smoothstep(.0,.55,dep)*.93+foam,0.,1.)*smoothstep(-.02,.05,dep+.03);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.10+.12*smoothstep(20.,260.,length(p-cameraPosition.xz)),.8,foam);").replace("#include <normal_fragment_maps>",`vec2 gd;wave(p,gd);float ds=length(p-cameraPosition.xz);vec3 a1=texture2D(tW,p*.11+uT*vec2(.012,-.02)).xyz*2.-1.,a2=texture2D(tW,p*.037-uT*vec2(.006,.011)).xyz*2.-1.,a3=texture2D(tW,p*.31+uT*vec2(-.03,-.04)).xyz*2.-1.;vec2 dn=(a1.xy*.55+a2.xy*.6+a3.xy*.35*smoothstep(50.,5.,ds))*mix(.62,.28,smoothstep(20.,300.,ds));
      vec3 wn=normalize(vec3(-gd.x+dn.x,1.,-gd.y+dn.y));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)};let g=new at(f,m);return g.receiveShadow=!0,g.renderOrder=2,g}function Go(i,e,t){let n=Et(-4,26,e)*.9+.1,s=[[.05,-.16,1,.34],[-.09,-.27,1.35,.2],[.31,-.33,1.8,.1],[-.42,-.21,2,.08],[.12,-.75,2.7,.05]],r=0;for(let a of s)r+=a[3]*Math.sin(-(a[0]*i+a[1]*e)+t*a[2])*n;return r}function og(){let i=new Yt,e=Ln("hull",1,{color:12172728,roughness:.75});e.onBeforeCompile=g=>{g.fragmentShader=g.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(l_),diffuseColor.rgb,.12)*vec3(1.45,1.52,1.55);`)};let t=Ln("wood",1,{color:10130566}),n=new At({color:2369322,roughness:.55,metalness:.7}),s=[],r=[],a=[],l=10.4,o=1.62;for(let g of[-1,1]){s.push(ae(.07,1.55,l-.2,g*o,1.02,.1)),s.push(ae(.06,.8,l-1.2,g*(o-.13),-.02,.4,0,0,g*.38)),s.push(ae(.2,.07,l-.1,g*(o+.02),1.82,.1)),s.push(ae(.09,.1,l-.4,g*(o+.05),1.25,.1)),s.push(ae(.09,.1,l-.4,g*(o+.05),.62,.1));for(let p=0;p<11;p++)a.push(ae(.07,1.5,.09,g*(o-.07),1.03,-4.7+p*.92));for(let p=0;p<3;p++)a.push(ae(.05,.12,l-.8,g*(o-.06),.55+p*.42,.1));s.push(ae(.1,1.75,.22,g*(o-.02),1,-l/2+.12))}a.push(ae(3.1,.08,l-.6,0,.22,0));for(let g=0;g<22;g++)a.push(ae(3.05,.02,.05,0,.27,-4.8+g*.45));s.push(ae(3.2,1.6,.08,0,1,l/2-.1),ae(3.2,.08,2,0,1.35,4.2),ae(1.1,.75,1.2,.75,1.75,4.2),ae(.5,1.1,.5,-.9,1.6,4));let c=new at(Ot(s,.35),e),h=new at(Ot(a,.6),t);i.add(c,h);let u=[];for(let g of[-1,1]){let p=new ti(.07,.07,.5,12);p.rotateX(Math.PI/2),p.translate(g*.9,2.2,3.4),u.push(p)}i.add(new at(Ot(u),n));let d=new Yt;d.position.set(0,.24,-l/2+.05);let f=[ae(2.95,1.95,.09,0,.98,0)],m=[];for(let g=0;g<4;g++)f.push(ae(.1,1.9,.09,-1.2+g*.8,.98,-.08));for(let g=0;g<7;g++)m.push(ae(2.7,.045,.05,0,.2+g*.28,.07));return f.push(ae(2.95,.12,.11,0,1.92,0),ae(2.95,.1,.11,0,.06,0)),d.add(new at(Ot(f,.35),e),new at(Ot(m,.6),t)),i.add(d),i.traverse(g=>{g.isMesh&&(g.castShadow=g.receiveShadow=!0)}),i.userData.ramp=d,i}function lg(i,e){let t=si(Ln("rust",1,{color:10327438,roughness:.85,metalness:.15}),".45","1.15,1.1,1.05"),n=Ln("wood",1,{color:13024168}),s=[],r=g=>{let p=ae(.14,.018,1.9,0,-.06,0),x=ae(.018,.14,1.9,-.06,0,0),v=ae(.14,.018,1.9,0,.06,0);for(let T of[p,x,v])T.applyQuaternion(g),s.push(T)},a=(g,p,x)=>new nt().setFromEuler(new $t(g,p,x));r(a(.78,0,0)),r(a(-.72,2.09,.35)),r(a(.7,4.19,-.35)),s.push(ae(.3,.3,.02,0,0,.09,0,0,.5),ae(.02,.3,.3,.09,0,0,.4,0,0));let l=Ot(s,1.1),o=[],c=(g,p,x=1.25)=>{o.push([g,p,x]),e.push({x:g,z:p,r:.75*x,h:1.25*x,k:"hedge"})};[[-3.2,-19],[5.5,-24],[-12,-24],[14,-18],[1.6,-37],[-8.5,-43],[11.5,-39],[22,-46],[-19,-38],[-1.8,-55],[6.8,-61],[-12.5,-62],[17,-70],[-27,-66],[30,-58],[-34,-30],[34,-24],[2.8,-76],[-7,-77],[46,-44],[-46,-48],[-52,-20],[56,-26],[-22,-14],[26,-12]].forEach(g=>c(...g));let h=new Mi(l,t,o.length),u=new Ze;o.forEach((g,p)=>{u.compose(F(g[0],Pe(g[0],g[1])+.52*g[2],g[1]),a(A(-.15,.15),xe()*6.28,A(-.15,.15)),F(1,1,1).multiplyScalar(g[2])),h.setMatrixAt(p,u)}),h.castShadow=h.receiveShadow=!0,i.add(h);let d=[],f=(g,p,x)=>{let v=p.clone().sub(g),T=new ti(x*.85,x,v.length(),9,1);T.applyQuaternion(new nt().setFromUnitVectors(F(0,1,0),v.clone().normalize())),T.translate(...g.clone().add(p).multiplyScalar(.5).toArray());let M=T.attributes.uv;for(let S=0;S<M.count;S++)M.setXY(S,M.getX(S)*1.1,M.getY(S)*v.length()*.45);d.push(T)};for(let[g,p]of[[-6,-9],[9,-7],[-17,-6],[20,-9],[-29,-10],[33,-8],[44,-10],[-42,-9],[-15,-32],[17,-30],[-30,-42],[38,-40]]){let x=Pe(g,p);f(F(g,x-.4,p+3.4),F(g+A(-.2,.2),x+2.4,p-1.6),.15),f(F(g-.9,x-.4,p-2),F(g,x+2.2,p-1.2),.12),f(F(g+.9,x-.4,p-2),F(g,x+2.2,p-1.2),.12),e.push({x:g,z:p-1.4,r:.5,h:1.6,k:"log"})}for(let g=0;g<26;g++){let p=A(-62,62),x=A(-16,-2)+(g%2?-22:0),v=Pe(p,x);f(F(p,v-.5,x),F(p+A(-.25,.25),v+A(1.4,2.5),x+A(-.3,.3)),.11)}for(let g=-90;g<90;g+=.36){let p=-(98.6-3*Math.sin(g*.05)-2*Gt(g*.07,3.3));if(Gt(g*.14,8)>.66&&Math.abs(g)>5){let x=Pe(g,p);f(F(g,x-.8,p),F(g+A(-.03,.03),x+A(.45,.95),p+A(-.06,.06)),A(.14,.18))}}let m=new at(Ot(d),n);m.castShadow=m.receiveShadow=!0,i.add(m)}function cg(i){let e=new At({color:2896438,roughness:.9}),t=[],n=(r,a,l,o)=>{let c=[],h=new Cs;h.moveTo(-60,4),h.lineTo(-54,-2),h.lineTo(52,-2),h.lineTo(66,8),h.lineTo(30,5.5),h.lineTo(-40,4.5);let u=new hr(h,{depth:12,bevelEnabled:!1});u.translate(0,0,-6),c.push(u,ae(26,7,9,4,8,0),ae(12,6,8,10,14,0),ae(5,5,6,12,19,0),ae(5,11,5,-8,14,0),ae(5,9,5,-20,12,0),ae(.7,24,.7,8,24,0),ae(.6,18,.6,-14,20,0),ae(9,3.4,7,34,8,0),ae(9,3.4,7,-34,7,0),ae(12,.7,.7,43,9,0,0,0,.2),ae(12,.7,.7,-43,8,0,0,0,-.2));let d=Ot(c);d.scale(l,l,l),d.rotateY(o),d.translate(r,0,a),t.push(d)};n(-330,1050,1.1,.1),n(120,1300,1.35,-.15),n(520,1100,1,.2),n(-760,1350,1.3,.05),n(-90,820,.55,.5),n(330,760,.5,-.4);let s=new at(Ot(t),e);i.add(s)}function xh(i){let e=0;i=i.map(l=>(l=l.index?l.toNonIndexed():l,e+=l.attributes.position.count,l));let t=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e*2),r=0;for(let l of i){let o=l.attributes.position,c=l.attributes.normal;for(let h=0;h<o.count;h++,r++){let u=[o.getX(h),o.getY(h),o.getZ(h)],d=[c.getX(h),c.getY(h),c.getZ(h)];t.set(u,r*3),n.set(d,r*3);let f=Math.abs(d[0]),m=Math.abs(d[1]),g=Math.abs(d[2]);s.set(f>m&&f>g?[u[2],u[1]]:m>g?[u[0],u[2]]:[u[0],u[1]],r*2)}}for(let l=0;l<s.length;l++)s[l]*=.7;let a=new Ft;return a.setAttribute("position",new Wt(t,3)),a.setAttribute("normal",new Wt(n,3)),a.setAttribute("uv",new Wt(s,2)),a}function _h(i,e,t,n,s,r,a={}){let l=[],o=[],c=[],h=(S,b,_=[0,0,0])=>(S.applyMatrix4(new Ze().compose(F(...b),new nt().setFromEuler(new $t(..._)),F(1,1,1))),S),u=(S,b,_,y,I,R)=>h(new ti(S,b,_,y),I,R),d=(S,b)=>{let _=new Cs;S.forEach((I,R)=>R?_.lineTo(I[0],I[1]):_.moveTo(I[0],I[1]));let y=new hr(_,{depth:b,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2});return y.translate(0,0,-b/2),y.rotateY(-Math.PI/2),y};l.push(d([[-2.55,1.12],[-1.6,1.94],[-.6,2.02],[1.5,2],[2.72,1.8],[2.86,1.12]],2.52)),l.push(d([[-2.62,.72],[-2.72,.98],[-2.45,1.2],[2.86,1.2],[2.72,.62],[2.2,.48],[-2.1,.48]],1.58)),l.push(h(new ti(.36,.36,1.6,18),[0,.86,-2.5],[0,0,Math.PI/2]));for(let S of[-1,1])l.push(ae(.6,.03,5.5,S*1,1.22,.1),ae(.5,.03,.55,S*1,1.1,-2.85,.45),ae(.03,.22,5,S*1.31,1.14,.2)),l.push(h(new zi(.24,14,10),[S*.62,1.8,-1.92])),l.push(u(.09,.09,.1,12,[S*.98,1.52,-2.24],[1.2,0,0])),l.push(u(.26,.27,.07,18,[S*.62,2.05,-1.3],[0,0,0])),l.push(ae(.34,.3,.95,S*1.05,1.72,1.35),ae(.05,.05,1.4,S*1.29,1.75,.1),ae(.06,.3,.05,S*.8,1,2.95),u(.1,.1,.75,12,[S*.45,1.22,2.92],[1.35,0,0]));l.push(u(.035,.03,.5,8,[.62,1.8,-2.28],[1.5,0,0]));for(let S=0;S<9;S++)l.push(ae(1.5,.035,.05,0,2.03,.95+S*.13));l.push(ae(1.7,.06,1.35,0,1.99,1.5));{let S=new zi(1,36,22),b=S.attributes.position;for(let I=0;I<b.count;I++){let R=b.getX(I),L=b.getY(I),U=b.getZ(I);L=(H=>Math.sign(H)*Math.pow(Math.abs(H),.62))(L),R*=1+.1*(1-L*L);let N=U>0?1.38:1.06;b.setXYZ(I,R*1.02*(1-.16*Math.max(0,L)),L*.46+(U>.55?.04:0),U*N*(1-.1*Math.max(0,L)))}S.computeVertexNormals();let _=[S];_.push(u(.86,.92,.12,30,[0,-.46,0])),_.push(ae(.92,.52,.26,0,-.02,-1.06),ae(.62,.42,.2,0,-.02,-1.22));let y=a.pit??.06;_.push(u(.125,.15,.5,16,[0,0+.45*y,-1.5],[Math.PI/2+y,0,0]),u(.075,.095,2,18,[0,1.55*y,-2.6],[Math.PI/2+y,0,0]),u(.1,.1,.16,16,[0,2.5*y,-3.6],[Math.PI/2+y,0,0])),_.push(u(.36,.38,.16,22,[.36,.5,.22]),u(.3,.3,.05,18,[-.36,.48,.1])),_.push(h(new ti(.33,.33,.05,20),[.36,.78,.52],[1.35,0,0])),_.push(ae(.06,.22,.06,.1,.55,.55),ae(.09,.12,.8,.1,.7,.3),u(.018,.018,.75,8,[.1,.7,-.4],[Math.PI/2,0,0]),ae(.9,.28,.34,0,0,1.44));for(let I of[-1,1])_.push(ae(.06,.1,.3,I*1,.2,.2));for(let I of _)I.rotateY(a.tur||0),I.rotateZ(a.tilt||0),I.translate(0,2.5,-.15),l.push(I)}for(let S of[-1,1]){let b=S*1.06;for(let R=0;R<3;R++){let L=-1.42+R*1.42;for(let U of[-.34,.34]){c.push(u(.255,.255,.36,22,[b,.33,L+U],[0,0,Math.PI/2])),c.push(u(.1,.12,.44,12,[b,.33,L+U],[0,0,Math.PI/2]));for(let D=0;D<5;D++){let N=D*1.2566;c.push(ae(.4,.13,.035,b,.33+Math.cos(N)*.15,L+U+Math.sin(N)*.15,-N))}}c.push(ae(.26,.34,.34,b,.64,L),ae(.12,.12,.9,b+S*.08,.42,L),u(.09,.09,.34,12,[b,.9,L+.2],[0,0,Math.PI/2]))}c.push(u(.31,.31,.34,22,[b,.74,-2.42],[0,0,Math.PI/2]),u(.33,.33,.1,13,[b-.14,.74,-2.42],[0,0,Math.PI/2]),u(.33,.33,.1,13,[b+.14,.74,-2.42],[0,0,Math.PI/2]),u(.29,.29,.34,20,[b,.6,2.52],[0,0,Math.PI/2]));let _=new ci([[-1.8,.05],[0,.05],[1.8,.05],[2.55,.22],[2.86,.6],[2.55,.93],[1.4,1],[0,1],[-1.4,1.02],[-2.42,1.1],[-2.8,.76],[-2.5,.38]].map(R=>F(0,R[1],R[0])),!0,"centripetal"),y=_.getLength(),I=Math.round(y/.155);for(let R=0;R<I;R++){let L=R/I,U=_.getPointAt(L),D=_.getTangentAt(L),N=Math.atan2(-D.y,D.z);a.broke===S&&U.y>.8&&U.z<.6&&U.z>-2||(c.push(ae(.42,.045,.135,b,U.y,U.z,N)),c.push(ae(.44,.035,.04,b,U.y-Math.cos(N)*.03,U.z,N)),c.push(ae(.05,.1,.06,b,U.y+Math.cos(N)*.05,U.z+Math.sin(N)*.05,N)))}}for(let[S,b,_,y,I,R,L]of[[-.7,1.62,2.98,.7,.36,.34,.1],[.5,1.64,2.98,.5,.42,.36,-.15]])l.push(ae(y,I,R,S,b,_,0,L,0));let f=S=>{let b=S.onBeforeCompile;return S.onBeforeCompile=_=>{b(_),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;float tn_(vec3 p){return .5+.25*(sin(p.x*3.1+sin(p.y*4.3)*1.3)+sin(p.z*2.7+p.y*2.1+sin(p.x*5.)));}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=.82;float so=smoothstep(.28,.75,tn_(vL)+.30*smoothstep(1.4,2.7,vL.y)+.35*smoothstep(-1.6,1.8,vL.z)+.12);float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 ol=vec3(.088,.080,.052)*(.45+l_*2.4);vec3 bu=mix(vec3(.018,.017,.016),diffuseColor.rgb*vec3(.62,.36,.22),smoothstep(.38,.72,l_*2.2+.45*tn_(vL*1.7+2.)-.12));diffuseColor.rgb=mix(ol,bu,so);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.165,.12)*(.6+l_),smoothstep(.95,.15,vL.y+.3*tn_(vL*3.))*.65);")},S},m=f(si(Ln("rust",1,{color:16777215,metalness:.2}),".7","1.,1.,1.")),g=f(si(Ln("rust",1,{color:10064524,metalness:.3}),".5","1.,1.,1.")),p=new Yt;for(let[S,b]of[[l,m],[c,g]]){let _=new at(xh(S),b);_.castShadow=_.receiveShadow=!0,p.add(_)}let x=Rr(t,n,1.6),v=new nt().setFromUnitVectors(F(0,1,0),x).multiply(new nt().setFromAxisAngle(F(0,1,0),s));p.quaternion.copy(v),p.scale.setScalar(1.06),p.position.set(t,Pe(t,n)-.16,n),i.add(p),p.updateMatrixWorld(!0);let T=F(0,0,1).applyQuaternion(v);for(let S of[-1.7,0,1.7])e.push({x:t+T.x*S,z:n+T.z*S,r:1.75,h:2.4,k:"log"});let M=(S,b,_)=>p.localToWorld(F(S,b,_));return r.push({hatch:M(.36,3,.05),eng:M(0,2.05,1.7),low:M(-1.1,1,1.9),x:t,z:n}),p}var HM=(i,e,t,n)=>new $t(i,e,t,n),Us=(i,e,t,n)=>new nt().setFromEuler(HM(i,e,t,n)),Fs=(i,e,t=1)=>new Ze().compose(i,e,typeof t=="number"?F(t,t,t):t),Vo=(i,e,t=[0,0,0],n=1)=>(i.applyMatrix4(Fs(F(...e),Us(...t),n)),i),Dn=(i,e,t,n,s,r)=>Vo(new ti(i,e,t,n),s,r),Hn=(i,e,t,n=1)=>{let s=new at(e,t);return s.castShadow=!!n,s.receiveShadow=!0,i.add(s),s},ms=[],kn=(i,e,t,n,s,r,a=0)=>ms.push([i-t/2,i+t/2,e-n/2,e+n/2,s,r,a]),Wo=(i,e,t,n,s=1)=>{let r=new Mi(e,t,n.length);return n.forEach((a,l)=>r.setMatrixAt(l,a)),r.castShadow=!!s,r.receiveShadow=!0,r.computeBoundingSphere(),i.add(r),r},GM=i=>{let e;return i.scene.updateMatrixWorld(!0),i.scene.traverse(t=>{t.isMesh&&!e&&(e=t.geometry.clone().applyMatrix4(t.matrixWorld))}),e},hg=[];function ug(i){let e=new Ze().makeScale(0,0,0);for(let t of hg)t.XS.forEach((n,s)=>{Math.abs(n-i)<3.4&&t.o.setMatrixAt(s,e)}),t.o.instanceMatrix.needsUpdate=!0}function dg(i,e,t){let n=[];for(let u=-76;u<=76;u+=e?.5:.9)n.push(u);for(let u=76,d=1;u<330;d*=1.18,u+=d)n.push(u),n.unshift(-u-.01);let s=e?64:38,r=[],a=[];for(let u of n){let d=Bn(u),f=Pe(u,-(d-1.2))-1.2,m=Pe(u,-(d+4.6));for(let g=0;g<=s+4;g++){let p=Math.min(1,g/s),x=De(f,m,p),v=ko(u,x-3.4);p>.93&&(v+=(p-.93)*(p-.93)*260),g>s&&(v=d+3.4+(g-s)*.9),r.push(u,g>s?Pe(u,-v)-.02-(g-s)*.12:x-(p>.93?(p-.93)*3*Gt(u*.6,2):0),-v)}}let l=s+5;for(let u=0;u<n.length-1;u++)for(let d=0;d<l-1;d++){let f=u*l+d;a.push(f,f+l,f+1,f+1,f+l,f+l+1)}let o=new Ft;o.setAttribute("position",new ft(r,3)),o.setIndex(a),o.computeVertexNormals(),o.setAttribute("uv",new ft(new Float32Array(r.length/3*2),2));let c=new At({roughness:.93,metalness:0,normalMap:_t.cliff_n});c.onBeforeCompile=u=>{Object.assign(u.uniforms,{tC:{value:_t.cliff_d},tK:{value:_t.cliff_n},tU:{value:_t.mud_d},tS:{value:_t.grass_d}}),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW,vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vWn=normal;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW,vWn;uniform sampler2D tC,tK,tU,tS;`+Cr).replace("#include <map_fragment>",`vec3 n_=normalize(vWn);vec2 a_=vec2(vW.x+vW.z*.35,vW.y)*vec2(.115,.135),b_=vec2(vW.y*.9+3.,vW.x*.8-vW.z*.5+7.)*.21;float k_=smoothstep(.35,.65,fb(vW.xy*.17));
      vec3 c_=mix(texture2D(tC,a_).rgb,texture2D(tC,b_).rgb,.30+.5*k_);float l_=dot(c_,vec3(.3,.6,.1));c_=mix(vec3(l_),c_,.10);
      float bd=fb(vec2(vW.x*.07+1.6*fb(vW.xy*.11),vW.y*.30+.9*fb(vW.xy*.2+5.)));vec3 pale=vec3(1.22,1.13,.98),ochr=vec3(1.05,.90,.70),dk=vec3(.66,.64,.60);c_*=mix(mix(pale,ochr,smoothstep(.40,.64,bd)),dk,smoothstep(.52,.74,fb(vW.xy*vec2(.26,.13)+9.)))*1.30;float crk=fb(vec2(vW.x*1.1+2.*fb(vW.xy*.3),vW.y*.16));c_*=.62+.5*smoothstep(.30,.46,crk);
      vec3 dt_=texture2D(tC,vec2(vW.x+vW.z*.4,vW.y)*.83).rgb;c_*=clamp(.5+dot(dt_,vec3(.333))*4.5,.55,1.5);float cav=fb(vec2(vW.x*.55,vW.y*.22)+3.);c_*=.55+.85*smoothstep(.25,.6,cav);
      float soil=smoothstep(.10,.55,n_.y+.35*(fb(vW.xz*.9)-.5)+smoothstep(22.,26.,vW.y)*.28);vec3 e_=texture2D(tU,vec2(vW.x*.22+vW.z*.05,vW.z*.22+vW.y*.22)).rgb*vec3(1.5,1.28,1.);float gs=smoothstep(.45,.75,n_.y+.5*(fb(vW.xz*.5+4.)-.5)+smoothstep(23.,27.,vW.y)*.25);e_=mix(e_,texture2D(tS,vW.xz*.3).rgb*vec3(.80,1.10,.66),gs*.85);c_=mix(c_,e_,soil*.92);
      float wet=1.-smoothstep(4.5,9.,vW.y+4.*fb(vW.xy*.2));c_*=mix(1.,.62,wet);diffuseColor.rgb=c_;`).replace("#include <normal_fragment_maps>","vec3 q_=mix(texture2D(tK,a_).xyz,texture2D(tK,b_).xyz,.5)*2.-1.;vec3 t_=normalize(vec3(1,0,0)-n_*n_.x),u_=cross(n_,t_);vec3 w_=normalize(t_*q_.x*1.15+u_*q_.y*1.15+n_*max(q_.z,.25));normal=normalize((viewMatrix*vec4(w_,0.)).xyz);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.95,.62,wet);")},c.side=fn,Hn(i,o,c);let h=u=>si(new At({map:_t["rf"+u+"_d"],normalMap:_t["rf"+u+"_n"],roughness:.92,color:16777215}),".30","1.16,1.06,.90");for(let u of[1,2]){let d=[],f=GM(t[u-1]);f.computeBoundingBox();let m=f.boundingBox.getCenter(F());f.translate(-m.x,-m.y,-m.z);let g=[],p=e?34:20;for(let x=0;x<p;x++){let v=x<p*.8?A(-62,62):A(-130,130),T=A(4.5,24),M=A(1.2,2.9)*(u===1?.95:1.45);if(Math.abs(v)<1.2)continue;let S=ko(v,T-3.4);d.push(v),g.push(Fs(F(v,T,-(S+.75*M*(u===1?1:.55))),Us(A(-.12,.18),A(-.45,.45)+0,A(-.25,.25)),F(M*A(.9,1.3),M*A(.8,1.2),M)))}hg.push({o:Wo(i,f,h(u),g),XS:d})}}function fg(i,e){let t=new At({color:3814189,roughness:.7,metalness:.6}),n=[],s=[];for(let[r,a,l,o]of e){let c=Math.hypot(l-r,o-a),h=Math.round(c*9),u=[],d=(l-r)/c,f=(o-a)/c;for(let m=0;m<=h;m++){let g=m/h,p=m*.66,x=De(r,l,g)+Gt(g*c*.3,r)*.7,v=De(a,o,g)+Gt(g*c*.3,a)*.7;u.push(F(x-f*Math.cos(p)*.42,Pe(x,v)+.4+Math.sin(p)*.44,v+d*Math.cos(p)*.42))}n.push(new as(new ci(u),h*2,.01,3));for(let m=0;m<c;m+=2.8){let g=De(r,l,m/c),p=De(a,o,m/c);s.push(ae(.045,1.4,.045,g,Pe(g,p)+.55,p,A(-.14,.14),0,A(-.14,.14)))}}Hn(i,Ot(n),t,0),Hn(i,Ot(s,1),t)}var pg=()=>{let i=Ln("conc",1,{color:16777215});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW,vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vWn=mat3(modelMatrix)*normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW,vWn;`+Cr).replace("#include <map_fragment>",`#include <map_fragment>
    vec2 w_=abs(vWn.y)>.6?vW.xz:vec2(vW.x+vW.z,vW.y);float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 c_=mix(vec3(l_),diffuseColor.rgb,.5)*vec3(1.12,1.06,.94);
    // \uAC70\uD478\uC9D1 \uC904, \uBE57\uBB3C \uC790\uAD6D, \uC774\uB07C, \uD30C\uD3B8 \uC790\uAD6D
    float bd=abs(fract(w_.y*2.2)-.5);c_*=1.-.16*smoothstep(.46,.5,bd)*step(abs(vWn.y),.6);float st=fb(vec2(w_.x*1.4,w_.y*.16));c_*=mix(1.,.55,smoothstep(.45,.72,st)*step(abs(vWn.y),.6));float ms=fb(w_*.55+4.);c_=mix(c_,c_*vec3(.62,.72,.42),smoothstep(.50,.72,ms)*.75);
    vec2 cp=w_*1.15;vec2 ci=floor(cp);vec2 cf=fract(cp)-.5-(vec2(h21(ci),h21(ci+7.))-.5)*.6;float cr=h21(ci+3.);float ch=step(.72,cr)*(1.-smoothstep(.05,.05+.17*cr,length(cf)+.09*(vn(w_*9.)-.5)));c_=mix(c_,c_*.48+.02,ch*.85);diffuseColor.rgb=c_*.92;`)},i};function mg(i,e,t,n,s){let r=Pe(t,n-2)+.05,a=new Yt,l=[ae(8.4,1.25,.9,0,.05,.1),ae(8.6,.9,2.6,0,2.95,-.45),ae(2.4,1.7,.95,-3,1.65,.1),ae(2.4,1.7,.95,3,1.65,.1),ae(1,3.4,5,-3.7,1.2,-2.6),ae(1,3.4,5,3.7,1.2,-2.6),ae(2.9,3.4,.9,-2.75,1.2,-5),ae(2.9,3.4,.9,2.75,1.2,-5),ae(8.6,.55,5.6,0,3.05,-2.8),ae(.45,1.1,1.5,-1.75,1.6,.55,0,.5,0),ae(.45,1.1,1.5,1.75,1.6,.55,0,-.5,0),ae(11,2.6,3,0,-1.4,-.6)];return Hn(a,Ot(l,.22),e),a.position.set(t,r,n),a.rotation.y=s,i.add(a),a.updateMatrixWorld(),kn(t-3.5,n-2.6,1.6,6,r-1,r+3.3),kn(t+3.5,n-2.6,1.6,6,r-1,r+3.3),kn(t-2.75,n-5,2.9,1.1,r-1,r+3.3),kn(t+2.75,n-5,2.9,1.1,r-1,r+3.3),kn(t,n,8.4,1,r-1,r+.7),kn(t,n-2.8,8.6,5.6,r+2.6,r+3.4,1),{g:a,muzzle:a.localToWorld(F(0,1.28,.95)),slot:a.localToWorld(F(0,-.05,-.75))}}var VM=()=>{let i=new Fi(.58,.19,.33,6,3,4),e=i.attributes.position;for(let n=0;n<e.count;n++){let s=e.getX(n)/.29,r=e.getY(n)/.095,a=e.getZ(n)/.165,l=1-.38*Math.pow(Math.abs(s),3.2),o=1-.16*(a*a)*(r*r);e.setXYZ(n,s*.29*(1-.06*r*r),r*.095*l*(1-.22*a*a)+.006*Math.sin(s*9+a*7),a*.165*(1-.3*Math.pow(Math.abs(s),4))*o*(1-.12*r*r))}i.computeVertexNormals();let t=i.attributes.uv;for(let n=0;n<t.count;n++)t.setXY(n,e.getX(n)*2.2,e.getZ(n)*2.2+e.getY(n)*2);return i};function gg(i,e){let t=[];for(let s of e)if(s.r)for(let r=0;r<(s.n||5);r++){let a=s.r,l=Math.round(a*(s.a1-s.a0)/.53);for(let o=0;o<l;o++){let c=s.a0+(o+r%2*.5)/l*(s.a1-s.a0);if(s.gap&&r>s.gap[2]&&c>s.gap[0]&&c<s.gap[1])continue;let h=s.x+Math.sin(c)*a,u=s.z+Math.cos(c)*a;t.push(Fs(F(h,(s.y??Pe(h,u))+.08+r*.165,u),Us(A(-.06,.06),c+A(-.1,.1),A(-.05,.05)),F(A(.95,1.1),A(.9,1.1),A(.95,1.1))))}}else{let r=Math.hypot(s.x1-s.x,s.z1-s.z),a=Math.atan2(-(s.z1-s.z),s.x1-s.x);for(let l=0;l<(s.n||4);l++)for(let o=l%2*.27;o<r;o+=.54){let c=De(s.x,s.x1,o/r),h=De(s.z,s.z1,o/r);t.push(Fs(F(c,Pe(c,h)+.08+l*.165,h),Us(A(-.06,.06),a+A(-.1,.1),A(-.05,.05)),F(A(.95,1.1),A(.9,1.1),A(.95,1.1))))}}let n=si(new At({map:_t.sack_d,normalMap:_t.sack_n,roughness:.95,color:11905164}),".6","1.,.97,.88");Wo(i,VM(),n,t)}function WM(i,e){let t=[],n=[];for(let s of gh)for(let r=0;r<s.length-1;r++){let[a,l]=s[r],[o,c]=s[r+1],h=Math.hypot(o-a,c-l),u=(o-a)/h,d=(c-l)/h,f=Math.atan2(-d,u);for(let m=.2;m<h;m+=.24){let g=a+u*m,p=l+d*m;p<-145&&p>-157.6&&Math.abs(g)<7||n.push(ae(.19,.035,1,g,Pe(g,p)+.05,p,0,f,0))}for(let m of[-1,1])for(let g=.1;g<h;g+=.9){let p=a+u*g-d*m*.8,x=l+d*g+u*m*.8;if(Ar(p,x)<.68)continue;let v=Pe(a+u*g,l+d*g);xe()<.9&&t.push(ae(.085,1.75,.085,p,v+.72,x,A(-.05,.05),f,A(-.05,.05)));for(let T=0;T<4;T++)xe()<.86&&t.push(ae(.95,.25,.028,p+u*.45-d*m*.05,v+.2+T*.3+A(-.03,.03),x+d*.45+u*m*.05,0,f+A(-.02,.02),A(-.035,.035)))}}Hn(i,Ot(t,.55),e),Hn(i,Ot(n,.6),e,0)}function xg(i,e,t,n){let a=Ho[0],l=[];l.push(ae(3.4,4.3,9.6,-4.9,1.85,0),ae(3.4,4.3,9.6,4.9,1.85,0),ae(13.6,1.5,10.6,0,4.55,.2),ae(12.6,.5,9.4,0,5.45,0),ae(3.3,4.3,1.5,-2.3+-.2,1.85,-4.6),ae(3.3,4.3,1.5,2.5,1.85,-4.6),ae(6.6,1.05,1.3,0,.15,4.2),ae(6.6,.5,1.7,0,3.65,4.1),ae(13.8,.22,11,0,-.16,0),ae(.9,3.2,1.7,-3.3,2.1,5.2,0,.45,0),ae(.9,3.2,1.7,3.3,2.1,5.2,0,-.45,0),ae(14.2,.42,.5,0,5.15,5.55),ae(1.6,.9,3,0,2.9,-5.3));let o=Ot(l,.22);o.translate(0,a,-151),Hn(i,o,e),kn(-4.9,-151,3.4,9.6,a-1,a+5.8),kn(4.9,-151,3.4,9.6,a-1,a+5.8),kn(-2.5,-151-4.6,3.3,1.5,a-1,a+5.8),kn(2.5,-151-4.6,3.3,1.5,a-1,a+5.8),kn(0,-151+4.2,6.6,1.3,a-1,a+.7),kn(0,-151+.2,13.6,10.6,a+3.4,a+5.8,1);let c=[],h=(S,b,_)=>{let y=b.clone().sub(S),I=new ti(_*.8,_,y.length(),12,1);I.applyQuaternion(new nt().setFromUnitVectors(F(0,1,0),y.clone().normalize())),I.translate(...S.clone().add(b).multiplyScalar(.5).toArray());let R=I.attributes.uv;for(let L=0;L<R.count;L++)R.setXY(L,R.getX(L)*1.3,R.getY(L)*y.length()*.4);c.push(I)};h(F(.5,a+1.15,-151-2.4),F(-.3,a+1.9,-151+7.4),.17);for(let[S,b]of[[-1,-1.6],[1,-1.6],[-1,1.4],[1,1.4]])c.push(ae(.16,1.4,.16,S*.55+.2,a+.6,-151+b,0,0,-S*.25));c.push(ae(1.5,.16,.16,.2,a+1,-151-1.6),ae(1.5,.16,.16,.1,a+1.2,-151+1.4));let u=wa[2],d=Ho[2];h(F(28.9,d+.6,-149),F(27.2,d+1.5,-157.8+14),.18),h(F(28.8,d+1,-153.2),F(27.4,d+1.45,-143),.17);for(let S of[-1,1])c.push(ae(.16,1.3,.16,28.4+S*.6,d+.5,-151.5,0,0,-S*.3));let f=Ot(c);Hn(i,f,t);let m=-160,g=-31,p=Ho[1],x=[],v=(S,b,_,y,I,R,L=0,U=0,D=0)=>x.push(ae(S,b,_,g+y,p+I,m+R,L,U,D));v(3.2,4,8.6,-4.4,1.7,0,0,0,.03),v(3.2,2.3,5,4.4,.8,-1.6,0,0,-.06),v(11,1.3,5.2,-.8,4,-2.2,0,0,-.16),v(6,1.3,4.6,2.6,1.2,3.4,.42,.3,-.38),v(7,4,1.4,-.6,1.7,-4.2),v(2.4,1.1,1.8,5.6,.3,2.8,.3,.8,.2),v(1.5,.9,1.3,1.2,.3,6.2,.2,1.1,.3),v(1.8,.8,1.2,-3.2,.2,6.6,.1,.4,-.2),v(1.1,.7,.9,7.6,.2,5,.5,.2,.1),Hn(i,Ot(x,.22),e),kn(g-4.4,m,3.4,8.8,p-1,p+4.5),kn(g+4.4,m-1.6,3.4,5.4,p-1,p+2.6),kn(g-.6,m-4.2,7,1.8,p-1,p+4.5),n.push({x:g+2.6,z:m+3.4,r:2.9,h:2.4,k:"rub"});let T=new At({color:3877408,roughness:.8,metalness:.5}),M=[];for(let S=0;S<26;S++){let b=F(g+A(-1,5.5),p+A(1.6,3.9),m+A(.2,1.4));M.push(new as(new ci([b,b.clone().add(F(A(-.2,.3),A(-.3,.2),.5)),b.clone().add(F(A(-.4,.6),A(-.9,.3),A(.7,1.4)))]),6,.014,4))}Hn(i,Ot(M),T);{let b=new mo([[4.6,-.4],[4.6,1.05],[5.5,1.05],[5.9,-.4]].map(y=>new ue(...y)),40).toNonIndexed();b.computeVertexNormals();let _=Kd(b,.22);_.translate(28,d,-152),Hn(i,_,e);for(let y=0;y<26;y++){let I=y/26*6.283;Math.abs(I-Math.PI)<.42||n.push({x:28+Math.sin(I)*5.05,z:-152+Math.cos(I)*5.05,r:.62,h:1.1,k:"ring",y:d})}}WM(i,t)}function _g(i,e,t,n,s){let r=new Yt,a=[],l=[];a.push(Dn(.135,.19,4.6,20,[0,1.62,3],[Math.PI/2-.1,0,0]),Dn(.215,.235,1.7,20,[0,1.34,0],[Math.PI/2-.1,0,0]),Dn(.165,.155,.22,20,[0,1.85,5.25],[Math.PI/2-.1,0,0]),ae(.52,.34,2.5,0,1.02,.45,-.1),Dn(.11,.11,2.3,14,[-.14,1.68,.55],[Math.PI/2-.1,0,0]),Dn(.11,.11,2.3,14,[.14,1.68,.55],[Math.PI/2-.1,0,0]),ae(.46,.5,.42,0,1.25,-1,-.1));for(let f of[-1,1]){a.push(ae(.1,.95,1.15,f*.42,1.02,.1),ae(.24,.3,4.3,f*.95,.52,-2.6,-.06,f*-.28),ae(.55,.5,.1,f*1.55,.35,-4.65,.2,f*-.28),ae(.5,.16,.5,f*.72,.66,.15),ae(.06,1.05,1.3,f*.92,1.45,.72,-.16,f*.12)),l.push(Vo(new ur(.43,.14,12,30),[f*1.22,.56,.25],[0,Math.PI/2,0]),Vo(new ur(.43,.14,12,30),[f*1.45,.56,.25],[0,Math.PI/2,0])),a.push(Dn(.33,.33,.34,22,[f*1.33,.56,.25],[0,0,Math.PI/2]),Dn(.13,.15,.5,14,[f*1.33,.56,.25],[0,0,Math.PI/2]));for(let m=0;m<8;m++){let g=m*.785;a.push(ae(.36,.05,.2,f*1.33,.56+Math.cos(g)*.22,.25+Math.sin(g)*.22,-g))}a.push(Vo(new ur(.17,.018,8,22),[f*.6,1.35,-.15],[0,Math.PI/2,0]),Dn(.02,.02,.2,6,[f*.66,1.5,-.15],[0,0,Math.PI/2]))}a.push(Dn(.1,.1,2.5,12,[0,.56,.25],[0,0,Math.PI/2]),ae(.9,.05,.05,0,1.78,.9),ae(.95,.9,.05,0,1.05,.95,-.16));let o={k:{value:0}},c=(f,m)=>{let g=f.onBeforeCompile;return f.onBeforeCompile=p=>{g(p),p.uniforms.uK=o.k,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform float uK;`+Cr).replace("#include <roughnessmap_fragment>",`float roughnessFactor=.66;float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 dy=vec3(.34,.27,.135),gn=vec3(.105,.125,.058),rb=vec3(.16,.075,.045);float p1=fb(vL.xz*1.5+vL.y*.9),p2=fb(vL.zx*1.3+vL.y*1.1+20.);vec3 c_=mix(dy,gn,smoothstep(.49,.53,p1));c_=mix(c_,rb,smoothstep(.55,.58,p2)*.85);${m?"c_=vec3(.045,.043,.04);":""}c_*=.55+l_*1.9;c_=mix(c_,vec3(.17,.13,.085)*(.5+l_),smoothstep(.75,.1,vL.y+.3*fb(vL.xz*4.))*.7);
      float bu=uK*smoothstep(.25,.6,fb(vL.xz*1.1+vL.y)+uK*.25);c_=mix(c_,mix(vec3(.016),vec3(.20,.085,.04),smoothstep(.45,.7,l_*1.4+fb(vL.xy*4.)*.5))*1.,bu);diffuseColor.rgb=c_;`)},f},h=new at(xh(a),c(si(Ln("rust",1,{color:16777215,metalness:.25}),".6","1.,1.,1."))),u=new at(xh(l),c(si(Ln("rust",1,{color:16777215,metalness:0}),".3","1.,1.,1."),1));for(let f of[h,u])f.castShadow=f.receiveShadow=!0,r.add(f);r.scale.setScalar(1.12),r.position.set(e,Pe(e,t)-.05,t),r.rotation.y=n,i.add(r),r.updateMatrixWorld(!0);let d=(f,m,g)=>r.localToWorld(F(f,m,g));for(let f of[-.2,1]){let m=d(0,0,f);s.push({x:m.x,z:m.z,r:1.5,h:1.7,k:"gun"})}for(let f of[-1,1]){let m=d(f*1.2,0,-3.2);s.push({x:m.x,z:m.z,r:.55,h:.7,k:"gun"})}return{g:r,U:o,x:e,z:t,breech:d(0,1.35,-1.15),mid:d(0,1.7,.8),base:d(0,.6,0),hit:0}}function vg(i,e,t){let n=[],s=[],r=[];for(let[o,c,h,u,d]of e){let g=new Oi(u,d,22,26);g.rotateX(-Math.PI/2);let p=g.attributes.position,x=g.attributes.uv,v=Math.cos(h),T=Math.sin(h),M=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[0,-.5],[0,.5],[-.5,0],[.5,0],[0,0]].map(S=>[S[0]*u*.92,S[1]*d*.92]);for(let S=0;S<p.count;S++){let b=p.getX(S),_=p.getZ(S),y=9;for(let D of M)y=Math.min(y,Math.hypot(b-D[0],_-D[1]));let I=o+b*v+_*T,R=c-b*T+_*v,L=Math.max(Math.abs(b)/u,Math.abs(_)/d)*2,U=Pe(o,c)+3.35-Math.min(1,y/3)*.55-Et(.93,1,L)*1.2+.12*Gt(b*1.3,_*1.3);if(p.setXYZ(S,I,U,R),x.setXY(S,b*.5,_*.5),xe()<.85){let D=A(.5,1);s.push(Fs(F(I+A(-.3,.3),U+A(-.1,.12),R+A(-.3,.3)),Us(A(-.9,-.3)*(xe()<.5?1:-1),xe()*6.28,A(-.6,.6)),D))}}for(let S of M.slice(0,8)){let b=o+S[0]*v+S[1]*T,_=c-S[0]*T+S[1]*v,y=Pe(b,_);r.push(Dn(.05,.06,3.9,8,[b,y+1.5,_],[A(-.06,.06),0,A(-.06,.06)]))}g.computeVertexNormals(),n.push(g)}let a=new At({map:_t.sack_d,normalMap:_t.sack_n,color:7172422,roughness:1,side:fn,alphaTest:.5});a.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+Cr).replace("#include <map_fragment>",`#include <map_fragment>
    vec2 q_=vMapUv*2.;vec2 i_=floor(q_*3.2),f_=fract(q_*3.2);float st=step(.30,abs(f_.x-.5+.35*(h21(i_)-.5))+.0)*0.;float grid=min(abs(fract(q_.x*5.)-.5),abs(fract(q_.y*5.)-.5));float a_=step(grid,.045);float rg=smoothstep(.44,.46,fb(q_*vec2(1.1,2.6)+h21(i_)*.15));diffuseColor.a=max(a_,rg);diffuseColor.rgb*=mix(vec3(.5,.52,.36),mix(vec3(.8,.9,.5),vec3(1.05,.82,.5),step(.5,vn(q_*.8))),rg);`)};let l=Hn(i,Ot(n.map(o=>o)),a);l.customDepthMaterial=new dr({depthPacking:Jc,map:_t.card_d,alphaTest:.5}),Hn(i,Ot(r),Ln("bark",1)),Wo(i,t.g(3),t.m,s,0)}function yg(i){let e=new At({map:_t.card_d,alphaTest:.42,side:fn,roughness:1,color:16777215,envMapIntensity:.55}),t="vec3 transformed=position;vec4 o_=instanceMatrix*vec4(0.,0.,0.,1.);float k_=.035+.05*max(0.,o_.y-27.)*.25;transformed.xy+=k_*vec2(sin(uT*1.9+o_.x*.7+o_.z*.4+position.y*2.),.5*sin(uT*2.7+o_.z))*(position.y+.6);";e.onBeforeCompile=a=>{a.uniforms.uT=i.uT,a.vertexShader=`uniform float uT;varying vec3 vI;attribute vec3 nI;
`+a.vertexShader.replace("#include <begin_vertex>",t+"vI=nI;").replace("#include <defaultnormal_vertex>","vec3 transformedNormal=normalize((viewMatrix*vec4(nI,0.)).xyz);"),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vI;`).replace("#include <map_fragment>","vec4 t_=texture2D(map,vMapUv);float w_=length(fwidth(vMapUv))*1024.;t_.a*=1.+clamp(w_*.12,0.,.9);float l_=dot(t_.rgb,vec3(.3,.6,.1));diffuseColor=vec4(mix(vec3(l_),t_.rgb,1.15)*vec3(.47,.60,.30)*mix(.45,1.12,clamp(vI.y*.55+.45,0.,1.)),t_.a);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <normal_fragment_maps>","")};let n=new dr({depthPacking:Jc,map:_t.card_d,alphaTest:.4}),s=(a,l=1,o=1)=>{let c=new Oi(l,o,1,1),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setX(u,(a+De(.01,.99,h.getX(u)))/4);return c},r=(a,l,o,c=1)=>{if(!o.length)return;let h=l.clone();h.setAttribute("nI",new An(new Float32Array(o.flatMap(d=>d.n.toArray())),3));let u=Wo(a,h,e,o.map(d=>d.m),c);return u.customDepthMaterial=n,u};return{m:new At({map:_t.card_d,alphaTest:.42,side:fn,roughness:.95,color:8362581}),g:s,put:r}}function Zd(i,e,t,n,s,r=1){let a=[[],[],[]],l=[];for(let[o,c,h,u,d={}]of e){let f=Math.hypot(h-o,u-c),m=(h-o)/f,g=(u-c)/f,p=d.h||2.9,x=Math.ceil(f/1.2),v=[],T=[];for(let _=0;_<=x;_++)for(let y=0;y<=8;y++){let I=_/x*f,R=(y/8-.5)*2,L=o+m*I-g*R*1.5,U=c+g*I+m*R*1.5,D=Et(0,1.1,Math.min(I,f-I)+.15);v.push(L,Pe(L,U)-.15+1.25*Math.pow(1-R*R,.8)*(.75+.5*Gt(I*.6,R+o))*D,U)}for(let _=0;_<x;_++)for(let y=0;y<8;y++){let I=_*9+y;T.push(I,I+1,I+9,I+1,I+10,I+9)}let M=new Ft;M.setAttribute("position",new ft(v,3)),M.setIndex(T),M.computeVertexNormals();let S=[];for(let _=0;_<=x;_++)for(let y=0;y<=8;y++)S.push(_/x*f*.42,y*.2);M.setAttribute("uv",new ft(S,2)),l.push(M);let b=Math.round(f*(s?11:6));for(let _=0;_<b;_++){let y=A(.1,f-.1),I=A(-1,1),R=Math.pow(xe(),.85),L=I*(1.25-.5*R),U=o+m*y-g*L,D=c+g*y+m*L,N=p*(.8+.45*Gt(y*.35,o+3)),H=A(1.1,1.9)*(s?1:1.3),X=Pe(o+m*y,c+g*y)+.5+R*(N-.9),G=F(-g*I*1.1+A(-.25,.25),.35+R*.9,m*I*1.1+A(-.25,.25)).normalize();a[xe()<.5?0:xe()<.5?1:2].push({m:Fs(F(U,X,D),Us(A(-.3,.3),Math.atan2(m,g)+Math.PI/2+A(-1.1,1.1),A(-.5,.5)),H),n:G})}if(d.k!==0){let _=Math.ceil(f/4);for(let y=0;y<_;y++){let I=y/_*f,R=(y+1)/_*f,L=o+m*I,U=o+m*R,D=c+g*I,N=c+g*R,H=Pe((L+U)/2,(D+N)/2);ms.push([Math.min(L,U)-Math.abs(g)*.95,Math.max(L,U)+Math.abs(g)*.95,Math.min(D,N)-Math.abs(m)*.95,Math.max(D,N)+Math.abs(m)*.95,H-1,H+p-.3,2])}}}Hn(i,lh(l),n),a.forEach((o,c)=>t.put(i,t.g(c),o))}function $d(i,e,t,n,s,r){let a=[],l=[[],[]];for(let[o,c,h=1,u=0]of e){let d=Pe(o,c),f=(m,g,p,x,v)=>{let T=[m.clone()],M=m.clone(),S=g.clone(),b=4;for(let U=0;U<b;U++)S.add(F(A(-.28,.28),A(-.02,.22),A(-.28,.28))).normalize(),M=M.clone().addScaledVector(S,p/b),T.push(M);let _=new ci(T),y=new as(_,b*2,x,v>1?5:8),I=y.attributes.position,R=y.attributes.uv,L=v>1?6:9;for(let U=0;U<I.count;U++){let D=Math.floor(U/L)/(b*2),N=_.getPoint(Math.min(1,D)),H=1-.5*D;I.setXYZ(U,N.x+(I.getX(U)-N.x)*H,N.y+(I.getY(U)-N.y)*H,N.z+(I.getZ(U)-N.z)*H),R.setXY(U,R.getX(U)*p*.45,R.getY(U)*1.2)}if(y.computeVertexNormals(),a.push(y),v<3){let U=v===0?5:3;for(let D=0;D<U;D++){let N=A(.55,1);f(_.getPoint(N),S.clone().multiplyScalar(.5).add(F(Math.cos(D/U*6.28+xe())*1,A(.15,.8),Math.sin(D/U*6.28+xe())*1)).normalize(),p*A(.55,.78),x*.5,v+1)}}if(v>=2&&!u){let U=T[T.length-1],D=r?3:2;for(let N=0;N<D;N++){let H=U.clone().add(F(A(-.5,.5),A(-.3,.5),A(-.5,.5)).multiplyScalar(h));l[xe()<.6?0:1].push({m:Fs(H,Us(A(-.5,.5),xe()*6.28,A(-.7,.7)),A(1,1.7)*h*(r?1:1.3)),n:H.clone().sub(F(o,d+2.2*h,c)).normalize().add(F(0,.35,0)).normalize()})}}};f(F(o,d-.3,c),F(A(-.15,.15),1,A(-.15,.15)).normalize(),2.1*h,.19*h,0),s.push({x:o,z:c,r:.34*h,h:3,k:"tree"})}Hn(i,Ot(a),n),l.forEach((o,c)=>t.put(i,t.g(c),o))}function qo(i,e,t,n,s){let r=[];for(let a=0;a<n;a++){let[l,o,c]=s(a);r.push(Fs(F(l,Pe(l,o)-.1*c,o),Us(A(-.4,.4),xe()*6.28,A(-.4,.4)),c))}Wo(i,e,t,r)}function Mg(){let i=[Dn(.03,.03,.34,8,[0,.1,0])];for(let e=0;e<4;e++){let t=e*1.571,n=new ci([F(0,.2,0),F(Math.cos(t)*.14,.3,Math.sin(t)*.14),F(Math.cos(t)*.24,.14,Math.sin(t)*.24),F(Math.cos(t)*.22,0,Math.sin(t)*.22)]);i.push(new as(n,10,.014,6))}return new at(Ot(i),new At({color:4868680,roughness:.5,metalness:.8}))}function Jd(i,e=.019){let t=new ci(i),n=t.getLength(),s=new as(t,Math.max(20,Math.round(n*5)),e,6),r=s.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)*n*6,r.getY(o)*2);let a=si(new At({map:_t.sack_d,normalMap:_t.sack_n,roughness:1,color:13219214}),".7","1.,1.,1."),l=new at(s,a);return l.castShadow=!0,l}function jd(){let i=[Vo(new zi(.034,14,10),[0,0,0],[0,0,0],F(1,1.35,1)),Dn(.013,.016,.03,10,[0,.052,0])],e=[ae(.014,.075,.005,.02,.035,0,0,0,-.25)],t=new Yt,n=i[0].attributes.position;for(let s=0;s<n.count;s++){let r=Math.atan2(n.getZ(s),n.getX(s)),a=1+.05*Math.sign(Math.sin(r*8))*1;n.setX(s,n.getX(s)*a),n.setZ(s,n.getZ(s)*a)}return i[0].computeVertexNormals(),t.add(new at(Ot(i),new At({color:3949096,roughness:.6,metalness:.3})),new at(Ot(e),new At({color:7829354,roughness:.4,metalness:.7}))),t.traverse(s=>s.castShadow=!0),t}function bg(){let i=[],e=[];i.push(ae(.075,.085,.56,0,0,.42),Dn(.014,.014,.16,8,[0,0,.78],[Math.PI/2,0,0]),Dn(.026,.02,.07,10,[0,0,.86],[Math.PI/2,0,0]),ae(.085,.105,.5,0,-.005,-.1),ae(.13,.035,.2,-.01,.055,-.05),ae(.035,.1,.045,0,-.1,-.24,.25),ae(.012,.05,.02,0,.07,.62),ae(.03,.03,.03,0,.07,.05));for(let r of[-1,1])i.push(Dn(.011,.009,.34,6,[r*.09,-.16,.6],[.18,0,r*.5]));for(let r=0;r<7;r++)i.push(ae(.079,.04,.035,0,0,.2+r*.075));e.push(ae(.05,.11,.26,0,-.025,-.46),ae(.055,.15,.05,0,-.035,-.6));for(let r=0;r<16;r++){let a=r/15;i.push(Dn(.0062,.0055,.058,6,[-.06-.16*Math.sin(a*1.5),.02-.34*a*a,-.03+.012*Math.sin(r*2)],[Math.PI/2,0,0]))}let t=new Yt,n=new At({color:2829358,roughness:.42,metalness:.75}),s=new At({color:4862754,roughness:.7});return t.add(new at(Ot(i),n),new at(Ot(e),s)),t.traverse(r=>r.castShadow=!0),t.scale.setScalar(1.08),t}var XM="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",vh=class{constructor(e,t){this.r=e,this.q=t,this.cam=new us(-1,1,1,-1,0,1),this.sc=new rs,this.quad=new at(new Oi(2,2)),this.quad.frustumCulled=!1,this.sc.add(this.quad);let n=(s,r)=>new Rn({vertexShader:XM,fragmentShader:`varying vec2 v;
`+s,uniforms:r,depthTest:!1,depthWrite:!1});this.ao=n(`uniform sampler2D tDepth;uniform vec2 res;uniform float n,f,tx,ty,tm;float lz(vec2 u){float d=texture2D(tDepth,u).x*2.-1.;return 2.*n*f/(f+n-d*(f-n));}
      vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*vec2(tx,ty)*z,-z);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){float z=lz(v);if(z>160.){gl_FragColor=vec4(1.);return;}vec3 p=vp(v,z);vec2 e=1./res;float zr=lz(v+vec2(e.x,0.)),zl=lz(v-vec2(e.x,0.)),zu=lz(v+vec2(0.,e.y)),zd=lz(v-vec2(0.,e.y));
      vec3 dx=abs(zr-z)<abs(zl-z)?vp(v+vec2(e.x,0.),zr)-p:p-vp(v-vec2(e.x,0.),zl),dy=abs(zu-z)<abs(zd-z)?vp(v+vec2(0.,e.y),zu)-p:p-vp(v-vec2(0.,e.y),zd);vec3 N=normalize(cross(dx,dy));
      float a=h(gl_FragCoord.xy)*6.283,o=0.;float R=mix(.12,.75,smoothstep(.5,4.,z));for(int i=0;i<12;i++){float fi=float(i)+.5,r=sqrt(fi/12.),an=a+fi*2.399;vec2 u=v+vec2(cos(an)/tx,sin(an)/ty)*.5*R*r/z;float zz=lz(u);vec3 q=vp(u,zz)-p;float l=length(q);o+=max(0.,dot(N,q/l)-.12)*smoothstep(R*1.6,R*.3,l);}
      gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.3,0.,1.)),1.);}`,{tDepth:{value:null},res:{value:new ue},n:{value:.05},f:{value:3e3},tx:{value:1},ty:{value:1},tm:{value:0}}),this.bl=n("uniform sampler2D t,tDepth;uniform vec2 d;uniform float n,f;float lz(vec2 u){float q=texture2D(tDepth,u).x*2.-1.;return 2.*n*f/(f+n-q*(f-n));}void main(){float z=lz(v),s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=v+d*float(i);float k=exp(-abs(lz(u)-z)*6./(1.+z*.12))*(1.-abs(float(i))*.2);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}",{t:{value:null},tDepth:{value:null},d:{value:new ue},n:{value:.05},f:{value:3e3}}),this.mix=n("uniform sampler2D tC,tP,tA;void main(){vec3 c=texture2D(tC,v).rgb;float a=texture2D(tA,v).r;c*=mix(1.,a,.92);vec4 p=texture2D(tP,v);gl_FragColor=vec4(c*(1.-clamp(p.a,0.,1.))+p.rgb,1.);}",{tC:{value:null},tP:{value:null},tA:{value:null}}),this.dn=n("uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0.);float W=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 c=min(texture2D(t,v+vec2(x,y)*px*1.1).rgb,vec3(30.));if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.2,l);}float w=(x==0?2.:1.)*(y==0?2.:1.);s+=c*w;W+=w;}gl_FragColor=vec4(s/W,1.);}",{t:{value:null},px:{value:new ue},k:{value:0}}),this.up=n("uniform sampler2D t,b;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(t,v+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,v).rgb+s/16.*.85,1.);}",{t:{value:null},b:{value:null},px:{value:new ue}}),this.fin=n(`uniform sampler2D t,b,tDepth;uniform float T,ads,hurt,sup,exp_,n,f,wet,fl;uniform vec2 res;float lz(vec2 u){float q=texture2D(tDepth,u).x*2.-1.;return 2.*n*f/(f+n-q*(f-n));}
      float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p+19.19);return fract(p.x*p.y);}
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 c=v-.5;vec2 q=c*vec2(res.x/res.y,1.);float r=dot(q,q);float z=lz(v);
        // \uAC00\uAE4C\uC6B4 \uCD1D\uC740 \uC870\uC900\uD560 \uB54C \uD750\uB9AC\uAC8C, \uC81C\uC555 \uC0AC\uACA9 \uB54C\uB294 \uAC00\uC7A5\uC790\uB9AC\uAC00 \uD750\uB824\uC9C4\uB2E4
        float bl=ads*smoothstep(.62,.16,z)*4.5+sup*smoothstep(.05,.5,r)*5.+hurt*smoothstep(.08,.5,r)*4.;vec3 s=vec3(0.);
        if(bl>.25){float W=0.;for(int i=0;i<14;i++){float fi=float(i)+.5,a=fi*2.399+h(v)*0.,rr_=sqrt(fi/14.);vec2 u=v+vec2(cos(a),sin(a))*rr_*bl/res;s+=texture2D(t,u).rgb;W+=1.;}s/=W;}
        else{vec2 ca=c*r*.0014;s=vec3(texture2D(t,v-ca).r,texture2D(t,v).g,texture2D(t,v+ca).b);
          vec3 nb=(texture2D(t,v+vec2(1,0)/res).rgb+texture2D(t,v-vec2(1,0)/res).rgb+texture2D(t,v+vec2(0,1)/res).rgb+texture2D(t,v-vec2(0,1)/res).rgb)*.25;s=max(s+(s-nb)*.30,vec3(0.));}
        s+=texture2D(b,v).rgb*.075;s*=exp_;s=aces(s);
        float l=dot(s,vec3(.3,.59,.11));s=mix(vec3(l),s,.86-.5*hurt);s=mix(s,s*s*(3.-2.*s),.42);
        s*=mix(vec3(.93,1.0,1.045),vec3(1.05,1.0,.92),smoothstep(.12,.72,l));s=s*.985+vec3(.006,.008,.011);
        s*=1.-smoothstep(.18,1.05,r)*.62;s=mix(s,vec3(l*.55,.02,.01),hurt*smoothstep(.10,.75,r)*.75);s*=1.-sup*.12;
        s=pow(max(s,0.),vec3(1./2.2));s+=(h(v*res+fract(T)*91.)-.5)*(.030-.012*l);s=mix(s,vec3(1.),fl);gl_FragColor=vec4(s,1.);}`,{t:{value:null},b:{value:null},tDepth:{value:null},T:{value:0},ads:{value:0},hurt:{value:0},sup:{value:0},exp_:{value:1},n:{value:.05},f:{value:3e3},wet:{value:0},fl:{value:0},res:{value:new ue}})}size(e,t){let n=Mn,s={type:n,minFilter:Rt,magFilter:Rt,depthBuffer:!1};for(let c of["A","P","S1","S2","C"])this[c]?.dispose();(this.B||[]).forEach(c=>c.dispose()),this.w=e,this.h=t,this.A=new cn(e,t,{type:n,samples:this.q.msaa,minFilter:Rt,magFilter:Rt}),this.A.depthTexture=new bi(e,t,ii);let r=e>>1,a=t>>1;this.P=new cn(r,a,s),this.S1=new cn(r,a,{...s,type:Cn}),this.S2=this.S1.clone(),this.C=new cn(e,t,s),this.B=[],this.B2=[];let l=r,o=a;for(let c=0;c<5;c++)this.B.push(new cn(l,o,s)),this.B2.push(new cn(l,o,s)),l=Math.max(2,l>>1),o=Math.max(2,o>>1)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.cam)}render(e,t,n,s){let r=this.r,a=this.A.depthTexture;r.autoClear=!0,r.setRenderTarget(this.A),r.render(e,n);let l=r.getClearColor(new Ye),o=r.getClearAlpha();r.setClearColor(0,0),t.dep.value=a,t.res.value.set(this.P.width,this.P.height),r.setRenderTarget(this.P),r.clear(),r.shadowMap.autoUpdate=!1,r.render(t.scene,n),r.shadowMap.autoUpdate=!0,r.setClearColor(l,o);let c=Math.tan(n.fov*Math.PI/360),h=c*n.aspect,u=this.ao.uniforms;u.tDepth.value=a,u.res.value.set(this.S1.width,this.S1.height),u.tx.value=h,u.ty.value=c,this.q.ao?(this.pass(this.ao,this.S1),u=this.bl.uniforms,u.tDepth.value=a,u.t.value=this.S1.texture,u.d.value.set(1.2/this.S1.width,0),this.pass(this.bl,this.S2),u.t.value=this.S2.texture,u.d.value.set(0,1.2/this.S1.height),this.pass(this.bl,this.S1)):(r.setRenderTarget(this.S1),r.setClearColor(16777215,1),r.clear(),r.setClearColor(l,o)),u=this.mix.uniforms,u.tC.value=this.A.texture,u.tP.value=this.P.texture,u.tA.value=this.S1.texture,this.pass(this.mix,this.C);let d=this.C;u=this.dn.uniforms;for(let m=0;m<5;m++)u.t.value=d.texture,u.px.value.set(1/d.width,1/d.height),u.k.value=m?0:1.15,this.pass(this.dn,this.B[m]),d=this.B[m];u=this.up.uniforms;let f=this.B[4];for(let m=3;m>=0;m--)u.t.value=f.texture,u.b.value=this.B[m].texture,u.px.value.set(1/f.width,1/f.height),this.pass(this.up,this.B2[m]),f=this.B2[m];u=this.fin.uniforms,u.t.value=this.C.texture,u.b.value=f.texture,u.tDepth.value=a,u.res.value.set(this.w,this.h);for(let m in s)u[m].value=s[m];this.pass(this.fin,null)}};var Xo=1500;function YM(){let e=document.createElement("canvas");e.width=256*4,e.height=256;let t=e.getContext("2d"),n=t.createImageData(256*4,256);for(let r=0;r<4;r++)for(let a=0;a<256;a++)for(let l=0;l<256;l++){let o=l/256*2-1,c=a/256*2-1,h=Math.hypot(o,c),u,d;if(r<2){let m=wi(o*2.6+r*9+20,c*2.6+7,6),g=wi(o*5+m*3+r*5,c*5+30,5);u=ct((1-h*1.02)*1.9-(1-m)*1.05,0,1),u*=ct(.45+g*1,0,1);let p=wi((o-.1)*2.6+r*9+20,(c-.12)*2.6+7,6);d=ct(.62+(m-p)*3.2-c*.22+(g-.45)*.35,0,1)}else if(r===2){let m=Math.atan2(o,-c),g=wi(m*7+9,h*2.3+3,5),p=Gt(l*.33,a*.33);u=ct((1-h)*1.5-(1-g)*1.1,0,1),u=ct(u*1.6*(p>.42?1:.25),0,1),d=.45+p*.4}else{let m=wi(o*4+3,c*4+8,5);u=ct((1-h*1.15)*1.7-(1-m)*.75,0,1),d=ct(u*1.3+m*.3,0,1)}let f=(a*256*4+r*256+l)*4;n.data[f]=d*255,n.data[f+1]=d*255,n.data[f+2]=d*255,n.data[f+3]=u*255}t.putImageData(n,0,0);let s=new Rs(e);return s.generateMipmaps=!0,s.minFilter=zn,s}var yh=class{constructor(){this.scene=new rs,this.dep={value:null},this.res={value:new ue},this.p=[];let e=new bo;e.setAttribute("position",new ft([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new An(new Float32Array(Xo*4),4),this.b=new An(new Float32Array(Xo*4),4),this.c=new An(new Float32Array(Xo*4),4),this.d=new An(new Float32Array(Xo*3),3),e.setAttribute("a",this.a),e.setAttribute("b",this.b),e.setAttribute("c",this.c),e.setAttribute("vel",this.d),this.g=e;let t=new Rn({transparent:!0,depthWrite:!1,depthTest:!1,blending:cc,blendSrc:hc,blendDst:wo,uniforms:{t:{value:YM()},tD:this.dep,res:this.res,n:{value:.05},f:{value:3e3},fog:{value:new Ye(.3,.31,.315)},fd:{value:.0024}},vertexShader:"attribute vec4 a,b,c;attribute vec3 vel;varying vec2 vu;varying vec4 vc;varying float vz,vk,va;void main(){vu=position.xy;vc=c;vk=b.y;va=b.z;vec4 p=viewMatrix*vec4(a.xyz,1.);float cs=cos(b.x),sn=sin(b.x);vec2 q=mat2(cs,sn,-sn,cs)*position.xy;if(b.w>0.){vec3 vv=(viewMatrix*vec4(vel,0.)).xyz;vec2 dd=length(vv.xy)>1e-4?normalize(vv.xy):vec2(0.,1.);vec2 nn=vec2(-dd.y,dd.x);p.xy+=nn*position.x*a.w+dd*position.y*b.w;}else p.xy+=q*a.w;vz=-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform sampler2D t,tD;uniform vec2 res;uniform float n,f,fd;uniform vec3 fog;varying vec2 vu;varying vec4 vc;varying float vz,vk,va;void main(){float d=texture2D(tD,gl_FragCoord.xy/res).x*2.-1.;float z=2.*n*f/(f+n-d*(f-n));if(z<vz)discard;float s=clamp((z-vz)/(vk==4.?.05:.9),0.,1.)*smoothstep(.15,1.2,vz);
        vec4 x;if(vk==4.){float r=max(0.,1.-abs(vu.x));x=vec4(1.,1.,1.,r*r*(1.-abs(vu.y)*.6));}else x=texture2D(t,vec2((clamp(vu.x*.5+.5,.01,.99)+vk)*.25,vu.y*.5+.5));
        float al=x.a*vc.a*s;vec3 c=vc.rgb*(va>0.?1.:x.r*1.25);if(va<=0.)c=mix(c,fog,(1.-exp(-vz*fd))*.7);gl_FragColor=vec4(c*al,al*(1.-clamp(va,0.,1.)));}`}),n=new at(e,t);n.frustumCulled=!1,this.scene.add(n),this.m=t,this.lights=[]}add(e){this.p.length>=Xo&&this.p.shift(),this.p.push(Object.assign({t:0,life:1,s0:.2,s1:1,rot:xe()*6.28,vr:A(-.4,.4),k:0,add:0,str:0,col:[.5,.5,.5],a:1,g:0,drag:1,fin:.08,v:F()},e))}step(e,t){for(let o=this.p.length-1;o>=0;o--){let c=this.p[o];if(c.t+=e,c.t>c.life||c.hit&&c.p.distanceToSquared(c.o)>c.hit*c.hit){this.p.splice(o,1);continue}let h=Math.exp(-c.drag*e);c.v.multiplyScalar(h),c.v.y-=c.g*e,c.drag>.3&&!c.g&&(c.v.x+=.7*e*.6,c.v.z+=.2*e),c.p.addScaledVector(c.v,e),c.rot+=c.vr*e,c.z=c.p.distanceToSquared(t.position)}this.p.sort((o,c)=>c.z-o.z);let s=this.a.array,r=this.b.array,a=this.c.array,l=this.d.array;this.p.forEach((o,c)=>{let h=o.t/o.life,u=o.s0+(o.s1-o.s0)*(1-Math.pow(1-h,2.2));s.set([o.p.x,o.p.y,o.p.z,u],c*4),r.set([o.rot,o.k,o.add,o.str],c*4);let d=o.a*Math.min(1,h/o.fin)*Math.pow(1-h,o.pw||1.3);a.set([...o.col,d],c*4),l.set([o.v.x,o.v.y,o.v.z],c*3)}),this.g.instanceCount=this.p.length,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=this.d.needsUpdate=!0}tracer(e,t,n=380,s=[7,4.2,1.6]){let r=t.clone().sub(e),a=r.length();r.normalize(),this.add({p:e.clone().addScaledVector(r,3),o:e.clone(),hit:a-3,v:r.multiplyScalar(n),drag:0,life:2,s0:.035,s1:.035,str:3.2,k:4,add:1,col:s,a:1,fin:.001,pw:.01})}impact(e,t,n){if(e.z>-2&&e.y<.25){this.splash(e,.55);return}for(let r=0;r<4;r++)this.add({p:e.clone(),v:F(A(-.5,.5),A(2,5.2),A(-.5,.5)),g:9,drag:.6,life:A(.45,.8),s0:.07,s1:A(.3,.6),k:2,col:[.27,.23,.16],a:.95});for(let r=0;r<2;r++)this.add({p:e.clone(),v:F(A(-.3,.3),A(.6,1.8),A(-.3,.3)),life:A(.9,1.7),s0:.15,s1:A(.7,1.3),k:r,col:[.4,.36,.29],a:.45,drag:2})}splash(e,t=1){for(let n=0;n<5;n++)this.add({p:F(e.x+A(-.2,.2)*t,e.y,e.z+A(-.2,.2)*t),v:F(A(-.6,.6)*t,A(3,7)*t,A(-.6,.6)*t),g:9.5,drag:.5,life:A(.5,1)*Math.sqrt(t),s0:.1*t,s1:A(.4,.8)*t,k:2,col:[.66,.7,.71],a:.8});this.add({p:e.clone(),v:F(0,.6,0),life:1,s0:.2*t,s1:1.1*t,k:0,col:[.6,.63,.64],a:.35})}spark(e){for(let t=0;t<9;t++)this.add({p:e.clone(),v:F(A(-5,5),A(1,6),A(0,6)),g:9,drag:1,life:A(.15,.4),s0:.012,s1:.008,str:.1,k:4,add:1,col:[9,5,2],a:1,fin:.01});this.add({p:e.clone(),v:F(0,.5,0),life:.8,s0:.1,s1:.5,k:1,col:[.4,.38,.35],a:.5})}muzzle(e,t,n=1){for(let s=0;s<3;s++)this.add({p:e.clone().addScaledVector(t,.08+s*.13*n),v:t.clone().multiplyScalar(1),life:.045,s0:.12*n*(1-s*.22),s1:.2*n*(1-s*.2),k:3,add:1,col:[13,7.5,2.8],a:1,fin:.01,drag:0});for(let s=0;s<3;s++)this.add({p:e.clone().addScaledVector(t,.1),v:t.clone().multiplyScalar(A(1,3.4)).add(F(0,.3,0)),life:A(.5,1.3),s0:.05,s1:A(.35,.75)*n,k:s%2,col:[.52,.52,.51],a:.22,drag:3.5})}blood(e,t){for(let n=0;n<6;n++)this.add({p:e.clone(),v:F(t.x*2+A(-1,1),A(-.2,1.6),t.z*2+A(-1,1)),g:5,drag:2,life:A(.25,.6),s0:.04,s1:A(.18,.36),k:n%3,col:[.16,.012,.01],a:.85})}bomb(e,t=1){let n=e.y<.15&&e.z>-1;this.add({p:e.clone().add(F(0,.8*t,0)),v:F(),life:.09,s0:1.5*t,s1:3.4*t,k:3,add:1,col:[16,8.5,3.2],a:1,fin:.01,drag:0});for(let s=0;s<5;s++)this.add({p:e.clone().add(F(A(-.8,.8),A(.3,1.6),A(-.8,.8)).multiplyScalar(t)),v:F(A(-3,3),A(2,7),A(-3,3)),life:A(.18,.4),s0:.6*t,s1:A(1.4,2.3)*t,k:3,add:.85,col:[6,2.3,.6],a:.9,fin:.02,drag:3});if(n){for(let s=0;s<26;s++){let r=xe();this.add({p:e.clone(),v:F(A(-2.4,2.4)*(1.2-r),A(6,19)*(.3+r),A(-2.4,2.4)*(1.2-r)).multiplyScalar(Math.sqrt(t)),g:9.5,drag:.45,life:A(1.2,2.6),s0:.4*t,s1:A(1.3,2.8)*t,k:s%3===0?0:2,col:[.6,.65,.66],a:.8})}return}for(let s=0;s<46;s++){let r=xe(),a=xe()*6.28,l=A(.6,4.2)*(1.3-r);this.add({p:e.clone(),v:F(Math.cos(a)*l,A(6,21)*(.35+r),Math.sin(a)*l).multiplyScalar(Math.sqrt(t)),g:9.8,drag:.55,life:A(1.1,2.5),s0:.4*t,s1:A(1.2,3.1)*t,k:2,col:s%4?[.075,.062,.045]:[.19,.16,.115],a:1,pw:.8})}for(let s=0;s<20;s++)this.add({p:e.clone().add(F(A(-1,1),A(0,3),A(-1,1)).multiplyScalar(t)),v:F(A(-2.2,2.2),A(2,9),A(-2.2,2.2)),drag:1.5,life:A(3,7.5),s0:.8*t,s1:A(3,6.2)*t,k:s%2,col:s%3?[.085,.08,.072]:[.19,.175,.15],a:.85,fin:.03});for(let s=0;s<10;s++){let r=s/10*6.28;this.add({p:e.clone().add(F(0,.3,0)),v:F(Math.cos(r)*8,.5,Math.sin(r)*8),drag:3,life:A(1.2,2.4),s0:.4*t,s1:2.4*t,k:s%2,col:[.38,.34,.27],a:.4})}}column(e,t,n=1,s=.12){xe()<t*3.4&&this.add({p:e.clone().add(F(A(-1,1),0,A(-1,1))),v:F(A(.4,1),A(3.2,5),A(-.2,.2)),drag:.12,life:A(15,24),s0:1.6*n,s1:A(9,16)*n,k:xe()<.5?0:1,col:[s*.62,s*.62,s*.66],a:.86,pw:.8,fin:.06,vr:A(-.12,.12)})}};var zs=new nt,Gn=new nt,Sh=new nt,Ir=F(),Ei=F(),Mh=F(),Pr=F(),Sg=F(),KM=F(),bh=new Ze,ri=(i,e)=>e.setFromMatrixPosition(i.matrixWorld),Ai=(i,e)=>(i.matrixWorld.decompose(KM,e,F()),e);function Os(i,e){Ai(i.parent,Sh).invert(),i.quaternion.copy(Sh.multiply(e)),i.updateWorldMatrix(!1,!0)}function Tg(i,e,t=new nt){let n=i.clone().normalize(),s=n.clone().cross(e).normalize(),r=s.clone().cross(n);return t.setFromRotationMatrix(bh.makeBasis(n,r,s))}function gs(i,e,t,n,s,r){ri(i,Ir),ri(e,Ei),ri(t,Mh);let a=Ir.distanceTo(Ei),l=Ei.distanceTo(Mh);Pr.copy(n).sub(Ir);let o=ct(Pr.length(),.08,(a+l)*.998);Pr.normalize();let c=ct((a*a+o*o-l*l)/(2*a*o),-1,1),h=Math.sqrt(1-c*c);Sg.copy(s).addScaledVector(Pr,-s.dot(Pr)).normalize();let u=F().copy(Ir).addScaledVector(Pr,a*c).addScaledVector(Sg,a*h);zs.setFromUnitVectors(F().copy(Ei).sub(Ir).normalize(),F().copy(u).sub(Ir).normalize()),Ai(i,Gn),Os(i,zs.clone().multiply(Gn)),ri(e,Ei),ri(t,Mh);let d=F().copy(Ir).addScaledVector(Pr,o);zs.setFromUnitVectors(F().copy(Mh).sub(Ei).normalize(),d.sub(Ei).normalize()),Ai(e,Gn),Os(e,zs.clone().multiply(Gn)),r&&Os(t,r)}var ZM={trig:[[.35,.3,.3],[.35,.75,.45],[.95,1.15,.7],[1,1.2,.7],[1.05,1.2,.7]],cup:[[.15,.2,.2],[.55,.85,.5],[.65,.9,.55],[.7,.95,.55],[.75,1,.55]],fist:[[.5,.5,.5],[1.15,1.35,.9],[1.15,1.35,.9],[1.15,1.35,.9],[1.15,1.35,.9]],bolt:[[.3,.3,.3],[.7,.9,.6],[.8,1,.6],[.9,1,.6],[.9,1,.6]],nade:[[.4,.4,.3],[.8,1,.7],[.8,1,.7],[.85,1,.7],[.9,1,.7]]};function ef(i,e,t,n,s,r=tf){let a=(l,[o,c,h,u,d])=>{let f=F().addScaledVector(t,c[0]).addScaledVector(n,c[1]).addScaledVector(s,c[2]).normalize(),m=F().addScaledVector(t,h[0]).addScaledVector(n,h[1]).addScaledVector(s,h[2]);return m.addScaledVector(f,-m.dot(f)).normalize(),{p:e.clone().addScaledVector(t,o[0]).addScaledVector(n,o[1]).addScaledVector(s,o[2]).addScaledVector(f,-u).addScaledVector(m,-d),q:i.handQ(l,f,m)}};return{R:a("R",r.R),L:a("L",r.L)}}var tf={R:[[-.37,-.02,0],[.55,.7,-.1],[-.3,.2,-.85],.075,.03],L:[[.07,.03,0],[.5,.15,.8],[0,1,0],.075,.03]},Th=class{constructor(e,t,n){this.root=e.scene,this.clips={};for(let o of e.animations)this.clips[o.name]=o;this.rifle=t,this.T=n;let s=At,r=(o,c,h)=>new s({map:o,normalMap:c,roughness:.92,...h});this.mat={};for(let o of["us","de"])this.mat[o]=[0,1,2].map(c=>r(n[o+"_body"],n.body_n,{color:new Ye().setScalar([1,.86,.74][c]).multiply(new Ye([16777215,16774372,15791338][c]))}));this.heads={us:["a","b","c","d"].map(o=>r(n["us_head_"+o],n[o==="a"?"head_n_a":"head_n_b"],{roughness:.62})),de:["b","c"].map(o=>r(n["de_head_"+o],n.head_n_b,{roughness:.62}))},this.gear=new s({vertexColors:!0,roughness:.92,normalMap:n.cloth_n,normalScale:new ue(.9,.9),map:n.cloth_d}),this.helm=new s({vertexColors:!0,roughness:.62,metalness:.12,normalMap:n.hull_n,map:n.helm_d}),this.root.updateMatrixWorld(!0);let a=o=>this.root.getObjectByName(o);this.hand={};for(let o of["L","R"]){let c=a(o+"_Hand"),h=a(o+"_Forearm"),u=ri(c,F()).sub(ri(h,F())).normalize(),d=F(0,0,1),f=u.clone().cross(d).normalize();f.y>0&&f.negate(),f.y=f.y,this.hand[o]={B:Tg(u,f).invert().multiply(Ai(c,new nt))}}let l=ZM;this.G={};for(let o in l)this.G[o]={L:this.grip("L",l[o]),R:this.grip("R",l[o])}}handQ(e,t,n){return Tg(t,n).multiply(this.hand[e].B)}grip(e,t){let n=o=>this.root.getObjectByName(o),s=[],r=o=>ri(n(e+"_Finger"+o),F());if(!n(e+"_Finger0"))return s;let a=r(1).sub(r(4)).normalize(),l=a.clone().cross(r(2).sub(ri(n(e+"_Hand"),F())).normalize()).normalize();l.y>0&&l.negate();for(let o=0;o<5;o++){let c=["","1","2"].map(f=>n(e+"_Finger"+o+f)),h=ri(c[1],F()).sub(ri(c[0],F())).normalize(),u=o?l:l.clone().multiplyScalar(.55).addScaledVector(a,-.85).normalize(),d=h.clone().cross(u).normalize();c.forEach((f,m)=>{let g=new nt().setFromAxisAngle(d,t[o][m]);!m&&t[o][3]&&g.multiply(new nt().setFromAxisAngle(l,t[o][3])),s.push([f.name,Ai(f.parent,new nt).invert().multiply(g).multiply(Ai(f,new nt))])})}return s}},Qd={hip:{p:[-.1,-.2,.3],f:[.42,.16,.9]},port:{p:[-.03,-.17,.3],f:[.78,.5,.38]},aim:{p:[-.115,.155,.36],f:[0,0,1]}},xs=class{constructor(e,t,n){Object.assign(this,{kit:e,sc:t,nat:"us",x:0,z:0,y:0,yaw:Math.PI,st:"run",hp:1,t:xe()*9,aim:0,port:1,sp:0,lean:0,fire:0,dead:0},n);let s=this.g=ch(e.root);this.b={},s.traverse(u=>{u.isBone&&(this.b[u.name]=u)});let r=this.nat,a=e.heads[r],l=a[Math.floor(xe()*a.length)],o=e.mat[r][Math.floor(xe()*3)],c=this.lite;this.hi=[],this.lo=[],s.traverse(u=>{let d=(u.parent&&!u.isSkinnedMesh?"":u.name||"")||"";if(!u.isSkinnedMesh)return;let f=u.name,m=u.parent,p=(/body|gear|mask|helmet|arms/.test(f)?f:m.name).replace(/_\d+$/,"");u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1;let x=u.material.name;u.material=x==="body"?o:x==="head"?l:x==="helmet"?e.helm:e.gear;let v=!1;p==="body"?(v=1,this.hi.push(u)):p==="body_lo"?(v=1,this.lo.push(u)):p===r+"_gear"?(v=1,this.hi.push(u)):p===r+"_gear_lo"?(v=1,this.lo.push(u)):(p===r+"_helmet"||p==="us_mask"&&r==="us"&&xe()<.6)&&(v=1),u.visible=!!v,u.userData.on=!!v});let h=[];s.traverse(u=>{u.isSkinnedMesh&&!u.userData.on&&h.push(u)}),h.forEach(u=>u.removeFromParent()),this.sz=A(.97,1.04),s.scale.setScalar(this.sz),t.add(s),this.mx=new To(s),this.ac={};for(let u in e.clips){let d=this.ac[u]=this.mx.clipAction(e.clips[u]);d.enabled=!0,d.setEffectiveWeight(0),d.play(),u==="crin"?(d.setLoop(Zc),d.clampWhenFinished=!0):d.time=xe()*e.clips[u].duration}this.w={run:0,run2:0,walk:0,idle:0,crouch:0,hurt:0},this.gun=e.rifle.lo.clone(),t.add(this.gun),this.gq=new nt,this.gp=F(),this.first=1,this.stp=A(.94,1.06),this.pit=0,this.fing("R","trig"),this.fing("L","cup")}fing(e,t,n=1){for(let[s,r]of this.kit.G[t][e]){let a=this.b[s];n>=1?a.quaternion.copy(r):a.quaternion.slerp(r,n)}}pose(e){this.want=e}update(e,t,n){let s=this.b,r=this.want||"idle";this.t+=e;let a=t.position.distanceTo(this.g.position),l=a<13;for(let h of this.hi)h.visible=l;for(let h of this.lo)h.visible=!l;if(this.dead)return this.fall(e);if(a>85&&n&1){if(this.acc=(this.acc||0)+e,this.acc<.05){this.g.position.set(this.x,this.y,this.z);return}e=this.acc,this.acc=0}for(let h in this.w)this.w[h]=De(this.w[h],h===r?1:0,this.first?1:1-Math.exp(-e*(r==="crouch"?6:9))),this.ac[h].setEffectiveWeight(this.w[h]);this.ac.run.setEffectiveTimeScale(this.stp*Math.max(.7,this.sp/5.84)),this.ac.run2.setEffectiveTimeScale(this.stp*Math.max(.7,this.sp/2.9)),this.ac.walk.setEffectiveTimeScale(Math.max(.6,this.sp/1.05)),this.ac.hurt.setEffectiveTimeScale(Math.max(.7,this.sp/3.45)),this.mx.update(e),this.g.position.set(this.x,this.y,this.z),this.g.rotation.set(0,this.yaw,0);let o=1-Math.exp(-e*7);this.lean=De(this.lean,r==="run"?.3:r==="run2"?.22:r==="crouch"?-.05:.05,o),zs.setFromAxisAngle(F(1,0,0),0),this.g.updateWorldMatrix(!0,!0);let c=F(Math.cos(this.yaw),0,-Math.sin(this.yaw));for(let[h,u]of[["Spine",.5],["Spine1",.5],["Neck",-.4],["Head",-.35]])Gn.setFromAxisAngle(c,this.lean*u+(h==="Head"?-this.pit*.5:0)),Os(s[h],Gn.multiply(Ai(s[h],new nt)));if(this.clb){let h=this.cph;for(let[u,d]of[["L",0],["R",Math.PI]]){let f=s[u+"_Thigh"],m=s[u+"_Calf"];Gn.setFromAxisAngle(c,-(1+.42*Math.sin(h+d))),Os(f,Gn.multiply(Ai(f,new nt))),Gn.setFromAxisAngle(c,1.75+.35*Math.sin(h+d)),Os(m,Gn.multiply(Ai(m,new nt)))}this.climbHold(),this.first=0;return}if(this.aim>.01){let h=this.aim*-.42;Gn.setFromAxisAngle(F(0,1,0),h),Os(s.Spine1,Gn.multiply(Ai(s.Spine1,new nt))),Gn.setFromAxisAngle(F(0,1,0),-h),Os(s.Neck,Gn.multiply(Ai(s.Neck,new nt)))}this.hold(e),this.first=0}hold(e){let t=this.b,n=this.kit,s=this.sz;ri(t.Spine2,Ei);let r=Ei.clone(),a=F(Math.sin(this.yaw),0,Math.cos(this.yaw)),l=F(-a.z,0,a.x),o=Qd.port,c=Qd.aim,h=Qd.hip,u=this.aim,d=this.port,f=N=>De(De(h.p[N],o.p[N],d),c.p[N],u),m=N=>De(De(h.f[N],o.f[N],d),c.f[N],u),g=Math.sin(this.ac.run.time/.6*6.283)*this.w.run*.05,p=r.addScaledVector(l,-f(0)*1+g*.5).addScaledVector(F(0,1,0),f(1)+Math.abs(g)*.3).addScaledVector(a,f(2)*s-this.fire*.05),x=F().addScaledVector(l,-m(0)*(1-u)*1).addScaledVector(F(0,1,0),m(1)*(1-u)+Math.tan(this.pit)*u+this.fire*.06).addScaledVector(a,m(2)).normalize();this.fire=Math.max(0,this.fire-e*5);let v=F(0,1,0).addScaledVector(l,.25*(1-u)),T=x,M=T.clone().cross(v).normalize(),S=M.clone().cross(T),b=new nt().setFromRotationMatrix(bh.makeBasis(T,S,M));this.first?this.gq.copy(b):this.gq.slerp(b,1-Math.exp(-e*14));let _=this.gun;_.quaternion.copy(this.gq);let y=F(De(.17,.17,u),0,0).applyQuaternion(this.gq);_.position.copy(p).add(y),_.updateMatrixWorld();let I=F(1,0,0).applyQuaternion(this.gq),R=F(0,1,0).applyQuaternion(this.gq),L=F(0,0,1).applyQuaternion(this.gq),U=ef(n,_.position,I,R,L),D=F(0,-1,0);gs(t.R_UpperArm,t.R_Forearm,t.R_Hand,U.R.p,D.clone().addScaledVector(l,.75).addScaledVector(a,-.4),U.R.q),gs(t.L_UpperArm,t.L_Forearm,t.L_Hand,U.L.p,D.clone().addScaledVector(l,-.55),U.L.q)}climbHold(){let e=this.b,t=this.kit,n=this.cph;ri(e.Spine2,Ei);let s=Ei.clone(),r=F(Math.sin(this.yaw),0,Math.cos(this.yaw)),a=F(-r.z,0,r.x),l=F(0,1,0),o=Math.sin(n)*.2,c=s.clone().addScaledVector(r,.36).addScaledVector(l,.36+o),h=s.clone().addScaledVector(r,.36).addScaledVector(l,.36-o);gs(e.R_UpperArm,e.R_Forearm,e.R_Hand,c,F(0,-1,0).addScaledVector(a,.8),t.handQ("R",l.clone().multiplyScalar(.75).addScaledVector(r,.5).addScaledVector(a,-.3),a.clone().negate().addScaledVector(r,.3))),gs(e.L_UpperArm,e.L_Forearm,e.L_Hand,h,F(0,-1,0).addScaledVector(a,-.8),t.handQ("L",l.clone().multiplyScalar(.75).addScaledVector(r,.5).addScaledVector(a,.3),a.clone().addScaledVector(r,.3)));let u=l.clone().multiplyScalar(.85).addScaledVector(a,.45).normalize(),d=u.clone().cross(r).normalize(),f=d.clone().cross(u);this.gun.quaternion.setFromRotationMatrix(bh.makeBasis(u,f,d)),this.gun.position.copy(s).addScaledVector(r,-.2).addScaledVector(l,-.02),this.gq.copy(this.gun.quaternion)}show(e){this.vis!==e&&(this.vis=e,this.g.visible=e,this.nogun||(this.gun.visible=e))}muzzle(){return F(.62,.057,0).applyQuaternion(this.gun.quaternion).add(this.gun.position)}kill(e,t){if(this.dead)return;this.dead=1,this.hp=0,this.dt=0,this.from={};for(let l in this.b)this.from[l]=this.b[l].quaternion.clone();this.fp=this.b.Pelvis.position.clone(),this.y0=this.y,this.v=F(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(this.sp*.75),this.back=this.sp<1.5||e&&xe()<.3?1:0,this.to={};let n=this.kit.rest||(this.kit.rest=(()=>{let l={};return this.kit.root.traverse(o=>{o.isBone&&(l[o.name]={q:o.quaternion.clone(),p:o.position.clone()})}),l})()),s=(l,o,c)=>new nt().setFromEuler(new $t(l,o,c));this.rest=n;let r=.3;for(let l in this.b){let o=r;/Thigh/.test(l)&&(o=.35),/UpperArm/.test(l)&&(o=.75),/Calf|Forearm/.test(l)&&(o=0),this.to[l]=n[l].q.clone().multiply(s(A(-o,o),A(-o,o),A(-o,o)))}let a=(l,o)=>{let c=l.includes("Calf")?1:-1;this.to[l]=n[l].q.clone().multiply(s(0,0,-o*c*Math.sign(c)))};a("L_Calf",A(.1,1.1)),a("R_Calf",A(0,.5)),a("L_Forearm",A(.2,1.1)),a("R_Forearm",A(.1,.9)),this.roll=A(-.35,.35),this.T=A(.62,.85),this.gv=F(A(-.8,.8),1.2,0).add(this.v.clone().multiplyScalar(.8)),this.gw=F(A(-2,2),A(-2,2),A(-2,2))}fall(e){this.dt+=e;let t=this.dt;if(t>3)return;let n=ct(t/this.T,0,1),s=Math.pow(n,2.3),r=t>this.T?Math.sin(Math.min(1,(t-this.T)/.22)*Math.PI)*.045:0,a=Et(0,1,Math.min(1,t/(this.T*.95)));for(let v in this.b)this.b[v].quaternion.slerpQuaternions(this.from[v],this.to[v],v==="Pelvis"?a:a*.96);this.v.multiplyScalar(Math.exp(-e*(t<this.T?1.1:9))),this.x+=this.v.x*e,this.z+=this.v.z*e;let l=Pe(this.x,this.z),o=Math.sin(Math.min(1,n*1.15)*Math.PI)*.75*(1-this.back*.4),c=F(1,0,0);for(let v of["L","R"]){let T=this.b[v+"_Thigh"],M=this.b[v+"_Calf"];T.quaternion.multiply(zs.setFromAxisAngle(F(0,0,1),-o*.8*(v==="L"?1:.7))),M.quaternion.multiply(zs.setFromAxisAngle(F(0,0,1),o*1.4*(v==="L"?1:.7)))}this.b.Pelvis.position.copy(this.fp).lerp(this.rest.Pelvis.p,a);let u=Rr(this.x,this.z),d=zs.setFromAxisAngle(F(0,1,0),this.yaw).clone(),f=Gn.setFromUnitVectors(F(0,1,0),F(0,1,0).lerp(u,s*.6).normalize()).clone(),m=new nt().setFromEuler(new $t((this.back?-1:1)*(Math.PI/2)*s,0,this.roll*s));this.g.quaternion.copy(f).multiply(d).multiply(m);let g=De(0,.13,s);this.g.position.set(this.x,De(this.y0,l,a)+g+r-o*.24*(1-s),this.z);let p=this.gun;this.gv.y-=9.8*e,p.position.addScaledVector(this.gv,e);let x=Pe(p.position.x,p.position.z)+.03;if(p.position.y<x){p.position.y=x,this.gv.set(this.gv.x*.6,0,this.gv.z*.6);let v=F(1,0,0).applyQuaternion(p.quaternion);v.y=0;let T=Rr(p.position.x,p.position.z);v.addScaledVector(T,-v.dot(T)).normalize();let M=T.clone().multiplyScalar(-1),S=M.clone().cross(v);p.quaternion.slerp(Sh.setFromRotationMatrix(bh.makeBasis(v,S,M)),.3)}else p.quaternion.premultiply(Sh.setFromEuler(new $t(this.gw.x*e,this.gw.y*e,this.gw.z*e)))}revive(e){this.dead=0,this.clb=0,this.hp=1,this.first=1,this.boat=null,this.off=0,this.goal=null,this.st="run",this.aim=0,this.port=1,this.sp=5,Object.assign(this,e),this.y=Pe(this.x,this.z);for(let t in this.b)this.rest&&this.b[t].position.copy(this.rest[t].p);this.g.rotation.set(0,this.yaw,0)}pos(e=1.1){return F(this.x,this.y+e,this.z)}};var ut=null,qi,Yo,wh,wg=()=>ut.currentTime,oe={on:!0,start(){if(ut){ut.resume();return}ut=new(window.AudioContext||window.webkitAudioContext),qi=ut.createDynamicsCompressor(),qi.threshold.value=-16,qi.ratio.value=6;let i=ut.createGain();i.gain.value=oe.on?.8:0,qi.connect(i).connect(ut.destination),oe.master=i,wh=ut.createBuffer(1,ut.sampleRate*3,ut.sampleRate);let e=wh.getChannelData(0);for(let c=0;c<e.length;c++)e[c]=Math.random()*2-1;let t=ut.createBuffer(2,ut.sampleRate*2.8,ut.sampleRate);for(let c=0;c<2;c++){let h=t.getChannelData(c),u=0;for(let d=0;d<h.length;d++){let f=d/ut.sampleRate,m=Math.exp(-f*2.3)*(f<.03?f/.03:1)+(Math.abs(f-.19-c*.03)<.02?.6:0)+(Math.abs(f-.43+c*.02)<.03?.35:0);u+=(Math.random()*2-1-u)*(.5*Math.exp(-f*1.4)+.04),h[d]=u*m}}Yo=ut.createConvolver(),Yo.buffer=t;let n=ut.createGain();n.gain.value=.9,Yo.connect(n).connect(qi);let s=ut.createBufferSource();s.buffer=wh,s.loop=!0;let r=ut.createBiquadFilter();r.type="lowpass",r.frequency.value=520;let a=ut.createGain();a.gain.value=.1;let l=ut.createOscillator(),o=ut.createGain();l.frequency.value=.13,o.gain.value=.045,l.connect(o).connect(a.gain),l.start(),s.connect(r).connect(a).connect(qi),s.start(),oe.sea=a,oe.eng=ut.createGain(),oe.eng.gain.value=0;for(let c of[38,57,76.6]){let h=ut.createOscillator();h.type="sawtooth",h.frequency.value=c;let u=ut.createBiquadFilter();u.type="lowpass",u.frequency.value=170,h.connect(u).connect(oe.eng),h.start()}oe.eng.connect(qi)},n(i,e,t,n,s,r,a=1,l=0,o=0,c=1,h=0){if(!ut||!oe.on)return;i=wg()+i+h;let u=ut.createBufferSource();u.buffer=wh,u.playbackRate.value=c;let d=ut.createBiquadFilter();d.type=t,d.Q.value=a,d.frequency.setValueAtTime(n,i),d.frequency.exponentialRampToValueAtTime(Math.max(20,s),i+e);let f=ut.createGain();f.gain.setValueAtTime(r,i),f.gain.exponentialRampToValueAtTime(6e-4,i+e);let m=ut.createStereoPanner();if(m.pan.value=Math.max(-1,Math.min(1,l)),u.connect(d).connect(f).connect(m),m.connect(qi),o){let g=ut.createGain();g.gain.value=o,m.connect(g).connect(Yo)}u.start(i,Math.random()*1.5,e+.05)},o(i,e,t,n,s,r="sine",a=0,l=0){if(!ut||!oe.on)return;i=wg()+i+l;let o=ut.createOscillator(),c=ut.createGain(),h=ut.createStereoPanner();h.pan.value=a,o.type=r,o.frequency.setValueAtTime(t,i),o.frequency.exponentialRampToValueAtTime(Math.max(15,n),i+e),c.gain.setValueAtTime(s,i),c.gain.exponentialRampToValueAtTime(6e-4,i+e),o.connect(c).connect(h).connect(qi),o.start(i),o.stop(i+e+.05)},voice(i){!ut||!oe.on||!i||ut.decodeAudioData(i.slice(0)).then(e=>{if(oe.vn)try{oe.vn.stop()}catch{}let t=oe.vn=ut.createBufferSource(),n=ut.createGain(),s=ut.createBiquadFilter(),r=ut.createGain();t.buffer=e,s.type="highpass",s.frequency.value=180,n.gain.value=1.5,r.gain.value=.16,t.connect(s).connect(n).connect(qi),n.connect(r).connect(Yo),t.start()}).catch(()=>{})},set(i){oe.on=i,oe.master&&(oe.master.gain.value=i?.8:0)},susp(i){ut&&(i?ut.suspend():ut.resume())},rope(){oe.n(0,.5,"bandpass",900,2600,.5,1.2,0,.5),oe.o(0,.25,120,50,.7),oe.n(.05,.9,"highpass",2400,3600,.1,.8,0,.3)},clang(){oe.o(0,.22,2100,1500,.14,"triangle"),oe.o(0,.3,1320,900,.1,"triangle"),oe.n(0,.05,"highpass",3500,2500,.3,2)},grip(){oe.n(0,.13,"bandpass",nf(700,1100),420,.16,1.2)},pin(){oe.n(0,.03,"highpass",4200,3600,.25,6),oe.n(.12,.05,"bandpass",3200,2600,.22,5)},hiss(){oe.n(0,2.2,"highpass",3e3,5200,.22,.6,0,.2),oe.n(0,2.2,"bandpass",1200,2200,.1,2)},flare(){oe.n(0,1.6,"bandpass",700,3200,.4,1.5,0,.6),oe.o(0,.18,180,60,.6)},rifle(i=0,e=0){if(i<3)oe.n(0,.05,"highpass",2600,900,.9,.7,0,.5),oe.n(0,.22,"lowpass",5200,260,1,.8,0,.9),oe.o(0,.16,155,38,.95),oe.n(.03,.9,"lowpass",900,110,.3,.5,0,.8);else{let t=.8/(1+i*.045);oe.n(0,.16,"bandpass",Math.max(420,1700-i*8),240,t,.7,e,.7,1,i/900),oe.n(.02,.7,"lowpass",600,90,t*.35,.5,e,.6,1,i/900)}},mg(i,e){let t=.75/(1+i*.012);oe.n(0,.075,"bandpass",Math.max(650,1500-i*4),380,t,1,e,.45),oe.o(0,.06,150,60,t*.4,"triangle",e)},crack(i){oe.n(0,.05,"highpass",3800,2200,.34,.9,i,.12),oe.n(.005,.16,"bandpass",2600,700,.12,3,i)},hit(i=.25,e=0){oe.n(0,.12,"lowpass",1400,180,i,.8,e)},ping(i){oe.o(0,.35,nf(1900,3400),900,.1,"triangle",i),oe.n(0,.06,"highpass",4e3,3e3,.2,1,i)},boom(i,e=0){let t=1.5/(1+i*.035);oe.n(0,.5,"lowpass",2200,60,t,.6,e,.9,.8,i/700),oe.o(0,.7,82,22,t*1.1,"sine",e,i/700),oe.n(.12,2.6,"lowpass",420,45,t*.55,.5,e,.7,.6,i/700),i<16&&oe.n(.3,1.6,"highpass",2600,1800,.1,.6,e)},far(){oe.n(0,2.4,"lowpass",210,40,.34,.7,nf(-.6,.6),.9,.5),oe.o(0,1.1,48,22,.3)},bolt(){oe.n(0,.045,"bandpass",2400,1700,.3,4),oe.n(.13,.06,"bandpass",1500,1200,.3,3),oe.n(.34,.06,"bandpass",1900,1500,.34,3),oe.n(.47,.05,"bandpass",3e3,2200,.26,5)},step(i,e){if(e){oe.n(0,.09,"lowpass",820,220,.15,.8,0);return}oe.n(0,i?.2:.1,i?"bandpass":"lowpass",i?1100:620,i?500:150,i?.13:.17,.8,0)},ramp(){oe.n(0,.8,"bandpass",500,260,.3,3);for(let i=0;i<9;i++)oe.n(i*.07,.05,"bandpass",1700+i*40,1300,.18,6);oe.n(.85,.5,"lowpass",500,60,.9,.7,0,.6),oe.o(.85,.4,70,28,.7)},breath(){oe.n(0,.5,"bandpass",700,1200,.05,2),oe.n(.6,.6,"bandpass",900,500,.06,2)},heart(){oe.o(0,.12,58,40,.45),oe.o(.17,.12,52,36,.35)}},nf=(i,e)=>i+Math.random()*(e-i);var Eh=class{constructor(e,t,n,s,r,a){Object.assign(this,{x0:e,z0:n,s:r,w:Math.ceil((t-e)/r),h:Math.ceil((s-n)/r)});let l=this.B=new Uint8Array(this.w*this.h);for(let o=0;o<this.h;o++)for(let c=0;c<this.w;c++)(!c||!o||c===this.w-1||o===this.h-1||a(e+(c+.5)*r,n+(o+.5)*r))&&(l[o*this.w+c]=1);this.q=new Int32Array(this.w*this.h*3)}id(e,t){let n=Math.floor((e-this.x0)/this.s),s=Math.floor((t-this.z0)/this.s);return n<0||s<0||n>=this.w||s>=this.h?-1:s*this.w+n}bad(e,t){let n=this.id(e,t);return n<0||this.B[n]===1}free(e,t){let n=this.id(e,t);if(n>=0&&!this.B[n])return n;for(let s=1;s<9;s++)for(let r=0;r<16;r++)if(n=this.id(e+Math.cos(r*.3927)*s*this.s*.8,t+Math.sin(r*.3927)*s*this.s*.8),n>=0&&!this.B[n])return n;return-1}field(e,t){let n=new Float32Array(this.w*this.h).fill(1e6),s=this.free(e,t),r=this.w,a=this.q,l=a.length;if(s<0)return n;let o=0,c=0,h=1;for(n[s]=0,a[c++]=s;h>0;){let u=a[o];o=(o+1)%l,h--;let d=n[u];for(let[f,m]of[[1,1],[-1,1],[r,1],[-r,1],[r+1,1.41],[r-1,1.41],[-r+1,1.41],[-r-1,1.41]]){let g=u+f;if(this.B[g]||m>1&&(this.B[u+(f>0?r:-r)]||this.B[u+(f>0?f-r:f+r)]))continue;let p=d+m*this.s;p<n[g]-.01&&(n[g]=p,a[c]=g,c=(c+1)%l,h++)}}return n}get(e,t,n){if(!e)return 1e6;let s=this.free(t,n);return s<0?1e6:e[s]}dir(e,t,n){let s=this.free(t,n);if(s<0||!e)return[0,0];let r=this.w,a=e[s],l=0,o=0;for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++){let p=s+m*r+g;p<0||p>=e.length||this.B[p]||(Math.abs(g)>1||Math.abs(m)>1)&&this.B[s+Math.round(m/2)*r+Math.round(g/2)]||e[p]<a&&(a=e[p],l=g,o=m)}let c=s%r+l,h=Math.floor(s/r)+o,u=this.x0+(c+.5)*this.s-t,d=this.z0+(h+.5)*this.s-n,f=Math.hypot(u,d)||1;return[u/f,d/f]}wall(e,t,n,s){let r=Math.hypot(n-e,s-t),a=Math.ceil(r/.4);for(let l=1;l<a;l++)if(this.bad(e+(n-e)*l/a,t+(s-t)*l/a))return!0;return!1}};var Aa={ko:{o:{0:"\uC0C1\uB959\uC815\uC774 \uD574\uC548\uC5D0 \uB2FF\uC744 \uB54C\uAE4C\uC9C0 \uB300\uAE30",21:"\uC790\uAC08 \uD574\uBCC0\uC744 \uAC74\uB108 \uC808\uBCBD \uBC11\uAE4C\uC9C0 \uAC00\uAE30",22:"\uAC08\uACE0\uB9AC\uB97C \uC3D8\uC544 \uC808\uBCBD \uC624\uB974\uAE30",23:"\uC808\uBCBD \uC704 \uD3EC\uB300 \uD655\uC778\uD558\uAE30",24:"\uC548\uCABD\uC5D0 \uC228\uAE34 \uB300\uD3EC \uB450 \uBB38 \uD30C\uAD34\uD558\uAE30",25:"\uD3EC\uB300\uB85C \uB3CC\uC544\uC640 \uC2E0\uD638\uD0C4 \uC3D8\uAE30"},s:{0:"",21:"\uBC14\uC704\uC640 \uAD6C\uB369\uC774 \uB4A4\uC5D0 \uC228\uC73C\uBA70 \uB2EC\uB9AC\uC138\uC694",22:"\uAC00\uC6B4\uB370\uB294 \uAC00\uAE5D\uC9C0\uB9CC \uC801\uC774 \uB9CE\uACE0, \uC624\uB978\uCABD \uB05D\uC740 \uBA40\uC9C0\uB9CC \uC870\uC6A9\uD569\uB2C8\uB2E4. \uAC08\uACE0\uB9AC\uB97C \uC3DC \uB4A4 \uC55E\uC73C\uB85C \uBC00\uC5B4 \uC624\uB974\uC138\uC694",23:"\uAD6C\uB369\uC774\uAC00 \uB9CE\uC2B5\uB2C8\uB2E4. \uC219\uC774\uBA74 \uC228\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4",24:"\uB098\uBB34 \uC6B8\uD0C0\uB9AC \uC0AC\uC774\uB97C \uCC3E\uC544\uBCF4\uC138\uC694",25:"\uB0A8\uC740 \uC801\uC744 \uC870\uC2EC\uD558\uC138\uC694"},a:{hook:"\uAC08\uACE0\uB9AC \uC3D8\uAE30",rope:"\uBC27\uC904 \uC7A1\uAE30",therm:"\uB204\uB974\uACE0 \uC788\uAE30: \uB300\uD3EC \uD30C\uAD34",flare:"\uB204\uB974\uACE0 \uC788\uAE30: \uC2E0\uD638\uD0C4",nest:"\uB204\uB974\uACE0 \uC788\uAE30: \uC81C\uC555"},y:{u1:"\uC800 \uC808\uBCBD\uC774 \uC6B0\uB9AC \uBAA9\uD45C\uB2E4! \uBC27\uC904 \uC900\uBE44\uD574!",ramp:"\uBB38 \uC5F4\uB838\uB2E4! \uB098\uAC00! \uB098\uAC00!",mg:"\uAE30\uAD00\uCD1D\uC774\uB2E4! \uC7A5\uC560\uBB3C \uB4A4\uB85C!",go:"\uC3D8\uB294 \uAC8C \uBA48\uCDC4\uB2E4! \uC9C0\uAE08 \uB6F0\uC5B4!",sup:"\uAE30\uAD00\uCD1D\uC774 \uC870\uC6A9\uD574\uC84C\uB2E4! \uC804\uC9C4!",man:"\uD55C \uBA85 \uC4F0\uB7EC\uC84C\uB2E4!",base:"\uC808\uBCBD \uBC11\uC774\uB2E4! \uBC27\uC904 \uAC78\uB838\uB2E4, \uC62C\uB77C\uAC00!",hook:"\uAC08\uACE0\uB9AC\uAC00 \uAC78\uB838\uB2E4! \uC62C\uB77C\uAC00!",side:"\uD3EC\uB300 \uB4A4\uCABD\uC774 \uBE44\uC5C8\uB2E4!",top:"\uC62C\uB77C\uC654\uB2E4! \uD3EC\uB300\uB85C!",empty:"\uB300\uD3EC\uAC00 \uC5C6\uB2E4! \uC804\uC2E0\uC8FC\uBFD0\uC774\uC57C! \uC548\uCABD\uC744 \uCC3E\uC544!",g1:"\uB300\uD3EC \uD558\uB098 \uD30C\uAD34! \uD558\uB098 \uB354 \uC788\uB2E4!",rush:"\uC801\uC774 \uBAB0\uB824\uC628\uB2E4! \uB0A8\uC740 \uB300\uD3EC\uB85C \uC11C\uB458\uB7EC!",g2:"\uB300\uD3EC \uB450 \uBB38 \uB2E4 \uBD80\uC248\uB2E4! \uD3EC\uB300\uB85C \uB3CC\uC544\uAC00!",mg1:"\uAE30\uAD00\uCD1D \uC9C4\uC9C0 \uC81C\uC555!"},n:{US:["\uBBF8\uAD6D","\uC81C2\uB808\uC778\uC800\uB300\uB300 \xB7 \uC808\uBCBD \uC0C1\uB959","\uBC27\uC904\uB85C \uC808\uBCBD\uC744 \uC62C\uB77C \uC228\uAE34 \uB300\uD3EC \uD30C\uAD34"],DE:["\uB3C5\uC77C","\uC81C716\uC0AC\uB2E8 \xB7 \uD574\uC548 \uBC29\uC5B4","\uC0C1\uB959\uAD70\uC744 \uB9C9\uC544 \uBC29\uC5B4\uC120 \uC9C0\uD0A4\uAE30"]},hd:{US:"\uC2E4\uC81C \uD478\uC575\uD2B8 \uB4A4 \uC624\uD06C\uC5D0\uC11C\uB294 \uB808\uC778\uC800 225\uBA85\uC774 \uC57D 30\uBBF8\uD130 \uC808\uBCBD\uC744 \uBC27\uC904\uB85C \uC62C\uB790\uC2B5\uB2C8\uB2E4. \uD3EC\uB300\uC5D0\uB294 \uB300\uD3EC \uB300\uC2E0 \uC804\uC2E0\uC8FC\uAC00 \uB193\uC5EC \uC788\uC5C8\uACE0, \uC9C4\uC9DC \uB300\uD3EC\uB294 \uC548\uCABD\uC5D0\uC11C \uCC3E\uC544 \uBD80\uC248\uC2B5\uB2C8\uB2E4. \uC774\uD2C0 \uB4A4 \uC2F8\uC6B8 \uC218 \uC788\uB294 \uC0AC\uB78C\uC740 \uC57D 90\uBA85\uC774\uC5C8\uC2B5\uB2C8\uB2E4. \uC774 \uAC8C\uC784\uC740 \uC5EC\uB7EC \uD574\uBCC0\uC744 \uD55C \uD574\uC548\uC73C\uB85C \uC774\uC5B4 \uBD99\uC600\uACE0, \uC9C0\uD615\uACFC \uBD84\uB300\uB294 \uC9C0\uC5B4\uB0B8 \uAC83\uC785\uB2C8\uB2E4."},res:(i,e,t,n)=>`\uAC78\uB9B0 \uC2DC\uAC04 ${i} \xB7 \uBD84\uB300 \uC0DD\uC874 ${e}/${t} \xB7 \uB2E4\uC2DC \uC77C\uC5B4\uC120 \uD69F\uC218 ${n}`,left:i=>`\uB0A8\uC740 \uB3D9\uB8CC ${i}\uBA85 \uAC00\uC6B4\uB370 \uD55C \uC0AC\uB78C\uC774 \uC774\uC5B4\uC11C \uC2F8\uC6C1\uB2C8\uB2E4.`,win:{US:"\uD3EC\uB300\uB97C \uCE68\uBB35\uC2DC\uCF30\uC2B5\uB2C8\uB2E4"},lose:"\uBD84\uB300\uAC00 \uBAA8\uB450 \uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4",clr:"\uC801\uC744 \uBAA8\uB450 \uC4F0\uB7EC\uB728\uB838\uC2B5\uB2C8\uB2E4",any:"\uBBF8\uC158\uC744 \uD558\uC9C0 \uC54A\uACE0 \uC801\uC744 \uBAA8\uB450 \uC4F0\uB7EC\uB728\uB824\uB3C4 \uC774\uAE41\uB2C8\uB2E4",dead:"\uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4",deadI:"\uAE30\uAD00\uCD1D\uC774 \uC3E0 \uB54C\uB294 \uC7A5\uC560\uBB3C \uB4A4\uC5D0\uC11C \uC219\uC774\uACE0, \uBA48\uCDC4\uC744 \uB54C \uB2EC\uB9AC\uC138\uC694. \uCD1D\uAD6C\uB97C \uC3D8\uBA74 \uC7A0\uC2DC \uC870\uC6A9\uD574\uC9D1\uB2C8\uB2E4.",again:"\uC774\uC5B4\uC11C \uB2E4\uC2DC",resume:"\uACC4\uC18D\uD558\uAE30",restart:"\uCC98\uC74C\uBD80\uD130",re:"\uB2E4\uC2DC \uACE0\uB974\uAE30",pause:"\uC77C\uC2DC\uC815\uC9C0",sens:"\uC2DC\uC57C \uC18D\uB3C4",son:"\uC18C\uB9AC \uCF1C\uC9D0",soff:"\uC18C\uB9AC \uAEBC\uC9D0",hk:["\uB2E8\uCD95\uD0A4","\uC774\uB3D9","\uD589\uB3D9","\uB458\uB7EC\uBCF4\uAE30","\uB2EC\uB9AC\uAE30"],tch:"\uC67C\uCABD \uC6D0\uC73C\uB85C \uC774\uB3D9, \uD654\uBA74\uC744 \uBC00\uC5B4 \uB458\uB7EC\uBCF4\uAE30. \uC774\uC5B4\uD3F0\uC744 \uB07C\uBA74 \uB354 \uC88B\uC2B5\uB2C8\uB2E4.",F:"\uC0AC\uACA9",A:"\uC870\uC900",R:"\uC7A5\uC804",C:"\uC219\uC774\uAE30",G:"\uC218\uB958\uD0C4",hp:"\uCCB4\uB825",gren:"\uC218\uB958\uD0C4",left2:"\uB0A8\uC740 \uC778\uC6D0",best:"\uCD5C\uACE0 \uAE30\uB85D",cover:"\uC5C4\uD3D0 \uC911",exp:"\uB178\uCD9C\uB428",reload:"\uC7A5\uC804 \uC911",empty:"\uC7A5\uC804\uD558\uC138\uC694"},en:{o:{0:"Wait until the craft reaches the shore",21:"Cross the shingle to the foot of the cliff",22:"Fire a grapnel and climb the cliff",23:"Check the gun battery on the cliff",24:"Destroy the two guns hidden inland",25:"Return to the battery and fire a flare"},s:{0:"",21:"Run between the rocks and craters",22:"The middle is close but guarded, the far right is quiet. Fire the hook, then push forward to climb",23:"Craters are everywhere. Crouch in one to hide",24:"Look among the hedgerow trees",25:"Watch for anyone left"},a:{hook:"Fire grapnel",rope:"Take the rope",therm:"Hold: destroy gun",flare:"Hold: fire flare",nest:"Hold: clear nest"},y:{u1:"That cliff is ours! Get the ropes ready!",ramp:"Ramp down! Go! Go!",mg:"Machine gun! Get behind something!",go:"They stopped firing! Run!",sup:"That gun is quiet! Move up!",man:"Man down!",base:"We are at the cliff! Ropes are up, climb!",hook:"The hook holds! Climb!",side:"The far side is clear!",top:"We are up! To the battery!",empty:"No guns here! Just telephone poles! Search inland!",g1:"One gun gone! There is another!",rush:"They are coming! Get to the last gun!",g2:"Both guns destroyed! Back to the battery!",mg1:"Machine gun nest is out!"},n:{US:["United States","2nd Ranger Battalion \xB7 Cliff assault","Climb by rope, destroy the hidden guns","US"],DE:["Germany","716th Division \xB7 Coastal defence","Stop the landing and hold the line"]},hd:{US:"At the real Pointe du Hoc, 225 Rangers climbed cliffs of about 100 feet by rope. The battery held telephone poles instead of guns; the real guns were found and destroyed inland. Two days later about 90 men could still fight. This game joins several beaches into one coast, and its terrain and squad are invented."},res:(i,e,t,n)=>`Time ${i} \xB7 Squad alive ${e}/${t} \xB7 Got back up ${n}`,left:i=>`One of the ${i} still standing fights on.`,win:{US:"The battery is silent"},lose:"The whole squad is down",clr:"Every enemy is down",any:"You also win by taking out every enemy, mission or not",dead:"You are down",deadI:"Crouch behind obstacles while the guns fire and run when they stop. Shooting at a muzzle keeps it quiet for a moment.",again:"Try again from here",resume:"Resume",restart:"Start over",re:"Choose again",pause:"Paused",sens:"Look speed",son:"Sound on",soff:"Sound off",hk:["Keyboard shortcuts","Move","Action","Look around","Run"],tch:"Move with the left circle, drag anywhere to look. Best with headphones.",F:"Fire",A:"Aim",R:"Reload",C:"Crouch",G:"Grenade",hp:"Health",gren:"Grenades",left2:"Left",best:"Best time",cover:"In cover",exp:"Exposed",reload:"Reloading",empty:"Reload"},ja:{o:{0:"\u4E0A\u9678\u7528\u821F\u8247\u304C\u5CB8\u306B\u7740\u304F\u307E\u3067\u5F85\u3064",21:"\u7802\u5229\u6D5C\u3092\u6E21\u3063\u3066\u5D16\u306E\u4E0B\u307E\u3067\u884C\u304F",22:"\u30D5\u30C3\u30AF\u3092\u6483\u3063\u3066\u5D16\u3092\u767B\u308B",23:"\u5D16\u306E\u4E0A\u306E\u7832\u53F0\u3092\u78BA\u304B\u3081\u308B",24:"\u5185\u9678\u306B\u96A0\u3055\u308C\u305F\u5927\u78322\u9580\u3092\u7834\u58CA\u3059\u308B",25:"\u7832\u53F0\u306B\u623B\u3063\u3066\u4FE1\u53F7\u5F3E\u3092\u6483\u3064"},s:{0:"",21:"\u5CA9\u3084\u7A74\u306B\u96A0\u308C\u306A\u304C\u3089\u8D70\u308A\u307E\u3057\u3087\u3046",22:"\u4E2D\u592E\u306F\u8FD1\u3044\u304C\u6575\u304C\u591A\u304F\u3001\u53F3\u7AEF\u306F\u9060\u3044\u304C\u9759\u304B\u3067\u3059\u3002\u30D5\u30C3\u30AF\u3092\u6483\u3061\u3001\u524D\u306B\u9032\u3093\u3067\u767B\u308A\u307E\u3057\u3087\u3046",23:"\u7A74\u304C\u305F\u304F\u3055\u3093\u3042\u308A\u307E\u3059\u3002\u3057\u3083\u304C\u3080\u3068\u96A0\u308C\u3089\u308C\u307E\u3059",24:"\u751F\u3051\u57A3\u306E\u6728\u306E\u9593\u3092\u63A2\u3057\u307E\u3057\u3087\u3046",25:"\u6B8B\u3063\u305F\u6575\u306B\u6CE8\u610F\u3057\u3066\u304F\u3060\u3055\u3044"},a:{hook:"\u30D5\u30C3\u30AF\u3092\u6483\u3064",rope:"\u30ED\u30FC\u30D7\u3092\u3064\u304B\u3080",therm:"\u9577\u62BC\u3057: \u5927\u7832\u3092\u7834\u58CA",flare:"\u9577\u62BC\u3057: \u4FE1\u53F7\u5F3E",nest:"\u9577\u62BC\u3057: \u5236\u5727"},y:{u1:"\u3042\u306E\u5D16\u304C\u76EE\u6A19\u3060! \u30ED\u30FC\u30D7\u3092\u7528\u610F\u3057\u308D!",ramp:"\u6249\u304C\u958B\u3044\u305F! \u884C\u3051! \u884C\u3051!",mg:"\u6A5F\u95A2\u9283\u3060! \u7269\u9670\u306B\u96A0\u308C\u308D!",go:"\u5C04\u6483\u304C\u6B62\u307E\u3063\u305F! \u4ECA\u3060\u3001\u8D70\u308C!",sup:"\u6A5F\u95A2\u9283\u304C\u9ED9\u3063\u305F! \u524D\u9032!",man:"1\u4EBA\u3084\u3089\u308C\u305F!",base:"\u5D16\u306E\u4E0B\u3060! \u30ED\u30FC\u30D7\u304C\u304B\u304B\u3063\u305F\u3001\u767B\u308C!",hook:"\u30D5\u30C3\u30AF\u304C\u304B\u304B\u3063\u305F! \u767B\u308C!",side:"\u7832\u53F0\u306E\u88CF\u5074\u304C\u7A7A\u3044\u305F\u305E!",top:"\u767B\u308A\u304D\u3063\u305F! \u7832\u53F0\u3078!",empty:"\u5927\u7832\u304C\u306A\u3044! \u96FB\u67F1\u3060\u3051\u3060! \u5185\u9678\u3092\u63A2\u305B!",g1:"\u5927\u7832\u30921\u9580\u7834\u58CA! \u3082\u30461\u9580\u3042\u308B!",rush:"\u6575\u304C\u6765\u308B\u305E! \u6B8B\u308A\u306E\u5927\u7832\u3078\u6025\u3052!",g2:"\u5927\u7832\u306F2\u9580\u3068\u3082\u7834\u58CA\u3057\u305F! \u7832\u53F0\u3078\u623B\u308C!",mg1:"\u6A5F\u95A2\u9283\u9663\u5730\u3092\u5236\u5727!"},n:{US:["\u30A2\u30E1\u30EA\u30AB","\u7B2C2\u30EC\u30F3\u30B8\u30E3\u30FC\u5927\u968A \xB7 \u5D16\u3078\u306E\u4E0A\u9678","\u30ED\u30FC\u30D7\u3067\u5D16\u3092\u767B\u308A\u3001\u96A0\u3055\u308C\u305F\u5927\u7832\u3092\u7834\u58CA","\u30A2\u30E1\u30EA\u30AB"],DE:["\u30C9\u30A4\u30C4","\u7B2C716\u5E2B\u56E3 \xB7 \u6D77\u5CB8\u9632\u885B","\u4E0A\u9678\u8ECD\u3092\u98DF\u3044\u6B62\u3081\u3001\u9632\u885B\u7DDA\u3092\u5B88\u308B"]},hd:{US:"\u5B9F\u969B\u306E\u30AA\u30C3\u30AF\u5CAC\u3067\u306F\u3001225\u4EBA\u306E\u30EC\u30F3\u30B8\u30E3\u30FC\u304C\u7D0430\u30E1\u30FC\u30C8\u30EB\u306E\u5D16\u3092\u30ED\u30FC\u30D7\u3067\u767B\u308A\u307E\u3057\u305F\u3002\u7832\u53F0\u306B\u306F\u5927\u7832\u306E\u4EE3\u308F\u308A\u306B\u96FB\u67F1\u304C\u7F6E\u304B\u308C\u3001\u672C\u7269\u306E\u5927\u7832\u306F\u5185\u9678\u3067\u898B\u3064\u304B\u308A\u7834\u58CA\u3055\u308C\u307E\u3057\u305F\u30022\u65E5\u5F8C\u306B\u6226\u3048\u308B\u5175\u58EB\u306F\u7D0490\u4EBA\u3067\u3057\u305F\u3002\u3053\u306E\u30B2\u30FC\u30E0\u306F\u8907\u6570\u306E\u6D77\u5CB8\u30921\u3064\u306B\u3064\u306A\u3052\u3066\u304A\u308A\u3001\u5730\u5F62\u3068\u5206\u968A\u306F\u5275\u4F5C\u3067\u3059\u3002"},res:(i,e,t,n)=>`\u304B\u304B\u3063\u305F\u6642\u9593 ${i} \xB7 \u5206\u968A\u306E\u751F\u5B58 ${e}/${t} \xB7 \u7ACB\u3061\u76F4\u3063\u305F\u56DE\u6570 ${n}`,left:i=>`\u6B8B\u3063\u305F\u4EF2\u9593${i}\u4EBA\u306E\u3046\u3061\u3001\u3072\u3068\u308A\u304C\u6226\u3044\u7D9A\u3051\u307E\u3059\u3002`,win:{US:"\u7832\u53F0\u3092\u6C88\u9ED9\u3055\u305B\u307E\u3057\u305F"},lose:"\u5206\u968A\u304C\u5168\u54E1\u5012\u308C\u307E\u3057\u305F",clr:"\u6575\u3092\u5168\u54E1\u5012\u3057\u307E\u3057\u305F",any:"\u4EFB\u52D9\u3092\u3057\u306A\u304F\u3066\u3082\u3001\u6575\u3092\u5168\u54E1\u5012\u305B\u3070\u52DD\u3061\u3067\u3059",dead:"\u5012\u308C\u307E\u3057\u305F",deadI:"\u6A5F\u95A2\u9283\u304C\u6483\u3063\u3066\u3044\u308B\u9593\u306F\u969C\u5BB3\u7269\u306E\u5F8C\u308D\u3067\u3057\u3083\u304C\u307F\u3001\u6B62\u307E\u3063\u305F\u3089\u8D70\u308A\u307E\u3057\u3087\u3046\u3002\u9283\u53E3\u3092\u6483\u3064\u3068\u5C11\u3057\u306E\u9593\u9759\u304B\u306B\u306A\u308A\u307E\u3059\u3002",again:"\u3053\u3053\u304B\u3089\u3084\u308A\u76F4\u3059",resume:"\u7D9A\u3051\u308B",restart:"\u6700\u521D\u304B\u3089",re:"\u9078\u3073\u76F4\u3059",pause:"\u4E00\u6642\u505C\u6B62",sens:"\u8996\u70B9\u306E\u901F\u3055",son:"\u30B5\u30A6\u30F3\u30C9 \u30AA\u30F3",soff:"\u30B5\u30A6\u30F3\u30C9 \u30AA\u30D5",hk:["\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u30AD\u30FC","\u79FB\u52D5","\u884C\u52D5","\u8996\u70B9\u79FB\u52D5","\u8D70\u308B"],tch:"\u5DE6\u306E\u5186\u3067\u79FB\u52D5\u3057\u3001\u753B\u9762\u3092\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u898B\u56DE\u3057\u307E\u3059\u3002\u30A4\u30E4\u30DB\u30F3\u306E\u4F7F\u7528\u304C\u304A\u3059\u3059\u3081\u3067\u3059\u3002",F:"\u5C04\u6483",A:"\u7167\u6E96",R:"\u88C5\u586B",C:"\u3057\u3083\u304C\u3080",G:"\u624B\u69B4\u5F3E",hp:"\u4F53\u529B",gren:"\u624B\u69B4\u5F3E",left2:"\u6B8B\u308A",best:"\u6700\u9AD8\u8A18\u9332",cover:"\u906E\u853D\u4E2D",exp:"\u7121\u9632\u5099",reload:"\u88C5\u586B\u4E2D",empty:"\u88C5\u586B\u3057\u3066\u304F\u3060\u3055\u3044"},es:{o:{0:"Espera a que la lancha llegue a la orilla",21:"Cruza la playa de guijarros hasta el pie del acantilado",22:"Dispara el garfio y trepa el acantilado",23:"Comprueba la bater\xEDa del acantilado",24:"Destruye los dos ca\xF1ones ocultos tierra adentro",25:"Vuelve a la bater\xEDa y lanza una bengala"},s:{0:"",21:"Corre entre las rocas y los cr\xE1teres",22:"El centro est\xE1 cerca pero vigilado; el extremo derecho, lejos pero tranquilo. Dispara el garfio y avanza para trepar",23:"Hay cr\xE1teres por todas partes. Ag\xE1chate en uno para esconderte",24:"Busca entre los \xE1rboles del seto",25:"Cuidado con los que queden"},a:{hook:"Disparar el garfio",rope:"Agarrar la cuerda",therm:"Mant\xE9n: destruir ca\xF1\xF3n",flare:"Mant\xE9n: bengala",nest:"Mant\xE9n: despejar"},y:{u1:"\xA1Ese acantilado es nuestro objetivo! \xA1Preparad las cuerdas!",ramp:"\xA1Rampa abajo! \xA1Vamos! \xA1Vamos!",mg:"\xA1Ametralladora! \xA1A cubierto!",go:"\xA1Han dejado de disparar! \xA1Corred!",sup:"\xA1Esa ametralladora calla! \xA1Avanzad!",man:"\xA1Hombre ca\xEDdo!",base:"\xA1Al pie del acantilado! \xA1Cuerdas listas, trepad!",hook:"\xA1El garfio aguanta! \xA1Trepad!",side:"\xA1El otro lado est\xE1 despejado!",top:"\xA1Estamos arriba! \xA1A la bater\xEDa!",empty:"\xA1No hay ca\xF1ones! \xA1Solo postes de tel\xE9fono! \xA1Buscad tierra adentro!",g1:"\xA1Un ca\xF1\xF3n destruido! \xA1Hay otro!",rush:"\xA1Ya vienen! \xA1Al \xFAltimo ca\xF1\xF3n!",g2:"\xA1Los dos ca\xF1ones destruidos! \xA1Volved a la bater\xEDa!",mg1:"\xA1Nido de ametralladora eliminado!"},n:{US:["Estados Unidos","2.\xBA Batall\xF3n Ranger \xB7 Acantilado","Trepa con cuerdas y destruye los ca\xF1ones ocultos","EE. UU."],DE:["Alemania","716.\xAA Divisi\xF3n \xB7 Defensa costera","Frena el desembarco y mant\xE9n la l\xEDnea"]},hd:{US:"En la verdadera Pointe du Hoc, 225 Rangers treparon con cuerdas acantilados de unos 30 metros. En la bater\xEDa hab\xEDa postes de tel\xE9fono en lugar de ca\xF1ones; los aut\xE9nticos se encontraron y destruyeron tierra adentro. Dos d\xEDas despu\xE9s, unos 90 hombres pod\xEDan seguir luchando. Este juego une varias playas en una sola costa, y el terreno y el pelot\xF3n son inventados."},res:(i,e,t,n)=>`Tiempo ${i} \xB7 Pelot\xF3n con vida ${e}/${t} \xB7 Veces que te levantaste ${n}`,left:i=>`Compa\xF1eros en pie: ${i}. Uno de ellos sigue luchando.`,win:{US:"La bater\xEDa guarda silencio"},lose:"Todo el pelot\xF3n ha ca\xEDdo",clr:"Todos los enemigos han ca\xEDdo",any:"Tambi\xE9n ganas si eliminas a todos los enemigos",dead:"Has ca\xEDdo",deadI:"Ag\xE1chate tras los obst\xE1culos mientras disparan las ametralladoras y corre cuando paren. Si disparas a la boca del arma, callar\xE1 un momento.",again:"Reintentar desde aqu\xED",resume:"Continuar",restart:"Empezar de nuevo",re:"Elegir de nuevo",pause:"En pausa",sens:"Velocidad de la vista",son:"Sonido activado",soff:"Sonido desactivado",hk:["Atajos de teclado","Mover","Acci\xF3n","Mirar alrededor","Correr"],tch:"Mu\xE9vete con el c\xEDrculo izquierdo y arrastra la pantalla para mirar. Mejor con auriculares.",F:"Fuego",A:"Apuntar",R:"Recarga",C:"Agachar",G:"Granada",hp:"Salud",gren:"Granadas",left2:"Quedan",best:"Mejor tiempo",cover:"A cubierto",exp:"Al descubierto",reload:"Recargando",empty:"Recarga"},pt:{o:{0:"Espera que a lancha chegue \xE0 costa",21:"Atravessa a praia de seixos at\xE9 \xE0 base da fal\xE9sia",22:"Dispara o gancho e sobe a fal\xE9sia",23:"Verifica a bateria na fal\xE9sia",24:"Destr\xF3i os dois canh\xF5es escondidos no interior",25:"Volta \xE0 bateria e lan\xE7a um sinal luminoso"},s:{0:"",21:"Corre entre as rochas e as crateras",22:"O centro \xE9 perto mas est\xE1 guardado; a ponta direita \xE9 longe mas calma. Dispara o gancho e avan\xE7a para subir",23:"H\xE1 crateras por todo o lado. Agacha-te numa para te esconderes",24:"Procura entre as \xE1rvores da sebe",25:"Cuidado com quem ainda resta"},a:{hook:"Disparar o gancho",rope:"Agarrar a corda",therm:"Mant\xE9m: destruir canh\xE3o",flare:"Mant\xE9m: sinal luminoso",nest:"Mant\xE9m: neutralizar"},y:{u1:"Aquela fal\xE9sia \xE9 o nosso alvo! Preparem as cordas!",ramp:"Rampa em baixo! V\xE3o! V\xE3o!",mg:"Metralhadora! Abriguem-se!",go:"Pararam de disparar! Corram!",sup:"Aquela metralhadora calou-se! Avancem!",man:"Homem ferido!",base:"Estamos na fal\xE9sia! Cordas prontas, subam!",hook:"O gancho est\xE1 preso! Subam!",side:"O outro lado est\xE1 livre!",top:"Cheg\xE1mos ao topo! \xC0 bateria!",empty:"N\xE3o h\xE1 canh\xF5es! S\xF3 postes de telefone! Procurem no interior!",g1:"Um canh\xE3o destru\xEDdo! H\xE1 outro!",rush:"Eles v\xEAm a\xED! Ao \xFAltimo canh\xE3o!",g2:"Os dois canh\xF5es destru\xEDdos! De volta \xE0 bateria!",mg1:"Ninho de metralhadora neutralizado!"},n:{US:["Estados Unidos","2.\xBA Batalh\xE3o Ranger \xB7 Fal\xE9sia","Sobe pela corda e destr\xF3i os canh\xF5es escondidos","EUA"],DE:["Alemanha","716.\xAA Divis\xE3o \xB7 Defesa costeira","Trava o desembarque e mant\xE9m a linha"]},hd:{US:"Na verdadeira Pointe du Hoc, 225 Rangers subiram por cordas fal\xE9sias de cerca de 30 metros. Na bateria havia postes de telefone em vez de canh\xF5es; os verdadeiros foram encontrados e destru\xEDdos no interior. Dois dias depois, cerca de 90 homens ainda podiam combater. Este jogo junta v\xE1rias praias numa s\xF3 costa, e o terreno e o pelot\xE3o s\xE3o inventados."},res:(i,e,t,n)=>`Tempo ${i} \xB7 Pelot\xE3o vivo ${e}/${t} \xB7 Vezes que te levantaste ${n}`,left:i=>`Companheiros de p\xE9: ${i}. Um deles continua a lutar.`,win:{US:"A bateria est\xE1 em sil\xEAncio"},lose:"Todo o pelot\xE3o caiu",clr:"Todos os inimigos ca\xEDram",any:"Tamb\xE9m ganhas se derrubares todos os inimigos",dead:"Ca\xEDste",deadI:"Agacha-te atr\xE1s dos obst\xE1culos enquanto as metralhadoras disparam e corre quando pararem. Disparar contra o cano cala-as por um momento.",again:"Tentar de novo daqui",resume:"Continuar",restart:"Recome\xE7ar",re:"Escolher de novo",pause:"Em pausa",sens:"Velocidade da vista",son:"Som ligado",soff:"Som desligado",hk:["Atalhos de teclado","Mover","A\xE7\xE3o","Olhar \xE0 volta","Correr"],tch:"Move-te com o c\xEDrculo da esquerda e arrasta o ecr\xE3 para olhar. Melhor com auscultadores.",F:"Fogo",A:"Mirar",R:"Recarga",C:"Agachar",G:"Granada",hp:"Vida",gren:"Granadas",left2:"Restam",best:"Melhor tempo",cover:"Abrigado",exp:"Exposto",reload:"A recarregar",empty:"Recarrega"},id:{o:{0:"Tunggu sampai kapal pendarat tiba di pantai",21:"Seberangi pantai kerikil ke kaki tebing",22:"Tembakkan kait dan panjat tebing",23:"Periksa baterai meriam di atas tebing",24:"Hancurkan dua meriam yang disembunyikan di pedalaman",25:"Kembali ke baterai dan tembakkan suar"},s:{0:"",21:"Lari di antara batu dan kawah",22:"Bagian tengah dekat tetapi dijaga, ujung kanan jauh tetapi sepi. Tembakkan kait, lalu maju untuk memanjat",23:"Kawah ada di mana-mana. Jongkok di dalamnya untuk bersembunyi",24:"Cari di antara pepohonan pagar",25:"Waspadai musuh yang tersisa"},a:{hook:"Tembakkan kait",rope:"Pegang tali",therm:"Tahan: hancurkan meriam",flare:"Tahan: tembakkan suar",nest:"Tahan: bersihkan"},y:{u1:"Tebing itu sasaran kita! Siapkan tali!",ramp:"Pintu turun! Maju! Maju!",mg:"Senapan mesin! Berlindung!",go:"Tembakan berhenti! Lari!",sup:"Senapan mesin itu diam! Maju!",man:"Satu orang tumbang!",base:"Kita di kaki tebing! Tali terpasang, panjat!",hook:"Kait tersangkut kuat! Panjat!",side:"Sisi belakang sudah kosong!",top:"Kita sudah di atas! Ke baterai!",empty:"Tidak ada meriam! Hanya tiang telepon! Cari ke pedalaman!",g1:"Satu meriam hancur! Masih ada satu!",rush:"Mereka datang! Cepat ke meriam terakhir!",g2:"Kedua meriam hancur! Kembali ke baterai!",mg1:"Sarang senapan mesin lumpuh!"},n:{US:["Amerika Serikat","Batalion Ranger ke-2 \xB7 Serbuan tebing","Panjat dengan tali, hancurkan meriam tersembunyi","AS"],DE:["Jerman","Divisi ke-716 \xB7 Pertahanan pantai","Hentikan pendaratan dan pertahankan garis"]},hd:{US:"Di Pointe du Hoc yang sebenarnya, 225 Ranger memanjat tebing setinggi sekitar 30 meter dengan tali. Baterai itu berisi tiang telepon, bukan meriam; meriam aslinya ditemukan dan dihancurkan di pedalaman. Dua hari kemudian sekitar 90 orang masih bisa bertempur. Permainan ini menyatukan beberapa pantai menjadi satu, dan medan serta regunya rekaan."},res:(i,e,t,n)=>`Waktu ${i} \xB7 Regu selamat ${e}/${t} \xB7 Bangkit kembali ${n}`,left:i=>`Satu dari ${i} rekan yang tersisa melanjutkan pertempuran.`,win:{US:"Baterai sudah bungkam"},lose:"Seluruh regu tumbang",clr:"Semua musuh telah tumbang",any:"Kamu juga menang jika semua musuh dilumpuhkan",dead:"Kamu tumbang",deadI:"Jongkok di balik rintangan saat senapan mesin menembak dan lari saat berhenti. Menembak moncongnya membuatnya diam sejenak.",again:"Coba lagi dari sini",resume:"Lanjutkan",restart:"Mulai dari awal",re:"Pilih lagi",pause:"Dijeda",sens:"Kecepatan pandangan",son:"Suara nyala",soff:"Suara mati",hk:["Pintasan keyboard","Bergerak","Aksi","Lihat sekeliling","Berlari"],tch:"Bergerak dengan lingkaran kiri, geser layar untuk melihat sekeliling. Lebih seru dengan earphone.",F:"Tembak",A:"Bidik",R:"Isi",C:"Jongkok",G:"Granat",hp:"Nyawa",gren:"Granat",left2:"Tersisa",best:"Waktu terbaik",cover:"Terlindung",exp:"Terbuka",reload:"Mengisi peluru",empty:"Isi peluru"},de:{o:{0:"Warte, bis das Boot das Ufer erreicht",21:"\xDCber den Kiesstrand zum Fu\xDF der Klippe",22:"Schie\xDF den Enterhaken und erklimme die Klippe",23:"\xDCberpr\xFCfe die Batterie auf der Klippe",24:"Zerst\xF6re die zwei Gesch\xFCtze im Hinterland",25:"Zur\xFCck zur Batterie und Leuchtkugel abschie\xDFen"},s:{0:"",21:"Lauf zwischen Felsen und Kratern",22:"Die Mitte ist nah, aber bewacht, ganz rechts ist es weit, aber ruhig. Schie\xDF den Haken und geh vorw\xE4rts, um zu klettern",23:"\xDCberall sind Krater. Duck dich hinein, um dich zu verstecken",24:"Such zwischen den B\xE4umen der Hecke",25:"Achte auf verbliebene Gegner"},a:{hook:"Enterhaken schie\xDFen",rope:"Seil greifen",therm:"Halten: Gesch\xFCtz zerst\xF6ren",flare:"Halten: Leuchtkugel",nest:"Halten: ausschalten"},y:{u1:"Die Klippe ist unser Ziel! Seile bereit machen!",ramp:"Rampe unten! Los! Los!",mg:"Maschinengewehr! In Deckung!",go:"Sie feuern nicht mehr! Lauft!",sup:"Das MG schweigt! Vorr\xFCcken!",man:"Mann getroffen!",base:"Wir sind an der Klippe! Seile h\xE4ngen, klettert!",hook:"Der Haken h\xE4lt! Klettert!",side:"Die andere Seite ist frei!",top:"Wir sind oben! Zur Batterie!",empty:"Keine Gesch\xFCtze! Nur Telefonmasten! Sucht im Hinterland!",g1:"Ein Gesch\xFCtz zerst\xF6rt! Es gibt noch eins!",rush:"Sie kommen! Schnell zum letzten Gesch\xFCtz!",g2:"Beide Gesch\xFCtze zerst\xF6rt! Zur\xFCck zur Batterie!",mg1:"MG-Nest ausgeschaltet!"},n:{US:["USA","2. Ranger-Bataillon \xB7 Klippensturm","Am Seil hinauf, versteckte Gesch\xFCtze zerst\xF6ren","USA"],DE:["Deutschland","716. Division \xB7 K\xFCstenverteidigung","Die Landung aufhalten und die Linie halten"]},hd:{US:"Am echten Pointe du Hoc kletterten 225 Ranger an Seilen rund 30 Meter hohe Klippen hinauf. In der Batterie lagen Telefonmasten statt Gesch\xFCtze; die echten wurden im Hinterland gefunden und zerst\xF6rt. Zwei Tage sp\xE4ter waren noch etwa 90 Mann kampff\xE4hig. Dieses Spiel f\xFCgt mehrere Str\xE4nde zu einer K\xFCste zusammen; Gel\xE4nde und Trupp sind erfunden."},res:(i,e,t,n)=>`Zeit ${i} \xB7 Trupp am Leben ${e}/${t} \xB7 Wieder aufgestanden ${n}`,left:i=>`Noch auf den Beinen: ${i}. Einer davon k\xE4mpft weiter.`,win:{US:"Die Batterie schweigt"},lose:"Der ganze Trupp ist gefallen",clr:"Alle Gegner sind gefallen",any:"Du gewinnst auch, wenn du alle Gegner ausschaltest",dead:"Du bist gefallen",deadI:"Duck dich hinter Hindernisse, solange die Maschinengewehre feuern, und lauf, wenn sie schweigen. Sch\xFCsse auf die M\xFCndung bringen sie kurz zum Schweigen.",again:"Von hier weiterversuchen",resume:"Weiter",restart:"Neu beginnen",re:"Neu w\xE4hlen",pause:"Pause",sens:"Blicktempo",son:"Ton an",soff:"Ton aus",hk:["Tastenk\xFCrzel","Bewegen","Aktion","Umsehen","Rennen"],tch:"Mit dem linken Kreis bewegen, \xFCber den Bildschirm ziehen, um dich umzusehen. Am besten mit Kopfh\xF6rern.",F:"Feuer",A:"Zielen",R:"Laden",C:"Ducken",G:"Granate",hp:"Leben",gren:"Granaten",left2:"\xDCbrig",best:"Bestzeit",cover:"In Deckung",exp:"Ungesch\xFCtzt",reload:"L\xE4dt nach",empty:"Nachladen"},it:{o:{0:"Aspetta che il mezzo da sbarco tocchi la riva",21:"Attraversa i ciottoli fino ai piedi della scogliera",22:"Lancia il rampino e scala la scogliera",23:"Controlla la batteria sulla scogliera",24:"Distruggi i due cannoni nascosti nell\u2019entroterra",25:"Torna alla batteria e lancia un razzo"},s:{0:"",21:"Corri tra le rocce e i crateri",22:"Il centro \xE8 vicino ma sorvegliato, l\u2019estrema destra \xE8 lontana ma tranquilla. Lancia il rampino e vai avanti per salire",23:"Ci sono crateri ovunque. Abbassati in uno per nasconderti",24:"Cerca tra gli alberi della siepe",25:"Attenzione a chi \xE8 rimasto"},a:{hook:"Lancia il rampino",rope:"Afferra la corda",therm:"Tieni premuto: distruggi",flare:"Tieni premuto: razzo",nest:"Tieni premuto: neutralizza"},y:{u1:"Quella scogliera \xE8 il nostro obiettivo! Preparate le corde!",ramp:"Rampa gi\xF9! Via! Via!",mg:"Mitragliatrice! Al riparo!",go:"Hanno smesso di sparare! Correte!",sup:"Quella mitragliatrice tace! Avanti!",man:"Uomo a terra!",base:"Siamo alla scogliera! Corde pronte, salite!",hook:"Il rampino tiene! Salite!",side:"L\u2019altro lato \xE8 libero!",top:"Siamo in cima! Alla batteria!",empty:"Niente cannoni! Solo pali del telefono! Cercate nell\u2019entroterra!",g1:"Un cannone distrutto! Ce n\u2019\xE8 un altro!",rush:"Stanno arrivando! All\u2019ultimo cannone!",g2:"Cannoni distrutti! Tornate alla batteria!",mg1:"Nido di mitragliatrice neutralizzato!"},n:{US:["Stati Uniti","2\xBA Battaglione Ranger \xB7 Scogliera","Sali con la corda e distruggi i cannoni nascosti","USA"],DE:["Germania","716\xAA Divisione \xB7 Difesa costiera","Ferma lo sbarco e tieni la linea"]},hd:{US:"Alla vera Pointe du Hoc 225 Ranger scalarono con le corde scogliere di circa 30 metri. Nella batteria c\u2019erano pali del telefono al posto dei cannoni; quelli veri furono trovati e distrutti nell\u2019entroterra. Due giorni dopo circa 90 uomini potevano ancora combattere. Questo gioco unisce pi\xF9 spiagge in un\u2019unica costa; il terreno e la squadra sono inventati."},res:(i,e,t,n)=>`Tempo ${i} \xB7 Squadra in vita ${e}/${t} \xB7 Volte che ti sei rialzato ${n}`,left:i=>`Compagni ancora in piedi: ${i}. Uno di loro continua a combattere.`,win:{US:"La batteria tace"},lose:"Tutta la squadra \xE8 a terra",clr:"Tutti i nemici sono caduti",any:"Vinci anche se elimini tutti i nemici",dead:"Sei a terra",deadI:"Abbassati dietro gli ostacoli mentre le mitragliatrici sparano e corri quando si fermano. Sparare alla bocca da fuoco le zittisce per un attimo.",again:"Riprova da qui",resume:"Continua",restart:"Ricomincia",re:"Scegli di nuovo",pause:"In pausa",sens:"Velocit\xE0 visuale",son:"Audio attivo",soff:"Audio disattivato",hk:["Scorciatoie da tastiera","Muoversi","Azione","Guardarsi intorno","Correre"],tch:"Muoviti con il cerchio a sinistra, trascina lo schermo per guardarti intorno. Meglio con le cuffie.",F:"Fuoco",A:"Mira",R:"Ricarica",C:"Gi\xF9",G:"Granata",hp:"Salute",gren:"Granate",left2:"Rimasti",best:"Miglior tempo",cover:"Al riparo",exp:"Allo scoperto",reload:"Ricarica in corso",empty:"Ricarica"},th:{o:{0:"\u0E23\u0E2D\u0E08\u0E19\u0E01\u0E27\u0E48\u0E32\u0E40\u0E23\u0E37\u0E2D\u0E22\u0E01\u0E1E\u0E25\u0E08\u0E30\u0E16\u0E36\u0E07\u0E1D\u0E31\u0E48\u0E07",21:"\u0E02\u0E49\u0E32\u0E21\u0E2B\u0E32\u0E14\u0E01\u0E23\u0E27\u0E14\u0E44\u0E1B\u0E22\u0E31\u0E07\u0E15\u0E35\u0E19\u0E1C\u0E32",22:"\u0E22\u0E34\u0E07\u0E15\u0E30\u0E02\u0E2D\u0E41\u0E25\u0E49\u0E27\u0E1B\u0E35\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32",23:"\u0E15\u0E23\u0E27\u0E08\u0E14\u0E39\u0E10\u0E32\u0E19\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E1A\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32",24:"\u0E17\u0E33\u0E25\u0E32\u0E22\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E2A\u0E2D\u0E07\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E17\u0E35\u0E48\u0E0B\u0E48\u0E2D\u0E19\u0E2D\u0E22\u0E39\u0E48\u0E14\u0E49\u0E32\u0E19\u0E43\u0E19",25:"\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E41\u0E25\u0E49\u0E27\u0E22\u0E34\u0E07\u0E1E\u0E25\u0E38\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13"},s:{0:"",21:"\u0E27\u0E34\u0E48\u0E07\u0E2B\u0E25\u0E1A\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E42\u0E02\u0E14\u0E2B\u0E34\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E25\u0E38\u0E21\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",22:"\u0E15\u0E23\u0E07\u0E01\u0E25\u0E32\u0E07\u0E43\u0E01\u0E25\u0E49\u0E41\u0E15\u0E48\u0E21\u0E35\u0E28\u0E31\u0E15\u0E23\u0E39\u0E40\u0E1D\u0E49\u0E32 \u0E02\u0E27\u0E32\u0E2A\u0E38\u0E14\u0E44\u0E01\u0E25\u0E41\u0E15\u0E48\u0E40\u0E07\u0E35\u0E22\u0E1A \u0E22\u0E34\u0E07\u0E15\u0E30\u0E02\u0E2D\u0E41\u0E25\u0E49\u0E27\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E1B\u0E35\u0E19",23:"\u0E21\u0E35\u0E2B\u0E25\u0E38\u0E21\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48\u0E17\u0E31\u0E48\u0E27 \u0E22\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E43\u0E19\u0E2B\u0E25\u0E38\u0E21\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0B\u0E48\u0E2D\u0E19\u0E44\u0E14\u0E49",24:"\u0E25\u0E2D\u0E07\u0E2B\u0E32\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E41\u0E19\u0E27\u0E15\u0E49\u0E19\u0E44\u0E21\u0E49",25:"\u0E23\u0E30\u0E27\u0E31\u0E07\u0E28\u0E31\u0E15\u0E23\u0E39\u0E17\u0E35\u0E48\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E2D\u0E22\u0E39\u0E48"},a:{hook:"\u0E22\u0E34\u0E07\u0E15\u0E30\u0E02\u0E2D",rope:"\u0E08\u0E31\u0E1A\u0E40\u0E0A\u0E37\u0E2D\u0E01",therm:"\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07: \u0E17\u0E33\u0E25\u0E32\u0E22\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48",flare:"\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07: \u0E22\u0E34\u0E07\u0E1E\u0E25\u0E38\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13",nest:"\u0E01\u0E14\u0E04\u0E49\u0E32\u0E07: \u0E01\u0E33\u0E08\u0E31\u0E14"},y:{u1:"\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E19\u0E31\u0E48\u0E19\u0E04\u0E37\u0E2D\u0E40\u0E1B\u0E49\u0E32\u0E2B\u0E21\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32! \u0E40\u0E15\u0E23\u0E35\u0E22\u0E21\u0E40\u0E0A\u0E37\u0E2D\u0E01!",ramp:"\u0E1B\u0E23\u0E30\u0E15\u0E39\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E25\u0E49\u0E27! \u0E44\u0E1B! \u0E44\u0E1B!",mg:"\u0E1B\u0E37\u0E19\u0E01\u0E25! \u0E2B\u0E32\u0E17\u0E35\u0E48\u0E01\u0E33\u0E1A\u0E31\u0E07!",go:"\u0E2B\u0E22\u0E38\u0E14\u0E22\u0E34\u0E07\u0E41\u0E25\u0E49\u0E27! \u0E27\u0E34\u0E48\u0E07\u0E40\u0E25\u0E22!",sup:"\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E40\u0E07\u0E35\u0E22\u0E1A\u0E41\u0E25\u0E49\u0E27! \u0E23\u0E38\u0E01\u0E2B\u0E19\u0E49\u0E32!",man:"\u0E21\u0E35\u0E04\u0E19\u0E25\u0E49\u0E21!",base:"\u0E16\u0E36\u0E07\u0E15\u0E35\u0E19\u0E1C\u0E32\u0E41\u0E25\u0E49\u0E27! \u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E1E\u0E23\u0E49\u0E2D\u0E21 \u0E1B\u0E35\u0E19\u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B!",hook:"\u0E15\u0E30\u0E02\u0E2D\u0E40\u0E01\u0E32\u0E30\u0E41\u0E19\u0E48\u0E19\u0E41\u0E25\u0E49\u0E27! \u0E1B\u0E35\u0E19!",side:"\u0E2D\u0E35\u0E01\u0E14\u0E49\u0E32\u0E19\u0E42\u0E25\u0E48\u0E07\u0E41\u0E25\u0E49\u0E27!",top:"\u0E02\u0E36\u0E49\u0E19\u0E21\u0E32\u0E44\u0E14\u0E49\u0E41\u0E25\u0E49\u0E27! \u0E44\u0E1B\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19\u0E1B\u0E37\u0E19!",empty:"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48! \u0E21\u0E35\u0E41\u0E15\u0E48\u0E40\u0E2A\u0E32\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C! \u0E44\u0E1B\u0E2B\u0E32\u0E14\u0E49\u0E32\u0E19\u0E43\u0E19!",g1:"\u0E17\u0E33\u0E25\u0E32\u0E22\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E44\u0E14\u0E49\u0E2B\u0E19\u0E36\u0E48\u0E07! \u0E22\u0E31\u0E07\u0E21\u0E35\u0E2D\u0E35\u0E01!",rush:"\u0E1E\u0E27\u0E01\u0E40\u0E02\u0E32\u0E01\u0E33\u0E25\u0E31\u0E07\u0E21\u0E32! \u0E23\u0E35\u0E1A\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E1B\u0E37\u0E19\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E2A\u0E38\u0E14\u0E17\u0E49\u0E32\u0E22!",g2:"\u0E17\u0E33\u0E25\u0E32\u0E22\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E04\u0E23\u0E1A\u0E41\u0E25\u0E49\u0E27! \u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E10\u0E32\u0E19\u0E1B\u0E37\u0E19!",mg1:"\u0E01\u0E33\u0E08\u0E31\u0E14\u0E23\u0E31\u0E07\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E41\u0E25\u0E49\u0E27!"},n:{US:["\u0E2A\u0E2B\u0E23\u0E31\u0E10\u0E2D\u0E40\u0E21\u0E23\u0E34\u0E01\u0E32","\u0E01\u0E2D\u0E07\u0E1E\u0E31\u0E19\u0E40\u0E23\u0E19\u0E40\u0E08\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48 2 \xB7 \u0E1A\u0E38\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32","\u0E44\u0E15\u0E48\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E02\u0E36\u0E49\u0E19\u0E44\u0E1B\u0E17\u0E33\u0E25\u0E32\u0E22\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E17\u0E35\u0E48\u0E0B\u0E48\u0E2D\u0E19\u0E2D\u0E22\u0E39\u0E48","\u0E2A\u0E2B\u0E23\u0E31\u0E10\u0E2F"],DE:["\u0E40\u0E22\u0E2D\u0E23\u0E21\u0E19\u0E35","\u0E01\u0E2D\u0E07\u0E1E\u0E25\u0E17\u0E35\u0E48 716 \xB7 \u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E0A\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07","\u0E2B\u0E22\u0E38\u0E14\u0E01\u0E32\u0E23\u0E22\u0E01\u0E1E\u0E25\u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E41\u0E19\u0E27\u0E44\u0E27\u0E49"]},hd:{US:"\u0E17\u0E35\u0E48\u0E1B\u0E27\u0E07\u0E15\u0E4C\u0E14\u0E39\u0E2D\u0E47\u0E2D\u0E01\u0E02\u0E2D\u0E07\u0E08\u0E23\u0E34\u0E07 \u0E40\u0E23\u0E19\u0E40\u0E08\u0E2D\u0E23\u0E4C 225 \u0E19\u0E32\u0E22\u0E44\u0E15\u0E48\u0E40\u0E0A\u0E37\u0E2D\u0E01\u0E02\u0E36\u0E49\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E1C\u0E32\u0E2A\u0E39\u0E07\u0E23\u0E32\u0E27 30 \u0E40\u0E21\u0E15\u0E23 \u0E43\u0E19\u0E10\u0E32\u0E19\u0E1B\u0E37\u0E19\u0E21\u0E35\u0E40\u0E2A\u0E32\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C\u0E27\u0E32\u0E07\u0E41\u0E17\u0E19\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48 \u0E2A\u0E48\u0E27\u0E19\u0E1B\u0E37\u0E19\u0E08\u0E23\u0E34\u0E07\u0E16\u0E39\u0E01\u0E1E\u0E1A\u0E41\u0E25\u0E30\u0E17\u0E33\u0E25\u0E32\u0E22\u0E17\u0E35\u0E48\u0E14\u0E49\u0E32\u0E19\u0E43\u0E19 \u0E2A\u0E2D\u0E07\u0E27\u0E31\u0E19\u0E15\u0E48\u0E2D\u0E21\u0E32\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E1C\u0E39\u0E49\u0E17\u0E35\u0E48\u0E22\u0E31\u0E07\u0E2A\u0E39\u0E49\u0E44\u0E14\u0E49\u0E23\u0E32\u0E27 90 \u0E19\u0E32\u0E22 \u0E40\u0E01\u0E21\u0E19\u0E35\u0E49\u0E23\u0E27\u0E21\u0E2B\u0E25\u0E32\u0E22\u0E0A\u0E32\u0E22\u0E2B\u0E32\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E20\u0E39\u0E21\u0E34\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28\u0E41\u0E25\u0E30\u0E2B\u0E21\u0E39\u0E48\u0E17\u0E2B\u0E32\u0E23\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E07"},res:(i,e,t,n)=>`\u0E40\u0E27\u0E25\u0E32 ${i} \xB7 \u0E2B\u0E21\u0E39\u0E48\u0E17\u0E35\u0E48\u0E23\u0E2D\u0E14 ${e}/${t} \xB7 \u0E25\u0E38\u0E01\u0E02\u0E36\u0E49\u0E19\u0E43\u0E2B\u0E21\u0E48 ${n} \u0E04\u0E23\u0E31\u0E49\u0E07`,left:i=>`\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E40\u0E2B\u0E25\u0E37\u0E2D ${i} \u0E04\u0E19 \u0E2B\u0E19\u0E36\u0E48\u0E07\u0E43\u0E19\u0E19\u0E31\u0E49\u0E19\u0E08\u0E30\u0E2A\u0E39\u0E49\u0E15\u0E48\u0E2D`,win:{US:"\u0E10\u0E32\u0E19\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E40\u0E07\u0E35\u0E22\u0E1A\u0E25\u0E07\u0E41\u0E25\u0E49\u0E27"},lose:"\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E39\u0E48\u0E25\u0E49\u0E21\u0E25\u0E07\u0E41\u0E25\u0E49\u0E27",clr:"\u0E28\u0E31\u0E15\u0E23\u0E39\u0E25\u0E49\u0E21\u0E2B\u0E21\u0E14\u0E41\u0E25\u0E49\u0E27",any:"\u0E44\u0E21\u0E48\u0E17\u0E33\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E01\u0E47\u0E0A\u0E19\u0E30\u0E44\u0E14\u0E49 \u0E16\u0E49\u0E32\u0E25\u0E49\u0E21\u0E28\u0E31\u0E15\u0E23\u0E39\u0E44\u0E14\u0E49\u0E2B\u0E21\u0E14",dead:"\u0E04\u0E38\u0E13\u0E25\u0E49\u0E21\u0E25\u0E07\u0E41\u0E25\u0E49\u0E27",deadI:"\u0E22\u0E48\u0E2D\u0E15\u0E31\u0E27\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E34\u0E48\u0E07\u0E01\u0E35\u0E14\u0E02\u0E27\u0E32\u0E07\u0E02\u0E13\u0E30\u0E17\u0E35\u0E48\u0E1B\u0E37\u0E19\u0E01\u0E25\u0E22\u0E34\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E27\u0E34\u0E48\u0E07\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E1B\u0E37\u0E19\u0E2B\u0E22\u0E38\u0E14 \u0E16\u0E49\u0E32\u0E22\u0E34\u0E07\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E1B\u0E32\u0E01\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E01\u0E1B\u0E37\u0E19 \u0E1B\u0E37\u0E19\u0E08\u0E30\u0E40\u0E07\u0E35\u0E22\u0E1A\u0E44\u0E1B\u0E04\u0E23\u0E39\u0E48\u0E2B\u0E19\u0E36\u0E48\u0E07",again:"\u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E08\u0E32\u0E01\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49",resume:"\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D",restart:"\u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E15\u0E49\u0E19",re:"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E43\u0E2B\u0E21\u0E48",pause:"\u0E2B\u0E22\u0E38\u0E14\u0E0A\u0E31\u0E48\u0E27\u0E04\u0E23\u0E32\u0E27",sens:"\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E47\u0E27\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07",son:"\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E2D\u0E22\u0E39\u0E48",soff:"\u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E2D\u0E22\u0E39\u0E48",hk:["\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E31\u0E14","\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48","\u0E17\u0E33\u0E2A\u0E34\u0E48\u0E07\u0E15\u0E48\u0E32\u0E07 \u0E46","\u0E21\u0E2D\u0E07\u0E23\u0E2D\u0E1A \u0E46","\u0E27\u0E34\u0E48\u0E07"],tch:"\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E17\u0E35\u0E48\u0E14\u0E49\u0E27\u0E22\u0E27\u0E07\u0E01\u0E25\u0E21\u0E14\u0E49\u0E32\u0E19\u0E0B\u0E49\u0E32\u0E22 \u0E25\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E21\u0E2D\u0E07\u0E23\u0E2D\u0E1A \u0E46 \u0E43\u0E2A\u0E48\u0E2B\u0E39\u0E1F\u0E31\u0E07\u0E08\u0E30\u0E2A\u0E19\u0E38\u0E01\u0E22\u0E34\u0E48\u0E07\u0E02\u0E36\u0E49\u0E19",F:"\u0E22\u0E34\u0E07",A:"\u0E40\u0E25\u0E47\u0E07",R:"\u0E1A\u0E23\u0E23\u0E08\u0E38",C:"\u0E22\u0E48\u0E2D\u0E15\u0E31\u0E27",G:"\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14",hp:"\u0E1E\u0E25\u0E31\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15",gren:"\u0E23\u0E30\u0E40\u0E1A\u0E34\u0E14\u0E21\u0E37\u0E2D",left2:"\u0E40\u0E2B\u0E25\u0E37\u0E2D",best:"\u0E40\u0E27\u0E25\u0E32\u0E14\u0E35\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14",cover:"\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E19\u0E17\u0E35\u0E48\u0E01\u0E33\u0E1A\u0E31\u0E07",exp:"\u0E44\u0E21\u0E48\u0E21\u0E35\u0E17\u0E35\u0E48\u0E01\u0E33\u0E1A\u0E31\u0E07",reload:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19",empty:"\u0E1A\u0E23\u0E23\u0E08\u0E38\u0E01\u0E23\u0E30\u0E2A\u0E38\u0E19"},sv:{o:{0:"V\xE4nta tills b\xE5ten n\xE5r stranden",21:"Ta dig \xF6ver stenstranden till klippans fot",22:"Skjut \xE4nterhaken och kl\xE4ttra uppf\xF6r klippan",23:"Unders\xF6k batteriet p\xE5 klippan",24:"F\xF6rst\xF6r de tv\xE5 kanonerna som g\xF6mts in\xE5t land",25:"\xC5terv\xE4nd till batteriet och skjut en signalraket"},s:{0:"",21:"Spring mellan klipporna och kratrarna",22:"Mitten \xE4r n\xE4ra men bevakad, l\xE4ngst till h\xF6ger \xE4r det l\xE5ngt men lugnt. Skjut haken och g\xE5 fram\xE5t f\xF6r att kl\xE4ttra",23:"Det finns kratrar \xF6verallt. Huka dig i en f\xF6r att g\xF6mma dig",24:"Leta bland tr\xE4den i h\xE4cken",25:"Se upp f\xF6r dem som \xE4r kvar"},a:{hook:"Skjut \xE4nterhaken",rope:"Ta repet",therm:"H\xE5ll in: f\xF6rst\xF6r kanonen",flare:"H\xE5ll in: signalraket",nest:"H\xE5ll in: sl\xE5 ut"},y:{u1:"Den klippan \xE4r v\xE5rt m\xE5l! G\xF6r repen redo!",ramp:"Rampen \xE4r nere! Spring! Spring!",mg:"Kulspruta! Ta skydd!",go:"De har slutat skjuta! Spring!",sup:"Den kulsprutan \xE4r tyst! Fram\xE5t!",man:"Man nere!",base:"Vi \xE4r vid klippan! Repen sitter, kl\xE4ttra!",hook:"Haken sitter! Kl\xE4ttra!",side:"Andra sidan \xE4r fri!",top:"Vi \xE4r uppe! Till batteriet!",empty:"Inga kanoner! Bara telefonstolpar! Leta in\xE5t land!",g1:"En kanon f\xF6rst\xF6rd! Det finns en till!",rush:"De kommer! Skynda till sista kanonen!",g2:"B\xE5da kanonerna f\xF6rst\xF6rda! Tillbaka till batteriet!",mg1:"Kulspruten\xE4stet \xE4r utslaget!"},n:{US:["USA","2:a Rangerbataljonen \xB7 Klippan","Kl\xE4ttra med rep och f\xF6rst\xF6r de g\xF6mda kanonerna","USA"],DE:["Tyskland","716:e divisionen \xB7 Kustf\xF6rsvar","Stoppa landstigningen och h\xE5ll linjen"]},hd:{US:"Vid det verkliga Pointe du Hoc kl\xE4ttrade 225 Rangers med rep uppf\xF6r omkring 30 meter h\xF6ga klippor. I batteriet l\xE5g telefonstolpar i st\xE4llet f\xF6r kanoner; de riktiga hittades och f\xF6rst\xF6rdes in\xE5t land. Tv\xE5 dagar senare kunde omkring 90 man fortfarande strida. Spelet fogar ihop flera str\xE4nder till en kust, och terr\xE4ngen och gruppen \xE4r p\xE5hittade."},res:(i,e,t,n)=>`Tid ${i} \xB7 Gruppen vid liv ${e}/${t} \xB7 Reste dig igen ${n}`,left:i=>`En av de ${i} som \xE4r kvar strider vidare.`,win:{US:"Batteriet \xE4r tystat"},lose:"Hela gruppen har fallit",clr:"Alla fiender har fallit",any:"Du vinner ocks\xE5 om du sl\xE5r ut alla fiender",dead:"Du har fallit",deadI:"Huka dig bakom hinder medan kulsprutorna skjuter och spring n\xE4r de slutar. Skott mot mynningen tystar dem en stund.",again:"F\xF6rs\xF6k igen h\xE4rifr\xE5n",resume:"Forts\xE4tt",restart:"B\xF6rja om",re:"V\xE4lj igen",pause:"Pausat",sens:"Blickhastighet",son:"Ljud p\xE5",soff:"Ljud av",hk:["Kortkommandon","G\xE5","Handling","Se dig omkring","Springa"],tch:"G\xE5 med den v\xE4nstra cirkeln och dra p\xE5 sk\xE4rmen f\xF6r att se dig omkring. B\xE4st med h\xF6rlurar.",F:"Skjut",A:"Sikta",R:"Ladda",C:"Huka",G:"Granat",hp:"H\xE4lsa",gren:"Granater",left2:"Kvar",best:"B\xE4sta tid",cover:"I skydd",exp:"Oskyddad",reload:"Laddar om",empty:"Ladda om"},fr:{o:{0:"Attendez que la barge atteigne le rivage",21:"Traversez les galets jusqu\u2019au pied de la falaise",22:"Tirez le grappin et escaladez la falaise",23:"Inspectez la batterie sur la falaise",24:"D\xE9truisez les deux canons cach\xE9s dans les terres",25:"Retournez \xE0 la batterie et tirez une fus\xE9e"},s:{0:"",21:"Courez entre les rochers et les crat\xE8res",22:"Le milieu est proche mais gard\xE9, l\u2019extr\xEAme droite est loin mais calme. Tirez le grappin puis avancez pour grimper",23:"Il y a des crat\xE8res partout. Baissez-vous dedans pour vous cacher",24:"Cherchez entre les arbres de la haie",25:"Attention \xE0 ceux qui restent"},a:{hook:"Tirer le grappin",rope:"Saisir la corde",therm:"Maintenir : d\xE9truire le canon",flare:"Maintenir : fus\xE9e",nest:"Maintenir : neutraliser"},y:{u1:"Cette falaise est notre objectif ! Pr\xE9parez les cordes !",ramp:"Rampe baiss\xE9e ! Allez ! Allez !",mg:"Mitrailleuse ! \xC0 couvert !",go:"Ils ne tirent plus ! Courez !",sup:"La mitrailleuse s\u2019est tue ! En avant !",man:"Homme \xE0 terre !",base:"On est au pied de la falaise ! Les cordes sont pr\xEAtes, grimpez !",hook:"Le grappin tient ! Grimpez !",side:"L\u2019autre c\xF4t\xE9 est d\xE9gag\xE9 !",top:"On est en haut ! \xC0 la batterie !",empty:"Pas de canons ! Que des poteaux t\xE9l\xE9phoniques ! Cherchez dans les terres !",g1:"Un canon d\xE9truit ! Il y en a un autre !",rush:"Ils arrivent ! Vite, au dernier canon !",g2:"Les deux canons sont d\xE9truits ! Retour \xE0 la batterie !",mg1:"Nid de mitrailleuse neutralis\xE9 !"},n:{US:["\xC9tats-Unis","2e bataillon de Rangers \xB7 Falaise","Grimpez \xE0 la corde et d\xE9truisez les canons cach\xE9s","USA"],DE:["Allemagne","716e division \xB7 D\xE9fense c\xF4ti\xE8re","Arr\xEAtez le d\xE9barquement et tenez la ligne"]},hd:{US:"\xC0 la vraie pointe du Hoc, 225 Rangers ont escalad\xE9 \xE0 la corde des falaises d\u2019environ 30 m\xE8tres. La batterie abritait des poteaux t\xE9l\xE9phoniques \xE0 la place des canons ; les vrais ont \xE9t\xE9 trouv\xE9s et d\xE9truits dans les terres. Deux jours plus tard, environ 90 hommes pouvaient encore se battre. Ce jeu r\xE9unit plusieurs plages en une seule c\xF4te ; le terrain et le groupe sont invent\xE9s."},res:(i,e,t,n)=>`Temps ${i} \xB7 Groupe en vie ${e}/${t} \xB7 Relev\xE9 ${n} fois`,left:i=>`Camarades encore debout : ${i}. L\u2019un d\u2019eux continue le combat.`,win:{US:"La batterie s\u2019est tue"},lose:"Tout le groupe est \xE0 terre",clr:"Tous les ennemis sont tomb\xE9s",any:"Vous gagnez aussi en \xE9liminant tous les ennemis",dead:"Vous \xEAtes \xE0 terre",deadI:"Baissez-vous derri\xE8re les obstacles quand les mitrailleuses tirent et courez quand elles s\u2019arr\xEAtent. Tirer sur le canon les fait taire un instant.",again:"Reprendre ici",resume:"Continuer",restart:"Recommencer",re:"Choisir \xE0 nouveau",pause:"Pause",sens:"Vitesse du regard",son:"Son activ\xE9",soff:"Son coup\xE9",hk:["Raccourcis clavier","Bouger","Action","Regarder autour","Courir"],tch:"D\xE9placez-vous avec le cercle de gauche, glissez sur l\u2019\xE9cran pour regarder. Id\xE9al avec un casque audio.",F:"Feu",A:"Viser",R:"Charger",C:"Baisser",G:"Grenade",hp:"Sant\xE9",gren:"Grenades",left2:"Restants",best:"Meilleur temps",cover:"\xC0 couvert",exp:"\xC0 d\xE9couvert",reload:"Rechargement",empty:"Rechargez"},vi:{o:{0:"Ch\u1EDD t\xE0u \u0111\u1ED5 b\u1ED9 c\u1EADp b\u1EDD",21:"B\u0103ng qua b\xE3i s\u1ECFi \u0111\u1EBFn ch\xE2n v\xE1ch \u0111\xE1",22:"B\u1EAFn m\xF3c v\xE0 leo l\xEAn v\xE1ch \u0111\xE1",23:"Ki\u1EC3m tra tr\u1EADn \u0111\u1ECBa ph\xE1o tr\xEAn v\xE1ch \u0111\xE1",24:"Ph\xE1 hai kh\u1EA9u ph\xE1o gi\u1EA5u s\xE2u b\xEAn trong",25:"Quay l\u1EA1i tr\u1EADn \u0111\u1ECBa v\xE0 b\u1EAFn ph\xE1o s\xE1ng"},s:{0:"",21:"Ch\u1EA1y gi\u1EEFa c\xE1c t\u1EA3ng \u0111\xE1 v\xE0 h\u1ED1 bom",22:"\u1EDE gi\u1EEFa g\u1EA7n nh\u01B0ng c\xF3 l\xEDnh g\xE1c, t\u1EADn c\xF9ng b\xEAn ph\u1EA3i xa nh\u01B0ng y\xEAn t\u0129nh. B\u1EAFn m\xF3c r\u1ED3i ti\u1EBFn l\xEAn \u0111\u1EC3 leo",23:"H\u1ED1 bom c\xF3 \u1EDF kh\u1EAFp n\u01A1i. C\xFAi xu\u1ED1ng h\u1ED1 \u0111\u1EC3 \u1EA9n n\u1EA5p",24:"H\xE3y t\xECm gi\u1EEFa h\xE0ng c\xE2y",25:"Coi ch\u1EEBng \u0111\u1ECBch c\xF2n s\xF3t l\u1EA1i"},a:{hook:"B\u1EAFn m\xF3c",rope:"N\u1EAFm d\xE2y",therm:"Gi\u1EEF: ph\xE1 ph\xE1o",flare:"Gi\u1EEF: b\u1EAFn ph\xE1o s\xE1ng",nest:"Gi\u1EEF: h\u1EA1 \u1ED5 s\xFAng"},y:{u1:"V\xE1ch \u0111\xE1 kia l\xE0 m\u1EE5c ti\xEAu! Chu\u1EA9n b\u1ECB d\xE2y!",ramp:"C\u1EEDa m\u1EDF r\u1ED3i! Ch\u1EA1y! Ch\u1EA1y!",mg:"S\xFAng m\xE1y! T\xECm ch\u1ED7 n\u1EA5p!",go:"Ch\xFAng ng\u1EEBng b\u1EAFn r\u1ED3i! Ch\u1EA1y \u0111i!",sup:"S\xFAng m\xE1y im r\u1ED3i! Ti\u1EBFn l\xEAn!",man:"C\xF3 ng\u01B0\u1EDDi g\u1EE5c!",base:"\u0110\u1EBFn ch\xE2n v\xE1ch \u0111\xE1 r\u1ED3i! D\xE2y \u0111\xE3 s\u1EB5n s\xE0ng, leo l\xEAn!",hook:"M\xF3c ch\u1EAFc r\u1ED3i! Leo l\xEAn!",side:"Ph\xEDa b\xEAn kia tr\u1ED1ng r\u1ED3i!",top:"L\xEAn \u0111\u1EBFn n\u01A1i r\u1ED3i! \u0110\u1EBFn tr\u1EADn \u0111\u1ECBa ph\xE1o!",empty:"Kh\xF4ng c\xF3 ph\xE1o! Ch\u1EC9 c\xF3 c\u1ED9t \u0111i\u1EC7n tho\u1EA1i! T\xECm s\xE2u b\xEAn trong!",g1:"Ph\xE1 \u0111\u01B0\u1EE3c m\u1ED9t kh\u1EA9u! V\u1EABn c\xF2n m\u1ED9t kh\u1EA9u!",rush:"Ch\xFAng \u0111ang \u0111\u1EBFn! Nhanh t\u1EDBi kh\u1EA9u ph\xE1o cu\u1ED1i!",g2:"Ph\xE1 c\u1EA3 hai kh\u1EA9u r\u1ED3i! Quay l\u1EA1i tr\u1EADn \u0111\u1ECBa!",mg1:"\u0110\xE3 h\u1EA1 \u1ED5 s\xFAng m\xE1y!"},n:{US:["Hoa K\u1EF3","Ti\u1EC3u \u0111o\xE0n Ranger s\u1ED1 2 \xB7 V\xE1ch \u0111\xE1","Leo d\xE2y l\xEAn v\xE0 ph\xE1 nh\u1EEFng kh\u1EA9u ph\xE1o b\u1ECB gi\u1EA5u","M\u1EF9"],DE:["\u0110\u1EE9c","S\u01B0 \u0111o\xE0n 716 \xB7 Ph\xF2ng th\u1EE7 b\u1EDD bi\u1EC3n","Ch\u1EB7n cu\u1ED9c \u0111\u1ED5 b\u1ED9 v\xE0 gi\u1EEF ph\xF2ng tuy\u1EBFn"]},hd:{US:"T\u1EA1i Pointe du Hoc th\u1EADt, 225 l\xEDnh Ranger \u0111\xE3 leo d\xE2y l\xEAn v\xE1ch \u0111\xE1 cao kho\u1EA3ng 30 m\xE9t. Tr\u1EADn \u0111\u1ECBa ch\u1EC9 c\xF3 c\u1ED9t \u0111i\u1EC7n tho\u1EA1i thay cho ph\xE1o; ph\xE1o th\u1EADt \u0111\u01B0\u1EE3c t\xECm th\u1EA5y v\xE0 ph\xE1 h\u1EE7y s\xE2u b\xEAn trong. Hai ng\xE0y sau c\xF2n kho\u1EA3ng 90 ng\u01B0\u1EDDi c\xF3 th\u1EC3 chi\u1EBFn \u0111\u1EA5u. Tr\xF2 ch\u01A1i n\xE0y gh\xE9p nhi\u1EC1u b\xE3i bi\u1EC3n th\xE0nh m\u1ED9t b\u1EDD bi\u1EC3n; \u0111\u1ECBa h\xECnh v\xE0 ti\u1EC3u \u0111\u1ED9i l\xE0 h\u01B0 c\u1EA5u."},res:(i,e,t,n)=>`Th\u1EDDi gian ${i} \xB7 Ti\u1EC3u \u0111\u1ED9i c\xF2n s\u1ED1ng ${e}/${t} \xB7 \u0110\u1EE9ng d\u1EADy ${n} l\u1EA7n`,left:i=>`M\u1ED9t trong ${i} \u0111\u1ED3ng \u0111\u1ED9i c\xF2n l\u1EA1i ti\u1EBFp t\u1EE5c chi\u1EBFn \u0111\u1EA5u.`,win:{US:"Tr\u1EADn \u0111\u1ECBa ph\xE1o \u0111\xE3 im ti\u1EBFng"},lose:"C\u1EA3 ti\u1EC3u \u0111\u1ED9i \u0111\xE3 g\u1EE5c",clr:"\u0110\xE3 h\u1EA1 h\u1EBFt k\u1EBB \u0111\u1ECBch",any:"B\u1EA1n c\u0169ng th\u1EAFng n\u1EBFu h\u1EA1 h\u1EBFt k\u1EBB \u0111\u1ECBch",dead:"B\u1EA1n \u0111\xE3 g\u1EE5c",deadI:"C\xFAi sau v\u1EADt c\u1EA3n khi s\xFAng m\xE1y b\u1EAFn v\xE0 ch\u1EA1y khi s\xFAng ng\u1EEBng. B\u1EAFn v\xE0o n\xF2ng s\xFAng s\u1EBD khi\u1EBFn n\xF3 im m\u1ED9t l\xFAc.",again:"Th\u1EED l\u1EA1i t\u1EEB \u0111\xE2y",resume:"Ti\u1EBFp t\u1EE5c",restart:"Ch\u01A1i l\u1EA1i t\u1EEB \u0111\u1EA7u",re:"Ch\u1ECDn l\u1EA1i",pause:"T\u1EA1m d\u1EEBng",sens:"T\u1ED1c \u0111\u1ED9 nh\xECn",son:"B\u1EADt ti\u1EBFng",soff:"T\u1EAFt ti\u1EBFng",hk:["Ph\xEDm t\u1EAFt","Di chuy\u1EC3n","H\xE0nh \u0111\u1ED9ng","Nh\xECn quanh","Ch\u1EA1y"],tch:"Di chuy\u1EC3n b\u1EB1ng v\xF2ng tr\xF2n b\xEAn tr\xE1i, k\xE9o m\xE0n h\xECnh \u0111\u1EC3 nh\xECn quanh. N\xEAn \u0111eo tai nghe.",F:"B\u1EAFn",A:"Ng\u1EAFm",R:"N\u1EA1p",C:"C\xFAi",G:"L\u1EF1u \u0111\u1EA1n",hp:"M\xE1u",gren:"L\u1EF1u \u0111\u1EA1n",left2:"C\xF2n l\u1EA1i",best:"Th\u1EDDi gian t\u1ED1t nh\u1EA5t",cover:"\u0110ang \u1EA9n n\u1EA5p",exp:"\u0110ang b\u1ECB l\u1ED9",reload:"\u0110ang n\u1EA1p \u0111\u1EA1n",empty:"N\u1EA1p \u0111\u1EA1n"}},PT=Object.keys(Aa);var Je=i=>document.getElementById(i),Bs={get(i){try{return localStorage.getItem("normandy_"+i)}catch{return null}},set(i,e){try{localStorage.setItem("normandy_"+i,e)}catch{}}},Ag=(i,e)=>{let t={...i};for(let n in e)t[n]=e[n]&&i[n]&&typeof e[n]=="object"&&!Array.isArray(e[n])?Ag(i[n],e[n]):e[n];return t},$M=()=>{let i=new URLSearchParams(location.search).get("lang"),e=i||Bs.get("lang");if(e&&Aa[e])return e;for(let t of navigator.languages||[navigator.language]){let n=(t||"").slice(0,2).toLowerCase();if(Aa[n])return n}return"en"},Eg=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Oe={L:$M(),sens:Math.min(2.2,Math.max(.4,+Bs.get("sens")||1)),snd:Bs.get("sound")!=="0"},Ke,pt,Yn,Ko=0,sf=0,rf="",_s,vs=null,Ah=0;var Rh=i=>{for(let e of document.querySelectorAll(".m"))e.classList.toggle("on",e.id===i);document.body.classList.toggle("play",!i),i&&JM()},JM=()=>{for(let i in pt.key)pt.key[i]=0;pt.key.jx=pt.key.jy=0,en.id=en.look=null,Je("joy").firstElementChild.style.transform=""},en={id:null,look:null},Ch=()=>{Je("bA").classList.toggle("on",!!pt.key.ads),Je("bC").classList.toggle("on",!!pt.pl.crouch)};Object.assign(Oe,{init(i){Yn=i,pt=i.G,_s=i.touch,Ke=Ag(Aa.en,Aa[Oe.L]),document.documentElement.lang=Oe.L,document.body.classList.toggle("touch",_s),Yn.A.on=Oe.snd;let e={lT:Ke.n.US[0],lU:Ke.n.US[1],lM:Ke.n.US[2],lH:_s?Ke.tch:"",go:Ke.resume,pT:Ke.pause,pG:Ke.resume,pR:Ke.restart,pB:Ke.re,lB:Ke.re,dT:Ke.dead,dG:Ke.again,eA:Ke.restart,eG:Ke.re,pS:Ke.sens,bF:Ke.F,bA:Ke.A,bR:Ke.R,bC:Ke.C,bG:Ke.G,lh:Ke.hp,pK:Ke.hk[0]};for(let s in e)Je(s).textContent=e[s];Je("sd").textContent=Oe.snd?Ke.son:Ke.soff,Je("lV").textContent=Je("pV").textContent=window.__VER,Je("sens").value=Oe.sens,Je("kl").replaceChildren(...(_s?[]:[["W A S D",Ke.hk[1]],["\u2190 \u2191 \u2193 \u2192",Ke.hk[3]],["Shift",Ke.hk[4]],["F",Ke.F],["V",Ke.A],["C",Ke.C],["R",Ke.R],["G",Ke.G],["E",Ke.hk[2]],["P",Ke.pause]]).map(([s,r])=>{let a=document.createElement("div"),l=document.createElement("dt"),o=document.createElement("dd");for(let c of s.split(" ")){let h=document.createElement("kbd");h.textContent=c,l.append(h)}return o.textContent=r,a.append(l,o),a})),Je("pKl").innerHTML=Je("kl").innerHTML,Je("pK").hidden=_s,eb();let t=()=>{vs||!window.RecordishID||(vs=window.RecordishID,vs.hit({v:1}))};addEventListener("recordish-id",t),t();let n=s=>{!vs||!(Ah||s)||(vs.hit({sec:Ah,...s}),Ah=0)};Oe.flush=n,setInterval(()=>{pt.ph==="play"&&!document.hidden&&++Ah>=120&&n()},1e3),document.addEventListener("visibilitychange",()=>{document.hidden?(Oe.pause(),n(),Yn.A.susp(1)):Yn.A.susp(0)}),addEventListener("pagehide",()=>n())},bar(i){Je("lb").style.width=Math.round(Math.min(1,i)*100)+"%"},ready(){Oe.bar(1),Je("lw").hidden=!0,Je("go").hidden=!1,Je("go").focus()},fail(i){location.replace("../?us=old#us")},play(){Rh(null),Ch(),rf="",Oe.hud(pt)},pause(){pt.ph==="play"&&(pt.ph="pause",Rh("mP"),Yn.A.susp(1))},sub(i,e){Je("say").textContent=Ke.y[i]||"",Je("say").style.opacity=1,Ko=e},hit(){sf=.16,Je("x").classList.add("k")},hud(){if(pt.ph!=="play")return;let i=pt.pl,e=window.__g.alive()+1,t=window.__g.foes(),n=window.__g.guns,s=[pt.stage,i.ammo,i.rl>0,i.gr,e,t,pt.ft,n[0]?.hit,n[1]?.hit].join();if(s===rf)return;rf=s;let r=Je("obj");r.textContent=Ke.o[pt.stage]+(pt.stage===24?` (${n[0].hit+n[1].hit}/2)`:"");let a=document.createElement("small");a.textContent=pt.stage?Ke.s[pt.stage]:Ke.any,r.append(a);let l=document.createElement("p"),o=document.createElement("b"),c=document.createElement("b");o.textContent=`${Ke.n.US[0]} ${e}/18`,c.textContent=`${Ke.n.DE[0]} ${t}/${pt.ft}`,l.append(Ke.left2+" ",o," ",c),r.append(l);let h=Je("ammo");h.textContent=i.rl>0?"\u2026":i.ammo;let u=document.createElement("small");u.textContent=`${i.rl>0?Ke.reload:i.ammo?"M1903":Ke.empty} \xB7 ${Ke.gren} ${i.gr}`,h.append(u),Je("bG").classList.toggle("off",i.gr<1)},act(i,e){if(Oe._a!==i){Oe._a=i;let n=Je("act");n.style.display=i?"block":"none",n.textContent=i?(_s?"":"[E] ")+Ke.a[i]:""}let t=e>.01;Oe._f!==t&&(Oe._f=t,Je("bar").style.display=t?"block":"none"),t&&(Je("bar").firstElementChild.style.width=Math.min(100,e*100)+"%")},cov(i,e){let t=i===2?Ke.exp:i===1?Ke.cover:"",n=Je("cov");n.textContent!==t&&(n.textContent=t),n.style.color=i===2?"#ff9d7c":"#b9d08b"},dead(i){Je("dI").textContent=Ke.left(i)+" "+Ke.deadI,Rh("mD")},end(i,e){let t=Math.min(+Bs.get("best_US")||1e9,e.clock);i||Bs.set("best_US",t),Je("eT").textContent=i?Ke.lose:e.wipe?Ke.clr:Ke.win.US,Je("eH").textContent=Ke.hd.US,Je("eI").textContent=Ke.res(Eg(e.clock),e.alive,e.tot,e.deaths)+(t<1e9?` \xB7 ${Ke.best} ${Eg(t)}`:""),Rh("mE"),Oe.flush({r:i?"lose":"win",k:"US"}),jM()},tick(i,e,t){let n=i.pl;Ko-=e,Ko<0&&Ko>-1&&(Je("say").style.opacity=0,Ko=-1),sf>0&&(sf-=e)<=0&&Je("x").classList.remove("k"),Je("lf").style.width=n.hp+"%",Je("hurt").style.opacity=n.dead?1:Math.max(0,(70-n.hp)/70)*.8,Je("x").style.opacity=n.ads>.6||n.climb||n.spr>.5||i.hold>0||n.dead?0:.85,n.rl>0?Oe._r=1:Oe._r&&(Oe._r=0,Oe.hud(i));let s=i.mkp,r=Je("mk");if(!s||n.dead||i.ending){r.style.opacity=0;return}let a=t.position.clone().set(s[0],s[2],s[1]).project(t),l=innerWidth,o=innerHeight,c=(a.x*.5+.5)*l,h=(-a.y*.5+.5)*o;a.z>1&&(c=l-c,h=o*.5,c=c<l/2?30:l-30),c=Math.min(l-30,Math.max(30,c)),h=Math.min(o*.72,Math.max(o*.16,h)),r.style.opacity=.95,r.style.transform=`translate(${c}px,${h}px) translate(-50%,-50%)`;let u=Math.round(Math.hypot(s[0]-n.x,s[1]-n.z))+" m";r.lastElementChild.textContent!==u&&(r.lastElementChild.textContent=u)}});async function jM(){try{if(!vs||!vs.user)return;let i=(await vs.load()).data||{},e=+Bs.get("best_US")||0,t={...i.best||{}};e&&(!t.US||e<t.US)&&(t.US=e,await vs.save({...i,best:t}))}catch{}}var QM=()=>{location.href="../"+location.search};function eb(){let i={KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d",ShiftLeft:"run",ShiftRight:"run",KeyF:"fire",KeyE:"e",ArrowLeft:"yl",ArrowRight:"yr",ArrowUp:"pu",ArrowDown:"pd"},e=()=>pt.pl,t=()=>{Yn.begin(),Oe.flush({s:1,k:"US"}),_s&&document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})};Je("go").onclick=t;let n=()=>{Yn.A.susp(0),pt.ph="play",Oe.play()};Je("pG").onclick=n,Je("pR").onclick=Je("eA").onclick=()=>{Yn.A.susp(0),pt.ph="end",t()},Je("pB").onclick=Je("lB").onclick=Je("eG").onclick=QM,Je("dG").onclick=Yn.revive,Je("pau").onclick=Oe.pause,Je("sd").onclick=()=>{Oe.snd=!Oe.snd,Bs.set("sound",Oe.snd?1:0),Yn.A.set(Oe.snd),Je("sd").textContent=Oe.snd?Ke.son:Ke.soff},Je("sens").oninput=d=>{Oe.sens=+d.target.value,Bs.set("sens",Oe.sens)},Je("pK").onclick=()=>{Je("pKl").hidden=!Je("pKl").hidden};let s=()=>{e().crouch=e().crouch?0:1,Ch()},r=()=>{pt.key.ads=pt.key.ads?0:1,Ch()};addEventListener("keydown",d=>{if(d.key==="Escape"&&pt.ph==="pause"){n();return}if(pt.ph!=="play"||(/Space|Arrow/.test(d.code)&&d.preventDefault(),d.repeat))return;let f=d.code;if(f==="KeyP"||f==="Escape"){Oe.pause();return}i[f]&&(pt.key[i[f]]=1),d.key==="Shift"&&(e().crouch=0,pt.key.ads=0,Ch()),f==="KeyV"&&r(),(f==="KeyC"||f==="ControlLeft")&&s(),f==="KeyR"&&Yn.reload(),f==="KeyG"&&Yn.toss()}),addEventListener("keyup",d=>{i[d.code]&&(pt.key[i[d.code]]=0)}),document.addEventListener("contextmenu",d=>d.preventDefault()),addEventListener("blur",()=>{navigator.webdriver||Oe.pause()});let a=(d,f)=>{let m=.0052*Oe.sens*(e().ads>.5?.5:1);e().yaw-=d*m,e().pitch=Math.min(1.35,Math.max(-1.35,e().pitch-f*m))},l=Je("touch"),o=Je("joy"),c=d=>{let f=(d.clientX-en.x)/46,m=(d.clientY-en.y)/46,g=Math.hypot(f,m);pt.key.jr=g>1.25&&m<-.5?1:0,g>1&&(f/=g,m/=g),pt.key.jx=f,pt.key.jy=-m,o.firstElementChild.style.transform=`translate(${f*34}px,${m*34}px)`};l.addEventListener("pointerdown",d=>{if(!_s||pt.ph!=="play")return;l.setPointerCapture(d.pointerId);let f=o.getBoundingClientRect(),m=f.left+f.width/2,g=f.top+f.height/2;en.id===null&&Math.hypot(d.clientX-m,d.clientY-g)<f.width*.8?(en.id=d.pointerId,en.x=m,en.y=g,c(d)):en.look===null&&(en.look=d.pointerId,en.lx=d.clientX,en.ly=d.clientY)}),l.addEventListener("pointermove",d=>{d.pointerId===en.id?c(d):d.pointerId===en.look&&(a(d.clientX-en.lx,d.clientY-en.ly),en.lx=d.clientX,en.ly=d.clientY)});let h=d=>{d.pointerId===en.id&&(en.id=null,pt.key.jx=pt.key.jy=pt.key.jr=0,o.firstElementChild.style.transform=""),d.pointerId===en.look&&(en.look=null)};l.addEventListener("pointerup",h),l.addEventListener("pointercancel",h);let u=(d,f,m)=>{let g=Je(d),p=null,x=0,v=0;g.addEventListener("pointerdown",M=>{M.preventDefault(),!(!_s||pt.ph!=="play")&&(g.setPointerCapture(M.pointerId),p=M.pointerId,x=M.clientX,v=M.clientY,f())}),g.addEventListener("pointermove",M=>{M.pointerId===p&&(a(M.clientX-x,M.clientY-v),x=M.clientX,v=M.clientY)});let T=()=>{p=null,m&&m()};g.addEventListener("pointerup",T),g.addEventListener("pointercancel",T)};u("bF",()=>pt.key.fire=1,()=>pt.key.fire=0),u("bA",r),u("bC",s),u("bR",Yn.reload),u("bG",Yn.toss),u("act",()=>pt.key.e=1,()=>pt.key.e=0)}var tb=i=>document.getElementById(i),Lh=new URLSearchParams(location.search),Zo=matchMedia("(pointer:coarse)").matches||Lh.has("touch"),Bt=Zo?{hi:0,msaa:2,ao:0,sh:1024,pr:1.25}:{hi:1,msaa:4,ao:1,sh:2048,pr:1.5};Lh.get("q")==="low"&&Object.assign(Bt,{hi:0,msaa:0,ao:0,sh:1024,pr:.6});Lh.get("pr")&&(Bt.pr=+Lh.get("pr"));var nb=18,Uh=5,C={t:0,ph:"load",stage:0,key:{},shake:0,kills:0,pl:{x:.5,z:0,y:0,yaw:0,pitch:0,hp:100,sup:0,ads:0,crouch:0,ammo:5,cd:0,bolt:1,rl:0,bob:0,sp:0,eye:1.66,spr:0,gr:3}},Xi,Ct,We,hf,ht,Kn,$n,ks={uT:{value:0}},_n=[],rn=[],vn=[],di=[],ys=[],Ph=[],Yi=[],Ia=[],Gs=[],Kt,Ri,Dg=[],Ng=[],Ug=[],Fg={},ib=new URL("./a/",document.baseURI).href;var It=(i,e,t,n)=>Math.hypot(i-t,e-n),Ki=i=>((i+9.42477796)%6.28318531+6.28318531)%6.28318531-3.14159265,Lr=[],Dr=(i,e)=>Lr.push([i,e]),Rg=window.__M;async function sb(){let i=0,e=Rg.reduce((c,h)=>c+h[1],0),t={},n=async([c,h])=>{for(let u=0;;u++)try{let d=await fetch(ib+c+"?v="+window.__V);if(!d.ok)throw Error(c+" "+d.status);let f=d.body.getReader(),m=[],g=0;for(;;){let{done:v,value:T}=await f.read();if(v)break;m.push(T),g+=T.length,i+=T.length,Oe.bar(i/e*.9)}let p=new Uint8Array(g),x=0;for(let v of m)p.set(v,x),x+=v.length;t[c]=p.buffer;return}catch(d){if(u>2)throw d;await new Promise(f=>setTimeout(f,700*(u+1)))}},s=Rg.slice();await Promise.all(Array.from({length:8},async()=>{for(;s.length;)await n(s.shift())})),await Promise.all(Object.keys(t).filter(c=>/webp$/.test(c)).map(async c=>{let h=new Image;h.src=URL.createObjectURL(new Blob([t[c]],{type:"image/webp"})),await h.decode();let u=new nn(h);u.wrapS=u.wrapT=Qn,u.anisotropy=8;let d=c.replace(".webp","");/_d$|_body$|head_[a-d]$|diff|tuft|sky/.test(d)&&!/head_n/.test(d)&&(u.colorSpace=tn),u.needsUpdate=!0,_t[d]=u}));for(let c in _t)/^(us|de)_|^body_n|^head_n|^rifle|^nama|^woodte|^rf|^stk/.test(c)&&!/helm/.test(c)&&(_t[c].flipY=!1);for(let c in t)/^v_/.test(c)&&(Fg[c.slice(2,-4)]=t[c]);let r=new hh,a=async c=>r.parseAsync(t[c],""),l=await Promise.all(["soldier","rifle","namaqualand_boulder_02","namaqualand_boulder_05","wooden_military_crate","grass_medium_01","rock_face_01","rock_face_02","stick_grenade"].map(c=>a(c+".glb"))),o=new fh().parse(t["env.hdr"]);Oe.bar(.93),await new Promise(c=>setTimeout(c,30)),rb(...l,o)}function rb(i,e,t,n,s,r,a,l,o,c){sg(),Xi=new rh({canvas:tb("c"),antialias:!1,powerPreference:"high-performance"}),Xi.toneMapping=hi,Xi.shadowMap.enabled=!0,Xi.shadowMap.type=xr,Xi.outputColorSpace=dn,Ct=new rs,We=new un(64,1,.05,3e3);let h=new Ye(.33,.34,.342);Ct.fog=new Ja(h,.0026);let u=new Ui(c.data,c.width,c.height,In,c.type);u.minFilter=u.magFilter=Rt,u.mapping=yr,u.flipY=!0,u.needsUpdate=!0;let d=new ya(Xi);Ct.environment=d.fromEquirectangular(u).texture,Ct.environmentIntensity=.95;let f=new at(new zi(2400,48,24),new Rn({side:yn,depthWrite:!1,uniforms:{t:{value:_t.sky},fc:{value:h}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform sampler2D t;uniform vec3 fc;void main(){vec3 q=normalize(p);float v=asin(clamp(q.y,-.02,1.))/3.14159*2.;vec2 u=vec2(atan(q.z,q.x)/6.28318+.5+.30,1.-(1.-v)*.5/.52);vec3 c=textureGrad(t,u,vec2(.0003,0.),vec2(0.,.0006)).rgb;c=c*c*1.9+c*.30;c=mix(fc,c,smoothstep(-.01,.16,q.y)*.92+.0);gl_FragColor=vec4(c,1.);}"}));f.renderOrder=-1,f.frustumCulled=!1,_t.sky.wrapT=En,Ct.add(f),C.sky=f,Ri=new gr(16768954,2.1),Ri.castShadow=!0,Ri.shadow.mapSize.set(Bt.sh,Bt.sh),Object.assign(Ri.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:160}),Ri.shadow.bias=-6e-4,Ri.shadow.normalBias=.035,Ri.shadow.radius=3,Ct.add(Ri,Ri.target),C.sd=F(-.62,.5,-.38).normalize();let m=()=>{let Z=new Yt;return Ct.add(Z),Z},g=m(),p=m();edge=m(),Dg.push(g),Ng.push(p),Ct.add(rg(ks,Bt.hi)),Ct.add(ag(ks)),cg(Ct),lg(g,_n),_h(g,_n,-13,-52,-.62,Ph,{tur:.5,pit:-.02,broke:1}),_h(g,_n,17.5,-78,.45,Ph,{tur:-.35,tilt:.05,pit:.1}),_h(g,_n,40,-34,1.2,Ph,{tur:.9,pit:-.05,broke:-1}),dg(Ct,Bt.hi,[a,l]);let x=pg(),v=Ln("wood",1,{color:11905168}),T=Ln("bark",1,{color:12169892}),M=si(Ln("mud",1,{color:16777215}),".8","1.5,1.35,1.0");xg(p,x,v,_n);let S=(Z,Y)=>{let Q=bg();return Q.position.copy(Z),Q.rotation.y=Y,edge.add(Q),Q};for(let[Z,Y]of[[-31,.1],[30,-.1]]){let Q=-(Bn(Z)+5.2),je=mg(edge,x,Z,Q,Y);ys.push({...je,x:Z,z:Q-.7,ry:Y,k:"bk",mdl:S(je.g.localToWorld(F(0,1.28,-.02)),Y)})}let b=[[-20,-179,0],[20,-197,-.12]];for(let[Z,Y,Q]of b){let je=Pe(Z,Y),pe=(Re,Qe)=>F(Z+Math.sin(Q)*Re,je+Qe,Y+Math.cos(Q)*Re);ys.push({x:Z,z:Y,ry:Q,k:"nest",muzzle:pe(1.75,1.12),slot:pe(.05,0),mdl:S(pe(.82,1.12),Q)})}gg(p,[...b.map(([Z,Y,Q])=>({x:Z,z:Y,r:1.55,a0:Q-2.2,a1:Q+2.2,n:6,y:Pe(Z,Y)-.05,gap:[Q-.28,Q+.28,3]})),{x:-9,z:-144.2,x1:-4.5,z1:-143.6,n:5},{x:4.5,z:-143.6,x1:8.5,z1:-144.4,n:4},{x:-27.5,z:-166.5,x1:-23.5,z1:-167.5,n:4},{x:9,z:-206,x1:14,z1:-206,n:4},{x:-11,z:-233.5,x1:-7,z1:-235,n:4},{x:25.5,z:-239,x1:29.5,z1:-240,n:4}]);for(let[Z,Y,Q]of b)for(let je=-3;je<=3;je++){let pe=Q+je*.62;_n.push({x:Z+Math.sin(pe)*1.55,z:Y+Math.cos(pe)*1.55,r:.38,h:je?1:.72,k:"bag"})}for(let[Z,Y,Q,je]of[[-9,-144.2,-4.5,-143.6],[4.5,-143.6,8.5,-144.4],[-27.5,-166.5,-23.5,-167.5],[9,-206,14,-206],[-11,-233.5,-7,-235],[25.5,-239,29.5,-240]])for(let pe=0;pe<=5;pe++)_n.push({x:De(Z,Q,pe/5),z:De(Y,je,pe/5),r:.5,h:.85,k:"bag"});let _=yg(ks);Zd(p,[[-52,-208,-7,-208],[0,-208,30,-208],[35,-208,52,-208],[-52,-221,6,-221],[13,-221,52,-221],[-50,-205,-50,-268,{k:1}],[50,-205,50,-268],[-52,-268,-36,-268],[-30,-268,52,-268],[-50,-118,-50,-205,{h:1.7}],[50,-118,50,-205,{h:1.7}]],_,M,Bt.hi),Zd(p,[[-120,-205,-53,-207,{k:0,h:3.4}],[53,-207,120,-202,{k:0,h:3.4}],[-110,-262,110,-292,{k:0,h:4.5}],[-130,-300,130,-310,{k:0,h:6}],[-70,-150,-120,-175,{k:0}],[72,-140,120,-170,{k:0}]],_,M,0),$d(p,[[-34,-231,1.1],[-25,-246,1],[-8,-228,.95],[-5,-246,1.1],[6,-256,1.05],[10,-235,.9],[28,-246,1.05],[32,-229,1],[-34,-257,1.15],[-14,-258,1.05],[38,-257,1.1],[22,-260,1],[-42,-240,1],[42,-236,1.1],[-46,-213.5,1.25],[44,-214,1.2],[-24,-204,.9,1],[36,-201,.9,1],[-44,-188,1,1],[24,-212,1.1]],_,T,_n,Bt.hi),$d(p,Array.from({length:Bt.hi?26:14},(Z,Y)=>[-104+Y*(Bt.hi?8:15)+A(-3,3),A(-312,-280),A(1.3,1.9)]),_,T,[],0);for(let[Z,Y,Q]of[[-17,-241,.15],[19,-247,-.2]])Yi.push(_g(p,Z,Y,Q,_n));vg(p,Yi.map((Z,Y)=>[Z.x,Z.z,[.15,-.2][Y],7.6,10.5]),_),fg(p,[[-46,-203.5,-11,-204.5],[8,-204.5,29,-204],[36,-204,48,-204],[-47,-122,-38,-124],[-22,-120,-9,-122],[10,-122.5,24,-121],[-46,-145,-38,-148],[38,-145,47,-144]]);let y=(Z,Y)=>si(new At({map:_t[Z],normalMap:_t[Y],roughness:.9,color:11052956}),/nama/.test(Z)?".25":"1.","1.16,1.06,.88"),I=Z=>{let Y;return Z.scene.updateMatrixWorld(!0),Z.scene.traverse(Q=>{Q.isMesh&&!Y&&(Y=Q.geometry.clone().applyMatrix4(Q.matrixWorld))}),Y},R=y("nama02_d","nama02_n"),L=y("nama05_d","nama05_n"),U=I(t),D=I(n),N=[];for(let Z=0;Z<(Bt.hi?34:20);Z++){let Y=A(-62,62);if(Math.abs(Y)<2.2)continue;let Q=A(.7,2),je=Bn(Y)-A(.6,4.2);N.push([Y,-je,Q]),Q>.9&&_n.push({x:Y,z:-je,r:.62*Q,h:.8*Q,k:"rock"})}qo(g,U,R,N.length,Z=>N[Z]),qo(g,D,L,Bt.hi?70:40,Z=>{let Y=A(-70,70);return Z%3?[Y,-(Bn(Y)-A(.3,7)),A(.3,1)]:[Y,A(-101,-93),A(.3,.7)]});let H=Ot([ae(.9,.55,.7),ae(.5,.7,.5,.3,.2,.1,.4,.6,.2)],.4);qo(p,H,x,Bt.hi?70:36,Z=>{let Y=xe()*6.28,Q=A(4,13);return Z%3?[-30+Math.cos(Y)*Q,-158+Math.sin(Y)*Q,A(.2,.85)]:[Math.cos(Y)*Q*1.3,-151+Math.sin(Y)*Q*1.1+(Math.sin(Y)>0?4:-5),A(.15,.5)]}),qo(p,D,L,Bt.hi?30:18,()=>{let Z=Ea[10+Math.floor(xe()*24)],Y=xe()*6.28,Q=Z.r*A(.9,1.5);return[Z.x+Math.cos(Y)*Q,Z.z+Math.sin(Y)*Q,A(.15,.42)]});{let Z=y("woodte_d","woodte_n");s.scene.traverse(Y=>{Y.isMesh&&(Y.material=Z,Y.castShadow=Y.receiveShadow=!0)});for(let[Y,Q,je,pe]of[[4.4,-94.5,.4],[5.3,-93.6,1.3],[-10,-94.2,2],[-30,-33,.8],[9,-12,2.2],[2.4,-148.8,.3,1],[2.5,-150.2,1.2,1],[-2.4,-154,.2,1],[-22.6,-180,1.1,1],[-17.8,-180.6,.5,1],[17.9,-198,.9,1],[-13.2,-244,.6,1],[-13,-242.7,.1,1],[-20.6,-246,1.4,1],[15,-248.6,.3,1],[15.2,-250,1.5,1],[23.3,-250.5,.8,1],[-33,-165.5,.4,1],[25.8,-155,2,1]]){let Re=s.scene.clone();Re.position.set(Y,Pe(Y,Q)-.03,Q),Re.rotation.set(A(-.07,.07),je,A(-.07,.07)),Re.scale.setScalar(1.05),(pe?p:g).add(Re),pe&&_n.push({x:Y,z:Q,r:.42,h:.45,k:"box"})}}{let Z=[];r.scene.updateMatrixWorld(!0),r.scene.traverse(pe=>{pe.isMesh&&Z.push(pe.geometry.clone())}),_t.tuft.flipY=!1;let Y=new At({map:_t.tuft,alphaTest:.35,side:fn,roughness:.95,color:9149020});Y.onBeforeCompile=pe=>{pe.uniforms.uT=ks.uT,pe.vertexShader=`uniform float uT;
`+pe.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;float k_=position.y*position.y*6.;vec4 o_=instanceMatrix*vec4(0.,0.,0.,1.);transformed.x+=k_*(.10*sin(uT*2.1+o_.x*.5+o_.z*.3)+.05*sin(uT*5.3+o_.x));transformed.z+=k_*.05*sin(uT*3.+o_.z);")};let Q=(pe,Re)=>{for(let Qe of Ea)if(Qe.z<-115&&It(pe,Re,Qe.x,Qe.z)<Qe.r*1.15)return 1;if(Ar(pe,Re)<1.7||Math.abs(Re+214.5)<2&&xe()<.8)return 1;for(let Qe of ms)if(!Qe[6]&&pe>Qe[0]-.3&&pe<Qe[1]+.3&&Re>Qe[2]-.3&&Re<Qe[3]+.3)return 1;return Math.abs(pe)<8&&Re<-144&&Re>-158?1:0},je=Bt.hi?250:110;for(let[pe,Re]of[[-142,-113],[-172,-142],[-206,-172],[-238,-206],[-267,-238]])Z.forEach((Qe,re)=>{let _e=[];for(let Ue=0;Ue<je*5&&_e.length<je;Ue++){let ve=A(-48,48),it=A(pe,Re);if(Gt(ve*.35+4,it*.35)<(pe>-210?.4:.25)||Q(ve,it)||Rr(ve,it).y<.74)continue;let He=A(1.3,3);_e.push(new Ze().compose(F(ve,Pe(ve,it)-.03,it),new nt().setFromEuler(new $t(A(-.15,.15),xe()*6.28,A(-.15,.15))),F(He*1.25,He,He*1.25)))}let fe=new Mi(Qe,Y,_e.length);_e.forEach((Ue,ve)=>fe.setMatrixAt(ve,Ue)),fe.receiveShadow=!0,fe.computeBoundingSphere(),fe.userData.z=(pe+Re)/2,Ug.push(fe),p.add(fe)})}let G=(Z=>new At({map:_t[Z+"_diff"],normalMap:_t[Z+"_nor_gl"],roughnessMap:_t[Z+"_arm"],metalnessMap:_t[Z+"_arm"],roughness:1,metalness:1,color:10984076}))("rifle"),ne={};e.scene.updateMatrixWorld(!0),e.scene.traverse(Z=>{if(Z.isMesh){let Y=/bolt_a|bolt_b|rifle_lo|rifle/.exec(Z.name||Z.parent.name)[0],Q=Z.geometry.clone();/bolt/.test(Y)||Q.applyMatrix4(Z.matrixWorld),ne[Y]={g:Q,p:Z.getWorldPosition(F())}}});let q=new at(ne.rifle_lo.g,G);q.castShadow=!0;let J=new Yt,de=new at(ne.rifle.g,G);J.add(de);let me=new Yt;me.position.copy(ne.bolt_a.p);let Ge=new at(ne.bolt_a.g,G),j=new at(ne.bolt_b.g,G);me.add(Ge,j),J.add(me),Kn=new Th(i,{lo:q},_t);{let Z=new xs(Kn,Ct,{});Ct.remove(Z.gun),Z.g.traverse(Re=>{Re.isSkinnedMesh&&(Re.visible=!1)});let Y;Kn.root.traverse(Re=>{let Qe=Re.isSkinnedMesh&&(/arms/.test(Re.name)?Re.name:Re.parent.name);Re.isSkinnedMesh&&/arms/.test(Qe||"")&&Re.material.name==="body"&&(Y=Re)});let Q=new ar(Y.geometry,Kn.mat.us[0]),je=Y.skeleton;Q.frustumCulled=!1,Z.g.add(Q),Q.bind(new or(je.bones.map(Re=>Z.b[Re.name]),je.boneInverses),Y.bindMatrix),Q.receiveShadow=!0,Z.g.scale.setScalar(1);let pe=jd();Ct.add(pe),Kt={o:Z,g:Z.g,b:Z.b,gun:J,bolt:me,ba:Ge,bb:j,gn:pe,k:0,kv:0,r:0,sw:F(),th:0},J.traverse(Re=>{Re.isMesh&&(Re.receiveShadow=!0)}),Ct.add(J),C.vm=Kt}let Se=new At({map:_t.stk_d,normalMap:_t.stk_n,roughness:.7}),Fe=I(o);Fe.center(),C.mk={us:()=>jd(),de:()=>{let Z=new at(Fe,Se);return Z.castShadow=!0,Z}};for(let Z of[-11,-6.2,6.6,11.5,-22,22])uf(Z);$n=new Eh(-49,49,-267,-116,.8,(Z,Y)=>{for(let Q of ms)if(Q[6]!==1&&Z>Q[0]-.32&&Z<Q[1]+.32&&Y>Q[2]-.32&&Y<Q[3]+.32)return 1;for(let Q of _n)if(Q.z<-118&&It(Z,Y,Q.x,Q.z)<Q.r+.12)return 1;return Y>-(Bn(Z)+3.9)||Math.abs(Z)>47.5}),C.spots=[];for(let Z of Ea)if(Z.z<-120)for(let Y=0;Y<5;Y++){let Q=Y*1.256,je=Z.x+Math.cos(Q)*Z.r*.62,pe=Z.z+Math.sin(Q)*Z.r*.62;$n.bad(je,pe)||C.spots.push([je,pe])}for(let Z of _n)if(Z.z<-120&&Z.h>.7)for(let Y of[-1,1]){let Q=Z.z+Y*(Z.r+.6);$n.bad(Z.x,Q)||C.spots.push([Z.x,Q])}ht=new yh,hf=new vh(Xi,Bt),addEventListener("resize",Dh),Dh(),Oe.bar(.97),df(),C.ph="menu",C.ready=1,Oe.ready(),cf=performance.now(),requestAnimationFrame(Qg)}var Hs=(i,e)=>-ko(i,e-3.4),Nn=i=>-(Bn(i)-1.15),Zi=i=>-(Bn(i)+3.9);function uf(i,e=0){let t=Pe(i,Nn(i)),n=Zi(i),s=Pe(i,n),r=[];for(let o=0;o<=22;o++){let c=o/22,h=De(t+.1,s-.2,c);r.push(F(i+.05*Math.sin(o*1.7),h,Hs(i,h)+.34+.1*Math.sin(c*9)))}r.push(F(i,s+.05,-(Bn(i)+2.9)),F(i,s+.1,n-.8)),ug(i);let a=Mg();a.position.set(i,s+.12,n-1),a.rotation.set(-1.3,.4,0);let l={x:i,y0:t,y1:s,pts:r,m:Jd(r),g:a};return Ct.add(l.m,a),Ia.push(l),e&&(l.fly=.85,l.m.visible=!1),l}function Dh(){let i=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,Bt.pr);Xi.setPixelRatio(1),Xi.setSize(Math.round(i*t),Math.round(e*t),!1),hf.size(Math.round(i*t),Math.round(e*t)),We.aspect=i/e,C.fov=i<e?78:64,We.updateProjectionMatrix()}var ab=[[-20.5,-133.5],[-12.6,-143],[9.2,-129],[22.5,-131],[30,-131],[-11.5,-155],[6,-161.5],[-4.5,-161.8],[14,-166],[-18,-164.5],[24.5,-178],[27,-149],[-25.5,-168.6],[11.5,-207.3],[-4.5,-211],[4,-213.5],[-26,-213],[33,-212],[-9,-236],[-22,-238.5],[-13,-247],[14,-243],[27.5,-241.5],[22,-253]];function df(){for(let a of[...rn,...vn])Ct.remove(a.g,a.gun);for(let a of di)Ct.remove(a.g);for(let a of Gs)Ct.remove(a.m);rn=[],vn=[],di=[],Gs=[],Lr.length=0;for(let a of Ia.splice(6))Ct.remove(a.m,a.g);for(let a of Yi)a.hit=0,a.U.k.value=0;let i=(a,l,o,c,h={})=>{let u=og();Ct.add(u);let d={g:u,x:a,z:l,z1:o,sp:c,ramp:0,yaw:A(-.05,.05),...h};return di.push(d),d},e=i(0,C.short?34:66,3.4,6.2,{me:1,yaw:0});i(-15,52,3,6.2),i(16,72,4,6.2),i(-34,20,2.5,5),i(36,38,3,6),i(-60,90,3,6),i(62,60,3,6);let t=a=>[[-1,-3.6],[1,-3.7],[-.95,-2.5],[.05,-3],[1,-1.3],[-1,-1.3],[-.1,-1.9],[1,2],[-1,.2]][a],n=(a,l)=>{for(let o=0;o<l;o++){let c=t(o),h=new xs(Kn,Ct,{st:"boat",boat:a,sx:c[0],sz_:c[1],yaw:Math.PI,del:.25+(3.7+c[1]>0?(3.7+c[1])*.42:0)+A(0,.35),x:a.x+c[0],z:a.z+c[1],mine:1});h.crb=o%3===1,rn.push(h)}};n(e,7),n(di[1],5),n(di[2],5);for(let[a,l]of[[-8.5,-41.6],[11.5,-37.4],[1.6,-35.4],[-19,-36.4],[-3.2,-17.4],[14,-16.4]].slice(0,Bt.hi?6:2))rn.push(new xs(Kn,Ct,{st:"cov",x:a,z:l,yaw:Math.PI,wait:A(8,20)}));let s=(a,l,o,c)=>{let h=new xs(Kn,Ct,{nat:a,st:"dead",x:l,z:o,y:Pe(l,o),yaw:c});h.want="run",h.update(.016,We),h.sp=.1,h.kill();for(let u=0;u<90;u++)h.fall(.03);(a==="us"?rn:vn).push(h),h.prop=1};for(let[a,l]of[[-6,-13],[8,-29],[-14,-50],[-1,-52],[21,-31],[-1,-69],[10,-88]].slice(0,Bt.hi?7:3))s("us",a,l,Math.PI+A(-.8,.8));for(let[a,l]of[[5,-138],[-27,-151],[17,-173]].slice(0,Bt.hi?3:1))s("de",a,l,xe()*6.28);for(let a=0;a<(Bt.hi?10:2);a++){let l=new xs(Kn,Ct,{st:"res",x:0,z:60});l.show(!1),rn.push(l)}let r=(a,l,o)=>{let c=new xs(Kn,Ct,{nat:"de",st:"foe",x:a,z:l,yaw:0,cd:A(1,5),hp:1,port:0,up:0,n:0,px:a,pz:l,...o});return c.y=Pe(a,l),vn.push(c),c};for(let a of[-19,-10,-3,8,16,23])r(a,-(Bn(a)+4.1),{edge:1});for(let[a,l]of ab)r(a,l,{top:1});for(let a of ys){a.on=1,a.hp=a.k==="bk"?2:1,a.cd=A(.2,1.4),a.n=0,a.aim=F(0,0,-20),a.sup=0;let l=r(a.slot.x,a.slot.z,{st:"gun",yaw:a.ry,mg:a,nogun:1});l.aim=1,l.gun.visible=!1,l.y=a.slot.y,a.man=l}C.ft=vn.filter(a=>!a.prop).length,Object.assign(C,{stage:0,t:0,clock:0,kills:0,deaths:0,shell:1.5,ending:0,wv:0,shake:0,said:{},rs:0,rs0:0,hk:null,cp:null,mf:0,lt:0,fire:1,fph:4,act:"",hold:0,actT:0,win:0,wipe:0,esc:0,calm:0}),Object.assign(C.pl,{x:.5,z:e.z+.8,y:0,yaw:0,pitch:.02,hp:100,sup:0,ammo:Uh,cd:0,bolt:1,rl:0,crouch:0,ads:0,spr:0,sp:0,boat:e,dead:0,climb:0,gr:3,top:0,ht:0,vx:0,vz:0,bob:0,eye:1.66,low:0}),ht.p.length=0;for(let a=0;a<(Zo?90:200);a++)pf(.12),ht.step(.12,We);ff()}function ff(){let i=!!(C.pl.top||C.pl.climb&&C.pl.y>14),e=C.pl.z;for(let t of Ng)t.visible=i||C.pl.climb;for(let t of Dg)t.visible=!i||e>-122;for(let t of Ug)t.visible=Math.abs(t.userData.z-e)<44;C.up=i}var Vs=()=>rn.reduce((i,e)=>i+(e.mine&&!e.dead?1:0),0),Og=()=>vn.reduce((i,e)=>i+(!e.prop&&!e.dead?1:0),0);function zg(){C.ph!=="play"&&(oe.start(),C.ph!=="menu"&&df(),C.ph="play",Oe.play(),Vn("u1",4))}function Vn(i,e=3){i&&(C.said[i]=C.t,Oe.sub(i,e),oe.voice(Fg[(Oe.L==="ko"?"ko_":"en_")+i]))}var Nh=(i,e)=>{C.said[i]===void 0&&Vn(i,e)};function Ra(i){if(C.stage=i,i>20){let e=C.pl;C.cp={stage:i,x:e.x,z:e.z}}Oe.hud(C)}function pf(i){let e=C.pl,t=e.top;if(!t){for(let s of Ph)if(!(It(s.x,s.z,e.x,e.z)>90)){for(let[r,a]of[[s.hatch,1],[s.eng,1.25],[s.low,.6]])for(let l=0;l<2;l++)xe()<i*17*a&&Cg(r,a);xe()<i*3.2&&Ig(s.eng,1)}}for(let s of Yi)if(s.hit&&It(s.x,s.z,e.x,e.z)<90){for(let[r,a]of[[s.breech,1],[s.mid,.8],[s.base,.9]])xe()<i*20*a&&Cg(r,a);xe()<i*2.4&&Ig(s.mid,1)}let n=t?[[-29,-157,1,.1],[40,-186,.8,.12],[-38,-226,.6,.13],[8,-330,2.4,.12],[-90,-250,2,.1],[95,-230,1.9,.11],[30,-60,1.8,.13]]:[[-48,-150,1.5,.1],[66,-160,1.8,.09],[8,-196,2.2,.12],[-24,-60,.45,.13],[38,-34,.5,.1]];for(let[s,r,a,l]of n)ht.column(F(s,Pe(s,r)+.5,r),i*(Zo?.6:1),a,l);xe()<i*1.1&&ht.add({p:F(e.x+A(-34,26),Pe(e.x,e.z)+A(.6,2.2),t?e.z-A(4,45):Math.min(-8,e.z-A(9,48))),v:F(A(.5,1.3),.12,0),drag:0,life:A(9,14),s0:A(2,4),s1:A(6,10),k:xe()<.5?0:1,col:[.27,.265,.25],a:.17,fin:.25,vr:A(-.06,.06)})}var Cg=(i,e)=>{let t=xe();ht.add({p:i.clone().add(F(A(-.34,.34)*e,A(-.05,.1),A(-.34,.34)*e)),v:F(A(.2,.8),A(1.6,3.4)*(1.2-t*.4),A(-.2,.2)),drag:.3,life:A(.35,.85),s0:A(.22,.36)*e,s1:A(.06,.2)*e,k:xe()<.6?2:0,add:.9,col:t<.3?[4.2,2.1,.6]:[2.6,.72,.12],a:.62,fin:.1,vr:A(-3,3)})},Ig=(i,e)=>ht.add({p:i.clone().add(F(A(-.4,.4),.8,A(-.4,.4))),v:F(A(.5,1.1),A(2.6,3.9),A(-.2,.2)),drag:.1,life:A(9,14),s0:.9*e,s1:A(5,9)*e,k:xe()<.5?0:1,col:[.045,.045,.05],a:.9,pw:.8,fin:.05,vr:A(-.14,.14)});function ob(i,e,t){let n=0,s=1;for(let[r,a,l,o]of[[i.x,e.x-i.x,t[0],t[1]],[i.y,e.y-i.y,t[4],t[5]],[i.z,e.z-i.z,t[2],t[3]]]){if(Math.abs(a)<1e-6){if(r<l||r>o)return 2;continue}let c=(l-r)/a,h=(o-r)/a;if(c>h&&([c,h]=[h,c]),n=Math.max(n,c),s=Math.min(s,h),n>s)return 2}return n}function Zn(i,e,t=0){let n=e.x-i.x,s=e.z-i.z,r=Math.hypot(n,s)||.001,a=2,l=null;for(let h of _n){let u=((h.x-i.x)*n+(h.z-i.z)*s)/(r*r);u<(t?2.6/r:.02)||u>.995||u>a||Math.hypot(i.x+n*u-h.x,i.z+s*u-h.z)<h.r&&De(i.y,e.y,u)<(h.y??Pe(h.x,h.z))+h.h&&(a=u,l={c:h})}if(i.y>18||e.y>18)for(let h of ms){let u=ob(i,e,h);u<a&&u<.997&&!(t&&u*r<3.2)&&(a=u,l={b:h})}let o=Math.min(70,Math.max(14,Math.round(r/.9))),c=t?2.4/r:.015;for(let h=1;h<o;h++){let u=h/o;if(u>=a)break;if(u<c||u>.985)continue;let d=i.x+n*u,f=i.z+s*u;if(De(i.y,e.y,u)<Pe(d,f)-.02){a=u,l={land:1};break}}return l&&(l.p=F(i.x+n*a,De(i.y,e.y,a),i.z+s*a),l.t=a),l}var $i=i=>{let e=F().copy(i).sub(We.position),t=F(1,0,0).applyQuaternion(We.quaternion);return ct(e.normalize().dot(t),-1,1)*.8};function of(i){let e=i.distanceTo(We.position);e<7&&(C.pl.sup=Math.min(1,C.pl.sup+.16*(1-e/9)),xe()<.7&&oe.crack($i(i)))}function Ca(i,e){let t=C.pl;C.dmg=(C.dmg||0)+i,!(t.dead||C.god||C.ending||C.ph!=="play"||C.t<C.calm)&&(t.hp-=i,t.ht=4,C.shake=Math.max(C.shake,.5),oe.hit(.7),t.hp<=0&&(t.hp=0,t.dead=1,t.climb=0,C.deaths++,C.over=2.4))}var $o=()=>{let i=C.pl;return F(i.x,i.y+i.eye*.72,i.z)};function Jo(i,e,t=.5){if(!i.dead){if(i.sp=t,i.kill(e),i.nat==="de"&&i.mg){let n=i.mg;n.on=0,n.hp--,n.hp>0&&C.stage<23?Dr(5,()=>{C.ph!=="play"||C.stage>22||!i.dead||(i.revive({st:"gun",x:n.slot.x,z:n.slot.z,yaw:n.ry,aim:1,port:0,sp:0}),i.y=n.slot.y,n.on=1,n.cd=1.2,n.n=0,Oe.hud(C))}):n.hp=0}Oe.hud(C)}}function Bg(i,e,t=1){let n=F(i,Math.max(Pe(i,e),e>0?Go(i,e,C.t):-9),e);ht.bomb(n,t);let s=n.distanceTo(We.position);oe.boom(s,$i(n)),C.shake=Math.max(C.shake,ct(1.5-s/24,0,1.4)),s<20&&(C.pl.sup=Math.min(1,C.pl.sup+.5)),s<30&&(C.lt=.12,C.lp=n);for(let r of rn)!r.dead&&r.st!=="res"&&r.st!=="boat"&&!r.clb&&It(r.x,r.z,i,e)<3.2*t&&(!r.mine||Vs()>11)&&(r.sp=5,r.kill(),r.v.set((r.x-i)*1.6,0,(r.z-e)*1.6),r.mine&&Oe.hud(C));s<3.2&&Ca(40)}function lb(i,e){ht.bomb(i,.46);let t=i.distanceTo(We.position);if(oe.boom(t,$i(i)),C.shake=Math.max(C.shake,ct(1.1-t/16,0,1)),C.lt=.09,C.lp=i,e)for(let n of vn){if(n.dead)continue;let s=Math.hypot(n.x-i.x,n.y+.6-i.y,n.z-i.z);if(s<(n.mg?4.2:5.2)&&(s<2.6||!Zn(F(i.x,i.y+.9,i.z),F(n.x,n.y+1.2,n.z)))){let r=n.mg;r&&(r.hp=1),Jo(n,F(n.x-i.x,0,n.z-i.z).normalize(),3),C.kills++,Oe.hit(),r&&Nh("mg1")}}else if(!C.pl.dead){let n=Math.hypot(C.pl.x-i.x,C.pl.y+.6-i.y,C.pl.z-i.z);n<5.5&&!Zn(F(i.x,i.y+.8,i.z),$o())&&Ca(ct(78-n*13,8,70));for(let s of rn)!s.dead&&s.st!=="res"&&It(s.x,s.z,i.x,i.z)<2.6&&Vs()>6&&(s.kill(),Oe.hud(C))}}function mf(i,e,t,n){let s=i?C.mk.us():C.mk.de();Ct.add(s),s.position.copy(e),Gs.push({m:s,us:i,v:t,t:n,w:F(A(-9,9),A(-4,4),A(-9,9))})}function cb(i){for(let e=Gs.length-1;e>=0;e--){let t=Gs[e],n=t.m.position;if(t.t-=i,!t.rest){t.v.y-=9.8*i;let s=n.clone().addScaledVector(t.v,i);for(let l of ms)l[6]!==2&&s.x>l[0]&&s.x<l[1]&&s.z>l[2]&&s.z<l[3]&&s.y>l[4]&&s.y<l[5]&&(n.x<=l[0]||n.x>=l[1]?t.v.x*=-.35:n.z<=l[2]||n.z>=l[3]?t.v.z*=-.35:t.v.y*=-.3,s.copy(n));let r=s.z>-(Bn(s.x)+2.5)&&s.z<-(Bn(s.x)-2.5)?1:0,a=Pe(s.x,s.z)+.05;s.y<a&&(r&&a-s.y>1?(t.v.z=Math.abs(t.v.z)*.4+1,s.z+=.25):(s.y=a,t.v.y*=-.32,t.v.x*=.55,t.v.z*=.55,Math.abs(t.v.y)>.7&&oe.n(0,.05,"bandpass",900,500,.12/(1+n.distanceTo(We.position)*.1),2,$i(n)),t.v.length()<.5&&(t.rest=1))),n.copy(s),t.m.rotation.x+=t.w.x*i,t.m.rotation.z+=t.w.z*i}t.t<=0&&(Ct.remove(t.m),Gs.splice(e,1),lb(n.clone(),t.us))}}function kg(){let i=C.pl;C.ph!=="play"||i.dead||i.climb||i.boat||i.gr<1||Kt.th>0||i.rl>0||C.stage<1||(i.gr--,Kt.th=.95,Kt.tk=0,oe.pin(),Oe.hud(C))}function hb(i,e){let t=C.pl;if(i.fl=Math.max(0,(i.fl||0)-e),!i.on)return;if(i.sup>0){i.sup-=e,i.n=0,i.cd=.6;return}if(i.cd-=e,i.cd>0)return;let n=i.k==="nest",s=i.muzzle;if(!n&&!C.fire&&i.n<=0){i.cd=A(.05,.5);return}if(i.n<=0){i.n=Math.floor(A(14,30));let d=[];if(n){for(let g of rn)!g.dead&&g.st==="plt"&&It(g.x,g.z,i.x,i.z)<70&&!Zn(s,g.pos(1),1)&&d.push(g);let m=t.top&&!t.dead&&It(t.x,t.z,i.x,i.z)<72&&!Zn(s,$o(),1);if(i.tg=m&&(xe()<.6||!d.length)?t:d.length?d[Math.floor(xe()*d.length)]:null,!i.tg){i.n=0,i.cd=.35;return}i.cd=.45}else{for(let g of rn)!g.dead&&g.st==="run"&&g.z<2&&g.z>-92&&d.push(g);let m=!t.boat&&!t.dead&&t.z>-95&&t.z<3&&xe()<.45;i.tg=m?t:d.length?d[Math.floor(xe()*d.length)]:null,i.cd=A(.3,.9)}let f=i.tg||{x:A(-14,14),z:A(-50,-4)};i.aim.set(f.x+A(-2.5,2.5),0,f.z+A(-4,1)),i.sw=F(A(-1.2,1.2),0,A(.5,3)),i.tg===t&&Nh("mg");return}i.n--,i.cd=i.n?.058:n?A(1.3,2.9):A(.5,1.3);let r=i.tg,a=n?.16:.06;r&&!r.dead&&(i.aim.x=De(i.aim.x,r.x,a),i.aim.z=De(i.aim.z,r.z,a)),i.aim.addScaledVector(i.sw,n?.02:.05);let l=n?.55:1,o=F(i.aim.x+A(-.8,.8)*l,0,i.aim.z+A(-1.6,1.6)*l);o.y=(r===t?t.y:Pe(o.x,o.z))+A(-.1,r===t?t.eye:1.2),i.man.fire=.6,i.mdl.rotation.y=i.ry+Ki(Math.atan2(o.x-s.x,o.z-s.z)-i.ry),i.mdl.rotation.x=Math.atan2(s.y-o.y,It(s.x,s.z,o.x,o.z));let c=o.clone().sub(s).normalize();i.n%2===0&&(ht.muzzle(s,c,s.distanceTo(We.position)>45?3:1.4),ht.tracer(s,o.clone().addScaledVector(c,2))),oe.mg(s.distanceTo(We.position),$i(s));let h=Zn(s,o,1),u=h?h.p:o.clone();if(!h){let d=(Pe(o.x,o.z)-o.y)/c.y;d>0&&d<30&&u.addScaledVector(c,d),u.y=Math.max(Pe(u.x,u.z),u.z>0?0:-9)}Dr(s.distanceTo(u)/420,()=>{if(h&&h.c&&/hedge|gun|ring/.test(h.c.k)?(ht.spark(u),u.distanceTo(We.position)<14&&oe.ping($i(u))):ht.impact(u),of(u),!h){for(let d of rn)!d.dead&&(d.st==="run"||d.st==="plt")&&It(d.x,d.z,o.x,o.z)<.55&&xe()<(d.mine?.13:.2)&&(!d.mine||Vs()>(n?6:11))&&(ht.blood(d.pos(1.2),c),d.kill(c),d.mine&&(Oe.hud(C),xe()<.5&&C.t-(C.said.man??-99)>14&&Vn("man",1.8)));!t.boat&&!t.dead&&It(t.x,t.z,o.x,o.z)<(t.crouch?.35:.6)&&(n||t.z>-96)&&Ca(n?A(6,11):A(7,13))}})}var lf=(i,e,t,n,s)=>{let r=e-i.x,a=t-i.z,l=Math.hypot(r,a)||1,o=r/l,c=a/l;for(let x of rn)if(x!==i&&!x.dead&&x.st!=="res"){let v=i.x-x.x,T=i.z-x.z,M=Math.hypot(v,T);M<1.1&&M>.01&&(o+=v/M*(1.1-M)*1.4,c+=T/M*(1.1-M)*1.4)}let h=C.pl,u=i.x-h.x,d=i.z-h.z,f=Math.hypot(u,d);f<1.5&&f>.01&&(o+=u/f*1.2,c+=d/f*1.2);let m=Math.hypot(o,c)||1;i.sp=De(i.sp,n,1-Math.exp(-s*4));let g=i.x+o/m*i.sp*s,p=i.z+c/m*i.sp*s;return!$n.bad(g,p)||$n.bad(i.x,i.z)?(i.x=g,i.z=p):$n.bad(g,i.z)?$n.bad(i.x,p)||(i.z=p):i.x=g,i.yaw+=Ki(Math.atan2(o,c)-i.yaw)*Math.min(1,s*7),i.want=i.sp>4?"run":i.sp>1.6?"run2":"walk",i.y=De(i.y,Pe(i.x,i.z),Math.min(1,s*12)),l};function Pg(i,e,t){let n=i.muzzle(),s=e?e.pos(1.1):F(i.x+Math.sin(i.yaw)*60,i.y+A(0,6),i.z+Math.cos(i.yaw)*60),r=s.clone().sub(n).normalize();i.fire=1,ht.muzzle(n,r,.8),xe()<.5&&ht.tracer(n,s),oe.rifle(Math.max(4,n.distanceTo(We.position)),$i(n)),e&&xe()<t&&!e.dead&&!e.mg&&(ht.blood(e.pos(1.2),r),Jo(e,r))}function Hg(i,e,t){let n=null,s=e;for(let r of t){if(r.dead||r.prop||r.st==="res")continue;let a=It(r.x,r.z,i.x,i.z);a<s&&!Zn(F(i.x,i.y+1.5,i.z),F(r.x,r.y+(r.up>.5||r.mg?1.5:1.15),r.z))&&(s=a,n=r)}return n}function Gg(i){let e=C.pl;for(let t of rn){if(t.st==="res")continue;let n=It(t.x,t.z,e.x,e.z),s=C.up?t.y>16||t.clb||n<60&&e.z>-121:!0;if(t.show(s&&n<170),t.dead){(t.dt<3.2||!t.slp)&&t.update(i,We),t.dt>=3?t.slp=1:t.slp=0;continue}if(t.st==="boat"){let r=t.boat;t.x=r.x+t.sx,t.z=r.z+t.sz_,t.y=r.y+.28,t.yaw=Math.PI+Math.sin(t.t*.4+t.sx*4)*.12,t.want=t.crb&&!r.open?"crouch":"idle",t.port=1,t.sp=0,t.lean=r.open?.1:.12,r.open&&(t.del-=i,t.del<0&&(t.st="run",t.off=1,t.goal=null))}else if(t.st==="run"){if(!t.goal){let g=null,p=1e9;for(let x of _n){if(x.z<-100)continue;let v=t.z-x.z;if(v<7||v>30||x.k==="log"&&xe()<.5)continue;let T=Math.abs(x.x-t.x)*2.2+v*.6+A(0,16)+(x.who&&!x.who.dead&&x.who!==t?20:0);T<p&&(p=T,g=x)}if(t.z<-76||!g){let x=ct(t.x+A(-5,5),-44,44);t.goal={x,z:Nn(x)+A(.8,4.5),end:1}}else g.who=t,t.goal={x:g.x+A(-.5,.5),z:g.z+1.45,c:g}}let r=t.goal.x-t.x,a=t.goal.z-t.z,l=Math.hypot(r,a),o=t.z>-2&&!(t.off&&t.z>t.boat?.z-5.2),c=t.off&&t.boat&&t.z>t.boat.z-7?3.1:o?2.9:5.3*t.stp;t.sp=De(t.sp,c,1-Math.exp(-i*4));let h=r/l,u=a/l;t.off&&t.boat&&t.z>t.boat.z-7.2&&(h=0,u=-1);for(let g of _n){if(g.z<-112)continue;let p=t.x-g.x,x=t.z-g.z,v=Math.hypot(p,x);v<g.r+.7&&g!==t.goal.c&&(h+=p/v*1.4,u+=x/v*.3)}for(let g of rn)if(g!==t&&!g.dead){let p=t.x-g.x,x=t.z-g.z,v=Math.hypot(p,x);v<1.1&&v>.01&&(h+=p/v*(1.1-v)*1.6)}let d=Math.hypot(h,u)||1;t.x+=h/d*t.sp*i,t.z=Math.max(t.z+u/d*t.sp*i,Nn(t.x)+.25),t.yaw+=Ki(Math.atan2(h,u)-t.yaw)*Math.min(1,i*7),t.want=t.sp>4?"run":"run2",t.port=1,t.aim=De(t.aim,0,i*6);let f=t.boat,m=Pe(t.x,t.z);if(t.off&&f){let g=t.z-f.z;g>-5.15?m=f.y+.28:g>-7?m=Math.max(m,f.y+.28-(-5.15-g)*.42):t.off=0}t.y=De(t.y,m,Math.min(1,i*14)),t.z>-1.5&&!t.off&&xe()<i*7?ht.splash(F(t.x,Go(t.x,t.z,C.t),t.z),.5):xe()<i*3&&t.z<-2&&ht.add({p:F(t.x,t.y+.05,t.z),v:F(A(-.6,.6),A(.8,1.8),A(0,1.4)),g:6,life:.4,s0:.04,s1:.2,k:2,col:[.24,.2,.14],a:.6}),l<.5&&(t.st=t.goal.end?"line":"cov",t.wait=A(.5,2.6),t.cd=A(1,4))}else if(t.st==="cov"||t.st==="line"){let r=t.st==="line";if(t.yaw+=Ki(Math.PI+ct(-t.x*.012,-.3,.3)-t.yaw)*Math.min(1,i*6),t.want="crouch",t.sp=0,t.y=De(t.y,Pe(t.x,t.z),i*12),t.cd-=i,t.aim=De(t.aim,t.cd<1.3?1:0,i*7),t.port=De(t.port,.4,i*5),t.pit=r?.9:.3,t.cd<0&&t.aim>.8){t.cd=A(2,5);let a=vn.filter(o=>o.edge&&!o.dead),l=a[Math.floor(xe()*a.length)];Pg(t,l,0),l&&xe()<.1&&C.stage>21&&Jo(l)}t.st==="cov"&&(t.wait-=i,t.wait<0&&t.aim<.3&&(t.st="run",t.goal=null)),r&&t.rope&&(t.rd-=i,t.rd<0&&(t.st="toR"))}else if(t.st==="toR"){let r=t.rope,a=Nn(r.x);(ub(t,r.x,a+.1,4.4,i)<.5||t.z<a+.35&&Math.abs(t.x-r.x)<.5)&&(t.st="clb",t.clb=1,t.cph=xe()*6,t.y=Math.max(Pe(r.x,a),t.y))}else if(t.st==="clb"){let r=t.rope;t.sp=0;let a=1.75*t.stp;t.cph+=i*4.4,t.y+=a*i*(.55+.6*Math.max(0,Math.sin(t.cph*2))),t.x=De(t.x,r.x,i*5),t.z=De(t.z,Hs(r.x,t.y+.9)+.52,Math.min(1,i*8)),t.yaw+=Ki(Math.PI-t.yaw)*i*8,t.want="idle",t.pit=.5,t.y>r.y1-.5&&(t.clb=0,t.st="plt",t.x=r.x,t.z=Zi(r.x)-.3,t.y=Pe(t.x,t.z),t.goal=null,t.wait=0,t.port=1)}else if(t.st==="plt"){let r=$n.get(C.nf,t.x,t.z);if(t.wait-=i,t.cd-=i,r>(t.far?7:13)&&C.stage>22&&e.top){t.far=1;let a=$n.dir(C.nf,t.x,t.z);lf(t,t.x+a[0]*3,t.z+a[1]*3,5.6*t.stp,i),t.aim=De(t.aim,0,i*6),t.port=1,t.goal=null}else if(t.far=0,t.goal){let a=lf(t,t.goal[0],t.goal[1],4.6,i);t.aim=De(t.aim,0,i*6),t.port=1,t.gt=(t.gt||0)+i,(a<.6||t.gt>4)&&(t.goal=null,t.gt=0,t.wait=A(3,7),t.cd=A(.5,1.6))}else{t.sp=De(t.sp,0,i*8),t.want="crouch",t.y=De(t.y,Pe(t.x,t.z),i*10),(t.lk=(t.lk||0)-i)<0&&(t.lk=A(.5,.9),t.tg=Hg(t,62,vn));let a=t.tg&&!t.tg.dead?t.tg:null,l=a?Math.atan2(a.x-t.x,a.z-t.z):Math.PI+.4*Math.sin(t.t*.3);if(t.yaw+=Ki(l-t.yaw)*Math.min(1,i*5),t.pit=a?Math.atan2(a.y+1.2-t.y-1,It(a.x,a.z,t.x,t.z)):0,t.aim=De(t.aim,a?1:0,i*6),t.port=.4,a&&t.cd<0&&t.aim>.85&&(t.cd=A(1.5,3.2),a.mg&&xe()<.5&&(a.mg.sup=Math.max(a.mg.sup,1.6)),Pg(t,a,.085)),t.wait<0){t.wait=A(1,3);let o=null,c=99;for(let h=0;h<14;h++){let u=C.spots[Math.floor(xe()*C.spots.length)],d=It(u[0],u[1],e.x,e.z);if(d>12||d<2)continue;let f=d+A(0,6)+(rn.some(m=>m!==t&&!m.dead&&It(m.x,m.z,u[0],u[1])<1.6)?20:0);f<c&&(c=f,o=u)}o&&It(o[0],o[1],t.x,t.z)>1.5&&!$n.wall(t.x,t.z,o[0],o[1])&&(t.goal=o,t.gt=0)}}}t.update(i,We,1)}}var ub=(i,e,t,n,s)=>{let r=e-i.x,a=t-i.z,l=Math.hypot(r,a)||1;return i.sp=De(i.sp,n,s*4),i.x+=r/l*Math.min(l,i.sp*s),i.z+=a/l*Math.min(l,i.sp*s),i.y=De(i.y,Pe(i.x,i.z),s*12),i.yaw+=Ki(Math.atan2(r,a)-i.yaw)*s*8,i.want="run2",i.port=1,i.aim=0,l};function db(i){let e=C.pl,t=$o(),n=0;for(let s of vn)s.onP&&n++;for(let s of vn){let r=It(s.x,s.z,e.x,e.z);if(s.show(s.edge||s.mg?r<190:e.z<-104&&r<120),s.dead){(s.dt<3.2||!s.slp)&&s.update(i,We),s.slp=s.dt>=3?1:0;continue}if(!s.vis&&!s.mg)continue;if(s.st==="gun"){let h=s.mg;s.want="idle",s.y=h.slot.y,s.yaw=h.mdl.rotation.y,s.pit=-h.mdl.rotation.x,s.aim=1,C.up&&r<9&&!e.dead&&!Zn(F(s.x,s.y+1.5,s.z),t)&&(s.al=(s.al||0)+i,s.yaw=Math.atan2(e.x-s.x,e.z-s.z),s.al>1.6&&(s.al=.6,s.fire=1,oe.rifle(6,$i(s.pos())),xe()<.4&&Ca(14))),s.update(i,We);continue}let a=Ar(s.x,s.z)<.9?.34:0;if(s.edge&&!C.up){if(s.y=Pe(s.x,s.z)-.25,s.yaw=Math.atan2(e.x-s.x,e.z-s.z)*.6,s.pit=-.35,s.cd-=i,s.cd<2.2&&(s.up=1),s.want=s.up>.5?"idle":"crouch",s.aim=De(s.aim,s.up>.3?1:0,i*6),s.cd<0){s.n>0?(s.n--,s.cd=A(.9,1.5)):(s.n=Math.floor(A(1,4)),s.cd=A(3,7),s.up=0);let h=s.muzzle(),u=(e.z<-40||e.climb)&&!e.boat&&xe()<.55,d=u?F(e.x+A(-1.3,1.3),e.y+A(.2,1.7),e.z):F(A(-20,20),1,A(-92,-30)),f=d.clone().sub(h).normalize();s.fire=1,ht.muzzle(h,f,.9),xe()<.5&&ht.tracer(h,d),oe.rifle(Math.max(6,h.distanceTo(We.position)),$i(h)),u&&(of(d),Math.abs(e.x-d.x)<(e.climb?.26:.42)&&(e.climb||e.z>-98&&!Zn(h,t))?Ca(A(8,14)):e.climb||ht.impact(F(d.x,Pe(d.x,d.z-.5),d.z-.5)))}s.update(i,We);continue}if(s.cd-=i,s.onP=0,(s.lk=(s.lk||0)-i)<0){s.lk=A(.35,.7);let h=F(s.x,s.y+1.55+a,s.z);s.see=!e.dead&&r<66&&!Zn(h,t),s.see&&(s.las=[e.x,e.z]),s.tg=s.see&&(xe()<.65||!s.tg)?e:Hg(s,60,rn.filter(u=>u.st==="plt"))||(s.see?e:null)}let l=s.tg&&!s.tg.dead?s.tg:null;if(s.rush){let h=$n.get(C.nf,s.x,s.z);if(!(l&&h<s.stop)&&h>6&&!(s.hd>0)){let u=$n.dir(C.nf,s.x,s.z);lf(s,s.x+u[0]*3,s.z+u[1]*3,5.1*s.stp,i),s.up=1,s.aim=De(s.aim,0,i*6),s.port=1,l&&xe()<i*.25&&(s.hd=A(2.5,5)),s.update(i,We,1);continue}s.hd-=i,s.sp=De(s.sp,0,i*8)}s.cd<1.5&&l&&(s.up=1);let o=s.up>.5;s.want=o&&!(s.rush&&s.id%2)?"idle":"crouch",s.sp=0,s.y=De(s.y,Pe(s.x,s.z)+(o?a:0),Math.min(1,i*9));let c=l?Math.atan2(l.x-s.x,l.z-s.z):s.las?Math.atan2(s.las[0]-s.x,s.las[1]-s.z):.5*Math.sin(s.t*.35+s.px);if(s.yaw+=Ki(c-s.yaw)*Math.min(1,i*5),s.pit=l?Math.atan2((l===e?t.y:l.y+1)-s.y-1.4,It(l.x,l.z,s.x,s.z)):0,s.aim=De(s.aim,o&&l?1:0,i*5),s.port=.3,l===e&&s.see&&o&&(s.onP=1),s.cd<0){if(!l)s.cd=A(.6,2),xe()<.3&&(s.up=0);else if(s.aim>.8){let h=s.n>0;s.n=h?s.n-1:Math.floor(A(1,4)),s.cd=h?A(1,1.7):A(2.6,5.2),h||Dr(.5,()=>{s.dead||(s.up=0)});let u=s.muzzle(),d=u.distanceTo(l===e?t:l.pos(1)),f=l===e?t:l.pos(1.1),m=l===e?xe()<.34*(e.sp>3?.55:1)*(e.crouch?.72:1)*ct(26/d,.45,1.35)/Math.max(1,n*.45):xe()<.1&&Vs()>5,g=m?f.clone():F(f.x+A(-1.2,1.2),f.y+A(-.3,.7),f.z+A(-1,1)),p=g.clone().sub(u).normalize();s.fire=1,ht.muzzle(u,p,.9),xe()<.6&&ht.tracer(u,g.clone().addScaledVector(p,m?0:12)),oe.rifle(Math.max(5,d),$i(u)),l===e?(of(g),m&&!Zn(u,t)&&Ca(A(10,15))):m&&!Zn(u,f)&&(ht.blood(f,p),l.kill(p),Oe.hud(C),C.t-(C.said.man??-99)>16&&Vn("man",1.8))}}if(s.las&&!e.dead&&C.stage>22&&r>9&&r<26&&C.t>C.esc&&e.still>6&&s.vis&&xe()<i*.25){C.esc=C.t+A(11,18);let h=s.pos(1.7),u=F(e.x+A(-1.6,1.6),e.y,e.z+A(-1.6,1.6)),d=.9+r*.035,f=u.sub(h).divideScalar(d);f.y+=4.9*d,mf(0,h,f,3.6),s.up=1,s.cd=1}s.update(i,We,1)}}function fb(){let i=C.pl;if(i.cd>0||i.rl>0||i.dead||i.climb||Kt.th>0||C.stage<1)return;if(i.ammo<=0){oe.n(0,.03,"highpass",3e3,2500,.2,4),i.cd=.3,gf();return}i.ammo--,i.cd=.92,i.bolt=0,i.bs=0,Kt.kv+=1,C.shake=Math.max(C.shake,.22),Kt.r=1,oe.rifle(0);let e=We.position.clone(),t=F(0,0,-1).applyQuaternion(We.quaternion),n=i.ads>.7?.0012:.018+i.sp*.004;t.x+=A(-n,n),t.y+=A(-n,n),t.z+=A(-n,n),t.normalize();let s=F(.62,.057,0).applyQuaternion(Kt.gun.quaternion).add(Kt.gun.position);ht.muzzle(s,t,1),C.mf=.05;let r=1e9,a=null;for(let h of vn){if(h.dead||!h.vis)continue;let u=h.mg||h.up>.5&&h.want!=="crouch",d=u?1.85:1.3;for(let f=h.mg?.9:.2;f<=d;f+=.17){let m=F(h.x,h.y+f,h.z).sub(e),g=m.dot(t);if(g<0)continue;let p=m.lengthSq()-g*g,x=(Zo?.36:.29)+g*.0028;p<x*x&&g<r&&(r=g,a=h)}}let l=e.clone().addScaledVector(t,320),o=Zn(e,l),c=o?o.t*320:400;if(a&&(r<c+1.2||a.edge&&!C.up||a.mg&&r<c+7&&o&&!o.land)){let h=e.clone().addScaledVector(t,r);ht.blood(h,t);let u=a.mg;Jo(a,t),C.kills++,Oe.hit(),oe.n(0,.05,"highpass",3e3,2500,.4,4),Dr(.05,()=>oe.n(0,.05,"highpass",3600,3e3,.3,4)),u&&u.hp<=0?Vn("mg1",2.4):u&&Nh("sup")}else if(o){let h=o.p;o.land&&(h.y=Pe(h.x,h.z)),o.c&&/hedge|gun/.test(o.c.k)?ht.spark(h):ht.impact(h)}for(let h of ys)if(h.on&&a!==h.man){let u=h.muzzle.clone().sub(e),d=u.dot(t);d>0&&d<c+8&&u.lengthSq()-d*d<4&&(h.sup=Math.max(h.sup,2.6),Nh("sup"))}for(let h of vn)if(!h.dead&&h!==a&&h.vis&&!h.mg){let u=F(h.x,h.y+1.2,h.z).sub(e),d=u.dot(t);d>0&&u.lengthSq()-d*d<1.4&&xe()<.6&&(h.up=0,h.cd=Math.max(h.cd,A(1.6,2.6)))}Oe.hud(C)}function gf(){let i=C.pl;i.rl>0||i.ammo>=Uh||i.dead||i.climb||Kt.th>0||(i.rl=2.3,oe.bolt(),Dr(1.3,()=>oe.n(0,.1,"bandpass",1800,1100,.35,3)),Dr(1.75,()=>oe.bolt()),Oe.hud(C))}function pb(i,e,t){let n=!t.top;for(let s of _n){if(n?s.z<-118:s.z>-116)continue;let r=i-s.x,a=e-s.z,l=Math.hypot(r,a),o=s.r*(s.k==="gun"||s.k==="ring"||s.k==="tree"||s.k==="bag"?1:.8)+.28;l<o&&l>.001&&t.y<Pe(s.x,s.z)+s.h-.3+(s.y?9:0)&&(i=s.x+r/l*o,e=s.z+a/l*o)}if(!n)for(let s of ms){if(s[6]===1||t.y+1.4<s[4]||t.y+.5>s[5])continue;let r=.3,a=i-s[0]+r,l=s[1]+r-i,o=e-s[2]+r,c=s[3]+r-e;if(a>0&&l>0&&o>0&&c>0){let h=Math.min(a,l,o,c);h===a?i-=a:h===l?i+=l:h===o?e-=o:e+=c}}return[i,e]}function Vg(i){let e=C.pl,t=C.key,n=e.boat;if(t.yl||t.yr||t.pu||t.pd){C.lk=Math.min(1,(C.lk||0)+i*2.2);let f=De(.5,2.3,C.lk)*Oe.sens*(e.ads>.5?.45:1)*i;e.yaw+=((t.yl?1:0)-(t.yr?1:0))*f,e.pitch=ct(e.pitch+((t.pu?1:0)-(t.pd?1:0))*f*.6,-1.35,1.35)}else C.lk=0;let s=(t.w?1:0)-(t.s?1:0)+(t.jy||0),r=(t.d?1:0)-(t.a?1:0)+(t.jx||0),a=Math.min(1,Math.hypot(s,r)),l=(t.run||t.jr)&&s>.5&&!t.ads&&!t.fire&&!e.crouch;if(e.climb){mb(i,s),Lg(i);return}let o=e.z>-1&&!n,c=(e.crouch?2.2:l?6.3:4.4)*(t.ads?.55:1)*(o?.62:1)*a*(C.hold>0?.2:1);if((e.dead||C.ending)&&(c=0),e.sp=De(e.sp,c,1-Math.exp(-i*9)),e.spr=De(e.spr,l&&e.sp>4.6?1:0,1-Math.exp(-i*9)),e.still=e.sp>1?0:(e.still||0)+i,a>.05&&!e.dead){let f=Math.atan2(r,s);e.vx=-Math.sin(e.yaw-f),e.vz=-Math.cos(e.yaw-f)}let h=e.x+(e.vx||0)*e.sp*i,u=e.z+(e.vz||0)*e.sp*i;if(n){u+=n.dz||0;let f=h-n.x,m=u-n.z;h=n.x+ct(f,-1.2,1.2),n.open?u=n.z+Math.min(m,3.2):u=n.z+ct(m,-1,3);let g=u-n.z;e.y=n.y+.28-(g<-5.15?(-5.15-g)*.42:0),(g<-6.8||e.y<Pe(h,u))&&(e.boat=null)}else{[h,u]=pb(h,u,e),e.top?(h=ct(h,-46.5,46.5),u=ct(u,-264.5,Zi(h)+.15)):(h=ct(h,-46,46),u=ct(u,Nn(h)+.1,5));let f=Pe(h,u);e.y=f>e.y?De(e.y,f,Math.min(1,i*13)):Math.max(f,e.y-i*9)}e.x=h,e.z=u,e.bob+=e.sp*i*(e.spr>.5?1.28:1.55);let d=Math.floor(e.bob/Math.PI);if(d!==e.bp&&e.sp>1&&(e.bp=d,oe.step(e.z>-1.5&&!n,e.top),e.z>-1.5&&!n&&ht.splash(F(e.x+(e.vx||0)*.6,0,e.z+(e.vz||0)*.6),.45)),e.low=e.z<-144&&e.z>-157&&Math.abs(e.x)<3.2?1:0,e.ads=De(e.ads,t.ads&&e.rl<=0&&!e.dead&&e.spr<.4&&Kt.th<=0&&!(C.hold>0)?1:0,1-Math.exp(-i*11)),e.eye=De(e.eye,e.dead?.25:e.crouch?1.02:1.66,1-Math.exp(-i*8)),e.cd-=i,e.bolt<1&&e.cd<.7&&(e.bs||(e.bs=1,oe.bolt()),e.bolt=Math.min(1,e.bolt+i/.62)),e.rl>0&&(e.rl-=i,e.rl<=0&&(e.ammo=Uh,Oe.hud(C))),t.fire&&fb(),Kt.th>0){if(Kt.th-=i,Kt.tk+=i,Kt.tk>.52&&!Kt.rel){Kt.rel=1;let f=F(0,0,-1).applyQuaternion(We.quaternion);mf(1,Kt.gn.position.clone(),f.multiplyScalar(15.5).add(F((e.vx||0)*e.sp*.5,3.2,(e.vz||0)*e.sp*.5)),3)}Kt.th<=0&&(Kt.rel=0)}Wg(i,r,n),Lg(i)}function Wg(i,e,t){let n=C.pl;n.sup=Math.max(0,n.sup-i*.42),n.ht-=i,n.ht<0&&n.hp<100&&!n.dead&&(n.hp=Math.min(100,n.hp+i*24)),n.hp<45&&!n.dead&&(C.hb=(C.hb||0)-i,C.hb<0&&(C.hb=.85,oe.heart()));let s=C.shake*C.shake,r=C.t;C.shake=Math.max(0,C.shake-i*1.5);let a=(n.spr>.5?.055:.026)*ct(n.sp/4,0,1.2)*(1-n.ads*.75),l=t?t.roll:0;We.position.set(n.x+Math.cos(n.bob)*a*.8,n.y+n.eye+Math.abs(Math.sin(n.bob))*a*1.3-a+Math.sin(r*1.4)*.004,n.z),We.rotation.set(n.pitch+(Gt(r*17,1)-.5)*s*.1+Kt.r*.012*(1-n.ads*.4)+(t?t.pit:0)+Math.sin(n.bob*2)*a*.1,n.yaw+(Gt(r*17,9)-.5)*s*.09,(Gt(r*14,5)-.5)*s*.1+l*.8+Math.cos(n.bob)*a*.16-e*.012*n.sp/4+(n.dead?1.1*Et(0,.7,2.4-C.over):0),"YXZ"),We.fov=De(C.fov,C.fov*.6,n.ads)+n.spr*4,We.updateProjectionMatrix(),We.updateMatrixWorld()}function mb(i,e){let t=C.pl,n=t.climb,s=n.y1-.55;t.sp=0,t.ads=De(t.ads,0,i*10),t.crouch=0,t.spr=0;let r=ct(e,-1,1)*(C.key.run||C.key.jr?2.5:2.05);t.cv=De(t.cv||0,r,1-Math.exp(-i*7)),t.cp=(t.cp||0)+t.cv*i*2.1;let a=t.y+t.cv*i*(.75+.5*Math.abs(Math.sin(t.cp)));t.y=Math.max(n.y0,a);let l=Math.floor(t.cp/Math.PI);if(l!==t.pg){t.pg=l,oe.grip();for(let o=0;o<3;o++)ht.add({p:F(t.x+A(-.5,.5),t.y+A(.3,2.2),Hs(t.x,t.y+1)+.3),v:F(A(-.3,.3),A(-.5,.3),A(.4,1.2)),g:7,drag:.4,life:A(.5,1),s0:.03,s1:A(.12,.3),k:2,col:[.3,.25,.17],a:.7})}if(t.z=De(t.z,Math.max(Hs(t.x,t.y+.4),Hs(t.x,t.y+1.5))+.66,Math.min(1,i*7)),t.x=De(t.x,n.x+.06,i*6),t.eye=De(t.eye,1.5,i*8),Math.abs(Ki(t.yaw))>1.35&&(t.yaw=ct(Ki(t.yaw),-1.35,1.35)),(C.nd=(C.nd??2.2)-i)<0&&t.y<n.y1-6&&t.y>n.y0+2.5){C.nd=A(2.6,4.6);let o=xe()<.5?-1:1,c=t.x+o*A(2.6,6),h=n.y1+.3;mf(0,F(c,h,Zi(c)+1.6),F(A(-.5,.5),.5,A(2.6,4.2)),A(1.5,2.2))}if(t.y>=s){t.y=s,t.man=(t.man||0)+i/.75;let o=Et(0,1,t.man);t.z=De(Hs(t.x,s+1)+.66,Zi(t.x)-.4,o),t.y=De(s,Pe(t.x,Zi(t.x)-.4),Math.min(1,o*1.3)),t.man>=1&&(t.climb=0,t.top=1,t.man=0,t.gr=4,t.y=Pe(t.x,t.z),C.calm=C.t+1.5,Ra(23),Vn("top",3))}else t.man=0;Wg(i,0,null),We.position.y+=Math.sin(t.cp*2)*.035,We.rotation.z+=Math.sin(t.cp)*.028,We.updateMatrixWorld()}var gb=F(.14,-.128,-.72),xb=F(0,-.0745,-.47);function Lg(i){let e=C.pl,t=Kt;t.kv-=(t.k*210+t.kv*19)*i,t.k+=t.kv*i*7.5,t.r=Math.max(0,t.r-i*5);let n=e.ads*e.ads*(3-2*e.ads),s=C.t,r=ct(e.sp/4.2,0,1.3)*(1-n*.9),a=t.th>0?Et(0,.16,t.tk)*Et(0,.22,t.th):0;t.dn=De(t.dn||0,C.hold>0||C.actT>0||e.climb||C.ending?1:0,1-Math.exp(-i*9));let l=Math.max(t.dn,a*.9),o=ct((e.yaw-(t.ly??e.yaw))/Math.max(i,.001),-6,6),c=ct((e.pitch-(t.lp??e.pitch))/Math.max(i,.001),-6,6);t.ly=e.yaw,t.lp=e.pitch,t.sw.x=De(t.sw.x,o*.01,1-Math.exp(-i*9)),t.sw.y=De(t.sw.y,c*.008,1-Math.exp(-i*9));let h=e.spr,u=e.rl>0?Et(0,.3,2.3-e.rl)*Et(0,.35,e.rl):0,d=e.bolt<1?Math.sin(e.bolt*Math.PI):0,f=gb.clone().lerp(xb,n);f.x+=t.sw.x*(1-n*.7)+Math.cos(e.bob)*.013*r+h*-.02-u*.03-a*.1,f.y+=-t.sw.y*(1-n*.7)-Math.abs(Math.sin(e.bob))*.014*r+Math.sin(s*1.5)*.0022*(1-n*.7)-h*.025-u*.05+(e.dead?-.5:0)-d*(.012+.055*n)-e.crouch*.008-t.dn*.5-a*.1,f.z+=t.k*.42-d*.07*n+h*.09+u*.04;let m=new $t(t.k*.75*(1-n*.55)+t.sw.y*1.6-h*.1+Math.sin(e.bob*2)*.02*h+u*.3+d*.02-l*.35,t.sw.x*2.2+h*.14+Math.cos(e.bob)*.05*h+u*.28+a*.35,-t.sw.x*2.4+Math.cos(e.bob)*.018*r+u*-.55+h*-.15-d*.1*(1-n*.6),"YXZ"),g=We.quaternion.clone().multiply(new nt().setFromEuler(m)),p=new nt().setFromAxisAngle(F(0,1,0),Math.PI/2);t.gun.quaternion.copy(g).multiply(p),t.gun.position.copy(f).applyQuaternion(We.quaternion).add(We.position),t.gun.visible=t.dn<.97;let x=e.rl>0?1:e.bolt<1?Et(.12,.42,e.bolt)*(1-Et(.52,.8,e.bolt)):0,v=e.rl>0?1:e.bolt<1?Et(0,.13,e.bolt)*(1-Et(.82,.97,e.bolt)):0;t.bolt.position.set(-.237-x*.085,.0507,0),t.ba.rotation.x=-v*1.25,t.gun.updateMatrixWorld(!0);let T=t.gun.quaternion,M=F(1,0,0).applyQuaternion(T),S=F(0,1,0).applyQuaternion(T),b=F(0,0,1).applyQuaternion(T),_=(q,J,de)=>t.gun.position.clone().addScaledVector(M,q).addScaledVector(S,J).addScaledVector(b,de);t.g.quaternion.copy(We.quaternion).multiply(new nt().setFromAxisAngle(F(0,1,0),Math.PI-.6));let y=F(.03+.02*n,-1.64+.03*(1-n),-.16).applyQuaternion(We.quaternion).add(We.position);t.g.position.copy(y),t.g.updateMatrixWorld(!0);let I=F(0,-1,0).applyQuaternion(We.quaternion),R=F(1,0,0).applyQuaternion(We.quaternion),L=F(0,0,-1).applyQuaternion(We.quaternion),U=(q,J,de)=>F(q,J,de).applyQuaternion(We.quaternion).add(We.position);t.gn.visible=!1;{let q=1-Math.exp(-i*14);t.o.fing("R",e.climb?"fist":a>0&&!t.rel?"nade":e.rl>0||e.bolt<1?"bolt":"trig",q),t.o.fing("L",e.climb?"fist":"cup",q)}if(e.climb){let q=F(0,1,0),J=e.climb.x,de=e.cp,me=Z=>{let Y=de+(Z>0?0:Math.PI),Q=(Y/(2*Math.PI)%1+1)%1,je=Q<.35?Et(0,.35,Q):1-(Q-.35)/.65,pe=We.position.y-.3+je*.42,Re=Q<.35?Math.sin(Q/.35*Math.PI)*.07:0;return F(J+Z*.018,pe,Hs(J,pe)+.34+Re+.03)},Ge=me(1),j=me(-1),Se=Z=>{let Y=Z.clone().sub(We.position),Q=Y.length();return Q>.62&&Z.copy(We.position).addScaledVector(Y,.62/Q),Z},Fe=F(1,0,0);gs(t.b.R_UpperArm,t.b.R_Forearm,t.b.R_Hand,Se(Ge),I.clone().addScaledVector(R,.9),Kn.handQ("R",q.clone().multiplyScalar(.75).add(F(-.35,0,-.5)),F(-1,0,-.25))),gs(t.b.L_UpperArm,t.b.L_Forearm,t.b.L_Hand,Se(j),I.clone().addScaledVector(R,-.9),Kn.handQ("L",q.clone().multiplyScalar(.75).add(F(.35,0,-.5)),F(1,0,-.25)));return}let D=e.bolt<1?Et(0,.1,e.bolt)*(1-Et(.86,1,e.bolt)):0,N=e.rl>0?u:0,H=ef(Kn,t.gun.position,M,S,b);window.__GT=tf;let X=H.R.p.lerp(_(-.3-x*.085,.055+v*.05,.085),Math.max(D,N*.9)).add(F(0,N*Math.sin(s*9)*.02,0)),G=H.L.p,ne=H.R.q.slerp(Kn.handQ("R",M.clone().addScaledVector(S,.05).addScaledVector(b,-.18),b.clone().negate().addScaledVector(S,-.65)),Math.max(D,N*.9));if(a>0){let q=t.tk,J=Et(.14,.34,q)*(1-Et(.44,.6,q)),de=Et(.42,.58,q),me=U(.24+.1*J-.12*de,-.2+.34*J+.16*de,-.4+.28*J-.24*de);X.lerp(me,a),ne.slerp(Kn.handQ("R",L.clone().multiplyScalar(.35).add(F(0,1,0)),L.clone().addScaledVector(R,-.5)),a),t.rel||(t.gn.visible=!0)}if(gs(t.b.R_UpperArm,t.b.R_Forearm,t.b.R_Hand,X,I.clone().addScaledVector(R,.7),ne),t.gn.visible){t.b.R_Hand.updateWorldMatrix(!0,!1);let q=t.b.R_Hand.matrixWorld,J=F().setFromMatrixPosition(q);t.gn.position.copy(J).addScaledVector(L,.055).add(F(0,.075,0).applyQuaternion(We.quaternion)).addScaledVector(R,-.035),t.gn.quaternion.copy(We.quaternion)}gs(t.b.L_UpperArm,t.b.L_Forearm,t.b.L_Hand,G,I.clone().addScaledVector(R,-.55),H.L.q)}function qg(i){di.forEach((e,t)=>ks.uB.value[t]?.set(e.x,e.z,e.yaw));for(let e of di){let t=e.z;if(e.z>e.z1){let o=ct((e.z-e.z1)/9,.18,1);e.z-=e.sp*o*i,e.z<=e.z1+.02&&(e.z=e.z1)}else e.stop||(e.stop=C.t);e.dz=e.z-t;let n=e.z>e.z1+1?1:.25,s=C.t,r=Go(e.x,e.z-4,s),a=Go(e.x,e.z+4,s);e.pit=De(e.pit||0,ct((r-a)*.11,-.05,.05)*n*1.2+.012*n,i*3),e.roll=De(e.roll||0,Math.sin(s*1.1+e.x)*.035*n,i*2);let l=Pe(e.x,e.z-4)+.12;if(e.y=Math.max((r+a)*.5*(.3+.7*n)-.18,l-.1),e.g.position.set(e.x,e.y,e.z),e.g.rotation.set(e.pit*.6,e.yaw,e.roll,"YXZ"),e.stop&&C.t-e.stop>.5&&(e.ro||(e.ro=1,e.me&&(oe.ramp(),Vn("ramp",2.4))),e.ramp=Math.min(1,e.ramp+i*1.15),e.ramp>=1&&!e.open)){e.open=1;for(let o=0;o<8;o++)ht.splash(F(e.x+A(-1.3,1.3),0,e.z-6.6),1);e.me&&(C.shake=.5,Ra(21),C.cp={stage:21,x:0,z:1.5})}if(e.g.userData.ramp.rotation.x=-(e.ramp*e.ramp)*1.98,e.z>e.z1+1&&(xe()<i*16&&ht.splash(F(e.x+(xe()<.5?-1.75:1.75),e.y+.2,e.z-4.6+A(0,1.5)),.7),e.me&&xe()<i*3.2))for(let o=0;o<3;o++)ht.add({p:F(e.x+A(-1.5,1.5),e.y+1.9,e.z-5.4),v:F(A(-.5,.5),A(1.6,3.4),A(2,4.5)),g:8,life:.7,s0:.08,s1:.45,k:2,col:[.62,.66,.67],a:.6,drag:.4})}oe.eng&&(oe.eng.gain.value=di[0].z>di[0].z1+1?.11:C.up?0:.04),oe.sea&&(oe.sea.gain.value=C.up?.03:.1)}var _b=[0,-150.5];function vb(i){let e=C.pl,t=null,n="",s=0;if(C.stage===21){let a=e.x>24?41:0;t=[a,Nn(a)+1,6],e.z<Nn(e.x)+5&&(e.gr=4,Ra(22),Vn("base",3))}if(C.stage===22&&!e.climb)if(C.hk===null){let a=e.x>22?41:0;t=[a,Nn(a),Pe(a,Nn(a))+1.5],e.z<Nn(e.x)+3.2&&!yb(e.x)&&(n="hook",s=.5)}else{let a=C.hk;t=[a.x,Nn(a.x),a.y0+1.5],!a.fly&&It(e.x,e.z,a.x,Nn(a.x))<2&&(n="rope")}if(C.stage===23&&(t=[..._b,Pe(0,-150)+2.2],(Math.abs(e.x)<4.2&&e.z<-144.6&&e.z>-157.5||It(e.x,e.z,0,-157)<2.4)&&(Ra(24),Vn("empty",4))),C.stage===24){let a=Yi.filter(l=>!l.hit).sort((l,o)=>It(l.x,l.z,e.x,e.z)-It(o.x,o.z,e.x,e.z))[0];if(a&&(t=[a.x,a.z,Pe(a.x,a.z)+3],It(a.x,a.z,e.x,e.z)<3.6&&(n="therm",s=2,C.q=a)),Yi[0].hit+Yi[1].hit===1&&(C.rs-=i)<=0){let l=C.rs0?1:5;if(C.rs0||(C.rs0=1,Vn("rush",3.4)),C.rs=13,vn.filter(o=>o.rush&&!o.dead).length<8)for(let o=0;o<l;o++)Yg(o)}}if(C.stage===25&&!C.ending&&(t=[0,-141.5,Pe(0,-141.5)+2],(It(e.x,e.z,0,-141.5)<3.4||Math.abs(e.x)<4.2&&e.z<-144.6&&e.z>-157.5)&&(n="flare",s=1.4)),C.stage>22&&!n)for(let a of ys)a.on&&It(e.x,e.z,a.x,a.z)<2.5&&e.z<a.z&&(n="nest",s=.9,C.q=a);if(C.act=n,C.mkp=t,n&&C.key.e&&!e.dead){if(C.hold+=i,n==="therm"&&xe()<i*20&&ht.spark(C.q.breech),C.hold>=s){if(C.hold=0,C.key.e=0,C.actT=.25,n==="hook"){let a=uf(ct(e.x,-44,44),1);C.hk=a,oe.rope(),ht.muzzle(F(e.x+.4,e.y+.5,e.z-.8),F(0,.95,-.2),1.6),C.shake=.35,e.yaw=0}if(n==="rope"&&(e.climb=C.hk,e.cp=0,e.cv=0,e.man=0,e.yaw=0,e.pitch=.35,C.key.ads=0,C.nd=2.5,Xg()),n==="therm"){let a=C.q;a.hit=1,a.U.k.value=1,ht.bomb(a.mid.clone(),.7),oe.boom(3,0),oe.hiss(),C.shake=.9,C.lt=.15,C.lp=a.mid,Yi[0].hit&&Yi[1].hit?(Ra(25),Vn("g2",3.4)):(C.rs=3.4,Vn("g1",3),Oe.hud(C))}n==="nest"&&(C.q.hp=1,Jo(C.q.man,null,.5),C.kills++,oe.hit(.9),Vn("mg1",2.4)),n==="flare"&&(oe.flare(),C.flare={p:F(e.x,e.y+1.6,e.z-1),v:F(.6,34,2),t:0},C.ending=6)}}else C.hold=Math.max(0,C.hold-i*3);if(Oe.act(n,s>.6?C.hold/s:0),C.flare){let a=C.flare;a.t+=i,a.v.y-=(a.t<1.7||a.v.y>-2?15:0)*i,a.v.multiplyScalar(Math.exp(-i*.25)),a.v.y<-2&&(a.v.y=-2),a.p.addScaledVector(a.v,i);for(let l=0;l<2;l++)ht.add({p:a.p.clone(),v:F(A(-1,1),A(-1,0),A(-1,1)),life:A(.2,.5),s0:.5,s1:.05,k:3,add:1,col:[1.5,9,3],a:1,fin:.01});ht.add({p:a.p.clone(),v:F(0,.2,0),life:A(3,5),s0:.25,s1:A(1,2.2),k:xe()<.5?0:1,col:[.5,.56,.5],a:.5}),C.lt=.02,C.lp=a.p.clone()}!C.ending&&C.stage>20&&!e.dead&&!e.climb&&!Og()&&(C.wipe=1,C.ending=2.5),C.ending&&!C.win&&(C.ending-=i,C.ending<=.05&&(C.win=1,Kg(0)))}var yb=i=>Ia.slice(0,6).some(e=>Math.abs(e.x-i)<1);function Xg(){let i=C.pl,e=rn.filter(n=>n.mine&&!n.dead&&(n.st==="line"||n.st==="run"||n.st==="cov")).sort((n,s)=>It(n.x,n.z,i.x,i.z)-It(s.x,s.z,i.x,i.z)).slice(0,7),t=Ia.slice(0,6).sort((n,s)=>Math.abs(n.x-i.x)-Math.abs(s.x-i.x)).slice(0,4);e.forEach((n,s)=>{let r=t[s%t.length];n.rope=r,n.rd=Math.floor(s/t.length)*3.4+A(0,1.2),(It(n.x,n.z,r.x,Nn(r.x))>14||n.st!=="line")&&(n.x=r.x+A(-2,2),n.z=Nn(r.x)+A(1.2,3),n.y=Pe(n.x,n.z)),n.st="line",n.cd=9,n.goal=null})}function Yg(i){let e=vn.find(s=>s.dead&&!s.mg&&!s.prop&&!s.edge&&s.slp&&It(s.x,s.z,C.pl.x,C.pl.z)>16);if(!e)return;let[t,n]=i%2?[-33+A(-1.5,1.5),-264+A(0,1)]:[32.5+A(-1,1),-213+A(-1,1)];e.revive({st:"foe",x:t,z:n,rush:1,up:1,cd:A(.5,2),stop:A(9,20),hd:0,las:null,tg:null,slp:0,id:i,stp:A(.95,1.1)}),C.ft++,Oe.hud(C)}function Kg(i){C.ph="end",C.lost=i;let e=C.pl;Oe.end(i,{clock:C.clock,alive:i?0:Vs()+1,tot:nb,deaths:C.deaths,wipe:C.wipe})}function Zg(){let i=C.pl,e=rn.filter(r=>r.mine&&!r.dead).sort((r,a)=>It(r.x,r.z,i.x,i.z)-It(a.x,a.z,i.x,i.z)),t=e[0];t&&(t.dead=1,t.gone=1,t.mine=1,t.st="res",t.show(!1));let n=C.cp||{stage:21,x:0,z:1.5},s=n;n.stage===22&&(s={...n,x:ct(n.x,-44,44)}),Object.assign(i,{x:s.x,z:s.z,hp:100,dead:0,sup:0,ammo:Uh,gr:Math.max(i.gr,2),rl:0,bolt:1,cd:0,crouch:n.stage>22?1:0,ads:0,climb:0,sp:0,ht:0,boat:null,top:n.stage>22?1:0,pitch:0,yaw:(n.stage===25,0)}),i.y=Pe(i.x,i.z),n.stage===25&&(i.yaw=Math.PI),C.stage=n.stage,C.shake=0,C.calm=C.t+3.5;for(let r of vn)r.dead||(r.up=0,r.cd=Math.max(r.cd,A(2,4)),r.tg=null);for(let r of Gs.splice(0))Ct.remove(r.m);ff(),C.ph="play",Oe.play()}function Mb(i){let e=C.pl;if(C.wv-=i,C.wv>0||e.boat||C.up||e.z>-6||e.z<-90)return;C.wv=A(.18,.5);let t=rn.filter(n=>!n.mine&&(n.dead&&n.dt>2||n.st==="res"||n.st==="line"||n.st==="dead"||n.st==="cov")&&(n.z>e.z+3||n.z<e.z-55&&n.st==="line"));if(t.length){let n=t[Math.floor(xe()*t.length)],s=xe()<.5?-1:1,r=A(0,13);n.revive({x:ct(e.x+s*(4.5+r*1.2+A(0,5)),-44,44),z:Math.min(e.z-r,-2),yaw:Math.PI,stp:A(1.12,1.28),slp:0}),n.show(!0)}}function $g(i){C.t+=i,C.clock+=i,ks.uT.value=C.t;for(let t=Lr.length-1;t>=0;t--)if(Lr[t][0]-=i,Lr[t][0]<=0){let n=Lr[t][1];Lr.splice(t,1),n()}let e=C.pl;C.fph-=i,C.fph<=0&&(C.fire=!C.fire,C.fph=C.fire?A(4,5.4):A(2.6,3.4),!C.fire&&C.stage===21&&e.z<-4&&C.t-(C.said.go??-99)>12&&ys.some(t=>t.k==="bk"&&t.on)&&Vn("go",1.8)),(e.z<-100||e.climb)&&(C.nt=(C.nt||0)-i,C.nt<0&&(C.nt=.9,C.nf=$n.field(e.x,Math.min(e.z,Zi(e.x)-.8)))),qg(i),C.auto&&C.auto(i),Vg(i),ff(),Gg(i),db(i);for(let t of ys)hb(t,i);cb(i),pf(i),Mb(i),C.actT=Math.max(0,C.actT-i);for(let t of Ia)if(t.fly){t.fly-=i;let n=1-Math.max(0,t.fly)/.85,s=F(t.x+.4,t.y0+.5,Nn(t.x)+1.4),r=F(t.x,t.y1+.1,Zi(t.x)-1),a=s.clone().lerp(r,n);if(a.y+=Math.sin(n*Math.PI)*7,a.z+=Math.sin(n*Math.PI)*2.5,t.g.position.copy(a),xe()<.9&&ht.add({p:a.clone(),v:F(0,-.5,.3),life:A(.5,1.1),s0:.08,s1:.5,k:0,col:[.6,.6,.58],a:.5}),t.fl&&Ct.remove(t.fl),t.fly<=0)t.fly=0,t.fl=null,t.m.visible=!0,t.g.position.set(t.x,t.y1+.12,Zi(t.x)-1),oe.clang(),Vn(t.x>28?"side":"hook",2.6);else{let l=[];for(let o=0;o<=10;o++){let c=o/10;l.push(s.clone().lerp(a,c).add(F(Math.sin(c*9+C.t*20)*.15*(1-c)*c*4,-Math.sin(c*Math.PI)*1.2*(1-n*.6),0)))}t.fl=Jd(l),Ct.add(t.fl)}}if(C.shell-=i,C.shell<0&&!e.climb){let t=e.boat&&!e.boat.open;C.shell=t?A(1.1,2.4):C.up?A(3.5,8):A(1.2,3);let n,s;if(t)n=e.x+(xe()<.5?-1:1)*A(6,22),s=e.z-A(4,34);else if(C.up){let r=xe()*6.28,a=A(16,46);n=ct(e.x+Math.cos(r)*a,-60,60),s=ct(e.z+Math.sin(r)*a,-262,-122)}else{do n=e.x+A(-24,24),s=e.z-A(-2,40);while(It(n,s,e.x,e.z)<7.5);s=Math.max(s,-101)}if(!C.ending){oe.n(0,.7,"bandpass",2400,700,.1,8,ct((n-e.x)/20,-1,1));let r=C.up;Dr(.65,()=>{r===C.up&&Bg(n,s,A(.8,1.25))})}}if(xe()<i*.22&&oe.far(),vb(i),C.mf=Math.max(0,C.mf-i),C.lt=Math.max(0,C.lt-i),C.pt||(C.pt=new mr(16755034,0,40,1.6),Ct.add(C.pt)),C.mf>0?(C.pt.color.set(16755034),C.pt.position.copy(Kt.gun.position).add(F(0,.1,-.8).applyQuaternion(We.quaternion)),C.pt.intensity=14):C.lt>0?(C.pt.color.set(C.flare?8257434:16755034),C.pt.position.copy(C.lp).add(F(0,1.5,0)),C.pt.intensity=C.flare?500:900*C.lt):C.pt.intensity=0,Jg(),ht.step(i,We),e.dead&&(C.over-=i,C.over<=0&&C.ph==="play"&&(Vs()?(C.ph="dead",Oe.dead(Vs())):Kg(1))),(C.hc=(C.hc||0)-i)<0){C.hc=.25;let t=$o(),n=0;for(let s of ys)s.on&&(s.k==="nest"?e.top&&It(e.x,e.z,s.x,s.z)<72:e.z>-95&&!e.boat)&&(n=Math.max(n,1),Zn(s.muzzle,t,1)||(n=2));for(let s of vn)s.see&&!s.dead&&C.up&&(n=2);Oe.cov(e.boat||e.climb?0:n,e.crouch)}Oe.tick(C,i,We)}function Jg(){let i=C.pl,e=F(i.x,i.y,i.z-13*Math.cos(i.yaw)*(C.up,1));C.up?e.x-=13*Math.sin(i.yaw):e.z=i.z-13;let t=68/Bt.sh;e.x=Math.round(e.x/t)*t,e.z=Math.round(e.z/t)*t,e.y=Math.round(e.y/t)*t,Ri.target.position.copy(e),Ri.position.copy(e).addScaledVector(C.sd,80),C.sky.position.set(We.position.x,We.position.y*.9,We.position.z)}function jg(){let i=C.pl;hf.render(Ct,ht,We,{T:C.t%10,ads:i.ads,hurt:ct((70-i.hp)/70,0,1),sup:i.sup,exp_:i.low?1.7:1.22,fl:0})}var cf=0,Ih=0,af=0;function Qg(i){if(requestAnimationFrame(Qg),C.hold_)return;let e=ct((i-cf)/1e3,0,.05);if(cf=i,!(C.ph==="pause"||document.hidden)){if(C.ph==="play")$g(e);else if(C.ph==="menu"){C.t+=e,ks.uT.value=C.t;let t=di.map(n=>n.z);qg(e),di.forEach((n,s)=>n.z=t[s]),Vg(e),Gg(e),ht.step(e,We),Jg()}else C.t+=e,ks.uT.value=C.t,ht.step(e,We),pf(e);jg(),Ih+=e,af++,Ih>2.5&&C.ph==="play"&&(af/Ih<34&&Bt.pr>.6&&(Bt.pr=Math.max(.6,Math.min(Bt.pr,devicePixelRatio)*.8),Bt.pr<.8&&(Bt.ao=0),Dh()),Ih=af=0)}}window.__g={G:C,step:$g,render:jg,begin:zg,setup:df,bomb:Bg,reload:gf,toss:kg,revive:Zg,stage:Ra,rush:Yg,blk:Zn,chest:$o,crew:Xg,mkRope:uf,topZ:Zi,footZ:Nn,faceZ:Hs,foes:Og,alive:Vs,get men(){return rn},get foe(){return vn},get boats(){return di},get cam(){return We},get scene(){return Ct},get vm(){return Kt},get mgs(){return ys},get guns(){return Yi},get nav(){return $n},get ren(){return Xi},get ropes(){return Ia},get nades(){return Gs},cov:_n,BX:ms,V:F,H:Pe,size:Dh,Q:Bt,UI:Oe,A:oe,fx:()=>ht};Oe.init({G:C,begin:zg,revive:Zg,reload:gf,toss:kg,touch:Zo,A:oe});sb().catch(i=>{console.error(i),Oe.fail(i)});})();
