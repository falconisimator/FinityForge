(()=>{var Vn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uc=0,Po=1,dc=2;var Do=1,hc=2,hn=3,wn=0,Pt=1,Kt=2,Tn=0,ni=1,Lo=2,Io=3,Bo=4,pc=5,Nn=100,mc=101,gc=102,xc=103,yc=104,vc=200,Ac=201,Mc=202,Sc=203,ps=204,ms=205,_c=206,bc=207,wc=208,Ec=209,Tc=210,Cc=211,Rc=212,Pc=213,Dc=214,ks=0,Vs=1,Hs=2,ii=3,Gs=4,Ws=5,Xs=6,qs=7,Fo=0,Lc=1,Ic=2,Cn=0,Bc=1,Fc=2,Uc=3,Oc=4,Nc=5,zc=6,kc=7;var Uo=300,ui=301,di=302,Ys=303,Zs=304,Br=306,gs=1e3,On=1001,xs=1002,Jt=1003,Vc=1004;var Fr=1005;var an=1006,Js=1007;var Gn=1008;var ln=1009,Oo=1010,No=1011,Xi=1012,js=1013,Wn=1014,pn=1015,qi=1016,Ks=1017,Qs=1018,Yi=1020,zo=35902,ko=35899,Vo=1021,Ho=1022,Qt=1023,Ui=1026,Zi=1027,Go=1028,$s=1029,Wo=1030,ea=1031;var ta=1033,Ur=33776,Or=33777,Nr=33778,zr=33779,na=35840,ia=35841,ra=35842,sa=35843,aa=36196,oa=37492,la=37496,ca=37808,fa=37809,ua=37810,da=37811,ha=37812,pa=37813,ma=37814,ga=37815,xa=37816,ya=37817,va=37818,Aa=37819,Ma=37820,Sa=37821,_a=36492,ba=36494,wa=36495,Ea=36283,Ta=36284,Ca=36285,Ra=36286;var hr=2300,ys=2301,hs=2302,So=2400,_o=2401,bo=2402;var Hc=3200,Gc=3201;var Xo=0,Wc=1,Rn="",Vt="srgb",ri="srgb-linear",pr="linear",je="srgb";var ei=7680;var wo=519,Xc=512,qc=513,Yc=514,qo=515,Zc=516,Jc=517,jc=518,Kc=519,Eo=35044;var Yo="300 es",sn=2e3,mr=2001;var fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vl=1234567,ur=Math.PI/180,Oi=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function Ge(i,e,t){return Math.max(e,Math.min(t,i))}function Zo(i,e){return(i%e+e)%e}function cu(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fu(i,e,t){return i!==e?(t-i)/(e-i):0}function dr(i,e,t){return(1-t)*i+t*e}function uu(i,e,t,n){return dr(i,e,1-Math.exp(-t*n))}function du(i,e=1){return e-Math.abs(Zo(i,e*2)-e)}function hu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gu(i,e){return i+Math.random()*(e-i)}function xu(i){return i*(.5-Math.random())}function yu(i){i!==void 0&&(Vl=i);let e=Vl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vu(i){return i*ur}function Au(i){return i*Oi}function Mu(i){return(i&i-1)===0&&i!==0}function Su(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _u(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bu(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),d=s((e-n)/2),h=a((e-n)/2),p=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kr={DEG2RAD:ur,RAD2DEG:Oi,generateUUID:Ji,clamp:Ge,euclideanModulo:Zo,mapLinear:cu,inverseLerp:fu,lerp:dr,damp:uu,pingpong:du,smoothstep:hu,smootherstep:pu,randInt:mu,randFloat:gu,randFloatSpread:xu,seededRandom:yu,degToRad:vu,radToDeg:Au,isPowerOfTwo:Mu,ceilPowerOfTwo:Su,floorPowerOfTwo:_u,setQuaternionFromProperEuler:bu,normalize:Ct,denormalize:Bi},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],p=s[a+1],g=s[a+2],y=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(d!==y||c!==h||l!==p||u!==g){let m=1-o,f=c*h+l*p+u*g+d*y,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let T=Math.sqrt(b),R=Math.atan2(T,f*w);m=Math.sin(m*R)/T,o=Math.sin(o*R)/T}let M=o*w;if(c=c*m+h*M,l=l*m+p*M,u=u*m+g*M,d=d*m+y*M,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+c*p-l*h,e[t+1]=c*g+u*h+l*d-o*p,e[t+2]=l*g+u*p+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(s/2),h=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new U,Hl=new jt,Ne=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],y=r[0],m=r[3],f=r[6],w=r[1],b=r[4],M=r[7],T=r[2],R=r[5],E=r[8];return s[0]=a*y+o*w+c*T,s[3]=a*m+o*b+c*R,s[6]=a*f+o*M+c*E,s[1]=l*y+u*w+d*T,s[4]=l*m+u*b+d*R,s[7]=l*f+u*M+d*E,s[2]=h*y+p*w+g*T,s[5]=h*m+p*b+g*R,s[8]=h*f+p*M+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,p=l*s-a*c,g=t*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*l-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=h*y,e[4]=(u*t-r*c)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Ne;function Jo(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qc(){let i=gr("canvas");return i.style.display="block",i}var Gl={};function Ni(i){i in Gl||(Gl[i]=!0,console.warn(i))}function $c(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Wl=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wu(){let i={enabled:!0,workingColorSpace:ri,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===je&&(r.r=bn(r.r),r.g=bn(r.g),r.b=bn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rn?pr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ni("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ni("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ri]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var qe=wu();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Si,vs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Si===void 0&&(Si=gr("canvas")),Si.width=e.width,Si.height=e.height;let r=Si.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=bn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eu=0,zi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(eo(r[a].image)):s.push(eo(r[a]))}else s=eo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tu=0,to=new U,Bt=class i extends fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,r=On,s=an,a=Gn,o=Qt,c=ln,l=i.DEFAULT_ANISOTROPY,u=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Ji(),this.name="",this.source=new zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(to).x}get height(){return this.source.getSize(to).y}get depth(){return this.source.getSize(to).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Uo;Bt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,M=(p+1)/2,T=(f+1)/2,R=(u+h)/4,E=(d+y)/4,D=(g+m)/4;return b>M&&b>T?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=R/n,s=E/n):M>T?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=R/r,s=D/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=E/s,r=D/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-y)/w,this.z=(h-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},As=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Bt(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new zi(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends As{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ms=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tn):tn.fromBufferAttribute(s,a),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Zr.subVectors(this.max,ar),_i.subVectors(e.a,ar),bi.subVectors(e.b,ar),wi.subVectors(e.c,ar),Pn.subVectors(bi,_i),Dn.subVectors(wi,bi),jn.subVectors(_i,wi);let t=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-jn.z,jn.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,jn.z,0,-jn.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-jn.y,jn.x,0];return!no(t,_i,bi,wi,Zr)||(t=[1,0,0,0,1,0,0,0,1],!no(t,_i,bi,wi,Zr))?!1:(Jr.crossVectors(Pn,Dn),t=[Jr.x,Jr.y,Jr.z],no(t,_i,bi,wi,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vn=[new U,new U,new U,new U,new U,new U,new U,new U],tn=new U,Yr=new dn,_i=new U,bi=new U,wi=new U,Pn=new U,Dn=new U,jn=new U,ar=new U,Zr=new U,Jr=new U,Kn=new U;function no(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Kn.fromArray(i,s);let o=r.x*Math.abs(Kn.x)+r.y*Math.abs(Kn.y)+r.z*Math.abs(Kn.z),c=e.dot(Kn),l=t.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Cu=new dn,or=new U,io=new U,si=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(or,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(io)),this.expandByPoint(or.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},An=new U,ro=new U,jr=new U,Ln=new U,so=new U,Kr=new U,ao=new U,ai=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ro.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(ro);let s=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Ln.dot(this.direction),c=-Ln.dot(jr),l=Ln.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*c-o,h=a*o-c,g=s*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ro).addScaledVector(jr,h),p}intersectSphere(e,t){An.subVectors(e.center,this.origin);let n=An.dot(this.direction),r=An.dot(An)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,r,s){so.subVectors(t,e),Kr.subVectors(n,e),ao.crossVectors(so,Kr);let a=this.direction.dot(ao),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ln.subVectors(this.origin,e);let c=o*this.direction.dot(Kr.crossVectors(Ln,Kr));if(c<0)return null;let l=o*this.direction.dot(so.cross(Ln));if(l<0||c+l>a)return null;let u=-o*Ln.dot(ao);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class i{constructor(e,t,n,r,s,a,o,c,l,u,d,h,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,d,h,p,g,y,m)}set(e,t,n,r,s,a,o,c,l,u,d,h,p,g,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ei.setFromMatrixColumn(e,0).length(),s=1/Ei.setFromMatrixColumn(e,1).length(),a=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=h-y*l,t[9]=-o*c,t[2]=y-h*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,p=c*d,g=l*u,y=l*d;t[0]=h+y*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=y+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,p=c*d,g=l*u,y=l*d;t[0]=h-y*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+y,t[1]=c*d,t[5]=y*l+h,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*c,p=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+y,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ru,e,Pu)}lookAt(e,t,n){let r=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),In.crossVectors(n,zt),In.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),In.crossVectors(n,zt)),In.normalize(),Qr.crossVectors(zt,In),r[0]=In.x,r[4]=Qr.x,r[8]=zt.x,r[1]=In.y,r[5]=Qr.y,r[9]=zt.y,r[2]=In.z,r[6]=Qr.z,r[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],w=n[3],b=n[7],M=n[11],T=n[15],R=r[0],E=r[4],D=r[8],S=r[12],A=r[1],P=r[5],I=r[9],N=r[13],H=r[2],z=r[6],F=r[10],q=r[14],V=r[3],Q=r[7],ae=r[11],he=r[15];return s[0]=a*R+o*A+c*H+l*V,s[4]=a*E+o*P+c*z+l*Q,s[8]=a*D+o*I+c*F+l*ae,s[12]=a*S+o*N+c*q+l*he,s[1]=u*R+d*A+h*H+p*V,s[5]=u*E+d*P+h*z+p*Q,s[9]=u*D+d*I+h*F+p*ae,s[13]=u*S+d*N+h*q+p*he,s[2]=g*R+y*A+m*H+f*V,s[6]=g*E+y*P+m*z+f*Q,s[10]=g*D+y*I+m*F+f*ae,s[14]=g*S+y*N+m*q+f*he,s[3]=w*R+b*A+M*H+T*V,s[7]=w*E+b*P+M*z+T*Q,s[11]=w*D+b*I+M*F+T*ae,s[15]=w*S+b*N+M*q+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+s*c*d-r*l*d-s*o*h+n*l*h+r*o*p-n*c*p)+y*(+t*c*p-t*l*h+s*a*h-r*a*p+r*l*u-s*c*u)+m*(+t*l*d-t*o*p-s*a*d+n*a*p+s*o*u-n*l*u)+f*(-r*o*u-t*c*d+t*o*h+r*a*d-n*a*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],w=d*m*l-y*h*l+y*c*p-o*m*p-d*c*f+o*h*f,b=g*h*l-u*m*l-g*c*p+a*m*p+u*c*f-a*h*f,M=u*y*l-g*d*l+g*o*p-a*y*p-u*o*f+a*d*f,T=g*d*c-u*y*c-g*o*h+a*y*h+u*o*m-a*d*m,R=t*w+n*b+r*M+s*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return e[0]=w*E,e[1]=(y*h*s-d*m*s-y*r*p+n*m*p+d*r*f-n*h*f)*E,e[2]=(o*m*s-y*c*s+y*r*l-n*m*l-o*r*f+n*c*f)*E,e[3]=(d*c*s-o*h*s-d*r*l+n*h*l+o*r*p-n*c*p)*E,e[4]=b*E,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*f+t*h*f)*E,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*f-t*c*f)*E,e[7]=(a*h*s-u*c*s+u*r*l-t*h*l-a*r*p+t*c*p)*E,e[8]=M*E,e[9]=(g*d*s-u*y*s-g*n*p+t*y*p+u*n*f-t*d*f)*E,e[10]=(a*y*s-g*o*s+g*n*l-t*y*l-a*n*f+t*o*f)*E,e[11]=(u*o*s-a*d*s-u*n*l+t*d*l+a*n*p-t*o*p)*E,e[12]=T*E,e[13]=(u*y*r-g*d*r+g*n*h-t*y*h-u*n*m+t*d*m)*E,e[14]=(g*o*r-a*y*r-g*n*c+t*y*c+a*n*m-t*o*m)*E,e[15]=(a*d*r-u*o*r+u*n*c-t*d*c-a*n*h+t*o*h)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,p=s*u,g=s*d,y=a*u,m=a*d,f=o*d,w=c*l,b=c*u,M=c*d,T=n.x,R=n.y,E=n.z;return r[0]=(1-(y+f))*T,r[1]=(p+M)*T,r[2]=(g-b)*T,r[3]=0,r[4]=(p-M)*R,r[5]=(1-(h+f))*R,r[6]=(m+w)*R,r[7]=0,r[8]=(g+b)*E,r[9]=(m-w)*E,r[10]=(1-(h+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ei.set(r[0],r[1],r[2]).length(),a=Ei.set(r[4],r[5],r[6]).length(),o=Ei.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);let l=1/s,u=1/a,d=1/o;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,t.setFromRotationMatrix(nn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=sn,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),g,y;if(c)g=s/(a-s),y=a*s/(a-s);else if(o===sn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===mr)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=sn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),g,y;if(c)g=1/(a-s),y=a/(a-s);else if(o===sn)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===mr)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ei=new U,nn=new ft,Ru=new U(0,0,0),Pu=new U(1,1,1),In=new U,Qr=new U,zt=new U,ql=new ft,Yl=new jt,on=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Du=0,Zl=new U,Ti=new jt,Mn=new ft,$r=new U,lr=new U,Lu=new U,Iu=new jt,Jl=new U(1,0,0),jl=new U(0,1,0),Kl=new U(0,0,1),Ql={type:"added"},Bu={type:"removed"},Ci={type:"childadded",child:null},oo={type:"childremoved",child:null},mt=class i extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new on,n=new jt,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ne}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(lr,$r,this.up):Mn.lookAt($r,lr,this.up),this.quaternion.setFromRotationMatrix(Mn),r&&(Mn.extractRotation(r.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bu),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Lu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};mt.DEFAULT_UP=new U(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new U,Sn=new U,lo=new U,_n=new U,Ri=new U,Pi=new U,$l=new U,co=new U,fo=new U,uo=new U,ho=new ot,po=new ot,mo=new ot,Un=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),rn.subVectors(e,t),r.cross(rn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){rn.subVectors(r,t),Sn.subVectors(n,t),lo.subVectors(e,t);let a=rn.dot(rn),o=rn.dot(Sn),c=rn.dot(lo),l=Sn.dot(Sn),u=Sn.dot(lo),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,_n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_n.x),c.addScaledVector(a,_n.y),c.addScaledVector(o,_n.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return ho.setScalar(0),po.setScalar(0),mo.setScalar(0),ho.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ho,s.x),a.addScaledVector(po,s.y),a.addScaledVector(mo,s.z),a}static isFrontFacing(e,t,n,r){return rn.subVectors(n,t),Sn.subVectors(e,t),rn.cross(Sn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),rn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ri.subVectors(r,n),Pi.subVectors(s,n),co.subVectors(e,n);let c=Ri.dot(co),l=Pi.dot(co);if(c<=0&&l<=0)return t.copy(n);fo.subVectors(e,r);let u=Ri.dot(fo),d=Pi.dot(fo);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Ri,a);uo.subVectors(e,s);let p=Ri.dot(uo),g=Pi.dot(uo);if(g>=0&&p<=g)return t.copy(s);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Pi,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return $l.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector($l,o);let f=1/(m+y+h);return a=y*f,o=h*f,t.copy(n).addScaledVector(Ri,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},es={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qe.workingColorSpace){if(e=Zo(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=go(a,s,e+1/3),this.g=go(a,s,e),this.b=go(a,s,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return qe.workingToColorSpace(wt.copy(this),e),Math.round(Ge(wt.r*255,0,255))*65536+Math.round(Ge(wt.g*255,0,255))*256+Math.round(Ge(wt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(wt.copy(this),t);let n=wt.r,r=wt.g,s=wt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Vt){qe.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,r=wt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(es);let n=dr(Bn.h,es.h,t),r=dr(Bn.s,es.s,t),s=dr(Bn.l,es.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new We;We.NAMES=ef;var Fu=0,En=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=ni,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ps,this.blendDst=ms,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ps&&(n.blendSrc=this.blendSrc),this.blendDst!==ms&&(n.blendDst=this.blendDst),this.blendEquation!==Nn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oi=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var dt=new U,ts=new Be,Uu=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eo,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix3(e),this.setXY(t,ts.x,ts.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eo&&(e.usage=this.usage),e}};var vr=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ar=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ou=0,Yt=new ft,xo=new mt,Di=new U,kt=new dn,cr=new dn,At=new U,Rt=class i extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jo(e)?Ar:vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ne().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(kt.min,cr.min),kt.expandByPoint(At),At.addVectors(kt.max,cr.max),kt.expandByPoint(At)):(kt.expandByPoint(cr.min),kt.expandByPoint(cr.max))}kt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)At.fromBufferAttribute(o,l),c&&(Di.fromBufferAttribute(e,l),At.add(Di)),r=Math.max(r,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new U,c[D]=new U;let l=new U,u=new U,d=new U,h=new Be,p=new Be,g=new Be,y=new U,m=new U;function f(D,S,A){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,A),h.fromBufferAttribute(s,D),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,A),u.sub(l),d.sub(l),p.sub(h),g.sub(h);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),o[D].add(y),o[S].add(y),o[A].add(y),c[D].add(m),c[S].add(m),c[A].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,S=w.length;D<S;++D){let A=w[D],P=A.start,I=A.count;for(let N=P,H=P+I;N<H;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new U,M=new U,T=new U,R=new U;function E(D){T.fromBufferAttribute(r,D),R.copy(T);let S=o[D];b.copy(S),b.sub(T.multiplyScalar(T.dot(S))).normalize(),M.crossVectors(R,S);let P=M.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,P)}for(let D=0,S=w.length;D<S;++D){let A=w[D],P=A.start,I=A.count;for(let N=P,H=P+I;N<H;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new U,s=new U,a=new U,o=new U,c=new U,l=new U,u=new U,d=new U;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let f=0;f<u;f++)h[g++]=l[p++]}return new pt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=new ft,Qn=new ai,ns=new si,tc=new U,is=new U,rs=new U,ss=new U,yo=new U,as=new U,nc=new U,os=new U,Mt=class extends mt{constructor(e=new Rt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){as.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],d=s[c];u!==0&&(yo.fromBufferAttribute(d,e),a?as.addScaledVector(yo,u):as.addScaledVector(yo.sub(t),u))}t.add(as)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),!(ns.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(ns,tc)===null||Qn.origin.distanceToSquared(tc)>(e.far-e.near)**2))&&(ec.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(ec),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,T=b;M<T;M+=3){let R=o.getX(M),E=o.getX(M+1),D=o.getX(M+2);r=ls(this,f,e,n,l,u,d,R,E,D),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let w=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);r=ls(this,a,e,n,l,u,d,w,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,T=b;M<T;M+=3){let R=M,E=M+1,D=M+2;r=ls(this,f,e,n,l,u,d,R,E,D),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let w=m,b=m+1,M=m+2;r=ls(this,a,e,n,l,u,d,w,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Nu(i,e,t,n,r,s,a,o){let c;if(e.side===Pt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===wn,o),c===null)return null;os.copy(o),os.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(os);return l<t.near||l>t.far?null:{distance:l,point:os.clone(),object:i}}function ls(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,is),i.getVertexPosition(c,rs),i.getVertexPosition(l,ss);let u=Nu(i,e,t,n,is,rs,ss,nc);if(u){let d=new U;Un.getBarycoord(nc,is,rs,ss,d),r&&(u.uv=Un.getInterpolatedAttribute(r,o,c,l,d,new Be)),s&&(u.uv1=Un.getInterpolatedAttribute(s,o,c,l,d,new Be)),a&&(u.normal=Un.getInterpolatedAttribute(a,o,c,l,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new U,materialIndex:0};Un.getNormal(is,rs,ss,h.normal),u.face=h,u.barycoord=d}return u}var ki=class i extends Rt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function g(y,m,f,w,b,M,T,R,E,D,S){let A=M/E,P=T/D,I=M/2,N=T/2,H=R/2,z=E+1,F=D+1,q=0,V=0,Q=new U;for(let ae=0;ae<F;ae++){let he=ae*P-N;for(let Ee=0;Ee<z;Ee++){let Ye=Ee*A-I;Q[y]=Ye*w,Q[m]=he*b,Q[f]=H,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[f]=R>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Ee/E),d.push(1-ae/D),q+=1}}for(let ae=0;ae<D;ae++)for(let he=0;he<E;he++){let Ee=h+he+z*ae,Ye=h+he+z*(ae+1),Ue=h+(he+1)+z*(ae+1),re=h+(he+1)+z*ae;c.push(Ee,Ye,re),c.push(Ye,Ue,re),V+=6}o.addGroup(p,V,S),p+=V,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Et(i){let e={};for(let t=0;t<i.length;t++){let n=hi(i[t]);for(let r in n)e[r]=n[r]}return e}function zu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var tf={clone:hi,merge:Et},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hi(e.uniforms),this.uniformsGroups=zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fn=new U,ic=new Be,rc=new Be,It=class extends Mr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oi*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,ic,rc),t.subVectors(rc,ic)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Ii=1,Ss=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(Li,Ii,e,t);r.layers=this.layers,this.add(r);let s=new It(Li,Ii,e,t);s.layers=this.layers,this.add(s);let a=new It(Li,Ii,e,t);a.layers=this.layers,this.add(a);let o=new It(Li,Ii,e,t);o.layers=this.layers,this.add(o);let c=new It(Li,Ii,e,t);c.layers=this.layers,this.add(c);let l=new It(Li,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sr=class extends Bt{constructor(e=[],t=ui,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ki(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:Tn});s.uniforms.tEquirect.value=t;let a=new Mt(r,s),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=an),new Ss(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ti=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hu={type:"move"},Vi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var _r=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var vo=new U,Gu=new U,Wu=new Ne,Zt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wu.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new si,Xu=new Be(.5,.5),cs=new U,Hi=class{constructor(e=new Zt,t=new Zt,n=new Zt,r=new Zt,s=new Zt,a=new Zt){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],y=s[9],m=s[10],f=s[11],w=s[12],b=s[13],M=s[14],T=s[15];if(r[0].setComponents(l-a,p-u,f-g,T-w).normalize(),r[1].setComponents(l+a,p+u,f+g,T+w).normalize(),r[2].setComponents(l+o,p+d,f+y,T+b).normalize(),r[3].setComponents(l-o,p-d,f-y,T-b).normalize(),n)r[4].setComponents(c,h,m,M).normalize(),r[5].setComponents(l-c,p-h,f-m,T-M).normalize();else if(r[4].setComponents(l-c,p-h,f-m,T-M).normalize(),t===sn)r[5].setComponents(l+c,p+h,f+m,T+M).normalize();else if(t===mr)r[5].setComponents(c,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);let t=Xu.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cs.x=r.normal.x>0?e.max.x:e.min.x,cs.y=r.normal.y>0?e.max.y:e.min.y,cs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bs=new U,ws=new U,sc=new ft,fr=new ai,fs=new si,Ao=new U,ac=new U,Es=class extends mt{constructor(e=new Rt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)bs.fromBufferAttribute(t,r-1),ws.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=bs.distanceTo(ws);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(r),fs.radius+=s,e.ray.intersectsSphere(fs)===!1)return;sc.copy(r).invert(),fr.copy(e.ray).applyMatrix4(sc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=l){let f=u.getX(y),w=u.getX(y+1),b=us(this,e,fr,c,f,w,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(p),f=us(this,e,fr,c,y,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=l){let f=us(this,e,fr,c,y,y+1,y);f&&t.push(f)}if(this.isLineLoop){let y=us(this,e,fr,c,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function us(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(bs.fromBufferAttribute(o,r),ws.fromBufferAttribute(o,s),t.distanceSqToSegment(bs,ws,Ao,ac)>n)return;Ao.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ao);if(!(l<e.near||l>e.far))return{distance:l,point:ac.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var oc=new U,lc=new U,Ts=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)oc.fromBufferAttribute(t,r),lc.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+oc.distanceTo(lc);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wr=class extends Bt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Er=class extends Bt{constructor(e,t,n=Wn,r,s,a,o=Jt,c=Jt,l,u=Ui,d=1){if(u!==Ui&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var li=class i extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let w=f*h-a;for(let b=0;b<l;b++){let M=b*d-s;g.push(M,-w,0),y.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let b=w+l*f,M=w+l*(f+1),T=w+1+l*(f+1),R=w+1+l*f;p.push(b,M,R),p.push(M,T,R)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cs=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rs=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ci=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ps=class extends ci{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:So,endingEnd:So}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case _o:s=e,o=2*t-n;break;case bo:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _o:a=e,c=2*n-t;break;case bo:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,f=-h*m+2*h*y-h*g,w=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,b=(-1-p)*m+(1.5+p)*y+.5*g,M=p*m-p*y;for(let T=0;T!==o;++T)s[T]=f*a[u+T]+w*a[l+T]+b*a[c+T]+M*a[d+T];return s}},Ds=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[c+h]*u;return s}},Ls=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ps(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case hs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return hs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&qu(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===hs,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Gt.prototype.ValueTypeName="";Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=ys;var zn=class extends Gt{constructor(e,t,n){super(e,t,n)}};zn.prototype.ValueTypeName="bool";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=hr;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Gt{constructor(e,t,n,r){super(e,t,n,r)}};Is.prototype.ValueTypeName="color";var Bs=class extends Gt{constructor(e,t,n,r){super(e,t,n,r)}};Bs.prototype.ValueTypeName="number";var Fs=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)jt.slerpFlat(s,0,a,l-o,a,l,c);return s}},Rr=class extends Gt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fs(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Gt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=hr;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Gt{constructor(e,t,n,r){super(e,t,n,r)}};Us.prototype.ValueTypeName="vector";var Os=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nf=new Os,Ns=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dr=class extends Pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mo=new ft,cc=new U,fc=new U,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cc.setFromMatrixPosition(e.matrixWorld),t.position.copy(cc),fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fc),t.updateMatrixWorld(),Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var fi=class extends Mr{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Co=class extends To{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Co}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zs=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ko="\\[\\]\\.:\\/",Yu=new RegExp("["+Ko+"]","g"),Qo="[^"+Ko+"]",Zu="[^"+Ko.replace("\\.","")+"]",Ju=/((?:WC+[\/:])*)/.source.replace("WC",Qo),ju=/(WCOD+)?/.source.replace("WCOD",Zu),Ku=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),Qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),$u=new RegExp("^"+Ju+ju+Ku+Qu+"$"),ed=["material","materials","bones","map"],Ro=class{constructor(e,t,n){let r=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yu,"")}static parseTrackName(e){let t=$u.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ed.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=Ro;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jg=new Float32Array(1);var Wi=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ge(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lr=class extends Ts{constructor(e=10,t=10,n=4473924,r=8947848){n=new We(n),r=new We(r);let s=t/2,a=e/t,o=e/2,c=[],l=[];for(let h=0,p=0,g=-o;h<=t;h++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);let y=h===s?n:r;y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3,y.toArray(l,p),p+=3}let u=new Rt;u.setAttribute("position",new _t(c,3)),u.setAttribute("color",new _t(l,3));let d=new br({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ir=class extends fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function $o(i,e,t,n){let r=td(n);switch(t){case Vo:return i*e;case Go:return i*e/r.components*r.byteLength;case $s:return i*e/r.components*r.byteLength;case Wo:return i*e*2/r.components*r.byteLength;case ea:return i*e*2/r.components*r.byteLength;case Ho:return i*e*3/r.components*r.byteLength;case Qt:return i*e*4/r.components*r.byteLength;case ta:return i*e*4/r.components*r.byteLength;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:case sa:return Math.max(i,16)*Math.max(e,8)/4;case na:case ra:return Math.max(i,8)*Math.max(e,8)/2;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _a:case ba:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ea:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function td(i){switch(i){case ln:case Oo:return{byteLength:1,components:1};case Xi:case No:case qi:return{byteLength:2,components:1};case Ks:case Qs:return{byteLength:2,components:4};case Wn:case js:case pn:return{byteLength:4,components:1};case zo:case ko:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function id(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,yd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,th=`PhysicalMaterial material;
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
#endif`,nh=`struct PhysicalMaterial {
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
}`,ih=`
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
#endif`,rh=`#if defined( RE_IndirectDiffuse )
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
#endif`,sh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ah=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ch=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hh=`#if defined( USE_POINTS_UV )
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
#endif`,ph=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vh=`#ifdef USE_MORPHTARGETS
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
#endif`,Ah=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_h=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eh=`#ifdef USE_NORMALMAP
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
#endif`,Th=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ch=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ph=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ih=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Oh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hh=`float getShadowMask() {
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
}`,Gh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wh=`#ifdef USE_SKINNING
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
#endif`,Xh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qh=`#ifdef USE_SKINNING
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
#endif`,Yh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kh=`#ifdef USE_TRANSMISSION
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
#endif`,Qh=`#ifdef USE_TRANSMISSION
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
#endif`,$h=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,fp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,_p=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Ep=`#define PHONG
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
}`,Tp=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:rd,alphahash_pars_fragment:sd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:fd,aomap_pars_fragment:ud,batching_pars_vertex:dd,batching_vertex:hd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:xd,bumpmap_pars_fragment:yd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Md,clipping_planes_vertex:Sd,color_fragment:_d,color_pars_fragment:bd,color_pars_vertex:wd,color_vertex:Ed,common:Td,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Pd,displacementmap_vertex:Dd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Id,colorspace_fragment:Bd,colorspace_pars_fragment:Fd,envmap_fragment:Ud,envmap_common_pars_fragment:Od,envmap_pars_fragment:Nd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:jd,envmap_vertex:kd,fog_vertex:Vd,fog_pars_vertex:Hd,fog_fragment:Gd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Zd,lights_pars_begin:Jd,lights_toon_fragment:Kd,lights_toon_pars_fragment:Qd,lights_phong_fragment:$d,lights_phong_pars_fragment:eh,lights_physical_fragment:th,lights_physical_pars_fragment:nh,lights_fragment_begin:ih,lights_fragment_maps:rh,lights_fragment_end:sh,logdepthbuf_fragment:ah,logdepthbuf_pars_fragment:oh,logdepthbuf_pars_vertex:lh,logdepthbuf_vertex:ch,map_fragment:fh,map_pars_fragment:uh,map_particle_fragment:dh,map_particle_pars_fragment:hh,metalnessmap_fragment:ph,metalnessmap_pars_fragment:mh,morphinstance_vertex:gh,morphcolor_vertex:xh,morphnormal_vertex:yh,morphtarget_pars_vertex:vh,morphtarget_vertex:Ah,normal_fragment_begin:Mh,normal_fragment_maps:Sh,normal_pars_fragment:_h,normal_pars_vertex:bh,normal_vertex:wh,normalmap_pars_fragment:Eh,clearcoat_normal_fragment_begin:Th,clearcoat_normal_fragment_maps:Ch,clearcoat_pars_fragment:Rh,iridescence_pars_fragment:Ph,opaque_fragment:Dh,packing:Lh,premultiplied_alpha_fragment:Ih,project_vertex:Bh,dithering_fragment:Fh,dithering_pars_fragment:Uh,roughnessmap_fragment:Oh,roughnessmap_pars_fragment:Nh,shadowmap_pars_fragment:zh,shadowmap_pars_vertex:kh,shadowmap_vertex:Vh,shadowmask_pars_fragment:Hh,skinbase_vertex:Gh,skinning_pars_vertex:Wh,skinning_vertex:Xh,skinnormal_vertex:qh,specularmap_fragment:Yh,specularmap_pars_fragment:Zh,tonemapping_fragment:Jh,tonemapping_pars_fragment:jh,transmission_fragment:Kh,transmission_pars_fragment:Qh,uv_pars_fragment:$h,uv_pars_vertex:ep,uv_vertex:tp,worldpos_vertex:np,background_vert:ip,background_frag:rp,backgroundCube_vert:sp,backgroundCube_frag:ap,cube_vert:op,cube_frag:lp,depth_vert:cp,depth_frag:fp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:hp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:xp,meshbasic_frag:yp,meshlambert_vert:vp,meshlambert_frag:Ap,meshmatcap_vert:Mp,meshmatcap_frag:Sp,meshnormal_vert:_p,meshnormal_frag:bp,meshphong_vert:wp,meshphong_frag:Ep,meshphysical_vert:Tp,meshphysical_frag:Cp,meshtoon_vert:Rp,meshtoon_frag:Pp,points_vert:Dp,points_frag:Lp,shadow_vert:Ip,shadow_frag:Bp,sprite_vert:Fp,sprite_frag:Up},le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},mn={basic:{uniforms:Et([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Et([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Et([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Et([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Et([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Et([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Et([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Et([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Et([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Et([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Et([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Et([le.common,le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Et([le.lights,le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};mn.physical={uniforms:Et([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Pa={r:0,b:0,g:0},pi=new on,Op=new ft;function Np(i,e,t,n,r,s,a){let o=new We(0),c=s===!0?0:1,l,u,d=null,h=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function y(b){let M=!1,T=g(b);T===null?f(o,c):T&&T.isColor&&(f(T,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let T=g(M);T&&(T.isCubeTexture||T.mapping===Br)?(u===void 0&&(u=new Mt(new ki(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:hi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pi.copy(M.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(pi)),u.material.toneMapped=qe.getTransfer(T.colorSpace)!==je,(d!==T||h!==T.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Mt(new li(2,2),new Ht({name:"BackgroundMaterial",uniforms:hi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=qe.getTransfer(T.colorSpace)!==je,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,h=T.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,M){b.getRGB(Pa,jo(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,M,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),c=M,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(o,c)},render:y,addToRenderList:m,dispose:w}}function zp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(A,P,I,N,H){let z=!1,F=d(N,I,P);s!==F&&(s=F,l(s.object)),z=p(A,N,I,H),z&&g(A,N,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(A,P,I,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function d(A,P,I){let N=I.wireframe===!0,H=n[A.id];H===void 0&&(H={},n[A.id]=H);let z=H[P.id];z===void 0&&(z={},H[P.id]=z);let F=z[N];return F===void 0&&(F=h(c()),z[N]=F),F}function h(A){let P=[],I=[],N=[];for(let H=0;H<t;H++)P[H]=0,I[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:N,object:A,attributes:{},index:null}}function p(A,P,I,N){let H=s.attributes,z=P.attributes,F=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let ae=H[V],he=z[V];if(he===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(he=A.instanceColor)),ae===void 0||ae.attribute!==he||he&&ae.data!==he.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function g(A,P,I,N){let H={},z=P.attributes,F=0,q=I.getAttributes();for(let V in q)if(q[V].location>=0){let ae=z[V];ae===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));let he={};he.attribute=ae,ae&&ae.data&&(he.data=ae.data),H[V]=he,F++}s.attributes=H,s.attributesNum=F,s.index=N}function y(){let A=s.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function m(A){f(A,0)}function f(A,P){let I=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;I[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),H[A]!==P&&(i.vertexAttribDivisor(A,P),H[A]=P)}function w(){let A=s.newAttributes,P=s.enabledAttributes;for(let I=0,N=P.length;I<N;I++)P[I]!==A[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function b(A,P,I,N,H,z,F){F===!0?i.vertexAttribIPointer(A,P,I,H,z):i.vertexAttribPointer(A,P,I,N,H,z)}function M(A,P,I,N){y();let H=N.attributes,z=I.getAttributes(),F=P.defaultAttributeValues;for(let q in z){let V=z[q];if(V.location>=0){let Q=H[q];if(Q===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let ae=Q.normalized,he=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;let Ye=Ee.buffer,Ue=Ee.type,re=Ee.bytesPerElement,G=Ue===i.INT||Ue===i.UNSIGNED_INT||Q.gpuType===js;if(Q.isInterleavedBufferAttribute){let J=Q.data,oe=J.stride,Te=Q.offset;if(J.isInstancedInterleavedBuffer){for(let ge=0;ge<V.locationSize;ge++)f(V.location+ge,J.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<V.locationSize;ge++)m(V.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let ge=0;ge<V.locationSize;ge++)b(V.location+ge,he/V.locationSize,Ue,ae,oe*re,(Te+he/V.locationSize*ge)*re,G)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)f(V.location+J,Q.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<V.locationSize;J++)m(V.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let J=0;J<V.locationSize;J++)b(V.location+J,he/V.locationSize,Ue,ae,he*re,he/V.locationSize*J*re,G)}}else if(F!==void 0){let ae=F[q];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}w()}function T(){D();for(let A in n){let P=n[A];for(let I in P){let N=P[I];for(let H in N)u(N[H].object),delete N[H];delete P[I]}delete n[A]}}function R(A){if(n[A.id]===void 0)return;let P=n[A.id];for(let I in P){let N=P[I];for(let H in N)u(N[H].object),delete N[H];delete P[I]}delete n[A.id]}function E(A){for(let P in n){let I=n[P];if(I[A.id]===void 0)continue;let N=I[A.id];for(let H in N)u(N[H].object),delete N[H];delete I[A.id]}}function D(){S(),a=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function kp(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*h[y];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Vp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==Qt&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let D=E===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ln&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==pn&&!D)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:T,maxSamples:R}}function Hp(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Zt,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let w=s?0:n,b=w*4,M=f.clippingState||null;c.value=M,M=u(g,h,b,p);for(let T=0;T!==b;++T)M[T]=t[T];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,M=p;b!==y;++b,M+=4)a.copy(d[b]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Gp(i){let e=new WeakMap;function t(a,o){return o===Ys?a.mapping=ui:o===Zs&&(a.mapping=di),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ys||o===Zs)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new _s(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ki=4,rf=[.125,.215,.35,.446,.526,.582],xi=20,el=new fi,sf=new We,tl=null,nl=0,il=0,rl=!1,gi=(1+Math.sqrt(5))/2,ji=1/gi,af=[new U(-gi,ji,0),new U(gi,ji,0),new U(-ji,0,gi),new U(ji,0,gi),new U(0,gi,-ji),new U(0,gi,ji),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Wp=new U,Ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=Wp}=s;tl=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tl,nl,il),this._renderer.xr.enabled=rl,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ui||e.mapping===di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tl=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:qi,format:Qt,colorSpace:ri,depthBuffer:!1},r=of(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(s)),this._blurMaterial=qp(s,e,t)}return r}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,el)}_sceneToCubeUV(e,t,n,r,s){let c=new It(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(sf),d.toneMapping=Cn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let y=new oi({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),m=new Mt(new ki,y),f=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,f=!0):(y.color.copy(sf),f=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):M===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));let T=this._cubeSize;Da(r,M*T,b>2?T:0,T,T),d.setRenderTarget(r),f&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ui||e.mapping===di;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Mt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Da(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,el)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=af[(r-s-1)%af.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Mt(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*xi-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):xi;m>xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let f=[],w=0;for(let E=0;E<xi;++E){let D=E/y,S=Math.exp(-D*D/2);f.push(S),E===0?w+=S:E<m&&(w+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let M=this._sizeLods[r],T=3*M*(r>b-Ki?r-b+Ki:0),R=4*(this._cubeSize-M);Da(t,T,R,3*M,2*M),c.setRenderTarget(t),c.render(d,el)}};function Xp(i){let e=[],t=[],n=[],r=i,s=i-Ki+1+rf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-Ki?c=rf[a-i+Ki-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,y=3,m=2,f=1,w=new Float32Array(y*g*p),b=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let R=0;R<p;R++){let E=R%3*2/3-1,D=R>2?0:-1,S=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];w.set(S,y*g*R),b.set(h,m*g*R);let A=[R,R,R,R,R,R];M.set(A,f*g*R)}let T=new Rt;T.setAttribute("position",new pt(w,y)),T.setAttribute("uv",new pt(b,m)),T.setAttribute("faceIndex",new pt(M,f)),e.push(T),r>Ki&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function of(i,e,t){let n=new un(i,e,t);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function qp(i,e,t){let n=new Float32Array(xi),r=new U(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function lf(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function cf(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function pl(){return`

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
	`}function Yp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ys||c===Zs,u=c===ui||c===di;if(l||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ia(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Ia(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Zp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ni("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Jp(i,e,t,n){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function l(d){let h=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let b=0,M=w.length;b<M;b+=3){let T=w[b+0],R=w[b+1],E=w[b+2];h.push(T,R,R,E,E,T)}}else if(g!==void 0){let w=g.array;y=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){let T=b+0,R=b+1,E=b+2;h.push(T,R,R,E,E,T)}}else return;let m=new(Jo(h)?Ar:vr)(h,1);m.version=y;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function jp(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*a),t.update(p,n,1)}function l(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*a,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(h,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,y,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*y[w];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Kp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Qp(i,e,t){let n=new WeakMap,r=new ot;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let S=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*T*4*d),E=new xr(R,M,T,d);E.type=pn,E.needsUpdate=!0;let D=b*4;for(let A=0;A<d;A++){let P=m[A],I=f[A],N=w[A],H=M*T*4*A;for(let z=0;z<P.count;z++){let F=z*D;p===!0&&(r.fromBufferAttribute(P,z),R[H+F+0]=r.x,R[H+F+1]=r.y,R[H+F+2]=r.z,R[H+F+3]=0),g===!0&&(r.fromBufferAttribute(I,z),R[H+F+4]=r.x,R[H+F+5]=r.y,R[H+F+6]=r.z,R[H+F+7]=0),y===!0&&(r.fromBufferAttribute(N,z),R[H+F+8]=r.x,R[H+F+9]=r.y,R[H+F+10]=r.z,R[H+F+11]=N.itemSize===4?r.w:1)}}h={count:d,texture:E,size:new Be(M,T)},n.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function $p(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Cf=new Bt,ff=new Er(1,1),Rf=new xr,Pf=new Ms,Df=new Sr,uf=[],df=[],hf=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function $i(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=uf[r];if(s===void 0&&(s=new Float32Array(r),uf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function em(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(gt(t,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),xt(t,n)}}function sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(gt(t,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),xt(t,n)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(gt(t,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),xt(t,n)}}function om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function um(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function mm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ff.compareFunction=qo,s=ff):s=Cf,t.setTexture2D(e||s,r)}function gm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Pf,r)}function xm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Df,r)}function ym(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Rf,r)}function vm(i){switch(i){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return rm;case 35675:return sm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return fm;case 5125:return um;case 36294:return dm;case 36295:return hm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return ym}}function Am(i,e){i.uniform1fv(this.addr,e)}function Mm(i,e){let t=$i(e,this.size,2);i.uniform2fv(this.addr,t)}function Sm(i,e){let t=$i(e,this.size,3);i.uniform3fv(this.addr,t)}function _m(i,e){let t=$i(e,this.size,4);i.uniform4fv(this.addr,t)}function bm(i,e){let t=$i(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wm(i,e){let t=$i(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Em(i,e){let t=$i(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tm(i,e){i.uniform1iv(this.addr,e)}function Cm(i,e){i.uniform2iv(this.addr,e)}function Rm(i,e){i.uniform3iv(this.addr,e)}function Pm(i,e){i.uniform4iv(this.addr,e)}function Dm(i,e){i.uniform1uiv(this.addr,e)}function Lm(i,e){i.uniform2uiv(this.addr,e)}function Im(i,e){i.uniform3uiv(this.addr,e)}function Bm(i,e){i.uniform4uiv(this.addr,e)}function Fm(i,e,t){let n=this.cache,r=e.length,s=Fa(t,r);gt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Cf,s[a])}function Um(i,e,t){let n=this.cache,r=e.length,s=Fa(t,r);gt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Pf,s[a])}function Om(i,e,t){let n=this.cache,r=e.length,s=Fa(t,r);gt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Df,s[a])}function Nm(i,e,t){let n=this.cache,r=e.length,s=Fa(t,r);gt(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Rf,s[a])}function zm(i){switch(i){case 5126:return Am;case 35664:return Mm;case 35665:return Sm;case 35666:return _m;case 35674:return bm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Lm;case 36295:return Im;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Nm}}var al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}},ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zm(t.type)}},ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function gf(i,e){i.seq.push(e),i.map[e.id]=e}function km(i,e,t){let n=i.name,r=n.length;for(sl.lastIndex=0;;){let s=sl.exec(n),a=sl.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){gf(t,l===void 0?new al(o,i,e):new ol(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ll(o),gf(t,d)),t=d}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);km(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vm=37297,Hm=0;function Gm(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yf=new Ne;function Wm(i){qe._getMatrix(yf,qe.workingColorSpace,i);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Gm(i.getShaderSource(e),o)}else return s}function Xm(i,e){let t=Wm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qm(i,e){let t;switch(e){case Bc:t="Linear";break;case Fc:t="Reinhard";break;case Uc:t="Cineon";break;case Oc:t="ACESFilmic";break;case zc:t="AgX";break;case kc:t="Neutral";break;case Nc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var La=new U;function Ym(){qe.getLuminanceCoefficients(La);let i=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Jm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Vr(i){return i!==""}function Af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(Km,$m)}var Qm=new Map;function $m(i,e){let t=He[e];if(t===void 0){let n=Qm.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cl(t)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(i){return i.replace(eg,tg)}function tg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ng(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Do?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(e="SHADOWMAP_TYPE_VSM"),e}function ig(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ui:case di:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===di&&(e="ENVMAP_MODE_REFRACTION"),e}function sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case Lc:e="ENVMAP_BLENDING_MIX";break;case Ic:e="ENVMAP_BLENDING_ADD";break}return e}function ag(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function og(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ng(t),l=ig(t),u=rg(t),d=sg(t),h=ag(t),p=Zm(t),g=Jm(s),y=r.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),f.length>0&&(f+=`
`)):(m=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),f=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?He.tonemapping_pars_fragment:"",t.toneMapping!==Cn?qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Xm("linearToOutputTexel",t.outputColorSpace),Ym(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=cl(a),a=Af(a,t),a=Mf(a,t),o=cl(o),o=Af(o,t),o=Mf(o,t),a=Sf(a),o=Sf(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Yo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+a,M=w+f+o,T=xf(r,r.VERTEX_SHADER,b),R=xf(r,r.FRAGMENT_SHADER,M);r.attachShader(y,T),r.attachShader(y,R),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(P){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(y)||"",N=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(R)||"",z=I.trim(),F=N.trim(),q=H.trim(),V=!0,Q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,T,R);else{let ae=vf(r,T,"vertex"),he=vf(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+ae+`
`+he)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||q==="")&&(Q=!1);Q&&(P.diagnostics={runnable:V,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:f}})}r.deleteShader(T),r.deleteShader(R),D=new Qi(r,y),S=jm(r,y)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(y,Vm)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=R,this}var lg=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ul(e),t.set(e,n)),n}},ul=class{constructor(e){this.id=lg++,this.code=e,this.usedTimes=0}};function cg(i,e,t,n,r,s,a){let o=new yr,c=new fl,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,A,P,I,N){let H=I.fog,z=N.geometry,F=S.isMeshStandardMaterial?I.environment:null,q=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),V=q&&q.mapping===Br?q.image.height:null,Q=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,he=ae!==void 0?ae.length:0,Ee=0;z.morphAttributes.position!==void 0&&(Ee=1),z.morphAttributes.normal!==void 0&&(Ee=2),z.morphAttributes.color!==void 0&&(Ee=3);let Ye,Ue,re,G;if(Q){let Je=mn[Q];Ye=Je.vertexShader,Ue=Je.fragmentShader}else Ye=S.vertexShader,Ue=S.fragmentShader,c.update(S),re=c.getVertexShaderID(S),G=c.getFragmentShaderID(S);let J=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,ge=N.isBatchedMesh===!0,ke=!!S.map,ht=!!S.matcap,C=!!q,it=!!S.aoMap,Oe=!!S.lightMap,Le=!!S.bumpMap,Ae=!!S.normalMap,rt=!!S.displacementMap,Me=!!S.emissiveMap,Ve=!!S.metalnessMap,vt=!!S.roughnessMap,ut=S.anisotropy>0,_=S.clearcoat>0,x=S.dispersion>0,k=S.iridescence>0,Z=S.sheen>0,K=S.transmission>0,Y=ut&&!!S.anisotropyMap,we=_&&!!S.clearcoatMap,ie=_&&!!S.clearcoatNormalMap,Se=_&&!!S.clearcoatRoughnessMap,_e=k&&!!S.iridescenceMap,te=k&&!!S.iridescenceThicknessMap,de=Z&&!!S.sheenColorMap,De=Z&&!!S.sheenRoughnessMap,be=!!S.specularMap,fe=!!S.specularColorMap,ze=!!S.specularIntensityMap,L=K&&!!S.transmissionMap,ne=K&&!!S.thicknessMap,se=!!S.gradientMap,me=!!S.alphaMap,$=S.alphaTest>0,j=!!S.alphaHash,ve=!!S.extensions,Fe=Cn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let et={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:Ue,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:G,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ge,batchingColor:ge&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ri,alphaToCoverage:!!S.alphaToCoverage,map:ke,matcap:ht,envMap:C,envMapMode:C&&q.mapping,envMapCubeUVHeight:V,aoMap:it,lightMap:Oe,bumpMap:Le,normalMap:Ae,displacementMap:h&&rt,emissiveMap:Me,normalMapObjectSpace:Ae&&S.normalMapType===Wc,normalMapTangentSpace:Ae&&S.normalMapType===Xo,metalnessMap:Ve,roughnessMap:vt,anisotropy:ut,anisotropyMap:Y,clearcoat:_,clearcoatMap:we,clearcoatNormalMap:ie,clearcoatRoughnessMap:Se,dispersion:x,iridescence:k,iridescenceMap:_e,iridescenceThicknessMap:te,sheen:Z,sheenColorMap:de,sheenRoughnessMap:De,specularMap:be,specularColorMap:fe,specularIntensityMap:ze,transmission:K,transmissionMap:L,thicknessMap:ne,gradientMap:se,opaque:S.transparent===!1&&S.blending===ni&&S.alphaToCoverage===!1,alphaMap:me,alphaTest:$,alphaHash:j,combine:S.combine,mapUv:ke&&y(S.map.channel),aoMapUv:it&&y(S.aoMap.channel),lightMapUv:Oe&&y(S.lightMap.channel),bumpMapUv:Le&&y(S.bumpMap.channel),normalMapUv:Ae&&y(S.normalMap.channel),displacementMapUv:rt&&y(S.displacementMap.channel),emissiveMapUv:Me&&y(S.emissiveMap.channel),metalnessMapUv:Ve&&y(S.metalnessMap.channel),roughnessMapUv:vt&&y(S.roughnessMap.channel),anisotropyMapUv:Y&&y(S.anisotropyMap.channel),clearcoatMapUv:we&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&y(S.sheenRoughnessMap.channel),specularMapUv:be&&y(S.specularMap.channel),specularColorMapUv:fe&&y(S.specularColorMap.channel),specularIntensityMapUv:ze&&y(S.specularIntensityMap.channel),transmissionMapUv:L&&y(S.transmissionMap.channel),thicknessMapUv:ne&&y(S.thicknessMap.channel),alphaMapUv:me&&y(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ae||ut),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(ke||me),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ee,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ke&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===je,decodeVideoTextureEmissive:Me&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kt,flipSided:S.side===Pt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&S.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function f(S){let A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)A.push(P),A.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(A,S),b(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function w(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function b(S,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),A.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let A=g[S.type],P;if(A){let I=mn[A];P=tf.clone(I.uniforms)}else P=S.uniforms;return P}function T(S,A){let P;for(let I=0,N=u.length;I<N;I++){let H=u[I];if(H.cacheKey===A){P=H,++P.usedTimes;break}}return P===void 0&&(P=new og(i,A,S,s),u.push(P)),P}function R(S){if(--S.usedTimes===0){let A=u.indexOf(S);u[A]=u[u.length-1],u.pop(),S.destroy()}}function E(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:T,releaseProgram:R,releaseShaderCache:E,programs:u,dispose:D}}function fg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ug(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,h,p,g,y,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=y,f.group=m),e++,f}function o(d,h,p,g,y,m){let f=a(d,h,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,h,p,g,y,m){let f=a(d,h,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||ug),n.length>1&&n.sort(h||bf),r.length>1&&r.sort(h||bf)}function u(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function dg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new wf,i.set(n,[a])):r>=s.length?(a=new wf,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new We};break;case"SpotLight":t={position:new U,direction:new U,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mg=0;function gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){let e=new hg,t=pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let r=new U,s=new ft,a=new ft;function o(l){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,w=0,b=0,M=0,T=0,R=0,E=0;l.sort(gg);for(let S=0,A=l.length;S<A;S++){let P=l[S],I=P.color,N=P.intensity,H=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*N,d+=I.g*N,h+=I.b*N;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],N);E++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,V=t.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=F,p++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(I).multiplyScalar(N),F.distance=H,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[y]=F;let q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[y]=q.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=z,M++}y++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(I).multiplyScalar(N),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=F,m++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let q=P.shadow,V=t.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=F,g++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(N),F.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[f]=F,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==M||D.numSpotMaps!==T||D.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,D.directionalLength=p,D.pointLength=g,D.spotLength=y,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=M,D.numSpotMaps=T,D.numLightProbes=E,n.version=mg++)}function c(l,u){let d=0,h=0,p=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),d++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let M=n.point[h];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function Ef(i){let e=new xg(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function yg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Ef(i),e.set(r,[o])):s>=a.length?(o=new Ef(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Mg(i,e,t){let n=new Hi,r=new Be,s=new Be,a=new ot,o=new Cs({depthPacking:Gc}),c=new Rs,l={},u=t.maxTextureSize,d={[wn]:Pt,[Pt]:wn,[Kt]:Kt},h=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:vg,fragmentShader:Ag}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let f=this.type;this.render=function(R,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Tn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=f!==hn&&this.type===hn,H=f===hn&&this.type!==hn;for(let z=0,F=R.length;z<F;z++){let q=R[z],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Q=V.getFrameExtents();if(r.multiply(Q),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,V.mapSize.y=s.y)),V.map===null||N===!0||H===!0){let he=this.type!==hn?{minFilter:Jt,magFilter:Jt}:{};V.map!==null&&V.map.dispose(),V.map=new un(r.x,r.y,he),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ae=V.getViewportCount();for(let he=0;he<ae;he++){let Ee=V.getViewport(he);a.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),I.viewport(a),V.updateMatrices(q,he),n=V.getFrustum(),M(E,D,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===hn&&w(V,D),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,A,P)};function w(R,E){let D=e.update(y);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new un(r.x,r.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,D,h,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,D,p,y,null)}function b(R,E,D,S){let A=null,P=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)A=P;else if(A=D.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=A.uuid,N=E.uuid,H=l[I];H===void 0&&(H={},l[I]=H);let z=H[N];z===void 0&&(z=A.clone(),H[N]=z,E.addEventListener("dispose",T)),A=z}if(A.visible=E.visible,A.wireframe=E.wireframe,S===hn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:d[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,D.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=D}return A}function M(R,E,D,S,A){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&A===hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let N=e.update(R),H=R.material;if(Array.isArray(H)){let z=N.groups;for(let F=0,q=z.length;F<q;F++){let V=z[F],Q=H[V.materialIndex];if(Q&&Q.visible){let ae=b(R,Q,S,A);R.onBeforeShadow(i,R,E,D,N,ae,V),i.renderBufferDirect(D,null,N,ae,R,V),R.onAfterShadow(i,R,E,D,N,ae,V)}}}else if(H.visible){let z=b(R,H,S,A);R.onBeforeShadow(i,R,E,D,N,z,null),i.renderBufferDirect(D,null,N,z,R,null),R.onAfterShadow(i,R,E,D,N,z,null)}}let I=R.children;for(let N=0,H=I.length;N<H;N++)M(I[N],E,D,S,A)}function T(R){R.target.removeEventListener("dispose",T);for(let D in l){let S=l[D],A=R.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}var Sg={[ks]:Vs,[Hs]:Xs,[Gs]:qs,[ii]:Ws,[Vs]:ks,[Xs]:Hs,[qs]:Gs,[Ws]:ii};function _g(i,e){function t(){let L=!1,ne=new ot,se=null,me=new ot(0,0,0,0);return{setMask:function($){se!==$&&!L&&(i.colorMask($,$,$,$),se=$)},setLocked:function($){L=$},setClear:function($,j,ve,Fe,et){et===!0&&($*=Fe,j*=Fe,ve*=Fe),ne.set($,j,ve,Fe),me.equals(ne)===!1&&(i.clearColor($,j,ve,Fe),me.copy(ne))},reset:function(){L=!1,se=null,me.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,se=null,me=null,$=null;return{setReversed:function(j){if(ne!==j){let ve=e.get("EXT_clip_control");j?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ne=j;let Fe=$;$=null,this.setClear(Fe)}},getReversed:function(){return ne},setTest:function(j){j?J(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(j){se!==j&&!L&&(i.depthMask(j),se=j)},setFunc:function(j){if(ne&&(j=Sg[j]),me!==j){switch(j){case ks:i.depthFunc(i.NEVER);break;case Vs:i.depthFunc(i.ALWAYS);break;case Hs:i.depthFunc(i.LESS);break;case ii:i.depthFunc(i.LEQUAL);break;case Gs:i.depthFunc(i.EQUAL);break;case Ws:i.depthFunc(i.GEQUAL);break;case Xs:i.depthFunc(i.GREATER);break;case qs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=j}},setLocked:function(j){L=j},setClear:function(j){$!==j&&(ne&&(j=1-j),i.clearDepth(j),$=j)},reset:function(){L=!1,se=null,me=null,$=null,ne=!1}}}function r(){let L=!1,ne=null,se=null,me=null,$=null,j=null,ve=null,Fe=null,et=null;return{setTest:function(Je){L||(Je?J(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Je){ne!==Je&&!L&&(i.stencilMask(Je),ne=Je)},setFunc:function(Je,yn,cn){(se!==Je||me!==yn||$!==cn)&&(i.stencilFunc(Je,yn,cn),se=Je,me=yn,$=cn)},setOp:function(Je,yn,cn){(j!==Je||ve!==yn||Fe!==cn)&&(i.stencilOp(Je,yn,cn),j=Je,ve=yn,Fe=cn)},setLocked:function(Je){L=Je},setClear:function(Je){et!==Je&&(i.clearStencil(Je),et=Je)},reset:function(){L=!1,ne=null,se=null,me=null,$=null,j=null,ve=null,Fe=null,et=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,w=null,b=null,M=null,T=null,R=null,E=new We(0,0,0),D=0,S=!1,A=null,P=null,I=null,N=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=q>=2);let Q=null,ae={},he=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Ye=new ot().fromArray(he),Ue=new ot().fromArray(Ee);function re(L,ne,se,me){let $=new Uint8Array(4),j=i.createTexture();i.bindTexture(L,j),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<se;ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(ne+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return j}let G={};G[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(ii),Le(!1),Ae(Po),J(i.CULL_FACE),it(Tn);function J(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function oe(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function Te(L,ne){return d[L]!==ne?(i.bindFramebuffer(L,ne),d[L]=ne,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ge(L,ne){let se=p,me=!1;if(L){se=h.get(ne),se===void 0&&(se=[],h.set(ne,se));let $=L.textures;if(se.length!==$.length||se[0]!==i.COLOR_ATTACHMENT0){for(let j=0,ve=$.length;j<ve;j++)se[j]=i.COLOR_ATTACHMENT0+j;se.length=$.length,me=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,me=!0);me&&i.drawBuffers(se)}function ke(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let ht={[Nn]:i.FUNC_ADD,[mc]:i.FUNC_SUBTRACT,[gc]:i.FUNC_REVERSE_SUBTRACT};ht[xc]=i.MIN,ht[yc]=i.MAX;let C={[vc]:i.ZERO,[Ac]:i.ONE,[Mc]:i.SRC_COLOR,[ps]:i.SRC_ALPHA,[Tc]:i.SRC_ALPHA_SATURATE,[wc]:i.DST_COLOR,[_c]:i.DST_ALPHA,[Sc]:i.ONE_MINUS_SRC_COLOR,[ms]:i.ONE_MINUS_SRC_ALPHA,[Ec]:i.ONE_MINUS_DST_COLOR,[bc]:i.ONE_MINUS_DST_ALPHA,[Cc]:i.CONSTANT_COLOR,[Rc]:i.ONE_MINUS_CONSTANT_COLOR,[Pc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function it(L,ne,se,me,$,j,ve,Fe,et,Je){if(L===Tn){y===!0&&(oe(i.BLEND),y=!1);return}if(y===!1&&(J(i.BLEND),y=!0),L!==pc){if(L!==m||Je!==S){if((f!==Nn||M!==Nn)&&(i.blendEquation(i.FUNC_ADD),f=Nn,M=Nn),Je)switch(L){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case Io:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Io:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,T=null,R=null,E.set(0,0,0),D=0,m=L,S=Je}return}$=$||ne,j=j||se,ve=ve||me,(ne!==f||$!==M)&&(i.blendEquationSeparate(ht[ne],ht[$]),f=ne,M=$),(se!==w||me!==b||j!==T||ve!==R)&&(i.blendFuncSeparate(C[se],C[me],C[j],C[ve]),w=se,b=me,T=j,R=ve),(Fe.equals(E)===!1||et!==D)&&(i.blendColor(Fe.r,Fe.g,Fe.b,et),E.copy(Fe),D=et),m=L,S=!1}function Oe(L,ne){L.side===Kt?oe(i.CULL_FACE):J(i.CULL_FACE);let se=L.side===Pt;ne&&(se=!se),Le(se),L.blending===ni&&L.transparent===!1?it(Tn):it(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let me=L.stencilWrite;o.setTest(me),me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Me(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(L){A!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),A=L)}function Ae(L){L!==uc?(J(i.CULL_FACE),L!==P&&(L===Po?i.cullFace(i.BACK):L===dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),P=L}function rt(L){L!==I&&(F&&i.lineWidth(L),I=L)}function Me(L,ne,se){L?(J(i.POLYGON_OFFSET_FILL),(N!==ne||H!==se)&&(i.polygonOffset(ne,se),N=ne,H=se)):oe(i.POLYGON_OFFSET_FILL)}function Ve(L){L?J(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function vt(L){L===void 0&&(L=i.TEXTURE0+z-1),Q!==L&&(i.activeTexture(L),Q=L)}function ut(L,ne,se){se===void 0&&(Q===null?se=i.TEXTURE0+z-1:se=Q);let me=ae[se];me===void 0&&(me={type:void 0,texture:void 0},ae[se]=me),(me.type!==L||me.texture!==ne)&&(Q!==se&&(i.activeTexture(se),Q=se),i.bindTexture(L,ne||G[L]),me.type=L,me.texture=ne)}function _(){let L=ae[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(L){Ye.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ye.copy(L))}function De(L){Ue.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ue.copy(L))}function be(L,ne){let se=l.get(ne);se===void 0&&(se=new WeakMap,l.set(ne,se));let me=se.get(L);me===void 0&&(me=i.getUniformBlockIndex(ne,L.name),se.set(L,me))}function fe(L,ne){let me=l.get(ne).get(L);c.get(ne)!==me&&(i.uniformBlockBinding(ne,me,L.__bindingPointIndex),c.set(ne,me))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,ae={},d={},h=new WeakMap,p=[],g=null,y=!1,m=null,f=null,w=null,b=null,M=null,T=null,R=null,E=new We(0,0,0),D=0,S=!1,A=null,P=null,I=null,N=null,H=null,Ye.set(0,0,i.canvas.width,i.canvas.height),Ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:oe,bindFramebuffer:Te,drawBuffers:ge,useProgram:ke,setBlending:it,setMaterial:Oe,setFlipSided:Le,setCullFace:Ae,setLineWidth:rt,setPolygonOffset:Me,setScissorTest:Ve,activeTexture:vt,bindTexture:ut,unbindTexture:_,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:_e,texImage3D:te,updateUBOMapping:be,uniformBlockBinding:fe,texStorage2D:ie,texStorage3D:Se,texSubImage2D:Z,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:we,scissor:de,viewport:De,reset:ze}}function bg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,x){return p?new OffscreenCanvas(_,x):gr("canvas")}function y(_,x,k){let Z=1,K=ut(_);if((K.width>k||K.height>k)&&(Z=k/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let Y=Math.floor(Z*K.width),we=Math.floor(Z*K.height);d===void 0&&(d=g(Y,we));let ie=x?g(Y,we):d;return ie.width=Y,ie.height=we,ie.getContext("2d").drawImage(_,0,0,Y,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+we+")."),ie}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),_;return _}function m(_){return _.generateMipmaps}function f(_){i.generateMipmap(_)}function w(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(_,x,k,Z,K=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let Y=x;if(x===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),x===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let we=K?pr:qe.getTransfer(Z);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=we===je?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function M(_,x){let k;return _?x===null||x===Wn||x===Yi?k=i.DEPTH24_STENCIL8:x===pn?k=i.DEPTH32F_STENCIL8:x===Xi&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Wn||x===Yi?k=i.DEPTH_COMPONENT24:x===pn?k=i.DEPTH_COMPONENT32F:x===Xi&&(k=i.DEPTH_COMPONENT16),k}function T(_,x){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==Jt&&_.minFilter!==an?Math.log2(Math.max(x.width,x.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?x.mipmaps.length:1}function R(_){let x=_.target;x.removeEventListener("dispose",R),D(x),x.isVideoTexture&&u.delete(x)}function E(_){let x=_.target;x.removeEventListener("dispose",E),A(x)}function D(_){let x=n.get(_);if(x.__webglInit===void 0)return;let k=_.source,Z=h.get(k);if(Z){let K=Z[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(_),Object.keys(Z).length===0&&h.delete(k)}n.remove(_)}function S(_){let x=n.get(_);i.deleteTexture(x.__webglTexture);let k=_.source,Z=h.get(k);delete Z[x.__cacheKey],a.memory.textures--}function A(_){let x=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let K=0;K<x.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=_.textures;for(let Z=0,K=k.length;Z<K;Z++){let Y=n.get(k[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(_)}let P=0;function I(){P=0}function N(){let _=P;return _>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+r.maxTextures),P+=1,_}function H(_){let x=[];return x.push(_.wrapS),x.push(_.wrapT),x.push(_.wrapR||0),x.push(_.magFilter),x.push(_.minFilter),x.push(_.anisotropy),x.push(_.internalFormat),x.push(_.format),x.push(_.type),x.push(_.generateMipmaps),x.push(_.premultiplyAlpha),x.push(_.flipY),x.push(_.unpackAlignment),x.push(_.colorSpace),x.join()}function z(_,x){let k=n.get(_);if(_.isVideoTexture&&Ve(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&k.__version!==_.version){let Z=_.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(k,_,x);return}}else _.isExternalTexture&&(k.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function F(_,x){let k=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&k.__version!==_.version){G(k,_,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function q(_,x){let k=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&k.__version!==_.version){G(k,_,x);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function V(_,x){let k=n.get(_);if(_.version>0&&k.__version!==_.version){J(k,_,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let Q={[gs]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[xs]:i.MIRRORED_REPEAT},ae={[Jt]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Js]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},he={[Xc]:i.NEVER,[Kc]:i.ALWAYS,[qc]:i.LESS,[qo]:i.LEQUAL,[Yc]:i.EQUAL,[jc]:i.GEQUAL,[Zc]:i.GREATER,[Jc]:i.NOTEQUAL};function Ee(_,x){if(x.type===pn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===an||x.magFilter===Js||x.magFilter===Fr||x.magFilter===Gn||x.minFilter===an||x.minFilter===Js||x.minFilter===Fr||x.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,Q[x.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Q[x.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Q[x.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ae[x.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ae[x.minFilter]),x.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,he[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Jt||x.minFilter!==Fr&&x.minFilter!==Gn||x.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ye(_,x){let k=!1;_.__webglInit===void 0&&(_.__webglInit=!0,x.addEventListener("dispose",R));let Z=x.source,K=h.get(Z);K===void 0&&(K={},h.set(Z,K));let Y=H(x);if(Y!==_.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[Y].usedTimes++;let we=K[_.__cacheKey];we!==void 0&&(K[_.__cacheKey].usedTimes--,we.usedTimes===0&&S(x)),_.__cacheKey=Y,_.__webglTexture=K[Y].texture}return k}function Ue(_,x,k){return Math.floor(Math.floor(_/k)/x)}function re(_,x,k,Z){let Y=_.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,Z,x.data);else{Y.sort((te,de)=>te.start-de.start);let we=0;for(let te=1;te<Y.length;te++){let de=Y[we],De=Y[te],be=de.start+de.count,fe=Ue(De.start,x.width,4),ze=Ue(de.start,x.width,4);De.start<=be+1&&fe===ze&&Ue(De.start+De.count-1,x.width,4)===fe?de.count=Math.max(de.count,De.start+De.count-de.start):(++we,Y[we]=De)}Y.length=we+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),_e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let te=0,de=Y.length;te<de;te++){let De=Y[te],be=Math.floor(De.start/4),fe=Math.ceil(De.count/4),ze=be%x.width,L=Math.floor(be/x.width),ne=fe,se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,ze,L,ne,se,k,Z,x.data)}_.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function G(_,x,k){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let K=Ye(_,x),Y=x.source;t.bindTexture(Z,_.__webglTexture,i.TEXTURE0+k);let we=n.get(Y);if(Y.version!==we.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let ie=qe.getPrimaries(qe.workingColorSpace),Se=x.colorSpace===Rn?null:qe.getPrimaries(x.colorSpace),_e=x.colorSpace===Rn||ie===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let te=y(x.image,!1,r.maxTextureSize);te=vt(x,te);let de=s.convert(x.format,x.colorSpace),De=s.convert(x.type),be=b(x.internalFormat,de,De,x.colorSpace,x.isVideoTexture);Ee(Z,x);let fe,ze=x.mipmaps,L=x.isVideoTexture!==!0,ne=we.__version===void 0||K===!0,se=Y.dataReady,me=T(x,te);if(x.isDepthTexture)be=M(x.format===Zi,x.type),ne&&(L?t.texStorage2D(i.TEXTURE_2D,1,be,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,be,te.width,te.height,0,de,De,null));else if(x.isDataTexture)if(ze.length>0){L&&ne&&t.texStorage2D(i.TEXTURE_2D,me,be,ze[0].width,ze[0].height);for(let $=0,j=ze.length;$<j;$++)fe=ze[$],L?se&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,fe.width,fe.height,de,De,fe.data):t.texImage2D(i.TEXTURE_2D,$,be,fe.width,fe.height,0,de,De,fe.data);x.generateMipmaps=!1}else L?(ne&&t.texStorage2D(i.TEXTURE_2D,me,be,te.width,te.height),se&&re(x,te,de,De)):t.texImage2D(i.TEXTURE_2D,0,be,te.width,te.height,0,de,De,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,be,ze[0].width,ze[0].height,te.depth);for(let $=0,j=ze.length;$<j;$++)if(fe=ze[$],x.format!==Qt)if(de!==null)if(L){if(se)if(x.layerUpdates.size>0){let ve=$o(fe.width,fe.height,x.format,x.type);for(let Fe of x.layerUpdates){let et=fe.data.subarray(Fe*ve/fe.data.BYTES_PER_ELEMENT,(Fe+1)*ve/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Fe,fe.width,fe.height,1,de,et)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,fe.width,fe.height,te.depth,de,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,be,fe.width,fe.height,te.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,fe.width,fe.height,te.depth,de,De,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,be,fe.width,fe.height,te.depth,0,de,De,fe.data)}else{L&&ne&&t.texStorage2D(i.TEXTURE_2D,me,be,ze[0].width,ze[0].height);for(let $=0,j=ze.length;$<j;$++)fe=ze[$],x.format!==Qt?de!==null?L?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,$,be,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?se&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,fe.width,fe.height,de,De,fe.data):t.texImage2D(i.TEXTURE_2D,$,be,fe.width,fe.height,0,de,De,fe.data)}else if(x.isDataArrayTexture)if(L){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,be,te.width,te.height,te.depth),se)if(x.layerUpdates.size>0){let $=$o(te.width,te.height,x.format,x.type);for(let j of x.layerUpdates){let ve=te.data.subarray(j*$/te.data.BYTES_PER_ELEMENT,(j+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,te.width,te.height,1,de,De,ve)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,De,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,te.width,te.height,te.depth,0,de,De,te.data);else if(x.isData3DTexture)L?(ne&&t.texStorage3D(i.TEXTURE_3D,me,be,te.width,te.height,te.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,De,te.data)):t.texImage3D(i.TEXTURE_3D,0,be,te.width,te.height,te.depth,0,de,De,te.data);else if(x.isFramebufferTexture){if(ne)if(L)t.texStorage2D(i.TEXTURE_2D,me,be,te.width,te.height);else{let $=te.width,j=te.height;for(let ve=0;ve<me;ve++)t.texImage2D(i.TEXTURE_2D,ve,be,$,j,0,de,De,null),$>>=1,j>>=1}}else if(ze.length>0){if(L&&ne){let $=ut(ze[0]);t.texStorage2D(i.TEXTURE_2D,me,be,$.width,$.height)}for(let $=0,j=ze.length;$<j;$++)fe=ze[$],L?se&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,de,De,fe):t.texImage2D(i.TEXTURE_2D,$,be,de,De,fe);x.generateMipmaps=!1}else if(L){if(ne){let $=ut(te);t.texStorage2D(i.TEXTURE_2D,me,be,$.width,$.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,De,te)}else t.texImage2D(i.TEXTURE_2D,0,be,de,De,te);m(x)&&f(Z),we.__version=Y.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function J(_,x,k){if(x.image.length!==6)return;let Z=Ye(_,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+k);let Y=n.get(K);if(K.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let we=qe.getPrimaries(qe.workingColorSpace),ie=x.colorSpace===Rn?null:qe.getPrimaries(x.colorSpace),Se=x.colorSpace===Rn||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let _e=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,de=[];for(let j=0;j<6;j++)!_e&&!te?de[j]=y(x.image[j],!0,r.maxCubemapSize):de[j]=te?x.image[j].image:x.image[j],de[j]=vt(x,de[j]);let De=de[0],be=s.convert(x.format,x.colorSpace),fe=s.convert(x.type),ze=b(x.internalFormat,be,fe,x.colorSpace),L=x.isVideoTexture!==!0,ne=Y.__version===void 0||Z===!0,se=K.dataReady,me=T(x,De);Ee(i.TEXTURE_CUBE_MAP,x);let $;if(_e){L&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ze,De.width,De.height);for(let j=0;j<6;j++){$=de[j].mipmaps;for(let ve=0;ve<$.length;ve++){let Fe=$[ve];x.format!==Qt?be!==null?L?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,Fe.width,Fe.height,be,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,ze,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,Fe.width,Fe.height,be,fe,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,ze,Fe.width,Fe.height,0,be,fe,Fe.data)}}}else{if($=x.mipmaps,L&&ne){$.length>0&&me++;let j=ut(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ze,j.width,j.height)}for(let j=0;j<6;j++)if(te){L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,de[j].width,de[j].height,be,fe,de[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ze,de[j].width,de[j].height,0,be,fe,de[j].data);for(let ve=0;ve<$.length;ve++){let et=$[ve].image[j].image;L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,et.width,et.height,be,fe,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,ze,et.width,et.height,0,be,fe,et.data)}}else{L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,be,fe,de[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ze,be,fe,de[j]);for(let ve=0;ve<$.length;ve++){let Fe=$[ve];L?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,be,fe,Fe.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,ze,be,fe,Fe.image[j])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=K.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function oe(_,x,k,Z,K,Y){let we=s.convert(k.format,k.colorSpace),ie=s.convert(k.type),Se=b(k.internalFormat,we,ie,k.colorSpace),_e=n.get(x),te=n.get(k);if(te.__renderTarget=x,!_e.__hasExternalTextures){let de=Math.max(1,x.width>>Y),De=Math.max(1,x.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,Se,de,De,x.depth,0,we,ie,null):t.texImage2D(K,Y,Se,de,De,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),Me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,te.__webglTexture,0,rt(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,te.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(_,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,_),x.depthBuffer){let Z=x.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,Y=M(x.stencilBuffer,K),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=rt(x);Me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Y,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,_)}else{let Z=x.textures;for(let K=0;K<Z.length;K++){let Y=Z[K],we=s.convert(Y.format,Y.colorSpace),ie=s.convert(Y.type),Se=b(Y.internalFormat,we,ie,Y.colorSpace),_e=rt(x);k&&Me(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Se,x.width,x.height):Me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Se,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(_,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);let K=Z.__webglTexture,Y=rt(x);if(x.depthTexture.format===Ui)Me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Zi)Me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ke(_){let x=n.get(_),k=_.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==_.depthTexture){let Z=_.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Z}if(_.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=_.texture.mipmaps;Z&&Z.length>0?ge(x.__webglFramebuffer[0],_):ge(x.__webglFramebuffer,_)}else if(k){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Te(x.__webglDepthbuffer[Z],_,!1);else{let K=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else{let Z=_.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Te(x.__webglDepthbuffer,_,!1);else{let K=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(_,x,k){let Z=n.get(_);x!==void 0&&oe(Z.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ke(_)}function C(_){let x=_.texture,k=n.get(_),Z=n.get(x);_.addEventListener("dispose",E);let K=_.textures,Y=_.isWebGLCubeRenderTarget===!0,we=K.length>1;if(we||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[ie]=[];for(let Se=0;Se<x.mipmaps.length;Se++)k.__webglFramebuffer[ie][Se]=i.createFramebuffer()}else k.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)k.__webglFramebuffer[ie]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,Se=K.length;ie<Se;ie++){let _e=n.get(K[ie]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&Me(_)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ie=0;ie<K.length;ie++){let Se=K[ie];k.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ie]);let _e=s.convert(Se.format,Se.colorSpace),te=s.convert(Se.type),de=b(Se.internalFormat,_e,te,Se.colorSpace,_.isXRRenderTarget===!0),De=rt(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,de,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,k.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(k.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)oe(k.__webglFramebuffer[ie][Se],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Se);else oe(k.__webglFramebuffer[ie],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ie=0,Se=K.length;ie<Se;ie++){let _e=K[ie],te=n.get(_e),de=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(de=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),Ee(de,_e),oe(k.__webglFramebuffer,_,_e,i.COLOR_ATTACHMENT0+ie,de,0),m(_e)&&f(de)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(ie=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Z.__webglTexture),Ee(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let Se=0;Se<x.mipmaps.length;Se++)oe(k.__webglFramebuffer[Se],_,x,i.COLOR_ATTACHMENT0,ie,Se);else oe(k.__webglFramebuffer,_,x,i.COLOR_ATTACHMENT0,ie,0);m(x)&&f(ie),t.unbindTexture()}_.depthBuffer&&ke(_)}function it(_){let x=_.textures;for(let k=0,Z=x.length;k<Z;k++){let K=x[k];if(m(K)){let Y=w(_),we=n.get(K).__webglTexture;t.bindTexture(Y,we),f(Y),t.unbindTexture()}}}let Oe=[],Le=[];function Ae(_){if(_.samples>0){if(Me(_)===!1){let x=_.textures,k=_.width,Z=_.height,K=i.COLOR_BUFFER_BIT,Y=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(_),ie=x.length>1;if(ie)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Se=_.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let te=n.get(x[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,K,i.NEAREST),c===!0&&(Oe.length=0,Le.length=0,Oe.push(i.COLOR_ATTACHMENT0+_e),_.depthBuffer&&_.resolveDepthBuffer===!1&&(Oe.push(Y),Le.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let te=n.get(x[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&c){let x=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function rt(_){return Math.min(r.maxSamples,_.samples)}function Me(_){let x=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ve(_){let x=a.render.frame;u.get(_)!==x&&(u.set(_,x),_.update())}function vt(_,x){let k=_.colorSpace,Z=_.format,K=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||k!==ri&&k!==Rn&&(qe.getTransfer(k)===je?(Z!==Qt||K!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function ut(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=ht,this.setupRenderTarget=C,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Me}function wg(i,e){function t(n,r=Rn){let s,a=qe.getTransfer(r);if(n===ln)return i.UNSIGNED_BYTE;if(n===Ks)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qs)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ko)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oo)return i.BYTE;if(n===No)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===js)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Vo)return i.ALPHA;if(n===Ho)return i.RGB;if(n===Qt)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===$s)return i.RED_INTEGER;if(n===Wo)return i.RG;if(n===ea)return i.RG_INTEGER;if(n===ta)return i.RGBA_INTEGER;if(n===Ur||n===Or||n===Nr||n===zr)if(a===je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ur)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ur)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===ra||n===sa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===oa||n===la)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===aa||n===oa)return a===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===la)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ca||n===fa||n===ua||n===da||n===ha||n===pa||n===ma||n===ga||n===xa||n===ya||n===va||n===Aa||n===Ma||n===Sa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ca)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ga)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sa)return a===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===ba||n===wa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_a)return a===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ba)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ea||n===Ta||n===Ca||n===Ra)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ea)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends fn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new dl,f={},w=t.getContextAttributes(),b=null,M=null,T=[],R=[],E=new Be,D=null,S=new It;S.viewport=new ot;let A=new It;A.viewport=new ot;let P=[S,A],I=new zs,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=T[G];return J===void 0&&(J=new Vi,T[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=T[G];return J===void 0&&(J=new Vi,T[G]=J),J.getGripSpace()},this.getHand=function(G){let J=T[G];return J===void 0&&(J=new Vi,T[G]=J),J.getHandSpace()};function z(G){let J=R.indexOf(G.inputSource);if(J===-1)return;let oe=T[J];oe!==void 0&&(oe.update(G.inputSource,G.frame,l||a),oe.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",q);for(let G=0;G<T.length;G++){let J=R[G];J!==null&&(R[G]=null,T[G].disconnect(J))}N=null,H=null,m.reset();for(let G in f)delete f[G];e.setRenderTarget(b),p=null,h=null,d=null,r=null,M=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",F),r.addEventListener("inputsourceschange",q),w.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Te=null,ge=null;w.depth&&(ge=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=w.stencil?Zi:Ui,Te=w.stencil?Yi:Wn);let ke={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ke),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new un(h.textureWidth,h.textureHeight,{format:Qt,type:ln,depthTexture:new Er(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new un(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(G){for(let J=0;J<G.removed.length;J++){let oe=G.removed[J],Te=R.indexOf(oe);Te>=0&&(R[Te]=null,T[Te].disconnect(oe))}for(let J=0;J<G.added.length;J++){let oe=G.added[J],Te=R.indexOf(oe);if(Te===-1){for(let ke=0;ke<T.length;ke++)if(ke>=R.length){R.push(oe),Te=ke;break}else if(R[ke]===null){R[ke]=oe,Te=ke;break}if(Te===-1)break}let ge=T[Te];ge&&ge.connect(oe)}}let V=new U,Q=new U;function ae(G,J,oe){V.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(oe.matrixWorld);let Te=V.distanceTo(Q),ge=J.projectionMatrix.elements,ke=oe.projectionMatrix.elements,ht=ge[14]/(ge[10]-1),C=ge[14]/(ge[10]+1),it=(ge[9]+1)/ge[5],Oe=(ge[9]-1)/ge[5],Le=(ge[8]-1)/ge[0],Ae=(ke[8]+1)/ke[0],rt=ht*Le,Me=ht*Ae,Ve=Te/(-Le+Ae),vt=Ve*-Le;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(vt),G.translateZ(Ve),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ge[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ut=ht+Ve,_=C+Ve,x=rt-vt,k=Me+(Te-vt),Z=it*C/_*ut,K=Oe*C/_*ut;G.projectionMatrix.makePerspective(x,k,Z,K,ut,_),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function he(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let J=G.near,oe=G.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),I.near=A.near=S.near=J,I.far=A.far=S.far=oe,(N!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,H=I.far),I.layers.mask=G.layers.mask|6,S.layers.mask=I.layers.mask&3,A.layers.mask=I.layers.mask&5;let Te=G.parent,ge=I.cameras;he(I,Te);for(let ke=0;ke<ge.length;ke++)he(ge[ke],Te);ge.length===2?ae(I,S,A):I.projectionMatrix.copy(S.projectionMatrix),Ee(G,I,Te)};function Ee(G,J,oe){oe===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(oe.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Oi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(G){c=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(G){return f[G]};let Ye=null;function Ue(G,J){if(u=J.getViewerPose(l||a),g=J,u!==null){let oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Te=!1;oe.length!==I.cameras.length&&(I.cameras.length=0,Te=!0);for(let C=0;C<oe.length;C++){let it=oe[C],Oe=null;if(p!==null)Oe=p.getViewport(it);else{let Ae=d.getViewSubImage(h,it);Oe=Ae.viewport,C===0&&(e.setRenderTargetTextures(M,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(M))}let Le=P[C];Le===void 0&&(Le=new It,Le.layers.enable(C),Le.viewport=new ot,P[C]=Le),Le.matrix.fromArray(it.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(it.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),C===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Te===!0&&I.cameras.push(Le)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let C=d.getDepthInformation(oe[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let C=0;C<oe.length;C++){let it=oe[C].camera;if(it){let Oe=f[it];Oe||(Oe=new Tr,f[it]=Oe);let Le=d.getCameraImage(it);Oe.sourceTexture=Le}}}}for(let oe=0;oe<T.length;oe++){let Te=R[oe],ge=T[oe];Te!==null&&ge!==void 0&&ge.update(Te,J,l||a)}Ye&&Ye(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let re=new Tf;re.setAnimationLoop(Ue),this.setAnimationLoop=function(G){Ye=G},this.dispose=function(){}}},mi=new on,Cg=new ft;function Rg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,jo(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,w,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Pt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Pt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,mi.copy(M),mi.x*=-1,mi.y*=-1,mi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(mi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Pg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let M=b.program;n.uniformBlockBinding(w,M)}function l(w,b){let M=r[w.id];M===void 0&&(g(w),M=u(w),r[w.id]=M,w.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(w,T);let R=e.render.frame;s[w.id]!==R&&(h(w),s[w.id]=R)}function u(w){let b=d();w.__bindingPointIndex=b;let M=i.createBuffer(),T=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let b=r[w.id],M=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,E=M.length;R<E;R++){let D=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,A=D.length;S<A;S++){let P=D[S];if(p(P,R,S,T)===!0){let I=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],H=0;for(let z=0;z<N.length;z++){let F=N[z],q=y(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+H,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,M,T){let R=w.value,E=b+"_"+M;if(T[E]===void 0)return typeof R=="number"||typeof R=="boolean"?T[E]=R:T[E]=R.clone(),!0;{let D=T[E];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return T[E]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(w){let b=w.uniforms,M=0,T=16;for(let E=0,D=b.length;E<D;E++){let S=Array.isArray(b[E])?b[E]:[b[E]];for(let A=0,P=S.length;A<P;A++){let I=S[A],N=Array.isArray(I.value)?I.value:[I.value];for(let H=0,z=N.length;H<z;H++){let F=N[H],q=y(F),V=M%T,Q=V%q.boundary,ae=V+Q;M+=Q,ae!==0&&T-ae<q.storage&&(M+=T-ae),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=q.storage}}}let R=M%T;return R>0&&(M+=T-R),w.__size=M,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(let w in r)i.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Ba=class{constructor(e={}){let{canvas:t=Qc(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=Vt;let R=0,E=0,D=null,S=-1,A=null,P=new ot,I=new ot,N=null,H=new We(0),z=0,F=t.width,q=t.height,V=1,Q=null,ae=null,he=new ot(0,0,F,q),Ee=new ot(0,0,F,q),Ye=!1,Ue=new Hi,re=!1,G=!1,J=new ft,oe=new U,Te=new ot,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function ht(){return D===null?V:1}let C=n;function it(v,B){return t.getContext(v,B)}try{let v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",$,!1),C===null){let B="webgl2";if(C=it(B,v),C===null)throw it(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Oe,Le,Ae,rt,Me,Ve,vt,ut,_,x,k,Z,K,Y,we,ie,Se,_e,te,de,De,be,fe,ze;function L(){Oe=new Zp(C),Oe.init(),be=new wg(C,Oe),Le=new Vp(C,Oe,e,be),Ae=new _g(C,Oe),Le.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),rt=new Kp(C),Me=new fg,Ve=new bg(C,Oe,Ae,Me,Le,be,rt),vt=new Gp(M),ut=new Yp(M),_=new id(C),fe=new zp(C,_),x=new Jp(C,_,rt,fe),k=new $p(C,x,_,rt),te=new Qp(C,Le,Ve),ie=new Hp(Me),Z=new cg(M,vt,ut,Oe,Le,fe,ie),K=new Rg(M,Me),Y=new dg,we=new yg(Oe),_e=new Np(M,vt,ut,Ae,k,p,c),Se=new Mg(M,k,Le),ze=new Pg(C,rt,Le,Ae),de=new kp(C,Oe,rt),De=new jp(C,Oe,rt),rt.programs=Z.programs,M.capabilities=Le,M.extensions=Oe,M.properties=Me,M.renderLists=Y,M.shadowMap=Se,M.state=Ae,M.info=rt}L();let ne=new hl(M,C);this.xr=ne,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Oe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Oe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(v){v!==void 0&&(V=v,this.setSize(F,q,!1))},this.getSize=function(v){return v.set(F,q)},this.setSize=function(v,B,W=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=v,q=B,t.width=Math.floor(v*V),t.height=Math.floor(B*V),W===!0&&(t.style.width=v+"px",t.style.height=B+"px"),this.setViewport(0,0,v,B)},this.getDrawingBufferSize=function(v){return v.set(F*V,q*V).floor()},this.setDrawingBufferSize=function(v,B,W){F=v,q=B,V=W,t.width=Math.floor(v*W),t.height=Math.floor(B*W),this.setViewport(0,0,v,B)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(he)},this.setViewport=function(v,B,W,X){v.isVector4?he.set(v.x,v.y,v.z,v.w):he.set(v,B,W,X),Ae.viewport(P.copy(he).multiplyScalar(V).round())},this.getScissor=function(v){return v.copy(Ee)},this.setScissor=function(v,B,W,X){v.isVector4?Ee.set(v.x,v.y,v.z,v.w):Ee.set(v,B,W,X),Ae.scissor(I.copy(Ee).multiplyScalar(V).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(v){Ae.setScissorTest(Ye=v)},this.setOpaqueSort=function(v){Q=v},this.setTransparentSort=function(v){ae=v},this.getClearColor=function(v){return v.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(v=!0,B=!0,W=!0){let X=0;if(v){let O=!1;if(D!==null){let ee=D.texture.format;O=ee===ta||ee===ea||ee===$s}if(O){let ee=D.texture.type,ue=ee===ln||ee===Wn||ee===Xi||ee===Yi||ee===Ks||ee===Qs,xe=_e.getClearColor(),pe=_e.getClearAlpha(),Pe=xe.r,Ie=xe.g,Ce=xe.b;ue?(g[0]=Pe,g[1]=Ie,g[2]=Ce,g[3]=pe,C.clearBufferuiv(C.COLOR,0,g)):(y[0]=Pe,y[1]=Ie,y[2]=Ce,y[3]=pe,C.clearBufferiv(C.COLOR,0,y))}else X|=C.COLOR_BUFFER_BIT}B&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",$,!1),_e.dispose(),Y.dispose(),we.dispose(),Me.dispose(),vt.dispose(),ut.dispose(),k.dispose(),fe.dispose(),ze.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",cn),ne.removeEventListener("sessionend",Fl),Zn.stop()};function se(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=rt.autoReset,B=Se.enabled,W=Se.autoUpdate,X=Se.needsUpdate,O=Se.type;L(),rt.autoReset=v,Se.enabled=B,Se.autoUpdate=W,Se.needsUpdate=X,Se.type=O}function $(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function j(v){let B=v.target;B.removeEventListener("dispose",j),ve(B)}function ve(v){Fe(v),Me.remove(v)}function Fe(v){let B=Me.get(v).programs;B!==void 0&&(B.forEach(function(W){Z.releaseProgram(W)}),v.isShaderMaterial&&Z.releaseShaderCache(v))}this.renderBufferDirect=function(v,B,W,X,O,ee){B===null&&(B=ge);let ue=O.isMesh&&O.matrixWorld.determinant()<0,xe=iu(v,B,W,X,O);Ae.setMaterial(X,ue);let pe=W.index,Pe=1;if(X.wireframe===!0){if(pe=x.getWireframeAttribute(W),pe===void 0)return;Pe=2}let Ie=W.drawRange,Ce=W.attributes.position,Xe=Ie.start*Pe,Ke=(Ie.start+Ie.count)*Pe;ee!==null&&(Xe=Math.max(Xe,ee.start*Pe),Ke=Math.min(Ke,(ee.start+ee.count)*Pe)),pe!==null?(Xe=Math.max(Xe,0),Ke=Math.min(Ke,pe.count)):Ce!=null&&(Xe=Math.max(Xe,0),Ke=Math.min(Ke,Ce.count));let ct=Ke-Xe;if(ct<0||ct===1/0)return;fe.setup(O,X,xe,W,pe);let tt,$e=de;if(pe!==null&&(tt=_.get(pe),$e=De,$e.setIndex(tt)),O.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*ht()),$e.setMode(C.LINES)):$e.setMode(C.TRIANGLES);else if(O.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),Ae.setLineWidth(Re*ht()),O.isLineSegments?$e.setMode(C.LINES):O.isLineLoop?$e.setMode(C.LINE_LOOP):$e.setMode(C.LINE_STRIP)}else O.isPoints?$e.setMode(C.POINTS):O.isSprite&&$e.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ni("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))$e.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Re=O._multiDrawStarts,st=O._multiDrawCounts,Ze=O._multiDrawCount,Ot=pe?_.get(pe).bytesPerElement:1,Mi=Me.get(X).currentProgram.getUniforms();for(let Nt=0;Nt<Ze;Nt++)Mi.setValue(C,"_gl_DrawID",Nt),$e.render(Re[Nt]/Ot,st[Nt])}else if(O.isInstancedMesh)$e.renderInstances(Xe,ct,O.count);else if(W.isInstancedBufferGeometry){let Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,st=Math.min(W.instanceCount,Re);$e.renderInstances(Xe,ct,st)}else $e.render(Xe,ct)};function et(v,B,W){v.transparent===!0&&v.side===Kt&&v.forceSinglePass===!1?(v.side=Pt,v.needsUpdate=!0,qr(v,B,W),v.side=wn,v.needsUpdate=!0,qr(v,B,W),v.side=Kt):qr(v,B,W)}this.compile=function(v,B,W=null){W===null&&(W=v),f=we.get(W),f.init(B),b.push(f),W.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),v!==W&&v.traverseVisible(function(O){O.isLight&&O.layers.test(B.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let X=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ee=O.material;if(ee)if(Array.isArray(ee))for(let ue=0;ue<ee.length;ue++){let xe=ee[ue];et(xe,W,O),X.add(xe)}else et(ee,W,O),X.add(ee)}),f=b.pop(),X},this.compileAsync=function(v,B,W=null){let X=this.compile(v,B,W);return new Promise(O=>{function ee(){if(X.forEach(function(ue){Me.get(ue).currentProgram.isReady()&&X.delete(ue)}),X.size===0){O(v);return}setTimeout(ee,10)}Oe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Je=null;function yn(v){Je&&Je(v)}function cn(){Zn.stop()}function Fl(){Zn.start()}let Zn=new Tf;Zn.setAnimationLoop(yn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(v){Je=v,ne.setAnimationLoop(v),v===null?Zn.stop():Zn.start()},ne.addEventListener("sessionstart",cn),ne.addEventListener("sessionend",Fl),this.render=function(v,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(B),B=ne.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,B,D),f=we.get(v,b.length),f.init(B),b.push(f),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ue.setFromProjectionMatrix(J,sn,B.reversedDepth),G=this.localClippingEnabled,re=ie.init(this.clippingPlanes,G),m=Y.get(v,w.length),m.init(),w.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ee=M.xr.getDepthSensingMesh();ee!==null&&ja(ee,B,-1/0,M.sortObjects)}ja(v,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Q,ae),ke=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ke&&_e.addToRenderList(m,v),this.info.render.frame++,re===!0&&ie.beginShadows();let W=f.state.shadowsArray;Se.render(W,v,B),re===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(f.setupLights(),B.isArrayCamera){let ee=B.cameras;if(O.length>0)for(let ue=0,xe=ee.length;ue<xe;ue++){let pe=ee[ue];Ol(X,O,v,pe)}ke&&_e.render(v);for(let ue=0,xe=ee.length;ue<xe;ue++){let pe=ee[ue];Ul(m,v,pe,pe.viewport)}}else O.length>0&&Ol(X,O,v,B),ke&&_e.render(v),Ul(m,v,B);D!==null&&E===0&&(Ve.updateMultisampleRenderTarget(D),Ve.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(M,v,B),fe.resetDefaultState(),S=-1,A=null,b.pop(),b.length>0?(f=b[b.length-1],re===!0&&ie.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ja(v,B,W,X){if(v.visible===!1)return;if(v.layers.test(B.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(B);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ue.intersectsSprite(v)){X&&Te.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let ue=k.update(v),xe=v.material;xe.visible&&m.push(v,ue,xe,W,Te.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ue.intersectsObject(v))){let ue=k.update(v),xe=v.material;if(X&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Te.copy(v.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Te.copy(ue.boundingSphere.center)),Te.applyMatrix4(v.matrixWorld).applyMatrix4(J)),Array.isArray(xe)){let pe=ue.groups;for(let Pe=0,Ie=pe.length;Pe<Ie;Pe++){let Ce=pe[Pe],Xe=xe[Ce.materialIndex];Xe&&Xe.visible&&m.push(v,ue,Xe,W,Te.z,Ce)}}else xe.visible&&m.push(v,ue,xe,W,Te.z,null)}}let ee=v.children;for(let ue=0,xe=ee.length;ue<xe;ue++)ja(ee[ue],B,W,X)}function Ul(v,B,W,X){let O=v.opaque,ee=v.transmissive,ue=v.transparent;f.setupLightsView(W),re===!0&&ie.setGlobalState(M.clippingPlanes,W),X&&Ae.viewport(P.copy(X)),O.length>0&&Xr(O,B,W),ee.length>0&&Xr(ee,B,W),ue.length>0&&Xr(ue,B,W),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Ol(v,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new un(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?qi:ln,minFilter:Gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ee=f.state.transmissionRenderTarget[X.id],ue=X.viewport||P;ee.setSize(ue.z*M.transmissionResolutionScale,ue.w*M.transmissionResolutionScale);let xe=M.getRenderTarget(),pe=M.getActiveCubeFace(),Pe=M.getActiveMipmapLevel();M.setRenderTarget(ee),M.getClearColor(H),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),ke&&_e.render(W);let Ie=M.toneMapping;M.toneMapping=Cn;let Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),re===!0&&ie.setGlobalState(M.clippingPlanes,X),Xr(v,W,X),Ve.updateMultisampleRenderTarget(ee),Ve.updateRenderTargetMipmap(ee),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ke=0,ct=B.length;Ke<ct;Ke++){let tt=B[Ke],$e=tt.object,Re=tt.geometry,st=tt.material,Ze=tt.group;if(st.side===Kt&&$e.layers.test(X.layers)){let Ot=st.side;st.side=Pt,st.needsUpdate=!0,Nl($e,W,X,Re,st,Ze),st.side=Ot,st.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ve.updateMultisampleRenderTarget(ee),Ve.updateRenderTargetMipmap(ee))}M.setRenderTarget(xe,pe,Pe),M.setClearColor(H,z),Ce!==void 0&&(X.viewport=Ce),M.toneMapping=Ie}function Xr(v,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let O=0,ee=v.length;O<ee;O++){let ue=v[O],xe=ue.object,pe=ue.geometry,Pe=ue.group,Ie=ue.material;Ie.allowOverride===!0&&X!==null&&(Ie=X),xe.layers.test(W.layers)&&Nl(xe,B,W,pe,Ie,Pe)}}function Nl(v,B,W,X,O,ee){v.onBeforeRender(M,B,W,X,O,ee),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(M,B,W,X,v,ee),O.transparent===!0&&O.side===Kt&&O.forceSinglePass===!1?(O.side=Pt,O.needsUpdate=!0,M.renderBufferDirect(W,B,X,O,v,ee),O.side=wn,O.needsUpdate=!0,M.renderBufferDirect(W,B,X,O,v,ee),O.side=Kt):M.renderBufferDirect(W,B,X,O,v,ee),v.onAfterRender(M,B,W,X,O,ee)}function qr(v,B,W){B.isScene!==!0&&(B=ge);let X=Me.get(v),O=f.state.lights,ee=f.state.shadowsArray,ue=O.state.version,xe=Z.getParameters(v,O.state,ee,B,W),pe=Z.getProgramCacheKey(xe),Pe=X.programs;X.environment=v.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(v.isMeshStandardMaterial?ut:vt).get(v.envMap||X.environment),X.envMapRotation=X.environment!==null&&v.envMap===null?B.environmentRotation:v.envMapRotation,Pe===void 0&&(v.addEventListener("dispose",j),Pe=new Map,X.programs=Pe);let Ie=Pe.get(pe);if(Ie!==void 0){if(X.currentProgram===Ie&&X.lightsStateVersion===ue)return kl(v,xe),Ie}else xe.uniforms=Z.getUniforms(v),v.onBeforeCompile(xe,M),Ie=Z.acquireProgram(xe,pe),Pe.set(pe,Ie),X.uniforms=xe.uniforms;let Ce=X.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),kl(v,xe),X.needsLights=su(v),X.lightsStateVersion=ue,X.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Ie,X.uniformsList=null,Ie}function zl(v){if(v.uniformsList===null){let B=v.currentProgram.getUniforms();v.uniformsList=Qi.seqWithValue(B.seq,v.uniforms)}return v.uniformsList}function kl(v,B){let W=Me.get(v);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function iu(v,B,W,X,O){B.isScene!==!0&&(B=ge),Ve.resetTextureUnits();let ee=B.fog,ue=X.isMeshStandardMaterial?B.environment:null,xe=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ri,pe=(X.isMeshStandardMaterial?ut:vt).get(X.envMap||ue),Pe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ie=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!W.morphAttributes.position,Xe=!!W.morphAttributes.normal,Ke=!!W.morphAttributes.color,ct=Cn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ct=M.toneMapping);let tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=tt!==void 0?tt.length:0,Re=Me.get(X),st=f.state.lights;if(re===!0&&(G===!0||v!==A)){let Tt=v===A&&X.id===S;ie.setState(X,v,Tt)}let Ze=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==st.state.version||Re.outputColorSpace!==xe||O.isBatchedMesh&&Re.batching===!1||!O.isBatchedMesh&&Re.batching===!0||O.isBatchedMesh&&Re.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Re.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Re.instancing===!1||!O.isInstancedMesh&&Re.instancing===!0||O.isSkinnedMesh&&Re.skinning===!1||!O.isSkinnedMesh&&Re.skinning===!0||O.isInstancedMesh&&Re.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Re.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Re.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Re.instancingMorph===!1&&O.morphTexture!==null||Re.envMap!==pe||X.fog===!0&&Re.fog!==ee||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==Pe||Re.vertexTangents!==Ie||Re.morphTargets!==Ce||Re.morphNormals!==Xe||Re.morphColors!==Ke||Re.toneMapping!==ct||Re.morphTargetsCount!==$e)&&(Ze=!0):(Ze=!0,Re.__version=X.version);let Ot=Re.currentProgram;Ze===!0&&(Ot=qr(X,B,O));let Mi=!1,Nt=!1,sr=!1,at=Ot.getUniforms(),Xt=Re.uniforms;if(Ae.useProgram(Ot.program)&&(Mi=!0,Nt=!0,sr=!0),X.id!==S&&(S=X.id,Nt=!0),Mi||A!==v){Ae.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),at.setValue(C,"projectionMatrix",v.projectionMatrix),at.setValue(C,"viewMatrix",v.matrixWorldInverse);let Lt=at.map.cameraPosition;Lt!==void 0&&Lt.setValue(C,oe.setFromMatrixPosition(v.matrixWorld)),Le.logarithmicDepthBuffer&&at.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&at.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),A!==v&&(A=v,Nt=!0,sr=!0)}if(O.isSkinnedMesh){at.setOptional(C,O,"bindMatrix"),at.setOptional(C,O,"bindMatrixInverse");let Tt=O.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),at.setValue(C,"boneTexture",Tt.boneTexture,Ve))}O.isBatchedMesh&&(at.setOptional(C,O,"batchingTexture"),at.setValue(C,"batchingTexture",O._matricesTexture,Ve),at.setOptional(C,O,"batchingIdTexture"),at.setValue(C,"batchingIdTexture",O._indirectTexture,Ve),at.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&at.setValue(C,"batchingColorTexture",O._colorsTexture,Ve));let qt=W.morphAttributes;if((qt.position!==void 0||qt.normal!==void 0||qt.color!==void 0)&&te.update(O,W,Ot),(Nt||Re.receiveShadow!==O.receiveShadow)&&(Re.receiveShadow=O.receiveShadow,at.setValue(C,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Xt.envMap.value=pe,Xt.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Xt.envMapIntensity.value=B.environmentIntensity),Nt&&(at.setValue(C,"toneMappingExposure",M.toneMappingExposure),Re.needsLights&&ru(Xt,sr),ee&&X.fog===!0&&K.refreshFogUniforms(Xt,ee),K.refreshMaterialUniforms(Xt,X,V,q,f.state.transmissionRenderTarget[v.id]),Qi.upload(C,zl(Re),Xt,Ve)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qi.upload(C,zl(Re),Xt,Ve),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&at.setValue(C,"center",O.center),at.setValue(C,"modelViewMatrix",O.modelViewMatrix),at.setValue(C,"normalMatrix",O.normalMatrix),at.setValue(C,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Tt=X.uniformsGroups;for(let Lt=0,Ka=Tt.length;Lt<Ka;Lt++){let Jn=Tt[Lt];ze.update(Jn,Ot),ze.bind(Jn,Ot)}}return Ot}function ru(v,B){v.ambientLightColor.needsUpdate=B,v.lightProbe.needsUpdate=B,v.directionalLights.needsUpdate=B,v.directionalLightShadows.needsUpdate=B,v.pointLights.needsUpdate=B,v.pointLightShadows.needsUpdate=B,v.spotLights.needsUpdate=B,v.spotLightShadows.needsUpdate=B,v.rectAreaLights.needsUpdate=B,v.hemisphereLights.needsUpdate=B}function su(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,B,W){let X=Me.get(v);X.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Me.get(v.texture).__webglTexture=B,Me.get(v.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,B){let W=Me.get(v);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let au=C.createFramebuffer();this.setRenderTarget=function(v,B=0,W=0){D=v,R=B,E=W;let X=!0,O=null,ee=!1,ue=!1;if(v){let pe=Me.get(v);if(pe.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(v);else if(pe.__hasExternalTextures)Ve.rebindTextures(v,Me.get(v.texture).__webglTexture,Me.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ce=v.depthTexture;if(pe.__boundDepthTexture!==Ce){if(Ce!==null&&Me.has(Ce)&&(v.width!==Ce.image.width||v.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(v)}}let Pe=v.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ue=!0);let Ie=Me.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ie[B])?O=Ie[B][W]:O=Ie[B],ee=!0):v.samples>0&&Ve.useMultisampledRTT(v)===!1?O=Me.get(v).__webglMultisampledFramebuffer:Array.isArray(Ie)?O=Ie[W]:O=Ie,P.copy(v.viewport),I.copy(v.scissor),N=v.scissorTest}else P.copy(he).multiplyScalar(V).floor(),I.copy(Ee).multiplyScalar(V).floor(),N=Ye;if(W!==0&&(O=au),Ae.bindFramebuffer(C.FRAMEBUFFER,O)&&X&&Ae.drawBuffers(v,O),Ae.viewport(P),Ae.scissor(I),Ae.setScissorTest(N),ee){let pe=Me.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,pe.__webglTexture,W)}else if(ue){let pe=B;for(let Pe=0;Pe<v.textures.length;Pe++){let Ie=Me.get(v.textures[Pe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Pe,Ie.__webglTexture,W,pe)}}else if(v!==null&&W!==0){let pe=Me.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pe.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(v,B,W,X,O,ee,ue,xe=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Me.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe){Ae.bindFramebuffer(C.FRAMEBUFFER,pe);try{let Pe=v.textures[xe],Ie=Pe.format,Ce=Pe.type;if(!Le.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=v.width-X&&W>=0&&W<=v.height-O&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+xe),C.readPixels(B,W,X,O,be.convert(Ie),be.convert(Ce),ee))}finally{let Pe=D!==null?Me.get(D).__webglFramebuffer:null;Ae.bindFramebuffer(C.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(v,B,W,X,O,ee,ue,xe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Me.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ue!==void 0&&(pe=pe[ue]),pe)if(B>=0&&B<=v.width-X&&W>=0&&W<=v.height-O){Ae.bindFramebuffer(C.FRAMEBUFFER,pe);let Pe=v.textures[xe],Ie=Pe.format,Ce=Pe.type;if(!Le.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+xe),C.readPixels(B,W,X,O,be.convert(Ie),be.convert(Ce),0);let Ke=D!==null?Me.get(D).__webglFramebuffer:null;Ae.bindFramebuffer(C.FRAMEBUFFER,Ke);let ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await $c(C,ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(Xe),C.deleteSync(ct),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,B=null,W=0){let X=Math.pow(2,-W),O=Math.floor(v.image.width*X),ee=Math.floor(v.image.height*X),ue=B!==null?B.x:0,xe=B!==null?B.y:0;Ve.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,ue,xe,O,ee),Ae.unbindTexture()};let ou=C.createFramebuffer(),lu=C.createFramebuffer();this.copyTextureToTexture=function(v,B,W=null,X=null,O=0,ee=null){ee===null&&(O!==0?(Ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=O,O=0):ee=0);let ue,xe,pe,Pe,Ie,Ce,Xe,Ke,ct,tt=v.isCompressedTexture?v.mipmaps[ee]:v.image;if(W!==null)ue=W.max.x-W.min.x,xe=W.max.y-W.min.y,pe=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,Ie=W.min.y,Ce=W.isBox3?W.min.z:0;else{let qt=Math.pow(2,-O);ue=Math.floor(tt.width*qt),xe=Math.floor(tt.height*qt),v.isDataArrayTexture?pe=tt.depth:v.isData3DTexture?pe=Math.floor(tt.depth*qt):pe=1,Pe=0,Ie=0,Ce=0}X!==null?(Xe=X.x,Ke=X.y,ct=X.z):(Xe=0,Ke=0,ct=0);let $e=be.convert(B.format),Re=be.convert(B.type),st;B.isData3DTexture?(Ve.setTexture3D(B,0),st=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ve.setTexture2DArray(B,0),st=C.TEXTURE_2D_ARRAY):(Ve.setTexture2D(B,0),st=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let Ze=C.getParameter(C.UNPACK_ROW_LENGTH),Ot=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Mi=C.getParameter(C.UNPACK_SKIP_PIXELS),Nt=C.getParameter(C.UNPACK_SKIP_ROWS),sr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ce);let at=v.isDataArrayTexture||v.isData3DTexture,Xt=B.isDataArrayTexture||B.isData3DTexture;if(v.isDepthTexture){let qt=Me.get(v),Tt=Me.get(B),Lt=Me.get(qt.__renderTarget),Ka=Me.get(Tt.__renderTarget);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,Lt.__webglFramebuffer),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ka.__webglFramebuffer);for(let Jn=0;Jn<pe;Jn++)at&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(v).__webglTexture,O,Ce+Jn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.get(B).__webglTexture,ee,ct+Jn)),C.blitFramebuffer(Pe,Ie,ue,xe,Xe,Ke,ue,xe,C.DEPTH_BUFFER_BIT,C.NEAREST);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||Me.has(v)){let qt=Me.get(v),Tt=Me.get(B);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,ou),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,lu);for(let Lt=0;Lt<pe;Lt++)at?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qt.__webglTexture,O,Ce+Lt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qt.__webglTexture,O),Xt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.__webglTexture,ee,ct+Lt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Tt.__webglTexture,ee),O!==0?C.blitFramebuffer(Pe,Ie,ue,xe,Xe,Ke,ue,xe,C.COLOR_BUFFER_BIT,C.NEAREST):Xt?C.copyTexSubImage3D(st,ee,Xe,Ke,ct+Lt,Pe,Ie,ue,xe):C.copyTexSubImage2D(st,ee,Xe,Ke,Pe,Ie,ue,xe);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Xt?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(st,ee,Xe,Ke,ct,ue,xe,pe,$e,Re,tt.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(st,ee,Xe,Ke,ct,ue,xe,pe,$e,tt.data):C.texSubImage3D(st,ee,Xe,Ke,ct,ue,xe,pe,$e,Re,tt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,Xe,Ke,ue,xe,$e,Re,tt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,Xe,Ke,tt.width,tt.height,$e,tt.data):C.texSubImage2D(C.TEXTURE_2D,ee,Xe,Ke,ue,xe,$e,Re,tt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ot),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Nt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,sr),ee===0&&B.generateMipmaps&&C.generateMipmap(st),Ae.unbindTexture()},this.initRenderTarget=function(v){Me.get(v).__webglFramebuffer===void 0&&Ve.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ve.setTextureCube(v,0):v.isData3DTexture?Ve.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ve.setTexture2DArray(v,0):Ve.setTexture2D(v,0),Ae.unbindTexture()},this.resetState=function(){R=0,E=0,D=null,Ae.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Lf={type:"change"},xl={type:"start"},Bf={type:"end"},Ua=new ai,If=new Zt,Dg=Math.cos(70*kr.DEG2RAD),yt=new U,Ft=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gl=1e-6,Oa=class extends Ir{constructor(e,t=null){super(e,t),this.state=Qe.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vn.ROTATE,MIDDLE:Vn.DOLLY,RIGHT:Vn.PAN},this.touches={ONE:Hn.ROTATE,TWO:Hn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new jt,this._lastTargetPosition=new U,this._quat=new jt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wi,this._sphericalDelta=new Wi,this._scale=1,this._panOffset=new U,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new U,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ig.bind(this),this._onPointerDown=Lg.bind(this),this._onPointerUp=Bg.bind(this),this._onContextMenu=Vg.bind(this),this._onMouseWheel=Og.bind(this),this._onKeyDown=Ng.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=kg.bind(this),this._onMouseDown=Fg.bind(this),this._onMouseMove=Ug.bind(this),this._interceptControlDown=Hg.bind(this),this._interceptControlUp=Gg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lf),this.update(),this.state=Qe.NONE}update(e=null){let t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===Qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ft:n>Math.PI&&(n-=Ft),r<-Math.PI?r+=Ft:r>Math.PI&&(r-=Ft),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=yt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ua.origin.copy(this.object.position),Ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ua.direction))<Dg?this.object.lookAt(this.target):(If.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ua.intersectPlane(If,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>gl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gl||this._lastTargetPosition.distanceToSquared(this.target)>gl?(this.dispatchEvent(Lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ft/60*this.autoRotateSpeed*e:Ft/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;yt.copy(r).sub(this.target);let s=yt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ft*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ft*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ft*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ft*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ft*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ft*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Lg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ig(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Bg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bf),this.state=Qe.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Qe.DOLLY;break;case Vn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}break;case Vn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(xl)}function Ug(i){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Og(i){this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE||(i.preventDefault(),this.dispatchEvent(xl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bf))}function Ng(i){this.enabled!==!1&&this._handleKeyDown(i)}function zg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Qe.TOUCH_ROTATE;break;case Hn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case Hn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Qe.TOUCH_DOLLY_PAN;break;case Hn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(xl)}function kg(i){switch(this._trackPointer(i),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Qe.NONE}}function Vg(i){this.enabled!==!1&&i.preventDefault()}function Hg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Na=class{parse(e,t={}){t=Object.assign({binary:!1},t);let n=t.binary,r=[],s=0;e.traverse(function(f){if(f.isMesh){let w=f.geometry,b=w.index,M=w.getAttribute("position");s+=b!==null?b.count/3:M.count/3,r.push({object3d:f,geometry:w})}});let a,o=80;if(n===!0){let f=s*2+s*3*4*4+80+4,w=new ArrayBuffer(f);a=new DataView(w),a.setUint32(o,s,!0),o+=4}else a="",a+=`solid exported
`;let c=new U,l=new U,u=new U,d=new U,h=new U,p=new U;for(let f=0,w=r.length;f<w;f++){let b=r[f].object3d,M=r[f].geometry,T=M.index,R=M.getAttribute("position");if(T!==null)for(let E=0;E<T.count;E+=3){let D=T.getX(E+0),S=T.getX(E+1),A=T.getX(E+2);g(D,S,A,R,b)}else for(let E=0;E<R.count;E+=3){let D=E+0,S=E+1,A=E+2;g(D,S,A,R,b)}}return n===!1&&(a+=`endsolid exported
`),a;function g(f,w,b,M,T){c.fromBufferAttribute(M,f),l.fromBufferAttribute(M,w),u.fromBufferAttribute(M,b),T.isSkinnedMesh===!0&&(T.applyBoneTransform(f,c),T.applyBoneTransform(w,l),T.applyBoneTransform(b,u)),c.applyMatrix4(T.matrixWorld),l.applyMatrix4(T.matrixWorld),u.applyMatrix4(T.matrixWorld),y(c,l,u),m(c),m(l),m(u),n===!0?(a.setUint16(o,0,!0),o+=2):(a+=`		endloop
`,a+=`	endfacet
`)}function y(f,w,b){d.subVectors(b,w),h.subVectors(f,w),d.cross(h).normalize(),p.copy(d).normalize(),n===!0?(a.setFloat32(o,p.x,!0),o+=4,a.setFloat32(o,p.y,!0),o+=4,a.setFloat32(o,p.z,!0),o+=4):(a+="	facet normal "+p.x+" "+p.y+" "+p.z+`
`,a+=`		outer loop
`)}function m(f){n===!0?(a.setFloat32(o,f.x,!0),o+=4,a.setFloat32(o,f.y,!0),o+=4,a.setFloat32(o,f.z,!0),o+=4):a+="			vertex "+f.x+" "+f.y+" "+f.z+`
`}}};var Hr=[["path",{d:"M12 14v2"}],["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M12 8v2"}],["path",{d:"M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"}],["path",{d:"M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z"}]];var yl=[["path",{d:"m6 9 6 6 6-6"}]];var vl=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Al=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];var za=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];var Ml=[["path",{d:"M5 12h14"}]];var Sl=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var _l=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];var bl=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var wl=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var yi=25.4,Of=12.55,Va=Math.tan(55*Math.PI/180),Ut=Of-2/Va,El=Ut+.2,Ff=12.25,Pl={cobble:"Cobblestone",dungeon:"Dungeon stone",cave:"Rough stone",grass:"Grass",squares:"Square tiles",flat:"Smooth"},Nf={pillar:"Raw stone",slim:"Slim",curved:"Curved",limestone:"Limestone",weathered:"Weathered"};function Xn(i,e,t){let n=Math.imul(i,1597334677)^Math.imul(e,3812015801)^Math.imul(t,95828257);return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}var Wt=(i,e,t)=>i+(e-i)*t,Uf=i=>i*i*(3-2*i);function er(i,e,t){let n=Math.floor(i),r=Math.floor(e),s=Uf(i-n),a=Uf(e-r);return Wt(Wt(Xn(n,r,t),Xn(n+1,r,t),s),Wt(Xn(n,r+1,t),Xn(n+1,r+1,t),s),a)}function Cl(i,e,t,n){if(i==="flat")return 0;if(i==="squares")return Math.max(0,.45-1.42*Math.min(Math.abs(e-Ut),Math.abs(t-Ut)));let r=er(e*2.7,t*2.7,n),s=er(e*.73,t*.73,n+1),a=er(e*.23,t*.23,n+3);if(i==="grass")return .58*er(e*2.4+t*.8,t*1.12,n+2)+r*.29+a*.34;if(i==="cave")return .8*a+.37*s+.15*r+.36*Math.abs(2*er(e*.36,t*.31,n+7)-1);let o=i==="dungeon",c=o?3:6,l=o?3:4,u=e+(.4*s+.48*a-.44),d=t+.32*er(e*.6,t*.6,n+6)+.48*a-.4,h=2*Ut/c,p=2*Ut/l,g=Math.min(c-1,Math.max(0,Math.floor(d/h))),y=0,m=2*Ut,f=0;for(;f<l;f++){let R=(f+1-g%2*.5+(Xn(f,g,n)-.5)*.49)*p;if(R>u){m=Math.min(m,R);break}y=R}let w=Math.max(0,Math.min(u-y,m-u)),b=Math.max(0,Math.min(d-g*h,(g+1)*h-d)),M=o?.45:.92,T=Math.min(w,b)>=M?Math.min(w,b):M-Math.hypot(Math.max(0,M-w),Math.max(0,M-b));return .27*Xn(f,g,n+2)+.18*s+.12*r+.15*a+.92*Math.exp(-Math.max(0,T)*(o?3.7:2.55))}var gn={PavingStones049:"Fan cobbles",Rock030:"Fractured rock",Grass004:"Meadow grass",WoodFloor041:"Wood planks"},Wg={PavingStones049:[98,50,428,1.15],Rock030:[60,60,890,1.6],Grass004:[340,520,206,1.1],WoodFloor041:[313,195,434,1.2]},Rl=new Map,ka=new Map;async function Xg(i){if(!Rl.has(i))return ka.has(i)||ka.set(i,(async()=>{let e=await fetch("./textures/"+i+".bin");if(!e.ok)throw Error("Missing height map "+i);let t=e.body.pipeThrough(new DecompressionStream("gzip")),n=new Uint8Array(await new Response(t).arrayBuffer());if(n.length!==1024*1024)throw Error("Invalid height map "+i);Rl.set(i,n)})().finally(()=>ka.delete(i))),ka.get(i)}function zf({type:i,back:e}){return Promise.all([i,e].filter(t=>t in gn).map(Xg))}function kf(i,e,t,n,r=1,s=1){let[a,o,c,l]=Wg[i],u=Rl.get(i),d=a+c/2+(e===1?0:1024*Xn(e,33,12)),h=o+c/2+(e===1?0:1024*Xn(e,14,9)),p=(E,D)=>u[(E&1023)+((D&1023)<<10)],g=c/(t*n),y=n*r+1,m=n*s+1,f=new Float64Array(y*m),w=Math.ceil(g);for(let E=0;E<m;E++)for(let D=0;D<y;D++){let S=d+(D-n/2)*g,A=h+(n/2-E)*g,P=0;for(let I=0;I<w;I++)for(let N=0;N<w;N++){let H=S+((N+.5)/w-.5)*g,z=A+((I+.5)/w-.5)*g,F=Math.floor(H),q=Math.floor(z);P+=Wt(Wt(p(F,q),p(F+1,q),H-F),Wt(p(F,q+1),p(F+1,q+1),H-F),z-q)}f[E*y+D]=P/(w*w)}let b=f.slice().sort(),M=80*r*s,T=b[M],R=b[f.length-M-1];return f.map(E=>l*Math.min(1,Math.max(0,(R-E)/Math.max(1,R-T))))}function qg(i,e,t,n,r,s){let a=e*n+1,o=i in gn?kf(i,r,s,n,e,t):new Float64Array(a*(t*n+1));if(!(i in gn))for(let l=0;l<=t*n;l++)for(let u=0;u<=e*n;u++){let d=u*2*Ut/n,h=l*2*Ut/n,p;if(i==="squares"){let g=(m,f)=>m===0||m===n*f?1/0:Math.abs(m-Math.round(2*m/n)*n/2),y=Math.min(g(u,e),g(l,t));p=Math.max(0,.45-1.42*y*2*Ut/n)}else if(i==="cobble"||i==="dungeon"){let g=Math.min(e-1,Math.floor(u/n)),y=Math.min(t-1,Math.floor(l/n));p=Cl(i,d-g*2*Ut,h-y*2*Ut,r+31*g+421*y)}else p=Cl(i,d,h,r);o[l*a+u]=p}let c=o.reduce((l,u)=>Math.min(l,u));return(l,u)=>o[u*a+l]-c}function Vf({type:i,width:e,depth:t,back:n,seed:r,scale:s=1,straight:a,single:o=!1}){let c=[],l=[],u=[];function d(f,w,b,M=1){return c.push(f,w,b),l.push(M,M,M),c.length/3-1}function h(f,w,b,M,T=!1){T?u.push(f,b,w,f,M,b):u.push(f,w,b,f,b,M)}let p=i==="plate";o&&(n="flat");let g=i==="flat"&&n==="flat"?1:116,y=o&&!p?qg(i,e,t,g,r,s):null;for(let f=0;f<t;f++)for(let w=0;w<e;w++){let R=function(I,N,H=!1){let z=T.map(F=>H&&!F?yi/2:I);return[[-z[3],-z[0]],[z[1],-z[0]],[z[1],z[2]],[-z[3],z[2]]].map(([F,q])=>d(b+F,M+q,N))},E=function(I,N,H=!1){for(let z=0;z<4;z++){let F=(z+1)%4;(!H||T[z])&&h(I[z],I[F],N[F],N[z])}},b=(w+.5)*yi,M=(f+.5)*yi,T=[f===0,w===e-1,f===t-1,w===0];if(p){let I=a+(Ff-El)*Va,N=R(yi/2,0),H=R(yi/2,I),z=R(Ff,I),F=R(El,a),q=R(El,0);E(N,H,!0),E(H,z),E(z,F),E(F,q),E(q,N);continue}let D=T.map(I=>I?Of:yi/2),S=[[-D[3],-D[0]],[D[1],-D[0]],[D[1],D[2]],[-D[3],D[2]]],A=[],P=[];for(let I=0;I<4;I++){let N=S[I],H=S[(I+1)%4];for(let z=0;z<g;z++){let F=b+Wt(N[0],H[0],z/g),q=M+Wt(N[1],H[1],z/g);A.push(d(F,q,2)),o||P.push(d(F,q,5))}}if(o){let I=c.length/3,N=g+1;for(let z=0;z<=g;z++)for(let F=0;F<=g;F++){let q=y(w*g+F,f*g+z),V=d(b+Wt(-D[3],D[1],F/g),M+Wt(-D[0],D[2],z/g),7-q,Math.max(.32,1-.48*q*q));F&&z&&h(V-N-1,V-N,V,V-1)}let H=[I,I+g,I+N*N-1,I+g*N];for(let z=0;z<4;z++)for(let F=0;F<g;F++){let q=3*(H[z]+F*[1,N,-1,-N][z]);P.push(d(c[q],c[q+1],c[q+2]))}}for(let I=0;I<A.length;I++)if(T[Math.floor(I/g)]){let N=(I+1)%A.length;h(A[I],A[N],P[N],P[I])}for(let I of o?[!0]:[!1,!0]){let N=I?n:i,H=I?A:P,z=2*Ut/g,F=g+1,q=c.length/3,V=r+31*w+421*f,Q=N in gn?kf(N,V,s,g):new Float64Array(F*F);if(!(N in gn))for(let re=0;re<=g;re++)for(let G=0;G<=g;G++)Q[re*F+G]=Cl(N,G*z,re*z,V);for(let re=F;re<Q.length;re++)Q[re]=Math.max(Q[re],Q[re-F]-z*(Va-.01));for(let re=Q.length-F-1;re>=0;re--)Q[re]=Math.max(Q[re],Q[re+F]-z*(Va-.01));let ae=Q.reduce((re,G)=>Math.min(re,G));for(let re=0;re<=g;re++)for(let G=0;G<=g;G++){let J=Q[re*F+G]-ae,oe=d(b-Ut+G*z,M-Ut+re*z,I?J:7-J,Math.max(.32,1-.48*J*J));G&&re&&h(oe-F-1,oe-F,oe,oe-1,I)}let he=[q,q+g,q+F*F-1,q+g*F],Ee=[];for(let re=0;re<4;re++){let G=[1,F,-1,-F][re];for(let J=0;J<g;J++)Ee.push(he[re]+J*G)}let Ye=Ee,Ue=N==="flat"?1:8;for(let re=1;re<=Ue;re++){let G=re/Ue,J=re===Ue?H:Ee.map((oe,Te)=>{let ge=3*oe,ke=3*H[Te],ht=Math.max(2*G,Q[oe-q]-ae);return d(Wt(c[ge],c[ke],G),Wt(c[ge+1],c[ke+1],G),I?ht:7-ht,Wt(l[ge],1,G))});for(let oe=0;oe<Ee.length;oe++){let Te=(oe+1)%Ee.length;h(J[oe],J[Te],Ye[Te],Ye[oe],I)}Ye=J}}}let m=new Rt;return m.setAttribute("position",new _t(c,3)),m.setAttribute("color",new _t(l,3)),m.setIndex(u),m}var Tl=new Map;async function Hf({type:i,style:e,rise:t}){let n=i==="pillar"?e:i;if(!Tl.has(n)){let d=await fetch("./models/"+n+".bin");if(!d.ok)throw Error("Missing model");let h=await new Response(d.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();Tl.set(n,h)}let r=Tl.get(n),s=new Uint32Array(r,0,1)[0],a=new Float32Array(r,4,s*3).slice(),o=i==="pillar"?4:7,c={pillar:40.45,stalagmite:36,stairs:51.45,ladder:51.45}[i],l=i==="stalagmite"?t-36:(t-1.75)*yi;for(let d=2;d<a.length;d+=3)a[d]+=l*Math.max(0,Math.min(1,(a[d]-o)/(c-o)));let u=new Rt;return u.setAttribute("position",new pt(a,3)),u.setIndex(new pt(new Uint16Array(r,4+s*12),1)),u}var Gf={cobble:"data:image/png;base64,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",dungeon:"data:image/png;base64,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",grass:"data:image/png;base64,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",cave:"data:image/png;base64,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",squares:"data:image/png;base64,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",flat:"data:image/png;base64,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",plate:"data:image/png;base64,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",pillar:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAYAAAA4qEECAAAdLklEQVR4nO2dC3BU9b3Hz9mzm93s5v3avAAjIBAUHwTNBVoe1U7xitWxiZeWUgenerFXkQm2HVvdRK9a9XJb2+JIah9Ub51L7HVknEGRAiJRBILEmJB3TCAkBGjez32cO59/98esXNtbL9lN4PqfWXZz9pyzu9//9//9Pf6//x9N+6JFpOnaxdH0goICCy/Kysr8E/1lLslWUFBghP5tmqZ+/rEv2gU2j8dj5fm2225Lvvfee39TUFCwKuQ9y8UE+KSUDo/Ho2SipKQkUFhYuCgxMfE/Zs+ePe2yyy7Tqqurd+7fv3/Tm2++uVPOramp0cvKygIQXpukbdIBXVBQYIgOr1mz5qmkpKQfZmVlaVar1bd48WKL3++3dHR0aLW1tbsOHjz4zGuvvfb2eddOSsAnE9C6x+MxSkpKfLfffnt2QkLC1uzs7OWJiYmAZtpsNsuKFSu0oaEhf319va7rOqBr9fX1b3d0dPxm8+bNr2uaNsyNlixZYn3nnXf8kwnwSQG0x+OxIBO8Xr169cr4+PjSrKysdJfL5QsEAtaenh7t9OnTWnx8vPblL39Zmz17ttbZ2emvrKxUspGeno6RrBsaGvrpm2+++VJFRcXQZGO4PhkMXklJie/WW2+NTUlJeSwxMfGBjIwMi81m84+OjhpnzpzRBgYGNIvFosHgkZERDWCXLVumzZkzR2tra/Nv375da2lpMegIt9tdGwgEntu9e/fWAwcODId8xoQyXJ9o37isrMxfWFh4dXJy8guZmZn5MTExMFAfHBzUYbHX61Ugqwt0XT04BuBut1tbvny5ds0116DZgZdfftlsamoypk+frqWkpNTZbLafxcXFbS0qKppwwPWJNnirV6++Kz4+/rkpU6bERUdH+3w+n7W7u1v785//rEAFZNP8NC7nA56amqrddNNNWl5enlZTUxP4/e9/b9bV1RkxMTFaVlZWXUZGxk9vueWWl/Ly8pSkbNu2zSgoKAjoum5eskB7glJRUFAQHxsb+2J6evo3EhMTNaRiZGTE6Orq0oaHhzXD+N9d5M8C/MYbb1SAw/Df/va3ZmVlpeFwOLSpU6fW5uTkPLdixYqtCxcuHJYOz83NNcU+XBJAe0J8429961sL4uLiXsnIyJgeExPjt1gslr6+PiUVgUDgM1n8t9pfY/iVV16p9fb2BrZv327u3bvX4L3s7Oy69PT0n1555ZWvrVmzpitSDNcjLRVr1669LyYm5ucZGRlGdHS03+fzKYPX19d3Tov/ry0U8NHRUQ3pWLBggWJ5VFRUoLy83Ny5c6dBhxqGcTY5Ofl3aWlpzz3yyCPHZbQVFxf7wwG4HinfeM2aNVkOh6M0JSXl5uTkZKQiMDAwYOFHw7S/Ryo+L+B4KcgQ0iGAp6enB6qqqsx3333XaGhowC/vs1qtpampqb984oknWuUW420w9Uj4xmvXrv3HmJiYzW63e1pMTIyvv7/fGB0d1fGPAQOQP49UfJ7GKEGOBHA8lK985SvatGnTzFOnTvmrqqqshw8f1o4fP95rs9le7Onp+flLL73UNn/+fFtFRYVvvAAPC9B79uyxLlu2zLd69WqXy+X6scvl2uh2u60Oh8PX2dmpvAoAuFCp+Dwt1A+Pjo7Wrr76ahX85OTkmESbjz76qJVRkJqa2utwOG7ZuHHj/uA1RKHmZAP6nFSsW7dujmEYLyYnJy+MjY0lhDZPnDhh6e/vRzbCxuDPAzgMz8/PV9/lww8/NBMTE32pqam2t95663hlZeVzLS0tv9I0rW88pEQfT6l47LHHAnzprVu33l9RUfGvhmHEXX755b7R0VHryZMnz2nxRIF8PuA+n08bGxvTEhISlOGMjY3lb4IeHUIkJSWdTE9PL/R4PO95PB79QtxAle8dLz2eP3++83vf+94TS5cufZAvX1lZ6W9sbLQSQkdFRakHP44hOtGN7wGjU1JS1N+MMjyfs2fP6jabzTdz5kxrcnJyrKZpg+PxedbxAnnZsmVXu93u/xweHp7ldrv91157rWXGjBlGdXW1VlFRocFofpjL5VLGicdENEYTHQ2DeY2RJEcyODioYTs0TfNPnTrVarfbDwQCgW8UFRW1M6uj63pgwoDG0S8sLPTv3r17yZEjR3YdOXLEeuLECV9zc7OVHDJDkajvqquu0qqqqrT333+frJs6jkEC7EjKCJ/HqLLb7SpR5XQ6tbi4OFiMm8dx/5QpUwyXy/Vef3//137wgx/0EwPoun7B85QXNIZN08RtMLu7u+dpmra/sbExZvv27f6Ojg4Dq07CZ+rUqWqYEkDAmIMHD6oHPwyG86MjATifAbA02JuWlqaYLdFobGysPzMz07Db7Wd9Pt+s+++//6wQaTw+/4LFErAZVrW1tfOys7O3WCyW/PLycu+ePXtssBe/dfny5dqUKVOUtcf4EAl++OGH2pEjRxT44QSce2KAkSw6l0aaFWPHZ1utVkadLz093Wq1WvtHRka+tn79+vfGE2TauFgl+VJPP/107J133vlWZmbmP5w5c8Z37Ngx65/+9CftfMD58TAcNh09evQc4MgJP5w2HoDzOXQgckFwhIHmcerUKaXNMDwtLc1MS0vTA4FAj9frXXHfffcdGG+QaeNm/k3TVFpWX18fFxUV9Yrdbr/Z7/cHSBjV1tZqArhISijgwvCPP/5YAYLrdaGAcx0g0yR3TQNkGsbQ7XbjjupxcXH7hoeH716/fn1TOECm6eEKu1taWp612+0b+/r6/A6Hw8B9AvDdu3drTK6ez3AYVldXp7W2tjIPqBgOWACOlv69gHMeHQVbuSdsJpvH/Xjwd1JSkrIdqamp/ubmZnIeX9u8efNbHo8nqqSkZEwLQxt3hxawi4uLcYf81dXVh7OysuZ3d3f7h4eHydapHwqgu3bt+h+SQkNOPvnkE/VoaWlRDMeYch3tbwHOe3QoTMYe4PHQyHEzcvh8vCHez83N5VxfS0uLta+v7ydnzpz5EXEMUa0WhhaWyAEZKS4uNu+4444b4uPjd9tstqihoSE1aw0YosUwXAAnWU/ugdoN0pyA097ert4DcF6Lexb8jP/xuRhV7gvYaDGdhOvGubiUsBg2cw5eR29vr39oaIi06c8eeOCBDeGSjXGLDD+rISF5eXnW9PR0GwaHHypeB0DyeubMmdoVV1yh/Ot3331XI4s2f/58benSpQpwhnxvb69iPXKChhP4CHNpMlHA/QGQTuQ95Alfmdfch5wGOo3hJU2LF9LZ2WnSkV1dXfHcq7q6Omwha1iAhs2MFtM0fxQIBAyYw/CXnLOE46LNgHDdddcpEACcSBLAmemGhXQMDKVjGhsbPwU4WgxoAAyj8ZFhPx1JMAK4yASdxXWzZs1SrKYD7Xa7hckHt9v9Ct9r7ty5F9UMCwCrbFdVVdV7CQkJ+cPDw8ogAi7g4MOeOHGCFKX6G1BgHg8YD+B79+5VoCEpS5YsOWc08YXR8aamJu3YsWPqegmnkQkedChhNcwF2MzMTAX+Rx99pNhN5yQmJgbq6uosvb29Zzs6OqaXlpaSpaOZFwuj+aK4er7GxsbXDMPIJ58bZJBiHsACBCxn2HNMpqDoDGE4zH7nnXeUpIQCDnPRWDrl+PHjytCd5xur65lJl4kFjCBJIzqPzoiOjrYw5e73+5OHh4fXaZr2k2CFU1iMYVgy77CR1tnZGQuQNptNAQsb0U4AAXQ0lQd+LmCJt4AbBnsXLVqkbdy4Ubv55psVezdt2qS9/PLLClzuh5xwLmzlHjAYTwOgZ8yYoTqF+8v9kAzkZ968eVwT6OzstCQlJbUvWrRoFyNx6dKlYct0hcvrYLbC19bW9u8xMTEPDg4O+qKiomxIBsMeUAEC9vEakBj6GK/QcJz3YD2pTM45dOiQtm/fPsXUhQsXqtEA25EOzgFowIe9aDiVTNwTJtMBeDJ09vDwsNne3q5zfWtra35paekHoRPI4Whhs7K4eA0NDfioO3Jycpah0xwDMH4sAMI2DBYNyQBYQOQYIHAMhjPU8SpgMaMBDQdg5AJw0V1kB6NIBwIqn0O0OXfuXEoMtA8++EBdy2fk5OQEBgcHxwYHB9etW7fud1JrooWxhX1ydseOHXOzsrLKnU5nPMknQnKYjVaKZwCbAZhkD+DL+zAbIGElOg5IMF46AoZj4HgPVtNCJxfwo7nX3XffreQF+cEjtFqtzL4fWr9+/fXh9J1DW9hmRwGZH7FixYpqq9VaaLfbRzGIMA9gYNnll1+uWAigyAjT/8EJUvU35+M/cw0Ao/V0DrkR2Mm1gEnn0CHIDcfwwZEPXDuYTS6c0cA9qO/A42lvb98GGcLpO4e2sE5DFxYWBvgxubm5OxsaGk4mJydb7HZ7AMahmxhGQARADJWE54CNQZs2bZoCHGCE4RId8jdsphoJ0Nva2lQHicbTmXRkRkaG6oz9+/crjaaTuH9LS8tAJErBwh4Z0rZt22ZhWO7bt++WpKSknJGREb/T6VQ5D5ELWAtwAIR04CEwxGEmYFMZCquZEsPgoe8wVlw5zoO1uHp0EsCi5+RKOAfw8aPfe+899Nv0er1GS0tLIDY29oPg1wxc9EAXFBQo59/pdB5LSkrqcTgc8aOjo6bVaiX/q+QD4NBgDB7aC9gwngeZPN4HODQY4GCyhNcwk/dhNRos9+DeACzJJI7ROc3NzTqBSmJiIj50At+NQnbtYgdaCk/y8vKa/vjHP55dsGBBgmmaqv5ZimdgM0DCaBiOW0YHICUAicTAcon0kBnRZ66V/DJAMjoAHpABm/sBNIAHS3gDIyMj+tjYWFNUVFRDMIKluFG7qIGm8WPKysqo4NcZzgCMhsJcmjATEAEc4CS0BnAmCmArrMSD4BxeyzNGT3xzjvEMs5ELOgcDS+KIe3B9dHQ0oym2q6url8+PVOlD2D9FZl4++eSTB1wu188GBgYChmEYAA4oaKsUnIuxg7HNzc2K3TfccMO5GgwMp+SneQ3IBChi5AATsNF2RgL3wkupqalRzwkJCWq5hs/nK5k5c+bjZWVlEVuJG4niN5N/KioqDnq9Xl9sbKzSZ344w1lmppECWCwzIITPBB/krGEs2oyhw5OA/XQGBhL279mzR3WAHJfkk/jYEpLTCV6v16ytrT2Gkc7NzY1YJY81UqMmNjY2qbu72+ZwOPwkeQBUch4wFGAAXRL6wnJyEyT+ARs5oIPoCKI/ZAYfGVYzRUbnkB8hFwLw4tlgPNF2l8tFJ+upqaln+IyampqIFZWEndEWi8WPL22z2XaPjY1VxsTEULIbAFiAhKk0JESqlyQ0l5SoSAoaL0EL58BQQmxYjs+Nl4IcATw2gM5ipGAk9+7dGzh16pSlu7v7mK7rB+jL4NK4SwNoWFVcXKwvW7ZsxDCMVoCKjo7GxVNMBjQAl+JHngEf4DkH1nMewMNskvewFAOHN4IPzd+AjefBxIAEQVyDnHAfl8sVQMdPnz69b9OmTYNUvUZydVZECpT37t2r5GN0dPQozKSEF+lAP5ELmMdrwMULEdcMKUBfJfdMSA070W28CRhcWVmppIFOwq1DSqT2mr+lwNLtdmOAA/39/f90ww03zA8uWDIuNaA1Wn9//0enT582fT6fDpNDK5NgIQyloAbmynviWchyCWZleCANaDaraJELHug2LKYT6BTuceDAAeWBxMfHUyVqXnbZZfE5OTmpWoRbJIwhTWmh0+k8AiAul8uwWq2Ew5QlqGEuuWi0FnngGNNQMvUF89FsHhyTSlAenMs5aDk5aPznN954Q0384h7ymY2Njf5jx44ZgUBg1yuvvLJr1qxZ52pQLhlGFxcXq+fs7GxfSkrKmFT8y2StZPQ4LsDjNdAAjQfBC4aNc+kUwJPJAjGM+N7IBXoNwJx/7bXXqvfQY+6RlpZ2mEmJ4G+/tDRa13VKryzZ2dnHx8bG3sd/HhkZUWwCWICCzRg9XDdYCTsBThYU8T6SAePxp5EOZELq6WhoOiBzH+k07k0yiudgMBSpUfypFskP1fmnra3tF06nc6lUd8JqPAf+BgyZoKVEgIiO5P7111+vgOc8OgLWci6hNqDjTfAewKPHzJBjDBkJgM05U6dO1YPzkhXhLi34rBaxZVFlZWXq+cyZM4O4Ziyql8QS7JPpLQDjATsxhLxmNlwkQwpnABe2E3YToMB+QnEppuF+jBy8FLwSOgXQGxsbR0O/T6Ra5NafBZvb7e4FAFndihGTmXCZMceVA0QkhCIaZIM5QsJt3DcplAFsrudc7sUzHofkRXARAR2wGVHBPT+eXLt2bWwwWNEvWaBbW1tHeJaJVwwaoTTPEmigxTJHiP5S04FcACpyQoRIwgk2Iz24clJgI5EgFU54LRzD3+7s7NR9Ph/+e9qOHTuo51XVVJcc0AUFBep5zpw5y3k2qUmwWhVQMBDQAQhZYVoKhuPSSU0G/jJFkDCc8+gY3DcMHaByLySCzsDlY9Sg6wQ3zJonJSXpGRkZZldXV9J11103J/idLj2gi4uLwdbS2Ni4RsJnWAtjMXC8JgBh6orAA9bCRBrai5GjM5g/xONgVoXzxZBynBFBsMMxwOaeEhkiKwMDAyYrxhYuXJga3D9Pu9SA1gF6586d0bNmzXLhoqWkpFCjd04+QreOwCjCYskzSwoVtgIyMkKT/AgjAJkBaDqK6yVvzajgM1iK/KUvfUnPzMwca2trszP7U11dfWn50WYQwJycHCMuLs4kqSR+s0xfSSmuhOboLoyEqYAIuLCfc3DfxIByHwDnXPFYyD0zargn2o3mMzd49OhR/fDhw9Eul+sPjzzyyIKSkhIzUvmOiABdVlbGyi2tvLz8kaampun9/f2B7u5uCy4XTJYSAcln4A9zDPCQEeQAbyI4S6LAxuUjoYRxpGMAFMDRZEoLmAyQQnZGBs/MF5qm6e/r6zMTEhIehQNM1MqmLRf9nGHxX/TZuWvXrrVjY2PotCpMB1BkgSZFMpI2lekrgg7OQXMBiw5BHqQCFYmglAAmYyRxCVlAyntMBjDnyLnIFVGjbFA4MDBw0x133DGvtLT0Iz6fYh+kJFz5j7ADXVpaSl2bd+nSpTNnz57trKqqCrS0tOhsxQOQABS6ExjPBBt0guSkARiDxnEYKzIB+DAZsGE5HggA00l4IuSm6ShZpYtMYS/wSMbGxmxut/uDG2+8cUdnZ+fDhYWFtaGLVMd7F5qwAS17ht57773eoqKiK1944YX/Sk1NjVq3bp2enJysggeAkeJ0mesT4wWQvMffwbk+lViSmg06gaAF8MlXo/MADPvxNGCtbIQl5WVcC7ORFJfLZcnIyHBMmzbt9o6OjpWLFy/+9cDAwC91Xf84+P3BJjBeDA+LHyklsLBr1apVG2w22+PTp093kV+YO3cueeFz9XOyLlyWqqHJGD9Jm0qGj4lYAIO9HENC0HhJjxKC02AwbOYeGFJ8b66hIzgmn0nHoWfBtZBqNcLJkydJD+xyOBwbn3/++cbxxGTcN0bZsmWLFRbn5+dnXXHFFZuys7PvZD0KpbJer5c5O+VRSG00oElZGCABKGxdvHixuqGcgx8NEwnBOUZ9tPja/K0+PDgxQAfAXCYRRKM5l2dAlwVGtJCdFnysUaZz+/r6ekZGRn7d1dX16osvvngwGEVOvo1RVq5cecvcuXN/NW/evPRp06b5dF1XeyiFpkQJNmA2zGL4o5+Az4MlcegoIEmoLkyHkXgggEmGD9YCNlKDVAAw9yMI4j3YDcjchySVRI6h21jIREIgEECbAzabzZDFpAMDA8sff/zxPRda3juua8EZuUVFRU/k5uZ+d/bs2VGBQMBH/tcMSfIDmmzlIFWfUjoA2wAGoMjIARRgBidX1XlcCxtff/11NQNOx7B8jlEgBTR4HUgToffq1atVR5CUkgWeko4VgMXPD7KbqTZ/fHy81TCMN6Kjo9ecOnWqF8/pQgzkuGyMAshLliyZ8c1vfnP7VVddNYcvS0nBX9IZVmHLuR8E+zBksvMA0oGcYMzQZtmNgDAbFw0ZYTYbRktFE7mP8vJyNZPCffgcQJdCdl4jRW+//bbGdshoOJ0hnS3AnsdoNSLj4uLYGOVxh8PxODIY3Bhl4qQjuIUE+3VcXVdXVz44OOj0+/3eYAeqEDu0BYIVSlLvJuBzDGDJtknqFHbildAJJP9XrlypwJNUKte8+uqrqmAG2RE5IaAh0Y9MkFbFHYTJMsMi27Od/91gMaVqwYWh39+wYcOzQYDVT9UusF0wo/nCHR0dozNmzGD/5msbGhpYFOSPiopSWhGqhXpw8fz5P5IfD6CAhf8sK6wAnFoNwJOF+hhTKWgk74FEcI1k62TaizAdycD1kw4Qw8f3CGEznoc/JibGarFYTvl8vtUPPfTQrqB7N247847HxihqWN1zzz22kpKSHxuG8cOenp4oNmH1+/1sw2bIFmg0+bHn6yONc3gAMkYNzUZL8SQIw4kI5R4EMSIzbFHBMaa88FroKBJNAC/rw3kO+c5yH7WNBClUv9+/q6enZ/VTTz11atLu1xGsM1b10DU1NfmpqaklXq/3q7Cvrq6OmmSTSn9h9GdtXhUKOOdJjpnABpAwjHgS5KDxImSOkI6g0p8wHPayhpBzuQfMZyRIxCj3DkaPPsMwrE6nk6V5Gzdu3Pgc718U+3VIiS6v6+vrb0pISHjI6/XexPBubm4GcEBjYdZnMju0VlmS/YBMsAGgsJXoUEp9AVEmBkR+8GJWrVqlOohRgIRICUOwM82xsTE/Bi8qKurYyMjIdz0eT3lw+4txD73DFhkGcwWqxIDnpqamm5xO5/c1TbsRP7e+vp69O3Sn02kJlZRPfakQwPE8ZN0gnoPU7CEbeC4YQrQcA4hO49Lho+ODAyxLnEViiAK5fUJCAhPDLw8MDBSVlJR0bdmyxYZ3Md5YfOo3hevGwT2ZVQCg/YXhX42Pjy+x2Wz5JHsaGhqwQTprsoXhoQ1gZC0LkgB4+Nd0DFk4/GyZdeE1TMboYQBhPP42wEuhjd/v99ntdiu7GRiG8cBDDz30vHzPSKwzDPucWSjgHo8n6q677lrrcDgetNlssxjWTU1NCnAYLhIi4bFsPCXyIBuawF7AZIRIrpkO4ZnRINGk+oG6rvIZSUlJlKE1jY2NrXr44YcPhW4cHm4M1PfQItS2hTBn06ZN0V//+te/ExcXt97n880mf9He3u632+2K4SIdgAd70Vf0FnBlAxQaBYzIgqyUFYBD/m8AP/uFBP3oF7q6un749NNP90ZiSfL5LdKbhOrBIEcB7vF4nGvXrv22zWbbMDo6Ogs/+sSJE34W9JDGBEBYTdU/xhCjKEXogIn+SrQo3oT6kL9sSSFS0edwONZv2LDhd7wX7sX1f/WHaxPQTNPU2XOfPab5e9u2bdELFy78jq7rD7KLIgxnE238W9ZtSzJKZl+EvSykx9NAzyWc5/Zer9efkJBAJo79Rf+5qKioMpzbyv89bUK3vTXPAxxJufPOO79jmub60dHR2aQ5e3p6ANzicDhUSC+sxfgRYuNTw3re8/l8alF/cIOqX7S3t//o2Wef7Z8IqTi/Tfz+wtq5gOecpGzfvt2Zl5f3ba/Xu6G/v18xfGhoyEfVPjouhhGgiQCDM+o+h8MBi4eioqK+++CDD/4hkl7FpCsJ+6zGcAZkAGfb+ltvvXUoMzNzS3Nz8zVJSUmeRYsW9ebn56tE1cmTJ30sYZPda/Bm8CpSUlKI8o5aLJb5gAzA3G8ygEybkFrhv9aC+ukLkRTq9B6rqKjYmpmZ+S9Op/Oevr6+OFjMRivUh+i6biVhZLfbf3Lw4MGSrVu3jiAVhYWFEyoVF1UzTRNdPlfgcvjw4akdHR3/1tra2t3U1GTyPwc988wz7Zs3b75NzolEjcb/G8A//vjjqa2trb88dOjQ608++eQMjhFGTxabc9E3M6jh5x9HjyfmG13izePxEK4rY/eFVHzRtND236Fou619EoZyAAAAAElFTkSuQmCC",stairs:"data:image/png;base64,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",ladder:"data:image/png;base64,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",stalagmite:"data:image/png;base64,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",PavingStones049:"data:image/png;base64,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",Rock030:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAYAAAA4qEECAAAY5ElEQVR4nO2cC3BUVZrH76sfeXQnHQwPQQFRhEGB8TXMsOWjtKySqXW2rAF3cLbW2XJEnR2eYVksmRCnamfnpcNY6ozuOFOuumgWX1VQO74YnBV10EEeBgiCiUBCkk7oTjqdTvfte7d+h/tlLyFBcQIBp09Vk869557H//uf//ed756gaYVSKIVSKIVSKIVSKIVSKIVSKIVSKIVSKIVSKF/Qog/3AL7wZe7cuabvZwHwoS7V1dWG67oCrALbB7gxfCP7ApVrrrnGku+LFi26f8WKFXXz589fceGFF0blenV1tXU2MfxMG6j+3HPPGfPmzcsvWbJkrGmaj4VCoTmO42j5fF7LZDJNvb29D9bX19du3LixUQCvqanJa5rmamdwOWOAnjt3rllbWwtg2oIFC75ZUlLys0gkMj6RSNiO4ximabom/7iu1tvbm9R1/d+2bt269q233vrkbAD8jAD6ueeeM2Hx5ZdfXnz11Vf/sKenZymABgKBfD6fN2GzruuaZVmuYRiOZVlmSUmJ1tbW1pbJZNZMmDDhwZqamnR/g51JZbiB1qurq82amhr7rrvumhUOhx8dO3bszK6urnxzc7MOky3L0kzT1GzbBnj1iUQibjabzbuua6XTaS2Xy+3O5/Nrk8nkT2pra3twovPmzTPOJMD14YwqVq9e7eq67r766qs3bN68+flUKhUJh8N2ZWWlBcBHjhzR2tvbFcgUAC8uLlY/Pd12U6lUPh6PW6NGjaLens7OzgeffPLJX3t9WHV1de6ZAPiwAF19VE9Bz7r55pv/debMmT+MRCLatm3b8pFIxAyFQkoq+ABoOBxWzjAej2sTJkxQYHd3d2vIBwaxbdtpbGx0dF23ioqKtJaWlvfS6fSq2tra/6E/H8Od4dLw0w70nXfeGXjsscdyt9xyy/jKysqHg8Hg1zs7O/OlpaVGKBTS0WbAMwxDAc3vfAfcxsZGBfCFF16oIRkY4KKLLlL39u7dq/X09DizZ892Ojo6rDfffNO2bftB13VfeOKJJ96W/odLw/XTKRWapmk1NTXOL37xizldXV2PxePxsZqm2UonNI1oQjGXUl5erhjL79FoVGkzINfV1WmjR4/WysrKtA8++EC74IILtCuuuELdQ2pYATjRhoYGE0PQdDwefyOZTD7+1FNPPa9pWpax1NXV6aeT4frpjCpM09S+9a1vVY8ZM2Y13zs6OvLZbFbt+gA1m81qwWBQQzr4zocCYwEMsGE3ms0HcJGTc845p4/9MB35KCkpcbu7u/PhcNgsLy/XM5kMdd9JpVLVzz777Ct+GVu9enUeX3FWA71x40bruuuus2+99dZJXV1dv5w8efKcWCzmwMbRo0cbFRUVWmtrqwIol8spR1daWqrAgp3JZFK1A4MBE/BhqhimpaVFgU5dnsEpAioGY4Vwr6yszMlkMk42m7Wop2naa62trU+sW7fuvzVNy50OwE8Z0CzPadOm4YTyr7766tdt236mtbU1unXrVnvWrFkWYLz++usKwPHjx2sjR47UDh06pDU3NyuAurq6VDvIBoDyOyDGYjF1H9YDYiqVUr+PGDFCmzhxojZ58mRVF6ZjBKSHehgUDaffXC5n8LO9vX2Xpmm/O3DgwNrXXnvtlG589FMcVWibN29eHIvFfhoOh63u7m67paXFAhSYC0Aff/yxAnj69OnamDFj1HV+3717twIdeSDSQDYAENYnEgliacXsSZMmaVu2bFEGALzKykplOJ6nbVYK7GaVCMs1TcsnEglj5MiROsbZsWNHW29v75rLLrvsiQULFjSfCqc5pEBLto3ld999903duXPnL6dPn37DjBkzXEDYs2ePDnBTp05VYAAabDt48KA2btw4pcV8xxECAKDU19cr9vJh2W/btk0ZgGe5T13A7OjoUD9h/1VXXaXdcMMN6lnAxkAYCgOj4xgFxnd3dzszZ850Dh8+bDU1NfH8Qdd1f5tOpx9eu3Zti89pwm6lOcMOtI8BJIUWlpeX11iWFW1sbLS7u7vNoqIinWUMoD09PYpdAMB3ljXOjmsAB4BICd8Bh+sYBLYDJpIA+9H2d955R4V7Y8eOVSByjzpXXnmlMhYbnpdeeknVRXooOE/a3bdvn3buuefSl9vQ0MB232JFdHV1NdbX1//omWee+TVtUlzXNTz9docNaJGKl19+ubioqGhtPB7/W5Z3JpMBeJNYl9AL1uzfv19NbubMmYqZBw4cUA7vkksuUXo8ZcoUBQoAAQgSAZslfIOZYgCc4/bt21WYd80116i6hH+w+Gtf+5rqh7YBlGeRD2QGNouz5YPxGWMwGHR37tyZb21ttTBqIpHYYtv2b954440NmUzmwF+i4foQbKOZsHPHHXfMHDdu3H9NnDhxSiQSsdnhlZSU6EhBZWWlAhHWfvTRR8qBXXvttWr5swlh0jhFjMM16iEjrACAhVVIA+zFCNwHSO5RB1BYHeIo6eOrX/2qApYVw33aoC7PHj58WNUjcmGjQ//nnXeemhNjQCba29vdRCJhYmzHcTrj8fi69evXr3z33XdbJGe+adOmzwy4PhQO75577vluLBZ7qKioKGTbdj6TyZhMEIBZ9rlcTmmvxxqts7NTOa5p06appQ4gTIh7O3fuVLEyINIGyx9AxFAAsWnTJgU8YCMZgIYDBUgMxu/0gYPlWYmxaZ+2JRLB4KwyriNfOFeRLZhumqba0BiGYbIKXnjhhYZUKvXIhg0bfnPw4MEOH+D2kAONw6utrVXJ+RUrVswoLS192HXd2YBiWZYTi8UMgIV5DI5lPm3aNLV0+VAP5vGTyABZgHEwas6cOUpO3nzzTQUCYAEM2grgsB/jiVPDGEgN7WKwTz75RLFVtP+mm25SBqQ/pOjyyy9XzwEmfTY0NCgjADCGRNsxOmOSlUJ9x3HcYDDo1NfXm6yWtra2jw4ePPizp59++j81TUuDyerVq8lCDsrwkwLaH/Lcf//9t6fT6Uej0Wg4l8s5uVxOTybJxx8dOCxBV2HeqFGj1DVYBDAffvihYicgoJ9MCrC4z3ZagGGrLc+h7RjBM6jSdAABWK7DQgxL4RmYD0sxEMamjuRQABrDAiTtMUaiFdoiDke2eJZxMDYMwHPxeBwiOYlEwmLlNTY27tY0bc3atWt/5ZdT0gyfG2hJBq1Zsyba3Nz802AweCcAJBKJfCqVMmGZaCYFNsqOzXVdBQRGYMA4KaSDSXrZNjUZJk7YJxJAHdoln/HnP/9ZMZoIQ0DjOn2KzuP4cIQAJcbF0dEv93G81AVYkSSewaiMi5WIwYloRD7kOh+JiBoaGpxwOOwGAgHTk6m3Lct68cCBA//xyiuvdEjK4aSAZln84Q9/MNlGz5s378orrrjiYU3TrmxoaLA7OzvNaDSqs8zb2trUwJmkbDxYjgC+f/9+9R2GMmHx+EwcZgEuE+b6+++/r9gI0MTbgC1JJVgHQKwUPgBI3xgGUAGX/pAQjAloGJANDxsb2tq1a5daRfQlxmIcACp9sTL8RJEVwpggh6wq13UdwzDcUChketHRvnw+f/uqVav+tz+z9c8qFUuWLFkQCAR+EolEoolEImeaZoDBwTiWGNrJBPnO8mOQAMHAN23apD7ijACMgYo+0wZs8XLLCkQA/NKXvqSA2Lx5szIWBrnsssuUQfmw1Pfs2dPHXAkF8Q8Aw30MSJ8Ajb7yHL9jBNpj3NTlg1EkyuE5L6moxijJLMaOA2ZVALgnlU5xcXE+wMOalnUc576VK1f+1Idv37mJQZNBruuGf//73z/a3d19Ox2PHj2axIspyR06Y9CAy5KGXSw7cTgMJJ1OqzAKAABQ2EYdJsU1IhIYTx9EAvykPfqBYRI10B7zYUNC38TN3INtkqCCrRKxMC76lzFIwon4m/HNnj1btQmI7DoBkPYwPNeEDBTYTbv4GXHoMN9LVCmG46TYnPX09Dzf0tIyv6KiIgez9UHe4+ncnD9//uybbrrpkSlTpkwPBoN5b3eko1eAw4CxPKxgMGgdk8XrIyUwhno7duxQ4Hz5y19WdShiIH4HUNqBvSxzrtMGsgJLCd2IBiTZDzuRKAGeyWIYVhSyQJ9MnrFgVBjIqqEAHvVZYbTLiqMPDI2E+GN3ARNj0j++hHECNPUYA4boJ7UO4zJNM5/L5UatXLnyCPJ7DNAAyQYEkHfv3r24vr7+QYAwTdMuKyuzcCSwhMkAJIwEnBkzZqilzX3ZMDBIJnT99dera3/84x8VO9FRDMVgcGyAAViADZA8hzwwKeoTXQgjxZlKZCOgAQIfpGLr1q0KdICmD0mvMj58B88TVsJ62qRQH+kBQGSLMTFmVhKrC+AhDcZC4zEQz8vbeR9+1HXZqB06dKjj0UcfnZRMJtkB6X0ngo7mgnS1Burr63+bSCRu7+jocGDHiBEjLJYklqUTdA4WM0k2IgyM3/0TBARA5XtxcbF22223KT1laTJZeUXFB4BgFkzldyaHZjJRGCS7OwpsZwzSrncMQZxT38tb0XmkAuNxjbFKqIYRZZUwD6IVjAK7WU2AiGGQHp7DsLTPKoN8zFNAltdvfOSabduG5NKVMb2K6u77778/JhgM1lqWNbuzs9NGi8PhsA4DGBgaKgPG4jTKYLAyA+SDpWEhrOU+zG9qatLOP/98dY/JUQCC5wBMkvhMmEEDJgaBScgBdZAUAKc9wJMtNRMGSOpyj6XMd8bKczzvSwwpQtA24xPdl7CNLT7jwugYSVYX18gEyguJ/kWOQUgfHmuPCe8U0BK+7d69uzoajc5uamrKjho1Koi+YX06kniTgQEug5FkDdeYPJOCxRiDjgXU0tJStQsDBJ4TBkgYCNAsSyYvjlDyH3yQJvqXl7GsLuqJ3tM37XhHDhQjAUocmKxC/65QVh/GEufHPcbKdYmAcJqsEpEqaVOYKyALwF4BZM4J6scAfe2116pa5eXl54fD4XxRUZEKxIW1DIxdHBOhQbRVOsPSTAyg0DFxdAwUQHi2vLxcMRLGA5g4MaQEJovjEqAwHhPjeQr6DahcZ2WQ+YOxRBGSn/DyyQo4xnLppZcqnZc3NjwrmyD6F8coL32RKRmXbHBgtEgGYHvb8T5fIeGqb8VwToXNDHH1k5qmpSSeVoi7rmtC9ebm5pfKy8tvTiaT6qWpaBwN+UVflgiDYDLvvvuu0llZvhiFgWEA6hiGocDG4XBPYmdAYCsrSxhjAApRCs9iGFjOagA4ogcBj7ZgKrE2ek4dYRurhvYJMzGAOE/GRF18Dd8pjJf6GBmwIYm8MvOD6JcF5sl4+7GY0I57Rjab/V5VVdUjjqOiPfWo3xkqb8jDfOStBhMXwL06fT+5BxNvvPFGFRqxTQYcmAV7Zs2apUDdsmVLX+JHcsB4eCYiYaKkUCUiARjRUb4jSzgiciEknQCEApD05X9zDmCMF5mRjQzg4GsEQIzAfXLZ+BwMRh2MIMzuDzLXZKz97uU5D8j1TCbznaqqqt/BZAkuFF5+Rre0tLxQWlr6jc7OTkxh+oH1Ay4Rg89AfVtYBo4kSDoSfR09enTfLoplitOTKIW2kAjZiYl+w14KDIThsBjm0R7slniXNmGnAEy/GFJezgImMgBzqU8brC5ZZRj3vffeUyuCuvQtjtwPsv+4Qz+Qc0VFRYFcLtfsOM63ly5d+oY/hTwg0IcPH36joqLiung8njMM46gb9YF5IsD5LocRuc/vyAIMCQQCKhJBX1nSXnJdsQu20ZYcOcAZyRZazm8gIxIyUhcnKol6mMxzou+wEz2H6RhI8tgALWxkV4lheY6cNYbjjTxzkzjdXxi/bMd9AKv3iCUlJWYul9uezWZvraqq2j0QyH6gQcttamq6IxKJ/FzX9UgqlSK8O7Z1H+AwCHYy2P4Ml603LH777bcVu9jYiAG4J86HOBXwvNf/fd6f+0wOY4hz4ln65CdtAypsxjj0j3Fg88UXX9zXDj9ZPRRWAVEEEQjjlk3MV77yFZVPYU7+2FgcnuSl/VLBWW3vpcaP9+3bV/3QQw/1DgZyH9ACNppSV1c3q7y8/FdlZWUzJJYeKPkk3lnOYPTXcGE4gOzdu1ctUdlIEMcyWcCTY2DyDpDJ0hbXABDGA568yaY+ILG5AViYCpPlUA0GQqpYPfgP+oPdaDXsR7boi/r4DlYd0ZJ37qNv/CIVA2i1SEWn67r/uGTJkhdPlIc+DmivEUvXdXvDhg3Riy++eE1ZWdntXhaO5NKggH+ahicSCcUYfgIeW3WYBJh8RDP9q0VkQs7PSdoSkGCyOEDZhvOM7OwATI77Ahbjoi7sxzCyyQF8Oeshq3Cw2NgL3VwOY2az2S2ZTOZ7y5cv3/JZX9YeB5w/ab1r1667LMuqiUajI71O1XGCEzEccPoDbppmnybKxAGX+2TMCNP6Tw6wvMMufYdtJEzjd4zFhko2QPRHHwAtRXLYtMV1SeLzLP1jbICW7JtEFQNIhTqI6Z3Lfqyjo2N5TU1N54mk4lOB9hrWJfexffv2WCgU+hfLsu4hF+2Ff4MCLl65P8NN325MIgM+3AdspEXeskjOQPRcNgn+lQKogMwKoS8A5Rp1JZzz5tL3wWHKtl3yLAKyfxt9LBQuuWbTtu14Pp//rkjFyZ5kOmHiX3LSfN+xY8d5xcXFt5mmWVVUVDTiszCc4gfc8SbYvw7X0G0AJ7nDMzBXdeABgwzIIRtkAFC5JhsP2fbTFnouSSM2SPJWXPyA3wB+FvcrhLiGF8+/mM1mFy9fvryRFT937lzuDe25Do/dOEplvfr6elz43YFAYGkkEinz9v+fSVLSXrrTD7IUYbJkCQEcxwZYEl5JvgLnBpgADkgStuFcAZrvRBpIhsTW4lR98+ozTn+pcByHtyWmYRh4+IULFy58nOsDvQscMqAHA/zDDz8cX1RUNNd13VXRaDTqvYQF9RNGKVkvSzdQHO739jCcaIVwjDqAKBsdWAY7MTKGgNXkXCRvIkfH6E+MIy+Npa+BpMKLjfMlJSVWNptlAzJnyZIlH/gP0X8ekE8K6MEAF0mxLGtFSUlJOc6GwbLsPk+U4npLWmSC3R3HEwARAImR6YPnMITEvmzxidXluC8RDvdweFLnU2JjXrQaGNS27dd6e3u/f6INyMmWz31SqT/g+/btOz+fz/+967r3jhgxoozJGYZxQoZTBsulSKYMtrL8161bpxgtf5ElTldOInEdhwpQbIL4KQfbpcgJqIGiCo4VO47T5bruDxYtWrSGy3+JVAz5Icf+gO/fv59c6VzHcVZVVFREvcSQfTKAC/O4J+flJEP3pz/9SUmGbHb8OW82Jzwn1/ybjUHyxg5y4UUVH+RyubuXLVv2zlBIxXHzHKqG/Oc/+H3nzp3nh0Khf3AcZ9HIkSMrAZCNz+cBXO4DFBsRdJt7cnyL94ToNr9jBP8bFZ6TN9n9pcKyLMPLoTzQ3t6+ir++HSqpOG5+Q91gf4YDeDAYXGia5h2xWKzsZBnOT79UwG5YLuEbLCYhJG9K/NIj0coAuXQ7FApZrus2Oo6zbPHixetO9Z/GnbK/YfEAJyto8/uuXbsmBIPBf3Jd9zuVlZXjvLwCW3tjoP9/wx+lyKFF/z35iTE4OtBPEgbLG6ttdElJCdvoulwud+OyZcsOeVp8Sv8U7pT9ByNMyANSZ+MzderUhkmTJv0gm81e1dbW9vN0Op1gW+tFJ3b/SYozhJUkfNh4yCZGzvOJMfzPiFQMkpzXg8Egp10f6e7u/htARio8h3d2//nbYAzfv3//eNu2/9k0zW/GYrEJaLIXpZyQ4f5cCnJCvLxx48Y+owyQcYPIvAclqmjN5/NIxVOfJeN2Vv+Jsnt8WDjKMIwq27bvJErx3kwPquH9cyloPodzCP3k8KSvL7WNRsuz2ex6L+PWeLr+iPOYcWunuehHJSUvkjJp0qSWiRMnLu/t7b30yJEjP08mk43BYBBJAWTqHRuPebKBPCAnEsr5s3BevXwoFDICgUC6t7d3ZTwe/zsBmajidIKs5q0Nc3GPj1IqgsHgvZZlfbu0tHSUl707Lh8uEQjJJf7q6tgmXf6I38rlcu/Ytn0322j/mcLhmOew/29bej+GX3LJJR2TJ0+uSqVSU9vb2/89mUw2m6ZpGYahGD6Q0/KFdArE4uJi/jL3tXQ6faOXq+CVnDtcIFOOeyc4XEU/upRt2fhMnz79iKZpK/l7v3g8/oNAIPCdaDRa4UnHcdlCrnEgHGNks9kfLV68eBXXvdBtyDcgZy3QAwHuSUqnpmlV9fX1Pz5y5MjdwWDwnnA4fPQvM48yXJ1FYRudz+e35nK57y9duvQt3/9wM+z/+8wZodEnq+HyxscwjO/FYrEIO8P169cT7j2eTCYX1tTUZIYyGfRXV1zXhbl9qbht27aN+/jjj+/du3fvjgceeOAbch2Qh22QX2TAN27cqOTPy7id8Sv0rCvV1dWGsLfA4tNQ3P//j2ILpVAKpVAKpVAKpVAKpVAKpVAKpVAKpVAKpVC0L1T5P9Pj4O5bY4lAAAAAAElFTkSuQmCC",Grass004:"data:image/png;base64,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",WoodFloor041:"data:image/png;base64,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"};function Yg({xyz:i,nozzle:e,width:t=e,layer:n,height:r}){let s=i.length/9,a=Math.ceil((r-1e-5)/n),o=Array.from({length:a},()=>[]),c=Array.from({length:a+1},()=>[]),l=new Float32Array(s),u=new Float32Array(s),d=new Float32Array(s),h=new Float32Array(s),p=1e-6,g=E=>Math.min((E+.5)*n,r-p)-p;for(let E=0;E<s;E++){let D=E*9,S=i[D],A=i[D+1],P=i[D+2],I=i[D+3]-S,N=i[D+4]-A,H=i[D+5]-P,z=i[D+6]-S,F=i[D+7]-A,q=i[D+8]-P,V=I*F-N*z,Q=Math.min(P,P+H,P+q),ae=Math.max(P,P+H,P+q);if(ae>n+p&&V<0&&(h[E]=Math.atan2(-V,Math.hypot(N*q-H*F,H*z-I*q))*180/Math.PI),ae-Q<p)continue;let he=Math.max(0,Math.min(a-1,Math.ceil(Q/n-.5)));for(;he<a&&g(he)<Q;)he++;let Ee=Math.min(a,Math.ceil(ae/n-.5));ae>g(a-1)&&(Ee=a),he<Ee&&(o[he].push(E),c[Ee].push(E))}let y=new Set,m=Math.max(e,t,n*4),f=m,w=(E,D)=>E*65536+D,b=new Map,M=0,T=0;function R(E,D){let S=m*m,A=Math.floor(E/f),P=Math.floor(D/f);for(let I=A-1;I<=A+1;I++)for(let N=P-1;N<=P+1;N++){let H=b.get(w(I,N));if(H)for(let z of H){let F=E-z.x,q=D-z.y,V=Math.min(1,Math.max(0,(F*z.dx+q*z.dy)*z.inv)),Q=(F-z.dx*V)**2+(q-z.dy*V)**2;Q<S&&(S=Q)}}return S>=m*m?1/0:Math.sqrt(S)}for(let E=0;E<a;E++){let D=g(E),S=new Map;for(let A of c[E])y.delete(A);for(let A of o[E])y.add(A);for(let A of y){let P=A*9,I,N,H,z;for(let Ue=0;Ue<3;Ue++){let re=P+3*Ue,G=P+3*((Ue+1)%3),J=i[re+2],oe=i[G+2];if(J<=D==oe<=D)continue;let Te=(D-J)/(oe-J),ge=i[re]+Te*(i[G]-i[re]),ke=i[re+1]+Te*(i[G+1]-i[re+1]);I===void 0?(I=ge,N=ke):(H=ge,z=ke)}if(H===void 0)continue;let F=H-I,q=z-N,V=Math.hypot(F,q);if(V<p)continue;let Q={x:I,y:N,dx:F,dy:q,inv:1/(V*V)},ae=Math.ceil(Math.max(Math.abs(F),Math.abs(q))/f)||1,he;for(let Ue=0;Ue<=ae;Ue++){let re=w(Math.floor((I+F*Ue/ae)/f),Math.floor((N+q*Ue/ae)/f));if(re===he)continue;he=re;let G=S.get(re);G?G.push(Q):S.set(re,[Q])}if(!E||(M+=V,h[A]<.001))continue;let Ee=Math.ceil(V/(e*.5)),Ye=D-g(E-1);for(let Ue=0;Ue<Ee;Ue++){let re=(Ue+.5)/Ee,G=R(I+re*F,N+re*q),J=Math.atan2(G,Ye)*180/Math.PI;l[A]+=J*V/Ee,u[A]+=Math.min(1,G/t)*V/Ee,d[A]+=V/Ee,G>t*.5+p&&(T+=V/Ee)}}b=S}for(let E=0;E<s;E++){l[E]=d[E]?l[E]/d[E]:h[E];let D=d[E]?u[E]/d[E]:n*Math.tan(h[E]*Math.PI/180)/t;u[E]=100*Math.min(1,D)}return{angles:l,shifts:u,layers:a,weak:M?100*T/M:0}}function Wf(){let i="const slice="+Yg.toString()+";onmessage=e=>{const r=slice(e.data);postMessage(r,[r.angles.buffer,r.shifts.buffer])}",e=URL.createObjectURL(new Blob([i],{type:"text/javascript"}));try{return new Worker(e)}finally{URL.revokeObjectURL(e)}}var Dl={1:"Front edge (\u2212Y) down",2:"Right edge (+X) down",3:"Back edge (+Y) down",4:"Left edge (\u2212X) down",F1:"Front face (+Z) down",F2:"Back face (\u2212Z) down"};function Ll(i,e){let t=Math.PI/2;e==="F1"||e==="F2"?i.rotation.set(e==="F1"?Math.PI:0,0,0):i.rotation.set(t,0,-(Number(e)-1)*t,"XYZ"),i.updateMatrixWorld()}function Xf(i,e){let t=new Rt,n=i.geometry,r=n.index.array,s=n.attributes.position.array,a=new Float32Array(r.length*3);for(let M=0;M<r.length;M++){let T=r[M]*3;a[3*M]=s[T],a[3*M+1]=s[T+1],a[3*M+2]=s[T+2]}t.setAttribute("position",new pt(a,3));let o=new mt;Ll(o,e),t.applyMatrix4(o.matrixWorld),t.computeBoundingBox();let c=t.boundingBox.getSize(new U),l=c.z,u=new pt(new Float32Array(r.length*2),2);t.setAttribute("values",u);let d={shiftMode:{value:!1},bottom:{value:t.boundingBox.min.z},stepZ:{value:.2},cut:{value:l+1}},h=new Ht({uniforms:d,side:Kt,vertexShader:`
   attribute vec2 values;
   uniform bool shiftMode;
   uniform float bottom;
   varying float z,a;
   varying vec3 v;
   void main(){
    z=position.z-bottom;
    a=shiftMode?values.y*0.9:values.x;
    vec4 p=modelViewMatrix*vec4(position,1.);
    v=p.xyz;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform float stepZ,cut;
   varying float z,a;
   varying vec3 v;
   vec3 heat(float t){
    vec3 green=vec3(19.,132.,113.)/255.,lime=vec3(112.,186.,105.)/255.;
    vec3 yellow=vec3(1.,221./255.,0.),orange=vec3(1.,131./255.,36./255.),red=vec3(223.,48.,41.)/255.;
    if(t<27.)return mix(green,lime,t/27.);
    if(t<45.)return mix(lime,yellow,(t-27.)/18.);
    if(t<63.)return mix(yellow,orange,(t-45.)/18.);
    return mix(orange,red,(t-63.)/27.);
   }
   void main(){
    vec3 n=normalize(cross(dFdx(v),dFdy(v)));
    float f=z/stepZ;
    float px=fwidth(f);
    if(z>cut)discard;
    float groove=(1.-smoothstep(.015,.09+px*.4,abs(fract(f+.5)-.5)))*(1.-smoothstep(.4,1.,px))*smoothstep(.001,.03,px);
    float diffuse=dot(n,normalize(vec3(-.4,.65,.65)));
    vec3 color=heat(clamp(a,0.,90.))*(.84+.19*diffuse-.18*groove);
    if(!gl_FrontFacing)color*=.60;
    gl_FragColor=vec4(color,1.);
   }`}),p=new Mt(t,h),g;function y(){g?.terminate(),g=null}function m(M,T,R,E,D){y();let S=a.slice();for(let A=2;A<S.length;A+=3)S[A]-=t.boundingBox.min.z;d.stepZ.value=T,d.cut.value=l+1,g=Wf(),g.onmessage=({data:A})=>{y();for(let P=0;P<A.angles.length;P++)for(let I=0;I<3;I++)u.setXY(P*3+I,A.angles[P],A.shifts[P]);u.needsUpdate=!0,E(A)},g.onerror=()=>{y(),D()},g.postMessage({xyz:S,nozzle:M,layer:T,width:R,height:l},[S.buffer])}function f(M,T){d.cut.value=T?l+1:d.stepZ.value*M}function w(){y(),t.dispose(),h.dispose()}function b(M){d.shiftMode.value=M}return{object:p,size:c,analyze:m,clip:f,dispose:w,stop:y,setShift:b}}var ce=i=>document.getElementById(i);function nr(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+{Printer:_l,Download:vl,Plus:Sl,Minus:Ml,Scan:wl,Grid2x2:za,FlipVertical2:Hr,RotateCcw:bl,ChevronDown:yl,ExternalLink:Al}[i].map(([t,n])=>"<"+t+" "+Object.entries(n).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")+"</svg>"}document.querySelectorAll("i").forEach(i=>i.outerHTML=i.dataset.i==="Github"?"GitHub "+nr("ExternalLink"):nr(i.dataset.i));document.querySelectorAll("button[title]").forEach(i=>i.setAttribute("aria-label",i.title));var en={...Pl,...gn},qf={Floors:Pl,ambientCG:gn,Structures:{pillar:"Stone pillar",stalagmite:"Stalagmite",ladder:"Ladder",stairs:"Staircase"},Foundation:{plate:"Baseplate"}},Il=Object.assign({},...Object.values(qf));for(let[i,e]of Object.entries(qf)){ce("library").insertAdjacentHTML("beforeend","<h3>"+i+"</h3>");for(let[t,n]of Object.entries(e)){let r=document.createElement("button");r.dataset.type=t,r.innerHTML='<img alt="" src="'+Gf[t]+'">'+n,r.onclick=()=>Ja(t),ce("library").append(r)}}var Ga=document.querySelector("main"),xn=new _r,lt=new fi(-1,1,1,-1,.1,1200);lt.up.set(0,0,1);var $t,vi,Dt,ir=80,Ha=0,Wa=!1,St=null,Xa="1",tr,Bl,qa=document.createElement("canvas");qa.width=qa.height=512;var qn=qa.getContext("2d"),Yf=new wr(qa),Ai=new Mt(new li(1,1),new oi({map:Yf,transparent:!0,depthWrite:!1}));xn.add(Ai);var Yn=new Lr(1800,180,11187129,11187129);Yn.rotation.x=Math.PI/2;Yn.material.transparent=!0;Yn.material.opacity=.32;xn.add(Yn);xn.add(new Dr(16776440,12634066,1.58));var Zf=new Gi(16775404,2.52);Zf.position.set(-35,-60,80);xn.add(Zf);var Jf=new Gi(16777215,.53);Jf.position.set(45,28,30);xn.add(Jf);function Gr(){if(!$t)return;$t.render(xn,lt);let i=ce("axis").getContext("2d");i.clearRect(0,0,164,164),i.font="bold 20px Inter, Arial",i.textAlign="center",i.textBaseline="middle";let e=["X","Y","Z"].map((t,n)=>{let r=new U().setComponent(n,1).applyQuaternion(lt.quaternion.clone().invert());return{l:t,x:82+52*r.x,y:82-52*r.y,z:r.z,color:["#d65b50","#569663","#4882cb"][n]}});for(let{l:t,x:n,y:r,color:s}of e.sort((a,o)=>a.z-o.z))i.strokeStyle=i.fillStyle=s,i.lineWidth=4,i.beginPath(),i.moveTo(82,82),i.lineTo(n,r),i.stroke(),i.beginPath(),i.arc(n,r,16,0,Math.PI*2),i.fill(),i.fillStyle="white",i.fillText(t,n,r+1)}function Wr(){if(!$t)return;let i=Ga.clientWidth,e=Ga.clientHeight;$t.setSize(i,e,!1);let t=ir/Math.min(i,e*.95);lt.left=-i*t/2,lt.right=-lt.left,lt.top=e*t/2,lt.bottom=-lt.top,lt.updateProjectionMatrix(),Gr()}function Za(){St&&Xa.length===1?lt.position.set(102,-284,100):lt.position.set(156,-212,186),lt.zoom=1,lt.lookAt(0,0,0),vi?.update(),Wr()}try{$t=new Ba({antialias:!0,alpha:!0}),$t.setPixelRatio(Math.min(2,window.devicePixelRatio)),$t.domElement.id="model",Ga.prepend($t.domElement),vi=new Oa(lt,$t.domElement),vi.enablePan=!1,vi.minZoom=.42,vi.maxZoom=6,new ResizeObserver(Wr).observe(Ga),Za()}catch(i){console.warn(i),$t=null,ce("tools").hidden=!0}function rr(){Dt.rotation.x=Wa?Math.PI:0;let i=(St?.object||Dt).geometry.boundingBox.min.z;Ai.position.z=i-.02,Yn.position.z=i-.04,Ai.visible=Yn.visible&&lt.position.z>0,Gr()}vi?.addEventListener("change",()=>{Dt&&rr()});ce("home").onclick=Za;ce("grid").onclick=()=>{ce("grid").setAttribute("aria-pressed",String(Yn.visible=!Yn.visible)),Dt&&rr()};ce("flip").onclick=()=>{ce("flip").setAttribute("aria-pressed",String(Wa=!Wa)),Dt&&rr()};for(let[i,e]of[["in",1.22],["out",1/1.22]])ce(i).onclick=()=>{lt.zoom=kr.clamp(lt.zoom*e,.42,6),Wr()};var ye;function jf(i){ce("sides").setAttribute("aria-checked",String(!i)),ye.single=i,ye.type in en&&Ja(ye.type)}ce("sides").onclick=()=>jf(!ye.single);for(let i of document.querySelectorAll("[data-side]"))i.onclick=()=>jf(i.dataset.side==="0");function Ja(i,e=!1){St&&eu(),ye=i in en&&ye?.type in en&&!e?{...ye,type:i}:{type:i,width:i==="plate"?4:2,depth:i==="plate"?4:2,back:"flat",seed:1,scale:1,straight:4,style:"pillar",rise:i==="stalagmite"?36:1.75},e&&i in en&&ce("sides").setAttribute("aria-checked","true"),ye.single=ce("sides").getAttribute("aria-checked")==="false",document.querySelectorAll("#library button").forEach(n=>n.setAttribute("aria-current",n.dataset.type===i)),Wa=!1,ce("flip").setAttribute("aria-pressed","false"),ce("flip").hidden=!(i in en)||!!ye.single,ce("name").textContent=Il[i],Kf(),Qf(!0)}ce("reset").onclick=()=>Ja(ye.type,!0);function Ya(){return ye.type in gn||!ye.single&&ye.back in gn}function Kf(){let i=(o,c)=>"<section><h3>"+o+"</h3>"+c+"</section>",e=(o,c,l,u,d)=>'<button aria-label="'+o+'" title="'+o+'" data-key="'+c+'" data-step="'+l+'" '+(d?"disabled":"")+">"+nr(u)+"</button>";function t(o,c,l,u,d=1){return'<div class="row">'+o+'<div class="step">'+e("Decrease "+o,c,-d,"Minus",ye[c]<=l)+ye[c]+e("Increase "+o,c,d,"Plus",ye[c]>=u)+"</div></div>"}function n(o,c,l){return"<label>"+o+'<select data-key="'+c+'">'+Object.entries(l).map(([u,d])=>'<option value="'+u+'" '+(u===ye[c]?"selected":"")+">"+d+"</option>").join("")+"</select>"+nr("ChevronDown")+"</label>"}let r=ye.type in en,s=ye.type==="plate",a="";if((r||s)&&(a+=i("Grid size",t("Width","width",1,s?10:4)+t("Depth","depth",1,s?10:4))),r){let o=ye.single?"":n("Reverse face","back",en);Ya()&&(o+=t("Scale (\xD7)","scale",.5,3,.25)),[ye.type,ye.single?"flat":ye.back].some(c=>!["flat","squares"].includes(c))&&(o+=t("Seed","seed",1,99)),Ya()&&(o+='<p class="map-help">Larger scales enlarge details. Change the seed to sample a different area.</p>'),o&&(a+=i("Surface",o))}else s?a+=i("Profile",t("Straight wall (mm)","straight",2,8,.5)):a+=i("Structure",(ye.type==="pillar"?n("Pillar style","style",Nf):"")+(ye.type==="stalagmite"?t("Height (mm)","rise",24,52,2):t("Rise (units)","rise",1,2.5,.25)));ce("settings").innerHTML=a;for(let o of document.querySelectorAll("[data-key]")){let c=function(){let l=o.dataset.key;o.tagName==="SELECT"?ye[l]=o.value:ye[l]+=Number(o.dataset.step),Kf(),Qf(),document.querySelector('[aria-label="'+o.title+'"]')?.focus({preventScroll:!0})};o.tagName==="SELECT"?o.onchange=c:o.onclick=c}}async function Qf(i){let e=++Ha,t=ye.type in en,n=ye.type==="plate",r=t||n?ye.width:1,s=t||n?ye.depth:ye.type==="stairs"?2:1;ce("size").textContent=r+" \xD7 "+s+(r*s===1?" grid unit":" grid units"),ce("save").disabled=!0,ce("notice").textContent="";try{if(t&&Ya()){if(ce("notice").textContent="Loading texture\u2026",await zf(ye.single?{type:ye.type}:ye),e!==Ha)return;ce("notice").textContent=""}let a=t||n?Vf(ye):await Hf(ye);if(e!==Ha){a.dispose();return}a.center(),a.computeVertexNormals();let o=a.boundingBox.getSize(new U);ce("dims").innerHTML=["Width","Depth","Height"].map((c,l)=>'<div class="row">'+c+"<b>"+Number(o.getComponent(l).toFixed(2))+" mm</b></div>").join(""),Dt&&(xn.remove(Dt),Dt.geometry.dispose(),Dt.material.dispose()),Dt=new Mt(a,new Cr({color:12236207,roughness:.95,vertexColors:t||n,flatShading:!0})),xn.add(Dt),ir=Math.max(o.x+o.y*.74,o.y+o.x*.74,o.z*1.72+(o.x+o.y)*.45),qn.clearRect(0,0,512,512),qn.fillStyle="#252321";for(let[c,l]of[[22,.29],[6,.2]])if(qn.filter="blur("+c+"px)",qn.globalAlpha=l,n){qn.strokeStyle="#252321",qn.lineWidth=6;for(let u=0;u<r;u++)for(let d=0;d<s;d++)qn.strokeRect(80+u*352/r,80+d*352/s,352/r,352/s)}else qn.fillRect(85,77,350,350);Yf.needsUpdate=!0,Ai.scale.set(o.x*1.44,o.y*1.44,1),i&&Za(),rr(),Wr(),$t||(ce("notice").textContent="WebGL unavailable. STL downloads still work."),ce("save").disabled=!1}catch(a){if(e!==Ha)return;console.error(a),ce("notice").textContent="Could not load this model. Try resetting."}}for(let[i,e]of Object.entries(Dl)){let t=document.createElement("button");t.textContent=i.length===1?"Side "+i:i,t.title=e,t.dataset.bed=i,t.onclick=()=>tu(i),ce("orientations").append(t)}function $f(){clearTimeout(Bl),St&&(xn.remove(St.object),St.dispose(),St=null)}function Zg(){tr={span:ir,scale:Ai.scale.clone(),camera:lt.position.clone(),zoom:lt.zoom,size:ce("size").textContent},document.body.classList.add("printing"),ce("editor").hidden=!0,ce("processing").hidden=!1,ce("processing").scrollTop=0,ce("flip").hidden=!0,ce("save").innerHTML=nr("Download")+"Download STL",Dt.visible=!1,tu(ye.type in en?"1":ye.type==="stairs"?"4":"F2")}function eu(){$f(),document.body.classList.remove("printing"),ce("editor").hidden=!1,ce("processing").hidden=!0,ce("flip").hidden=!(ye.type in en)||ye.single,ce("save").innerHTML=nr("Printer")+"Prepare Print",ce("notice").textContent="",ce("size").textContent=tr.size,Dt.visible=!0,ir=tr.span,Ai.scale.copy(tr.scale),lt.position.copy(tr.camera),lt.zoom=tr.zoom,lt.lookAt(0,0,0),vi?.update(),rr(),Wr()}function tu(i){$f(),Xa=i;for(let s of ce("orientations").children)s.setAttribute("aria-pressed",String(s.dataset.bed===i));let e=i==="F1"?Il[ye.type]:ye.single?"Smooth":Il[ye.back];ce("orientationHint").textContent=ye.type in en&&i.length>1?e+" against the bed":Dl[i],St=Xf(Dt,i),St.setShift(ce("shift").getAttribute("aria-checked")==="true"),xn.add(St.object);let{x:t,y:n,z:r}=St.size;ce("size").textContent="Print preview \xB7 "+(i.length===1?"Side "+i:i),ce("printHeight").textContent=Number(r.toFixed(2))+" mm",Ai.scale.set(t*1.44,n*1.44,1),ir=Math.max(t+n*.74,n+t*.74,r*1.72+(t+n)*.45),i.length===1&&(ir=Math.max(1.48*t+.54*n,1.52*r+.52*n+.22*t)),Za(),rr(),nu()}function nu(){clearTimeout(Bl),St.stop();let i=ce("nozzle").valueAsNumber,e=ce("layer").valueAsNumber,t=ce("lineWidth"),n=t.value?t.valueAsNumber:i;t.placeholder=i?"Auto "+i:"Auto";let r=!ce("nozzle").validity.valid||!i?"Enter a nozzle size from 0.1 to 2 mm.":t.validity.valid?!ce("layer").validity.valid||!e||e>i?"Enter a layer height from 0.04 to "+Math.min(i,1)+" mm.":"":"Enter an extrusion width from 0.05 to 4 mm or leave blank for Auto.";if(ce("problem").textContent=r,ce("analysis").hidden=!0,ce("notice").textContent=r?"Check print settings":"Analyzing layers\u2026",St.object.visible=!1,Gr(),r)return;let s=()=>{ce("notice").textContent="Preview unavailable. Try changing the print settings."};Bl=setTimeout(()=>{try{St.analyze(i,e,n,({layers:a,weak:o})=>{ce("notice").textContent=$t?"":"WebGL is required for the heatmap.",ce("analysis").hidden=!1,ce("cut").max=a,ce("cut").value=a,ce("weak").textContent=o.toFixed(1)+"%",St.object.visible=!0,ce("cut").oninput()},s)}catch(a){console.error(a),s()}},100)}ce("nozzle").oninput=ce("layer").oninput=ce("lineWidth").oninput=nu;ce("shift").onclick=()=>{let i=ce("shift").getAttribute("aria-checked")!=="true";ce("shift").setAttribute("aria-checked",String(i)),ce("angleKey").hidden=i,ce("shiftKey").hidden=!i,St.setShift(i),Gr()};ce("cut").oninput=()=>{let i=Number(ce("cut").value),e=Number(ce("cut").max);ce("layerCount").textContent=i+" / "+e,St.clip(i,i===e),Gr()};ce("edit").onclick=eu;ce("save").onclick=()=>{if(!St){Zg();return}let i=new Mt(Dt.geometry);Ll(i,Xa),i.position.z=-new dn().setFromObject(i,!0).min.z,i.updateMatrixWorld();let e=new Na().parse(i,{binary:!0}),t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"model/stl"}));let n=ye.single?"single":ye.back+"-double",r=ye.type in en?ye.type+"-"+n+"-"+ye.width+"x"+ye.depth+"-seed"+ye.seed+(Ya()?"-scale"+ye.scale:""):ye.type==="plate"?"plate-"+ye.width+"x"+ye.depth+"-"+ye.straight+"mm":(ye.type==="pillar"?ye.style+"-pillar":ye.type)+"-"+ye.rise;t.download="FinityForge-"+r+"-bed"+Xa+".stl",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)};Ja("cobble");})();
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
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/external-link.mjs:
lucide/dist/esm/icons/grid-2x2.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/printer.mjs:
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
