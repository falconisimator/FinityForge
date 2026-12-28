(()=>{var Nn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},On={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zl=0,vo=1,Jl=2;var So=1,Kl=2,on=3,Sn=0,Ct=1,ln=2,Mn=0,$n=1,_o=2,Mo=3,Ao=4,jl=5,Un=100,Ql=101,$l=102,ef=103,tf=104,nf=200,rf=201,sf=202,af=203,ss=204,as=205,of=206,lf=207,ff=208,cf=209,uf=210,df=211,hf=212,pf=213,mf=214,Ds=0,Ls=1,Is=2,ei=3,Us=4,Fs=5,Bs=6,Ns=7,bo=0,xf=1,gf=2,An=0,yf=1,vf=2,Sf=3,_f=4,Mf=5,Af=6,bf=7;var wo=300,li=301,fi=302,Os=303,ks=304,Er=306,os=1e3,In=1001,ls=1002,Wt=1003,wf=1004;var Cr=1005;var jt=1006,zs=1007;var kn=1008;var en=1009,To=1010,Eo=1011,zi=1012,Vs=1013,zn=1014,fn=1015,Vi=1016,Hs=1017,Gs=1018,Hi=1020,Co=35902,Ro=35899,Po=1021,Do=1022,qt=1023,Di=1026,Gi=1027,Lo=1028,Ws=1029,Io=1030,Xs=1031;var qs=1033,Rr=33776,Pr=33777,Dr=33778,Lr=33779,Ys=35840,Zs=35841,Js=35842,Ks=35843,js=36196,Qs=37492,$s=37496,ea=37808,ta=37809,na=37810,ia=37811,ra=37812,sa=37813,aa=37814,oa=37815,la=37816,fa=37817,ca=37818,ua=37819,da=37820,ha=37821,pa=36492,ma=36494,xa=36495,ga=36283,ya=36284,va=36285,Sa=36286;var ar=2300,fs=2301,rs=2302,co=2400,uo=2401,ho=2402;var Tf=3200,Ef=3201;var Uo=0,Cf=1,bn="",Nt="srgb",ti="srgb-linear",or="linear",Je="srgb";var jn=7680;var po=519,Rf=512,Pf=513,Df=514,Fo=515,Lf=516,If=517,Uf=518,Ff=519,mo=35044;var Bo="300 es",Kt=2e3,lr=2001;var rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=1234567,rr=Math.PI/180,Li=180/Math.PI;function Wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[i&255]+_t[i>>8&255]+_t[i>>16&255]+_t[i>>24&255]+"-"+_t[e&255]+_t[e>>8&255]+"-"+_t[e>>16&15|64]+_t[e>>24&255]+"-"+_t[t&63|128]+_t[t>>8&255]+"-"+_t[t>>16&255]+_t[t>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function No(i,e){return(i%e+e)%e}function Vc(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Hc(i,e,t){return i!==e?(t-i)/(e-i):0}function sr(i,e,t){return(1-t)*i+t*e}function Gc(i,e,t,n){return sr(i,e,1-Math.exp(-t*n))}function Wc(i,e=1){return e-Math.abs(No(i,e*2)-e)}function Xc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qc(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yc(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zc(i,e){return i+Math.random()*(e-i)}function Jc(i){return i*(.5-Math.random())}function Kc(i){i!==void 0&&(bl=i);let e=bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jc(i){return i*rr}function Qc(i){return i*Li}function $c(i){return(i&i-1)===0&&i!==0}function eu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nu(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),f=a(t/2),l=s((e+n)/2),u=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,f*d,f*h,o*l);break;case"YZY":i.set(f*h,o*u,f*d,o*l);break;case"ZXZ":i.set(f*d,f*h,o*u,o*l);break;case"XZX":i.set(o*u,f*g,f*p,o*l);break;case"YXY":i.set(f*p,o*u,f*g,o*l);break;case"ZYZ":i.set(f*g,f*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ir={DEG2RAD:rr,RAD2DEG:Li,generateUUID:Wi,clamp:Ve,euclideanModulo:No,mapLinear:Vc,inverseLerp:Hc,lerp:sr,damp:Gc,pingpong:Wc,smoothstep:Xc,smootherstep:qc,randInt:Yc,randFloat:Zc,randFloatSpread:Jc,seededRandom:Kc,degToRad:jc,radToDeg:Qc,isPowerOfTwo:$c,ceilPowerOfTwo:eu,floorPowerOfTwo:tu,setQuaternionFromProperEuler:nu,normalize:Et,denormalize:Ri},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let f=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=f,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||f!==h||l!==p||u!==g){let m=1-o,c=f*h+l*p+u*g+d*v,w=c>=0?1:-1,b=1-c*c;if(b>Number.EPSILON){let E=Math.sqrt(b),C=Math.atan2(E,c*w);m=Math.sin(m*C)/E,o=Math.sin(o*C)/E}let M=o*w;if(f=f*m+h*M,l=l*m+p*M,u=u*m+g*M,d=d*m+v*M,m===1-o){let E=1/Math.sqrt(f*f+l*l+u*u+d*d);f*=E,l*=E,u*=E,d*=E}}e[t]=f,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],f=n[r+1],l=n[r+2],u=n[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+f*p-l*h,e[t+1]=f*g+u*h+l*d-o*p,e[t+2]=l*g+u*p+o*h-f*d,e[t+3]=u*g-o*d-f*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,f=Math.sin,l=o(n/2),u=o(r/2),d=o(s/2),h=f(n/2),p=f(r/2),g=f(s/2);switch(a){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],f=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-f)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-f)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(f+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(f+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,f=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*f,this._y=r*u+a*f+s*o-n*l,this._z=s*u+a*l+n*f-r*o,this._w=a*u-n*o-r*f-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let f=1-o*o;if(f<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(f),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,f=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+f*l+a*d-o*u,this.y=n+f*u+o*l-s*d,this.z=r+f*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-s*o,this.y=s*a-n*f,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Va.copy(this).projectOnVector(e),this.sub(Va)}reflect(e){return this.sub(Va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new U,wl=new Xt,Ue=class i{constructor(e,t,n,r,s,a,o,f,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l)}set(e,t,n,r,s,a,o,f,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=f,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],f=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],v=r[0],m=r[3],c=r[6],w=r[1],b=r[4],M=r[7],E=r[2],C=r[5],R=r[8];return s[0]=a*v+o*w+f*E,s[3]=a*m+o*b+f*C,s[6]=a*c+o*M+f*R,s[1]=l*v+u*w+d*E,s[4]=l*m+u*b+d*C,s[7]=l*c+u*M+d*R,s[2]=h*v+p*w+g*E,s[5]=h*m+p*b+g*C,s[8]=h*c+p*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*f+r*s*l-r*a*f}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*f-u*s,p=l*s-a*f,g=t*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*l-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=h*v,e[4]=(u*t-r*f)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(n*f-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let f=Math.cos(s),l=Math.sin(s);return this.set(n*f,n*l,-n*(f*a+l*o)+a+e,-r*l,r*f,-r*(-l*a+f*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new Ue;function Oo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=fr("canvas");return i.style.display="block",i}var Tl={};function Ii(i){i in Tl||(Tl[i]=!0,console.warn(i))}function Nf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var El=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iu(){let i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Je&&(r.r=vn(r.r),r.g=vn(r.g),r.b=vn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bn?or:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ii("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ii("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:e,whitePoint:n,transfer:or,toXYZ:El,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:El,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}var qe=iu();function vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gi,cs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gi===void 0&&(gi=fr("canvas")),gi.width=e.width,gi.height=e.height;let r=gi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=vn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vn(t[n]/255)*255):t[n]=vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ru=0,Ui=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ga(r[a].image)):s.push(Ga(r[a]))}else s=Ga(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var su=0,Wa=new U,Dt=class i extends rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,r=In,s=jt,a=kn,o=qt,f=en,l=i.DEFAULT_ANISOTROPY,u=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Wi(),this.name="",this.source=new Ui(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=wo;Dt.DEFAULT_ANISOTROPY=1;var at=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,f=e.elements,l=f[0],u=f[4],d=f[8],h=f[1],p=f[5],g=f[9],v=f[2],m=f[6],c=f[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(p+1)/2,E=(c+1)/2,C=(u+h)/4,R=(d+v)/4,B=(g+m)/4;return b>M&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=R/n):M>E?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=C/r,s=B/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=B/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-v)/w,this.z=(h-u)/w,this.w=Math.acos((l+p+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},us=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Dt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ui(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends us{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ds=class extends Dt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),kr.subVectors(this.max,$i),yi.subVectors(e.a,$i),vi.subVectors(e.b,$i),Si.subVectors(e.c,$i),Tn.subVectors(vi,yi),En.subVectors(Si,vi),Yn.subVectors(yi,Si);let t=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Yn.z,Yn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Yn.z,0,-Yn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Yn.y,Yn.x,0];return!Xa(t,yi,vi,Si,kr)||(t=[1,0,0,0,1,0,0,0,1],!Xa(t,yi,vi,Si,kr))?!1:(zr.crossVectors(Tn,En),t=[zr.x,zr.y,zr.z],Xa(t,yi,vi,Si,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pn=[new U,new U,new U,new U,new U,new U,new U,new U],Yt=new U,Or=new an,yi=new U,vi=new U,Si=new U,Tn=new U,En=new U,Yn=new U,$i=new U,kr=new U,zr=new U,Zn=new U;function Xa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Zn.fromArray(i,s);let o=r.x*Math.abs(Zn.x)+r.y*Math.abs(Zn.y)+r.z*Math.abs(Zn.z),f=e.dot(Zn),l=t.dot(Zn),u=n.dot(Zn);if(Math.max(-Math.max(f,l,u),Math.min(f,l,u))>o)return!1}return!0}var au=new an,er=new U,qa=new U,ni=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):au.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(er,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(qa)),this.expandByPoint(er.copy(e.center).sub(qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mn=new U,Ya=new U,Vr=new U,Cn=new U,Za=new U,Hr=new U,Ja=new U,ii=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ya.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Cn.copy(this.origin).sub(Ya);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Vr),o=Cn.dot(this.direction),f=-Cn.dot(Vr),l=Cn.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*f-o,h=a*o-f,g=s*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,p=d*(d+a*h+2*o)+h*(a*d+h+2*f)+l}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*f)+l;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*f)+l;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-f),s),p=-d*d+h*(h+2*f)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-f),s),p=h*(h+2*f)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-f),s),p=-d*d+h*(h+2*f)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ya).addScaledVector(Vr,h),p}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),r=mn.dot(mn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,f,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,f=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,f=(e.min.z-h.z)*d),n>f||o>r)||((o>n||n!==n)&&(n=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,r,s){Za.subVectors(t,e),Hr.subVectors(n,e),Ja.crossVectors(Za,Hr);let a=this.direction.dot(Ja),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cn.subVectors(this.origin,e);let f=o*this.direction.dot(Hr.crossVectors(Cn,Hr));if(f<0)return null;let l=o*this.direction.dot(Za.cross(Cn));if(l<0||f+l>a)return null;let u=-o*Cn.dot(Ja);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,a,o,f,l,u,d,h,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l,u,d,h,p,g,v,m)}set(e,t,n,r,s,a,o,f,l,u,d,h,p,g,v,m){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=r,c[1]=s,c[5]=a,c[9]=o,c[13]=f,c[2]=l,c[6]=u,c[10]=d,c[14]=h,c[3]=p,c[7]=g,c[11]=v,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/_i.setFromMatrixColumn(e,0).length(),s=1/_i.setFromMatrixColumn(e,1).length(),a=1/_i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,v=o*d;t[0]=f*u,t[4]=-f*d,t[8]=l,t[1]=p+g*l,t[5]=h-v*l,t[9]=-o*f,t[2]=v-h*l,t[6]=g+p*l,t[10]=a*f}else if(e.order==="YXZ"){let h=f*u,p=f*d,g=l*u,v=l*d;t[0]=h+v*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+h*o,t[10]=a*f}else if(e.order==="ZXY"){let h=f*u,p=f*d,g=l*u,v=l*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,v=o*d;t[0]=f*u,t[4]=g*l-p,t[8]=h*l+v,t[1]=f*d,t[5]=v*l+h,t[9]=p*l-g,t[2]=-l,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){let h=a*f,p=a*l,g=o*f,v=o*l;t[0]=f*u,t[4]=v-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*f,p=a*l,g=o*f,v=o*l;t[0]=f*u,t[4]=-d,t[8]=l*u,t[1]=h*d+v,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ou,e,lu)}lookAt(e,t,n){let r=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Rn.crossVectors(n,Ft),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Rn.crossVectors(n,Ft)),Rn.normalize(),Gr.crossVectors(Ft,Rn),r[0]=Rn.x,r[4]=Gr.x,r[8]=Ft.x,r[1]=Rn.y,r[5]=Gr.y,r[9]=Ft.y,r[2]=Rn.z,r[6]=Gr.z,r[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],f=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],c=n[14],w=n[3],b=n[7],M=n[11],E=n[15],C=r[0],R=r[4],B=r[8],S=r[12],_=r[1],P=r[5],F=r[9],O=r[13],H=r[2],W=r[6],q=r[10],ne=r[14],V=r[3],se=r[7],ce=r[11],$=r[15];return s[0]=a*C+o*_+f*H+l*V,s[4]=a*R+o*P+f*W+l*se,s[8]=a*B+o*F+f*q+l*ce,s[12]=a*S+o*O+f*ne+l*$,s[1]=u*C+d*_+h*H+p*V,s[5]=u*R+d*P+h*W+p*se,s[9]=u*B+d*F+h*q+p*ce,s[13]=u*S+d*O+h*ne+p*$,s[2]=g*C+v*_+m*H+c*V,s[6]=g*R+v*P+m*W+c*se,s[10]=g*B+v*F+m*q+c*ce,s[14]=g*S+v*O+m*ne+c*$,s[3]=w*C+b*_+M*H+E*V,s[7]=w*R+b*P+M*W+E*se,s[11]=w*B+b*F+M*q+E*ce,s[15]=w*S+b*O+M*ne+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],f=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],c=e[15];return g*(+s*f*d-r*l*d-s*o*h+n*l*h+r*o*p-n*f*p)+v*(+t*f*p-t*l*h+s*a*h-r*a*p+r*l*u-s*f*u)+m*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*u-n*l*u)+c*(-r*o*u-t*f*d+t*o*h+r*a*d-n*a*h+n*f*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],c=e[15],w=d*m*l-v*h*l+v*f*p-o*m*p-d*f*c+o*h*c,b=g*h*l-u*m*l-g*f*p+a*m*p+u*f*c-a*h*c,M=u*v*l-g*d*l+g*o*p-a*v*p-u*o*c+a*d*c,E=g*d*f-u*v*f-g*o*h+a*v*h+u*o*m-a*d*m,C=t*w+n*b+r*M+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=w*R,e[1]=(v*h*s-d*m*s-v*r*p+n*m*p+d*r*c-n*h*c)*R,e[2]=(o*m*s-v*f*s+v*r*l-n*m*l-o*r*c+n*f*c)*R,e[3]=(d*f*s-o*h*s-d*r*l+n*h*l+o*r*p-n*f*p)*R,e[4]=b*R,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*c+t*h*c)*R,e[6]=(g*f*s-a*m*s-g*r*l+t*m*l+a*r*c-t*f*c)*R,e[7]=(a*h*s-u*f*s+u*r*l-t*h*l-a*r*p+t*f*p)*R,e[8]=M*R,e[9]=(g*d*s-u*v*s-g*n*p+t*v*p+u*n*c-t*d*c)*R,e[10]=(a*v*s-g*o*s+g*n*l-t*v*l-a*n*c+t*o*c)*R,e[11]=(u*o*s-a*d*s-u*n*l+t*d*l+a*n*p-t*o*p)*R,e[12]=E*R,e[13]=(u*v*r-g*d*r+g*n*h-t*v*h-u*n*m+t*d*m)*R,e[14]=(g*o*r-a*v*r-g*n*f+t*v*f+a*n*m-t*o*m)*R,e[15]=(a*d*r-u*o*r+u*n*f-t*d*f-a*n*h+t*o*h)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,f=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*f,l*f+r*o,0,l*o+r*f,u*o+n,u*f-r*a,0,l*f-r*o,u*f+r*a,s*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,f=t._w,l=s+s,u=a+a,d=o+o,h=s*l,p=s*u,g=s*d,v=a*u,m=a*d,c=o*d,w=f*l,b=f*u,M=f*d,E=n.x,C=n.y,R=n.z;return r[0]=(1-(v+c))*E,r[1]=(p+M)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(p-M)*C,r[5]=(1-(h+c))*C,r[6]=(m+w)*C,r[7]=0,r[8]=(g+b)*R,r[9]=(m-w)*R,r[10]=(1-(h+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=_i.set(r[0],r[1],r[2]).length(),a=_i.set(r[4],r[5],r[6]).length(),o=_i.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zt.copy(this);let l=1/s,u=1/a,d=1/o;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=d,Zt.elements[9]*=d,Zt.elements[10]*=d,t.setFromRotationMatrix(Zt),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Kt,f=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),g,v;if(f)g=s/(a-s),v=a*s/(a-s);else if(o===Kt)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===lr)g=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Kt,f=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),g,v;if(f)g=1/(a-s),v=a/(a-s);else if(o===Kt)g=-2/(a-s),v=-(a+s)/(a-s);else if(o===lr)g=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_i=new U,Zt=new ft,ou=new U(0,0,0),lu=new U(1,1,1),Rn=new U,Gr=new U,Ft=new U,Rl=new ft,Pl=new Xt,Qt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],f=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fu=0,Dl=new U,Mi=new Xt,xn=new ft,Wr=new U,tr=new U,cu=new U,uu=new Xt,Ll=new U(1,0,0),Il=new U(0,1,0),Ul=new U(0,0,1),Fl={type:"added"},du={type:"removed"},Ai={type:"childadded",child:null},Ka={type:"childremoved",child:null},yt=class i extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Qt,n=new Xt,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ue}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.multiply(Mi),this}rotateOnWorldAxis(e,t){return Mi.setFromAxisAngle(e,t),this.quaternion.premultiply(Mi),this}rotateX(e){return this.rotateOnAxis(Ll,e)}rotateY(e){return this.rotateOnAxis(Il,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ll,e)}translateY(e){return this.translateOnAxis(Il,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(tr,Wr,this.up):xn.lookAt(Wr,tr,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),Mi.setFromRotationMatrix(xn),this.quaternion.premultiply(Mi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(du),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,cu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,uu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let l=0,u=f.length;l<u;l++){let d=f[l];s(e.shapes,d)}else s(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(s(e.materials,this.material[f]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];r.animations.push(s(e.animations,f))}}if(t){let o=a(e.geometries),f=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let f=[];for(let l in o){let u=o[l];delete u.metadata,f.push(u)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=new U,gn=new U,ja=new U,yn=new U,bi=new U,wi=new U,Bl=new U,Qa=new U,$a=new U,eo=new U,to=new at,no=new at,io=new at,Ln=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jt.subVectors(e,t),r.cross(Jt);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Jt.subVectors(r,t),gn.subVectors(n,t),ja.subVectors(e,t);let a=Jt.dot(Jt),o=Jt.dot(gn),f=Jt.dot(ja),l=gn.dot(gn),u=gn.dot(ja),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(l*f-o*u)*h,g=(a*u-o*f)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,r,s,a,o,f){return this.getBarycoord(e,t,n,r,yn)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,yn.x),f.addScaledVector(a,yn.y),f.addScaledVector(o,yn.z),f)}static getInterpolatedAttribute(e,t,n,r,s,a){return to.setScalar(0),no.setScalar(0),io.setScalar(0),to.fromBufferAttribute(e,t),no.fromBufferAttribute(e,n),io.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(to,s.x),a.addScaledVector(no,s.y),a.addScaledVector(io,s.z),a}static isFrontFacing(e,t,n,r){return Jt.subVectors(n,t),gn.subVectors(e,t),Jt.cross(gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Jt.cross(gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;bi.subVectors(r,n),wi.subVectors(s,n),Qa.subVectors(e,n);let f=bi.dot(Qa),l=wi.dot(Qa);if(f<=0&&l<=0)return t.copy(n);$a.subVectors(e,r);let u=bi.dot($a),d=wi.dot($a);if(u>=0&&d<=u)return t.copy(r);let h=f*d-u*l;if(h<=0&&f>=0&&u<=0)return a=f/(f-u),t.copy(n).addScaledVector(bi,a);eo.subVectors(e,s);let p=bi.dot(eo),g=wi.dot(eo);if(g>=0&&p<=g)return t.copy(s);let v=p*l-f*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(wi,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Bl.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Bl,o);let c=1/(m+v+h);return a=v*c,o=h*c,t.copy(n).addScaledVector(bi,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qe.workingColorSpace){if(e=No(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ro(a,s,e+1/3),this.g=ro(a,s,e),this.b=ro(a,s,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return qe.workingToColorSpace(Mt.copy(this),e),Math.round(Ve(Mt.r*255,0,255))*65536+Math.round(Ve(Mt.g*255,0,255))*256+Math.round(Ve(Mt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Mt.copy(this),t);let n=Mt.r,r=Mt.g,s=Mt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),f,l,u=(o+a)/2;if(o===a)f=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:f=(r-s)/d+(r<s?6:0);break;case r:f=(s-n)/d+2;break;case s:f=(n-r)/d+4;break}f/=6}return e.h=f,e.s=l,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=Nt){qe.workingToColorSpace(Mt.copy(this),e);let t=Mt.r,n=Mt.g,r=Mt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(Xr);let n=sr(Pn.h,Xr.h,t),r=sr(Pn.s,Xr.s,t),s=sr(Pn.l,Xr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new He;He.NAMES=Of;var hu=0,_n=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=$n,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ss,this.blendDst=as,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ss&&(n.blendSrc=this.blendSrc),this.blendDst!==as&&(n.blendDst=this.blendDst),this.blendEquation!==Un&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let f=s[o];delete f.metadata,a.push(f)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ut=new U,qr=new De,pu=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mo&&(e.usage=this.usage),e}};var dr=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var hr=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},mu=0,Ht=new ft,so=new yt,Ti=new U,Bt=new an,nr=new an,xt=new U,Ot=class i extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oo(e)?hr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bt.setFromBufferAttribute(s),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Bt.min,nr.min),Bt.expandByPoint(xt),xt.addVectors(Bt.max,nr.max),Bt.expandByPoint(xt)):(Bt.expandByPoint(nr.min),Bt.expandByPoint(nr.max))}Bt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)xt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],f=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)xt.fromBufferAttribute(o,l),f&&(Ti.fromBufferAttribute(e,l),xt.add(Ti)),r=Math.max(r,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let B=0;B<n.count;B++)o[B]=new U,f[B]=new U;let l=new U,u=new U,d=new U,h=new De,p=new De,g=new De,v=new U,m=new U;function c(B,S,_){l.fromBufferAttribute(n,B),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),h.fromBufferAttribute(s,B),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,_),u.sub(l),d.sub(l),p.sub(h),g.sub(h);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),o[B].add(v),o[S].add(v),o[_].add(v),f[B].add(m),f[S].add(m),f[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,S=w.length;B<S;++B){let _=w[B],P=_.start,F=_.count;for(let O=P,H=P+F;O<H;O+=3)c(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new U,M=new U,E=new U,C=new U;function R(B){E.fromBufferAttribute(r,B),C.copy(E);let S=o[B];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),M.crossVectors(C,S);let P=M.dot(f[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,P)}for(let B=0,S=w.length;B<S;++B){let _=w[B],P=_.start,F=_.count;for(let O=P,H=P+F;O<H;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new U,s=new U,a=new U,o=new U,f=new U,l=new U,u=new U,d=new U;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),f.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),f.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,f.x,f.y,f.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,f){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(f.length*u),p=0,g=0;for(let v=0,m=f.length;v<m;v++){o.isInterleavedBufferAttribute?p=f[v]*o.data.stride+o.offset:p=f[v]*u;for(let c=0;c<u;c++)h[g++]=l[p++]}return new At(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let f=r[o],l=e(f,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let f=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,n);f.push(p)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let l=n[f];e.data.attributes[f]=l.toJSON(e.data)}let r={},s=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[f]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nl=new ft,Jn=new ii,Yr=new ni,Ol=new U,Zr=new U,Jr=new U,Kr=new U,ao=new U,jr=new U,kl=new U,Qr=new U,bt=class extends yt{constructor(e=new Ot,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){jr.set(0,0,0);for(let f=0,l=s.length;f<l;f++){let u=o[f],d=s[f];u!==0&&(ao.fromBufferAttribute(d,e),a?jr.addScaledVector(ao,u):jr.addScaledVector(ao.sub(t),u))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Jn.copy(e.ray).recast(e.near),!(Yr.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Yr,Ol)===null||Jn.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(Nl.copy(s).invert(),Jn.copy(e.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,f=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],c=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,E=b;M<E;M+=3){let C=o.getX(M),R=o.getX(M+1),B=o.getX(M+2);r=$r(this,c,e,n,l,u,d,C,R,B),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,c=v;m<c;m+=3){let w=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);r=$r(this,a,e,n,l,u,d,w,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let m=h[g],c=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(f.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,E=b;M<E;M+=3){let C=M,R=M+1,B=M+2;r=$r(this,c,e,n,l,u,d,C,R,B),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(f.count,p.start+p.count);for(let m=g,c=v;m<c;m+=3){let w=m,b=m+1,M=m+2;r=$r(this,a,e,n,l,u,d,w,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function xu(i,e,t,n,r,s,a,o){let f;if(e.side===Ct?f=n.intersectTriangle(a,s,r,!0,o):f=n.intersectTriangle(r,s,a,e.side===Sn,o),f===null)return null;Qr.copy(o),Qr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qr);return l<t.near||l>t.far?null:{distance:l,point:Qr.clone(),object:i}}function $r(i,e,t,n,r,s,a,o,f,l){i.getVertexPosition(o,Zr),i.getVertexPosition(f,Jr),i.getVertexPosition(l,Kr);let u=xu(i,e,t,n,Zr,Jr,Kr,kl);if(u){let d=new U;Ln.getBarycoord(kl,Zr,Jr,Kr,d),r&&(u.uv=Ln.getInterpolatedAttribute(r,o,f,l,d,new De)),s&&(u.uv1=Ln.getInterpolatedAttribute(s,o,f,l,d,new De)),a&&(u.normal=Ln.getInterpolatedAttribute(a,o,f,l,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:f,c:l,normal:new U,materialIndex:0};Ln.getNormal(Zr,Jr,Kr,h.normal),u.face=h,u.barycoord=d}return u}var Fi=class i extends Ot{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let f=[],l=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(f),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(v,m,c,w,b,M,E,C,R,B,S){let _=M/R,P=E/B,F=M/2,O=E/2,H=C/2,W=R+1,q=B+1,ne=0,V=0,se=new U;for(let ce=0;ce<q;ce++){let $=ce*P-O;for(let ve=0;ve<W;ve++){let ke=ve*_-F;se[v]=ke*w,se[m]=$*b,se[c]=H,l.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[c]=C>0?1:-1,u.push(se.x,se.y,se.z),d.push(ve/R),d.push(1-ce/B),ne+=1}}for(let ce=0;ce<B;ce++)for(let $=0;$<R;$++){let ve=h+$+W*ce,ke=h+$+W*(ce+1),ze=h+($+1)+W*(ce+1),We=h+($+1)+W*ce;f.push(ve,ke,We),f.push(ke,ze,We),V+=6}o.addGroup(p,V,S),p+=V,h+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function wt(i){let e={};for(let t=0;t<i.length;t++){let n=ci(i[t]);for(let r in n)e[r]=n[r]}return e}function gu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ko(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var kf={clone:ci,merge:wt},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ci(e.uniforms),this.uniformsGroups=gu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new U,zl=new De,Vl=new De,Pt=class extends pr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Li*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Li*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,zl,Vl),t.subVectors(Vl,zl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/f,t-=a.offsetY*n/l,r*=a.width/f,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ei=-90,Ci=1,hs=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(Ei,Ci,e,t);r.layers=this.layers,this.add(r);let s=new Pt(Ei,Ci,e,t);s.layers=this.layers,this.add(s);let a=new Pt(Ei,Ci,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ei,Ci,e,t);o.layers=this.layers,this.add(o);let f=new Pt(Ei,Ci,e,t);f.layers=this.layers,this.add(f);let l=new Pt(Ei,Ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,f]=t;for(let l of t)this.remove(l);if(e===Kt)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,f,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,f),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},mr=class extends Dt{constructor(e=[],t=li,n,r,s,a,o,f,l,u){super(e,t,n,r,s,a,o,f,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ps=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fi(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ct,blending:Mn});s.uniforms.tEquirect.value=t;let a=new bt(r,s),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=jt),new hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Qn=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Su={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),c=this._getHandJoint(l,v);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xr=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var oo=new U,_u=new U,Mu=new Ue,Gt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oo.subVectors(n,t).cross(_u.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(oo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mu.getNormalMatrix(e),r=this.coplanarPoint(oo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new ni,Au=new De(.5,.5),es=new U,Ni=class{constructor(e=new Gt,t=new Gt,n=new Gt,r=new Gt,s=new Gt,a=new Gt){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kt,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],f=s[2],l=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],v=s[9],m=s[10],c=s[11],w=s[12],b=s[13],M=s[14],E=s[15];if(r[0].setComponents(l-a,p-u,c-g,E-w).normalize(),r[1].setComponents(l+a,p+u,c+g,E+w).normalize(),r[2].setComponents(l+o,p+d,c+v,E+b).normalize(),r[3].setComponents(l-o,p-d,c-v,E-b).normalize(),n)r[4].setComponents(f,h,m,M).normalize(),r[5].setComponents(l-f,p-h,c-m,E-M).normalize();else if(r[4].setComponents(l-f,p-h,c-m,E-M).normalize(),t===Kt)r[5].setComponents(l+f,p+h,c+m,E+M).normalize();else if(t===lr)r[5].setComponents(f,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);let t=Au.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(es.x=r.normal.x>0?e.max.x:e.min.x,es.y=r.normal.y>0?e.max.y:e.min.y,es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gr=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ms=new U,xs=new U,Hl=new ft,ir=new ii,ts=new ni,lo=new U,Gl=new U,gs=class extends yt{constructor(e=new Ot,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ms.fromBufferAttribute(t,r-1),xs.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ms.distanceTo(xs);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(r),ts.radius+=s,e.ray.intersectsSphere(ts)===!1)return;Hl.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Hl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=l){let c=u.getX(v),w=u.getX(v+1),b=ns(this,e,ir,f,c,w,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),c=ns(this,e,ir,f,v,m,g-1);c&&t.push(c)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=l){let c=ns(this,e,ir,f,v,v+1,v);c&&t.push(c)}if(this.isLineLoop){let v=ns(this,e,ir,f,g-1,p,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ns(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(ms.fromBufferAttribute(o,r),xs.fromBufferAttribute(o,s),t.distanceSqToSegment(ms,xs,lo,Gl)>n)return;lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lo);if(!(l<e.near||l>e.far))return{distance:l,point:Gl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Wl=new U,Xl=new U,ys=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Wl.fromBufferAttribute(t,r),Xl.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Wl.distanceTo(Xl);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends Dt{constructor(e,t,n,r,s,a,o,f,l){super(e,t,n,r,s,a,o,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vr=class extends Dt{constructor(e,t,n=zn,r,s,a,o=Wt,f=Wt,l,u=Di,d=1){if(u!==Di&&u!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,f,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ui(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sr=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var si=class i extends Ot{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),f=Math.floor(r),l=o+1,u=f+1,d=e/o,h=t/f,p=[],g=[],v=[],m=[];for(let c=0;c<u;c++){let w=c*h-a;for(let b=0;b<l;b++){let M=b*d-s;g.push(M,-w,0),v.push(0,0,1),m.push(b/o),m.push(1-c/f)}}for(let c=0;c<f;c++)for(let w=0;w<o;w++){let b=w+l*c,M=w+l*(c+1),E=w+1+l*(c+1),C=w+1+l*c;p.push(b,M,C),p.push(M,E,C)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vs=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ss=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ai=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let f=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_s=class extends ai{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:co,endingEnd:co}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],f=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case uo:s=e,o=2*t-n;break;case ho:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case uo:a=e,f=2*n-t;break;case ho:a=1,f=n+r[1]-r[0];break;default:a=e-1,f=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(f-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,c=-h*m+2*h*v-h*g,w=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let E=0;E!==o;++E)s[E]=c*a[u+E]+w*a[l+E]+b*a[f+E]+M*a[d+E];return s}},Ms=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[f+h]*u;return s}},As=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=is(t,this.TimeBufferType),this.values=is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:is(e.times,Array),values:is(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new As(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _s(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case rs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return rs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),e=!1;break}a=f}if(r!==void 0&&bu(r))for(let o=0,f=r.length;o!==f;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rs,s=e.length-1,a=1;for(let o=1;o<s;++o){let f=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)f=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[p+g]){f=!0;break}}}if(f){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,f=a*n,l=0;l!==n;++l)t[f+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kt.prototype.ValueTypeName="";kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=fs;var Fn=class extends kt{constructor(e,t,n){super(e,t,n)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=ar;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends kt{constructor(e,t,n,r){super(e,t,n,r)}};bs.prototype.ValueTypeName="color";var ws=class extends kt{constructor(e,t,n,r){super(e,t,n,r)}};ws.prototype.ValueTypeName="number";var Ts=class extends ai{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Xt.slerpFlat(s,0,a,l-o,a,l,f);return s}},Mr=class extends kt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends kt{constructor(e,t,n){super(e,t,n)}};Bn.prototype.ValueTypeName="string";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=ar;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends kt{constructor(e,t,n,r){super(e,t,n,r)}};Es.prototype.ValueTypeName="vector";var Cs=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,f,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return f?f(u):u},this.setURLModifier=function(u){return f=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zf=new Cs,Rs=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},br=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fo=new ft,ql=new U,Yl=new U,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(ql),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var oi=class extends pr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,f=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},go=class extends xo{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new go}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ps=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zo="\\[\\]\\.:\\/",wu=new RegExp("["+zo+"]","g"),Vo="[^"+zo+"]",Tu="[^"+zo.replace("\\.","")+"]",Eu=/((?:WC+[\/:])*)/.source.replace("WC",Vo),Cu=/(WCOD+)?/.source.replace("WCOD",Tu),Ru=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vo),Pu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vo),Du=new RegExp("^"+Eu+Cu+Ru+Pu+"$"),Lu=["material","materials","bones","map"],yo=class{constructor(e,t,n){let r=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wu,"")}static parseTrackName(e){let t=Du.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lu.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let f=n(o.children);if(f)return f}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=yo;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var ki=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ve(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wr=class extends ys{constructor(e=10,t=10,n=4473924,r=8947848){n=new He(n),r=new He(r);let s=t/2,a=e/t,o=e/2,f=[],l=[];for(let h=0,p=0,g=-o;h<=t;h++,g+=a){f.push(-o,0,g,o,0,g),f.push(g,0,-o,g,0,o);let v=h===s?n:r;v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3}let u=new Ot;u.setAttribute("position",new gt(f,3)),u.setAttribute("color",new gt(l,3));let d=new gr({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Tr=class extends rn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ho(i,e,t,n){let r=Iu(n);switch(t){case Po:return i*e;case Lo:return i*e/r.components*r.byteLength;case Ws:return i*e/r.components*r.byteLength;case Io:return i*e*2/r.components*r.byteLength;case Xs:return i*e*2/r.components*r.byteLength;case Do:return i*e*3/r.components*r.byteLength;case qt:return i*e*4/r.components*r.byteLength;case qs:return i*e*4/r.components*r.byteLength;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zs:case Ks:return Math.max(i,16)*Math.max(e,8)/4;case Ys:case Js:return Math.max(i,8)*Math.max(e,8)/2;case js:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pa:case ma:case xa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ga:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case Sa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Iu(i){switch(i){case en:case To:return{byteLength:1,components:1};case zi:case Eo:case Vi:return{byteLength:2,components:1};case Hs:case Gs:return{byteLength:2,components:4};case zn:case Vs:case fn:return{byteLength:4,components:1};case Co:case Ro:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cc(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Fu(i){let e=new WeakMap;function t(o,f){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(f,h),i.bufferData(f,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,f,l){let u=f.array,d=f.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,f),l.version=o.version}}return{get:r,remove:s,update:a}}var Bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nu=`#ifdef USE_ALPHAHASH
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
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ju=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,od=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ad=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Cd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xd=`#if defined( USE_POINTS_UV )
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
#endif`,qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ih=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rh=`#ifdef USE_NORMALMAP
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
#endif`,sh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ah=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ch=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,uh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ph=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,vh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Sh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,_h=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mh=`#ifdef USE_SKINNING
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
#endif`,Ah=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bh=`#ifdef USE_SKINNING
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
#endif`,wh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Th=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ch=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rh=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ph=`#ifdef USE_TRANSMISSION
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
#endif`,Dh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bh=`uniform sampler2D t2D;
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
}`,Nh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vh=`#include <common>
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
}`,Hh=`#if DEPTH_PACKING == 3200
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
}`,Gh=`#define DISTANCE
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
}`,Wh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yh=`uniform float scale;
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
}`,Zh=`uniform vec3 diffuse;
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
}`,Jh=`#include <common>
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
}`,Kh=`uniform vec3 diffuse;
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
}`,jh=`#define LAMBERT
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
}`,Qh=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$h=`#define MATCAP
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
}`,ep=`#define MATCAP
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
}`,tp=`#define NORMAL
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
}`,np=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ip=`#define PHONG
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
}`,rp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sp=`#define STANDARD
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
}`,ap=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,op=`#define TOON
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
}`,lp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fp=`uniform float size;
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
}`,cp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,dp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hp=`uniform float rotation;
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
}`,pp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Bu,alphahash_pars_fragment:Nu,alphamap_fragment:Ou,alphamap_pars_fragment:ku,alphatest_fragment:zu,alphatest_pars_fragment:Vu,aomap_fragment:Hu,aomap_pars_fragment:Gu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:Yu,bsdfs:Zu,iridescence_fragment:Ju,bumpmap_pars_fragment:Ku,clipping_planes_fragment:ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:ed,color_fragment:td,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:rd,common:sd,cube_uv_reflection_fragment:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:ld,displacementmap_vertex:fd,emissivemap_fragment:cd,emissivemap_pars_fragment:ud,colorspace_fragment:dd,colorspace_pars_fragment:hd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:xd,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Cd,envmap_vertex:yd,fog_vertex:vd,fog_pars_vertex:Sd,fog_fragment:_d,fog_pars_fragment:Md,gradientmap_pars_fragment:Ad,lightmap_pars_fragment:bd,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Td,lights_pars_begin:Ed,lights_toon_fragment:Rd,lights_toon_pars_fragment:Pd,lights_phong_fragment:Dd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Id,lights_physical_pars_fragment:Ud,lights_fragment_begin:Fd,lights_fragment_maps:Bd,lights_fragment_end:Nd,logdepthbuf_fragment:Od,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:zd,logdepthbuf_vertex:Vd,map_fragment:Hd,map_pars_fragment:Gd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:qd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Zd,morphcolor_vertex:Jd,morphnormal_vertex:Kd,morphtarget_pars_vertex:jd,morphtarget_vertex:Qd,normal_fragment_begin:$d,normal_fragment_maps:eh,normal_pars_fragment:th,normal_pars_vertex:nh,normal_vertex:ih,normalmap_pars_fragment:rh,clearcoat_normal_fragment_begin:sh,clearcoat_normal_fragment_maps:ah,clearcoat_pars_fragment:oh,iridescence_pars_fragment:lh,opaque_fragment:fh,packing:ch,premultiplied_alpha_fragment:uh,project_vertex:dh,dithering_fragment:hh,dithering_pars_fragment:ph,roughnessmap_fragment:mh,roughnessmap_pars_fragment:xh,shadowmap_pars_fragment:gh,shadowmap_pars_vertex:yh,shadowmap_vertex:vh,shadowmask_pars_fragment:Sh,skinbase_vertex:_h,skinning_pars_vertex:Mh,skinning_vertex:Ah,skinnormal_vertex:bh,specularmap_fragment:wh,specularmap_pars_fragment:Th,tonemapping_fragment:Eh,tonemapping_pars_fragment:Ch,transmission_fragment:Rh,transmission_pars_fragment:Ph,uv_pars_fragment:Dh,uv_pars_vertex:Lh,uv_vertex:Ih,worldpos_vertex:Uh,background_vert:Fh,background_frag:Bh,backgroundCube_vert:Nh,backgroundCube_frag:Oh,cube_vert:kh,cube_frag:zh,depth_vert:Vh,depth_frag:Hh,distanceRGBA_vert:Gh,distanceRGBA_frag:Wh,equirect_vert:Xh,equirect_frag:qh,linedashed_vert:Yh,linedashed_frag:Zh,meshbasic_vert:Jh,meshbasic_frag:Kh,meshlambert_vert:jh,meshlambert_frag:Qh,meshmatcap_vert:$h,meshmatcap_frag:ep,meshnormal_vert:tp,meshnormal_frag:np,meshphong_vert:ip,meshphong_frag:rp,meshphysical_vert:sp,meshphysical_frag:ap,meshtoon_vert:op,meshtoon_frag:lp,points_vert:fp,points_frag:cp,shadow_vert:up,shadow_frag:dp,sprite_vert:hp,sprite_frag:pp},ae={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},cn={basic:{uniforms:wt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:wt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new He(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:wt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:wt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:wt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new He(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:wt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:wt([ae.points,ae.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:wt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:wt([ae.common,ae.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:wt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:wt([ae.sprite,ae.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:wt([ae.common,ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:wt([ae.lights,ae.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};cn.physical={uniforms:wt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var _a={r:0,b:0,g:0},ui=new Qt,mp=new ft;function xp(i,e,t,n,r,s,a){let o=new He(0),f=s===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function v(b){let M=!1,E=g(b);E===null?c(o,f):E&&E.isColor&&(c(E,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===Er)?(u===void 0&&(u=new bt(new Fi(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ci(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Ct,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,R,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ui.copy(M.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mp.makeRotationFromEuler(ui)),u.material.toneMapped=qe.getTransfer(E.colorSpace)!==Je,(d!==E||h!==E.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=E,h=E.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new bt(new si(2,2),new $t({name:"BackgroundMaterial",uniforms:ci(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qe.getTransfer(E.colorSpace)!==Je,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function c(b,M){b.getRGB(_a,ko(i)),n.buffers.color.setClear(_a.r,_a.g,_a.b,M,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),f=M,c(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(b){f=b,c(o,f)},render:v,addToRenderList:m,dispose:w}}function gp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(_,P,F,O,H){let W=!1,q=d(O,F,P);s!==q&&(s=q,l(s.object)),W=p(_,O,F,H),W&&g(_,O,F,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(_,P,F,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function f(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,P,F){let O=F.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let q=W[O];return q===void 0&&(q=h(f()),W[O]=q),q}function h(_){let P=[],F=[],O=[];for(let H=0;H<t;H++)P[H]=0,F[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:O,object:_,attributes:{},index:null}}function p(_,P,F,O){let H=s.attributes,W=P.attributes,q=0,ne=F.getAttributes();for(let V in ne)if(ne[V].location>=0){let ce=H[V],$=W[V];if($===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),ce===void 0||ce.attribute!==$||$&&ce.data!==$.data)return!0;q++}return s.attributesNum!==q||s.index!==O}function g(_,P,F,O){let H={},W=P.attributes,q=0,ne=F.getAttributes();for(let V in ne)if(ne[V].location>=0){let ce=W[V];ce===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor));let $={};$.attribute=ce,ce&&ce.data&&($.data=ce.data),H[V]=$,q++}s.attributes=H,s.attributesNum=q,s.index=O}function v(){let _=s.newAttributes;for(let P=0,F=_.length;P<F;P++)_[P]=0}function m(_){c(_,0)}function c(_,P){let F=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;F[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),H[_]!==P&&(i.vertexAttribDivisor(_,P),H[_]=P)}function w(){let _=s.newAttributes,P=s.enabledAttributes;for(let F=0,O=P.length;F<O;F++)P[F]!==_[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function b(_,P,F,O,H,W,q){q===!0?i.vertexAttribIPointer(_,P,F,H,W):i.vertexAttribPointer(_,P,F,O,H,W)}function M(_,P,F,O){v();let H=O.attributes,W=F.getAttributes(),q=P.defaultAttributeValues;for(let ne in W){let V=W[ne];if(V.location>=0){let se=H[ne];if(se===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),se!==void 0){let ce=se.normalized,$=se.itemSize,ve=e.get(se);if(ve===void 0)continue;let ke=ve.buffer,ze=ve.type,We=ve.bytesPerElement,Y=ze===i.INT||ze===i.UNSIGNED_INT||se.gpuType===Vs;if(se.isInterleavedBufferAttribute){let J=se.data,de=J.stride,Pe=se.offset;if(J.isInstancedInterleavedBuffer){for(let Ae=0;Ae<V.locationSize;Ae++)c(V.location+Ae,J.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)m(V.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let Ae=0;Ae<V.locationSize;Ae++)b(V.location+Ae,$/V.locationSize,ze,ce,de*We,(Pe+$/V.locationSize*Ae)*We,Y)}else{if(se.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)c(V.location+J,se.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let J=0;J<V.locationSize;J++)m(V.location+J);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let J=0;J<V.locationSize;J++)b(V.location+J,$/V.locationSize,ze,ce,$*We,$/V.locationSize*J*We,Y)}}else if(q!==void 0){let ce=q[ne];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(V.location,ce);break;case 3:i.vertexAttrib3fv(V.location,ce);break;case 4:i.vertexAttrib4fv(V.location,ce);break;default:i.vertexAttrib1fv(V.location,ce)}}}}w()}function E(){B();for(let _ in n){let P=n[_];for(let F in P){let O=P[F];for(let H in O)u(O[H].object),delete O[H];delete P[F]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let F in P){let O=P[F];for(let H in O)u(O[H].object),delete O[H];delete P[F]}delete n[_.id]}function R(_){for(let P in n){let F=n[P];if(F[_.id]===void 0)continue;let O=F[_.id];for(let H in O)u(O[H].object),delete O[H];delete F[_.id]}}function B(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function yp(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function f(l,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function vp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==qt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let B=R===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==en&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fn&&!B)}function f(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=f(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:E,maxSamples:C}}function Sp(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Gt,o=new Ue,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,c=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let w=s?0:n,b=w*4,M=c.clippingState||null;f.value=M,M=u(g,h,b,p);for(let E=0;E!==b;++E)M[E]=t[E];c.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=f.value,g!==!0||m===null){let c=p+v*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<c)&&(m=new Float32Array(c));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(d[b]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function _p(i){let e=new WeakMap;function t(a,o){return o===Os?a.mapping=li:o===ks&&(a.mapping=fi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Os||o===ks)if(e.has(a)){let f=e.get(a).texture;return t(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let l=new ps(f.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let f=e.get(o);f!==void 0&&(e.delete(o),f.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var qi=4,Vf=[.125,.215,.35,.446,.526,.582],pi=20,Go=new oi,Hf=new He,Wo=null,Xo=0,qo=0,Yo=!1,hi=(1+Math.sqrt(5))/2,Xi=1/hi,Gf=[new U(-hi,Xi,0),new U(hi,Xi,0),new U(-Xi,0,hi),new U(Xi,0,hi),new U(0,hi,-Xi),new U(0,hi,Xi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Mp=new U,ba=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Mp}=s;Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===li||e.mapping===fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Vi,format:qt,colorSpace:ti,depthBuffer:!1},r=Wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ap(s)),this._blurMaterial=bp(s,e,t)}return r}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,r,s){let f=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Hf),d.toneMapping=An,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let v=new ri({name:"PMREM.Background",side:Ct,depthWrite:!1,depthTest:!1}),m=new bt(new Fi,v),c=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,c=!0):(v.color.copy(Hf),c=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(f.up.set(0,l[b],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x+u[b],s.y,s.z)):M===1?(f.up.set(0,0,l[b]),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y+u[b],s.z)):(f.up.set(0,l[b],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y,s.z+u[b]));let E=this._cubeSize;Ma(r,M*E,b>2?E:0,E,E),d.setRenderTarget(r),c&&d.render(m,f),d.render(e,f)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===li||e.mapping===fi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new bt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let f=this._cubeSize;Ma(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(a,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Gf[(r-s-1)%Gf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let f=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new bt(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*pi-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):pi;m>pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);let c=[],w=0;for(let R=0;R<pi;++R){let B=R/v,S=Math.exp(-B*B/2);c.push(S),R===0?w+=S:R<m&&(w+=2*S)}for(let R=0;R<c.length;R++)c[R]=c[R]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=c,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let M=this._sizeLods[r],E=3*M*(r>b-qi?r-b+qi:0),C=4*(this._cubeSize-M);Ma(t,E,C,3*M,2*M),f.setRenderTarget(t),f.render(d,Go)}};function Ap(i){let e=[],t=[],n=[],r=i,s=i-qi+1+Vf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let f=1/o;a>i-qi?f=Vf[a-i+qi-1]:a===0&&(f=0),n.push(f);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,c=1,w=new Float32Array(v*g*p),b=new Float32Array(m*g*p),M=new Float32Array(c*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,B=C>2?0:-1,S=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];w.set(S,v*g*C),b.set(h,m*g*C);let _=[C,C,C,C,C,C];M.set(_,c*g*C)}let E=new Ot;E.setAttribute("position",new At(w,v)),E.setAttribute("uv",new At(b,m)),E.setAttribute("faceIndex",new At(M,c)),e.push(E),r>qi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wf(i,e,t){let n=new sn(i,e,t);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function bp(i,e,t){let n=new Float32Array(pi),r=new U(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Xf(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function qf(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function wp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let f=o.mapping,l=f===Os||f===ks,u=f===li||f===fi;if(l||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ba(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new ba(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let f=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&f++;return f===l}function s(o){let f=o.target;f.removeEventListener("dispose",s);let l=e.get(f);l!==void 0&&(e.delete(f),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ii("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ep(i,e,t,n){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function f(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function l(d){let h=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let b=0,M=w.length;b<M;b+=3){let E=w[b+0],C=w[b+1],R=w[b+2];h.push(E,C,C,R,R,E)}}else if(g!==void 0){let w=g.array;v=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){let E=b+0,C=b+1,R=b+2;h.push(E,C,C,R,R,E)}}else return;let m=new(Oo(h)?hr:dr)(h,1);m.version=v;let c=s.get(d);c&&e.remove(c),s.set(d,m)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:f,getWireframeAttribute:u}}function Cp(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function f(h,p){i.drawElements(n,p,s,h*a),t.update(p,n,1)}function l(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*a,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let c=0;c<g;c++)m+=p[c];t.update(m,n,1)}function d(h,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<h.length;c++)l(h[c]/a,p[c],v[c]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,v,0,g);let c=0;for(let w=0;w<g;w++)c+=p[w]*v[w];t.update(c,n,1)}}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Rp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Pp(i,e,t){let n=new WeakMap,r=new at;function s(a,o,f){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*E*4*d),R=new cr(C,M,E,d);R.type=fn,R.needsUpdate=!0;let B=b*4;for(let _=0;_<d;_++){let P=m[_],F=c[_],O=w[_],H=M*E*4*_;for(let W=0;W<P.count;W++){let q=W*B;p===!0&&(r.fromBufferAttribute(P,W),C[H+q+0]=r.x,C[H+q+1]=r.y,C[H+q+2]=r.z,C[H+q+3]=0),g===!0&&(r.fromBufferAttribute(F,W),C[H+q+4]=r.x,C[H+q+5]=r.y,C[H+q+6]=r.z,C[H+q+7]=0),v===!0&&(r.fromBufferAttribute(O,W),C[H+q+8]=r.x,C[H+q+9]=r.y,C[H+q+10]=r.z,C[H+q+11]=O.itemSize===4?r.w:1)}}h={count:d,texture:R,size:new De(M,E)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=o.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",l)}f.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Dp(i,e,t,n){let r=new WeakMap;function s(f){let l=n.render.frame,u=f.geometry,d=e.get(f,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),r.get(f)!==l&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,l))),f.isSkinnedMesh){let h=f.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function a(){r=new WeakMap}function o(f){let l=f.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var uc=new Dt,Yf=new vr(1,1),dc=new cr,hc=new ds,pc=new mr,Zf=[],Jf=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function Zi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Zf[r];if(s===void 0&&(s=new Float32Array(r),Zf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ta(i,e){let t=Jf[e];t===void 0&&(t=new Int32Array(e),Jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2fv(this.addr,e),ht(t,e)}}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;i.uniform3fv(this.addr,e),ht(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4fv(this.addr,e),ht(t,e)}}function Bp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(dt(t,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),ht(t,n)}}function Np(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(dt(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),ht(t,n)}}function Op(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(dt(t,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),ht(t,n)}}function kp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2iv(this.addr,e),ht(t,e)}}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3iv(this.addr,e),ht(t,e)}}function Hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4iv(this.addr,e),ht(t,e)}}function Gp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2uiv(this.addr,e),ht(t,e)}}function Xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3uiv(this.addr,e),ht(t,e)}}function qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4uiv(this.addr,e),ht(t,e)}}function Yp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Yf.compareFunction=Fo,s=Yf):s=uc,t.setTexture2D(e||s,r)}function Zp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||hc,r)}function Jp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||pc,r)}function Kp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||dc,r)}function jp(i){switch(i){case 5126:return Lp;case 35664:return Ip;case 35665:return Up;case 35666:return Fp;case 35674:return Bp;case 35675:return Np;case 35676:return Op;case 5124:case 35670:return kp;case 35667:case 35671:return zp;case 35668:case 35672:return Vp;case 35669:case 35673:return Hp;case 5125:return Gp;case 36294:return Wp;case 36295:return Xp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Kp}}function Qp(i,e){i.uniform1fv(this.addr,e)}function $p(i,e){let t=Zi(e,this.size,2);i.uniform2fv(this.addr,t)}function em(i,e){let t=Zi(e,this.size,3);i.uniform3fv(this.addr,t)}function tm(i,e){let t=Zi(e,this.size,4);i.uniform4fv(this.addr,t)}function nm(i,e){let t=Zi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function im(i,e){let t=Zi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rm(i,e){let t=Zi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sm(i,e){i.uniform1iv(this.addr,e)}function am(i,e){i.uniform2iv(this.addr,e)}function om(i,e){i.uniform3iv(this.addr,e)}function lm(i,e){i.uniform4iv(this.addr,e)}function fm(i,e){i.uniform1uiv(this.addr,e)}function cm(i,e){i.uniform2uiv(this.addr,e)}function um(i,e){i.uniform3uiv(this.addr,e)}function dm(i,e){i.uniform4uiv(this.addr,e)}function hm(i,e,t){let n=this.cache,r=e.length,s=Ta(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),ht(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||uc,s[a])}function pm(i,e,t){let n=this.cache,r=e.length,s=Ta(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),ht(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||hc,s[a])}function mm(i,e,t){let n=this.cache,r=e.length,s=Ta(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),ht(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||pc,s[a])}function xm(i,e,t){let n=this.cache,r=e.length,s=Ta(t,r);dt(n,s)||(i.uniform1iv(this.addr,s),ht(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||dc,s[a])}function gm(i){switch(i){case 5126:return Qp;case 35664:return $p;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return rm;case 5124:case 35670:return sm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return fm;case 36294:return cm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return xm}}var Jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jp(t.type)}},Ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}},jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Zo=/(\w+)(\])?(\[|\.)?/g;function $f(i,e){i.seq.push(e),i.map[e.id]=e}function ym(i,e,t){let n=i.name,r=n.length;for(Zo.lastIndex=0;;){let s=Zo.exec(n),a=Zo.lastIndex,o=s[1],f=s[2]==="]",l=s[3];if(f&&(o=o|0),l===void 0||l==="["&&a+2===r){$f(t,l===void 0?new Jo(o,i,e):new Ko(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new jo(o),$f(t,d)),t=d}}}var Yi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ym(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function ec(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vm=37297,Sm=0;function _m(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tc=new Ue;function Mm(i){qe._getMatrix(tc,qe.workingColorSpace,i);let e=`mat3( ${tc.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_m(i.getShaderSource(e),o)}else return s}function Am(i,e){let t=Mm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bm(i,e){let t;switch(e){case yf:t="Linear";break;case vf:t="Reinhard";break;case Sf:t="Cineon";break;case _f:t="ACESFilmic";break;case Af:t="AgX";break;case bf:t="Neutral";break;case Mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Aa=new U;function wm(){qe.getLuminanceCoefficients(Aa);let i=Aa.x.toFixed(4),e=Aa.y.toFixed(4),t=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function Em(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ur(i){return i!==""}function ic(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(Rm,Dm)}var Pm=new Map;function Dm(i,e){let t=Oe[e];if(t===void 0){let n=Pm.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(i){return i.replace(Lm,Im)}function Im(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ac(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Um(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===So?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===on&&(e="SHADOWMAP_TYPE_VSM"),e}function Fm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case li:case fi:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fi&&(e="ENVMAP_MODE_REFRACTION"),e}function Nm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bo:e="ENVMAP_BLENDING_MULTIPLY";break;case xf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function Om(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function km(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,f=Um(t),l=Fm(t),u=Bm(t),d=Nm(t),h=Om(t),p=Tm(t),g=Em(s),v=r.createProgram(),m,c,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ur).join(`
`),c.length>0&&(c+=`
`)):(m=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),c=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?Oe.tonemapping_pars_fragment:"",t.toneMapping!==An?bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Am("linearToOutputTexel",t.outputColorSpace),wm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=Qo(a),a=ic(a,t),a=rc(a,t),o=Qo(o),o=ic(o,t),o=rc(o,t),a=sc(a),o=sc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",t.glslVersion===Bo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let b=w+m+a,M=w+c+o,E=ec(r,r.VERTEX_SHADER,b),C=ec(r,r.FRAGMENT_SHADER,M);r.attachShader(v,E),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(P){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(v)||"",O=r.getShaderInfoLog(E)||"",H=r.getShaderInfoLog(C)||"",W=F.trim(),q=O.trim(),ne=H.trim(),V=!0,se=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,C);else{let ce=nc(r,E,"vertex"),$=nc(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+ce+`
`+$)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(q===""||ne==="")&&(se=!1);se&&(P.diagnostics={runnable:V,programLog:W,vertexShader:{log:q,prefix:m},fragmentShader:{log:ne,prefix:c}})}r.deleteShader(E),r.deleteShader(C),B=new Yi(r,v),S=Cm(r,v)}let B;this.getUniforms=function(){return B===void 0&&R(this),B};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,vm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}var zm=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=zm++,this.code=e,this.usedTimes=0}};function Vm(i,e,t,n,r,s,a){let o=new ur,f=new $o,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,P,F,O){let H=F.fog,W=O.geometry,q=S.isMeshStandardMaterial?F.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),V=ne&&ne.mapping===Er?ne.image.height:null,se=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$=ce!==void 0?ce.length:0,ve=0;W.morphAttributes.position!==void 0&&(ve=1),W.morphAttributes.normal!==void 0&&(ve=2),W.morphAttributes.color!==void 0&&(ve=3);let ke,ze,We,Y;if(se){let Ze=cn[se];ke=Ze.vertexShader,ze=Ze.fragmentShader}else ke=S.vertexShader,ze=S.fragmentShader,f.update(S),We=f.getVertexShaderID(S),Y=f.getFragmentShaderID(S);let J=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Pe=O.isInstancedMesh===!0,Ae=O.isBatchedMesh===!0,Xe=!!S.map,St=!!S.matcap,T=!!ne,nt=!!S.aoMap,Ie=!!S.lightMap,Ce=!!S.bumpMap,xe=!!S.normalMap,it=!!S.displacementMap,ge=!!S.emissiveMap,Ne=!!S.metalnessMap,mt=!!S.roughnessMap,ct=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,N=S.iridescence>0,X=S.sheen>0,K=S.transmission>0,G=ct&&!!S.anisotropyMap,Me=A&&!!S.clearcoatMap,ie=A&&!!S.clearcoatNormalMap,ye=A&&!!S.clearcoatRoughnessMap,Se=N&&!!S.iridescenceMap,ee=N&&!!S.iridescenceThicknessMap,fe=X&&!!S.sheenColorMap,Ee=X&&!!S.sheenRoughnessMap,_e=!!S.specularMap,oe=!!S.specularColorMap,Be=!!S.specularIntensityMap,D=K&&!!S.transmissionMap,te=K&&!!S.thicknessMap,re=!!S.gradientMap,he=!!S.alphaMap,j=S.alphaTest>0,Z=!!S.alphaHash,me=!!S.extensions,Le=An;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Le=i.toneMapping);let $e={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:ke,fragmentShader:ze,defines:S.defines,customVertexShaderID:We,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&O._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&O.instanceColor!==null,instancingMorph:Pe&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ti,alphaToCoverage:!!S.alphaToCoverage,map:Xe,matcap:St,envMap:T,envMapMode:T&&ne.mapping,envMapCubeUVHeight:V,aoMap:nt,lightMap:Ie,bumpMap:Ce,normalMap:xe,displacementMap:h&&it,emissiveMap:ge,normalMapObjectSpace:xe&&S.normalMapType===Cf,normalMapTangentSpace:xe&&S.normalMapType===Uo,metalnessMap:Ne,roughnessMap:mt,anisotropy:ct,anisotropyMap:G,clearcoat:A,clearcoatMap:Me,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:x,iridescence:N,iridescenceMap:Se,iridescenceThicknessMap:ee,sheen:X,sheenColorMap:fe,sheenRoughnessMap:Ee,specularMap:_e,specularColorMap:oe,specularIntensityMap:Be,transmission:K,transmissionMap:D,thicknessMap:te,gradientMap:re,opaque:S.transparent===!1&&S.blending===$n&&S.alphaToCoverage===!1,alphaMap:he,alphaTest:j,alphaHash:Z,combine:S.combine,mapUv:Xe&&v(S.map.channel),aoMapUv:nt&&v(S.aoMap.channel),lightMapUv:Ie&&v(S.lightMap.channel),bumpMapUv:Ce&&v(S.bumpMap.channel),normalMapUv:xe&&v(S.normalMap.channel),displacementMapUv:it&&v(S.displacementMap.channel),emissiveMapUv:ge&&v(S.emissiveMap.channel),metalnessMapUv:Ne&&v(S.metalnessMap.channel),roughnessMapUv:mt&&v(S.roughnessMap.channel),anisotropyMapUv:G&&v(S.anisotropyMap.channel),clearcoatMapUv:Me&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(S.sheenRoughnessMap.channel),specularMapUv:_e&&v(S.specularMap.channel),specularColorMapUv:oe&&v(S.specularColorMap.channel),specularIntensityMapUv:Be&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:te&&v(S.thicknessMap.channel),alphaMapUv:he&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(xe||ct),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Xe||he),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Xe&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===Ct,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&S.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function c(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)_.push(P),_.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(_,S),b(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function w(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let _=g[S.type],P;if(_){let F=cn[_];P=kf.clone(F.uniforms)}else P=S.uniforms;return P}function E(S,_){let P;for(let F=0,O=u.length;F<O;F++){let H=u[F];if(H.cacheKey===_){P=H,++P.usedTimes;break}}return P===void 0&&(P=new km(i,_,S,s),u.push(P)),P}function C(S){if(--S.usedTimes===0){let _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function R(S){f.remove(S)}function B(){f.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:M,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:B}}function Hm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,f){i.get(a)[o]=f}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function oc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lc(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,h,p,g,v,m){let c=i[e];return c===void 0?(c={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=c):(c.id=d.id,c.object=d,c.geometry=h,c.material=p,c.groupOrder=g,c.renderOrder=d.renderOrder,c.z=v,c.group=m),e++,c}function o(d,h,p,g,v,m){let c=a(d,h,p,g,v,m);p.transmission>0?n.push(c):p.transparent===!0?r.push(c):t.push(c)}function f(d,h,p,g,v,m){let c=a(d,h,p,g,v,m);p.transmission>0?n.unshift(c):p.transparent===!0?r.unshift(c):t.unshift(c)}function l(d,h){t.length>1&&t.sort(d||Gm),n.length>1&&n.sort(h||oc),r.length>1&&r.sort(h||oc)}function u(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:f,finish:u,sort:l}}function Wm(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new lc,i.set(n,[a])):r>=s.length?(a=new lc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new He};break;case"SpotLight":t={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function qm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ym=0;function Zm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jm(i){let e=new Xm,t=qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let r=new U,s=new ft,a=new ft;function o(l){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,c=0,w=0,b=0,M=0,E=0,C=0,R=0;l.sort(Zm);for(let S=0,_=l.length;S<_;S++){let P=l[S],F=P.color,O=P.intensity,H=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=F.r*O,d+=F.g*O,h+=F.b*O;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],O);R++}else if(P.isDirectionalLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(F).multiplyScalar(O),q.distance=H,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[v]=q;let ne=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,ne.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=ne.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=W,M++}v++}else if(P.isRectAreaLight){let q=e.get(P);q.color.copy(F).multiplyScalar(O),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){let q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let ne=P.shadow,V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,V.shadowCameraNear=ne.camera.near,V.shadowCameraFar=ne.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(O),q.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[c]=q,c++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let B=n.hash;(B.directionalLength!==p||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==m||B.hemiLength!==c||B.numDirectionalShadows!==w||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==E||B.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=c,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,B.directionalLength=p,B.pointLength=g,B.spotLength=v,B.rectAreaLength=m,B.hemiLength=c,B.numDirectionalShadows=w,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=E,B.numLightProbes=R,n.version=Ym++)}function f(l,u){let d=0,h=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let c=0,w=l.length;c<w;c++){let b=l[c];if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:f,state:n}}function fc(i){let e=new Jm(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function f(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:f,pushLight:s,pushShadow:a}}function Km(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new fc(i),e.set(r,[o])):s>=a.length?(o=new fc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $m(i,e,t){let n=new Ni,r=new De,s=new De,a=new at,o=new vs({depthPacking:Ef}),f=new Ss,l={},u=t.maxTextureSize,d={[Sn]:Ct,[Ct]:Sn,[ln]:ln},h=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:jm,fragmentShader:Qm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new bt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let c=this.type;this.render=function(C,R,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Mn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=c!==on&&this.type===on,H=c===on&&this.type!==on;for(let W=0,q=C.length;W<q;W++){let ne=C[W],V=ne.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let se=V.getFrameExtents();if(r.multiply(se),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,V.mapSize.y=s.y)),V.map===null||O===!0||H===!0){let $=this.type!==on?{minFilter:Wt,magFilter:Wt}:{};V.map!==null&&V.map.dispose(),V.map=new sn(r.x,r.y,$),V.map.texture.name=ne.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ce=V.getViewportCount();for(let $=0;$<ce;$++){let ve=V.getViewport($);a.set(s.x*ve.x,s.y*ve.y,s.x*ve.z,s.y*ve.w),F.viewport(a),V.updateMatrices(ne,$),n=V.getFrustum(),M(R,B,V.camera,ne,this.type)}V.isPointLightShadow!==!0&&this.type===on&&w(V,B),V.needsUpdate=!1}c=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,P)};function w(C,R){let B=e.update(v);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new sn(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,B,h,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,B,p,v,null)}function b(C,R,B,S){let _=null,P=B.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)_=P;else if(_=B.isPointLight===!0?f:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=_.uuid,O=R.uuid,H=l[F];H===void 0&&(H={},l[F]=H);let W=H[O];W===void 0&&(W=_.clone(),H[O]=W,R.addEventListener("dispose",E)),_=W}if(_.visible=R.visible,_.wireframe=R.wireframe,S===on?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:d[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=B}return _}function M(C,R,B,S,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===on)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,C.matrixWorld);let O=e.update(C),H=C.material;if(Array.isArray(H)){let W=O.groups;for(let q=0,ne=W.length;q<ne;q++){let V=W[q],se=H[V.materialIndex];if(se&&se.visible){let ce=b(C,se,S,_);C.onBeforeShadow(i,C,R,B,O,ce,V),i.renderBufferDirect(B,null,O,ce,C,V),C.onAfterShadow(i,C,R,B,O,ce,V)}}}else if(H.visible){let W=b(C,H,S,_);C.onBeforeShadow(i,C,R,B,O,W,null),i.renderBufferDirect(B,null,O,W,C,null),C.onAfterShadow(i,C,R,B,O,W,null)}}let F=C.children;for(let O=0,H=F.length;O<H;O++)M(F[O],R,B,S,_)}function E(C){C.target.removeEventListener("dispose",E);for(let B in l){let S=l[B],_=C.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var ex={[Ds]:Ls,[Is]:Bs,[Us]:Ns,[ei]:Fs,[Ls]:Ds,[Bs]:Is,[Ns]:Us,[Fs]:ei};function tx(i,e){function t(){let D=!1,te=new at,re=null,he=new at(0,0,0,0);return{setMask:function(j){re!==j&&!D&&(i.colorMask(j,j,j,j),re=j)},setLocked:function(j){D=j},setClear:function(j,Z,me,Le,$e){$e===!0&&(j*=Le,Z*=Le,me*=Le),te.set(j,Z,me,Le),he.equals(te)===!1&&(i.clearColor(j,Z,me,Le),he.copy(te))},reset:function(){D=!1,re=null,he.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,re=null,he=null,j=null;return{setReversed:function(Z){if(te!==Z){let me=e.get("EXT_clip_control");Z?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),te=Z;let Le=j;j=null,this.setClear(Le)}},getReversed:function(){return te},setTest:function(Z){Z?J(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Z){re!==Z&&!D&&(i.depthMask(Z),re=Z)},setFunc:function(Z){if(te&&(Z=ex[Z]),he!==Z){switch(Z){case Ds:i.depthFunc(i.NEVER);break;case Ls:i.depthFunc(i.ALWAYS);break;case Is:i.depthFunc(i.LESS);break;case ei:i.depthFunc(i.LEQUAL);break;case Us:i.depthFunc(i.EQUAL);break;case Fs:i.depthFunc(i.GEQUAL);break;case Bs:i.depthFunc(i.GREATER);break;case Ns:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Z}},setLocked:function(Z){D=Z},setClear:function(Z){j!==Z&&(te&&(Z=1-Z),i.clearDepth(Z),j=Z)},reset:function(){D=!1,re=null,he=null,j=null,te=!1}}}function r(){let D=!1,te=null,re=null,he=null,j=null,Z=null,me=null,Le=null,$e=null;return{setTest:function(Ze){D||(Ze?J(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Ze){te!==Ze&&!D&&(i.stencilMask(Ze),te=Ze)},setFunc:function(Ze,hn,nn){(re!==Ze||he!==hn||j!==nn)&&(i.stencilFunc(Ze,hn,nn),re=Ze,he=hn,j=nn)},setOp:function(Ze,hn,nn){(Z!==Ze||me!==hn||Le!==nn)&&(i.stencilOp(Ze,hn,nn),Z=Ze,me=hn,Le=nn)},setLocked:function(Ze){D=Ze},setClear:function(Ze){$e!==Ze&&(i.clearStencil(Ze),$e=Ze)},reset:function(){D=!1,te=null,re=null,he=null,j=null,Z=null,me=null,Le=null,$e=null}}}let s=new t,a=new n,o=new r,f=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,c=null,w=null,b=null,M=null,E=null,C=null,R=new He(0,0,0),B=0,S=!1,_=null,P=null,F=null,O=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ne=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=ne>=1):V.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=ne>=2);let se=null,ce={},$=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),ke=new at().fromArray($),ze=new at().fromArray(ve);function We(D,te,re,he){let j=new Uint8Array(4),Z=i.createTexture();i.bindTexture(D,Z),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<re;me++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(te+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return Z}let Y={};Y[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(ei),Ce(!1),xe(vo),J(i.CULL_FACE),nt(Mn);function J(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function de(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Pe(D,te){return d[D]!==te?(i.bindFramebuffer(D,te),d[D]=te,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Ae(D,te){let re=p,he=!1;if(D){re=h.get(te),re===void 0&&(re=[],h.set(te,re));let j=D.textures;if(re.length!==j.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,me=j.length;Z<me;Z++)re[Z]=i.COLOR_ATTACHMENT0+Z;re.length=j.length,he=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,he=!0);he&&i.drawBuffers(re)}function Xe(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let St={[Un]:i.FUNC_ADD,[Ql]:i.FUNC_SUBTRACT,[$l]:i.FUNC_REVERSE_SUBTRACT};St[ef]=i.MIN,St[tf]=i.MAX;let T={[nf]:i.ZERO,[rf]:i.ONE,[sf]:i.SRC_COLOR,[ss]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[as]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(D,te,re,he,j,Z,me,Le,$e,Ze){if(D===Mn){v===!0&&(de(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),D!==jl){if(D!==m||Ze!==S){if((c!==Un||M!==Un)&&(i.blendEquation(i.FUNC_ADD),c=Un,M=Un),Ze)switch(D){case $n:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case Mo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ao:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ao:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,b=null,E=null,C=null,R.set(0,0,0),B=0,m=D,S=Ze}return}j=j||te,Z=Z||re,me=me||he,(te!==c||j!==M)&&(i.blendEquationSeparate(St[te],St[j]),c=te,M=j),(re!==w||he!==b||Z!==E||me!==C)&&(i.blendFuncSeparate(T[re],T[he],T[Z],T[me]),w=re,b=he,E=Z,C=me),(Le.equals(R)===!1||$e!==B)&&(i.blendColor(Le.r,Le.g,Le.b,$e),R.copy(Le),B=$e),m=D,S=!1}function Ie(D,te){D.side===ln?de(i.CULL_FACE):J(i.CULL_FACE);let re=D.side===Ct;te&&(re=!re),Ce(re),D.blending===$n&&D.transparent===!1?nt(Mn):nt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ge(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function xe(D){D!==Zl?(J(i.CULL_FACE),D!==P&&(D===vo?i.cullFace(i.BACK):D===Jl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),P=D}function it(D){D!==F&&(q&&i.lineWidth(D),F=D)}function ge(D,te,re){D?(J(i.POLYGON_OFFSET_FILL),(O!==te||H!==re)&&(i.polygonOffset(te,re),O=te,H=re)):de(i.POLYGON_OFFSET_FILL)}function Ne(D){D?J(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function mt(D){D===void 0&&(D=i.TEXTURE0+W-1),se!==D&&(i.activeTexture(D),se=D)}function ct(D,te,re){re===void 0&&(se===null?re=i.TEXTURE0+W-1:re=se);let he=ce[re];he===void 0&&(he={type:void 0,texture:void 0},ce[re]=he),(he.type!==D||he.texture!==te)&&(se!==re&&(i.activeTexture(re),se=re),i.bindTexture(D,te||Y[D]),he.type=D,he.texture=te)}function A(){let D=ce[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){ke.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ke.copy(D))}function Ee(D){ze.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ze.copy(D))}function _e(D,te){let re=l.get(te);re===void 0&&(re=new WeakMap,l.set(te,re));let he=re.get(D);he===void 0&&(he=i.getUniformBlockIndex(te,D.name),re.set(D,he))}function oe(D,te){let he=l.get(te).get(D);f.get(te)!==he&&(i.uniformBlockBinding(te,he,D.__bindingPointIndex),f.set(te,he))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,ce={},d={},h=new WeakMap,p=[],g=null,v=!1,m=null,c=null,w=null,b=null,M=null,E=null,C=null,R=new He(0,0,0),B=0,S=!1,_=null,P=null,F=null,O=null,H=null,ke.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:de,bindFramebuffer:Pe,drawBuffers:Ae,useProgram:Xe,setBlending:nt,setMaterial:Ie,setFlipSided:Ce,setCullFace:xe,setLineWidth:it,setPolygonOffset:ge,setScissorTest:Ne,activeTexture:mt,bindTexture:ct,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:N,texImage2D:Se,texImage3D:ee,updateUBOMapping:_e,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:ye,texSubImage2D:X,texSubImage3D:K,compressedTexSubImage2D:G,compressedTexSubImage3D:Me,scissor:fe,viewport:Ee,reset:Be}}function nx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):fr("canvas")}function v(A,x,N){let X=1,K=ct(A);if((K.width>N||K.height>N)&&(X=N/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let G=Math.floor(X*K.width),Me=Math.floor(X*K.height);d===void 0&&(d=g(G,Me));let ie=x?g(G,Me):d;return ie.width=G,ie.height=Me,ie.getContext("2d").drawImage(A,0,0,G,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+Me+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function c(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,x,N,X,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G=x;if(x===i.RED&&(N===i.FLOAT&&(G=i.R32F),N===i.HALF_FLOAT&&(G=i.R16F),N===i.UNSIGNED_BYTE&&(G=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.R8UI),N===i.UNSIGNED_SHORT&&(G=i.R16UI),N===i.UNSIGNED_INT&&(G=i.R32UI),N===i.BYTE&&(G=i.R8I),N===i.SHORT&&(G=i.R16I),N===i.INT&&(G=i.R32I)),x===i.RG&&(N===i.FLOAT&&(G=i.RG32F),N===i.HALF_FLOAT&&(G=i.RG16F),N===i.UNSIGNED_BYTE&&(G=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RG8UI),N===i.UNSIGNED_SHORT&&(G=i.RG16UI),N===i.UNSIGNED_INT&&(G=i.RG32UI),N===i.BYTE&&(G=i.RG8I),N===i.SHORT&&(G=i.RG16I),N===i.INT&&(G=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGB8UI),N===i.UNSIGNED_SHORT&&(G=i.RGB16UI),N===i.UNSIGNED_INT&&(G=i.RGB32UI),N===i.BYTE&&(G=i.RGB8I),N===i.SHORT&&(G=i.RGB16I),N===i.INT&&(G=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),N===i.UNSIGNED_INT&&(G=i.RGBA32UI),N===i.BYTE&&(G=i.RGBA8I),N===i.SHORT&&(G=i.RGBA16I),N===i.INT&&(G=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),x===i.RGBA){let Me=K?or:qe.getTransfer(X);N===i.FLOAT&&(G=i.RGBA32F),N===i.HALF_FLOAT&&(G=i.RGBA16F),N===i.UNSIGNED_BYTE&&(G=Me===Je?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(A,x){let N;return A?x===null||x===zn||x===Hi?N=i.DEPTH24_STENCIL8:x===fn?N=i.DEPTH32F_STENCIL8:x===zi&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===zn||x===Hi?N=i.DEPTH_COMPONENT24:x===fn?N=i.DEPTH_COMPONENT32F:x===zi&&(N=i.DEPTH_COMPONENT16),N}function E(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wt&&A.minFilter!==jt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){let x=A.target;x.removeEventListener("dispose",C),B(x),x.isVideoTexture&&u.delete(x)}function R(A){let x=A.target;x.removeEventListener("dispose",R),_(x)}function B(A){let x=n.get(A);if(x.__webglInit===void 0)return;let N=A.source,X=h.get(N);if(X){let K=X[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys(X).length===0&&h.delete(N)}n.remove(A)}function S(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let N=A.source,X=h.get(N);delete X[x.__cacheKey],a.memory.textures--}function _(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let K=0;K<x.__webglFramebuffer[X].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[X][K]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=A.textures;for(let X=0,K=N.length;X<K;X++){let G=n.get(N[X]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(N[X])}n.remove(A)}let P=0;function F(){P=0}function O(){let A=P;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function H(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function W(A,x){let N=n.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,A,x);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function q(A,x){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){Y(N,A,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function ne(A,x){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){Y(N,A,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function V(A,x){let N=n.get(A);if(A.version>0&&N.__version!==A.version){J(N,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let se={[os]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[ls]:i.MIRRORED_REPEAT},ce={[Wt]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[zs]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},$={[Rf]:i.NEVER,[Ff]:i.ALWAYS,[Pf]:i.LESS,[Fo]:i.LEQUAL,[Df]:i.EQUAL,[Uf]:i.GEQUAL,[Lf]:i.GREATER,[If]:i.NOTEQUAL};function ve(A,x){if(x.type===fn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===jt||x.magFilter===zs||x.magFilter===Cr||x.magFilter===kn||x.minFilter===jt||x.minFilter===zs||x.minFilter===Cr||x.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,se[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,se[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,se[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,$[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Wt||x.minFilter!==Cr&&x.minFilter!==kn||x.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ke(A,x){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));let X=x.source,K=h.get(X);K===void 0&&(K={},h.set(X,K));let G=H(x);if(G!==A.__cacheKey){K[G]===void 0&&(K[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),K[G].usedTimes++;let Me=K[A.__cacheKey];Me!==void 0&&(K[A.__cacheKey].usedTimes--,Me.usedTimes===0&&S(x)),A.__cacheKey=G,A.__webglTexture=K[G].texture}return N}function ze(A,x,N){return Math.floor(Math.floor(A/N)/x)}function We(A,x,N,X){let G=A.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,X,x.data);else{G.sort((ee,fe)=>ee.start-fe.start);let Me=0;for(let ee=1;ee<G.length;ee++){let fe=G[Me],Ee=G[ee],_e=fe.start+fe.count,oe=ze(Ee.start,x.width,4),Be=ze(fe.start,x.width,4);Ee.start<=_e+1&&oe===Be&&ze(Ee.start+Ee.count-1,x.width,4)===oe?fe.count=Math.max(fe.count,Ee.start+Ee.count-fe.start):(++Me,G[Me]=Ee)}G.length=Me+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ee=0,fe=G.length;ee<fe;ee++){let Ee=G[ee],_e=Math.floor(Ee.start/4),oe=Math.ceil(Ee.count/4),Be=_e%x.width,D=Math.floor(_e/x.width),te=oe,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Be,D,te,re,N,X,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Y(A,x,N){let X=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=i.TEXTURE_3D);let K=ke(A,x),G=x.source;t.bindTexture(X,A.__webglTexture,i.TEXTURE0+N);let Me=n.get(G);if(G.version!==Me.__version||K===!0){t.activeTexture(i.TEXTURE0+N);let ie=qe.getPrimaries(qe.workingColorSpace),ye=x.colorSpace===bn?null:qe.getPrimaries(x.colorSpace),Se=x.colorSpace===bn||ie===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ee=v(x.image,!1,r.maxTextureSize);ee=mt(x,ee);let fe=s.convert(x.format,x.colorSpace),Ee=s.convert(x.type),_e=b(x.internalFormat,fe,Ee,x.colorSpace,x.isVideoTexture);ve(X,x);let oe,Be=x.mipmaps,D=x.isVideoTexture!==!0,te=Me.__version===void 0||K===!0,re=G.dataReady,he=E(x,ee);if(x.isDepthTexture)_e=M(x.format===Gi,x.type),te&&(D?t.texStorage2D(i.TEXTURE_2D,1,_e,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,_e,ee.width,ee.height,0,fe,Ee,null));else if(x.isDataTexture)if(Be.length>0){D&&te&&t.texStorage2D(i.TEXTURE_2D,he,_e,Be[0].width,Be[0].height);for(let j=0,Z=Be.length;j<Z;j++)oe=Be[j],D?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,fe,Ee,oe.data):t.texImage2D(i.TEXTURE_2D,j,_e,oe.width,oe.height,0,fe,Ee,oe.data);x.generateMipmaps=!1}else D?(te&&t.texStorage2D(i.TEXTURE_2D,he,_e,ee.width,ee.height),re&&We(x,ee,fe,Ee)):t.texImage2D(i.TEXTURE_2D,0,_e,ee.width,ee.height,0,fe,Ee,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,_e,Be[0].width,Be[0].height,ee.depth);for(let j=0,Z=Be.length;j<Z;j++)if(oe=Be[j],x.format!==qt)if(fe!==null)if(D){if(re)if(x.layerUpdates.size>0){let me=Ho(oe.width,oe.height,x.format,x.type);for(let Le of x.layerUpdates){let $e=oe.data.subarray(Le*me/oe.data.BYTES_PER_ELEMENT,(Le+1)*me/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Le,oe.width,oe.height,1,fe,$e)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,ee.depth,fe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,_e,oe.width,oe.height,ee.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,ee.depth,fe,Ee,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,_e,oe.width,oe.height,ee.depth,0,fe,Ee,oe.data)}else{D&&te&&t.texStorage2D(i.TEXTURE_2D,he,_e,Be[0].width,Be[0].height);for(let j=0,Z=Be.length;j<Z;j++)oe=Be[j],x.format!==qt?fe!==null?D?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,fe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,j,_e,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,oe.width,oe.height,fe,Ee,oe.data):t.texImage2D(i.TEXTURE_2D,j,_e,oe.width,oe.height,0,fe,Ee,oe.data)}else if(x.isDataArrayTexture)if(D){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,_e,ee.width,ee.height,ee.depth),re)if(x.layerUpdates.size>0){let j=Ho(ee.width,ee.height,x.format,x.type);for(let Z of x.layerUpdates){let me=ee.data.subarray(Z*j/ee.data.BYTES_PER_ELEMENT,(Z+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ee.width,ee.height,1,fe,Ee,me)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ee,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,_e,ee.width,ee.height,ee.depth,0,fe,Ee,ee.data);else if(x.isData3DTexture)D?(te&&t.texStorage3D(i.TEXTURE_3D,he,_e,ee.width,ee.height,ee.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ee,ee.data)):t.texImage3D(i.TEXTURE_3D,0,_e,ee.width,ee.height,ee.depth,0,fe,Ee,ee.data);else if(x.isFramebufferTexture){if(te)if(D)t.texStorage2D(i.TEXTURE_2D,he,_e,ee.width,ee.height);else{let j=ee.width,Z=ee.height;for(let me=0;me<he;me++)t.texImage2D(i.TEXTURE_2D,me,_e,j,Z,0,fe,Ee,null),j>>=1,Z>>=1}}else if(Be.length>0){if(D&&te){let j=ct(Be[0]);t.texStorage2D(i.TEXTURE_2D,he,_e,j.width,j.height)}for(let j=0,Z=Be.length;j<Z;j++)oe=Be[j],D?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,fe,Ee,oe):t.texImage2D(i.TEXTURE_2D,j,_e,fe,Ee,oe);x.generateMipmaps=!1}else if(D){if(te){let j=ct(ee);t.texStorage2D(i.TEXTURE_2D,he,_e,j.width,j.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ee,ee)}else t.texImage2D(i.TEXTURE_2D,0,_e,fe,Ee,ee);m(x)&&c(X),Me.__version=G.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function J(A,x,N){if(x.image.length!==6)return;let X=ke(A,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let G=n.get(K);if(K.version!==G.__version||X===!0){t.activeTexture(i.TEXTURE0+N);let Me=qe.getPrimaries(qe.workingColorSpace),ie=x.colorSpace===bn?null:qe.getPrimaries(x.colorSpace),ye=x.colorSpace===bn||Me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,fe=[];for(let Z=0;Z<6;Z++)!Se&&!ee?fe[Z]=v(x.image[Z],!0,r.maxCubemapSize):fe[Z]=ee?x.image[Z].image:x.image[Z],fe[Z]=mt(x,fe[Z]);let Ee=fe[0],_e=s.convert(x.format,x.colorSpace),oe=s.convert(x.type),Be=b(x.internalFormat,_e,oe,x.colorSpace),D=x.isVideoTexture!==!0,te=G.__version===void 0||X===!0,re=K.dataReady,he=E(x,Ee);ve(i.TEXTURE_CUBE_MAP,x);let j;if(Se){D&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Be,Ee.width,Ee.height);for(let Z=0;Z<6;Z++){j=fe[Z].mipmaps;for(let me=0;me<j.length;me++){let Le=j[me];x.format!==qt?_e!==null?D?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,0,0,Le.width,Le.height,_e,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,Be,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,0,0,Le.width,Le.height,_e,oe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me,Be,Le.width,Le.height,0,_e,oe,Le.data)}}}else{if(j=x.mipmaps,D&&te){j.length>0&&he++;let Z=ct(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Be,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ee){D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,fe[Z].width,fe[Z].height,_e,oe,fe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Be,fe[Z].width,fe[Z].height,0,_e,oe,fe[Z].data);for(let me=0;me<j.length;me++){let $e=j[me].image[Z].image;D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,0,0,$e.width,$e.height,_e,oe,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,Be,$e.width,$e.height,0,_e,oe,$e.data)}}else{D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,_e,oe,fe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Be,_e,oe,fe[Z]);for(let me=0;me<j.length;me++){let Le=j[me];D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,0,0,_e,oe,Le.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,me+1,Be,_e,oe,Le.image[Z])}}}m(x)&&c(i.TEXTURE_CUBE_MAP),G.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function de(A,x,N,X,K,G){let Me=s.convert(N.format,N.colorSpace),ie=s.convert(N.type),ye=b(N.internalFormat,Me,ie,N.colorSpace),Se=n.get(x),ee=n.get(N);if(ee.__renderTarget=x,!Se.__hasExternalTextures){let fe=Math.max(1,x.width>>G),Ee=Math.max(1,x.height>>G);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,G,ye,fe,Ee,x.depth,0,Me,ie,null):t.texImage2D(K,G,ye,fe,Ee,0,Me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,K,ee.__webglTexture,0,it(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,K,ee.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(A,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let X=x.depthTexture,K=X&&X.isDepthTexture?X.type:null,G=M(x.stencilBuffer,K),Me=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=it(x);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,G,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,G,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,G,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let X=x.textures;for(let K=0;K<X.length;K++){let G=X[K],Me=s.convert(G.format,G.colorSpace),ie=s.convert(G.type),ye=b(G.internalFormat,Me,ie,G.colorSpace),Se=it(x);N&&ge(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ye,x.width,x.height):ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ye,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ye,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);let K=X.__webglTexture,G=it(x);if(x.depthTexture.format===Di)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Gi)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Xe(A){let x=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=X}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let X=A.texture.mipmaps;X&&X.length>0?Ae(x.__webglFramebuffer[0],A):Ae(x.__webglFramebuffer,A)}else if(N){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=i.createRenderbuffer(),Pe(x.__webglDepthbuffer[X],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}else{let X=A.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Pe(x.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(A,x,N){let X=n.get(A);x!==void 0&&de(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Xe(A)}function T(A){let x=A.texture,N=n.get(A),X=n.get(x);A.addEventListener("dispose",R);let K=A.textures,G=A.isWebGLCubeRenderTarget===!0,Me=K.length>1;if(Me||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=x.version,a.memory.textures++),G){N.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ie]=[];for(let ye=0;ye<x.mipmaps.length;ye++)N.__webglFramebuffer[ie][ye]=i.createFramebuffer()}else N.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)N.__webglFramebuffer[ie]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ie=0,ye=K.length;ie<ye;ie++){let Se=n.get(K[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ge(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ie=0;ie<K.length;ie++){let ye=K[ie];N.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ie]);let Se=s.convert(ye.format,ye.colorSpace),ee=s.convert(ye.type),fe=b(ye.internalFormat,Se,ee,ye.colorSpace,A.isXRRenderTarget===!0),Ee=it(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,fe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,N.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),ve(i.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let ye=0;ye<x.mipmaps.length;ye++)de(N.__webglFramebuffer[ie][ye],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else de(N.__webglFramebuffer[ie],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(x)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ie=0,ye=K.length;ie<ye;ie++){let Se=K[ie],ee=n.get(Se),fe=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),ve(fe,Se),de(N.__webglFramebuffer,A,Se,i.COLOR_ATTACHMENT0+ie,fe,0),m(Se)&&c(fe)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),ve(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let ye=0;ye<x.mipmaps.length;ye++)de(N.__webglFramebuffer[ye],A,x,i.COLOR_ATTACHMENT0,ie,ye);else de(N.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,ie,0);m(x)&&c(ie),t.unbindTexture()}A.depthBuffer&&Xe(A)}function nt(A){let x=A.textures;for(let N=0,X=x.length;N<X;N++){let K=x[N];if(m(K)){let G=w(A),Me=n.get(K).__webglTexture;t.bindTexture(G,Me),c(G),t.unbindTexture()}}}let Ie=[],Ce=[];function xe(A){if(A.samples>0){if(ge(A)===!1){let x=A.textures,N=A.width,X=A.height,K=i.COLOR_BUFFER_BIT,G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),ie=x.length>1;if(ie)for(let Se=0;Se<x.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let ye=A.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<x.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);let ee=n.get(x[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,K,i.NEAREST),f===!0&&(Ie.length=0,Ce.length=0,Ie.push(i.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ie.push(G),Ce.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<x.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);let ee=n.get(x[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&f){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(A){return Math.min(r.maxSamples,A.samples)}function ge(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ne(A){let x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function mt(A,x){let N=A.colorSpace,X=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==ti&&N!==bn&&(qe.getTransfer(N)===Je?(X!==qt||K!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=V,this.rebindTextures=St,this.setupRenderTarget=T,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ge}function ix(i,e){function t(n,r=bn){let s,a=qe.getTransfer(r);if(n===en)return i.UNSIGNED_BYTE;if(n===Hs)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gs)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Co)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ro)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===To)return i.BYTE;if(n===Eo)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===Vs)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===Po)return i.ALPHA;if(n===Do)return i.RGB;if(n===qt)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Ws)return i.RED_INTEGER;if(n===Io)return i.RG;if(n===Xs)return i.RG_INTEGER;if(n===qs)return i.RGBA_INTEGER;if(n===Rr||n===Pr||n===Dr||n===Lr)if(a===Je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ys||n===Zs||n===Js||n===Ks)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ys)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Js)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ks)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===js||n===Qs||n===$s)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===js||n===Qs)return a===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$s)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===ta||n===na||n===ia||n===ra||n===sa||n===aa||n===oa||n===la||n===fa||n===ca||n===ua||n===da||n===ha)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ea)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fa)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return a===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===xa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pa)return a===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ga||n===ya||n===va||n===Sa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ga)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:rx,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends rn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",f=1,l=null,u=null,d=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new tl,c={},w=t.getContextAttributes(),b=null,M=null,E=[],C=[],R=new De,B=null,S=new Pt;S.viewport=new at;let _=new Pt;_.viewport=new at;let P=[S,_],F=new Ps,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=E[Y];return J===void 0&&(J=new Bi,E[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=E[Y];return J===void 0&&(J=new Bi,E[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=E[Y];return J===void 0&&(J=new Bi,E[Y]=J),J.getHandSpace()};function W(Y){let J=C.indexOf(Y.inputSource);if(J===-1)return;let de=E[J];de!==void 0&&(de.update(Y.inputSource,Y.frame,l||a),de.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<E.length;Y++){let J=C[Y];J!==null&&(C[Y]=null,E[Y].disconnect(J))}O=null,H=null,m.reset();for(let Y in c)delete c[Y];e.setRenderTarget(b),p=null,h=null,d=null,r=null,M=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",q),r.addEventListener("inputsourceschange",ne),w.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Pe=null,Ae=null;w.depth&&(Ae=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=w.stencil?Gi:Di,Pe=w.stencil?Hi:zn);let Xe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Xe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new sn(h.textureWidth,h.textureHeight,{format:qt,type:en,depthTexture:new vr(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let de={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new sn(p.framebufferWidth,p.framebufferHeight,{format:qt,type:en,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(f),l=null,a=await r.requestReferenceSpace(o),We.setContext(r),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Y){for(let J=0;J<Y.removed.length;J++){let de=Y.removed[J],Pe=C.indexOf(de);Pe>=0&&(C[Pe]=null,E[Pe].disconnect(de))}for(let J=0;J<Y.added.length;J++){let de=Y.added[J],Pe=C.indexOf(de);if(Pe===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=C.length){C.push(de),Pe=Xe;break}else if(C[Xe]===null){C[Xe]=de,Pe=Xe;break}if(Pe===-1)break}let Ae=E[Pe];Ae&&Ae.connect(de)}}let V=new U,se=new U;function ce(Y,J,de){V.setFromMatrixPosition(J.matrixWorld),se.setFromMatrixPosition(de.matrixWorld);let Pe=V.distanceTo(se),Ae=J.projectionMatrix.elements,Xe=de.projectionMatrix.elements,St=Ae[14]/(Ae[10]-1),T=Ae[14]/(Ae[10]+1),nt=(Ae[9]+1)/Ae[5],Ie=(Ae[9]-1)/Ae[5],Ce=(Ae[8]-1)/Ae[0],xe=(Xe[8]+1)/Xe[0],it=St*Ce,ge=St*xe,Ne=Pe/(-Ce+xe),mt=Ne*-Ce;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(mt),Y.translateZ(Ne),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ct=St+Ne,A=T+Ne,x=it-mt,N=ge+(Pe-mt),X=nt*T/A*ct,K=Ie*T/A*ct;Y.projectionMatrix.makePerspective(x,N,X,K,ct,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let J=Y.near,de=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(de=m.depthFar)),F.near=_.near=S.near=J,F.far=_.far=S.far=de,(O!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,H=F.far),F.layers.mask=Y.layers.mask|6,S.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;let Pe=Y.parent,Ae=F.cameras;$(F,Pe);for(let Xe=0;Xe<Ae.length;Xe++)$(Ae[Xe],Pe);Ae.length===2?ce(F,S,_):F.projectionMatrix.copy(S.projectionMatrix),ve(Y,F,Pe)};function ve(Y,J,de){de===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(de.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Li*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&p===null))return f},this.setFoveation=function(Y){f=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return c[Y]};let ke=null;function ze(Y,J){if(u=J.getViewerPose(l||a),g=J,u!==null){let de=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Pe=!1;de.length!==F.cameras.length&&(F.cameras.length=0,Pe=!0);for(let T=0;T<de.length;T++){let nt=de[T],Ie=null;if(p!==null)Ie=p.getViewport(nt);else{let xe=d.getViewSubImage(h,nt);Ie=xe.viewport,T===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let Ce=P[T];Ce===void 0&&(Ce=new Pt,Ce.layers.enable(T),Ce.viewport=new at,P[T]=Ce),Ce.matrix.fromArray(nt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(nt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),T===0&&(F.matrix.copy(Ce.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pe===!0&&F.cameras.push(Ce)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let T=d.getDepthInformation(de[0]);T&&T.isValid&&T.texture&&m.init(T,r.renderState)}if(Ae&&Ae.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let T=0;T<de.length;T++){let nt=de[T].camera;if(nt){let Ie=c[nt];Ie||(Ie=new Sr,c[nt]=Ie);let Ce=d.getCameraImage(nt);Ie.sourceTexture=Ce}}}}for(let de=0;de<E.length;de++){let Pe=C[de],Ae=E[de];Pe!==null&&Ae!==void 0&&Ae.update(Pe,J,l||a)}ke&&ke(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let We=new cc;We.setAnimationLoop(ze),this.setAnimationLoop=function(Y){ke=Y},this.dispose=function(){}}},di=new Qt,ax=new ft;function ox(i,e){function t(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,ko(i)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function r(m,c,w,b,M){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),d(m,c)):c.isMeshPhongMaterial?(s(m,c),u(m,c)):c.isMeshStandardMaterial?(s(m,c),h(m,c),c.isMeshPhysicalMaterial&&p(m,c,M)):c.isMeshMatcapMaterial?(s(m,c),g(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),v(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(a(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?f(m,c,w,b):c.isSpriteMaterial?l(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,t(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,t(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===Ct&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,t(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===Ct&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,t(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,t(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let w=e.get(c),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,di.copy(M),di.x*=-1,di.y*=-1,di.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(di)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,m.aoMapTransform))}function a(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,t(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function f(m,c,w,b){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*w,m.scale.value=b*.5,c.map&&(m.map.value=c.map,t(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function l(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,t(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function d(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function h(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,w){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ct&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,c){c.matcap&&(m.matcap.value=c.matcap)}function v(m,c){let w=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function lx(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(w,b){let M=b.program;n.uniformBlockBinding(w,M)}function l(w,b){let M=r[w.id];M===void 0&&(g(w),M=u(w),r[w.id]=M,w.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(w,E);let C=e.render.frame;s[w.id]!==C&&(h(w),s[w.id]=C)}function u(w){let b=d();w.__bindingPointIndex=b;let M=i.createBuffer(),E=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let b=r[w.id],M=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,R=M.length;C<R;C++){let B=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,_=B.length;S<_;S++){let P=B[S];if(p(P,C,S,E)===!0){let F=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],H=0;for(let W=0;W<O.length;W++){let q=O[W],ne=v(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,F+H,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,M,E){let C=w.value,R=b+"_"+M;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{let B=E[R];if(typeof C=="number"||typeof C=="boolean"){if(B!==C)return E[R]=C,!0}else if(B.equals(C)===!1)return B.copy(C),!0}return!1}function g(w){let b=w.uniforms,M=0,E=16;for(let R=0,B=b.length;R<B;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,P=S.length;_<P;_++){let F=S[_],O=Array.isArray(F.value)?F.value:[F.value];for(let H=0,W=O.length;H<W;H++){let q=O[H],ne=v(q),V=M%E,se=V%ne.boundary,ce=V+se;M+=se,ce!==0&&E-ce<ne.storage&&(M+=E-ce),F.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=ne.storage}}}let C=M%E;return C>0&&(M+=E-C),w.__size=M,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function c(){for(let w in r)i.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:f,update:l,dispose:c}}var wa=class{constructor(e={}){let{canvas:t=Bf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,c=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=Nt;let C=0,R=0,B=null,S=-1,_=null,P=new at,F=new at,O=null,H=new He(0),W=0,q=t.width,ne=t.height,V=1,se=null,ce=null,$=new at(0,0,q,ne),ve=new at(0,0,q,ne),ke=!1,ze=new Ni,We=!1,Y=!1,J=new ft,de=new U,Pe=new at,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function St(){return B===null?V:1}let T=n;function nt(y,L){return t.getContext(y,L)}try{let y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",j,!1),T===null){let L="webgl2";if(T=nt(L,y),T===null)throw nt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ie,Ce,xe,it,ge,Ne,mt,ct,A,x,N,X,K,G,Me,ie,ye,Se,ee,fe,Ee,_e,oe,Be;function D(){Ie=new Tp(T),Ie.init(),_e=new ix(T,Ie),Ce=new vp(T,Ie,e,_e),xe=new tx(T,Ie),Ce.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),it=new Rp(T),ge=new Hm,Ne=new nx(T,Ie,xe,ge,Ce,_e,it),mt=new _p(M),ct=new wp(M),A=new Fu(T),oe=new gp(T,A),x=new Ep(T,A,it,oe),N=new Dp(T,x,A,it),ee=new Pp(T,Ce,Ne),ie=new Sp(ge),X=new Vm(M,mt,ct,Ie,Ce,oe,ie),K=new ox(M,ge),G=new Wm,Me=new Km(Ie),Se=new xp(M,mt,ct,xe,N,p,f),ye=new $m(M,N,Ce),Be=new lx(T,it,Ce,xe),fe=new yp(T,Ie,it),Ee=new Cp(T,Ie,it),it.programs=X.programs,M.capabilities=Ce,M.extensions=Ie,M.properties=ge,M.renderLists=G,M.shadowMap=ye,M.state=xe,M.info=it}D();let te=new nl(M,T);this.xr=te,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let y=Ie.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ie.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(y){y!==void 0&&(V=y,this.setSize(q,ne,!1))},this.getSize=function(y){return y.set(q,ne)},this.setSize=function(y,L,k=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=y,ne=L,t.width=Math.floor(y*V),t.height=Math.floor(L*V),k===!0&&(t.style.width=y+"px",t.style.height=L+"px"),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(q*V,ne*V).floor()},this.setDrawingBufferSize=function(y,L,k){q=y,ne=L,V=k,t.width=Math.floor(y*k),t.height=Math.floor(L*k),this.setViewport(0,0,y,L)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy($)},this.setViewport=function(y,L,k,z){y.isVector4?$.set(y.x,y.y,y.z,y.w):$.set(y,L,k,z),xe.viewport(P.copy($).multiplyScalar(V).round())},this.getScissor=function(y){return y.copy(ve)},this.setScissor=function(y,L,k,z){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,L,k,z),xe.scissor(F.copy(ve).multiplyScalar(V).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(y){xe.setScissorTest(ke=y)},this.setOpaqueSort=function(y){se=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,k=!0){let z=0;if(y){let I=!1;if(B!==null){let Q=B.texture.format;I=Q===qs||Q===Xs||Q===Ws}if(I){let Q=B.texture.type,le=Q===en||Q===zn||Q===zi||Q===Hi||Q===Hs||Q===Gs,pe=Se.getClearColor(),ue=Se.getClearAlpha(),Te=pe.r,Re=pe.g,be=pe.b;le?(g[0]=Te,g[1]=Re,g[2]=be,g[3]=ue,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=Te,v[1]=Re,v[2]=be,v[3]=ue,T.clearBufferiv(T.COLOR,0,v))}else z|=T.COLOR_BUFFER_BIT}L&&(z|=T.DEPTH_BUFFER_BIT),k&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",j,!1),Se.dispose(),G.dispose(),Me.dispose(),ge.dispose(),mt.dispose(),ct.dispose(),N.dispose(),oe.dispose(),Be.dispose(),X.dispose(),te.dispose(),te.removeEventListener("sessionstart",nn),te.removeEventListener("sessionend",yl),Xn.stop()};function re(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let y=it.autoReset,L=ye.enabled,k=ye.autoUpdate,z=ye.needsUpdate,I=ye.type;D(),it.autoReset=y,ye.enabled=L,ye.autoUpdate=k,ye.needsUpdate=z,ye.type=I}function j(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Z(y){let L=y.target;L.removeEventListener("dispose",Z),me(L)}function me(y){Le(y),ge.remove(y)}function Le(y){let L=ge.get(y).programs;L!==void 0&&(L.forEach(function(k){X.releaseProgram(k)}),y.isShaderMaterial&&X.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,k,z,I,Q){L===null&&(L=Ae);let le=I.isMesh&&I.matrixWorld.determinant()<0,pe=Fc(y,L,k,z,I);xe.setMaterial(z,le);let ue=k.index,Te=1;if(z.wireframe===!0){if(ue=x.getWireframeAttribute(k),ue===void 0)return;Te=2}let Re=k.drawRange,be=k.attributes.position,Ge=Re.start*Te,Ke=(Re.start+Re.count)*Te;Q!==null&&(Ge=Math.max(Ge,Q.start*Te),Ke=Math.min(Ke,(Q.start+Q.count)*Te)),ue!==null?(Ge=Math.max(Ge,0),Ke=Math.min(Ke,ue.count)):be!=null&&(Ge=Math.max(Ge,0),Ke=Math.min(Ke,be.count));let lt=Ke-Ge;if(lt<0||lt===1/0)return;oe.setup(I,z,pe,k,ue);let et,Qe=fe;if(ue!==null&&(et=A.get(ue),Qe=Ee,Qe.setIndex(et)),I.isMesh)z.wireframe===!0?(xe.setLineWidth(z.wireframeLinewidth*St()),Qe.setMode(T.LINES)):Qe.setMode(T.TRIANGLES);else if(I.isLine){let we=z.linewidth;we===void 0&&(we=1),xe.setLineWidth(we*St()),I.isLineSegments?Qe.setMode(T.LINES):I.isLineLoop?Qe.setMode(T.LINE_LOOP):Qe.setMode(T.LINE_STRIP)}else I.isPoints?Qe.setMode(T.POINTS):I.isSprite&&Qe.setMode(T.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ii("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))Qe.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let we=I._multiDrawStarts,rt=I._multiDrawCounts,Ye=I._multiDrawCount,It=ue?A.get(ue).bytesPerElement:1,xi=ge.get(z).currentProgram.getUniforms();for(let Ut=0;Ut<Ye;Ut++)xi.setValue(T,"_gl_DrawID",Ut),Qe.render(we[Ut]/It,rt[Ut])}else if(I.isInstancedMesh)Qe.renderInstances(Ge,lt,I.count);else if(k.isInstancedBufferGeometry){let we=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,rt=Math.min(k.instanceCount,we);Qe.renderInstances(Ge,lt,rt)}else Qe.render(Ge,lt)};function $e(y,L,k){y.transparent===!0&&y.side===ln&&y.forceSinglePass===!1?(y.side=Ct,y.needsUpdate=!0,Nr(y,L,k),y.side=Sn,y.needsUpdate=!0,Nr(y,L,k),y.side=ln):Nr(y,L,k)}this.compile=function(y,L,k=null){k===null&&(k=y),c=Me.get(k),c.init(L),b.push(c),k.traverseVisible(function(I){I.isLight&&I.layers.test(L.layers)&&(c.pushLight(I),I.castShadow&&c.pushShadow(I))}),y!==k&&y.traverseVisible(function(I){I.isLight&&I.layers.test(L.layers)&&(c.pushLight(I),I.castShadow&&c.pushShadow(I))}),c.setupLights();let z=new Set;return y.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let Q=I.material;if(Q)if(Array.isArray(Q))for(let le=0;le<Q.length;le++){let pe=Q[le];$e(pe,k,I),z.add(pe)}else $e(Q,k,I),z.add(Q)}),c=b.pop(),z},this.compileAsync=function(y,L,k=null){let z=this.compile(y,L,k);return new Promise(I=>{function Q(){if(z.forEach(function(le){ge.get(le).currentProgram.isReady()&&z.delete(le)}),z.size===0){I(y);return}setTimeout(Q,10)}Ie.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ze=null;function hn(y){Ze&&Ze(y)}function nn(){Xn.stop()}function yl(){Xn.start()}let Xn=new cc;Xn.setAnimationLoop(hn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(y){Ze=y,te.setAnimationLoop(y),y===null?Xn.stop():Xn.start()},te.addEventListener("sessionstart",nn),te.addEventListener("sessionend",yl),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(L),L=te.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,L,B),c=Me.get(y,b.length),c.init(L),b.push(c),J.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ze.setFromProjectionMatrix(J,Kt,L.reversedDepth),Y=this.localClippingEnabled,We=ie.init(this.clippingPlanes,Y),m=G.get(y,w.length),m.init(),w.push(m),te.enabled===!0&&te.isPresenting===!0){let Q=M.xr.getDepthSensingMesh();Q!==null&&ka(Q,L,-1/0,M.sortObjects)}ka(y,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(se,ce),Xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Xe&&Se.addToRenderList(m,y),this.info.render.frame++,We===!0&&ie.beginShadows();let k=c.state.shadowsArray;ye.render(k,y,L),We===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,I=m.transmissive;if(c.setupLights(),L.isArrayCamera){let Q=L.cameras;if(I.length>0)for(let le=0,pe=Q.length;le<pe;le++){let ue=Q[le];Sl(z,I,y,ue)}Xe&&Se.render(y);for(let le=0,pe=Q.length;le<pe;le++){let ue=Q[le];vl(m,y,ue,ue.viewport)}}else I.length>0&&Sl(z,I,y,L),Xe&&Se.render(y),vl(m,y,L);B!==null&&R===0&&(Ne.updateMultisampleRenderTarget(B),Ne.updateRenderTargetMipmap(B)),y.isScene===!0&&y.onAfterRender(M,y,L),oe.resetDefaultState(),S=-1,_=null,b.pop(),b.length>0?(c=b[b.length-1],We===!0&&ie.setGlobalState(M.clippingPlanes,c.state.camera)):c=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ka(y,L,k,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)k=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)c.pushLight(y),y.castShadow&&c.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ze.intersectsSprite(y)){z&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(J);let le=N.update(y),pe=y.material;pe.visible&&m.push(y,le,pe,k,Pe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ze.intersectsObject(y))){let le=N.update(y),pe=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Pe.copy(le.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(J)),Array.isArray(pe)){let ue=le.groups;for(let Te=0,Re=ue.length;Te<Re;Te++){let be=ue[Te],Ge=pe[be.materialIndex];Ge&&Ge.visible&&m.push(y,le,Ge,k,Pe.z,be)}}else pe.visible&&m.push(y,le,pe,k,Pe.z,null)}}let Q=y.children;for(let le=0,pe=Q.length;le<pe;le++)ka(Q[le],L,k,z)}function vl(y,L,k,z){let I=y.opaque,Q=y.transmissive,le=y.transparent;c.setupLightsView(k),We===!0&&ie.setGlobalState(M.clippingPlanes,k),z&&xe.viewport(P.copy(z)),I.length>0&&Br(I,L,k),Q.length>0&&Br(Q,L,k),le.length>0&&Br(le,L,k),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Sl(y,L,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[z.id]===void 0&&(c.state.transmissionRenderTarget[z.id]=new sn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?Vi:en,minFilter:kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let Q=c.state.transmissionRenderTarget[z.id],le=z.viewport||P;Q.setSize(le.z*M.transmissionResolutionScale,le.w*M.transmissionResolutionScale);let pe=M.getRenderTarget(),ue=M.getActiveCubeFace(),Te=M.getActiveMipmapLevel();M.setRenderTarget(Q),M.getClearColor(H),W=M.getClearAlpha(),W<1&&M.setClearColor(16777215,.5),M.clear(),Xe&&Se.render(k);let Re=M.toneMapping;M.toneMapping=An;let be=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),c.setupLightsView(z),We===!0&&ie.setGlobalState(M.clippingPlanes,z),Br(y,k,z),Ne.updateMultisampleRenderTarget(Q),Ne.updateRenderTargetMipmap(Q),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ke=0,lt=L.length;Ke<lt;Ke++){let et=L[Ke],Qe=et.object,we=et.geometry,rt=et.material,Ye=et.group;if(rt.side===ln&&Qe.layers.test(z.layers)){let It=rt.side;rt.side=Ct,rt.needsUpdate=!0,_l(Qe,k,z,we,rt,Ye),rt.side=It,rt.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ne.updateMultisampleRenderTarget(Q),Ne.updateRenderTargetMipmap(Q))}M.setRenderTarget(pe,ue,Te),M.setClearColor(H,W),be!==void 0&&(z.viewport=be),M.toneMapping=Re}function Br(y,L,k){let z=L.isScene===!0?L.overrideMaterial:null;for(let I=0,Q=y.length;I<Q;I++){let le=y[I],pe=le.object,ue=le.geometry,Te=le.group,Re=le.material;Re.allowOverride===!0&&z!==null&&(Re=z),pe.layers.test(k.layers)&&_l(pe,L,k,ue,Re,Te)}}function _l(y,L,k,z,I,Q){y.onBeforeRender(M,L,k,z,I,Q),y.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),I.onBeforeRender(M,L,k,z,y,Q),I.transparent===!0&&I.side===ln&&I.forceSinglePass===!1?(I.side=Ct,I.needsUpdate=!0,M.renderBufferDirect(k,L,z,I,y,Q),I.side=Sn,I.needsUpdate=!0,M.renderBufferDirect(k,L,z,I,y,Q),I.side=ln):M.renderBufferDirect(k,L,z,I,y,Q),y.onAfterRender(M,L,k,z,I,Q)}function Nr(y,L,k){L.isScene!==!0&&(L=Ae);let z=ge.get(y),I=c.state.lights,Q=c.state.shadowsArray,le=I.state.version,pe=X.getParameters(y,I.state,Q,L,k),ue=X.getProgramCacheKey(pe),Te=z.programs;z.environment=y.isMeshStandardMaterial?L.environment:null,z.fog=L.fog,z.envMap=(y.isMeshStandardMaterial?ct:mt).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Te===void 0&&(y.addEventListener("dispose",Z),Te=new Map,z.programs=Te);let Re=Te.get(ue);if(Re!==void 0){if(z.currentProgram===Re&&z.lightsStateVersion===le)return Al(y,pe),Re}else pe.uniforms=X.getUniforms(y),y.onBeforeCompile(pe,M),Re=X.acquireProgram(pe,ue),Te.set(ue,Re),z.uniforms=pe.uniforms;let be=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(be.clippingPlanes=ie.uniform),Al(y,pe),z.needsLights=Nc(y),z.lightsStateVersion=le,z.needsLights&&(be.ambientLightColor.value=I.state.ambient,be.lightProbe.value=I.state.probe,be.directionalLights.value=I.state.directional,be.directionalLightShadows.value=I.state.directionalShadow,be.spotLights.value=I.state.spot,be.spotLightShadows.value=I.state.spotShadow,be.rectAreaLights.value=I.state.rectArea,be.ltc_1.value=I.state.rectAreaLTC1,be.ltc_2.value=I.state.rectAreaLTC2,be.pointLights.value=I.state.point,be.pointLightShadows.value=I.state.pointShadow,be.hemisphereLights.value=I.state.hemi,be.directionalShadowMap.value=I.state.directionalShadowMap,be.directionalShadowMatrix.value=I.state.directionalShadowMatrix,be.spotShadowMap.value=I.state.spotShadowMap,be.spotLightMatrix.value=I.state.spotLightMatrix,be.spotLightMap.value=I.state.spotLightMap,be.pointShadowMap.value=I.state.pointShadowMap,be.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Re,z.uniformsList=null,Re}function Ml(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=Yi.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Al(y,L){let k=ge.get(y);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function Fc(y,L,k,z,I){L.isScene!==!0&&(L=Ae),Ne.resetTextureUnits();let Q=L.fog,le=z.isMeshStandardMaterial?L.environment:null,pe=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ti,ue=(z.isMeshStandardMaterial?ct:mt).get(z.envMap||le),Te=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Re=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!k.morphAttributes.position,Ge=!!k.morphAttributes.normal,Ke=!!k.morphAttributes.color,lt=An;z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(lt=M.toneMapping);let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Qe=et!==void 0?et.length:0,we=ge.get(z),rt=c.state.lights;if(We===!0&&(Y===!0||y!==_)){let Tt=y===_&&z.id===S;ie.setState(z,y,Tt)}let Ye=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==rt.state.version||we.outputColorSpace!==pe||I.isBatchedMesh&&we.batching===!1||!I.isBatchedMesh&&we.batching===!0||I.isBatchedMesh&&we.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&we.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&we.instancing===!1||!I.isInstancedMesh&&we.instancing===!0||I.isSkinnedMesh&&we.skinning===!1||!I.isSkinnedMesh&&we.skinning===!0||I.isInstancedMesh&&we.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&we.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&we.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&we.instancingMorph===!1&&I.morphTexture!==null||we.envMap!==ue||z.fog===!0&&we.fog!==Q||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ie.numPlanes||we.numIntersection!==ie.numIntersection)||we.vertexAlphas!==Te||we.vertexTangents!==Re||we.morphTargets!==be||we.morphNormals!==Ge||we.morphColors!==Ke||we.toneMapping!==lt||we.morphTargetsCount!==Qe)&&(Ye=!0):(Ye=!0,we.__version=z.version);let It=we.currentProgram;Ye===!0&&(It=Nr(z,L,I));let xi=!1,Ut=!1,Qi=!1,st=It.getUniforms(),zt=we.uniforms;if(xe.useProgram(It.program)&&(xi=!0,Ut=!0,Qi=!0),z.id!==S&&(S=z.id,Ut=!0),xi||_!==y){xe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),st.setValue(T,"projectionMatrix",y.projectionMatrix),st.setValue(T,"viewMatrix",y.matrixWorldInverse);let Rt=st.map.cameraPosition;Rt!==void 0&&Rt.setValue(T,de.setFromMatrixPosition(y.matrixWorld)),Ce.logarithmicDepthBuffer&&st.setValue(T,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&st.setValue(T,"isOrthographic",y.isOrthographicCamera===!0),_!==y&&(_=y,Ut=!0,Qi=!0)}if(I.isSkinnedMesh){st.setOptional(T,I,"bindMatrix"),st.setOptional(T,I,"bindMatrixInverse");let Tt=I.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),st.setValue(T,"boneTexture",Tt.boneTexture,Ne))}I.isBatchedMesh&&(st.setOptional(T,I,"batchingTexture"),st.setValue(T,"batchingTexture",I._matricesTexture,Ne),st.setOptional(T,I,"batchingIdTexture"),st.setValue(T,"batchingIdTexture",I._indirectTexture,Ne),st.setOptional(T,I,"batchingColorTexture"),I._colorsTexture!==null&&st.setValue(T,"batchingColorTexture",I._colorsTexture,Ne));let Vt=k.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&ee.update(I,k,It),(Ut||we.receiveShadow!==I.receiveShadow)&&(we.receiveShadow=I.receiveShadow,st.setValue(T,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(zt.envMap.value=ue,zt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&L.environment!==null&&(zt.envMapIntensity.value=L.environmentIntensity),Ut&&(st.setValue(T,"toneMappingExposure",M.toneMappingExposure),we.needsLights&&Bc(zt,Qi),Q&&z.fog===!0&&K.refreshFogUniforms(zt,Q),K.refreshMaterialUniforms(zt,z,V,ne,c.state.transmissionRenderTarget[y.id]),Yi.upload(T,Ml(we),zt,Ne)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Yi.upload(T,Ml(we),zt,Ne),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&st.setValue(T,"center",I.center),st.setValue(T,"modelViewMatrix",I.modelViewMatrix),st.setValue(T,"normalMatrix",I.normalMatrix),st.setValue(T,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Tt=z.uniformsGroups;for(let Rt=0,za=Tt.length;Rt<za;Rt++){let qn=Tt[Rt];Be.update(qn,It),Be.bind(qn,It)}}return It}function Bc(y,L){y.ambientLightColor.needsUpdate=L,y.lightProbe.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function Nc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(y,L,k){let z=ge.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ge.get(y.texture).__webglTexture=L,ge.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let k=ge.get(y);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0};let Oc=T.createFramebuffer();this.setRenderTarget=function(y,L=0,k=0){B=y,C=L,R=k;let z=!0,I=null,Q=!1,le=!1;if(y){let ue=ge.get(y);if(ue.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(ue.__webglFramebuffer===void 0)Ne.setupRenderTarget(y);else if(ue.__hasExternalTextures)Ne.rebindTextures(y,ge.get(y.texture).__webglTexture,ge.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let be=y.depthTexture;if(ue.__boundDepthTexture!==be){if(be!==null&&ge.has(be)&&(y.width!==be.image.width||y.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(y)}}let Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(le=!0);let Re=ge.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Re[L])?I=Re[L][k]:I=Re[L],Q=!0):y.samples>0&&Ne.useMultisampledRTT(y)===!1?I=ge.get(y).__webglMultisampledFramebuffer:Array.isArray(Re)?I=Re[k]:I=Re,P.copy(y.viewport),F.copy(y.scissor),O=y.scissorTest}else P.copy($).multiplyScalar(V).floor(),F.copy(ve).multiplyScalar(V).floor(),O=ke;if(k!==0&&(I=Oc),xe.bindFramebuffer(T.FRAMEBUFFER,I)&&z&&xe.drawBuffers(y,I),xe.viewport(P),xe.scissor(F),xe.setScissorTest(O),Q){let ue=ge.get(y.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,k)}else if(le){let ue=L;for(let Te=0;Te<y.textures.length;Te++){let Re=ge.get(y.textures[Te]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Te,Re.__webglTexture,k,ue)}}else if(y!==null&&k!==0){let ue=ge.get(y.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,ue.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(y,L,k,z,I,Q,le,pe=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){xe.bindFramebuffer(T.FRAMEBUFFER,ue);try{let Te=y.textures[pe],Re=Te.format,be=Te.type;if(!Ce.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&k>=0&&k<=y.height-I&&(y.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe),T.readPixels(L,k,z,I,_e.convert(Re),_e.convert(be),Q))}finally{let Te=B!==null?ge.get(B).__webglFramebuffer:null;xe.bindFramebuffer(T.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,L,k,z,I,Q,le,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ge.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(L>=0&&L<=y.width-z&&k>=0&&k<=y.height-I){xe.bindFramebuffer(T.FRAMEBUFFER,ue);let Te=y.textures[pe],Re=Te.format,be=Te.type;if(!Ce.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ge),T.bufferData(T.PIXEL_PACK_BUFFER,Q.byteLength,T.STREAM_READ),y.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+pe),T.readPixels(L,k,z,I,_e.convert(Re),_e.convert(be),0);let Ke=B!==null?ge.get(B).__webglFramebuffer:null;xe.bindFramebuffer(T.FRAMEBUFFER,Ke);let lt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Nf(T,lt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ge),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Q),T.deleteBuffer(Ge),T.deleteSync(lt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,k=0){let z=Math.pow(2,-k),I=Math.floor(y.image.width*z),Q=Math.floor(y.image.height*z),le=L!==null?L.x:0,pe=L!==null?L.y:0;Ne.setTexture2D(y,0),T.copyTexSubImage2D(T.TEXTURE_2D,k,0,0,le,pe,I,Q),xe.unbindTexture()};let kc=T.createFramebuffer(),zc=T.createFramebuffer();this.copyTextureToTexture=function(y,L,k=null,z=null,I=0,Q=null){Q===null&&(I!==0?(Ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=I,I=0):Q=0);let le,pe,ue,Te,Re,be,Ge,Ke,lt,et=y.isCompressedTexture?y.mipmaps[Q]:y.image;if(k!==null)le=k.max.x-k.min.x,pe=k.max.y-k.min.y,ue=k.isBox3?k.max.z-k.min.z:1,Te=k.min.x,Re=k.min.y,be=k.isBox3?k.min.z:0;else{let Vt=Math.pow(2,-I);le=Math.floor(et.width*Vt),pe=Math.floor(et.height*Vt),y.isDataArrayTexture?ue=et.depth:y.isData3DTexture?ue=Math.floor(et.depth*Vt):ue=1,Te=0,Re=0,be=0}z!==null?(Ge=z.x,Ke=z.y,lt=z.z):(Ge=0,Ke=0,lt=0);let Qe=_e.convert(L.format),we=_e.convert(L.type),rt;L.isData3DTexture?(Ne.setTexture3D(L,0),rt=T.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ne.setTexture2DArray(L,0),rt=T.TEXTURE_2D_ARRAY):(Ne.setTexture2D(L,0),rt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,L.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,L.unpackAlignment);let Ye=T.getParameter(T.UNPACK_ROW_LENGTH),It=T.getParameter(T.UNPACK_IMAGE_HEIGHT),xi=T.getParameter(T.UNPACK_SKIP_PIXELS),Ut=T.getParameter(T.UNPACK_SKIP_ROWS),Qi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,et.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,et.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Te),T.pixelStorei(T.UNPACK_SKIP_ROWS,Re),T.pixelStorei(T.UNPACK_SKIP_IMAGES,be);let st=y.isDataArrayTexture||y.isData3DTexture,zt=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Vt=ge.get(y),Tt=ge.get(L),Rt=ge.get(Vt.__renderTarget),za=ge.get(Tt.__renderTarget);xe.bindFramebuffer(T.READ_FRAMEBUFFER,Rt.__webglFramebuffer),xe.bindFramebuffer(T.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let qn=0;qn<ue;qn++)st&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ge.get(y).__webglTexture,I,be+qn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ge.get(L).__webglTexture,Q,lt+qn)),T.blitFramebuffer(Te,Re,le,pe,Ge,Ke,le,pe,T.DEPTH_BUFFER_BIT,T.NEAREST);xe.bindFramebuffer(T.READ_FRAMEBUFFER,null),xe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(I!==0||y.isRenderTargetTexture||ge.has(y)){let Vt=ge.get(y),Tt=ge.get(L);xe.bindFramebuffer(T.READ_FRAMEBUFFER,kc),xe.bindFramebuffer(T.DRAW_FRAMEBUFFER,zc);for(let Rt=0;Rt<ue;Rt++)st?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Vt.__webglTexture,I,be+Rt):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Vt.__webglTexture,I),zt?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Tt.__webglTexture,Q,lt+Rt):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Tt.__webglTexture,Q),I!==0?T.blitFramebuffer(Te,Re,le,pe,Ge,Ke,le,pe,T.COLOR_BUFFER_BIT,T.NEAREST):zt?T.copyTexSubImage3D(rt,Q,Ge,Ke,lt+Rt,Te,Re,le,pe):T.copyTexSubImage2D(rt,Q,Ge,Ke,Te,Re,le,pe);xe.bindFramebuffer(T.READ_FRAMEBUFFER,null),xe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else zt?y.isDataTexture||y.isData3DTexture?T.texSubImage3D(rt,Q,Ge,Ke,lt,le,pe,ue,Qe,we,et.data):L.isCompressedArrayTexture?T.compressedTexSubImage3D(rt,Q,Ge,Ke,lt,le,pe,ue,Qe,et.data):T.texSubImage3D(rt,Q,Ge,Ke,lt,le,pe,ue,Qe,we,et):y.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Q,Ge,Ke,le,pe,Qe,we,et.data):y.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Q,Ge,Ke,et.width,et.height,Qe,et.data):T.texSubImage2D(T.TEXTURE_2D,Q,Ge,Ke,le,pe,Qe,we,et);T.pixelStorei(T.UNPACK_ROW_LENGTH,Ye),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,It),T.pixelStorei(T.UNPACK_SKIP_PIXELS,xi),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ut),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Qi),Q===0&&L.generateMipmaps&&T.generateMipmap(rt),xe.unbindTexture()},this.initRenderTarget=function(y){ge.get(y).__webglFramebuffer===void 0&&Ne.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ne.setTextureCube(y,0):y.isData3DTexture?Ne.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ne.setTexture2DArray(y,0):Ne.setTexture2D(y,0),xe.unbindTexture()},this.resetState=function(){C=0,R=0,B=null,xe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var xc={type:"change"},sl={type:"start"},yc={type:"end"},Ea=new ii,gc=new Gt,fx=Math.cos(70*Ir.DEG2RAD),pt=new U,Lt=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rl=1e-6,Ca=class extends Tr{constructor(e,t=null){super(e,t),this.state=je.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Nn.ROTATE,MIDDLE:Nn.DOLLY,RIGHT:Nn.PAN},this.touches={ONE:On.ROTATE,TWO:On.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Xt,this._lastTargetPosition=new U,this._quat=new Xt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ki,this._sphericalDelta=new ki,this._scale=1,this._panOffset=new U,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new U,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ux.bind(this),this._onPointerDown=cx.bind(this),this._onPointerUp=dx.bind(this),this._onContextMenu=vx.bind(this),this._onMouseWheel=mx.bind(this),this._onKeyDown=xx.bind(this),this._onTouchStart=gx.bind(this),this._onTouchMove=yx.bind(this),this._onMouseDown=hx.bind(this),this._onMouseMove=px.bind(this),this._interceptControlDown=Sx.bind(this),this._interceptControlUp=_x.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xc),this.update(),this.state=je.NONE}update(e=null){let t=this.object.position;pt.copy(t).sub(this.target),pt.applyQuaternion(this._quat),this._spherical.setFromVector3(pt),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Lt:n>Math.PI&&(n-=Lt),r<-Math.PI?r+=Lt:r>Math.PI&&(r-=Lt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(pt.setFromSpherical(this._spherical),pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=pt.length();a=this._clampDistance(o*this._scale);let f=o-a;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),s=!!f}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=f!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ea.origin.copy(this.object.position),Ea.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ea.direction))<fx?this.object.lookAt(this.target):(gc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ea.intersectPlane(gc,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rl||this._lastTargetPosition.distanceToSquared(this.target)>rl?(this.dispatchEvent(xc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Lt/60*this.autoRotateSpeed*e:Lt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pt.setFromMatrixColumn(t,0),pt.multiplyScalar(-e),this._panOffset.add(pt)}_panUp(e,t){this.screenSpacePanning===!0?pt.setFromMatrixColumn(t,1):(pt.setFromMatrixColumn(t,0),pt.crossVectors(this.object.up,pt)),pt.multiplyScalar(e),this._panOffset.add(pt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;pt.copy(r).sub(this.target);let s=pt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Lt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Lt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Lt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Lt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Lt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Lt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Lt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Lt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function cx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ux(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yc),this.state=je.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function hx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Nn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=je.DOLLY;break;case Nn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=je.ROTATE}break;case Nn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(sl)}function px(i){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function mx(i){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(i.preventDefault(),this.dispatchEvent(sl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yc))}function xx(i){this.enabled!==!1&&this._handleKeyDown(i)}function gx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case On.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=je.TOUCH_ROTATE;break;case On.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case On.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=je.TOUCH_DOLLY_PAN;break;case On.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(sl)}function yx(i){switch(this._trackPointer(i),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=je.NONE}}function vx(i){this.enabled!==!1&&i.preventDefault()}function Sx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _x(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ra=class{parse(e,t={}){t=Object.assign({binary:!1},t);let n=t.binary,r=[],s=0;e.traverse(function(c){if(c.isMesh){let w=c.geometry,b=w.index,M=w.getAttribute("position");s+=b!==null?b.count/3:M.count/3,r.push({object3d:c,geometry:w})}});let a,o=80;if(n===!0){let c=s*2+s*3*4*4+80+4,w=new ArrayBuffer(c);a=new DataView(w),a.setUint32(o,s,!0),o+=4}else a="",a+=`solid exported
`;let f=new U,l=new U,u=new U,d=new U,h=new U,p=new U;for(let c=0,w=r.length;c<w;c++){let b=r[c].object3d,M=r[c].geometry,E=M.index,C=M.getAttribute("position");if(E!==null)for(let R=0;R<E.count;R+=3){let B=E.getX(R+0),S=E.getX(R+1),_=E.getX(R+2);g(B,S,_,C,b)}else for(let R=0;R<C.count;R+=3){let B=R+0,S=R+1,_=R+2;g(B,S,_,C,b)}}return n===!1&&(a+=`endsolid exported
`),a;function g(c,w,b,M,E){f.fromBufferAttribute(M,c),l.fromBufferAttribute(M,w),u.fromBufferAttribute(M,b),E.isSkinnedMesh===!0&&(E.applyBoneTransform(c,f),E.applyBoneTransform(w,l),E.applyBoneTransform(b,u)),f.applyMatrix4(E.matrixWorld),l.applyMatrix4(E.matrixWorld),u.applyMatrix4(E.matrixWorld),v(f,l,u),m(f),m(l),m(u),n===!0?(a.setUint16(o,0,!0),o+=2):(a+=`		endloop
`,a+=`	endfacet
`)}function v(c,w,b){d.subVectors(b,w),h.subVectors(c,w),d.cross(h).normalize(),p.copy(d).normalize(),n===!0?(a.setFloat32(o,p.x,!0),o+=4,a.setFloat32(o,p.y,!0),o+=4,a.setFloat32(o,p.z,!0),o+=4):(a+="	facet normal "+p.x+" "+p.y+" "+p.z+`
`,a+=`		outer loop
`)}function m(c){n===!0?(a.setFloat32(o,c.x,!0),o+=4,a.setFloat32(o,c.y,!0),o+=4,a.setFloat32(o,c.z,!0),o+=4):a+="			vertex "+c.x+" "+c.y+" "+c.z+`
`}}};var Fr=[["path",{d:"M12 14v2"}],["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M12 8v2"}],["path",{d:"M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"}],["path",{d:"M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z"}]];var al=[["path",{d:"m6 9 6 6 6-6"}]];var ol=[["rect",{width:"12",height:"12",x:"2",y:"10",rx:"2",ry:"2"}],["path",{d:"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6"}],["path",{d:"M6 18h.01"}],["path",{d:"M10 14h.01"}],["path",{d:"M15 6h.01"}],["path",{d:"M18 9h.01"}]];var ll=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var fl=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];var Pa=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var cl=[["path",{d:"M5 12h14"}]];var ul=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var dl=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var hl=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var mi=25.4,_c=12.55,Da=Math.tan(55*Math.PI/180),wn=_c-2/Da,pl=wn+.2,vc=12.25,un={cobble:"Cobblestone",dungeon:"Dungeon stone",cave:"Rough stone",grass:"Grass",squares:"Square tiles",flat:"Smooth"},Mc={pillar:"Raw stone",slim:"Slim",curved:"Curved",limestone:"Limestone",weathered:"Weathered"};function Ki(i,e,t){let n=Math.imul(i,1597334677)^Math.imul(e,3812015801)^Math.imul(t,95828257);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}var Vn=(i,e,t)=>i+(e-i)*t,Sc=i=>i*i*(3-2*i);function Ji(i,e,t){let n=Math.floor(i),r=Math.floor(e),s=Sc(i-n),a=Sc(e-r);return Vn(Vn(Ki(n,r,t),Ki(n+1,r,t),s),Vn(Ki(n,r+1,t),Ki(n+1,r+1,t),s),a)}function Mx(i,e,t,n){if(i==="flat")return 0;if(i==="squares")return Math.max(0,.45-1.42*Math.min(Math.abs(e-wn),Math.abs(t-wn)));let r=Ji(e*2.7,t*2.7,n),s=Ji(e*.73,t*.73,n+1),a=Ji(e*.23,t*.23,n+3);if(i==="grass")return .58*Ji(e*2.4+t*.8,t*1.12,n+2)+r*.29+a*.34;if(i==="cave")return .8*a+.37*s+.15*r+.36*Math.abs(2*Ji(e*.36,t*.31,n+7)-1);let o=i==="dungeon",f=o?3:6,l=o?3:4,u=e+(.4*s+.48*a-.44),d=t+.32*Ji(e*.6,t*.6,n+6)+.48*a-.4,h=2*wn/f,p=2*wn/l,g=Math.min(f-1,Math.max(0,Math.floor(d/h))),v=0,m=2*wn,c=0;for(;c<l;c++){let C=(c+1-g%2*.5+(Ki(c,g,n)-.5)*.49)*p;if(C>u){m=Math.min(m,C);break}v=C}let w=Math.max(0,Math.min(u-v,m-u)),b=Math.max(0,Math.min(d-g*h,(g+1)*h-d)),M=o?.45:.92,E=Math.min(w,b)>=M?Math.min(w,b):M-Math.hypot(Math.max(0,M-w),Math.max(0,M-b));return .27*Ki(c,g,n+2)+.18*s+.12*r+.15*a+.92*Math.exp(-Math.max(0,E)*(o?3.7:2.55))}function Ac({type:i,width:e,depth:t,back:n,seed:r,straight:s}){let a=[],o=[],f=[];function l(p,g,v,m=1){return a.push(p,g,v),o.push(m,m,m),a.length/3-1}function u(p,g,v,m,c=!1){c?f.push(p,v,g,p,m,v):f.push(p,g,v,p,v,m)}let d=i==="plate";for(let p=0;p<t;p++)for(let g=0;g<e;g++){let w=function(S,_,P=!1){let F=c.map(O=>P&&!O?mi/2:S);return[[-F[3],-F[0]],[F[1],-F[0]],[F[1],F[2]],[-F[3],F[2]]].map(([O,H])=>l(v+O,m+H,_))},b=function(S,_,P=!1){for(let F=0;F<4;F++){let O=(F+1)%4;(!P||c[F])&&u(S[F],S[O],_[O],_[F])}},v=(g+.5)*mi,m=(p+.5)*mi,c=[p===0,g===e-1,p===t-1,g===0];if(d){let S=s+(vc-pl)*Da,_=w(mi/2,0),P=w(mi/2,S),F=w(vc,S),O=w(pl,s),H=w(pl,0);b(_,P,!0),b(P,F),b(F,O),b(O,H),b(H,_);continue}let M=i==="flat"&&n==="flat"?1:116,E=c.map(S=>S?_c:mi/2),C=[[-E[3],-E[0]],[E[1],-E[0]],[E[1],E[2]],[-E[3],E[2]]],R=[],B=[];for(let S=0;S<4;S++){let _=C[S],P=C[(S+1)%4];for(let F=0;F<M;F++){let O=v+Vn(_[0],P[0],F/M),H=m+Vn(_[1],P[1],F/M);R.push(l(O,H,2)),B.push(l(O,H,5))}}for(let S=0;S<R.length;S++)if(c[Math.floor(S/M)]){let _=(S+1)%R.length;u(R[S],R[_],B[_],B[S])}for(let S of[!1,!0]){let _=S?n:i,P=S?R:B,F=2*wn/M,O=M+1,H=a.length/3,W=new Float64Array(O*O);for(let $=0;$<=M;$++)for(let ve=0;ve<=M;ve++)W[$*O+ve]=Mx(_,ve*F,$*F,r+31*g+421*p);for(let $=O;$<W.length;$++)W[$]=Math.max(W[$],W[$-O]-F*(Da-.01));for(let $=W.length-O-1;$>=0;$--)W[$]=Math.max(W[$],W[$+O]-F*(Da-.01));let q=W.reduce(($,ve)=>Math.min($,ve));for(let $=0;$<=M;$++)for(let ve=0;ve<=M;ve++){let ke=W[$*O+ve]-q,ze=l(v-wn+ve*F,m-wn+$*F,S?ke:7-ke,Math.max(.32,1-.48*ke*ke));ve&&$&&u(ze-O-1,ze-O,ze,ze-1,S)}let ne=[H,H+M,H+O*O-1,H+M*O],V=[];for(let $=0;$<4;$++){let ve=[1,O,-1,-O][$];for(let ke=0;ke<M;ke++)V.push(ne[$]+ke*ve)}let se=V,ce=_==="flat"?1:8;for(let $=1;$<=ce;$++){let ve=$/ce,ke=$===ce?P:V.map((ze,We)=>{let Y=3*ze,J=3*P[We],de=Math.max(2*ve,W[ze-H]-q);return l(Vn(a[Y],a[J],ve),Vn(a[Y+1],a[J+1],ve),S?de:7-de,Vn(o[Y],1,ve))});for(let ze=0;ze<V.length;ze++){let We=(ze+1)%V.length;u(ke[ze],ke[We],se[We],se[ze],S)}se=ke}}}let h=new Ot;return h.setAttribute("position",new gt(a,3)),h.setAttribute("color",new gt(o,3)),h.setIndex(f),h}var ml=new Map;async function bc({type:i,style:e,rise:t}){let n=i==="pillar"?e:i;if(!ml.has(n)){let d=await fetch("./models/"+n+".bin");if(!d.ok)throw Error("Missing model");let h=await new Response(d.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();ml.set(n,h)}let r=ml.get(n),s=new Uint32Array(r,0,1)[0],a=new Float32Array(r,4,s*3).slice(),o=i==="pillar"?4:7,f={pillar:40.45,stalagmite:36,stairs:51.45,ladder:51.45}[i],l=i==="stalagmite"?t-36:(t-1.75)*mi;for(let d=2;d<a.length;d+=3)a[d]+=l*Math.max(0,Math.min(1,(a[d]-o)/(f-o)));let u=new Ot;return u.setAttribute("position",new At(a,3)),u.setIndex(new At(new Uint16Array(r,4+s*12),1)),u}var wc={cobble:"data:image/png;base64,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",dungeon:"data:image/png;base64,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",grass:"data:image/png;base64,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",cave:"data:image/png;base64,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",squares:"data:image/png;base64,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",flat:"data:image/png;base64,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",plate:"data:image/png;base64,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",pillar:"data:image/png;base64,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",stairs:"data:image/png;base64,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",ladder:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAYAAAA4qEECAAAdCUlEQVR4nO1dC1RU17ne5zFPhpmBgSEOKGAA5SFFfFWJr0Q0RI2PCMal1WgqiQ9UFCQkGqS6Gk3SmqQaE9Pe3tt77W2ltU21Nl6jCYlRUTE+AAEV5CUP5T3DzHDmnHPXd5yTS23Sdq0rw6Rmr6XAMHPOzLf//f3f/9gbQr4bHhkU+ZaN1NRURv6+oKBAIISIA/uO/sWGKIpUX5C/beNbZ9Hr169PoWn6BZ7nP/Lz8/v3/Px8h/tzeLVlfxuAplJTU+mYmBhTfX19nk6nW61UKokgCMThcFQ3NjY+d+jQoc/z8vKo/Px8UIlXDpp4+fjkk0+YgoICPjk5ef78+fNXi6LItbW1uex2O/fII4+EjxgxQg1rjo2N9WqjYYl3D2rKlCnCzJkzg2mafv6pp55yDRkyhKmrq6OrqqpcGC0tLbMIIf9TWlrq1UB7tUWLokhTFCU8//zzMziOG3348GFKp9PRQ4cOJU6nkzAMwwYFBdVOnjyZtVgs3wH9/xgSeGFhYROjo6MFf39/8eTJk6S4uJi4XC6qu7ubNDY2VhYWFrpeeOEFLi8vDyvUKwH3dqBF/GcymQrr6+tpp9NJTZ06lQQGBhKe5+mysjKxs7Pzl1lZWW+uWrVqcH5+vguv+UeAQyZ6elK8cvblIYoiQ1EUX1FRscjPz+/XxcXFPDia53ly69YtUlJSIt6+fZvq7e0lSqXyrsFg2MKy7H/m5+f3yIDeF9T8jQx0P4cnDznQLEVRrmvXrr0fHByc3tjY6OI4ju3p6SGPPPII6ezsJFeuXHFVV1eLJSUlCoZhiF6vL/fz83vbbrf/x+7du+1fB/i6devWiqIYTAjZ9rOf/czpCR3uzUBToigSiqLEa9eunQkICPh+b28vX1tby3z66afEYrE4ExMTwdsau90O6+Y+/vhjqr6+nvXx8SH+/v4VarX6LZfLJQFOURSZNGnSI/Hx8fs0Gs1cXNvpdFZ0dnb+NCws7Oe4YX/qcK/maIqixKNHj+pZlh3KcRyCFLq1tZUHkLdv3z55+PDhhHPnzn1QXV3dExUVpVixYgX79NNPcyzLulpbW4d1dXXt43n+0rJly9KDg4M1c+fOPaxSqea2trZynZ2dDh8fn2HBwcHPAuCysjLqodTRBw8epNPS0niWZaOUSqXZ5XIJkHsdHR0iokKaps/l5ORUEkLSN2/e/HZYWFhGQEDAsqSkJDUUSkVFBVdZWUlbrdYoHx+f92fNmrVpwYIFj7S0tAinT59mu7q6GLVaLfT29mo3bdpk1ul0d5FPweQ+VNTxySefsFOnTnWdPXs2PSIi4n2bzcY7nU7m1KlT4tWrV4ndbr+r0Wje0+v17+Xn59/Ga/Ly8kZHR0fvjIyMfAIc3tHRIdy6dQvOlDabzcyIESOIn58fwYq4ePGicOHCBYphGNBKeHZ2dstDCbTodoTnz5/fGxQUtLqjo8OFAMXhcJDr168TgN3V1QU6afb19X1fpVK9LwO+Z8+ep2JiYjaEhYUl+/r6gmYEHx8foEhXVFRQWq2WVFZWumw2G4vkVFZWVkp/qw+vpQ5CiOSYFApFokajIRzHUR0dHcRoNJLRo0eL8fHx/Pnz5xHABPX09Lyq1WpffPnll9/TarXvrV279igh5OiePXueHD9+/Kbw8PBpmBw4zaioKNLW1ibSNM04nc42hmFexH1iYmIePtUhiqL0vn7961+bYmNjK4KCgvx7enqES5cu0bdv3yZjx44ljz76qJTBu3LlCodosaysTMGyLIIZWPgHGo1mb35+fhOuU1RU9CQCG19fX0yKGBoaSk6ePAnHeiU3N/d7fXAQHyrVkZaWhhyHyHFcqEaj8ed5XrTZbLBoHsHK8ePHPzh+/HhuVVXV3eHDhyt+8IMf4B8XExPTa7Vag9rb27e0trZezsrK2p6Xl2ceN27cR1qtVjVkyBAqODhY4m5cR6lUXsSk5uXloaDQrxbtlUCvXr1asrDAwMCROp0OAPDt7e0UJJ5b/xYsWrRo54kTJ+I+//zzHbW1tc0REREAW7l8+XJXQkJCL5QKx3Fb2tvbIe/eo2laR9M00Wg0FAIdl8sF+XgRExobG9vvRQOvBHrKlCnSB3c6naOVSiWFHAf4tbu7m75x44Z469atfRkZGWsOHTrUtmjRoq2XLl1KPHfu3ItFRUVfhoSEsIsWLVIuWLCACwkJ4SiKGmQwGF5QqVQsqEYQBCSjMGk8wzBXPPWZvNUZikj6KJXKOADc0tIipUXj4+OljB3Lso9SFLVn4sSJ65OTk7NycnL+RAh5Pz09/d+6u7sXJSYmboyNjf1eSEgIKS0tdZWUlFAmk4mBFbtcLrG7u5vhOM5qMplKcLPU1FThoQNavKdlhYyMDB3LsrHQvO3t7VIOGtoYJI3cRlVVFUCPdDgcH2ZmZp7w9/d/c+vWrR8RQn6Vnp7+u3Xr1uUGBgauHDt2bBAoA3kQ8LLD4RCxQiiKqtRoNN15eXlSzvthpA4K/w0aNCg6ICDAh+M4Abnn8vJyaF/y2GOPMU899RQ7efJkMnToUFd3d7fY2Nj4RGVl5V8yMzOPv/LKK0/u37+/Jy4ubmtPT09CVVXV20aj0XXnzh1ElhLQyPbRNF2WlpbW66kSmNdZdEFBgfTBjUZjrFarVcCCAVBTU5NYXV1N3bx587cRERFxo0ePjo2Li4PMcxUXFwuNjY1sVVXVtICAgGlZWVnHGYZ5Ozw8/M+EkNcKCwtfCAsLU9psNmT8pBCeoqgi3MdTJTCvA7rU/cEFQRhjMBhAGyICDK1WC6coLF26dAlUyL59+9aEhIRkREZGRg0fPhzPR0jdW1xczLa2tib7+PgkP/fcc0cIIdfNZrMaKwMTZrVaaUSXSqXyMu6D4sHDCDS1bds2Pj8/n+h0ugSEyuBih8NB2Ww2yaKXLVu2S6VSvbZq1ao9cIA7dux4YejQoXNDQ0OfSElJUU6dOhWBTe+XX37J0jQ9CxyP9gTQpCAIYldXF+1yuXrUavV1T0SE3go0ga7NyMjQUxQ11Gq1kubmZtpkMpHe3l5IPFGn021UKBRLsrKy9judzne2bNkCwPccOHDgKZvNtiE4ODh52rRpytjYWKG4uJizWq2MXq+XIkqr1SrY7XaGYZiKNWvWNN+5c4f2VC8I7W2pUUIICQoKijIajWaGYYSOjg4KMu2JJ54g0dHRkCR8R0eH2eFwoGxV+tJLL23fsGHDoMWLFx+dPn369Orq6pSGhoaPzWYzPX78eEVoaKh0TST+EX5D4tE0fdkdqHgsBcF6Iz8zDJMIh8VxHJY6gRMbPHgwWb58OX358mXkk11lZWUIYALNZvMWHx+flS+//PIHHR0de2fNmgWJ99Ht27efrKury2YYZiqSUe4Vga8iy7ISP3uyF8SrgJaHIAjfgyPs6uqS+PPmzZuQdvaEhITq0NDQmKioKPr69etCUVGR68KFC2g5CDKZTFsCAgLSc3Jy3rdare9ZLJaP5s6dq/rxj3/8uNPp5Nva2pi2tjbwNDT0BU86Qq8DOv//+DIRLQVdXV3IHQssy9Ld3d31SUlJsbt3754fFBSUFRYWNn727Nn0Y489Bh7nTp06RTU2Npr9/f23qtXq1atXr95lsVjCg4KCpIo5ZB3P85TL5UJqVHKEBQUFDx/Qoru6ceDAgYD6+vooAITQGRVvmqbFlpYW69tvv61fv379IULIoddeey1Vq9WuCw8P//6oUaMU48aNI9euXXOdOnUK+WaTIAivu1wuSYPbbDZGoVCA72mWZes3bNjQ7OkOVNabUqOEEL6hoSFEp9P5I4Jra2ujjEYjde3aNQA90uFwlOTm5u4RRfGD3NzcgntGWTD64sWLmRaLZWFiYiI7bNgw0Ax35swZOFFWoVCAy5HjAGfQNE1fBMhIjbobbh4uoGNiYiTH1NvbO8lsNovt7e18T08P+/jjj0udSSdOnEAyaLDdboeOXpObm7tXr9d/kJqaCr5d/Jvf/OYtQRDWDxo0aNHEiRMVqMpAYSC16naG0vc6nQ5AeyQ16pVAl7kdU09PzwREgQqFAoHKV5MQFhZGzpw5w12+fJm6c+fOkLa2tl1Go3F1bm7uuzRN//ezzz57nhCy5OzZs7s1Gs0mpVI5W6VS+TQ3N6MAizIWJhI1QY+lRr21lEWJoqjMyck5N2fOnHiEzMXFxZTBYEBU2D5y5Ehh8ODBpqamJsgy7tKlS6Surk6B6NFkMnVpNJrfUhS1+/XXX7+Gi73xxhu75s2bt7mmpgYJJaampoYSBMGq0+nCMjIyWvuz4u21Fi26P3RTU5OBYZhHkQ49f/48pVKpkMJgTp8+fbiysjJ31KhROSaTaVliYqIhIiICiSauvLycKi0t1RuNxpVqtRoR4wGe53c1NzcPRUR569YtKA2UxSiNRlN59+5dj6VGvQ7ogoICyRH+/ve/H2E2mzV+fn58XV0dYzabyZ07d8CtnXv37kUrwfrXXnvt7erq6jUGg+GHY8eO1Y8ePVoC/IsvvqBqamo0PM//sKOjY+HYsWMdyEMjt4HZAj8bDIay/Pz83oMHD3p805FXAF3qjtC6u7sTwsLC0J6LPDOJjIxkPvvsM1GpVK5dtWrVkI6Ojt25ubmFhJBN+/bt+1lxcfF6i8XyXFxcnBFV8Rs3bqAhEtfzpWnaF9EltDi6m1AhVyqVHk2Neh3QMn3s2LEjAQ0vJSUlUitBfHy81DGKxnOn0zlHq9XOWbVq1Z+6urrQD/05ISTz2LFj75w/fz5j8ODBK0aOHGkIDw9HN5IQGhpKAWSE3CqVioYe53neo6lRb0sqUdCzCoUCPDoK3Guz2WidTie1b4WEhFDLly8n06ZN69Vqtch9PM2y7GcvvvjiH5cuXTppxowZ1bNnz95YX1+f2NTU9FOaprvi4uLoQYMGwVlKE4bmSIqiegRB8Ghq1KuAzsvLk5bxH/7wh2C9Xm8JCAiQAhVk244dO4bWrza9Xk/NmDFDmZmZKUyfPp3DAujo6JjDMEzhpk2b/pidnT151qxZVREREZuqq6vjOzs7r2JlNDU1CWi8AVezLCulRuEIB2Kb3IBTR6w7VVleXh4ZFBRkUCqVQkNDAx0cHIwdV+ypU6f2BgYGfuHv758fHBw8Ljk5mYmLi+OPHDmCVlv0zs0xGAxzNm3a9CelUvlmUlLS52fPnlWgzlhTU4PKjFQjVCgUUmpUTsU+dBZd6nZMTqdzTHh4OPakCGgv8PX1pdra2uAgLy1evPhYSkrK9z/++OPU48ePn4YunjdvnmLNmjVCVFQUh3Dd4XA83dnZ+dm6desKTSbT4MuXLyPRLzU0AmBRFD2eGvUqiy5zOyaFQpFgNpulRkZ3NxKNHMeQIUPezM3NjUB+Y+PGjb8jhPzujTfeWNDQ0JA5cuTICc8//zzT2NjIX7x4ka+srFRqtdpJarWa3L17F1EmEEbpCkkOj6dGvQrogoICLGemoaFhBBzgyZMnEVigmkJBbXR1dYXbbLZdDMOs2bx5816n07k/OztbAvytt956Ji4ubmNkZOSEBQsWMKWlpcg7o3DAoHSFVl2GYaTUqFKp9Hhq1GuoIy8vD/dH30aQIAhR6EYqKSmh0e2JVoJx48aJTz75JMcwjKu5uRk6ehdFUZdeffXVnOzsbN8NGzb8ftq0aUlFRUWpLS0tp4cNG8ZYLBYGlRRUZrAvEapGEIQBSY16DdCxbkfodDqjGYZR1dXVCWq1Wmr72rt3LyySSklJUSxbtoyZPn26C4HMjRs3QsvLy3fabLbTW7dufQbqJC0t7XdRUVFJjY2Ny4xGo/X27dvozxN9fX2liBDNjHJq9KEEutTtmHp7e+PhtJAzhiO8e/eu8M4775DTp09vv3jx4m9pmgbg7Nq1a9nk5GRXQEAAEkVxtbW1aP069dJLL6XiOiNGjPhVb28vjeAHPI9o0L2VeUBSo17D0bHuD05R1NjW1lZUUiTgwbNms9nJ8/z+SZMm1W/fvv2d4cOHv2gymeY//vjjPjNmzEAwgnohJFwSz/NJK1eu/DwyMvKEXq/XYnsctDNWR0tLC69QKAYkNeo1QKempgpHjx5VVVZWxsIRop0WDS9oQrRYLFhtG3fs2PGTLVu2nF68eHGKwWA4MmHCBDE4ODglMjLSAB6/efMmctRMdXX1RK1WOxHNMs3NzSQgIAArhHE4HFaLxeKxrlGvA1p0p0aPHTtm0Gq1Q1FAbWxspJKSklAFoQ4fPqyw2+2Zdrv9BxkZGXfVavVwh8PBX7hw4bPW1lZswBxsNBpnxMTEGOA8KyoqpLKUw+FgKyoqSEJCAno4sEI82jXqdUAXuFOjPM+PoGla09TUxCuVSmbkyJFSjgP0gXLWjRs3AgghAYIg8CqViqFpemp5efmUysrKz6Kion4+bdq0IcHBwY9HR0ebQD/geCgOvV7/V12jA5Ea9QqgS92OkOO4hJ6eHrqpqckFy4TiqK6uJomJiWjdZYqKisSzZ8+KN2/ehDxGTlkwGo0osk6uqKiYVFpaWhgdHf2XpKSkEUajcQRKXShbYUsGGm9Ylh2w1KhXqI4pU6ZI9CGKYgJ67BARAuiDBw+S7du3S6lSJP2TkpKo9PR0evbs2VKRFk0wtbW1Uh8dtl3o9fopZWVlSwoKCob4+vpiZy0F/axQKKTUKCHk6kBGhANt0RR2xeKbgwcPjgKgSqWSRo/d6dOnYbUEuQrUBVGURV4afRujRo2SqAHdSTdv3kSBgKDBBtFfYGCgH+QcVgMcIVoL4AiHDx9egm0aDyXQefdO9CKFhYUhDQ0Nlvr6elggCrGkvr5e2kKBfgx5lywcJcCLjo6W/qWlpRHwMQDHgSlQGWhRQF0Qj/v5+cn8XLtr1y4WrWO4L44EKiwsRCVcfFgsmkWcEhsbO6iystIwePBgfuXKldJmHvAwBvabAGxYKb4HmAitkcPAnm40n2PPICYB25WxhxAgNzY2kjFjxtDop3Y4HDHx8fFXIiMj371+/fp7hYWFze5VxKSlpXn0FEiPO4j09HTF/v37OX9/f/3OnTt/OXny5HldXV1CUFAQg2gOiSQAh7YCcCwiRmTjUCmBlSLkhtaGZY8ZMwYVGOn5WA14zS9+8Qsyd+5ciWJkBYLXW63WZpvN9t7ly5ffvXLlSgveCyglPz/fIxbuSaApuQ1r8eLFYywWy96ZM2eOoWla8PPzowEerBYOT6/XS/xcVFQkgYgJwB5wBDWwbuQv8BWPYdMQfg9HeubMGel1OHepqqpKSpVarVbs+8ZxFBgok0mAV1ZW7isqKmr2FKV4BOi8vDz6Rz/6kbSHZOXKlS8wDPP60KFD9QsXLpSO7qmpqZEsFiCBLmQ+hpUi+Dh+/DgqMJI1A1CkUWXAYeWIEJ955hny7rvvSisA/Xc3btyQWxWk1yHzD0aSAbdarS02m02iFBnw/qSUfgdaPp4hNDRUnZKSsk+r1T4HcNRqNT9//nxJG6NzFE7w/PnzUtUb8g01PxRqY2JiJPDa29vJ2bNnJdmnUqmQApUmBSAC6FmzZpFt27ZJ6gST1tDQIK2Q+4cbcLQCM30tvC+lfNucoXSmKEBesmRJnF6vP6DRaOLRFA793tPTg2McsFdQsjqAhglwSzbpMdAGLBpWPHHiRLJ06VLJGUJtwMLhPPEaOEVMBOhi5syZksSDxQNwTOQ9bN1vCjNDCBwvQnREm0E6nS5v/PjxL+K8pba2tvfHjBnTkp+fLz5Iy+4XoLEEFy5cyAPkFStWrPDx8XlHoVD4OBwOF0VR0j3xeRGcQD3ACtEaAKt27wGUAJJ3uwJARHmgBESMS5YskXYBQGtjItD6hZ/B7+BxqBNMFEZfkPsON+Csu12M12q1QSEhIdt4nl/u5+cXj36eB9mf1x9AUzgLiRDis2rVqnc0Gs0KWB4sWQZZepIbTFgtdsTKMk62QBkgWe5BtkFBQMKBTmJjYyHppLwIOB2tCaAT3AvXgaX/s+9XrVazOp0ORQc4ThNWm9uaHxi1PlCgYQHbtm2joqOj42tra/+rrq4Om+Z5hkEuiJbk2/0DNAErljX0/c/B7/AYAMVkgDJgxbByqAs8jt8jghw/frw0IbKTvGe03/hepd9jBcAfqFQqtAqjkMsBcPKAB/WgT40hhPiWlZXdEkXR79KlS67y8nIWMgsDPOx+7j91TYCM1wAMTARyIm4F8RWvT5gwQdLToBaolD//+c9S5g/3/Kb74HEUBvB8ecMnnCRCeUEQWmmajsjMzOzwWurAm6qpqUEXKEAXJkyYwOAMo+vXr2N/ifTh/1nAATJAgJQDiOBdgIOBr7iGe+eWdF2LxSLRCp4LVYIJkSej733wPYCFVsf1sUr6/B4S1ADrJg94PHCORh4YDS1YhugSAo+azWZ0hkqAY+kjYnO3aUmvuR8I/A7BCMCCdcqP9R0AEUoEElA+mArKA5YPANHsCIUCuYj74PW4DqgKE4RoUV4dABjfoxnSbrcf0Wg09j4r1PuoAxbd3t5udDgcN1iW9Xcfp0PhQ7qPipdAhvMDzyKgwJCtDs+BNQIoANfXivsOPIZrJScnS4dYATjc69y5cxK4mBz8jEnGdaFoIBvxPPCxmyrk940gBru28Jw3Nm7cuLk/2hL6JR8tiqI/+E4URal0xPP3jpMDDeDDo1yF/DIsEopBlmKwYoCM3PQ3gSwPeeKgsd29ddLz8T1eCwqB/APwkJDoLgXQ94Hs0mg0ONH3rt1unweQ+6sS80CXh3u5MfX19WvQcAjZhLP4xXuHBcqHun61ZAEUrBrWDUqBs4PlfR2lfM29pOWPXDWOZ4MFf/TRRwThvPTB3IoDSgayDw61LxfjP61Wi5z1F1ardfHWrVtr3CF4vxwy+MBJX26LvXLlyszAwMC9BoMhFNbF87zLfR703wAOC8TeboCEwAOAywHL3wMcVo2JgWPDagEfywPWDXCxSvo6RNQeFQoF47b+3VlZWRvxeH+C3G+5jgsXLihGjx6NY4aDIiMjs5AdNZlMegD6TYADVEwIokMEMXBw7oOq/i7gAOz+cBvAymeQyk7Q/XoOp9q4XK5GVNhzcnJ+625L69cjjfs1qdTXQi5cuDDEaDSuU6lUz/v5+Rm/DnAMmZNBKfcDLku6rwNcXhmyqoAVg1bkAY2M4yd0Oh3ONj3Z2dm5+tVXX62Qc+P9hcFfvcf+vLibs2l8SPxcUlIyRKlUrlOr1T/09/c3/D0LlwGHYoBKQaKor0pxX/+rr7BmmSr6amOoCqQI4QSdTueuDz/8cAv++II76e+xLcoeyUeLokh9+umnjFyQLS0tDVWr1WtZlv2HlIIhn313f+AjAwrrlQOQ+6iCV6vVyNS1u1yuFVlZWX90FyA8/leIPFrKEu8DvC+l+Pv7G91OE8kniZS/TqX0BRxRoZyrcJ+b1JcqRLeqOMVx3HObN2++6cnS1f1jQJpKxK+hFLVaDUrJ8PPzU+IsO2jw+wHvG/iARhCgyDVBPH5/AMJx3Jvt7e2vYBOnp6nCK6rg1L1EDS9beFxcXC0hJKukpOQgx3EvK5XKOXq9nkEluy/gUBcAHFIOITYqMQC6bwAC7S4Iwt3e3t6VmZmZf5QndSBBHvBuUuoe4K4+gJ8jhMwtLy9Pcjqdm1Qq1bxvAhxU0UcfS+bs4+PDOp3OLziOW5ydnS0FIO7GxgH/q3ADvoflPsDlE72+IIR8cfXq1SSO4zYpFIp5BoOBQUXbnQD6ilJkqoClOxyO3ZmZmR4JQL6VQMtDbqu9H/Br165NcDqd2fjTHr6+vhLg7jyKgACEYRgpAMnKyvoqAPEmkL1+iKKIbRJfZZZAKVVVVYewUROHDZ48eVLcuXPnid27dw/D7xGADOgb/lcD/OrVqxOqq6uPHDly5CfyqnT/kbHvRn8ALg+ZLr4bD3jA0QFwN8DedFzRd4MM8PhfMqokrGKdffAAAAAASUVORK5CYII=",stalagmite:"data:image/png;base64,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"};var ot=i=>document.getElementById(i);function La(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+{Download:ll,Plus:ul,Minus:cl,Scan:hl,Grid2x2:Pa,FlipVertical2:Fr,RotateCcw:dl,Dices:ol,ChevronDown:al,ExternalLink:fl}[i].map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")+"</svg>"}document.querySelectorAll("i").forEach(i=>i.outerHTML=i.dataset.i==="Github"?"GitHub "+La("ExternalLink"):La(i.dataset.i));document.querySelectorAll("button[title]").forEach(i=>i.setAttribute("aria-label",i.title));var Ec={Floors:un,Structures:{pillar:"Stone pillar",stalagmite:"Stalagmite",ladder:"Ladder",stairs:"Staircase"},Foundation:{plate:"Baseplate"}},Ax=Object.assign({},...Object.values(Ec));for(let[i,e]of Object.entries(Ec)){ot("library").insertAdjacentHTML("beforeend","<h3>"+i+"</h3>");for(let[t,n]of Object.entries(e)){let r=document.createElement("button");r.dataset.type=t,r.innerHTML='<img alt="" src="'+wc[t]+'">'+n,r.onclick=()=>gl(t),ot("library").append(r)}}var Ia=document.querySelector("main"),Gn=new xr,vt=new oi(-1,1,1,-1,.1,1200);vt.up.set(0,0,1);var tn,ji,dn,Cc=80,Tc=0,Ua=!1,Fa=document.createElement("canvas");Fa.width=Fa.height=512;var Hn=Fa.getContext("2d"),Rc=new yr(Fa),Ba=new bt(new si(1,1),new ri({map:Rc,transparent:!0,depthWrite:!1}));Gn.add(Ba);var Wn=new wr(1800,180,11187129,11187129);Wn.rotation.x=Math.PI/2;Wn.material.transparent=!0;Wn.material.opacity=.32;Gn.add(Wn);Gn.add(new br(16776440,12634066,1.58));var Pc=new Oi(16775404,2.52);Pc.position.set(-35,-60,80);Gn.add(Pc);var Dc=new Oi(16777215,.53);Dc.position.set(45,28,30);Gn.add(Dc);function Lc(){if(!tn)return;tn.render(Gn,vt);let i=ot("axis").getContext("2d");i.clearRect(0,0,164,164),i.font="bold 20px Inter, Arial",i.textAlign="center",i.textBaseline="middle";let e=["X","Y","Z"].map((t,n)=>{let r=new U().setComponent(n,1).applyQuaternion(vt.quaternion.clone().invert());return{l:t,x:82+52*r.x,y:82-52*r.y,z:r.z,color:["#d65b50","#569663","#4882cb"][n]}});for(let{l:t,x:n,y:r,color:s}of e.sort((a,o)=>a.z-o.z))i.strokeStyle=i.fillStyle=s,i.lineWidth=4,i.beginPath(),i.moveTo(82,82),i.lineTo(n,r),i.stroke(),i.beginPath(),i.arc(n,r,16,0,Math.PI*2),i.fill(),i.fillStyle="white",i.fillText(t,n,r+1)}function Na(){if(!tn)return;let i=Ia.clientWidth,e=Ia.clientHeight;tn.setSize(i,e,!1);let t=Cc/Math.min(i,e*.95);vt.left=-i*t/2,vt.right=-vt.left,vt.top=e*t/2,vt.bottom=-vt.top,vt.updateProjectionMatrix(),Lc()}function xl(){vt.position.set(156,-212,186),vt.zoom=1,vt.lookAt(0,0,0),ji?.update(),Na()}try{tn=new wa({antialias:!0,alpha:!0}),tn.setPixelRatio(Math.min(2,window.devicePixelRatio)),tn.domElement.id="model",Ia.prepend(tn.domElement),ji=new Ca(vt,tn.domElement),ji.enablePan=!1,ji.minZoom=.42,ji.maxZoom=6,new ResizeObserver(Na).observe(Ia),xl()}catch(i){console.warn(i),tn=null,ot("tools").hidden=!0}function Oa(){dn.rotation.x=Ua?Math.PI:0;let i=dn.geometry.boundingBox.min.z;Ba.position.z=i-.02,Wn.position.z=i-.04,Ba.visible=Wn.visible&&vt.position.z>0,Lc()}ji?.addEventListener("change",()=>{dn&&Oa()});ot("home").onclick=xl;ot("grid").onclick=()=>{ot("grid").setAttribute("aria-pressed",String(Wn.visible=!Wn.visible)),Oa()};ot("flip").onclick=()=>{ot("flip").setAttribute("aria-pressed",String(Ua=!Ua)),Oa()};for(let[i,e]of[["in",1.22],["out",1/1.22]])ot(i).onclick=()=>{vt.zoom=Ir.clamp(vt.zoom*e,.42,6),Na()};var Fe;function gl(i,e=!1){Fe=i in un&&Fe?.type in un&&!e?{...Fe,type:i}:{type:i,width:i==="plate"?4:2,depth:i==="plate"?4:2,back:"flat",seed:1,straight:4,style:"pillar",rise:i==="stalagmite"?36:1.75},document.querySelectorAll("nav button").forEach(n=>n.setAttribute("aria-current",n.dataset.type===i)),Ua=!1,ot("flip").setAttribute("aria-pressed","false"),ot("flip").hidden=!(i in un),ot("name").textContent=Ax[i],Ic(),Uc(!0)}ot("reset").onclick=()=>gl(Fe.type,!0);function Ic(){let i=(o,f)=>"<section><h3>"+o+"</h3>"+f+"</section>",e=(o,f,l,u,d)=>'<button aria-label="'+o+'" title="'+o+'" data-key="'+f+'" data-step="'+l+'" '+(d?"disabled":"")+">"+La(u)+"</button>";function t(o,f,l,u,d=1){return'<div class="row">'+o+'<div class="step">'+e("Decrease "+o,f,-d,"Minus",Fe[f]<=l)+Fe[f]+e("Increase "+o,f,d,"Plus",Fe[f]>=u)+"</div></div>"}function n(o,f,l){return"<label>"+o+'<select data-key="'+f+'">'+Object.entries(l).map(([u,d])=>'<option value="'+u+'" '+(u===Fe[f]?"selected":"")+">"+d+"</option>").join("")+"</select>"+La("ChevronDown")+"</label>"}let r=Fe.type in un,s=Fe.type==="plate",a="";if((r||s)&&(a+=i("Grid size",t("Width","width",1,s?10:4)+t("Depth","depth",1,s?10:4))),r){let o=n("Reverse face","back",un);[Fe.type,Fe.back].some(f=>!["flat","squares"].includes(f))&&(o+='<div class="row">Variation<div class="step"><span style="padding-left:14px">'+Fe.seed.toString().padStart(2,"0")+"</span>"+e("Next variation","seed",1,"Dices",!1)+"</div></div>"),a+=i("Surface",o)}else s?a+=i("Profile",t("Straight wall (mm)","straight",2,8,.5)):a+=i("Structure",(Fe.type==="pillar"?n("Pillar style","style",Mc):"")+(Fe.type==="stalagmite"?t("Height (mm)","rise",24,52,2):t("Rise (units)","rise",1,2.5,.25)));ot("settings").innerHTML=a;for(let o of document.querySelectorAll("[data-key]")){let f=function(){let l=o.dataset.key;l==="seed"?Fe.seed=Fe.seed%99+1:o.tagName==="SELECT"?Fe[l]=o.value:Fe[l]+=Number(o.dataset.step),Ic(),Uc(),document.querySelector('[aria-label="'+o.title+'"]')?.focus({preventScroll:!0})};o.tagName==="SELECT"?o.onchange=f:o.onclick=f}}async function Uc(i){let e=++Tc,t=Fe.type in un,n=Fe.type==="plate",r=t||n?Fe.width:1,s=t||n?Fe.depth:Fe.type==="stairs"?2:1;ot("size").textContent=r+" \xD7 "+s+(r*s===1?" grid unit":" grid units"),ot("save").disabled=!0,ot("notice").textContent="";try{let a=t||n?Ac(Fe):await bc(Fe);if(e!==Tc){a.dispose();return}a.center(),a.computeVertexNormals();let o=a.boundingBox.getSize(new U);ot("dims").innerHTML=["Width","Depth","Height"].map((f,l)=>'<div class="row">'+f+"<b>"+Number(o.getComponent(l).toFixed(2))+" mm</b></div>").join(""),dn&&(Gn.remove(dn),dn.geometry.dispose(),dn.material.dispose()),dn=new bt(a,new _r({color:12236207,roughness:.95,vertexColors:t||n,flatShading:!0})),Gn.add(dn),Cc=Math.max(o.x+o.y*.74,o.y+o.x*.74,o.z*1.72+(o.x+o.y)*.45),Hn.clearRect(0,0,512,512),Hn.fillStyle="#252321";for(let[f,l]of[[22,.29],[6,.2]])if(Hn.filter="blur("+f+"px)",Hn.globalAlpha=l,n){Hn.strokeStyle="#252321",Hn.lineWidth=6;for(let u=0;u<r;u++)for(let d=0;d<s;d++)Hn.strokeRect(80+u*352/r,80+d*352/s,352/r,352/s)}else Hn.fillRect(85,77,350,350);Rc.needsUpdate=!0,Ba.scale.set(o.x*1.44,o.y*1.44,1),i&&xl(),Oa(),Na(),tn||(ot("notice").textContent="WebGL unavailable. STL downloads still work."),ot("save").disabled=!1}catch(a){console.error(a),ot("notice").textContent="Could not load this model. Try resetting."}}ot("save").onclick=()=>{let i=new bt(dn.geometry);Fe.type in un&&(i.rotation.x=Math.PI/2),Fe.type==="stairs"&&(i.rotation.y=-Math.PI/2),i.updateMatrixWorld(),i.position.z=-new an().setFromObject(i,!0).min.z,i.updateMatrixWorld();let e=new Ra().parse(i,{binary:!0}),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"model/stl"}));let n=Fe.type in un?Fe.type+"-"+Fe.back+"-"+Fe.width+"x"+Fe.depth+"-v"+Fe.seed:Fe.type==="plate"?"plate-"+Fe.width+"x"+Fe.depth+"-"+Fe.straight+"mm":(Fe.type==="pillar"?Fe.style+"-pillar":Fe.type)+"-"+Fe.rise;t.download="FinityForge-"+n+".stl",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)};gl("cobble");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/carets-to-axis-dashed-vertical.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/dices.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/external-link.mjs:
lucide/dist/esm/icons/grid-2x2.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
