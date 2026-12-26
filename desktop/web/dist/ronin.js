(()=>{var Bd=0,jc=1,kd=2;var Nh=1,Hd=2,si=3,Ii=0,qt=1,tt=2,Ci=0,Hs=1,nn=2,Qc=3,eu=4,pi=5,oi=100,Vd=101,Gd=102,tu=103,nu=104,ls=200,pn=201,Wd=202,Xd=203,ts=204,ns=205,qd=206,Yd=207,Zd=208,$d=209,Jd=210,Kd=211,jd=212,oc=213,ac=214,Qd=0,ep=1,tp=2,Co=3,np=4,ip=5,sp=6,rp=7,Fh=0,op=1,ap=2,Hn=0,lp=1,cp=2,up=3,hp=4,fp=5,dp=6;var Oh=300,Xs=301,qs=302,gl=303,vl=304,sa=306,Er=1e3,An=1001,xl=1002,Bt=1003,iu=1004;var fr=1005;var yt=1006,Oa=1007;var li=1008;var Pi=1009,pp=1010,mp=1011,lc=1012,zh=1013,Ri=1014,ai=1015,Cn=1016,Bh=1017,kh=1018,ji=1020,gp=1021,Rn=1023,vp=1024,xp=1025,Qi=1026,Ys=1027,yp=1028,Hh=1029,_p=1030,Vh=1031,Gh=1033,za=33776,Ba=33777,ka=33778,Ha=33779,su=35840,ru=35841,ou=35842,au=35843,Wh=36196,lu=37492,cu=37496,uu=37808,hu=37809,fu=37810,du=37811,pu=37812,mu=37813,gu=37814,vu=37815,xu=37816,yu=37817,_u=37818,Mu=37819,bu=37820,wu=37821,Va=36492,Eu=36494,Su=36495,Mp=36283,Tu=36284,Au=36285,Ru=36286;var Po=2300,Lo=2301,Ga=2302,Cu=2400,Pu=2401,Lu=2402;var Xh=3e3,es=3001,bp=3200,wp=3201,Ep=0,Sp=1,Rt="",Tt="srgb",Pn="srgb-linear",cc="display-p3",ra="display-p3-linear",Io="linear",dt="srgb",Do="rec709",Uo="p3";var ys=7680;var Iu=519,Tp=512,Ap=513,Rp=514,qh=515,Cp=516,Pp=517,Lp=518,Ip=519,Du=35044;var Uu="300 es",yl=1035,ci=2e3,No=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,yr=Math.PI/180,Sr=180/Math.PI;function cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ft(n,e,t){return Math.max(e,Math.min(t,n))}function uc(n,e){return(n%e+e)%e}function Dp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Up(n,e,t){return n!==e?(t-n)/(e-n):0}function _r(n,e,t){return(1-t)*n+t*e}function Np(n,e,t,i){return _r(n,e,1-Math.exp(-t*i))}function Fp(n,e=1){return e-Math.abs(uc(n,e*2)-e)}function Op(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Bp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kp(n,e){return n+Math.random()*(e-n)}function Hp(n){return n*(.5-Math.random())}function Vp(n){n!==void 0&&(Nu=n);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gp(n){return n*yr}function Wp(n){return n*Sr}function _l(n){return(n&n-1)===0&&n!==0}function Xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Yh={DEG2RAD:yr,RAD2DEG:Sr,generateUUID:cs,clamp:Ft,euclideanModulo:uc,mapLinear:Dp,inverseLerp:Up,lerp:_r,damp:Np,pingpong:Fp,smoothstep:Op,smootherstep:zp,randInt:Bp,randFloat:kp,randFloatSpread:Hp,seededRandom:Vp,degToRad:Gp,radToDeg:Wp,isPowerOfTwo:_l,ceilPowerOfTwo:Xp,floorPowerOfTwo:Fo,setQuaternionFromProperEuler:qp,normalize:$t,denormalize:Fs},xe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],y=s[0],p=s[3],m=s[6],M=s[1],v=s[4],x=s[7],T=s[2],E=s[5],A=s[8];return r[0]=a*y+o*M+l*T,r[3]=a*p+o*v+l*E,r[6]=a*m+o*x+l*A,r[1]=c*y+u*M+h*T,r[4]=c*p+u*v+h*E,r[7]=c*m+u*x+h*A,r[2]=f*y+d*M+g*T,r[5]=f*p+d*v+g*E,r[8]=f*m+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new et;function Zh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yp(){let n=Oo("canvas");return n.style.display="block",n}var Fu={};function Vs(n){n in Fu||(Fu[n]=!0,console.warn(n))}var Ou=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zu=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[Pn]:{transfer:Io,primaries:Do,toReference:n=>n,fromReference:n=>n},[Tt]:{transfer:dt,primaries:Do,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ra]:{transfer:Io,primaries:Uo,toReference:n=>n.applyMatrix3(zu),fromReference:n=>n.applyMatrix3(Ou)},[cc]:{transfer:dt,primaries:Uo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(zu),fromReference:n=>n.applyMatrix3(Ou).convertLinearToSRGB()}},Zp=new Set([Pn,ra]),ct={enabled:!0,_workingColorSpace:Pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Zp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Qr[e].toReference,s=Qr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Qr[n].primaries},getTransfer:function(n){return n===Rt?Io:Qr[n].transfer}};function Gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _s,zo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_s===void 0&&(_s=Oo("canvas")),_s.width=e.width,_s.height=e.height;let i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gs(t[i]/255)*255):t[i]=Gs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$p=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qa(s[a].image)):r.push(qa(s[a]))}else r=qa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,Ct=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=An,s=An,r=yt,a=li,o=Rn,l=Pi,c=n.DEFAULT_ANISOTROPY,u=Rt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=cs(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===es?Tt:Rt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Tt?es:Xh}set encoding(e){Vs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===es?Tt:Rt}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Oh;Ct.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(d+1)/2,T=(m+1)/2,E=(u+f)/4,A=(h+y)/4,P=(g+p)/4;return v>x&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=A/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=P/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-y)/M,this.z=(f-u)/M,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Di{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Vs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===es?Tt:Rt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ct(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Ml{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ko=class extends Ct{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bl=class extends Ct{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==d||u!==g){let p=1-o,m=l*f+c*d+u*g+h*y,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,m*M);p=Math.sin(p*E)/T,o=Math.sin(o*E)/T}let x=o*M;if(l=l*p+f*x,c=c*p+d*x,u=u*p+g*x,h=h*p+y*x,p===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ya=new I,Bu=new Ot,ui=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),to.subVectors(this.max,dr),Ms.subVectors(e.a,dr),bs.subVectors(e.b,dr),ws.subVectors(e.c,dr),bi.subVectors(bs,Ms),wi.subVectors(ws,bs),qi.subVectors(Ms,ws);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-qi.z,qi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,qi.z,0,-qi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-qi.y,qi.x,0];return!Za(t,Ms,bs,ws,to)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,Ms,bs,ws,to))?!1:(no.crossVectors(bi,wi),t=[no.x,no.y,no.z],Za(t,Ms,bs,ws,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new I,new I,new I,new I,new I,new I,new I,new I],En=new I,eo=new ui,Ms=new I,bs=new I,ws=new I,bi=new I,wi=new I,qi=new I,dr=new I,to=new I,no=new I,Yi=new I;function Za(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yi.fromArray(n,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Kp=new ui,pr=new I,$a=new I,hi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add($a)),this.expandByPoint(pr.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new I,Ja=new I,io=new I,Ei=new I,Ka=new I,so=new I,ja=new I,Zs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ja.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Ja);let r=e.distanceTo(t)*.5,a=-this.direction.dot(io),o=Ei.dot(this.direction),l=-Ei.dot(io),c=Ei.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ja).addScaledVector(io,f),d}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,i,s,r){Ka.subVectors(t,e),so.subVectors(i,e),ja.crossVectors(Ka,so);let a=this.direction.dot(ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);let l=o*this.direction.dot(so.crossVectors(Ei,so));if(l<0)return null;let c=o*this.direction.dot(Ka.cross(Ei));if(c<0||l+c>a)return null;let u=-o*Ei.dot(ja);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,d,g,y,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,d,g,y,p)}set(e,t,i,s,r,a,o,l,c,u,h,f,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,y=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jp,e,Qp)}lookAt(e,t,i){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Si.crossVectors(i,hn),Si.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Si.crossVectors(i,hn)),Si.normalize(),ro.crossVectors(hn,Si),s[0]=Si.x,s[4]=ro.x,s[8]=hn.x,s[1]=Si.y,s[5]=ro.y,s[9]=hn.y,s[2]=Si.z,s[6]=ro.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],y=i[6],p=i[10],m=i[14],M=i[3],v=i[7],x=i[11],T=i[15],E=s[0],A=s[4],P=s[8],B=s[12],_=s[1],S=s[5],V=s[9],j=s[13],U=s[2],G=s[6],W=s[10],te=s[14],Z=s[3],q=s[7],ne=s[11],ie=s[15];return r[0]=a*E+o*_+l*U+c*Z,r[4]=a*A+o*S+l*G+c*q,r[8]=a*P+o*V+l*W+c*ne,r[12]=a*B+o*j+l*te+c*ie,r[1]=u*E+h*_+f*U+d*Z,r[5]=u*A+h*S+f*G+d*q,r[9]=u*P+h*V+f*W+d*ne,r[13]=u*B+h*j+f*te+d*ie,r[2]=g*E+y*_+p*U+m*Z,r[6]=g*A+y*S+p*G+m*q,r[10]=g*P+y*V+p*W+m*ne,r[14]=g*B+y*j+p*te+m*ie,r[3]=M*E+v*_+x*U+T*Z,r[7]=M*A+v*S+x*G+T*q,r[11]=M*P+v*V+x*W+T*ne,r[15]=M*B+v*j+x*te+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*d-i*l*d)+y*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+p*(+t*c*h-t*o*d-r*a*h+i*a*d+r*o*u-i*c*u)+m*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=h*p*c-y*f*c+y*l*d-o*p*d-h*l*m+o*f*m,v=g*f*c-u*p*c-g*l*d+a*p*d+u*l*m-a*f*m,x=u*y*c-g*h*c+g*o*d-a*y*d-u*o*m+a*h*m,T=g*h*l-u*y*l-g*o*f+a*y*f+u*o*p-a*h*p,E=t*M+i*v+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=M*A,e[1]=(y*f*r-h*p*r-y*s*d+i*p*d+h*s*m-i*f*m)*A,e[2]=(o*p*r-y*l*r+y*s*c-i*p*c-o*s*m+i*l*m)*A,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*d-i*l*d)*A,e[4]=v*A,e[5]=(u*p*r-g*f*r+g*s*d-t*p*d-u*s*m+t*f*m)*A,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*A,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*A,e[8]=x*A,e[9]=(g*h*r-u*y*r-g*i*d+t*y*d+u*i*m-t*h*m)*A,e[10]=(a*y*r-g*o*r+g*i*c-t*y*c-a*i*m+t*o*m)*A,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*d-t*o*d)*A,e[12]=T*A,e[13]=(u*y*s-g*h*s+g*i*f-t*y*f-u*i*p+t*h*p)*A,e[14]=(g*o*s-a*y*s-g*i*l+t*y*l+a*i*p-t*o*p)*A,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,y=a*u,p=a*h,m=o*h,M=l*c,v=l*u,x=l*h,T=i.x,E=i.y,A=i.z;return s[0]=(1-(y+m))*T,s[1]=(d+x)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(f+m))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(g+v)*A,s[9]=(p-M)*A,s[10]=(1-(f+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),o=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,u=1/a,h=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ci){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(o===ci)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===No)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ci){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,d=(i+s)*u,g,y;if(o===ci)g=(a+r)*h,y=-2*h;else if(o===No)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Es=new I,Sn=new ht,jp=new I(0,0,0),Qp=new I(1,1,1),Si=new I,ro=new I,hn=new I,ku=new ht,Hu=new Ot,Vn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,Vu=new I,Ss=new Ot,ti=new ht,oo=new I,mr=new I,tm=new I,nm=new Ot,Gu=new I(1,0,0),Wu=new I(0,1,0),Xu=new I(0,0,1),im={type:"added"},sm={type:"removed"},dn=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Vn,i=new Ot,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new et}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oo.copy(e):oo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(mr,oo,this.up):ti.lookAt(oo,mr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ti),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(im)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new I(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new I,ni=new I,Qa=new I,ii=new I,Ts=new I,As=new I,qu=new I,el=new I,tl=new I,nl=new I,Os=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Tn.subVectors(s,t),ni.subVectors(i,t),Qa.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(ni),l=Tn.dot(Qa),c=ni.dot(ni),u=ni.dot(Qa),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static isFrontFacing(e,t,i,s){return Tn.subVectors(i,t),ni.subVectors(e,t),Tn.cross(ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Tn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,i),As.subVectors(r,i),el.subVectors(e,i);let l=Ts.dot(el),c=As.dot(el);if(l<=0&&c<=0)return t.copy(i);tl.subVectors(e,s);let u=Ts.dot(tl),h=As.dot(tl);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ts,a);nl.subVectors(e,r);let d=Ts.dot(nl),g=As.dot(nl);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(As,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return qu.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(qu,o);let m=1/(p+y+f);return a=y*m,o=f*m,t.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ao={h:0,s:0,l:0};function il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=uc(e,1),t=Ft(t,0,1),i=Ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=il(a,r,e+1/3),this.g=il(a,r,e),this.b=il(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=$h[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return ct.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Ft(Xt.r*255,0,255))*65536+Math.round(Ft(Xt.g*255,0,255))*256+Math.round(Ft(Xt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Xt.copy(this),t);let i=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Tt){ct.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,s=Xt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ao);let i=_r(Ti.h,ao.h,t),s=_r(Ti.s,ao.s,t),r=_r(Ti.l,ao.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Be;Be.NAMES=$h;var rm=0,Ui=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Hs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ts,this.blendDst=ns,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ts&&(i.blendSrc=this.blendSrc),this.blendDst!==ns&&(i.blendDst=this.blendDst),this.blendEquation!==oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$s=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new I,lo=new xe,kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Du,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Vs("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)lo.fromBufferAttribute(this,t),lo.applyMatrix3(e),this.setXY(t,lo.x,lo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Du&&(e.usage=this.usage),e}};var Ho=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vo=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var om=0,vn=new ht,sl=new dn,Rs=new I,fn=new ui,gr=new ui,Nt=new I,Ke=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zh(e)?Vo:Ho)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,i){return vn.makeTranslation(e,t,i),this.applyMatrix4(vn),this}scale(e,t,i){return vn.makeScale(e,t,i),this.applyMatrix4(vn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ee(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(fn.min,gr.min),fn.expandByPoint(Nt),Nt.addVectors(fn.max,gr.max),fn.expandByPoint(Nt)):(fn.expandByPoint(gr.min),fn.expandByPoint(gr.max))}fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Nt.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),Nt.add(Rs)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let _=0;_<o;_++)c[_]=new I,u[_]=new I;let h=new I,f=new I,d=new I,g=new xe,y=new xe,p=new xe,m=new I,M=new I;function v(_,S,V){h.fromArray(s,_*3),f.fromArray(s,S*3),d.fromArray(s,V*3),g.fromArray(a,_*2),y.fromArray(a,S*2),p.fromArray(a,V*2),f.sub(h),d.sub(h),y.sub(g),p.sub(g);let j=1/(y.x*p.y-p.x*y.y);isFinite(j)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-y.y).multiplyScalar(j),M.copy(d).multiplyScalar(y.x).addScaledVector(f,-p.x).multiplyScalar(j),c[_].add(m),c[S].add(m),c[V].add(m),u[_].add(M),u[S].add(M),u[V].add(M))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let _=0,S=x.length;_<S;++_){let V=x[_],j=V.start,U=V.count;for(let G=j,W=j+U;G<W;G+=3)v(i[G+0],i[G+1],i[G+2])}let T=new I,E=new I,A=new I,P=new I;function B(_){A.fromArray(r,_*3),P.copy(A);let S=c[_];T.copy(S),T.sub(A.multiplyScalar(A.dot(S))).normalize(),E.crossVectors(P,S);let j=E.dot(u[_])<0?-1:1;l[_*4]=T.x,l[_*4+1]=T.y,l[_*4+2]=T.z,l[_*4+3]=j}for(let _=0,S=x.length;_<S;++_){let V=x[_],j=V.start,U=V.count;for(let G=j,W=j+U;G<W;G+=3)B(i[G+0]),B(i[G+1]),B(i[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yu=new ht,Zi=new Zs,co=new hi,Zu=new I,Cs=new I,Ps=new I,Ls=new I,rl=new I,uo=new I,ho=new xe,fo=new xe,po=new xe,$u=new I,Ju=new I,Ku=new I,mo=new I,go=new I,He=class extends dn{constructor(e=new Ke,t=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(rl.fromBufferAttribute(h,e),a?uo.addScaledVector(rl,u):uo.addScaledVector(rl.sub(t),u))}t.add(uo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(co.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(co,Zu)===null||Zi.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Yu),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,T=v;x<T;x+=3){let E=o.getX(x),A=o.getX(x+1),P=o.getX(x+2);s=vo(this,m,e,i,c,u,h,E,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let M=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);s=vo(this,a,e,i,c,u,h,M,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,T=v;x<T;x+=3){let E=x,A=x+1,P=x+2;s=vo(this,m,e,i,c,u,h,E,A,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let M=p,v=p+1,x=p+2;s=vo(this,a,e,i,c,u,h,M,v,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function am(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;go.copy(o),go.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:n}}function vo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Cs),n.getVertexPosition(l,Ps),n.getVertexPosition(c,Ls);let u=am(n,e,t,i,Cs,Ps,Ls,mo);if(u){s&&(ho.fromBufferAttribute(s,o),fo.fromBufferAttribute(s,l),po.fromBufferAttribute(s,c),u.uv=Os.getInterpolation(mo,Cs,Ps,Ls,ho,fo,po,new xe)),r&&(ho.fromBufferAttribute(r,o),fo.fromBufferAttribute(r,l),po.fromBufferAttribute(r,c),u.uv1=Os.getInterpolation(mo,Cs,Ps,Ls,ho,fo,po,new xe),u.uv2=u.uv1),a&&($u.fromBufferAttribute(a,o),Ju.fromBufferAttribute(a,l),Ku.fromBufferAttribute(a,c),u.normal=Os.getInterpolation(mo,Cs,Ps,Ls,$u,Ju,Ku,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Os.getNormal(Cs,Ps,Ls,h.normal),u.face=h}return u}var Ar=class n extends Ke{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(h,2));function g(y,p,m,M,v,x,T,E,A,P,B){let _=x/A,S=T/P,V=x/2,j=T/2,U=E/2,G=A+1,W=P+1,te=0,Z=0,q=new I;for(let ne=0;ne<W;ne++){let ie=ne*S-j;for(let fe=0;fe<G;fe++){let we=fe*_-V;q[y]=we*M,q[p]=ie*v,q[m]=U,c.push(q.x,q.y,q.z),q[y]=0,q[p]=0,q[m]=E>0?1:-1,u.push(q.x,q.y,q.z),h.push(fe/A),h.push(1-ne/P),te+=1}}for(let ne=0;ne<P;ne++)for(let ie=0;ie<A;ie++){let fe=f+ie+G*ne,we=f+ie+G*(ne+1),F=f+(ie+1)+G*(ne+1),D=f+(ie+1)+G*ne;l.push(fe,we,D),l.push(we,F,D),Z+=6}o.addGroup(d,Z,B),d+=Z,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=Js(n[t]);for(let s in i)e[s]=i[s]}return e}function lm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jh(n){return n.getRenderTarget()===null?n.outputColorSpace:ct.workingColorSpace}var cm={clone:Js,merge:Jt},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},is=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new I,ju=new xe,Qu=new xe,At=class extends is{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Qu),t.subVectors(Qu,ju)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ds=1,wl=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(Is,Ds,e,t);s.layers=this.layers,this.add(s);let r=new At(Is,Ds,e,t);r.layers=this.layers,this.add(r);let a=new At(Is,Ds,e,t);a.layers=this.layers,this.add(a);let o=new At(Is,Ds,e,t);o.layers=this.layers,this.add(o);let l=new At(Is,Ds,e,t);l.layers=this.layers,this.add(l);let c=new At(Is,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Go=class extends Ct{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},El=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Vs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===es?Tt:Rt),this.texture=new Go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ar(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Ci});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=yt),new wl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ol=new I,fm=new I,dm=new et,ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ol.subVectors(i,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ol),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dm.getNormalMatrix(e),s=this.coplanarPoint(ol).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new hi,xo=new I,Wo=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],y=s[10],p=s[11],m=s[12],M=s[13],v=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,p-d,x-m).normalize(),i[1].setComponents(l+r,f+c,p+d,x+m).normalize(),i[2].setComponents(l+a,f+u,p+g,x+M).normalize(),i[3].setComponents(l-a,f-u,p-g,x-M).normalize(),i[4].setComponents(l-o,f-h,p-y,x-v).normalize(),t===ci)i[5].setComponents(l+o,f+h,p+y,x+v).normalize();else if(t===No)i[5].setComponents(o,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function pm(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,d=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,f),c.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,u,h){let f=u.array,d=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),d.count===-1&&g.length===0&&n.bufferSubData(h,0,f),g.length!==0){for(let y=0,p=g.length;y<p;y++){let m=g[y];t?n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var Pt=class n extends Ke{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let M=m*f-a;for(let v=0;v<c;v++){let x=v*h-r;g.push(x,-M,0),y.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let v=M+c*m,x=M+c*(m+1),T=M+1+c*(m+1),E=M+1+c*m;d.push(v,x,E),d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ym=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,l0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,p0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,m0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,M0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,P0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,bg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Xg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:vm,alphamap_pars_fragment:xm,alphatest_fragment:ym,alphatest_pars_fragment:_m,aomap_fragment:Mm,aomap_pars_fragment:bm,batching_pars_vertex:wm,batching_vertex:Em,begin_vertex:Sm,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Rm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Nm,color_pars_vertex:Fm,color_vertex:Om,common:zm,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:Hm,displacementmap_vertex:Vm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Zm,envmap_pars_fragment:$m,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:l0,envmap_vertex:Km,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:o0,lights_pars_begin:a0,lights_toon_fragment:c0,lights_toon_pars_fragment:u0,lights_phong_fragment:h0,lights_phong_pars_fragment:f0,lights_physical_fragment:d0,lights_physical_pars_fragment:p0,lights_fragment_begin:m0,lights_fragment_maps:g0,lights_fragment_end:v0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:M0,map_fragment:b0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:S0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphcolor_vertex:R0,morphnormal_vertex:C0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:I0,normal_fragment_maps:D0,normal_pars_fragment:U0,normal_pars_vertex:N0,normal_vertex:F0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:H0,opaque_fragment:V0,packing:G0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:eg,skinning_pars_vertex:tg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:ug,uv_pars_vertex:hg,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:vg,cube_vert:xg,cube_frag:yg,depth_vert:_g,depth_frag:Mg,distanceRGBA_vert:bg,distanceRGBA_frag:wg,equirect_vert:Eg,equirect_frag:Sg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Rg,meshbasic_frag:Cg,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:Ig,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Fg,meshphong_frag:Og,meshphysical_vert:zg,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:qg,sprite_frag:Yg},Ce={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},kn={basic:{uniforms:Jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Jt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Jt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Jt([Ce.points,Ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Jt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Jt([Ce.common,Ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Jt([Ce.sprite,Ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Jt([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Jt([Ce.lights,Ce.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};kn.physical={uniforms:Jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var yo={r:0,b:0,g:0};function Zg(n,e,t,i,s,r,a){let o=new Be(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(p,m){let M=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?y(o,l):v&&v.isColor&&(y(v,1),M=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===sa)?(u===void 0&&(u=new He(new Ar(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:Js(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=ct.getTransfer(v.colorSpace)!==dt,(h!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new He(new Pt(2,2),new st({name:"BackgroundMaterial",uniforms:Js(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,m){p.getRGB(yo,Jh(n)),i.buffers.color.setClear(yo.r,yo.g,yo.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(o,l)},render:g}}function $g(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,u=!1;function h(U,G,W,te,Z){let q=!1;if(a){let ne=y(te,W,G);c!==ne&&(c=ne,d(c.object)),q=m(U,te,W,Z),q&&M(U,te,W,Z)}else{let ne=G.wireframe===!0;(c.geometry!==te.id||c.program!==W.id||c.wireframe!==ne)&&(c.geometry=te.id,c.program=W.id,c.wireframe=ne,q=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,P(U,G,W,te),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function y(U,G,W){let te=W.wireframe===!0,Z=o[U.id];Z===void 0&&(Z={},o[U.id]=Z);let q=Z[G.id];q===void 0&&(q={},Z[G.id]=q);let ne=q[te];return ne===void 0&&(ne=p(f()),q[te]=ne),ne}function p(U){let G=[],W=[],te=[];for(let Z=0;Z<s;Z++)G[Z]=0,W[Z]=0,te[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:te,object:U,attributes:{},index:null}}function m(U,G,W,te){let Z=c.attributes,q=G.attributes,ne=0,ie=W.getAttributes();for(let fe in ie)if(ie[fe].location>=0){let F=Z[fe],D=q[fe];if(D===void 0&&(fe==="instanceMatrix"&&U.instanceMatrix&&(D=U.instanceMatrix),fe==="instanceColor"&&U.instanceColor&&(D=U.instanceColor)),F===void 0||F.attribute!==D||D&&F.data!==D.data)return!0;ne++}return c.attributesNum!==ne||c.index!==te}function M(U,G,W,te){let Z={},q=G.attributes,ne=0,ie=W.getAttributes();for(let fe in ie)if(ie[fe].location>=0){let F=q[fe];F===void 0&&(fe==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),fe==="instanceColor"&&U.instanceColor&&(F=U.instanceColor));let D={};D.attribute=F,F&&F.data&&(D.data=F.data),Z[fe]=D,ne++}c.attributes=Z,c.attributesNum=ne,c.index=te}function v(){let U=c.newAttributes;for(let G=0,W=U.length;G<W;G++)U[G]=0}function x(U){T(U,0)}function T(U,G){let W=c.newAttributes,te=c.enabledAttributes,Z=c.attributeDivisors;W[U]=1,te[U]===0&&(n.enableVertexAttribArray(U),te[U]=1),Z[U]!==G&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),Z[U]=G)}function E(){let U=c.newAttributes,G=c.enabledAttributes;for(let W=0,te=G.length;W<te;W++)G[W]!==U[W]&&(n.disableVertexAttribArray(W),G[W]=0)}function A(U,G,W,te,Z,q,ne){ne===!0?n.vertexAttribIPointer(U,G,W,Z,q):n.vertexAttribPointer(U,G,W,te,Z,q)}function P(U,G,W,te){if(i.isWebGL2===!1&&(U.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Z=te.attributes,q=W.getAttributes(),ne=G.defaultAttributeValues;for(let ie in q){let fe=q[ie];if(fe.location>=0){let we=Z[ie];if(we===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(we=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(we=U.instanceColor)),we!==void 0){let F=we.normalized,D=we.itemSize,O=t.get(we);if(O===void 0)continue;let H=O.buffer,ee=O.type,J=O.bytesPerElement,ve=i.isWebGL2===!0&&(ee===n.INT||ee===n.UNSIGNED_INT||we.gpuType===zh);if(we.isInterleavedBufferAttribute){let pe=we.data,C=pe.stride,ae=we.offset;if(pe.isInstancedInterleavedBuffer){for(let z=0;z<fe.locationSize;z++)T(fe.location+z,pe.meshPerAttribute);U.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let z=0;z<fe.locationSize;z++)x(fe.location+z);n.bindBuffer(n.ARRAY_BUFFER,H);for(let z=0;z<fe.locationSize;z++)A(fe.location+z,D/fe.locationSize,ee,F,C*J,(ae+D/fe.locationSize*z)*J,ve)}else{if(we.isInstancedBufferAttribute){for(let pe=0;pe<fe.locationSize;pe++)T(fe.location+pe,we.meshPerAttribute);U.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let pe=0;pe<fe.locationSize;pe++)x(fe.location+pe);n.bindBuffer(n.ARRAY_BUFFER,H);for(let pe=0;pe<fe.locationSize;pe++)A(fe.location+pe,D/fe.locationSize,ee,F,D*J,D/fe.locationSize*pe*J,ve)}}else if(ne!==void 0){let F=ne[ie];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(fe.location,F);break;case 3:n.vertexAttrib3fv(fe.location,F);break;case 4:n.vertexAttrib4fv(fe.location,F);break;default:n.vertexAttrib1fv(fe.location,F)}}}}E()}function B(){V();for(let U in o){let G=o[U];for(let W in G){let te=G[W];for(let Z in te)g(te[Z].object),delete te[Z];delete G[W]}delete o[U]}}function _(U){if(o[U.id]===void 0)return;let G=o[U.id];for(let W in G){let te=G[W];for(let Z in te)g(te[Z].object),delete te[Z];delete G[W]}delete o[U.id]}function S(U){for(let G in o){let W=o[G];if(W[U.id]===void 0)continue;let te=W[U.id];for(let Z in te)g(te[Z].object),delete te[Z];delete W[U.id]}}function V(){j(),u=!0,c!==l&&(c=l,d(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:V,resetDefaultState:j,dispose:B,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:x,disableUnusedAttributes:E}}function Jg(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{d.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Kg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,x=a||e.has("OES_texture_float"),T=v&&x,E=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:T,maxSamples:E}}function jg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ri,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let M=r?0:i,v=M*4,x=m.clippingState||null;l.value=x,x=u(g,f,v,d);for(let T=0;T!==v;++T)x[T]=t[T];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=d;v!==y;++v,x+=4)a.copy(h[v]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Qg(n){let e=new WeakMap;function t(a,o){return o===gl?a.mapping=Xs:o===vl&&(a.mapping=qs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===gl||o===vl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new El(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Rr=class extends is{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zs=4,eh=[.125,.215,.35,.446,.526,.582],Ki=20,al=new Rr,th=new Be,ll=null,cl=0,ul=0,Ji=(1+Math.sqrt(5))/2,Us=1/Ji,nh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ji,Us),new I(0,Ji,-Us),new I(Us,0,Ji),new I(-Us,0,Ji),new I(Ji,Us,0),new I(-Ji,Us,0)],Xo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ll,cl,ul),e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:Cn,format:Rn,colorSpace:Pn,depthBuffer:!1},s=ih(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(r)),this._blurMaterial=tv(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,al)}_sceneToCubeUV(e,t,i,s){let o=new At(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(th),u.toneMapping=Hn,u.autoClear=!1;let d=new $s({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new He(new Ar,d),y=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,y=!0):(d.color.copy(th),y=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;_o(s,M*v,m>2?v:0,v,v),u.setRenderTarget(s),y&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;_o(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,al)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nh[(s-1)%nh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new He(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),y=r/g,p=isFinite(r)?1+Math.floor(u*y):Ki;p>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);let m=[],M=0;for(let A=0;A<Ki;++A){let P=A/y,B=Math.exp(-P*P/2);m.push(B),A===0?M+=B:A<p&&(M+=2*B)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let x=this._sizeLods[s],T=3*x*(s>v-zs?s-v+zs:0),E=4*(this._cubeSize-x);_o(t,T,E,3*x,2*x),l.setRenderTarget(t),l.render(h,al)}};function ev(n){let e=[],t=[],i=[],s=n,r=n-zs+1+eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-zs?l=eh[a-n+zs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,p=2,m=1,M=new Float32Array(y*g*d),v=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,P=E>2?0:-1,B=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(B,y*g*E),v.set(f,p*g*E);let _=[E,E,E,E,E,E];x.set(_,m*g*E)}let T=new Ke;T.setAttribute("position",new kt(M,y)),T.setAttribute("uv",new kt(v,p)),T.setAttribute("faceIndex",new kt(x,m)),e.push(T),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ih(n,e,t){let i=new Yt(n,e,t);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function tv(n,e,t){let i=new Float32Array(Ki),s=new I(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function sh(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function rh(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function nv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===gl||l===vl,u=l===Xs||l===qs;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Xo(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new Xo(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function iv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sv(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let M=d.array;y=d.version;for(let v=0,x=M.length;v<x;v+=3){let T=M[v+0],E=M[v+1],A=M[v+2];f.push(T,E,E,A,A,T)}}else if(g!==void 0){let M=g.array;y=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let T=v+0,E=v+1,A=v+2;f.push(T,E,E,A,A,T)}}else return;let p=new(Zh(f)?Vo:Ho)(f,1);p.version=y;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function rv(n,e,t,i){let s=i.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function u(d,g){n.drawElements(r,g,o,d*l),t.update(g,r,1)}function h(d,g,y){if(y===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,d*l,y),t.update(g,r,y)}function f(d,g,y){if(y===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<y;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,d,0,y);let m=0;for(let M=0;M<y;M++)m+=g[M];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function ov(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function av(n,e){return n[0]-e[0]}function lv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function cv(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new it,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=d!==void 0?d.length:0,y=r.get(u);if(y===void 0||y.count!==g){let U=function(){V.dispose(),r.delete(u),u.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let M=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],A=u.morphAttributes.color||[],P=0;M===!0&&(P=1),v===!0&&(P=2),x===!0&&(P=3);let B=u.attributes.position.count*P,_=1;B>e.maxTextureSize&&(_=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);let S=new Float32Array(B*_*4*g),V=new ko(S,B,_,g);V.type=ai,V.needsUpdate=!0;let j=P*4;for(let G=0;G<g;G++){let W=T[G],te=E[G],Z=A[G],q=B*_*4*G;for(let ne=0;ne<W.count;ne++){let ie=ne*j;M===!0&&(a.fromBufferAttribute(W,ne),S[q+ie+0]=a.x,S[q+ie+1]=a.y,S[q+ie+2]=a.z,S[q+ie+3]=0),v===!0&&(a.fromBufferAttribute(te,ne),S[q+ie+4]=a.x,S[q+ie+5]=a.y,S[q+ie+6]=a.z,S[q+ie+7]=0),x===!0&&(a.fromBufferAttribute(Z,ne),S[q+ie+8]=a.x,S[q+ie+9]=a.y,S[q+ie+10]=a.z,S[q+ie+11]=Z.itemSize===4?a.w:1)}}y={count:g,texture:V,size:new xe(B,_)},r.set(u,y),u.addEventListener("dispose",U)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let d=f===void 0?0:f.length,g=i[u.id];if(g===void 0||g.length!==d){g=[];for(let v=0;v<d;v++)g[v]=[v,0];i[u.id]=g}for(let v=0;v<d;v++){let x=g[v];x[0]=v,x[1]=f[v]}g.sort(lv);for(let v=0;v<8;v++)v<d&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(av);let y=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let x=o[v],T=x[0],E=x[1];T!==Number.MAX_SAFE_INTEGER&&E?(y&&u.getAttribute("morphTarget"+v)!==y[T]&&u.setAttribute("morphTarget"+v,y[T]),p&&u.getAttribute("morphNormal"+v)!==p[T]&&u.setAttribute("morphNormal"+v,p[T]),s[v]=E,m+=E):(y&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),p&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}let M=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",M),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function uv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var qo=class extends Ct{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:Qi,u!==Qi&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Qi&&(i=Ri),i===void 0&&u===Ys&&(i=ji),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jh=new Ct,Qh=new qo(1,1);Qh.compareFunction=qh;var ef=new ko,tf=new bl,nf=new Go,oh=[],ah=[],lh=new Float32Array(16),ch=new Float32Array(9),uh=new Float32Array(4);function nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oa(n,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;uh.set(i),n.uniformMatrix2fv(this.addr,!1,uh),It(t,i)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;ch.set(i),n.uniformMatrix3fv(this.addr,!1,ch),It(t,i)}}function vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;lh.set(i),n.uniformMatrix4fv(this.addr,!1,lh),It(t,i)}}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function Tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Qh:jh;t.setTexture2D(e||r,s)}function Av(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||tf,s)}function Rv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||nf,s)}function Cv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ef,s)}function Pv(n){switch(n){case 5126:return hv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return vv;case 5124:case 35670:return xv;case 35667:case 35671:return yv;case 35668:case 35672:return _v;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return wv;case 36295:return Ev;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Lv(n,e){n.uniform1fv(this.addr,e)}function Iv(n,e){let t=nr(e,this.size,2);n.uniform2fv(this.addr,t)}function Dv(n,e){let t=nr(e,this.size,3);n.uniform3fv(this.addr,t)}function Uv(n,e){let t=nr(e,this.size,4);n.uniform4fv(this.addr,t)}function Nv(n,e){let t=nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fv(n,e){let t=nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ov(n,e){let t=nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zv(n,e){n.uniform1iv(this.addr,e)}function Bv(n,e){n.uniform2iv(this.addr,e)}function kv(n,e){n.uniform3iv(this.addr,e)}function Hv(n,e){n.uniform4iv(this.addr,e)}function Vv(n,e){n.uniform1uiv(this.addr,e)}function Gv(n,e){n.uniform2uiv(this.addr,e)}function Wv(n,e){n.uniform3uiv(this.addr,e)}function Xv(n,e){n.uniform4uiv(this.addr,e)}function qv(n,e,t){let i=this.cache,s=e.length,r=oa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||jh,r[a])}function Yv(n,e,t){let i=this.cache,s=e.length,r=oa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||tf,r[a])}function Zv(n,e,t){let i=this.cache,s=e.length,r=oa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||nf,r[a])}function $v(n,e,t){let i=this.cache,s=e.length,r=oa(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ef,r[a])}function Jv(n){switch(n){case 5126:return Lv;case 35664:return Iv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return zv;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Gv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}var Sl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}},Tl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jv(t.type)}},Al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hl=/(\w+)(\])?(\[|\.)?/g;function hh(n,e){n.seq.push(e),n.map[e.id]=e}function Kv(n,e,t){let i=n.name,s=i.length;for(hl.lastIndex=0;;){let r=hl.exec(i),a=hl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hh(t,c===void 0?new Sl(o,n,e):new Tl(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Al(o),hh(t,h)),t=h}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Kv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function fh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jv=37297,Qv=0;function ex(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function tx(n){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(n),i;switch(e===t?i="":e===Uo&&t===Do?i="LinearDisplayP3ToLinearSRGB":e===Do&&t===Uo&&(i="LinearSRGBToLinearDisplayP3"),n){case Pn:case ra:return[i,"LinearTransferOETF"];case Tt:case cc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function dh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ex(n.getShaderSource(e),a)}else return s}function nx(n,e){let t=tx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ix(n,e){let t;switch(e){case lp:t="Linear";break;case cp:t="Reinhard";break;case up:t="OptimizedCineon";break;case hp:t="ACESFilmic";break;case dp:t="AgX";break;case fp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function sx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Bs).join(`
`)}function rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function ox(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ax(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Bs(n){return n!==""}function ph(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(n){return n.replace(lx,ux)}var cx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ux(n,e){let t=$e[e];if(t===void 0){let i=cx.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rl(t)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(n){return n.replace(hx,fx)}function fx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(e+=`precision ${n.precision} sampler3D;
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
		`),n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function px(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qs&&(e="ENVMAP_MODE_REFRACTION"),e}function gx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fh:e="ENVMAP_BLENDING_MULTIPLY";break;case op:e="ENVMAP_BLENDING_MIX";break;case ap:e="ENVMAP_BLENDING_ADD";break}return e}function vx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dx(t),c=px(t),u=mx(t),h=gx(t),f=vx(t),d=t.isWebGL2?"":sx(t),g=rx(t),y=ox(r),p=s.createProgram(),m,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Bs).join(`
`),m.length>0&&(m+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Bs).join(`
`),M.length>0&&(M+=`
`)):(m=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),M=[d,vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Hn?ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,nx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),a=Rl(a),a=ph(a,t),a=mh(a,t),o=Rl(o),o=ph(o,t),o=mh(o,t),a=gh(a),o=gh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let x=v+m+a,T=v+M+o,E=fh(s,s.VERTEX_SHADER,x),A=fh(s,s.FRAGMENT_SHADER,T);s.attachShader(p,E),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function P(V){if(n.debug.checkShaderErrors){let j=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(E).trim(),G=s.getShaderInfoLog(A).trim(),W=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,E,A);else{let Z=dh(s,E,"vertex"),q=dh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+j+`
`+Z+`
`+q)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(U===""||G==="")&&(te=!1);te&&(V.diagnostics={runnable:W,programLog:j,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:M}})}s.deleteShader(E),s.deleteShader(A),B=new Ws(s,p),_=ax(s,p)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(p,jv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=A,this}var yx=0,Cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pl(e),t.set(e,i)),i}},Pl=class{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}};function _x(n,e,t,i,s,r,a){let o=new Tr,l=new Cl,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,g=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,V,j,U){let G=j.fog,W=U.geometry,te=_.isMeshStandardMaterial?j.environment:null,Z=(_.isMeshStandardMaterial?t:e).get(_.envMap||te),q=Z&&Z.mapping===sa?Z.image.height:null,ne=y[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=ie!==void 0?ie.length:0,we=0;W.morphAttributes.position!==void 0&&(we=1),W.morphAttributes.normal!==void 0&&(we=2),W.morphAttributes.color!==void 0&&(we=3);let F,D,O,H;if(ne){let at=kn[ne];F=at.vertexShader,D=at.fragmentShader}else F=_.vertexShader,D=_.fragmentShader,l.update(_),O=l.getVertexShaderID(_),H=l.getFragmentShaderID(_);let ee=n.getRenderTarget(),J=U.isInstancedMesh===!0,ve=U.isBatchedMesh===!0,pe=!!_.map,C=!!_.matcap,ae=!!Z,z=!!_.aoMap,Y=!!_.lightMap,N=!!_.bumpMap,oe=!!_.normalMap,Q=!!_.displacementMap,w=!!_.emissiveMap,b=!!_.metalnessMap,k=!!_.roughnessMap,ue=_.anisotropy>0,he=_.clearcoat>0,ce=_.iridescence>0,Se=_.sheen>0,be=_.transmission>0,Pe=ue&&!!_.anisotropyMap,ze=he&&!!_.clearcoatMap,Le=he&&!!_.clearcoatNormalMap,X=he&&!!_.clearcoatRoughnessMap,me=ce&&!!_.iridescenceMap,Ae=ce&&!!_.iridescenceThicknessMap,K=Se&&!!_.sheenColorMap,de=Se&&!!_.sheenRoughnessMap,ge=!!_.specularMap,Ue=!!_.specularColorMap,Te=!!_.specularIntensityMap,De=be&&!!_.transmissionMap,Fe=be&&!!_.thicknessMap,ke=!!_.gradientMap,L=!!_.alphaMap,_e=_.alphaTest>0,Me=!!_.alphaHash,Oe=!!_.extensions,Ie=Hn;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let je={isWebGL2:h,shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:F,fragmentShader:D,defines:_.defines,customVertexShaderID:O,customFragmentShaderID:H,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:ve,instancing:J,instancingColor:J&&U.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Pn,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:C,envMap:ae,envMapMode:ae&&Z.mapping,envMapCubeUVHeight:q,aoMap:z,lightMap:Y,bumpMap:N,normalMap:oe,displacementMap:d&&Q,emissiveMap:w,normalMapObjectSpace:oe&&_.normalMapType===Sp,normalMapTangentSpace:oe&&_.normalMapType===Ep,metalnessMap:b,roughnessMap:k,anisotropy:ue,anisotropyMap:Pe,clearcoat:he,clearcoatMap:ze,clearcoatNormalMap:Le,clearcoatRoughnessMap:X,iridescence:ce,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:Se,sheenColorMap:K,sheenRoughnessMap:de,specularMap:ge,specularColorMap:Ue,specularIntensityMap:Te,transmission:be,transmissionMap:De,thicknessMap:Fe,gradientMap:ke,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:L,alphaTest:_e,alphaHash:Me,combine:_.combine,mapUv:pe&&p(_.map.channel),aoMapUv:z&&p(_.aoMap.channel),lightMapUv:Y&&p(_.lightMap.channel),bumpMapUv:N&&p(_.bumpMap.channel),normalMapUv:oe&&p(_.normalMap.channel),displacementMapUv:Q&&p(_.displacementMap.channel),emissiveMapUv:w&&p(_.emissiveMap.channel),metalnessMapUv:b&&p(_.metalnessMap.channel),roughnessMapUv:k&&p(_.roughnessMap.channel),anisotropyMapUv:Pe&&p(_.anisotropyMap.channel),clearcoatMapUv:ze&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:Le&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:K&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(_.sheenRoughnessMap.channel),specularMapUv:ge&&p(_.specularMap.channel),specularColorMapUv:Ue&&p(_.specularColorMap.channel),specularIntensityMapUv:Te&&p(_.specularIntensityMap.channel),transmissionMapUv:De&&p(_.transmissionMap.channel),thicknessMapUv:Fe&&p(_.thicknessMap.channel),alphaMapUv:L&&p(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(oe||ue),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(pe||L),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,useLegacyLights:n._useLegacyLights,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tt,flipSided:_.side===qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Oe&&_.extensions.derivatives===!0,extensionFragDepth:Oe&&_.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Oe&&_.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let V in _.defines)S.push(V),S.push(_.defines[V]);return _.isRawShaderMaterial===!1&&(v(S,_),x(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),_.push(o.mask)}function T(_){let S=y[_.type],V;if(S){let j=kn[S];V=cm.clone(j.uniforms)}else V=_.uniforms;return V}function E(_,S){let V;for(let j=0,U=u.length;j<U;j++){let G=u[j];if(G.cacheKey===S){V=G,++V.usedTimes;break}}return V===void 0&&(V=new xx(n,S,_,r),u.push(V)),V}function A(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function P(_){l.remove(_)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:T,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:B}}function Mx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function bx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,d,g,y,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),e++,m}function o(h,f,d,g,y,p){let m=a(h,f,d,g,y,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(h,f,d,g,y,p){let m=a(h,f,d,g,y,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||bx),i.length>1&&i.sort(f||xh),s.length>1&&s.sort(f||xh)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function wx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new yh,n.set(i,[a])):s>=r.length?(a=new yh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ex(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Be};break;case"SpotLight":t={position:new I,direction:new I,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Tx=0;function Ax(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rx(n,e){let t=new Ex,i=Sx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new I);let r=new I,a=new ht,o=new ht;function l(u,h){let f=0,d=0,g=0;for(let V=0;V<9;V++)s.probe[V].set(0,0,0);let y=0,p=0,m=0,M=0,v=0,x=0,T=0,E=0,A=0,P=0,B=0;u.sort(Ax);let _=h===!0?Math.PI:1;for(let V=0,j=u.length;V<j;V++){let U=u[V],G=U.color,W=U.intensity,te=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=G.r*W*_,d+=G.g*W*_,g+=G.b*W*_;else if(U.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(U.sh.coefficients[q],W);B++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*_),U.castShadow){let ne=U.shadow,ie=i.get(U);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.directionalShadow[y]=ie,s.directionalShadowMap[y]=Z,s.directionalShadowMatrix[y]=U.shadow.matrix,x++}s.directional[y]=q,y++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(G).multiplyScalar(W*_),q.distance=te,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,s.spot[m]=q;let ne=U.shadow;if(U.map&&(s.spotLightMap[A]=U.map,A++,ne.updateMatrices(U),U.castShadow&&P++),s.spotLightMatrix[m]=ne.matrix,U.castShadow){let ie=i.get(U);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.spotShadow[m]=ie,s.spotShadowMap[m]=Z,E++}m++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(G).multiplyScalar(W),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),s.rectArea[M]=q,M++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*_),q.distance=U.distance,q.decay=U.decay,U.castShadow){let ne=U.shadow,ie=i.get(U);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,s.pointShadow[p]=ie,s.pointShadowMap[p]=Z,s.pointShadowMatrix[p]=U.shadow.matrix,T++}s.point[p]=q,p++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(W*_),q.groundColor.copy(U.groundColor).multiplyScalar(W*_),s.hemi[v]=q,v++}}M>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let S=s.hash;(S.directionalLength!==y||S.pointLength!==p||S.spotLength!==m||S.rectAreaLength!==M||S.hemiLength!==v||S.numDirectionalShadows!==x||S.numPointShadows!==T||S.numSpotShadows!==E||S.numSpotMaps!==A||S.numLightProbes!==B)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=E+A-P,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=B,S.directionalLength=y,S.pointLength=p,S.spotLength=m,S.rectAreaLength=M,S.hemiLength=v,S.numDirectionalShadows=x,S.numPointShadows=T,S.numSpotShadows=E,S.numSpotMaps=A,S.numLightProbes=B,s.version=Tx++)}function c(u,h){let f=0,d=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,v=u.length;M<v;M++){let x=u[M];if(x.isDirectionalLight){let T=s.directional[f];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(x.isSpotLight){let T=s.spot[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let T=s.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),o.identity(),a.copy(x.matrixWorld),a.premultiply(m),o.extractRotation(a),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let T=s.point[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let T=s.hemi[p];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function _h(n,e){let t=new Rx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cx(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new _h(n,e),t.set(r,[l])):a>=o.length?(l=new _h(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Ll=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Ix(n,e,t){let i=new Wo,s=new xe,r=new xe,a=new it,o=new Ll({depthPacking:wp}),l=new Il,c={},u=t.maxTextureSize,h={[Ii]:qt,[qt]:Ii,[tt]:tt},f=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Px,fragmentShader:Lx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nh;let m=this.type;this.render=function(E,A,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let B=n.getRenderTarget(),_=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ci),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let j=m!==si&&this.type===si,U=m===si&&this.type!==si;for(let G=0,W=E.length;G<W;G++){let te=E[G],Z=te.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let q=Z.getFrameExtents();if(s.multiply(q),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,Z.mapSize.y=r.y)),Z.map===null||j===!0||U===!0){let ie=this.type!==si?{minFilter:Bt,magFilter:Bt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Yt(s.x,s.y,ie),Z.map.texture.name=te.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ne=Z.getViewportCount();for(let ie=0;ie<ne;ie++){let fe=Z.getViewport(ie);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),V.viewport(a),Z.updateMatrices(te,ie),i=Z.getFrustum(),x(A,P,Z.camera,te,this.type)}Z.isPointLightShadow!==!0&&this.type===si&&M(Z,P),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(B,_,S)};function M(E,A){let P=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Yt(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,P,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,P,d,y,null)}function v(E,A,P,B){let _=null,S=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)_=S;else if(_=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=_.uuid,j=A.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let G=U[j];G===void 0&&(G=_.clone(),U[j]=G,A.addEventListener("dispose",T)),_=G}if(_.visible=A.visible,_.wireframe=A.wireframe,B===si?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,P.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=n.properties.get(_);V.light=P}return _}function x(E,A,P,B,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===si)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let j=e.update(E),U=E.material;if(Array.isArray(U)){let G=j.groups;for(let W=0,te=G.length;W<te;W++){let Z=G[W],q=U[Z.materialIndex];if(q&&q.visible){let ne=v(E,q,B,_);E.onBeforeShadow(n,E,A,P,j,ne,Z),n.renderBufferDirect(P,null,j,ne,E,Z),E.onAfterShadow(n,E,A,P,j,ne,Z)}}}else if(U.visible){let G=v(E,U,B,_);E.onBeforeShadow(n,E,A,P,j,G,null),n.renderBufferDirect(P,null,j,G,E,null),E.onAfterShadow(n,E,A,P,j,G,null)}}let V=E.children;for(let j=0,U=V.length;j<U;j++)x(V[j],A,P,B,_)}function T(E){E.target.removeEventListener("dispose",T);for(let P in c){let B=c[P],_=E.target.uuid;_ in B&&(B[_].dispose(),delete B[_])}}}function Dx(n,e,t){let i=t.isWebGL2;function s(){let L=!1,_e=new it,Me=null,Oe=new it(0,0,0,0);return{setMask:function(Ie){Me!==Ie&&!L&&(n.colorMask(Ie,Ie,Ie,Ie),Me=Ie)},setLocked:function(Ie){L=Ie},setClear:function(Ie,je,at,bt,mn){mn===!0&&(Ie*=bt,je*=bt,at*=bt),_e.set(Ie,je,at,bt),Oe.equals(_e)===!1&&(n.clearColor(Ie,je,at,bt),Oe.copy(_e))},reset:function(){L=!1,Me=null,Oe.set(-1,0,0,0)}}}function r(){let L=!1,_e=null,Me=null,Oe=null;return{setTest:function(Ie){Ie?J(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(Ie){_e!==Ie&&!L&&(n.depthMask(Ie),_e=Ie)},setFunc:function(Ie){if(Me!==Ie){switch(Ie){case Qd:n.depthFunc(n.NEVER);break;case ep:n.depthFunc(n.ALWAYS);break;case tp:n.depthFunc(n.LESS);break;case Co:n.depthFunc(n.LEQUAL);break;case np:n.depthFunc(n.EQUAL);break;case ip:n.depthFunc(n.GEQUAL);break;case sp:n.depthFunc(n.GREATER);break;case rp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Ie}},setLocked:function(Ie){L=Ie},setClear:function(Ie){Oe!==Ie&&(n.clearDepth(Ie),Oe=Ie)},reset:function(){L=!1,_e=null,Me=null,Oe=null}}}function a(){let L=!1,_e=null,Me=null,Oe=null,Ie=null,je=null,at=null,bt=null,mn=null;return{setTest:function(ft){L||(ft?J(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(ft){_e!==ft&&!L&&(n.stencilMask(ft),_e=ft)},setFunc:function(ft,Zt,Bn){(Me!==ft||Oe!==Zt||Ie!==Bn)&&(n.stencilFunc(ft,Zt,Bn),Me=ft,Oe=Zt,Ie=Bn)},setOp:function(ft,Zt,Bn){(je!==ft||at!==Zt||bt!==Bn)&&(n.stencilOp(ft,Zt,Bn),je=ft,at=Zt,bt=Bn)},setLocked:function(ft){L=ft},setClear:function(ft){mn!==ft&&(n.clearStencil(ft),mn=ft)},reset:function(){L=!1,_e=null,Me=null,Oe=null,Ie=null,je=null,at=null,bt=null,mn=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},d={},g=new WeakMap,y=[],p=null,m=!1,M=null,v=null,x=null,T=null,E=null,A=null,P=null,B=new Be(0,0,0),_=0,S=!1,V=null,j=null,U=null,G=null,W=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,q=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=q>=2);let ie=null,fe={},we=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),D=new it().fromArray(we),O=new it().fromArray(F);function H(L,_e,Me,Oe){let Ie=new Uint8Array(4),je=n.createTexture();n.bindTexture(L,je),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<Me;at++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(_e,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(_e+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return je}let ee={};ee[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ee[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),J(n.DEPTH_TEST),l.setFunc(Co),Q(!1),w(jc),J(n.CULL_FACE),N(Ci);function J(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function ve(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function pe(L,_e){return d[L]!==_e?(n.bindFramebuffer(L,_e),d[L]=_e,i&&(L===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_e),L===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_e)),!0):!1}function C(L,_e){let Me=y,Oe=!1;if(L)if(Me=g.get(_e),Me===void 0&&(Me=[],g.set(_e,Me)),L.isWebGLMultipleRenderTargets){let Ie=L.texture;if(Me.length!==Ie.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let je=0,at=Ie.length;je<at;je++)Me[je]=n.COLOR_ATTACHMENT0+je;Me.length=Ie.length,Oe=!0}}else Me[0]!==n.COLOR_ATTACHMENT0&&(Me[0]=n.COLOR_ATTACHMENT0,Oe=!0);else Me[0]!==n.BACK&&(Me[0]=n.BACK,Oe=!0);Oe&&(t.isWebGL2?n.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function ae(L){return p!==L?(n.useProgram(L),p=L,!0):!1}let z={[oi]:n.FUNC_ADD,[Vd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};if(i)z[tu]=n.MIN,z[nu]=n.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&(z[tu]=L.MIN_EXT,z[nu]=L.MAX_EXT)}let Y={[ls]:n.ZERO,[pn]:n.ONE,[Wd]:n.SRC_COLOR,[ts]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[ns]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[jd]:n.ONE_MINUS_CONSTANT_COLOR,[oc]:n.CONSTANT_ALPHA,[ac]:n.ONE_MINUS_CONSTANT_ALPHA};function N(L,_e,Me,Oe,Ie,je,at,bt,mn,ft){if(L===Ci){m===!0&&(ve(n.BLEND),m=!1);return}if(m===!1&&(J(n.BLEND),m=!0),L!==pi){if(L!==M||ft!==S){if((v!==oi||E!==oi)&&(n.blendEquation(n.FUNC_ADD),v=oi,E=oi),ft)switch(L){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nn:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,T=null,A=null,P=null,B.set(0,0,0),_=0,M=L,S=ft}return}Ie=Ie||_e,je=je||Me,at=at||Oe,(_e!==v||Ie!==E)&&(n.blendEquationSeparate(z[_e],z[Ie]),v=_e,E=Ie),(Me!==x||Oe!==T||je!==A||at!==P)&&(n.blendFuncSeparate(Y[Me],Y[Oe],Y[je],Y[at]),x=Me,T=Oe,A=je,P=at),(bt.equals(B)===!1||mn!==_)&&(n.blendColor(bt.r,bt.g,bt.b,mn),B.copy(bt),_=mn),M=L,S=!1}function oe(L,_e){L.side===tt?ve(n.CULL_FACE):J(n.CULL_FACE);let Me=L.side===qt;_e&&(Me=!Me),Q(Me),L.blending===Hs&&L.transparent===!1?N(Ci):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let Oe=L.stencilWrite;c.setTest(Oe),Oe&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),k(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(L){V!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),V=L)}function w(L){L!==Bd?(J(n.CULL_FACE),L!==j&&(L===jc?n.cullFace(n.BACK):L===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),j=L}function b(L){L!==U&&(Z&&n.lineWidth(L),U=L)}function k(L,_e,Me){L?(J(n.POLYGON_OFFSET_FILL),(G!==_e||W!==Me)&&(n.polygonOffset(_e,Me),G=_e,W=Me)):ve(n.POLYGON_OFFSET_FILL)}function ue(L){L?J(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function he(L){L===void 0&&(L=n.TEXTURE0+te-1),ie!==L&&(n.activeTexture(L),ie=L)}function ce(L,_e,Me){Me===void 0&&(ie===null?Me=n.TEXTURE0+te-1:Me=ie);let Oe=fe[Me];Oe===void 0&&(Oe={type:void 0,texture:void 0},fe[Me]=Oe),(Oe.type!==L||Oe.texture!==_e)&&(ie!==Me&&(n.activeTexture(Me),ie=Me),n.bindTexture(L,_e||ee[L]),Oe.type=L,Oe.texture=_e)}function Se(){let L=fe[ie];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function be(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(L){D.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),D.copy(L))}function Te(L){O.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),O.copy(L))}function De(L,_e){let Me=h.get(_e);Me===void 0&&(Me=new WeakMap,h.set(_e,Me));let Oe=Me.get(L);Oe===void 0&&(Oe=n.getUniformBlockIndex(_e,L.name),Me.set(L,Oe))}function Fe(L,_e){let Oe=h.get(_e).get(L);u.get(_e)!==Oe&&(n.uniformBlockBinding(_e,Oe,L.__bindingPointIndex),u.set(_e,Oe))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ie=null,fe={},d={},g=new WeakMap,y=[],p=null,m=!1,M=null,v=null,x=null,T=null,E=null,A=null,P=null,B=new Be(0,0,0),_=0,S=!1,V=null,j=null,U=null,G=null,W=null,D.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:J,disable:ve,bindFramebuffer:pe,drawBuffers:C,useProgram:ae,setBlending:N,setMaterial:oe,setFlipSided:Q,setCullFace:w,setLineWidth:b,setPolygonOffset:k,setScissorTest:ue,activeTexture:he,bindTexture:ce,unbindTexture:Se,compressedTexImage2D:be,compressedTexImage3D:Pe,texImage2D:de,texImage3D:ge,updateUBOMapping:De,uniformBlockBinding:Fe,texStorage2D:Ae,texStorage3D:K,texSubImage2D:ze,texSubImage3D:Le,compressedTexSubImage2D:X,compressedTexSubImage3D:me,scissor:Ue,viewport:Te,reset:ke}}function Ux(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return d?new OffscreenCanvas(w,b):Oo("canvas")}function y(w,b,k,ue){let he=1;if((w.width>ue||w.height>ue)&&(he=ue/Math.max(w.width,w.height)),he<1||b===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let ce=b?Fo:Math.floor,Se=ce(he*w.width),be=ce(he*w.height);h===void 0&&(h=g(Se,be));let Pe=k?g(Se,be):h;return Pe.width=Se,Pe.height=be,Pe.getContext("2d").drawImage(w,0,0,Se,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Se+"x"+be+")."),Pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function p(w){return _l(w.width)&&_l(w.height)}function m(w){return o?!1:w.wrapS!==An||w.wrapT!==An||w.minFilter!==Bt&&w.minFilter!==yt}function M(w,b){return w.generateMipmaps&&b&&w.minFilter!==Bt&&w.minFilter!==yt}function v(w){n.generateMipmap(w)}function x(w,b,k,ue,he=!1){if(o===!1)return b;if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ce=b;if(b===n.RED&&(k===n.FLOAT&&(ce=n.R32F),k===n.HALF_FLOAT&&(ce=n.R16F),k===n.UNSIGNED_BYTE&&(ce=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(ce=n.R8UI),k===n.UNSIGNED_SHORT&&(ce=n.R16UI),k===n.UNSIGNED_INT&&(ce=n.R32UI),k===n.BYTE&&(ce=n.R8I),k===n.SHORT&&(ce=n.R16I),k===n.INT&&(ce=n.R32I)),b===n.RG&&(k===n.FLOAT&&(ce=n.RG32F),k===n.HALF_FLOAT&&(ce=n.RG16F),k===n.UNSIGNED_BYTE&&(ce=n.RG8)),b===n.RGBA){let Se=he?Io:ct.getTransfer(ue);k===n.FLOAT&&(ce=n.RGBA32F),k===n.HALF_FLOAT&&(ce=n.RGBA16F),k===n.UNSIGNED_BYTE&&(ce=Se===dt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function T(w,b,k){return M(w,k)===!0||w.isFramebufferTexture&&w.minFilter!==Bt&&w.minFilter!==yt?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function E(w){return w===Bt||w===iu||w===fr?n.NEAREST:n.LINEAR}function A(w){let b=w.target;b.removeEventListener("dispose",A),B(b),b.isVideoTexture&&u.delete(b)}function P(w){let b=w.target;b.removeEventListener("dispose",P),S(b)}function B(w){let b=i.get(w);if(b.__webglInit===void 0)return;let k=w.source,ue=f.get(k);if(ue){let he=ue[b.__cacheKey];he.usedTimes--,he.usedTimes===0&&_(w),Object.keys(ue).length===0&&f.delete(k)}i.remove(w)}function _(w){let b=i.get(w);n.deleteTexture(b.__webglTexture);let k=w.source,ue=f.get(k);delete ue[b.__cacheKey],a.memory.textures--}function S(w){let b=w.texture,k=i.get(w),ue=i.get(b);if(ue.__webglTexture!==void 0&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(k.__webglFramebuffer[he]))for(let ce=0;ce<k.__webglFramebuffer[he].length;ce++)n.deleteFramebuffer(k.__webglFramebuffer[he][ce]);else n.deleteFramebuffer(k.__webglFramebuffer[he]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[he])}else{if(Array.isArray(k.__webglFramebuffer))for(let he=0;he<k.__webglFramebuffer.length;he++)n.deleteFramebuffer(k.__webglFramebuffer[he]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let he=0;he<k.__webglColorRenderbuffer.length;he++)k.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[he]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let he=0,ce=b.length;he<ce;he++){let Se=i.get(b[he]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(b[he])}i.remove(b),i.remove(w)}let V=0;function j(){V=0}function U(){let w=V;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function G(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function W(w,b){let k=i.get(w);if(w.isVideoTexture&&oe(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let ue=w.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(k,w,b);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function te(w,b){let k=i.get(w);if(w.version>0&&k.__version!==w.version){D(k,w,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function Z(w,b){let k=i.get(w);if(w.version>0&&k.__version!==w.version){D(k,w,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function q(w,b){let k=i.get(w);if(w.version>0&&k.__version!==w.version){O(k,w,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}let ne={[Er]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[xl]:n.MIRRORED_REPEAT},ie={[Bt]:n.NEAREST,[iu]:n.NEAREST_MIPMAP_NEAREST,[fr]:n.NEAREST_MIPMAP_LINEAR,[yt]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[li]:n.LINEAR_MIPMAP_LINEAR},fe={[Tp]:n.NEVER,[Ip]:n.ALWAYS,[Ap]:n.LESS,[qh]:n.LEQUAL,[Rp]:n.EQUAL,[Lp]:n.GEQUAL,[Cp]:n.GREATER,[Pp]:n.NOTEQUAL};function we(w,b,k){if(b.type===ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===yt||b.magFilter===Oa||b.magFilter===fr||b.magFilter===li||b.minFilter===yt||b.minFilter===Oa||b.minFilter===fr||b.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),k?(n.texParameteri(w,n.TEXTURE_WRAP_S,ne[b.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ne[b.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ne[b.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ie[b.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ie[b.minFilter])):(n.texParameteri(w,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(w,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==An||b.wrapT!==An)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(w,n.TEXTURE_MAG_FILTER,E(b.magFilter)),n.texParameteri(w,n.TEXTURE_MIN_FILTER,E(b.minFilter)),b.minFilter!==Bt&&b.minFilter!==yt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ue=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Bt||b.minFilter!==fr&&b.minFilter!==li||b.type===ai&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===Cn&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(w,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function F(w,b){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",A));let ue=b.source,he=f.get(ue);he===void 0&&(he={},f.set(ue,he));let ce=G(b);if(ce!==w.__cacheKey){he[ce]===void 0&&(he[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),he[ce].usedTimes++;let Se=he[w.__cacheKey];Se!==void 0&&(he[w.__cacheKey].usedTimes--,Se.usedTimes===0&&_(b)),w.__cacheKey=ce,w.__webglTexture=he[ce].texture}return k}function D(w,b,k){let ue=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=n.TEXTURE_3D);let he=F(w,b),ce=b.source;t.bindTexture(ue,w.__webglTexture,n.TEXTURE0+k);let Se=i.get(ce);if(ce.version!==Se.__version||he===!0){t.activeTexture(n.TEXTURE0+k);let be=ct.getPrimaries(ct.workingColorSpace),Pe=b.colorSpace===Rt?null:ct.getPrimaries(b.colorSpace),ze=b.colorSpace===Rt||be===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Le=m(b)&&p(b.image)===!1,X=y(b.image,Le,!1,s.maxTextureSize);X=Q(b,X);let me=p(X)||o,Ae=r.convert(b.format,b.colorSpace),K=r.convert(b.type),de=x(b.internalFormat,Ae,K,b.colorSpace,b.isVideoTexture);we(ue,b,me);let ge,Ue=b.mipmaps,Te=o&&b.isVideoTexture!==!0&&de!==Wh,De=Se.__version===void 0||he===!0,Fe=ce.dataReady,ke=T(b,X,me);if(b.isDepthTexture)de=n.DEPTH_COMPONENT,o?b.type===ai?de=n.DEPTH_COMPONENT32F:b.type===Ri?de=n.DEPTH_COMPONENT24:b.type===ji?de=n.DEPTH24_STENCIL8:de=n.DEPTH_COMPONENT16:b.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Qi&&de===n.DEPTH_COMPONENT&&b.type!==lc&&b.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Ri,K=r.convert(b.type)),b.format===Ys&&de===n.DEPTH_COMPONENT&&(de=n.DEPTH_STENCIL,b.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=ji,K=r.convert(b.type))),De&&(Te?t.texStorage2D(n.TEXTURE_2D,1,de,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,de,X.width,X.height,0,Ae,K,null));else if(b.isDataTexture)if(Ue.length>0&&me){Te&&De&&t.texStorage2D(n.TEXTURE_2D,ke,de,Ue[0].width,Ue[0].height);for(let L=0,_e=Ue.length;L<_e;L++)ge=Ue[L],Te?Fe&&t.texSubImage2D(n.TEXTURE_2D,L,0,0,ge.width,ge.height,Ae,K,ge.data):t.texImage2D(n.TEXTURE_2D,L,de,ge.width,ge.height,0,Ae,K,ge.data);b.generateMipmaps=!1}else Te?(De&&t.texStorage2D(n.TEXTURE_2D,ke,de,X.width,X.height),Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,X.width,X.height,Ae,K,X.data)):t.texImage2D(n.TEXTURE_2D,0,de,X.width,X.height,0,Ae,K,X.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,de,Ue[0].width,Ue[0].height,X.depth);for(let L=0,_e=Ue.length;L<_e;L++)ge=Ue[L],b.format!==Rn?Ae!==null?Te?Fe&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,0,ge.width,ge.height,X.depth,Ae,ge.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,L,de,ge.width,ge.height,X.depth,0,ge.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,L,0,0,0,ge.width,ge.height,X.depth,Ae,K,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,L,de,ge.width,ge.height,X.depth,0,Ae,K,ge.data)}else{Te&&De&&t.texStorage2D(n.TEXTURE_2D,ke,de,Ue[0].width,Ue[0].height);for(let L=0,_e=Ue.length;L<_e;L++)ge=Ue[L],b.format!==Rn?Ae!==null?Te?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,L,0,0,ge.width,ge.height,Ae,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,L,de,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Fe&&t.texSubImage2D(n.TEXTURE_2D,L,0,0,ge.width,ge.height,Ae,K,ge.data):t.texImage2D(n.TEXTURE_2D,L,de,ge.width,ge.height,0,Ae,K,ge.data)}else if(b.isDataArrayTexture)Te?(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,de,X.width,X.height,X.depth),Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,Ae,K,X.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,de,X.width,X.height,X.depth,0,Ae,K,X.data);else if(b.isData3DTexture)Te?(De&&t.texStorage3D(n.TEXTURE_3D,ke,de,X.width,X.height,X.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,Ae,K,X.data)):t.texImage3D(n.TEXTURE_3D,0,de,X.width,X.height,X.depth,0,Ae,K,X.data);else if(b.isFramebufferTexture){if(De)if(Te)t.texStorage2D(n.TEXTURE_2D,ke,de,X.width,X.height);else{let L=X.width,_e=X.height;for(let Me=0;Me<ke;Me++)t.texImage2D(n.TEXTURE_2D,Me,de,L,_e,0,Ae,K,null),L>>=1,_e>>=1}}else if(Ue.length>0&&me){Te&&De&&t.texStorage2D(n.TEXTURE_2D,ke,de,Ue[0].width,Ue[0].height);for(let L=0,_e=Ue.length;L<_e;L++)ge=Ue[L],Te?Fe&&t.texSubImage2D(n.TEXTURE_2D,L,0,0,Ae,K,ge):t.texImage2D(n.TEXTURE_2D,L,de,Ae,K,ge);b.generateMipmaps=!1}else Te?(De&&t.texStorage2D(n.TEXTURE_2D,ke,de,X.width,X.height),Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,K,X)):t.texImage2D(n.TEXTURE_2D,0,de,Ae,K,X);M(b,me)&&v(ue),Se.__version=ce.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function O(w,b,k){if(b.image.length!==6)return;let ue=F(w,b),he=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let ce=i.get(he);if(he.version!==ce.__version||ue===!0){t.activeTexture(n.TEXTURE0+k);let Se=ct.getPrimaries(ct.workingColorSpace),be=b.colorSpace===Rt?null:ct.getPrimaries(b.colorSpace),Pe=b.colorSpace===Rt||Se===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ze=b.isCompressedTexture||b.image[0].isCompressedTexture,Le=b.image[0]&&b.image[0].isDataTexture,X=[];for(let L=0;L<6;L++)!ze&&!Le?X[L]=y(b.image[L],!1,!0,s.maxCubemapSize):X[L]=Le?b.image[L].image:b.image[L],X[L]=Q(b,X[L]);let me=X[0],Ae=p(me)||o,K=r.convert(b.format,b.colorSpace),de=r.convert(b.type),ge=x(b.internalFormat,K,de,b.colorSpace),Ue=o&&b.isVideoTexture!==!0,Te=ce.__version===void 0||ue===!0,De=he.dataReady,Fe=T(b,me,Ae);we(n.TEXTURE_CUBE_MAP,b,Ae);let ke;if(ze){Ue&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ge,me.width,me.height);for(let L=0;L<6;L++){ke=X[L].mipmaps;for(let _e=0;_e<ke.length;_e++){let Me=ke[_e];b.format!==Rn?K!==null?Ue?De&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e,0,0,Me.width,Me.height,K,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e,ge,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e,0,0,Me.width,Me.height,K,de,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e,ge,Me.width,Me.height,0,K,de,Me.data)}}}else{ke=b.mipmaps,Ue&&Te&&(ke.length>0&&Fe++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,ge,X[0].width,X[0].height));for(let L=0;L<6;L++)if(Le){Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,X[L].width,X[L].height,K,de,X[L].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,ge,X[L].width,X[L].height,0,K,de,X[L].data);for(let _e=0;_e<ke.length;_e++){let Oe=ke[_e].image[L].image;Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e+1,0,0,Oe.width,Oe.height,K,de,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e+1,ge,Oe.width,Oe.height,0,K,de,Oe.data)}}else{Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,K,de,X[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,ge,K,de,X[L]);for(let _e=0;_e<ke.length;_e++){let Me=ke[_e];Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e+1,0,0,K,de,Me.image[L]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e+1,ge,K,de,Me.image[L])}}}M(b,Ae)&&v(n.TEXTURE_CUBE_MAP),ce.__version=he.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function H(w,b,k,ue,he,ce){let Se=r.convert(k.format,k.colorSpace),be=r.convert(k.type),Pe=x(k.internalFormat,Se,be,k.colorSpace);if(!i.get(b).__hasExternalTextures){let Le=Math.max(1,b.width>>ce),X=Math.max(1,b.height>>ce);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ce,Pe,Le,X,b.depth,0,Se,be,null):t.texImage2D(he,ce,Pe,Le,X,0,Se,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),N(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,he,i.get(k).__webglTexture,0,Y(b)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,he,i.get(k).__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(w,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),b.depthBuffer&&!b.stencilBuffer){let ue=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(k||N(b)){let he=b.depthTexture;he&&he.isDepthTexture&&(he.type===ai?ue=n.DEPTH_COMPONENT32F:he.type===Ri&&(ue=n.DEPTH_COMPONENT24));let ce=Y(b);N(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,ue,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,ue,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,ue,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,w)}else if(b.depthBuffer&&b.stencilBuffer){let ue=Y(b);k&&N(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,n.DEPTH24_STENCIL8,b.width,b.height):N(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,w)}else{let ue=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let he=0;he<ue.length;he++){let ce=ue[he],Se=r.convert(ce.format,ce.colorSpace),be=r.convert(ce.type),Pe=x(ce.internalFormat,Se,be,ce.colorSpace),ze=Y(b);k&&N(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Pe,b.width,b.height):N(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Pe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let ue=i.get(b.depthTexture).__webglTexture,he=Y(b);if(b.depthTexture.format===Qi)N(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(b.depthTexture.format===Ys)N(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ve(w){let b=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");J(b.__webglFramebuffer,w)}else if(k){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]=n.createRenderbuffer(),ee(b.__webglDepthbuffer[ue],w,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),ee(b.__webglDepthbuffer,w,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(w,b,k){let ue=i.get(w);b!==void 0&&H(ue.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ve(w)}function C(w){let b=w.texture,k=i.get(w),ue=i.get(b);w.addEventListener("dispose",P),w.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=b.version,a.memory.textures++);let he=w.isWebGLCubeRenderTarget===!0,ce=w.isWebGLMultipleRenderTargets===!0,Se=p(w)||o;if(he){k.__webglFramebuffer=[];for(let be=0;be<6;be++)if(o&&b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[be]=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)k.__webglFramebuffer[be][Pe]=n.createFramebuffer()}else k.__webglFramebuffer[be]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)k.__webglFramebuffer[be]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ce)if(s.drawBuffers){let be=w.texture;for(let Pe=0,ze=be.length;Pe<ze;Pe++){let Le=i.get(be[Pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&N(w)===!1){let be=ce?b:[b];k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Pe=0;Pe<be.length;Pe++){let ze=be[Pe];k.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Pe]);let Le=r.convert(ze.format,ze.colorSpace),X=r.convert(ze.type),me=x(ze.internalFormat,Le,X,ze.colorSpace,w.isXRRenderTarget===!0),Ae=Y(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,k.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),we(n.TEXTURE_CUBE_MAP,b,Se);for(let be=0;be<6;be++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)H(k.__webglFramebuffer[be][Pe],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Pe);else H(k.__webglFramebuffer[be],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);M(b,Se)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let be=w.texture;for(let Pe=0,ze=be.length;Pe<ze;Pe++){let Le=be[Pe],X=i.get(Le);t.bindTexture(n.TEXTURE_2D,X.__webglTexture),we(n.TEXTURE_2D,Le,Se),H(k.__webglFramebuffer,w,Le,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),M(Le,Se)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?be=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(be,ue.__webglTexture),we(be,b,Se),o&&b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)H(k.__webglFramebuffer[Pe],w,b,n.COLOR_ATTACHMENT0,be,Pe);else H(k.__webglFramebuffer,w,b,n.COLOR_ATTACHMENT0,be,0);M(b,Se)&&v(be),t.unbindTexture()}w.depthBuffer&&ve(w)}function ae(w){let b=p(w)||o,k=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ue=0,he=k.length;ue<he;ue++){let ce=k[ue];if(M(ce,b)){let Se=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,be=i.get(ce).__webglTexture;t.bindTexture(Se,be),v(Se),t.unbindTexture()}}}function z(w){if(o&&w.samples>0&&N(w)===!1){let b=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],k=w.width,ue=w.height,he=n.COLOR_BUFFER_BIT,ce=[],Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(w),Pe=w.isWebGLMultipleRenderTargets===!0;if(Pe)for(let ze=0;ze<b.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ze=0;ze<b.length;ze++){ce.push(n.COLOR_ATTACHMENT0+ze),w.depthBuffer&&ce.push(Se);let Le=be.__ignoreDepthValues!==void 0?be.__ignoreDepthValues:!1;if(Le===!1&&(w.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[ze]),Le===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Se]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Se])),Pe){let X=i.get(b[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,k,ue,0,0,k,ue,he,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let ze=0;ze<b.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,be.__webglColorRenderbuffer[ze]);let Le=i.get(b[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}}function Y(w){return Math.min(s.maxSamples,w.samples)}function N(w){let b=i.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(w){let b=a.render.frame;u.get(w)!==b&&(u.set(w,b),w.update())}function Q(w,b){let k=w.colorSpace,ue=w.format,he=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===yl||k!==Pn&&k!==Rt&&(ct.getTransfer(k)===dt?o===!1?e.has("EXT_sRGB")===!0&&ue===Rn?(w.format=yl,w.minFilter=yt,w.generateMipmaps=!1):b=zo.sRGBToLinear(b):(ue!==Rn||he!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}this.allocateTextureUnit=U,this.resetTextureUnits=j,this.setTexture2D=W,this.setTexture2DArray=te,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=pe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=H,this.useMultisampledRTT=N}function Nx(n,e,t){let i=t.isWebGL2;function s(r,a=Rt){let o,l=ct.getTransfer(a);if(r===Pi)return n.UNSIGNED_BYTE;if(r===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===kh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===pp)return n.BYTE;if(r===mp)return n.SHORT;if(r===lc)return n.UNSIGNED_SHORT;if(r===zh)return n.INT;if(r===Ri)return n.UNSIGNED_INT;if(r===ai)return n.FLOAT;if(r===Cn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===gp)return n.ALPHA;if(r===Rn)return n.RGBA;if(r===vp)return n.LUMINANCE;if(r===xp)return n.LUMINANCE_ALPHA;if(r===Qi)return n.DEPTH_COMPONENT;if(r===Ys)return n.DEPTH_STENCIL;if(r===yl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===yp)return n.RED;if(r===Hh)return n.RED_INTEGER;if(r===_p)return n.RG;if(r===Vh)return n.RG_INTEGER;if(r===Gh)return n.RGBA_INTEGER;if(r===za||r===Ba||r===ka||r===Ha)if(l===dt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===za)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===za)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ka)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ha)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===su||r===ru||r===ou||r===au)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===su)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ru)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ou)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===au)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===lu||r===cu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===lu)return l===dt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===cu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===uu||r===hu||r===fu||r===du||r===pu||r===mu||r===gu||r===vu||r===xu||r===yu||r===_u||r===Mu||r===bu||r===wu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===uu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===du)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===pu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===mu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===gu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_u)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Mu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wu)return l===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Va||r===Eu||r===Su)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Va)return l===dt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Eu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Su)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mp||r===Tu||r===Au||r===Ru)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Va)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Tu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Au)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ru)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Dl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,i),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Ct,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new st({extensions:{fragDepth:!0},vertexShader:Ox,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new He(new Pt(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},Nl=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=new Ul,p=t.getContextAttributes(),m=null,M=null,v=[],x=[],T=new xe,E=null,A=new At;A.layers.enable(1),A.viewport=new it;let P=new At;P.layers.enable(2),P.viewport=new it;let B=[A,P],_=new Dl;_.layers.enable(1),_.layers.enable(2);let S=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let D=v[F];return D===void 0&&(D=new Mr,v[F]=D),D.getTargetRaySpace()},this.getControllerGrip=function(F){let D=v[F];return D===void 0&&(D=new Mr,v[F]=D),D.getGripSpace()},this.getHand=function(F){let D=v[F];return D===void 0&&(D=new Mr,v[F]=D),D.getHandSpace()};function j(F){let D=x.indexOf(F.inputSource);if(D===-1)return;let O=v[D];O!==void 0&&(O.update(F.inputSource,F.frame,c||a),O.dispatchEvent({type:F.type,data:F.inputSource}))}function U(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let F=0;F<v.length;F++){let D=x[F];D!==null&&(x[F]=null,v[F].disconnect(D))}S=null,V=null,y.reset(),e.setRenderTarget(m),d=null,f=null,h=null,s=null,M=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let D={antialias:s.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,D),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Yt(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let D=null,O=null,H=null;p.depth&&(H=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=p.stencil?Ys:Qi,O=p.stencil?ji:Ri);let ee={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Yt(f.textureWidth,f.textureHeight,{format:Rn,type:Pi,depthTexture:new qo(f.textureWidth,f.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0});let J=e.properties.get(M);J.__ignoreDepthValues=f.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function G(F){for(let D=0;D<F.removed.length;D++){let O=F.removed[D],H=x.indexOf(O);H>=0&&(x[H]=null,v[H].disconnect(O))}for(let D=0;D<F.added.length;D++){let O=F.added[D],H=x.indexOf(O);if(H===-1){for(let J=0;J<v.length;J++)if(J>=x.length){x.push(O),H=J;break}else if(x[J]===null){x[J]=O,H=J;break}if(H===-1)break}let ee=v[H];ee&&ee.connect(O)}}let W=new I,te=new I;function Z(F,D,O){W.setFromMatrixPosition(D.matrixWorld),te.setFromMatrixPosition(O.matrixWorld);let H=W.distanceTo(te),ee=D.projectionMatrix.elements,J=O.projectionMatrix.elements,ve=ee[14]/(ee[10]-1),pe=ee[14]/(ee[10]+1),C=(ee[9]+1)/ee[5],ae=(ee[9]-1)/ee[5],z=(ee[8]-1)/ee[0],Y=(J[8]+1)/J[0],N=ve*z,oe=ve*Y,Q=H/(-z+Y),w=Q*-z;D.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(w),F.translateZ(Q),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let b=ve+Q,k=pe+Q,ue=N-w,he=oe+(H-w),ce=C*pe/k*b,Se=ae*pe/k*b;F.projectionMatrix.makePerspective(ue,he,ce,Se,b,k),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function q(F,D){D===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(D.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;y.texture!==null&&(F.near=y.depthNear,F.far=y.depthFar),_.near=P.near=A.near=F.near,_.far=P.far=A.far=F.far,(S!==_.near||V!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),S=_.near,V=_.far,A.near=S,A.far=V,P.near=S,P.far=V,A.updateProjectionMatrix(),P.updateProjectionMatrix(),F.updateProjectionMatrix());let D=F.parent,O=_.cameras;q(_,D);for(let H=0;H<O.length;H++)q(O[H],D);O.length===2?Z(_,A,P):_.projectionMatrix.copy(A.projectionMatrix),ne(F,_,D)};function ne(F,D,O){O===null?F.matrix.copy(D.matrixWorld):(F.matrix.copy(O.matrixWorld),F.matrix.invert(),F.matrix.multiply(D.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(D.projectionMatrix),F.projectionMatrixInverse.copy(D.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Sr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return y.texture!==null};let ie=null;function fe(F,D){if(u=D.getViewerPose(c||a),g=D,u!==null){let O=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let H=!1;O.length!==_.cameras.length&&(_.cameras.length=0,H=!0);for(let J=0;J<O.length;J++){let ve=O[J],pe=null;if(d!==null)pe=d.getViewport(ve);else{let ae=h.getViewSubImage(f,ve);pe=ae.viewport,J===0&&(e.setRenderTargetTextures(M,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(M))}let C=B[J];C===void 0&&(C=new At,C.layers.enable(J),C.viewport=new it,B[J]=C),C.matrix.fromArray(ve.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(ve.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(pe.x,pe.y,pe.width,pe.height),J===0&&(_.matrix.copy(C.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),H===!0&&_.cameras.push(C)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let J=h.getDepthInformation(O[0]);J&&J.isValid&&J.texture&&y.init(e,J,s.renderState)}}for(let O=0;O<v.length;O++){let H=x[O],ee=v[O];H!==null&&ee!==void 0&&ee.update(H,D,c||a)}y.render(e,_),ie&&ie(F,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),g=null}let we=new Kh;we.setAnimationLoop(fe),this.setAnimationLoop=function(F){ie=F},this.dispose=function(){}}};function Bx(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Jh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kx(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,v){let x=v.program;i.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",p));let T=v.program;i.updateUBOMapping(M,T);let E=e.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function u(M){let v=h();M.__bindingPointIndex=v;let x=n.createBuffer(),T=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=s[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,A=x.length;E<A;E++){let P=Array.isArray(x[E])?x[E]:[x[E]];for(let B=0,_=P.length;B<_;B++){let S=P[B];if(d(S,E,B,T)===!0){let V=S.__offset,j=Array.isArray(S.value)?S.value:[S.value],U=0;for(let G=0;G<j.length;G++){let W=j[G],te=y(W);typeof W=="number"||typeof W=="boolean"?(S.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,V+U,S.__data)):W.isMatrix3?(S.__data[0]=W.elements[0],S.__data[1]=W.elements[1],S.__data[2]=W.elements[2],S.__data[3]=0,S.__data[4]=W.elements[3],S.__data[5]=W.elements[4],S.__data[6]=W.elements[5],S.__data[7]=0,S.__data[8]=W.elements[6],S.__data[9]=W.elements[7],S.__data[10]=W.elements[8],S.__data[11]=0):(W.toArray(S.__data,U),U+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,v,x,T){let E=M.value,A=v+"_"+x;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(M){let v=M.uniforms,x=0,T=16;for(let A=0,P=v.length;A<P;A++){let B=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,S=B.length;_<S;_++){let V=B[_],j=Array.isArray(V.value)?V.value:[V.value];for(let U=0,G=j.length;U<G;U++){let W=j[U],te=y(W),Z=x%T;Z!==0&&T-Z<te.boundary&&(x+=T-Z),V.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=te.storage}}}let E=x%T;return E>0&&(x+=T-E),M.__size=x,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function p(M){let v=M.target;v.removeEventListener("dispose",p);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var ss=class{constructor(e={}){let{canvas:t=Yp(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this._useLegacyLights=!1,this.toneMapping=Hn,this.toneMappingExposure=1;let v=this,x=!1,T=0,E=0,A=null,P=-1,B=null,_=new it,S=new it,V=null,j=new Be(0),U=0,G=t.width,W=t.height,te=1,Z=null,q=null,ne=new it(0,0,G,W),ie=new it(0,0,G,W),fe=!1,we=new Wo,F=!1,D=!1,O=null,H=new ht,ee=new xe,J=new I,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return A===null?te:1}let C=i;function ae(R,$){for(let re=0;re<R.length;re++){let le=R[re],se=t.getContext(le,$);if(se!==null)return se}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",_e,!1),C===null){let $=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&$.shift(),C=ae($,R),C===null)throw ae($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let z,Y,N,oe,Q,w,b,k,ue,he,ce,Se,be,Pe,ze,Le,X,me,Ae,K,de,ge,Ue,Te;function De(){z=new iv(C),Y=new Kg(C,z,e),z.init(Y),ge=new Nx(C,z,Y),N=new Dx(C,z,Y),oe=new ov(C),Q=new Mx,w=new Ux(C,z,N,Q,Y,ge,oe),b=new Qg(v),k=new nv(v),ue=new pm(C,Y),Ue=new $g(C,z,ue,Y),he=new sv(C,ue,oe,Ue),ce=new uv(C,he,ue,oe),Ae=new cv(C,Y,w),Le=new jg(Q),Se=new _x(v,b,k,z,Y,Ue,Le),be=new Bx(v,Q),Pe=new wx,ze=new Cx(z,Y),me=new Zg(v,b,k,N,ce,f,l),X=new Ix(v,ce,Y),Te=new kx(C,oe,Y,N),K=new Jg(C,z,oe,Y),de=new rv(C,z,oe,Y),oe.programs=Se.programs,v.capabilities=Y,v.extensions=z,v.properties=Q,v.renderLists=Pe,v.shadowMap=X,v.state=N,v.info=oe}De();let Fe=new Nl(v,C);this.xr=Fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=z.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=z.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R!==void 0&&(te=R,this.setSize(G,W,!1))},this.getSize=function(R){return R.set(G,W)},this.setSize=function(R,$,re=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,W=$,t.width=Math.floor(R*te),t.height=Math.floor($*te),re===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(G*te,W*te).floor()},this.setDrawingBufferSize=function(R,$,re){G=R,W=$,te=re,t.width=Math.floor(R*re),t.height=Math.floor($*re),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(_)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,$,re,le){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,$,re,le),N.viewport(_.copy(ne).multiplyScalar(te).floor())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,$,re,le){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,$,re,le),N.scissor(S.copy(ie).multiplyScalar(te).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){N.setScissorTest(fe=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){q=R},this.getClearColor=function(R){return R.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(R=!0,$=!0,re=!0){let le=0;if(R){let se=!1;if(A!==null){let Ne=A.texture.format;se=Ne===Gh||Ne===Vh||Ne===Hh}if(se){let Ne=A.texture.type,Ve=Ne===Pi||Ne===Ri||Ne===lc||Ne===ji||Ne===Bh||Ne===kh,Ge=me.getClearColor(),We=me.getClearAlpha(),Je=Ge.r,qe=Ge.g,Ye=Ge.b;Ve?(d[0]=Je,d[1]=qe,d[2]=Ye,d[3]=We,C.clearBufferuiv(C.COLOR,0,d)):(g[0]=Je,g[1]=qe,g[2]=Ye,g[3]=We,C.clearBufferiv(C.COLOR,0,g))}else le|=C.COLOR_BUFFER_BIT}$&&(le|=C.DEPTH_BUFFER_BIT),re&&(le|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Pe.dispose(),ze.dispose(),Q.dispose(),b.dispose(),k.dispose(),ce.dispose(),Ue.dispose(),Te.dispose(),Se.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",mn),Fe.removeEventListener("sessionend",ft),O&&(O.dispose(),O=null),Zt.stop()};function ke(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let R=oe.autoReset,$=X.enabled,re=X.autoUpdate,le=X.needsUpdate,se=X.type;De(),oe.autoReset=R,X.enabled=$,X.autoUpdate=re,X.needsUpdate=le,X.type=se}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let $=R.target;$.removeEventListener("dispose",Me),Oe($)}function Oe(R){Ie(R),Q.remove(R)}function Ie(R){let $=Q.get(R).programs;$!==void 0&&($.forEach(function(re){Se.releaseProgram(re)}),R.isShaderMaterial&&Se.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,re,le,se,Ne){$===null&&($=ve);let Ve=se.isMesh&&se.matrixWorld.determinant()<0,Ge=Nd(R,$,re,le,se);N.setMaterial(le,Ve);let We=re.index,Je=1;if(le.wireframe===!0){if(We=he.getWireframeAttribute(re),We===void 0)return;Je=2}let qe=re.drawRange,Ye=re.attributes.position,_t=qe.start*Je,un=(qe.start+qe.count)*Je;Ne!==null&&(_t=Math.max(_t,Ne.start*Je),un=Math.min(un,(Ne.start+Ne.count)*Je)),We!==null?(_t=Math.max(_t,0),un=Math.min(un,We.count)):Ye!=null&&(_t=Math.max(_t,0),un=Math.min(un,Ye.count));let Ut=un-_t;if(Ut<0||Ut===1/0)return;Ue.setup(se,le,Ge,re,We);let jn,gt=K;if(We!==null&&(jn=ue.get(We),gt=de,gt.setIndex(jn)),se.isMesh)le.wireframe===!0?(N.setLineWidth(le.wireframeLinewidth*pe()),gt.setMode(C.LINES)):gt.setMode(C.TRIANGLES);else if(se.isLine){let Qe=le.linewidth;Qe===void 0&&(Qe=1),N.setLineWidth(Qe*pe()),se.isLineSegments?gt.setMode(C.LINES):se.isLineLoop?gt.setMode(C.LINE_LOOP):gt.setMode(C.LINE_STRIP)}else se.isPoints?gt.setMode(C.POINTS):se.isSprite&&gt.setMode(C.TRIANGLES);if(se.isBatchedMesh)gt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)gt.renderInstances(_t,Ut,se.count);else if(re.isInstancedBufferGeometry){let Qe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Da=Math.min(re.instanceCount,Qe);gt.renderInstances(_t,Ut,Da)}else gt.render(_t,Ut)};function je(R,$,re){R.transparent===!0&&R.side===tt&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,jr(R,$,re),R.side=Ii,R.needsUpdate=!0,jr(R,$,re),R.side=tt):jr(R,$,re)}this.compile=function(R,$,re=null){re===null&&(re=R),p=ze.get(re),p.init(),M.push(p),re.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),R!==re&&R.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(p.pushLight(se),se.castShadow&&p.pushShadow(se))}),p.setupLights(v._useLegacyLights);let le=new Set;return R.traverse(function(se){let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){let Ge=Ne[Ve];je(Ge,re,se),le.add(Ge)}else je(Ne,re,se),le.add(Ne)}),M.pop(),p=null,le},this.compileAsync=function(R,$,re=null){let le=this.compile(R,$,re);return new Promise(se=>{function Ne(){if(le.forEach(function(Ve){Q.get(Ve).currentProgram.isReady()&&le.delete(Ve)}),le.size===0){se(R);return}setTimeout(Ne,10)}z.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let at=null;function bt(R){at&&at(R)}function mn(){Zt.stop()}function ft(){Zt.start()}let Zt=new Kh;Zt.setAnimationLoop(bt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(R){at=R,Fe.setAnimationLoop(R),R===null?Zt.stop():Zt.start()},Fe.addEventListener("sessionstart",mn),Fe.addEventListener("sessionend",ft),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera($),$=Fe.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,$,A),p=ze.get(R,M.length),p.init(),M.push(p),H.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),we.setFromProjectionMatrix(H),D=this.localClippingEnabled,F=Le.init(this.clippingPlanes,D),y=Pe.get(R,m.length),y.init(),m.push(y),Bn(R,$,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(Z,q),this.info.render.frame++,F===!0&&Le.beginShadows();let re=p.state.shadowsArray;if(X.render(re,R,$),F===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1)&&me.render(y,R),p.setupLights(v._useLegacyLights),$.isArrayCamera){let le=$.cameras;for(let se=0,Ne=le.length;se<Ne;se++){let Ve=le[se];qc(y,R,Ve,Ve.viewport)}}else qc(y,R,$);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,$),Ue.resetDefaultState(),P=-1,B=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Bn(R,$,re,le){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||we.intersectsSprite(R)){le&&J.setFromMatrixPosition(R.matrixWorld).applyMatrix4(H);let Ve=ce.update(R),Ge=R.material;Ge.visible&&y.push(R,Ve,Ge,re,J.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||we.intersectsObject(R))){let Ve=ce.update(R),Ge=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),J.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),J.copy(Ve.boundingSphere.center)),J.applyMatrix4(R.matrixWorld).applyMatrix4(H)),Array.isArray(Ge)){let We=Ve.groups;for(let Je=0,qe=We.length;Je<qe;Je++){let Ye=We[Je],_t=Ge[Ye.materialIndex];_t&&_t.visible&&y.push(R,Ve,_t,re,J.z,Ye)}}else Ge.visible&&y.push(R,Ve,Ge,re,J.z,null)}}let Ne=R.children;for(let Ve=0,Ge=Ne.length;Ve<Ge;Ve++)Bn(Ne[Ve],$,re,le)}function qc(R,$,re,le){let se=R.opaque,Ne=R.transmissive,Ve=R.transparent;p.setupLightsView(re),F===!0&&Le.setGlobalState(v.clippingPlanes,re),Ne.length>0&&Ud(se,Ne,$,re),le&&N.viewport(_.copy(le)),se.length>0&&Kr(se,$,re),Ne.length>0&&Kr(Ne,$,re),Ve.length>0&&Kr(Ve,$,re),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Ud(R,$,re,le){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;let Ne=Y.isWebGL2;O===null&&(O=new Yt(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")?Cn:Pi,minFilter:li,samples:Ne?4:0})),v.getDrawingBufferSize(ee),Ne?O.setSize(ee.x,ee.y):O.setSize(Fo(ee.x),Fo(ee.y));let Ve=v.getRenderTarget();v.setRenderTarget(O),v.getClearColor(j),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Ge=v.toneMapping;v.toneMapping=Hn,Kr(R,re,le),w.updateMultisampleRenderTarget(O),w.updateRenderTargetMipmap(O);let We=!1;for(let Je=0,qe=$.length;Je<qe;Je++){let Ye=$[Je],_t=Ye.object,un=Ye.geometry,Ut=Ye.material,jn=Ye.group;if(Ut.side===tt&&_t.layers.test(le.layers)){let gt=Ut.side;Ut.side=qt,Ut.needsUpdate=!0,Yc(_t,re,le,un,Ut,jn),Ut.side=gt,Ut.needsUpdate=!0,We=!0}}We===!0&&(w.updateMultisampleRenderTarget(O),w.updateRenderTargetMipmap(O)),v.setRenderTarget(Ve),v.setClearColor(j,U),v.toneMapping=Ge}function Kr(R,$,re){let le=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Ne=R.length;se<Ne;se++){let Ve=R[se],Ge=Ve.object,We=Ve.geometry,Je=le===null?Ve.material:le,qe=Ve.group;Ge.layers.test(re.layers)&&Yc(Ge,$,re,We,Je,qe)}}function Yc(R,$,re,le,se,Ne){R.onBeforeRender(v,$,re,le,se,Ne),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),se.onBeforeRender(v,$,re,le,R,Ne),se.transparent===!0&&se.side===tt&&se.forceSinglePass===!1?(se.side=qt,se.needsUpdate=!0,v.renderBufferDirect(re,$,le,se,R,Ne),se.side=Ii,se.needsUpdate=!0,v.renderBufferDirect(re,$,le,se,R,Ne),se.side=tt):v.renderBufferDirect(re,$,le,se,R,Ne),R.onAfterRender(v,$,re,le,se,Ne)}function jr(R,$,re){$.isScene!==!0&&($=ve);let le=Q.get(R),se=p.state.lights,Ne=p.state.shadowsArray,Ve=se.state.version,Ge=Se.getParameters(R,se.state,Ne,$,re),We=Se.getProgramCacheKey(Ge),Je=le.programs;le.environment=R.isMeshStandardMaterial?$.environment:null,le.fog=$.fog,le.envMap=(R.isMeshStandardMaterial?k:b).get(R.envMap||le.environment),Je===void 0&&(R.addEventListener("dispose",Me),Je=new Map,le.programs=Je);let qe=Je.get(We);if(qe!==void 0){if(le.currentProgram===qe&&le.lightsStateVersion===Ve)return $c(R,Ge),qe}else Ge.uniforms=Se.getUniforms(R),R.onBuild(re,Ge,v),R.onBeforeCompile(Ge,v),qe=Se.acquireProgram(Ge,We),Je.set(We,qe),le.uniforms=Ge.uniforms;let Ye=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=Le.uniform),$c(R,Ge),le.needsLights=Od(R),le.lightsStateVersion=Ve,le.needsLights&&(Ye.ambientLightColor.value=se.state.ambient,Ye.lightProbe.value=se.state.probe,Ye.directionalLights.value=se.state.directional,Ye.directionalLightShadows.value=se.state.directionalShadow,Ye.spotLights.value=se.state.spot,Ye.spotLightShadows.value=se.state.spotShadow,Ye.rectAreaLights.value=se.state.rectArea,Ye.ltc_1.value=se.state.rectAreaLTC1,Ye.ltc_2.value=se.state.rectAreaLTC2,Ye.pointLights.value=se.state.point,Ye.pointLightShadows.value=se.state.pointShadow,Ye.hemisphereLights.value=se.state.hemi,Ye.directionalShadowMap.value=se.state.directionalShadowMap,Ye.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ye.spotShadowMap.value=se.state.spotShadowMap,Ye.spotLightMatrix.value=se.state.spotLightMatrix,Ye.spotLightMap.value=se.state.spotLightMap,Ye.pointShadowMap.value=se.state.pointShadowMap,Ye.pointShadowMatrix.value=se.state.pointShadowMatrix),le.currentProgram=qe,le.uniformsList=null,qe}function Zc(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=Ws.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function $c(R,$){let re=Q.get(R);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function Nd(R,$,re,le,se){$.isScene!==!0&&($=ve),w.resetTextureUnits();let Ne=$.fog,Ve=le.isMeshStandardMaterial?$.environment:null,Ge=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Pn,We=(le.isMeshStandardMaterial?k:b).get(le.envMap||Ve),Je=le.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,qe=!!re.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ye=!!re.morphAttributes.position,_t=!!re.morphAttributes.normal,un=!!re.morphAttributes.color,Ut=Hn;le.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let jn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,gt=jn!==void 0?jn.length:0,Qe=Q.get(le),Da=p.state.lights;if(F===!0&&(D===!0||R!==B)){let gn=R===B&&le.id===P;Le.setState(le,R,gn)}let xt=!1;le.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Da.state.version||Qe.outputColorSpace!==Ge||se.isBatchedMesh&&Qe.batching===!1||!se.isBatchedMesh&&Qe.batching===!0||se.isInstancedMesh&&Qe.instancing===!1||!se.isInstancedMesh&&Qe.instancing===!0||se.isSkinnedMesh&&Qe.skinning===!1||!se.isSkinnedMesh&&Qe.skinning===!0||se.isInstancedMesh&&Qe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Qe.instancingColor===!1&&se.instanceColor!==null||Qe.envMap!==We||le.fog===!0&&Qe.fog!==Ne||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Le.numPlanes||Qe.numIntersection!==Le.numIntersection)||Qe.vertexAlphas!==Je||Qe.vertexTangents!==qe||Qe.morphTargets!==Ye||Qe.morphNormals!==_t||Qe.morphColors!==un||Qe.toneMapping!==Ut||Y.isWebGL2===!0&&Qe.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,Qe.__version=le.version);let Wi=Qe.currentProgram;xt===!0&&(Wi=jr(le,$,se));let Jc=!1,hr=!1,Ua=!1,Gt=Wi.getUniforms(),Xi=Qe.uniforms;if(N.useProgram(Wi.program)&&(Jc=!0,hr=!0,Ua=!0),le.id!==P&&(P=le.id,hr=!0),Jc||B!==R){Gt.setValue(C,"projectionMatrix",R.projectionMatrix),Gt.setValue(C,"viewMatrix",R.matrixWorldInverse);let gn=Gt.map.cameraPosition;gn!==void 0&&gn.setValue(C,J.setFromMatrixPosition(R.matrixWorld)),Y.logarithmicDepthBuffer&&Gt.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Gt.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),B!==R&&(B=R,hr=!0,Ua=!0)}if(se.isSkinnedMesh){Gt.setOptional(C,se,"bindMatrix"),Gt.setOptional(C,se,"bindMatrixInverse");let gn=se.skeleton;gn&&(Y.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Gt.setValue(C,"boneTexture",gn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}se.isBatchedMesh&&(Gt.setOptional(C,se,"batchingTexture"),Gt.setValue(C,"batchingTexture",se._matricesTexture,w));let Na=re.morphAttributes;if((Na.position!==void 0||Na.normal!==void 0||Na.color!==void 0&&Y.isWebGL2===!0)&&Ae.update(se,re,Wi),(hr||Qe.receiveShadow!==se.receiveShadow)&&(Qe.receiveShadow=se.receiveShadow,Gt.setValue(C,"receiveShadow",se.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Xi.envMap.value=We,Xi.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),hr&&(Gt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&Fd(Xi,Ua),Ne&&le.fog===!0&&be.refreshFogUniforms(Xi,Ne),be.refreshMaterialUniforms(Xi,le,te,W,O),Ws.upload(C,Zc(Qe),Xi,w)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ws.upload(C,Zc(Qe),Xi,w),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Gt.setValue(C,"center",se.center),Gt.setValue(C,"modelViewMatrix",se.modelViewMatrix),Gt.setValue(C,"normalMatrix",se.normalMatrix),Gt.setValue(C,"modelMatrix",se.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let gn=le.uniformsGroups;for(let Fa=0,zd=gn.length;Fa<zd;Fa++)if(Y.isWebGL2){let Kc=gn[Fa];Te.update(Kc,Wi),Te.bind(Kc,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi}function Fd(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Od(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,$,re){Q.get(R.texture).__webglTexture=$,Q.get(R.depthTexture).__webglTexture=re;let le=Q.get(R);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=re===void 0,le.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,$){let re=Q.get(R);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,re=0){A=R,T=$,E=re;let le=!0,se=null,Ne=!1,Ve=!1;if(R){let We=Q.get(R);We.__useDefaultFramebuffer!==void 0?(N.bindFramebuffer(C.FRAMEBUFFER,null),le=!1):We.__webglFramebuffer===void 0?w.setupRenderTarget(R):We.__hasExternalTextures&&w.rebindTextures(R,Q.get(R.texture).__webglTexture,Q.get(R.depthTexture).__webglTexture);let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ve=!0);let qe=Q.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[$])?se=qe[$][re]:se=qe[$],Ne=!0):Y.isWebGL2&&R.samples>0&&w.useMultisampledRTT(R)===!1?se=Q.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?se=qe[re]:se=qe,_.copy(R.viewport),S.copy(R.scissor),V=R.scissorTest}else _.copy(ne).multiplyScalar(te).floor(),S.copy(ie).multiplyScalar(te).floor(),V=fe;if(N.bindFramebuffer(C.FRAMEBUFFER,se)&&Y.drawBuffers&&le&&N.drawBuffers(R,se),N.viewport(_),N.scissor(S),N.setScissorTest(V),Ne){let We=Q.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+$,We.__webglTexture,re)}else if(Ve){let We=Q.get(R.texture),Je=$||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.__webglTexture,re||0,Je)}P=-1},this.readRenderTargetPixels=function(R,$,re,le,se,Ne,Ve){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Q.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ge=Ge[Ve]),Ge){N.bindFramebuffer(C.FRAMEBUFFER,Ge);try{let We=R.texture,Je=We.format,qe=We.type;if(Je!==Rn&&ge.convert(Je)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=qe===Cn&&(z.has("EXT_color_buffer_half_float")||Y.isWebGL2&&z.has("EXT_color_buffer_float"));if(qe!==Pi&&ge.convert(qe)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===ai&&(Y.isWebGL2||z.has("OES_texture_float")||z.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-le&&re>=0&&re<=R.height-se&&C.readPixels($,re,le,se,ge.convert(Je),ge.convert(qe),Ne)}finally{let We=A!==null?Q.get(A).__webglFramebuffer:null;N.bindFramebuffer(C.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(R,$,re=0){let le=Math.pow(2,-re),se=Math.floor($.image.width*le),Ne=Math.floor($.image.height*le);w.setTexture2D($,0),C.copyTexSubImage2D(C.TEXTURE_2D,re,0,0,R.x,R.y,se,Ne),N.unbindTexture()},this.copyTextureToTexture=function(R,$,re,le=0){let se=$.image.width,Ne=$.image.height,Ve=ge.convert(re.format),Ge=ge.convert(re.type);w.setTexture2D(re,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,re.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,re.unpackAlignment),$.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,le,R.x,R.y,se,Ne,Ve,Ge,$.image.data):$.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,le,R.x,R.y,$.mipmaps[0].width,$.mipmaps[0].height,Ve,$.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,le,R.x,R.y,Ve,Ge,$.image),le===0&&re.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),N.unbindTexture()},this.copyTextureToTexture3D=function(R,$,re,le,se=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ne=R.max.x-R.min.x+1,Ve=R.max.y-R.min.y+1,Ge=R.max.z-R.min.z+1,We=ge.convert(le.format),Je=ge.convert(le.type),qe;if(le.isData3DTexture)w.setTexture3D(le,0),qe=C.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)w.setTexture2DArray(le,0),qe=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,le.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,le.unpackAlignment);let Ye=C.getParameter(C.UNPACK_ROW_LENGTH),_t=C.getParameter(C.UNPACK_IMAGE_HEIGHT),un=C.getParameter(C.UNPACK_SKIP_PIXELS),Ut=C.getParameter(C.UNPACK_SKIP_ROWS),jn=C.getParameter(C.UNPACK_SKIP_IMAGES),gt=re.isCompressedTexture?re.mipmaps[se]:re.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,gt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,R.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,R.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,R.min.z),re.isDataTexture||re.isData3DTexture?C.texSubImage3D(qe,se,$.x,$.y,$.z,Ne,Ve,Ge,We,Je,gt.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(qe,se,$.x,$.y,$.z,Ne,Ve,Ge,We,gt.data)):C.texSubImage3D(qe,se,$.x,$.y,$.z,Ne,Ve,Ge,We,Je,gt),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ye),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t),C.pixelStorei(C.UNPACK_SKIP_PIXELS,un),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ut),C.pixelStorei(C.UNPACK_SKIP_IMAGES,jn),se===0&&le.generateMipmaps&&C.generateMipmap(qe),N.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?w.setTextureCube(R,0):R.isData3DTexture?w.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?w.setTexture2DArray(R,0):w.setTexture2D(R,0),N.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,N.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cc?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===ra?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Tt?es:Xh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===es?Tt:Pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Fl=class extends ss{};Fl.prototype.isWebGL1Renderer=!0;var Gn=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ni=class extends Ct{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Bt,u=Bt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pt=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new ht,Mh=new ht,Mo=[],bh=new ui,Hx=new ht,vr=new He,xr=new hi,Ks=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pt(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Hx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ns),bh.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ns),xr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Mh.multiplyMatrices(i,Ns),vr.matrixWorld=Mh,vr.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=r,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=class extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wh=new I,Eh=new I,Sh=new ht,fl=new Zs,bo=new hi,zl=class extends dn{constructor(e=new Ke,t=new Ol){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)wh.fromBufferAttribute(t,s-1),Eh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=wh.distanceTo(Eh);e.setAttribute("lineDistance",new Ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Sh.copy(s).invert(),fl.copy(e.ray).applyMatrix4(Sh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,u=new I,h=new I,f=new I,d=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){let m=Math.max(0,a.start),M=Math.min(g.count,a.start+a.count);for(let v=m,x=M-1;v<x;v+=d){let T=g.getX(v),E=g.getX(v+1);if(c.fromBufferAttribute(p,T),u.fromBufferAttribute(p,E),fl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let P=e.ray.origin.distanceTo(f);P<e.near||P>e.far||t.push({distance:P,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),M=Math.min(p.count,a.start+a.count);for(let v=m,x=M-1;v<x;v+=d){if(c.fromBufferAttribute(p,v),u.fromBufferAttribute(p,v+1),fl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(f);E<e.near||E>e.far||t.push({distance:E,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Th=new I,Ah=new I,js=class extends zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Th.fromBufferAttribute(t,s),Ah.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Th.distanceTo(Ah);e.setAttribute("lineDistance",new Ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bl=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rh=new ht,kl=new Zs,wo=new hi,Eo=new I,Fi=class extends dn{constructor(e=new Ke,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Rh.copy(s).invert(),kl.copy(e.ray).applyMatrix4(Rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,y=d;g<y;g++){let p=c.getX(g);Eo.fromBufferAttribute(h,p),Ch(Eo,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,y=d;g<y;g++)Eo.fromBufferAttribute(h,g),Ch(Eo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ch(n,e,t,i,s,r,a){let o=kl.distanceSqToPoint(n);if(o<t){let l=new I;kl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Yo=class extends Ct{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:yt,this.magFilter=r!==void 0?r:yt,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Kt=class extends Ct{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,l=new ht;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends xn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new xe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends Cr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var So=new I,dl=new fc,pl=new fc,ml=new fc,fi=class extends xn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(So.subVectors(s[0],s[1]).add(s[0]),c=So);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=So),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),dl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,y,p),pl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,y,p),ml.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,y,p)}else this.curveType==="catmullrom"&&(dl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),pl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ml.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(dl.calc(l),pl.calc(l),ml.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ph(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Vx(n,e){let t=1-n;return t*t*e}function Gx(n,e){return 2*(1-n)*n*e}function Wx(n,e){return n*n*e}function br(n,e,t,i){return Vx(n,e)+Gx(n,t)+Wx(n,i)}function Xx(n,e){let t=1-n;return t*t*t*e}function qx(n,e){let t=1-n;return 3*t*t*n*e}function Yx(n,e){return 3*(1-n)*n*n*e}function Zx(n,e){return n*n*n*e}function wr(n,e,t,i,s){return Xx(n,e)+qx(n,t)+Yx(n,i)+Zx(n,s)}var Zo=class extends xn{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends xn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y),wr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends xn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends xn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends xn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(br(e,s.x,r.x,a.x),br(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends xn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(br(e,s.x,r.x,a.x),br(e,s.y,r.y,a.y),br(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Ph(o,l.x,c.x,u.x,h.x),Ph(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:fi,CubicBezierCurve:Zo,CubicBezierCurve3:Vl,EllipseCurve:Cr,LineCurve:$o,LineCurve3:Gl,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Ko,SplineCurve:jo}),Wl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Qo[s.type]().fromJSON(s))}return this}},Oi=class extends Wl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $o(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Jo(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Zo(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new jo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Cr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xl=class n extends Ke{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new I,f=new xe,d=new I,g=new I,y=new I,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let M=0;M<=t;M++){let v=i+M*u*s,x=Math.sin(v),T=Math.cos(v);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*x,h.y=e[E].y,h.z=e[E].x*T,a.push(h.x,h.y,h.z),f.x=M/t,f.y=E/(e.length-1),o.push(f.x,f.y);let A=l[3*E+0]*x,P=l[3*E+1],B=l[3*E+0]*T;c.push(A,P,B)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let x=v+M*e.length,T=x,E=x+e.length,A=x+e.length+1,P=x+1;r.push(T,E,P),r.push(A,P,E)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ea=class n extends Xl{constructor(e=1,t=1,i=4,s=8){let r=new Oi;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Ln=class n extends Ke{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],p=i/2,m=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function M(){let x=new I,T=new I,E=0,A=(t-e)/i;for(let P=0;P<=r;P++){let B=[],_=P/r,S=_*(t-e)+e;for(let V=0;V<=s;V++){let j=V/s,U=j*l+o,G=Math.sin(U),W=Math.cos(U);T.x=S*G,T.y=-_*i+p,T.z=S*W,h.push(T.x,T.y,T.z),x.set(G,A,W).normalize(),f.push(x.x,x.y,x.z),d.push(j,1-_),B.push(g++)}y.push(B)}for(let P=0;P<s;P++)for(let B=0;B<r;B++){let _=y[B][P],S=y[B+1][P],V=y[B+1][P+1],j=y[B][P+1];u.push(_,S,j),u.push(S,V,j),E+=6}c.addGroup(m,E,0),m+=E}function v(x){let T=g,E=new xe,A=new I,P=0,B=x===!0?e:t,_=x===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,p*_,0),f.push(0,_,0),d.push(.5,.5),g++;let S=g;for(let V=0;V<=s;V++){let U=V/s*l+o,G=Math.cos(U),W=Math.sin(U);A.x=B*W,A.y=p*_,A.z=B*G,h.push(A.x,A.y,A.z),f.push(0,_,0),E.x=G*.5+.5,E.y=W*.5*_+.5,d.push(E.x,E.y),g++}for(let V=0;V<s;V++){let j=T+V,U=S+V;x===!0?u.push(U,U+1,j):u.push(U+1,U,j),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ql=class n extends Ke{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new I,x=new I,T=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],v),d(t[E+1],x),d(t[E+2],T),l(v,x,T,M)}function l(M,v,x,T){let E=T+1,A=[];for(let P=0;P<=E;P++){A[P]=[];let B=M.clone().lerp(x,P/E),_=v.clone().lerp(x,P/E),S=E-P;for(let V=0;V<=S;V++)V===0&&P===E?A[P][V]=B:A[P][V]=B.clone().lerp(_,V/S)}for(let P=0;P<E;P++)for(let B=0;B<2*(E-P)-1;B++){let _=Math.floor(B/2);B%2===0?(f(A[P][_+1]),f(A[P+1][_]),f(A[P][_])):(f(A[P][_+1]),f(A[P+1][_+1]),f(A[P+1][_]))}}function c(M){let v=new I;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function u(){let M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=p(M)/2/Math.PI+.5,T=m(M)/Math.PI+.5;a.push(x,1-T)}g(),h()}function h(){for(let M=0;M<a.length;M+=6){let v=a[M+0],x=a[M+2],T=a[M+4],E=Math.max(v,x,T),A=Math.min(v,x,T);E>.9&&A<.1&&(v<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,v){let x=M*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let M=new I,v=new I,x=new I,T=new I,E=new xe,A=new xe,P=new xe;for(let B=0,_=0;B<r.length;B+=9,_+=6){M.set(r[B+0],r[B+1],r[B+2]),v.set(r[B+3],r[B+4],r[B+5]),x.set(r[B+6],r[B+7],r[B+8]),E.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),P.set(a[_+4],a[_+5]),T.copy(M).add(v).add(x).divideScalar(3);let S=p(T);y(E,_+0,M,S),y(A,_+2,v,S),y(P,_+4,x,S)}}function y(M,v,x,T){T<0&&M.x===1&&(a[v]=M.x-1),x.x===0&&x.z===0&&(a[v]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var di=class extends Oi{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Oi().fromJSON(s))}return this}},$x={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=sf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,d;if(i&&(r=ey(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<s;g+=t)h=n[g],f=n[g+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return Pr(r,a,t,o,l,d,0),a}};function sf(n,e,t,i,s){let r,a;if(s===hy(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Lh(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Lh(r,n[r],n[r+1],a);return a&&aa(a,a.next)&&(Ir(a),a=a.next),a}function rs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(aa(t,t.next)||vt(t.prev,t,t.next)===0)){if(Ir(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Pr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&ry(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Kx(n,i,s,r):Jx(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ir(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=jx(rs(n),e,t),Pr(n,e,t,i,s,r,2)):a===2&&Qx(n,e,t,i,s,r):Pr(rs(n),e,t,i,s,r,1);break}}}function Jx(n){let e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&ks(s,o,r,l,a,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,y=o>l?o>c?o:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,m=Yl(d,g,e,t,i),M=Yl(y,p,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=M;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&ks(o,u,l,h,c,f,v.x,v.y)&&vt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&ks(o,u,l,h,c,f,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&ks(o,u,l,h,c,f,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&ks(o,u,l,h,c,f,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function jx(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!aa(s,r)&&rf(s,i,i.next,r)&&Lr(s,r)&&Lr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Ir(i),Ir(i.next),i=n=r),i=i.next}while(i!==n);return rs(i)}function Qx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ly(a,o)){let l=of(a,o);a=rs(a,a.next),l=rs(l,l.next),Pr(a,e,t,i,s,r,0),Pr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function ey(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=sf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(ay(c));for(s.sort(ty),r=0;r<s.length;r++)t=ny(s[r],t);return t}function ty(n,e){return n.x-e.x}function ny(n,e){let t=iy(n,e);if(!t)return e;let i=of(t,n);return rs(i,i.next),rs(t,t.next)}function iy(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ks(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Lr(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&sy(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function sy(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function ry(n,e,t,i){let s=n;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,oy(s)}function oy(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Yl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ay(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ks(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ly(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!cy(n,e)&&(Lr(n,e)&&Lr(e,n)&&uy(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||aa(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function aa(n,e){return n.x===e.x&&n.y===e.y}function rf(n,e,t,i){let s=Ao(vt(n,e,t)),r=Ao(vt(n,e,i)),a=Ao(vt(t,i,n)),o=Ao(vt(t,i,e));return!!(s!==r&&a!==o||s===0&&To(n,t,e)||r===0&&To(n,i,e)||a===0&&To(t,n,i)||o===0&&To(t,e,i))}function To(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ao(n){return n>0?1:n<0?-1:0}function cy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Lr(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function uy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function of(n,e){let t=new Zl(n.i,n.x,n.y),i=new Zl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lh(n,e,t,i){let s=new Zl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ir(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Li=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ih(e),Dh(i,e);let a=e.length;t.forEach(Ih);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Dh(i,t[l]);let o=$x.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ih(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Qs=class n extends Ke{constructor(e=new di([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:fy,v,x=!1,T,E,A,P;m&&(v=m.getSpacedPoints(u),x=!0,f=!1,T=m.computeFrenetFrames(u,!1),E=new I,A=new I,P=new I),f||(p=0,d=0,g=0,y=0);let B=o.extractPoints(c),_=B.shape,S=B.holes;if(!Li.isClockWise(_)){_=_.reverse();for(let C=0,ae=S.length;C<ae;C++){let z=S[C];Li.isClockWise(z)&&(S[C]=z.reverse())}}let j=Li.triangulateShape(_,S),U=_;for(let C=0,ae=S.length;C<ae;C++){let z=S[C];_=_.concat(z)}function G(C,ae,z){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(ae,z)}let W=_.length,te=j.length;function Z(C,ae,z){let Y,N,oe,Q=C.x-ae.x,w=C.y-ae.y,b=z.x-C.x,k=z.y-C.y,ue=Q*Q+w*w,he=Q*k-w*b;if(Math.abs(he)>Number.EPSILON){let ce=Math.sqrt(ue),Se=Math.sqrt(b*b+k*k),be=ae.x-w/ce,Pe=ae.y+Q/ce,ze=z.x-k/Se,Le=z.y+b/Se,X=((ze-be)*k-(Le-Pe)*b)/(Q*k-w*b);Y=be+Q*X-C.x,N=Pe+w*X-C.y;let me=Y*Y+N*N;if(me<=2)return new xe(Y,N);oe=Math.sqrt(me/2)}else{let ce=!1;Q>Number.EPSILON?b>Number.EPSILON&&(ce=!0):Q<-Number.EPSILON?b<-Number.EPSILON&&(ce=!0):Math.sign(w)===Math.sign(k)&&(ce=!0),ce?(Y=-w,N=Q,oe=Math.sqrt(ue)):(Y=Q,N=w,oe=Math.sqrt(ue/2))}return new xe(Y/oe,N/oe)}let q=[];for(let C=0,ae=U.length,z=ae-1,Y=C+1;C<ae;C++,z++,Y++)z===ae&&(z=0),Y===ae&&(Y=0),q[C]=Z(U[C],U[z],U[Y]);let ne=[],ie,fe=q.concat();for(let C=0,ae=S.length;C<ae;C++){let z=S[C];ie=[];for(let Y=0,N=z.length,oe=N-1,Q=Y+1;Y<N;Y++,oe++,Q++)oe===N&&(oe=0),Q===N&&(Q=0),ie[Y]=Z(z[Y],z[oe],z[Q]);ne.push(ie),fe=fe.concat(ie)}for(let C=0;C<p;C++){let ae=C/p,z=d*Math.cos(ae*Math.PI/2),Y=g*Math.sin(ae*Math.PI/2)+y;for(let N=0,oe=U.length;N<oe;N++){let Q=G(U[N],q[N],Y);H(Q.x,Q.y,-z)}for(let N=0,oe=S.length;N<oe;N++){let Q=S[N];ie=ne[N];for(let w=0,b=Q.length;w<b;w++){let k=G(Q[w],ie[w],Y);H(k.x,k.y,-z)}}}let we=g+y;for(let C=0;C<W;C++){let ae=f?G(_[C],fe[C],we):_[C];x?(A.copy(T.normals[0]).multiplyScalar(ae.x),E.copy(T.binormals[0]).multiplyScalar(ae.y),P.copy(v[0]).add(A).add(E),H(P.x,P.y,P.z)):H(ae.x,ae.y,0)}for(let C=1;C<=u;C++)for(let ae=0;ae<W;ae++){let z=f?G(_[ae],fe[ae],we):_[ae];x?(A.copy(T.normals[C]).multiplyScalar(z.x),E.copy(T.binormals[C]).multiplyScalar(z.y),P.copy(v[C]).add(A).add(E),H(P.x,P.y,P.z)):H(z.x,z.y,h/u*C)}for(let C=p-1;C>=0;C--){let ae=C/p,z=d*Math.cos(ae*Math.PI/2),Y=g*Math.sin(ae*Math.PI/2)+y;for(let N=0,oe=U.length;N<oe;N++){let Q=G(U[N],q[N],Y);H(Q.x,Q.y,h+z)}for(let N=0,oe=S.length;N<oe;N++){let Q=S[N];ie=ne[N];for(let w=0,b=Q.length;w<b;w++){let k=G(Q[w],ie[w],Y);x?H(k.x,k.y+v[u-1].y,v[u-1].x+z):H(k.x,k.y,h+z)}}}F(),D();function F(){let C=s.length/3;if(f){let ae=0,z=W*ae;for(let Y=0;Y<te;Y++){let N=j[Y];ee(N[2]+z,N[1]+z,N[0]+z)}ae=u+p*2,z=W*ae;for(let Y=0;Y<te;Y++){let N=j[Y];ee(N[0]+z,N[1]+z,N[2]+z)}}else{for(let ae=0;ae<te;ae++){let z=j[ae];ee(z[2],z[1],z[0])}for(let ae=0;ae<te;ae++){let z=j[ae];ee(z[0]+W*u,z[1]+W*u,z[2]+W*u)}}i.addGroup(C,s.length/3-C,0)}function D(){let C=s.length/3,ae=0;O(U,ae),ae+=U.length;for(let z=0,Y=S.length;z<Y;z++){let N=S[z];O(N,ae),ae+=N.length}i.addGroup(C,s.length/3-C,1)}function O(C,ae){let z=C.length;for(;--z>=0;){let Y=z,N=z-1;N<0&&(N=C.length-1);for(let oe=0,Q=u+p*2;oe<Q;oe++){let w=W*oe,b=W*(oe+1),k=ae+Y+w,ue=ae+N+w,he=ae+N+b,ce=ae+Y+b;J(k,ue,he,ce)}}}function H(C,ae,z){l.push(C),l.push(ae),l.push(z)}function ee(C,ae,z){ve(C),ve(ae),ve(z);let Y=s.length/3,N=M.generateTopUV(i,s,Y-3,Y-2,Y-1);pe(N[0]),pe(N[1]),pe(N[2])}function J(C,ae,z,Y){ve(C),ve(ae),ve(Y),ve(ae),ve(z),ve(Y);let N=s.length/3,oe=M.generateSideWallUV(i,s,N-6,N-3,N-2,N-1);pe(oe[0]),pe(oe[1]),pe(oe[3]),pe(oe[1]),pe(oe[2]),pe(oe[3])}function ve(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function pe(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return dy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qo[s.type]().fromJSON(s)),new n(i,e.options)}},fy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-h),new xe(f,1-g),new xe(y,1-m)]:[new xe(o,1-l),new xe(u,1-h),new xe(d,1-g),new xe(p,1-m)]}};function dy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ta=class n extends ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var na=class n extends Ke{constructor(e=new di([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Li.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];Li.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=Li.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],v=M[0]+h,x=M[1]+h,T=M[2]+h;i.push(v,x,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return py(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function py(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Wn=class n extends Ke{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,f=new I,d=[],g=[],y=[],p=[];for(let m=0;m<=i;m++){let M=[],v=m/i,x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(E+x,1-v),M.push(c++)}u.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let v=u[m][M+1],x=u[m][M],T=u[m+1][M],E=u[m+1][M+1];(m!==0||a>0)&&d.push(v,x,E),(m!==i-1||l<Math.PI)&&d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var er=class n extends Ke{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new I,h=new I,f=new I;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(y),h.y=(e+t*Math.cos(p))*Math.sin(y),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(y,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xn=class n extends Ke{constructor(e=new Ko(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new xe,u=new I,h=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(d,2));function y(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),M(),m()}function p(v){u=e.getPointAt(v/t,u);let x=a.normals[v],T=a.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,P=Math.sin(A),B=-Math.cos(A);l.x=B*x.x+P*T.x,l.y=B*x.y+P*T.y,l.z=B*x.z+P*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let T=(s+1)*(v-1)+(x-1),E=(s+1)*v+(x-1),A=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(T,E,P),g.push(E,A,P)}}function M(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)c.x=v/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Qo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ro(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function my(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var tr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends tr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,o=2*t-i;break;case Lu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,l=2*i-t;break;case Lu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,M=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*y+.5*g,x=d*p-d*y;for(let T=0;T!==o;++T)r[T]=m*a[u+T]+M*a[c+T]+v*a[l+T]+x*a[h+T];return r}},Jl=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Kl=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&my(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Lo;var os=class extends In{};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Po;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends In{};jl.prototype.ValueTypeName="color";var Ql=class extends In{};Ql.prototype.ValueTypeName="number";var ec=class extends tr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ot.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends In{InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.DefaultInterpolation=Lo;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends In{};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Po;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends In{};tc.prototype.ValueTypeName="vector";var nc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},gy=new nc,ic=class{constructor(e){this.manager=e!==void 0?e:gy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ht=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var dc="\\[\\]\\.:\\/",vy=new RegExp("["+dc+"]","g"),pc="[^"+dc+"]",xy="[^"+dc.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",pc),_y=/(WCOD+)?/.source.replace("WCOD",xy),My=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),by=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),wy=new RegExp("^"+yy+_y+My+by+"$"),Ey=["material","materials","bones","map"],sc=class{constructor(e,t,i){let s=i||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(e){let t=wy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=sc;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u1=new Float32Array(1);var ia=class{constructor(e,t,i=0,s=1/0){this.ray=new Zs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return rc(e,this,i,t),i.sort(Uh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)rc(e[s],this,i,t);return i.sort(Uh),i}};function Uh(n,e){return n.distance-e.distance}function rc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)rc(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var Sy=new Rr(-1,1,1,-1,0,1),mc=class extends Ke{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},Ty=new mc,us=class{constructor(e){this._mesh=new He(Ty,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ir=n=>new Be(n),Ay=new I(.118,.262,-1).normalize(),Re={uTime:{value:0},uZoom:{value:0},uCam:{value:new I},uHillX:{value:5},uLow:{value:0},uRain:{value:0},uSnow:{value:0},uCloud:{value:0},uSun:{value:0},uDay:{value:0},uWarm:{value:0},uFrost:{value:0},uHeat:{value:0},uFlash:{value:0},uLit:{value:1},uPhase:{value:new xe(1,0)},uGreen:{value:new I(1,1,1)},uPtr:{value:new it(0,0,0,0)},uShock:{value:new it(0,0,-99,0)},uCalm:{value:0},uBlast:{value:[0,1,2,3].map(()=>new it(0,0,-99,0))},uBlastOn:{value:0},uSpark:{value:new it(0,0,-40,0)},cSpark:{value:new Be(1,.62,.3)},uAmb:{value:new Be(1,1,1)},cClk:{value:ir(8327705)},uNoise:{value:null},uMoon:{value:Ay},cMoon:{value:ir(16771528)},cGlow:{value:ir(9413542)},cMist:{value:ir(4939880)},cZen:{value:ir(726300)},cInk:{value:ir(857369)}};function lf(){let e=new Uint8Array(262144),t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=i()*255;let s=new Ni(e,256,256);return s.wrapS=s.wrapT=Er,s.magFilter=s.minFilter=yt,s.needsUpdate=!0,s}var af=`
uniform float uTime,uHillX,uLow,uRain,uSnow,uCloud,uSun,uDay,uWarm,uFrost,uHeat,uFlash,uLit; uniform vec2 uPhase; uniform vec4 uPtr,uShock; uniform float uCalm; uniform vec4 uBlast[4]; uniform float uBlastOn; uniform vec4 uSpark; uniform vec3 cSpark; uniform vec3 uGreen; uniform vec3 uAmb,cClk; uniform vec3 uCam,uMoon,cMoon,cGlow,cMist,cZen,cInk; uniform sampler2D uNoise;
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*n2(p); p=p*2.03+17.; a*=.5; } return s; }
float terrain(vec2 p){
  float h=.22*sin(p.x*.35+1.3)*cos(p.y*.3)+.1*sin(p.x*.9+p.y*.7);
  h+=2.4*smoothstep(-14.,-62.,p.y);
  vec2 d=vec2(p.x-uHillX,p.y+42.);
  return h+4.3*exp(-(d.x*d.x/190.+d.y*d.y/150.));
}
// Steady breeze, plus a gust front that rolls across the whole field every eight seconds or so.
// Each clash of swords throws a ring of wind across the field, on top of (and through) the breeze.
float blast(vec2 p){ float s=0.; if(uBlastOn>.5) for(int i=0;i<4;i++){ float st=uTime-uBlast[i].z,fr=length(p-uBlast[i].xy)-st*27.; s+=uBlast[i].w*step(0.,st)*exp(-st*.55)*exp(-fr*fr/(fr>0.?3.:34.)); } return s; }
float gust(vec2 p){ float b=smoothstep(.36,.78,fbm(p*vec2(.14,.22)-vec2(uTime*.95,uTime*.12)));
  float r=fract((uTime*7.4-p.x-p.y*.4+5.*n2(p*.16+3.))/60.); return (b*.72+.72*smoothstep(0.,.07,r)*exp(-r*4.6))*(1.-.88*uCalm)+blast(p)+max(-uCalm,0.)*(1.05+.7*n2(p*.22-vec2(uTime*2.6,uTime*.4))); }
vec3 mistCol(vec3 rd){ float m=max(dot(rd,uMoon),0.)*(1.-.12*uCloud); return mix(cMist*.62,cGlow,.75*pow(m,7.))+cMoon*.22*pow(m,40.)+cGlow*uFlash*.5+cSpark*uSpark.w*.42*exp(-(1.-dot(rd,normalize(uSpark.xyz-uCam)))*95.); }
vec3 applyMist(vec3 c,vec3 w){ c*=uAmb*(1.+uFlash*1.6); vec3 sv=w-uSpark.xyz; c*=1.+cSpark*uSpark.w*9./(1.+dot(sv,sv)*.02);
  vec3 v=w-uCam; float d=length(v); float f=1.-exp(-pow(d*.0245,1.45));
  f=clamp(f+ (.34+.2*max(uRain,uSnow))*smoothstep(6.,26.,d)*exp(-max(w.y+.2,0.)*.55),0.,1.);
  return mix(c,mistCol(v/d),f*.97);
}
`,_n=(n,e,t=Re.uHillX.value)=>{let i=(s,r,a)=>(a=Math.min(1,Math.max(0,(a-s)/(r-s))),a*a*(3-2*a));return .22*Math.sin(n*.35+1.3)*Math.cos(e*.3)+.1*Math.sin(n*.9+e*.7)+2.4*i(-14,-62,e)+4.3*Math.exp(-((n-t)**2/190+(e+42)**2/150))};function ot(n){let e=!!n.transparent,t=n.blending===nn,i=new st({...n,uniforms:{...n.uniforms||{}},vertexShader:af+n.vertexShader,fragmentShader:af+n.fragmentShader.replace(/}\s*$/," vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);"+(e?"":" gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);")+" }")});return e&&(i.blending=pi,i.blendSrc=ts,i.blendDst=t?pn:ns,i.blendSrcAlpha=ls,i.blendDstAlpha=pn),Object.assign(i.uniforms,Re),i}var Dn=n=>()=>(n=n*16807%2147483647)/2147483647;function Ur(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ke,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=cf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let y=0;y<a[u].length;++y)d.push(a[u][y][f]);let g=cf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function cf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new kt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let y=u.getComponent(f,g);o.setComponent(f+h,g,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var gc=(n,e,t)=>{let i=new Ke;return i.setAttribute("position",new Ee(n,3)),i.setAttribute("g",new Ee(e,4)),i.setIndex(t),i.computeVertexNormals(),i.toNonIndexed()};function Nr(n,e,t,i,s=0,r=44){let a=[],o=[],l=[],c=n.length;return n.forEach(([h,f],d)=>{for(let g=0;g<=r;g++){let y=Math.PI/2+(g/r-.5)*Math.PI*2,p=i?0:.0035*Math.sin(y*7+f*1.3+t)+.0025*Math.sin(y*13-f*2.1);if(a.push(e+Math.cos(y)*(h+p)-s*(f-2.85),f,Math.sin(y)*(h+p)),o.push(f,(g/r-.5)*Math.PI*2*n[0][0],t,i),d<c-1&&g<r){let m=d*(r+1)+g;l.push(m,m+r+1,m+1,m+1,m+r+1,m+r+2)}}}),gc(a,o,l)}function hs({L:n,h:e,d:t,x:i=0,y:s=0,z:r=0,up:a=0,seed:o=0,kind:l=0,n:c=1,b:u=.018,flare:h=0,roof:f=0,stand:d=!1}){let g=e/2,y=t/2,p=f?[[y,-g],[y,-g+.05],[0,g],[-y,-g+.05],[-y,-g]]:[[y,-g+u],[y,g-u],[y-u,g],[-y+u,g],[-y,g-u],[-y,-g+u],[-y+u,-g],[y-u,-g]],m=[],M=0,v=(x,T)=>{let E=x*n/2+Math.sign(x)*Math.pow(Math.abs(x),8)*h*T[1]/g,A=T[1]+a*Math.pow(Math.abs(x),2.6);return d?[i+T[1],s+E,r+T[0]]:[i+E,s+A,r+T[0]]};p.forEach((x,T)=>{let E=p[(T+1)%p.length],A=[],P=[],B=[],_=Math.hypot(E[0]-x[0],E[1]-x[1]);for(let S=0;S<=c;S++){let V=S/c*2-1;if(A.push(...v(V,x),...v(V,E)),P.push(V*n/2,M,o,l,V*n/2,M+_,o,l),S<c){let j=S*2;d?B.push(j,j+1,j+2,j+1,j+3,j+2):B.push(j,j+2,j+1,j+1,j+2,j+3)}}M+=_,m.push(gc(A,P,B))});for(let x of[-1,1]){let T=[],E=[],A=[];p.forEach(P=>{T.push(...v(x,P)),E.push(P[0],P[1],o,l===3?3:5)});for(let P=1;P<p.length-1;P++)x>0!==d?A.push(0,P+1,P):A.push(0,P,P+1);m.push(gc(T,E,A))}return m}function uf(){let n=[],e=[];for(let t=0;t<=22;t++){let i=t/22;e.push([.262-.05*i+.008*Math.sin(i*3.14),.2+i*5.2])}for(let t of[-1,1]){let i=t*2.15,s=t*.035;n.push(Nr(e,i,t*3.7+9,0,s),Nr([[.284,.24],[.29,.27],[.283,.98],[.274,1],[.256,1]],i,t+20,1,s),Nr([[.292,.86],[.3,.865],[.3,.905],[.29,.91]],i,t+30,1,s)),n.push(Nr([[.5,-.1],[.5,.06],[.47,.15],[.4,.22],[.31,.255],[.2,.26]],t*2.245,t+2,2),Nr([[.215,5.3],[.3,5.33],[.315,5.36],[.315,5.41],[.29,5.44],[.1,5.44]],i,t+5,0,s));for(let r of[-1,1])n.push(...hs({L:.2,h:.075,d:.25,x:t*2.09+r*.31,y:4.735,seed:t*2+r*.7+40,flare:-r*0}),...hs({L:.17,h:.05,d:.24,x:t*2.09+r*.3,y:4.375,seed:t*3+r+50}))}return n.push(...hs({L:5.95,h:.3,d:.2,y:4.55,seed:1.3,n:4}),...hs({L:.72,h:.34,d:.17,y:5.07,seed:4.1,stand:!0})),n.push(...hs({L:6.5,h:.3,d:.38,y:5.59,up:.3,seed:6.6,n:36,flare:.07,b:.022}),...hs({L:7,h:.17,d:.5,y:5.83,up:.345,seed:8.2,n:36,flare:.06}),...hs({L:7.22,h:.2,d:.68,y:6.01,up:.36,seed:11,n:36,flare:.05,kind:3,roof:1})),Ur(n)}function hf(){let n=t=>new I(t*2.02,4.2-.42*(1-t*t),.2),e=[];for(let t=0;t<3;t++){let i=[];for(let s=0;s<=110;s++){let r=s/55-1,a=r*31+t*2.0944,o=.046*(1.12-.35*Math.abs(r)),l=n(r);i.push(l.add(new I(0,Math.sin(a)*o,Math.cos(a)*o)))}e.push(new Xn(new fi(i),220,.047,7))}return Ur(e)}var la=(()=>{let n=new Image,e=new Ct(n);return e.colorSpace=Rt,e.generateMipmaps=!0,n.onload=()=>{e.needsUpdate=!0},n.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADQCAAAAADdOTuRAAAOm0lEQVR4Xu1beXhURRKvOZKQSUgiSQiQcEREiAorK0YOAVkERAE/8AB1UURARAEVFPHCXeVSObxAREQQURAQZEVX5ZAgq4Qb5EgwQggRyEXIPZlJ+3VVv5n33rz35j0w/+w3vz8g87q7qqu7urq6uhoghBBCCOGvwg+M1a5u/VdR08BSxhgre7j+OIzlDBhbHlFfLFrWEYefEuuLw2ZiwLKvrCcOwwUDdrZz/XBwVUgc3A9a4mA3WbvyG6liWCOTTQhmGcAXPrInLDEwjahKaYysTYJpCSp+lPpy1nSnLA0RHBV0vXn1xMAt6B70WGLg1K4d2dt95vdKRVlz8WsV/z+8VevWqS1aJMTF1BZmbV9zRJ+nTbvIdrQtsNxjx3NycnKqeJWoLsuaUVVWVOSMaqycu41j8y2JBQBPSDrD6vJ3Z2SeErZID9mNrTKI/kOXmCZWWGUAQ60xqGtjmcNGSxzKRusw0JlkAIjJ6KDfqerymlp3rbu21n2xuLgo/7cTuqtPnwEkZ6QGcli/K/dUbmm51/SAGDCAxPVdoWTHzkPnClzxU29Hkuda1pgmbQIRT/VwUDXbKZqRF0y0uiR0J/qVyr3AFtXIaAQQOqZCjcfpwzfFAM6Epk2aNklOTm4aG2WDmrxjG74sNOi0bg/Cmsfba901FZWVTlfKjYuoXnUVczUIoOZd8Iz1mXm72soy2Bh0pALQ5pwVBuyf1mc27XcrHH7WZaA7yUfT191s3K3yQrfHW1vrri0/f2q/blWDwQtfohLcW1FaeL7g3MWyu7oBjPys2vqwqGD7gDF2fsU6Dw3W177iVmWMFVlzLrQRtnRhPwf8jTabcpll+jdfdMOlRi27xusQMIf1JMAkqm1r2KzVVd3c/MuyjvGRriY93yxjrHD79L7RmuSMFdjusDuGLaGG61ikKy4uLkbXk/L89NnKsgAmWgzim7dISUlulhDfKMqcjD4UvT5HbciVDJo/0jSlVUurZOX4ecgfRp1yFVlZXZo4nqBkoBzRyueN2JvC1Sr1Vc/BjOeMpt39695DeacLaqpsERGL+iLDrKmuhjExsbGxMTENGzZ0nR+zIUg/emdpSP7DQ71H5jDG3pY1Timhik/KCdpNHEOd4wqp5YU1T6Tj+ZgV8XFN5QZ8vmxIB9ACdHcxNXRypB5kdQdn93ACtKtFGqOwdAH/c02Yv+Zr1JGCtpY52FqJVfkqUviKCDyAPzaE+8g5thKHUymWORBs927n7fOF4nUkcrLdq0kBfcpqdWkc7l6EzfuL1i2JGhvqp/ag+HTmukvisA+bvy+1jRHUuCrFio9SAKC43yVw6IQES3yukE2cEb6I7rqZZS0dwBWqvdgrmHearhHUBbnXLwJAZJteD06d97lXiCBwaqIDgEaR4ztxAjKNx0XDqpIqJWE/tsZBolhufLXIJscEnqX+HtIjjvjeBhNkFVZeYYIwwf4xtXvX6R8DDXh7geOA7HteH7McnqRWPzgBhvymI0TVj1O4/t8iL677QNIvCdq203Y6mVc4kV7C/eN+fa5NiY+010aRE5V5sqqy4MyZnCxxIl87RN7t/HHBzCnHPdirC+2UAu+mvt6gGobUGqWIq5OCjtNQtHGe21QVDxKhhur26mkqCrbqRpICPaUmtIcYiEOPHy3RiZEhK6CKAhNoxX4YICiaPsZwJvw2FQDeV6uBYhNS43mqvUVm+AU2UEkSQPzDJccXjewgdTSpTMWhKk1fi2ZNwbKszlyBwBabEB8fGxsbGxfXICxdBCRKWSwpX8WujC/Rr54yS9XNAzfpnHlsuG0xdv4quOdo9uliyZbp4xhXUvsmdYXZ2prkXEEVizoAhB01ICvHGgdAnLqy+2otDmFrqWFxR17aU2U9dfE6ACTsUhW/p8EgbB1VKrmRCmfq05ShdCFuqdHLlbWlM4/MVIStGox0c/uLCJnjI1mQ92IeS47jxdULfy2qDI+MjE6MdtSU52f/Uiv6etsCeWzjcHuVCI1ezKcubG7iV7HxtKufWPEo1zuyzPpRTeeIY34p5ivpO14rp7Kq5xRbX4Nbxo/rL51fxpECaOsHwtZjMbnP5S+pXLy2u2nb2mR0jTIaqwSJatpvmLxy7xEtP+aKjpPXdjfoHcAIEtKwTgD85+SSkn1BmloPSFiJvnP9sdZ3ghVvBiO0YD6aZpkBhZoDD5KGsCJBeX0zuIgM6F/TsCJBKVKV7hFMwgqDkjpOVD9yc/k4zdfZ3y+fji6+YowFW41qWBki2AwAr9ajAJDsYTPqkz7AKwPrl34IIYQQQgghhBDC/zE0g4Ip0Vn9usQf+eJ8fQk+y4N+dPkYXQbW8rwCQGFxxthUHQ4JF/ZMjLkc8UTwjDEKfwUg+gJjF+ddRtYgv88lBIQeCXN5WekU4+iiEUTyJGPvatdKpWDVd+aj4Wr8V0igdy39CZUfCojSmsUzRGCXXn0pnrzSLEEVXGeJAcXAtPC2EPHeS+Mgrj8O6F9sJonMwfxLGiSbuNCknB9I8kfZ/HhPiDDuUkToSo2l7MN9LP/pgEhzZ8EA8+6sgrTUK24KXPzHty4VEdsF4rDFmLjmOfl6uv78eA+1reRhln6LVYQkDaMYjDXQDVGpb+Qz8fcDKiILSYK3rEsQfie2edkXIaUIzjyVCT1NlI8ZM9DCAOzZfp+hGSOmU3VlMZ4+/8O6BHijV/eYFJxLly7aC5SkKIQHxy1LkIK3Sj4rF5crBFinWnWj8Lv5AFj/9uKODSfvtG+BiisFtketpxQI1rVWaqRzvcmcMzCuN94RDZLKB4v+n8GrOzkolL3O7AiFdaMbei/amPVSs8Yi16tK3CnIQMF4C+Y0UXate5MgZPtaCHBfYEcfxaK1QSSQ5XgVbPJfSr7T9wI2nCjM3YzPAulQFi4m27s6tUttFOUuz8vek2vA0D76vOgvY9mYBtBJZNt9p2VRKEuhelLXiTso/QKR85YkvRZi5/mqlt8HkCbSGk6rMm7AeWXv0bN0M153DzXIj0mTNmPGnmqVR51y+zbmsNa9R/5r2baTwa7XdqUbDNSgE5K00oChc9Tn2SXbcs1efDHPCwbhzAbTlberO3jdG4PkRTNvsTK3YLXiOlWF6/7nnzRWxvUkMlv2RYGaXYunDLu5bSM7LFEWLDPSX/vL/g7jPWgLZeO6nc8P6rcDvy300ZmirCOS2/QwWHIe93tmcmG7jvUnNu15GnM0KO3En7R1l5JBsOS+9iex/icwne3HHbShlMfChBLSDbw/C7iDjEHejOHB/NYk1NEt4eA8yYrw+iucx8Y5hINBSub38CMlHatc9VDgbbcajm24LPkuOZex6mG8PEI4pJFYOZa4yTI6pQxVU/Hz6bxxBeaOD2KM1d2NRFcjTUqf4vadMbbAP9bfCAnNvAXqg+JS75BSFfLi+aGM4aUsPCzIlU6WDOZ8+kI3McZIxvH9hCrdgM128Kl9B/8k72Kxb073igQP4dCaeCMShiqeI05hw4jSrQDwBv5FW+sRHwNWdg9+6UtfsoJ1X3SuTkr5/Zbafc6vP/AvTLZMoaVIy6Xuaf4plSoeCMrgOayHS7T1hE+Pi57y9PCX8G9M7RZeUQ+RFM/Xm5OM7KFgDGivPRNr7zbzsH8YGGsD8Ar+xklFNWZboZ+oMgIAiJm2o5Q4bjS5okmUfchO7L0op84Y6y0NEa/WjkZoGAhHllVfAyI35aSmBJmMeTb2AhilToTxYwjADPzFCbyLfxVHAFwhclQz7bASP2qn2sf8yMtytqh6LccQgNkSgyaUAoBOpTgvsmHi3ObR3jCj9urSPkNJWN0B5kgMRD4OegaRYmc9DNOIBC3EALQs1uBQumXW4GZoLBhrBvChYNCRfINtRETyvm8Sr4P0TMUdyl3Ru2/hiGvEzspzoHg2B6WOQIRIjhOeu1NsFXMFp056ekpKyOHJfHOgXFD7M1vquI0k71JYDPa9ROh+anXwEfqfcnU1YEPVcP808zaNs28S39cop468Xna2qUTDRntPLfnbXHd1ZfAyZvQ+lY4KtGDPdvVTuZMoi6Oz0cm50xuzr1JyF84pwilzEXf7s6wA4GdkQPmjmH9pHmd3+L20NkQAcVDxkOlWmWhsrnnqAHCS1a2QHpvd7iPv2ap6eiFfoUEcFo5x1/o6wYXP70k/JyKD6lWL+zjUTkkXPskYSmTs0+ASbGLbpIRDtC9u0jwyQNq5jOP3LU/7nBis0WSQLH+fMJExr4gHTsY2F9EooL1iei/PQAqTiTRqFR7yZPgOftCOE5qDNa6nXm0HAAdZuOt1R4D2CJ1zYfhZxpb7FhhuHROQknB703y89NPbKaahDPD43Hj3UoDh+weI3qEVeAPzwMQ5vzsA3/YBivXTjMTMS1llKnA9YCyTTBA9OcRQUASJMFsa4mx9HSklCT7QrmGnEzFFPBLIsmJifg80DQshjhJX9aMrTqKvXGj+k04dGcfheOAr/AV/oMJsn4wjA4ONziwcUnypQi6B7CiVgd/DyQulCMFA3P3mTzpc8ttyEG6uIms4omkzvyMt7QN6KU7XkID0IqkxnZBl6WxtxQBIr3wRiZXM8/uXU3qiLyYyPdlYvVkih7+Koiq06/by16XojTrndxZ98+x95/7O0ilQI+xAELmUVJ6EKiE9DeDve6UncIokPZdGVrYiBiY/zoow6SQ8/JzDqZW54hU86xNHTz4ClfcGLgvMtdVCmhiDx6jwI/IkfIgUJ5j7lW3vCzhBq9K1ZeAvYRhjFHQE6PGp73ED4g4qnqbq3Bh1YEH/ZkRE1MXDsECsQQYB5n6AMmnZq//WUzwj2ao3hjHoDwVG6ToK346Qo9ccAH4hndNNXm/Ok141Qk7xwiVH/MeAgXA/9O/PWuyQvw2UoZd0TmEGrQHE8zzaajThmLZT+7F2+CiRGb1TfwoAIBkDCFopzSaQPjOjlK1Xv3BQoXkWY9XdTFDTQcBrvIDDgqt5eK6Zo3QIIYQQQggy/AkcmS4nhP2kYwAAAABJRU5ErkJggg==",e})(),ca=`uniform sampler2D uHono;
  float wh(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*43.); }
  float wn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y); }
  float wf(vec2 p){ return .53*wn(p)+.27*wn(p*2.03+7.1)+.13*wn(p*4.1+13.7)+.07*wn(p*8.3+29.3); }
  vec3 timber(vec4 g,vec3 P,out float h,out float gl){ float px=length(fwidth(g.xy)),fine=smoothstep(.016,.003,px),mid=smoothstep(.09,.018,px); vec2 q=g.xy+g.z*vec2(3.17,7.73); h=0.; gl=.25;
    if(g.w>4.5){ vec2 c=g.xy-vec2(.03,-.02)+.02*vec2(wn(g.xy*9.),wn(g.xy*9.+5.)); float r=length(c),a=atan(c.y,c.x),ring=.5+.5*sin(r*150.+3.*wn(g.xy*14.)),sp=smoothstep(.06,.0,abs(sin(a*2.5+g.z))*r*4.)*step(.02,r); vec3 w=mix(vec3(.17,.125,.09),vec3(.40,.31,.22),ring*mid+.5*(1.-mid)); h=ring*.2*mid-sp; gl=.05; return w*(1.-.8*sp*mid); }
    if(g.w>2.5){ float s=wf(q*vec2(2.4,9.)),st=wn(vec2(q.x*26.,q.y*1.4)); vec3 c=mix(vec3(.035,.04,.046),vec3(.075,.105,.098),smoothstep(.5,.75,s*.7+st*.35)); h=s*.4; gl=.35; return c; }
    if(g.w>1.5){ float s=wf(P.xz*9.+P.y*7.),k=wn(vec2(atan(P.z,abs(P.x)-2.245)*40.,P.y*90.)); vec3 c=mix(vec3(.15,.155,.165),vec3(.34,.345,.35),s)*(.8+.35*k*fine+.17*(1.-fine)); float moss=smoothstep(.42,.66,wf(P.xz*5.+3.)+.25*(1.-smoothstep(0.,.26,P.y))); h=s*.7+k*.3*fine; gl=.12; return mix(c,vec3(.055,.085,.03),moss*.75); }
    if(g.w>.5){ float s=wf(q*vec2(9.,5.)),sc=smoothstep(.66,.74,wn(q*vec2(3.,40.))); h=s*.12; gl=.7; return mix(vec3(.018,.018,.021),vec3(.10,.085,.07),sc*.5*mid+.25*smoothstep(.55,.8,s)); }
    // a knot every so often, with the grain flowing round it
    vec2 cs=vec2(1.15,.30),id=floor(q/cs),kp=(id+.3+.4*vec2(wh(id+3.),wh(id+8.)))*cs,kd=(q-kp)*vec2(1.,2.6); float kr=length(kd),kn=step(.62,wh(id+17.))*exp(-kr*kr*190.);
    float flow=wf(q*vec2(.75,3.2)),y=q.y*21.+flow*7.5+kn*4.2,band=.5+.5*sin(y*2.4),late=smoothstep(.35,.95,band),fib=wn(vec2(q.x*7.,q.y*170.)),fi2=wn(vec2(q.x*2.2,q.y*60.));
    float grain=mix(.5,late*.6+fi2*.4,mid); grain=mix(grain,grain*.72+fib*.28,fine);
    // seasoning cracks run with the grain
    float cl=abs(wn(vec2(q.x*.62,q.y*8.5))-.5),cw=smoothstep(.42,.70,wn(vec2(q.x*.9+9.,q.y*2.4))),crack=smoothstep(.030*cw+.001,.002,cl)*cw*mid;
    // lacquer, thinned by weather and gone in places: lower down, along cracks, round the knots
    float low=smoothstep(2.4,.9,P.y),wear=wf(q*vec2(1.3,4.6)+21.)+.16*crack+.14*kn+.10*low+.10*(late-.5)*mid,bare=smoothstep(.60,.70,wear);
    float tone=wf(q*vec2(.5,1.7)+40.); vec3 red=mix(vec3(.50,.060,.028),vec3(.80,.165,.060),tone)*(.70+.48*grain),old=mix(vec3(.17,.125,.095),vec3(.43,.335,.25),grain);
    vec3 c=mix(red,old,bare); c=mix(c,vec3(.10,.045,.03),kn*.8*mid); c*=1.-.88*crack; float run=wn(vec2(q.y*30.,q.x*.6)); c*=.80+.26*run; c=mix(c,c*vec3(.55,.56,.50),low*.5);
    // the dedication brushed on each post, facing whoever walks in
    if(abs(P.x)>1.8&&P.y<4.2&&P.y>2.2){ vec2 u=vec2(.5-g.y/.30,(P.y-2.62)/.66); if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ float t=texture2D(uHono,u).r*smoothstep(.75,.5,wear); c=mix(c,vec3(.02,.016,.016),t*.93); } }
    h=grain*.42*mid-crack*1.7-bare*.34-kn*.35; gl=mix(.62,.07,bare)*(1.-crack); return c; }
  vec3 bump(vec3 n,vec3 p,float h,float k){ vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); vec3 s=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-k*s); }`;var vc=(n,e={},t={})=>ot({uniforms:e,...t,vertexShader:"varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${n}`});function ha(n,e,t,i=1,s=0){let r=new Pt(1,1,40,3);r.translate(.5,0,0);let a=new He(r,ot({side:tt,uniforms:{uL:{value:n},uH:{value:e},uA:{value:i},uS:{value:s},uC:{value:new Be(t)}},vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }"}));return a.frustumCulled=!1,a}var Ry=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`,ua=(n,e={})=>{let t=vc(n,e,{side:tt});return t.fragmentShader=t.fragmentShader.replace("vec3 env(",Ry+`
  vec3 env(`),t};function ff(){let n=new ut,e=.72,t=(O,H)=>{O.computeVertexNormals?.();let ee=new He(O,H);return n.add(ee),ee},i=O=>{let H=-O/e;return-.034*H*H},s=150,r=15,a=[],o=[],l=[],c=[];for(let O of[1,-1]){let H=a.length/3;for(let ee=0;ee<=s;ee++){let J=ee/s,ve=-J*e,pe=.0158*(1-.2*J),C=J>.945?(J-.945)/.055:0,ae=1-Math.pow(C,1.7);for(let z=0;z<=r;z++){let Y=z/r,N=Y*2-1,oe=-.3,Q=N,w,b,k,ue=.0037*(1-.28*J)*(C?Math.max(.1,ae):1);if(N<oe){let ce=(N+1)/(oe+1);w=ue*(.74+.26*ce),b=-.17,k=1}else{let ce=(N-oe)/(1-oe);w=ue*Math.max(0,1-ce)*(1+.28*ce),b=.28+.16*ce,k=1}Q=-1+(N+1)*ae;let he=Math.hypot(b,k);if(a.push(i(ve)+Q*pe,ve,O*w),l.push(b/he,0,O*k/he),o.push(N,J),ee<s&&z<r){let ce=H+ee*(r+1)+z,Se=ce+r+1;O>0?c.push(ce,Se,ce+1,ce+1,Se,Se+1):c.push(ce,ce+1,Se,ce+1,Se+1,Se)}}}}let u=new Ke;u.setAttribute("position",new Ee(a,3)),u.setAttribute("uv",new Ee(o,2)),u.setAttribute("normal",new Ee(l,3)),u.setIndex(c),n.add(new He(u,ua(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
    float below=smoothstep(-.315,-.285,u);
    // folded grain: long, slightly swirling lines along the blade
    vec2 g=vec2(L*34.,X*900.); g.y+=3.2*fbm(vec2(L*46.,X*190.)); float hada=n2(g)*.6+n2(g*vec2(2.1,2.3)+7.)*.4;
    // temper line: slow waves with small irregular teeth
    float wv=.36+.10*(fbm(vec2(L*22.,1.))-.45)*2.+.075*sin(L*118.+2.2*n2(vec2(L*30.,4.)))+.05*(n2(vec2(L*210.,9.))-.5);
    float ha=smoothstep(wv-.03,wv+.035,u), haze=exp(-pow((u-wv)/.075,2.)), mistUp=smoothstep(wv-.34,wv,u)*(1.-ha);
    n=normalize(n+vec3((hada-.5)*.05*below,(hada-.5)*.07*below+.018*sin(L*9.),0.)); vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),5.);
    vec3 ji=world(r,.34)*vec3(.80,.86,.92)*(.80+.34*hada), shinogi=world(r,.06)*vec3(.80,.85,.9);
    vec3 frost=world(r,.95)*1.05+cGlow*(.40+.10*n2(vec2(L*900.,X*5200.)));
    vec3 c=mix(shinogi,ji,below); c=mix(c,frost*.92,ha*.74); c+=cGlow*(.34*haze+.13*mistUp)*below; c*=1.-.28*ha*smoothstep(.55,1.,u)*(1.-smoothstep(.93,1.,u));
    // the groove cut along the upper flat
    float gr=smoothstep(-.87,-.82,u)*smoothstep(-.43,-.48,u)*smoothstep(.02,.03,t)*smoothstep(.80,.78,t); float gu=(u+.65)/.22;
    c=mix(c,world(reflect(-v,normalize(vN+vec3(-gu*.85,0.,0.))),.3)*vec3(.6,.65,.7)*(.55+.45*gu*gu),gr);
    c+=cMoon*(.15*exp(-pow((u+.30)/.045,2.))+.55*smoothstep(.975,1.,u))*(.5+.5*n2(vec2(L*14.,2.)))+f*cGlow*.5;
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));let h=(O,H,ee=0,J=1)=>ua(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${J}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${ee.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${H.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*H).toFixed(1)})*(1.-${(H*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new Be(O)}}),f=h(14199118,.38,.1),d=h(12159548,.5,.22),g=h(5986904,.62,.38),y=h(3421244,.42,.08),p=(O,H,ee,J,ve,pe=1,C=8e-4)=>{let ae=new di;ae.absellipse(0,0,O-C,H-C,0,Math.PI*2);let z=new Qs(ae,{depth:ee-C*2,bevelEnabled:!0,bevelSize:C,bevelThickness:C,bevelSegments:3,curveSegments:40});z.rotateX(-Math.PI/2);let Y=z.attributes.position;if(pe!==1)for(let N=0;N<Y.count;N++){let oe=1+(pe-1)*(Y.getY(N)/ee);Y.setX(N,Y.getX(N)*oe),Y.setZ(N,Y.getZ(N)*oe)}return z.translate(0,J+C,0),t(z,ve)},m=new di;[[-.0172,-.003],[-.0172,.003],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((O,H)=>H?m.lineTo(...O):m.moveTo(...O));let M=new Qs(m,{depth:.027,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2});M.rotateX(-Math.PI/2),M.translate(0,-.0275,0);let v=h(14199118,.36,.04);v.fragmentShader=v.fragmentShader.replace("vec3 r=reflect(-v,n);","float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);"),t(M,v);let x=(O,H=144)=>{let ee=[];for(let J=0;J<H;J++){let ve=J/H*Math.PI*2,pe=O*(1+.05*Math.cos(4*ve)-.012*Math.cos(8*ve));ee.push(new xe(Math.cos(ve)*pe,Math.sin(ve)*pe*.95))}return ee},T=new di(x(.0392));for(let O of[0,1,2,3]){let H=O*Math.PI/2+Math.PI/4,ee=new Oi;ee.absellipse(Math.cos(H)*.0272,Math.sin(H)*.0258,.0074,.0031,0,Math.PI*2,!0,H+Math.PI/2),T.holes.push(ee)}for(let O of[-1,1]){let H=new Oi;H.absellipse(O*.0275,0,.0026,.0045,0,Math.PI*2,!0,0),T.holes.push(H)}let E=new Qs(T,{depth:.003,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2,curveSegments:20});E.rotateX(-Math.PI/2),E.translate(0,.003,0),t(E,g);let A=new Xn(new fi(x(.0396,72).map(O=>new I(O.x,.0046,O.y)),!0),220,.0027,12,!0);t(A,g);let P=new Xn(new fi(x(.0362,72).map(O=>new I(O.x,.007,O.y)),!0),180,45e-5,8,!0);t(P,d);let B=P.clone();B.translate(0,-.0049,0),t(B,d),p(.0212,.0122,.0017,7e-4,f),p(.0212,.0122,.0017,.0074,f);let _=.009,S=.252,V=.0168,j=.0112,U=O=>1-.085*Math.sin(Math.PI*Math.min(1,O*1.05));p(.0186,.0124,.0125,_,y),p(.019,.0128,.0016,_+.0112,d);let G=new Ln(1,1,S,72,60,!0),W=G.attributes.position;for(let O=0;O<W.count;O++){let H=W.getY(O)/S+.5,ee=U(H);W.setXYZ(O,W.getX(O)*V*ee,_+.012+H*S,W.getZ(O)*j*ee)}t(G,ua(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));let te=10,Z=S/(2*te),q=2*Z,ne=ua(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);for(let O of[1,-1]){let H=te*64,ee=8,J=[],ve=[],pe=[];for(let ae=0;ae<=H;ae++){let z=ae/H,Y=z*te*Math.PI*2,N=z*S,oe=Ae=>O*(Ae-.4*Math.sin(2*Ae)),Q=Math.cos(Y)**2,w=Math.pow(Q,5),k=(Math.round(Y/Math.PI)%2===0?1:-1)*O,ue=Z*(.97-.56*Math.pow(Q,1.2)*1.14),he=.0011+w*(k>0?.0023:6e-4),ce=oe(Y),Se=.002,be=(oe(Y+Se)-oe(Y-Se))/(2*Se),Pe=S/(te*Math.PI*2),ze=Math.hypot(V*Math.cos(ce),j*Math.sin(ce)),Le=Math.hypot(be*ze,Pe),X=be*ze/Le,me=Pe/Le;for(let Ae=0;Ae<=ee;Ae++){let K=Ae/ee*2-1,de=K*ue,ge=ce-me*de/ze*w,Ue=N+de*(X*Math.sign(be||1)*w+(1-w)),Te=he+.001*(1-K*K)*(1+.8*w)-(Math.abs(K)>.99?.0011+he*.6:0),De=U(Math.min(1,Math.max(0,Ue/S)));if(J.push(Math.sin(ge)*(V*De+Te),_+.012+Math.min(S,Math.max(0,Ue)),Math.cos(ge)*(j*De+Te)),ve.push(z*te/12,Ae/ee),ae<H&&Ae<ee){let Fe=ae*(ee+1)+Ae;pe.push(Fe,Fe+1,Fe+ee+1,Fe+1,Fe+ee+2,Fe+ee+1)}}}let C=new Ke;C.setAttribute("position",new Ee(J,3)),C.setAttribute("uv",new Ee(ve,2)),C.setIndex(pe),t(C,ne)}for(let O of[1,-1]){let H=new Wn(1,40,24),ee=H.attributes.position;for(let J=0;J<ee.count;J++){let ve=ee.getX(J),pe=ee.getY(J),C=ee.getZ(J),ae=1+.16*Math.sin(pe*11+ve*4)+.1*Math.sin(ve*13-pe*6);ee.setXYZ(J,(ve*ae+.5*Math.sin(pe*2.6))*.003,pe*.0165,C*ae*.0021)}H.translate(0,_+.012+S*(O>0?.4:.62),O*(j*.93+.0011)),t(H,f)}let ie=_+.012+S;p(.0182,.0124,.0016,ie-.0012,d);let fe=new Wn(1,56,28,0,Math.PI*2,0,Math.PI/2),we=fe.attributes.position;for(let O=0;O<we.count;O++){let H=we.getY(O),ee=Math.hypot(we.getX(O),we.getZ(O))||1,J=Math.pow(Math.max(0,1-H**3.4),.5)/ee;we.setXYZ(O,we.getX(O)*J*.018,ie+H*.0118,we.getZ(O)*J*.0122)}t(fe,y);for(let O of[1,-1]){let H=new er(.0026,8e-4,10,24);H.translate(0,ie+.0052,O*.0119),t(H,d)}let F=ha(.34,.013,10688026,.8,1.3);F.position.set(.004,ie+.004,.0128);let D=ha(.26,.011,9048084,1,4.1);return D.position.set(.004,ie+.002,.0118),n.add(F,D),n.scale.setScalar(1.72),n}function fa(){let n=new ut;n.add(new He(uf(),ot({uniforms:{uHono:{value:la}},vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vN,vW,vP; void main(){ vP=position; vG=g; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vN,vW,vP; ${ca} void main(){ float h,gl; vec3 a=timber(vG,vP,h,gl),n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; n=bump(n,vW,h,.012); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5),sky=.62+.38*n.y;
    vec3 c=a*(.20+.24*sky)+a*cMoon*.10*max(dot(n,uMoon),0.); c=mix(c,vec3(.6,.64,.67)*.55,uSnow*smoothstep(.55,.9,n.y)); c+=cMoon*(.10+.10*gl)*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`})));let e=vc("void main(){ vec3 n=normalize(vN); vec3 c=vec3(.5,.45,.33)*(.34+.3*n.y+.18*n2(vP.xy*vec2(40.,14.)))+cMoon*.05; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }"),t=vc("void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }",{},{side:tt});n.add(new He(hf(),e));for(let i of[-.6,-.2,.2,.6]){let s=new di;[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((a,o)=>o?s.lineTo(...a):s.moveTo(...a));let r=new He(new na(s),t);r.position.set(i*2.02-.1,4.16-.42*(1-i*i),.24),n.add(r)}return n}var Fr={uLeaf:{value:0},cL1:{value:new Be},cL2:{value:new Be}};function df(){let n=4242,e=()=>(n=n*16807%2147483647)/2147483647,t=new ut,i=[],s=[],r=[],a=[],o=(...x)=>new I(...x),l=(x,T,E,A,P)=>{let B=P<2?9:P<4?6:4,_=P<2?9:P<4?6:4,S=x.clone(),V=T.clone().normalize(),j=E/B,U=A,G=i.length/3,W=[];for(let Z=0;Z<=B;Z++){let q=Z/B,ne=A*(1-q*(P?.62:.5))*(P===0&&Z===0?1.65:P===0&&Z===1?1.15:1),ie=o(0,1,0).cross(V).lengthSq()<.01?o(1,0,0):o(0,1,0).cross(V).normalize(),fe=V.clone().cross(ie).normalize();for(let we=0;we<_;we++){let F=we/_*6.2832,D=ie.clone().multiplyScalar(Math.cos(F)).add(fe.clone().multiplyScalar(Math.sin(F))),O=1+(P<2?.16*Math.sin(F*3+Z*1.3):0);if(i.push(...S.clone().addScaledVector(D,ne*O).toArray()),s.push(...D.toArray()),Z<B){let H=G+Z*_+we,ee=G+Z*_+(we+1)%_;r.push(H,H+_,ee,ee,H+_,ee+_)}}(P>=3||P===2&&q>.5)&&a.push([S.clone(),P]),Z&&Z<=B&&P<5&&(P?q>.22:q>.48)&&W.push([S.clone(),V.clone(),ne,q]),V.add(o((e()-.5)*.42+(P?.02:.05),(e()-.5)*.28+(P>1?-.035:.05),(e()-.5)*.42)).normalize(),S.addScaledVector(V,j)}if(P>=5)return;let te=[0,0,0,0,0,0][P]||(P===0||P===1?5:P===2?4:3);for(let Z=0;Z<te;Z++){let q=W[Math.min(W.length-1,Math.floor((Z+.35+e()*.5)/te*W.length))];if(!q)continue;let ne=(Z/te+e()*.25)*6.2832+P,ie=o(Math.cos(ne),P<2?.42+.25*e():.12+.3*e(),Math.sin(ne)*.8),fe=q[1].clone().multiplyScalar(.5).add(ie.multiplyScalar(P?.85:1.05)).normalize();l(q[0],fe,E*(.56+.22*e())*(P?1:.92),q[2]*(.58+.16*e()),P+1)}};l(o(0,-.5,0),o(.16,1,0),3.5,.34,0);let c=new Ke;c.setAttribute("position",new Ee(i,3)),c.setAttribute("normal",new Ee(s,3)),c.setIndex(r);let u="float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);",h=ot({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${u} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`}),f=new He(c,h);f.frustumCulled=!1,t.add(f);let d=document.createElement("canvas");d.width=d.height=256;let g=d.getContext("2d");for(let x=0;x<46;x++){let T=e()*6.28,E=Math.sqrt(e())*96,A=128+Math.cos(T)*E,P=128+Math.sin(T)*E,B=13+e()*9,_=e()*6,S=150+e()*105|0;for(let V=0;V<5;V++)g.fillStyle=`rgba(${S},${S},${S},.97)`,g.beginPath(),g.ellipse(A+Math.cos(_+V*1.257)*B*.55,P+Math.sin(_+V*1.257)*B*.55,B*.52,B*.38,_+V*1.257,0,7),g.fill();g.fillStyle="rgba(120,120,120,.9)",g.beginPath(),g.arc(A,P,B*.16,0,7),g.fill()}let y=new Kt(d);y.anisotropy=4;let p=3400,m=new Ht;m.setAttribute("position",new Ee([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),m.setIndex([0,1,2,1,3,2]);let M=[];for(let x=0;x<p;x++){let T=a[Math.floor(e()*a.length)],E=.26;M.push([T[0].x+(e()-.5)*E*2,T[0].y+(e()-.42)*E*1.6,T[0].z+(e()-.5)*E*2,e()])}M.sort((x,T)=>x[2]-T[2]),m.setAttribute("aO",new pt(new Float32Array(M.flat()),4)),m.instanceCount=p;let v=new He(m,ot({side:tt,uniforms:{uT:{value:y},...Fr},vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${u} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));return v.frustumCulled=!1,t.add(v),t}function pf(){let n=new ut,e=new ut;n.add(e);let t=.6,i={uSit:{value:0},uBow:{value:0},uLook:{value:new xe},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new I(.95,.28,.3)}},s=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`,r=(F,D={})=>ot({side:tt,uniforms:i,vertexShader:s+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${D.hat?"turn(p,n);":""} ${D.wind||""} ${D.still?"":"body(p,n);"} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${F}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),a=(F,D)=>{let O=new He(F,D);return O.frustumCulled=!1,e.add(O),O},o=(F,D)=>(F.setAttribute("aP2",D.attributes.position),F.setAttribute("aN2",D.attributes.normal),F),l=(F,D)=>{let O=F.clone();return D?D(O):O.translate(0,-t,0),o(F,O)},c=(F,D,O)=>{let H=[],ee=[],J=[];for(let pe=0;pe<=D;pe++)for(let C=0;C<=F;C++)if(H.push(...O(C/F,pe/D)),ee.push(C/F,pe/D),C<F&&pe<D){let ae=pe*(F+1)+C;J.push(ae,ae+F+1,ae+1,ae+1,ae+F+1,ae+F+2)}let ve=new Ke;return ve.setAttribute("position",new Ee(H,3)),ve.setAttribute("uv",new Ee(ee,2)),ve.setIndex(J),ve.computeVertexNormals(),ve},u=Math.PI*2,h=c(72,16,(F,D)=>{let O=F*u,H=.6*D,ee=1+.018*Math.sin(O*3+1)+.012*Math.sin(O*7);return[Math.cos(O)*H*ee,.3*(1-Math.pow(D,1.18))-.028*D*D*(1+.6*Math.sin(O*2+.6)),Math.sin(O)*H*ee]});h.rotateZ(.05),h.rotateX(-.1),h.translate(0,1.6,-.02),a(l(h),r("float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;",{hat:1})),a(l(new Wn(.125,20,14).translate(0,1.57,-.01)),r("alb=vec3(.035,.032,.034);",{hat:1}));let f=F=>(D,O)=>{let H=D*u,ee=Math.pow(O,.62),J=F?.17*O*O:0,ve=.115+.215*Math.min(1,O*5.5)**.6+.115*O+J*1.2,pe=.1+.12*Math.min(1,O*5)**.6+.13*O+J,C=.03*ee*Math.sin(H*11+O*2+Math.sin(H*4))+.006*ee*Math.sin(H*23+3*O),ae=1.5-.075*Math.min(1,O*6)-O*(.8+.06*Math.sin(H*3+.7)+.035*Math.sin(H*7));return[Math.cos(H)*(ve+C),F?Math.max(.035+.02*Math.sin(H*11),ae-t):ae,Math.sin(H)*(pe+C)]};a(o(c(132,40,f(0)),c(132,40,f(1))),r("float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);",{wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);"})),a(l(new er(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),r("alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));"));let d=r("float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);",{still:1,wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);"});for(let F of[-1,1]){let D=(ee,J)=>{let ve=ee*u,pe=.125+.075*J,C=.014*J*Math.sin(ve*9);return[F*(.085+.105*J)+Math.cos(ve)*(pe+C),.88-.76*J+.015*Math.sin(ve*3),-.02+F*.05*J+Math.sin(ve)*(pe*.9+C)]},O=(ee,J)=>{let ve=ee*u,pe=J*Math.PI/2,C=Math.sin(pe),ae=.01*J*Math.sin(ve*9);return[F*.22+Math.cos(ve)*(C*.3+ae),.015+.25*Math.pow(Math.max(0,Math.cos(pe)),.75),-.16+Math.sin(ve)*(C*.24+ae)]};a(o(c(54,18,D),c(54,18,O)),d);let H=new ea(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(F*.195,.045,-.03+F*.05);a(l(H,ee=>{ee.scale(.3,.3,.3),ee.translate(-F*.02,.02,-.18)}),r("alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;",{still:1}))}let g=F=>new fi(F.map(D=>new I(...D))),y=g([[.16,.99,-.3],[0,.975,-.05],[-.24,.93,.16],[-.5,.845,.35],[-.76,.735,.5]]),p=g([[-.3,1.24,.1],[-.345,1,.14],[-.4,.68,.19],[-.465,.35,.24],[-.54,.02,.3]]),m=r("float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ");a(o(new Xn(y,80,.0215,14),new Xn(p,80,.0215,14)),m);let M=F=>new Ln(.062,.062,.011,30).applyQuaternion(new Ot().setFromUnitVectors(new I(0,1,0),F.getTangentAt(.27))).translate(...F.getPointAt(.27).toArray());a(o(M(y),M(p)),r("alb=vec3(.16,.14,.11);"));let v="uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }",x="alb*=1.-.25*uRain; ",T=c(144,22,(F,D)=>[F,D,0]);l(T,()=>{});let E=ot({side:tt,uniforms:i,vertexShader:s+v.replace("uniform float uDr; ","")+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),A=a(T,E),P=c(10,14,(F,D)=>[Math.cos(F*u)*.0125,-.2+D*1.4,Math.sin(F*u)*.0125]);l(P,()=>{});let B=a(P,r("alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));",{still:1,wind:"p=umb(position);"}));B.material.vertexShader=B.material.vertexShader.replace("void main(){",v.replace("uniform float uDr; ","")+" void main(){");let _=g([[.2,1.39,0],[.37,1.25,0],[.42,1.17,-.07],[.315,1.23,-.12]]),S=new Xn(_,24,.062,14),V=a(l(S),r("alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);",{wind:"p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);"})),j=new Ht;j.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),j.setIndex([0,1,2,1,3,2]),j.setAttribute("aO",new pt(new Float32Array([...Array(26)].flatMap((F,D)=>[(D+.5)/26,D*.618%1])),2)),j.instanceCount=26;let U=new He(j,ot({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${v.replace("uniform float uDr; ","")} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }"}));U.frustumCulled=!1,U.renderOrder=4,e.add(U);let G=[.78,0,.1],W=c(28,14,(F,D)=>{let O=F*u,H=.105+.035*Math.sin(D*Math.PI)+.006*Math.cos(D*44);return[G[0]+Math.cos(O)*H,.07+D*.36,G[2]+Math.sin(O)*H]});l(W,()=>{});let te=r("float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);",{still:1});te.fragmentShader=te.fragmentShader.replace(/ gl_FragColor=vec4\(mix/," float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix"),a(W,te).userData.lamp=1;for(let[F,D,O]of[[.05,.04,.095],[.445,.035,.088]]){let H=new Ln(O,O*1.05,D,24).translate(G[0],F,G[2]);a(l(H,()=>{}),r("alb=vec3(.055,.035,.028);",{still:1})).userData.lamp=1}let Z=new er(.085,.009,8,24,Math.PI).translate(G[0],.46,G[2]);a(l(Z,()=>{}),r("alb=vec3(.07,.045,.03);",{still:1})).userData.lamp=1;let q=new He(new Pt(1,1),ot({transparent:!0,depthWrite:!1,blending:nn,uniforms:i,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${G[0].toFixed(2)},.26,${G[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:"uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }"}));q.frustumCulled=!1,q.renderOrder=6,q.userData.lamp=1,e.add(q),e.rotation.y=.38,e.scale.setScalar(1.62);let ne=ha(1.75,.17,12064795,.9,7.7),ie=ha(1.35,.12,9245206,1,2.2);n.add(ne,ie);let fe={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},we=F=>F*F*F*(F*(F*6-15)+10);return n.userData={K:i,S:fe,bow(){fe.bowT>2.8&&(fe.bowT=0)},update(F,D){fe.t+=F;let O=(N,oe,Q)=>N<oe?Math.min(oe,N+F/Q):Math.max(oe,N-F/Q);fe.sit=O(fe.sit,D.away?1:0,D.away?3:2.2),fe.umb=O(fe.umb,D.wet?1:0,2.4),fe.bowT+=F;let H=fe.bowT<2.8?Math.sin(Math.PI*Math.min(1,fe.bowT/2.8))**1.4*.82:0;fe.t>fe.next&&(fe.gx=(Math.random()-.5)*.9,fe.gy=(Math.random()-.6)*.18,fe.next=fe.t+7+Math.random()*12,setTimeout(()=>{fe.gx=fe.gy=0},2600));let ee=1-Math.exp(-F*2.4),J=D.near?D.lx:fe.gx,ve=D.near?D.ly:fe.gy;fe.lookX+=(J-fe.lookX)*ee,fe.lookY+=((D.away?.16:0)+ve-fe.lookY)*ee;let pe=we(fe.sit);i.uSit.value=pe,i.uBow.value=H+.46*Math.sin(Math.PI*fe.sit)**1.3+.05*pe,i.uLook.value.set(fe.lookX,fe.lookY),i.uBr.value=Math.sin(fe.t*(D.away?1.05:1.5)),i.uUmb.value=fe.umb,i.uLamp.value+=(D.lamp-i.uLamp.value)*(1-Math.exp(-F*1.2));let C=fe.umb>.004;A.visible=B.visible=V.visible=U.visible=C,n.updateMatrixWorld(),e.localToWorld(i.uLampP.value.set(...G).setY(.3));let ae=(.92-t*pe)*1.62,z=(1.475-t*pe)*1.62-ae,Y=i.uBow.value;for(let[N,oe,Q,w]of[[ne,.1,-.05,0],[ie,.08,.06,-.04]])N.position.set(oe,ae+z*Math.cos(Y)+w,Q-z*Math.sin(Y))}},n}var Vt=(n,e,t)=>new I(n,e,t),xc=Math.PI,Un=(n,e,t)=>Math.min(t,Math.max(e,n)),fs={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),hard:n=>1-Math.pow(1-n,6),in:n=>n*n*n,lin:n=>n},Cy=1.238,Py=.5,Ly=(n,e=0,t=0)=>new Ot().setFromEuler(new Vn(t,e,n,"YXZ"));function Iy(n,e){let t=ff(),i=[],s=new Set;return t.traverse(r=>{if(!r.isMesh)return;let a=r.material;if(s.has(a)){i.push([r,a,/varying vec3 vN,vW,vP/.test(a.fragmentShader)]);return}s.add(a);let o=/varying vec3 vN,vW,vP/.test(a.fragmentShader);Object.assign(a.uniforms,{uTint:{value:new Be(...n)},uPiece:{value:0},uCutY:{value:-.4},uFade:{value:0}}),a.fragmentShader=`uniform vec3 uTint; uniform float uPiece,uCutY,uFade;
`+a.fragmentShader.replace(" vec4 q_=gl_FragColor;",`${o?" if(uPiece*(vP.y-uCutY)<0.) discard;":""} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`),!o&&e&&a.uniforms.uC&&a.uniforms.uC.value.set(e),i.push([r,a,o])}),{k:t,mats:i,set(r,a){i.forEach(([,o])=>o.uniforms[r].value=a)}}}var mf=(n,e,t,i,s)=>{let r=1-s;return n.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(i,s*s*s)},Dy={dusk:{hit:[[2,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3,.9]],cut:3.79,end:7.05}};function gf(n,e,t,i){let r=new ut,a=Iy([1,1,1]);r.add(a.k),r.position.copy(t.p),r.quaternion.copy(t.q),n.add(r);let o=new ut;n.add(o);let l=180,c=new Ht;c.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let u=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l),d=new Float32Array(l);c.setAttribute("aP",new pt(u,3)),c.setAttribute("aV",new pt(h,3)),c.setAttribute("aL",new pt(f,1)),c.instanceCount=l;let g={uSz:{value:1}},y=new He(c,ot({uniforms:g,transparent:!0,depthWrite:!1,blending:nn,vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }"}));y.frustumCulled=!1,y.renderOrder=10,o.add(y);let p=0;function m(K,de,ge){for(let Ue=0;Ue<de;Ue++){let Te=p++%l,De=Math.random()*xc*2,Fe=(Math.random()-.5)*1.2,ke=(1+Math.random()*2.6)*ge;u.set(K.toArray(),Te*3),h.set([Math.cos(De)*Math.cos(Fe)*ke,Math.sin(De)*Math.cos(Fe)*ke+.8,Math.sin(Fe)*ke*.6],Te*3),d[Te]=.25+Math.random()*.35,f[Te]=1}}let M=!0,v=t.p,x=-1,T=0,E=0,A=-1,P=0,B=-1,_=Vt(0,0,0),S=Vt(),V=Vt(),j=Ly(-.4,.6,.2),U=new it,G=new it,W=new it,te=null,Z=null,q={},ne="cut",ie=null,fe=0,we=!1,F=document.createElement("video");F.muted=!0,F.playsInline=!0,F.preload="auto",Object.assign(F.style,{position:"fixed",left:"0",top:"0",width:"64px",height:"40px",opacity:"0",pointerEvents:"none"}),queueMicrotask(()=>{let K=document.getElementById("scene");K?K.after(F):document.body.prepend(F)});let D={},O=null;function H(K){let de=new Image;de.onload=()=>{D[K]=de},de.src="fight-"+K+".jpg"}for(let K of["dusk","day"])fetch("fight-"+K+".mp4").then(de=>de.ok?de.blob():null).then(de=>{de&&de.size>1e4&&(q[K]=URL.createObjectURL(de),H(K))}).catch(()=>{});let ee=0,J=0,ve=0,pe=K=>K+.4*K*(1-K),C=0,ae=!1,z=!1,Y=0,N=0,oe=0,Q=0,w=0,b=0,k=-1,ue=Vt();function he(K){ue.set(i.ron.position.x-.7,i.ron.position.y+2,i.ron.position.z+.4),Re.uBlast.value[b++%4].set(ue.x,ue.z,Re.uTime.value,.62*K),Re.uBlastOn.value=1,Q=Math.max(Q,1.15*K),Re.cSpark.value.setRGB(1,.62,.3),oe=Math.max(oe,.13*K),E=Math.max(E,.03*K),g.uSz.value=5,m(ue,K>1?90:30,K>1?2.4:1.5)}function ce(K){let de=Dy[O],ge=F.currentTime;if(fe>0&&!we){for(;C<de.hit.length&&ge>=de.hit[C][0];)he(de.hit[C++][1]);!ae&&ge>=de.cut&&(ae=!0,he(1.9),Re.cSpark.value.setRGB(1,.9,.82),oe=.75,E=.075,w=1,k=0,T=.13,B=x,P=3,F.pause()),!z&&ge>=de.end&&(z=!0)}Se(K)}function Se(K){let de=(Te,De,Fe)=>Te+(De-Te)*(1-Math.exp(-K*Fe)),ge=x<0?0:ae?k<2.6?-.45:0:x>.25?1:0;Y=de(Y,ge,ae?2.4:2.2),Re.uCalm.value=Math.abs(Y)<.002?0:Y,N=de(N,x>=0&&!ae&&x>.25?1:0,ae?1.6:1.7),oe=oe<.004?0:oe*Math.exp(-K*5.5),Q=Q<.004?0:Q*Math.exp(-K*7),w=w<.01?0:w*Math.exp(-K*6),Re.uSpark.value.set(ue.x,ue.y,ue.z,Q),k>=0&&(k+=K,k>7&&(k=-1,Re.uBlastOn.value=0));let Ue=w*7;for(let Te of["home","song"]){let De=document.getElementById(Te);De&&(De.style.translate=w?`${(Math.sin(w*31)*Ue).toFixed(1)}px ${(Math.cos(w*23)*Ue*.6).toFixed(1)}px`:"")}}let be=()=>{ee++,!we&&F.requestVideoFrameCallback&&F.requestVideoFrameCallback(be)};F.addEventListener("playing",()=>{F.requestVideoFrameCallback?F.requestVideoFrameCallback(be):setTimeout(()=>{ee=2},120)}),F.addEventListener("ended",()=>{we=!0,window.__fightClear=!1});function Pe(){let K=innerWidth,de=innerHeight,ge=.4;U.set(K*.56,de*.46,Math.cos(ge),Math.sin(ge)),W.w=K*1.75}let ze=()=>["home","song"].map(K=>document.getElementById(K)).filter(K=>K&&getComputedStyle(K).display!=="none");function Le(K){let de=U.x,ge=U.y,Ue=U.z,Te=U.w,De=-Te,Fe=Ue,ke=W.w,L=de+De*ke,_e=ge+Fe*ke,Me=[];for(let Ie=0;Ie<=48;Ie++){let je=-1.3+2.6*Ie/48,at=-De*Math.cos(je)+Ue*Math.sin(je),bt=-Fe*Math.cos(je)+Te*Math.sin(je);Me.push([L+at*ke,_e+bt*ke,at,bt])}return"polygon("+(K<0?Me.map(Ie=>[Ie[0],Ie[1]]).concat(Me.slice().reverse().map(Ie=>[Ie[0]+Ie[2]*6e3,Ie[1]+Ie[3]*6e3])):Me.map(Ie=>[Ie[0],Ie[1]]).concat([[L,_e]])).map(Ie=>Ie[0].toFixed(0)+"px "+Ie[1].toFixed(0)+"px").join(",")+")"}function X(K){let de=ze();if(K<=0){te&&(te.forEach(ke=>ke.remove()),te=Z=null,de.forEach(ke=>{ke.style.clipPath="",ke.style.translate=""}));return}te||(Z=de.map(ke=>ke.getBoundingClientRect()),te=de.map(ke=>{let L=ke.cloneNode(!0);return L.style.pointerEvents="none",L.setAttribute("aria-hidden","true"),ke.after(L),L}));let ge=-U.w,Ue=U.z,Te=(ge+U.z*.45)*K,De=(Ue+U.w*.45)*K,Fe=ke=>ke.getBoundingClientRect();de.forEach((ke,L)=>{let _e=Z[L];ke.style.clipPath=Le(-1).replace(/(-?\d+)px (-?\d+)px/g,(Oe,Ie,je)=>+Ie-_e.left+"px "+(+je-_e.top)+"px"),ke.style.translate=(-Te).toFixed(1)+"px "+(-De).toFixed(1)+"px";let Me=te[L];Me.style.clipPath=Le(1).replace(/(-?\d+)px (-?\d+)px/g,(Oe,Ie,je)=>+Ie-_e.left+"px "+(+je-_e.top)+"px"),Me.style.translate=Te.toFixed(1)+"px "+De.toFixed(1)+"px"})}function me(K,de){Re.uShock.value.set(K.x,K.z,Re.uTime.value,de)}let Ae={vid:F,texReady:!1,get ronA(){return ne==="film"&&x>=0?pe(1-J):1},get hideRonin(){return ne==="film"&&x>=0&&J>=1},get plate(){return D[O]||null},get filmOn(){return ne==="film"&&x>=0},get filmA(){return ne==="film"&&x>=0?fe:0},get active(){return x>=0},get dim(){return N},get flash(){return oe},get age(){return k},from:ue,get struck(){return ae},get hits(){return C},ready:!0,camOff:_,get impact(){return P},zoom:0,look:S,L:U,S:G,C:W,start(){return x>=0?!1:(O=Re.uDay.value>.02?"day":"dusk",ie=D[O]&&q[O]||null,ne=ie?"film":"cut",we=!1,fe=0,ee=0,J=0,ve=0,C=0,ae=!1,z=!1,Re.uBlast.value.forEach(K=>K.w=0),window.__fightClear=!!ie,ie&&(F.src=ie,F.currentTime=0),x=0,A=-1,Pe(),G.set(0,0,0,0),W.x=W.y=W.z=0,!0)},tick(K){if(x<0)return k>=0||Y||N>.001?Se(K):Re.uCalm.value=Math.max(0,Re.uCalm.value-K*.8),1;if(T>0)return T-=K,P=B>=0?ne==="film"?3:T>.07?1:2:0,0;if(P=0,B=-1,ne==="film"&&x>=1.35&&x<4.55){M=!1;let Te=i.ron.userData.S,De=Te.umb<.02&&Te.sit<.02||ve>3;if(J<=0&&!we&&(ve+=K)>7&&(we=!0,window.__fightClear=!1),De&&F.paused&&!we&&!z&&F.play().catch(()=>{we=!0,window.__fightClear=!1}),z?(J=Math.max(0,J-K/.45),J<=0&&(we=!0,window.__fightClear=!1)):we?J=0:ee>=2&&Ae.texReady&&(J=Math.min(1,J+K/.45)),fe=pe(J),ce(K),E*=Math.exp(-K*9),_.set((Math.random()-.5)*E,(Math.random()-.5)*E,0),we&&fe<=0)F.pause(),x=4.55,A=4.55-.001;else return A=x,1}x+=K;let de=i.ron;if(de.updateMatrixWorld(!0),de.localToWorld(V.set(.42,1.45,.3)),x<.35)M=!0,r.position.copy(v).add(Vt(0,.1*fs.io(x/.35),0)),r.quaternion.copy(t.q);else if(x<1.35){let Te=(x-.35)/1,De=fs.io(Te),Fe=v.clone().lerp(V,.2).add(Vt(0,3.2,0)),ke=v.clone().lerp(V,.75).add(Vt(0,6.5,0));r.position.copy(mf(v,Fe,ke,V,De)),r.quaternion.copy(t.q).slerp(j,fs.io(Te)).multiply(new Ot().setFromAxisAngle(Vt(0,0,1),-xc*4*(1-Math.pow(1-Te,1.6))*(1-Te))),r.scale.setScalar(1+.3*De)}else if(x<4.55)M=!1;else if(x<5.65){M=!0;let Te=(x-4.55)/1.1,De=fs.io(Te),Fe=V.clone().lerp(v,.25).add(Vt(0,7,0)),ke=V.clone().lerp(v,.8).add(Vt(0,2.6,0));r.position.copy(mf(V,Fe,ke,v,De)),r.quaternion.copy(j).slerp(t.q,fs.io(Un(Te*1.15-.1,0,1))).multiply(new Ot().setFromAxisAngle(Vt(0,0,1),xc*4*(1-Math.pow(1-Te,1.6))*(1-Te))),r.scale.setScalar(1.3-.3*De)}else{let Te=x-5.65;r.position.copy(v).add(Vt(0,-.07*Math.exp(-Te*5)*Math.cos(Te*11),0)),r.quaternion.copy(t.q),r.scale.setScalar(1)}ne==="film"?Se(K):Re.uCalm.value=x<6.2-1.2?Un((x-.8)/.8,0,1):Math.max(0,1-(x-(6.2-1.2))*1.2),W.x=Un((x-1.45)/.6,0,1)*(1-Un((x-2.25)/.25,0,1)),W.y=Un((x-2.12)/.16,0,1),W.z=Un((x-3.95)/.5,0,1);let ge=W.y,Ue=fs.out(Un((x-2.42)/.4,0,1))*(1-fs.in(Un((x-4.25)/.25,0,1)));G.set(x<2.12?0:Math.max(.3,1-(x-2.3)*.8)*(1-Un((x-4.45)/.4,0,1))+(x>4.42&&x<4.56?1.2:0),Ue*22,Un((x-2.42)/1.6,0,1)*(x<4.5?1:0),ge),ne==="film"?(W.x=W.y=W.z=0,G.set(0,0,0,0)):X(Ue*22);for(let[Te,De]of[[1.35,"arrive"],[2.05,"glint"],[2.2,"cut"],[4.5,"release"],[5.65,"home"]])A<Te&&x>=Te&&!(ne==="film"&&(De==="glint"||De==="cut"))&&(De==="arrive"&&(g.uSz.value=3,m(V,14,1.2)),De==="glint"&&(g.uSz.value=5,m(V.clone().add(Vt(0,.4,0)),24,.6)),De==="cut"&&(B=x,P=1,T=.15,E=.022,me(de.position,1.8),g.uSz.value=6,m(V,40,2.2)),De==="release"&&(g.uSz.value=3,m(V,14,1)),De==="home"&&(g.uSz.value=1,m(v.clone().add(Vt(0,-.02,0)),18,.7),me(Vt(v.x,0,v.z),.7),ne==="film"&&de.userData.bow()));return A=x,x>=6.2&&(x=-1,X(0),G.set(0,0,0,0),W.x=W.y=W.z=0,M=!0,r.position.copy(v),r.quaternion.copy(t.q),r.scale.setScalar(1),ne!=="film"&&(Re.uCalm.value=0)),E*=Math.exp(-K*9),_.set((Math.random()-.5)*E,(Math.random()-.5)*E,0),1},world(K){let de=g.uSz.value;for(let ge=0;ge<l;ge++)f[ge]<=0||(u[ge*3]+=h[ge*3]*K,u[ge*3+1]+=h[ge*3+1]*K,u[ge*3+2]+=h[ge*3+2]*K,h[ge*3+1]-=6.5*de*.5*K,h[ge*3]*=.985,f[ge]=Math.max(0,f[ge]-K/d[ge]));c.attributes.aP.needsUpdate=c.attributes.aV.needsUpdate=c.attributes.aL.needsUpdate=!0},hit(K,de,ge,Ue){r.updateMatrixWorld(!0);let Te=Vt(0,Py,0).applyMatrix4(r.matrixWorld).project(e),De=Vt(0,-Cy*.92,0).applyMatrix4(r.matrixWorld).project(e),Fe=[(Te.x+1)/2*ge,(1-Te.y)/2*Ue],ke=[(De.x+1)/2*ge,(1-De.y)/2*Ue],L=ke[0]-Fe[0],_e=ke[1]-Fe[1],Me=Math.max(1,L*L+_e*_e),Oe=Un(((K-Fe[0])*L+(de-Fe[1])*_e)/Me,0,1);return Math.hypot(K-Fe[0]-L*Oe,de-Fe[1]-_e*Oe)<Math.max(22,Ue*.025)},me:r,get shown(){return M},seek(K){x<0&&Ae.start(),x=Math.max(0,K-1/60),A=x-.001,T=0,Ae.tick(1/60)}};return Ae}var da=document.createElement("canvas");da.width=1280;da.height=512;var Or=new Kt(da);Or.anisotropy=8;function vf(n){let e=da.getContext("2d");e.clearRect(0,0,1280,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font="200px Yuji";let t=e.measureText(n).width,i=Math.min(560,200*1180/t);e.font=i+"px Yuji";let s=e.measureText(n);e.fillText(n,640,256+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),Or.needsUpdate=!0}var mi=new Ni(new Uint8Array(4),1,1);mi.needsUpdate=!0;async function xf(){let n=u=>new Promise((h,f)=>{let d=new Image;d.onload=()=>h(d),d.onerror=()=>f(new Error("missing "+u)),d.src=u}),[e,t]=await Promise.all([n("peaks.webp"),n("outline.webp")]),i=e.width,s=e.height,r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,i,s).data;a.drawImage(t,0,0);let l=a.getImageData(0,0,i,s).data,c=new Uint8Array(i*s*4);for(let u=0;u<s;u++)for(let h=0;h<i;h++){let f=(u*i+h)*4,d=((s-1-u)*i+h)*4;c[d]=o[f],c[d+1]=o[f+1],c[d+2]=o[f+2],c[d+3]=l[f]}mi.image={data:c,width:i,height:s},mi.magFilter=yt,mi.minFilter=li,mi.generateMipmaps=!0,mi.anisotropy=4,mi.dispose(),mi.needsUpdate=!0}function yf(){let n=new He(new Wn(300,48,32),ot({side:qt,depthWrite:!1,depthTest:!1,uniforms:{uClk:{value:Or},uMt:{value:mi},uKOnly:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform sampler2D uClk,uMt; uniform float uZoom,uKOnly;
  void main(){
    vec3 d=normalize(vD); float e=d.y, az=atan(d.x,-d.z);
    float m=dot(d,uMoon), ang=acos(clamp(m,-1.,1.));
    vec3 c=mix(cMist*.78,cZen,smoothstep(-.02,.52,e));
    c+=(cGlow*.36*exp(-ang*3.2)+cMoon*.13*exp(-ang*8.))*mix(uLit,1.,uSun);
    // stars
    vec2 sp=vec2(az,e)*95.; vec2 si=floor(sp); float sr=texture2D(uNoise,(si+.5)/256.).g;
    c+=vec3(.75,.85,.95)*step(.972,sr)*smoothstep(.16,.0,length(fract(sp)-.5))*smoothstep(.15,.5,e)*(.35+.3*sin(uTime*1.3+sr*900.))*(1.-uCloud)*(1.-uDay);
    // a low sun sets the whole horizon alight
    c+=(cGlow*.55*exp(-abs(e-.02)*7.)+cMoon*.16*exp(-abs(e-.03)*16.))*uWarm*(.45+.55*exp(-ang*1.3))*(1.-.55*uCloud);
    // now and then, a shooting star on a clear night
    float st=floor(uTime/23.),sf=fract(uTime/23.)*23.; vec2 s0=vec2(-.5+.9*n2(vec2(st,2.)),.34+.14*n2(vec2(st,7.))),sd=normalize(vec2(.8+.4*n2(vec2(st,4.)),-.42)); vec2 sq=vec2(az,e)-s0-sd*sf*.75; float sl=dot(sq,sd); c+=vec3(.9,.95,1.)*step(.35,n2(vec2(st,11.)))*smoothstep(.0016,.0,abs(dot(sq,vec2(-sd.y,sd.x))))*smoothstep(-.13,0.,sl)*step(sl,0.)*smoothstep(.75,.25,sf)*(1.-uDay)*(1.-uWarm)*(1.-smoothstep(.2,.6,uCloud));
    // moon
    vec3 mx=normalize(cross(vec3(0.,1.,0.),uMoon)), my=cross(uMoon,mx);
    vec2 mp=vec2(dot(d,mx),dot(d,my))/.128; float r=length(mp);
    float disc=smoothstep(1.006,.988,r)*step(0.,m);
    float mare=fbm(mp*1.7+vec2(31.,8.)), fine=fbm(mp*7.+3.);
    vec3 mc=cMoon*(.80-.42*smoothstep(.40,.60,mare)-.26*(fine-.3))*(1.-.22*r*r*r);
    vec2 tp=mat2(.94,-.34,.34,.94)*mp; float tz=sqrt(max(0.,1.-dot(tp,tp))); float lt=smoothstep(-.05,.16,-tp.x*uPhase.y+tz*uPhase.x+(fine-.5)*.06);
    lt=mix(lt,1.,uSun); vec3 shade=c*.80+cGlow*.035*(1.-.6*smoothstep(.40,.60,mare)); mc=mix(shade,mc,lt);
    mc=mix(mc,mc*.72+cGlow*.12,uCloud);
    // sun: paler at the top, deeper towards the horizon, with a slow shimmer and soft rays
    vec3 sc=mix(cMoon*vec3(1.,.50,.34),cMoon*1.12+vec3(.10,.07,.01),smoothstep(-1.,.75,mp.y+.10*fine-.05))*(1.06-.16*r*r)*(1.-.30*uWarm*(1.-uDay)); sc=mix(sc,sc*.74+cGlow*.20,uCloud*.75);
    float pa=atan(mp.y,mp.x); float rays=n2(vec2(pa*5.+uTime*.02,3.))*n2(vec2(pa*11.-uTime*.03,8.));
    c+=uSun*(1.-.8*uCloud)*(cMoon*.34*rays*exp(-max(r-1.,0.)*.75)+cMoon*.26*exp(-max(r-1.,0.)*2.6))*step(0.,m);
    float veil=1.-mix(.62*max(uRain,uSnow),.82,uSun)*smoothstep(.45,1.,uCloud); c=mix(c,mix(mc,sc,uSun),disc*veil);
    vec2 kq=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5; float kt=(d.z<0.&&kq.x>0.&&kq.x<1.&&kq.y>0.&&kq.y<1.)?texture2D(uClk,kq).a*(1.-smoothstep(.05,.5,uZoom)):0.;
    if(uKOnly>.5){ gl_FragColor=vec4(kt,kt,kt,1.); return; }
    float ks=(d.z<0.&&kq.x>0.&&kq.x<1.&&kq.y>0.&&kq.y<1.)?texture2D(uClk,kq+vec2(-.003,.008),5.2).a*(1.-smoothstep(.05,.5,uZoom)):0.; c*=1.-.42*ks*(1.-disc*veil)*max(uDay,uWarm*.6);
    c=mix(c,mix(mix(cMoon*.86+cGlow*.06,vec3(.93,.86,.74),.75*max(uSun,uWarm)),cClk,disc*smoothstep(.25,.6,veil)*lt),kt*.97);
    // long ink-wash clouds crossing the moon
    vec2 cp=vec2(az*3.2-uTime*.006,e*15.);
    float cl=fbm(cp+vec2(0.,fbm(cp*1.6+9.)*1.6)), cover=smoothstep(.47-.2*uCloud,.74-.1*uCloud,cl)*smoothstep(.02,.13,e)*smoothstep(.75,.25,e);
    vec3 cc=mix(cZen*1.5+cMist*.22,cGlow*.95+cMoon*.5,exp(-ang*4.4)*smoothstep(.85,.45,cl));
    cc=mix(cc,mix(cMist*.82+cGlow*.10,cGlow*1.02+cMoon*.10,smoothstep(.80,.45,cl)),uDay*.85); cc=mix(cc,mix(cZen*1.6+cMist*.3,cMoon*.75+cGlow*.35,smoothstep(.82,.48,cl)*exp(-max(e-.02,0.)*3.2)),uWarm*.75*(1.-.5*uCloud));
    cc+=cGlow*uFlash*(.6+1.2*n2(cp*2.+5.));
    c=mix(c,cc*(1.-.25*uRain),cover*mix(.86,mix(.8,.22,kt),max(uCloud,kt)));
    // mountains: an eroded 3D landscape, photographed once; tinted, lit and misted live
    vec2 mu=vec2((az+uCam.x*.0011+.8)/1.6,(e+.015)/.2575); vec4 mt=texture2D(uMt,clamp(mu,.001,.999)); mt.a*=step(mu.y,.998);
    float ml=mt.r,far=mt.b, mg=max(dot(d,uMoon),0.);
    vec3 rock=mix(cInk*.9,cMist*.95+cGlow*.10,ml*1.15), snowc=mix(cMist*.50,cGlow*1.06+cMoon*.20,smoothstep(.06,.80,ml));
    vec3 mc2=mix(rock,snowc,clamp(mt.g+max(uFrost*.75,uSnow)*smoothstep(.18,.75,ml)*.8-uHeat*.5*(1.-mt.g),0.,1.)); mc2*=mix(vec3(1.),uAmb,.35);
    float hz=1.-exp(-(.10+far*1.25)*(1.+.8*max(uRain,uSnow)+.25*uCloud)); mc2=mix(mc2,mistCol(d)*.95,hz*.80);
    // banks of mist lying in the valleys, thicker between the farther ranges
    float bank=fbm(vec2(az*7.+uTime*.012+far*5.,e*42.-far*9.)); mc2=mix(mc2,mistCol(d)*1.10,smoothstep(.40,.72,bank)*smoothstep(.095,.015,e)*smoothstep(.03,.30,far+.10)*.85);
    c=mix(c,mc2,mt.a);
    c=mix(c,mistCol(d),smoothstep(.022,-.008,e));
    gl_FragColor=vec4(c,1.);
  }`}));return n.renderOrder=-10,n.frustumCulled=!1,n}var _f={Projects:16757575,Career:16739166,Education:11967743,Skills:9226495,Knowledge:9433308,Learning:8316578,Life:16769162,Me:16777215,People:16777215,AIOS:16777215,Daily:11187391,History:11187391},yc=`uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`,Mf=240,Et=n=>document.querySelector(n),gi=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function bf(n,e,t){let i=[],s=new Map,r=[],a=[],o=[],l=[],c=0,u=-1,h=[],f=null,d=0,g=new ut;g.renderOrder=2,n.add(g);let y={transparent:!0,depthWrite:!1,blending:pi,blendEquation:oi,blendSrc:ts,blendDst:pn,blendSrcAlpha:ls,blendDstAlpha:pn},p={uVis:{value:0},uT:{value:0},uPx:{value:devicePixelRatio||1},uOn:{value:0},uClk:{value:Or},uZoom:Re.uZoom,uCam:Re.uCam},m=new st({...y,uniforms:p,vertexShader:yc+`attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }`}),M=new st({...y,uniforms:p,vertexShader:`attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:yc+`uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }`}),v=new st({...y,uniforms:{...p,uNoise:Re.uNoise},side:tt,vertexShader:"attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:yc+`uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }`}),x=new st({...y,side:tt,uniforms:{...p,uM:{value:-1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }"}),T=new He(new Pt(1,1),x);T.frustumCulled=!1,T.renderOrder=5,T.visible=!1;let E=0,A=14,P=null,B=null,_=[];function S(D,O){let H=new Map;D.forEach((N,oe)=>{let Q=N.f||"Home";(H.get(Q)||H.set(Q,[]).get(Q)).push(oe)});let ee=[...H].filter(([,N])=>N.length<3);if(ee.length>1){let N=ee.flatMap(([oe,Q])=>(H.delete(oe),Q));H.set("Me",(H.get("Me")||[]).concat(N))}let J=[...H].sort((N,oe)=>oe[1].length-N[1].length).map(([N,oe],Q)=>({f:N,v:oe,r:.13+.062*Math.sqrt(oe.length),x:Math.cos(Q*2.4)*(.3+.2*Q),y:Math.sin(Q*2.4)*.3}));for(let N=0;N<500;N++)J.forEach((oe,Q)=>{oe.x*=.996,oe.y*=.985,J.forEach((w,b)=>{if(b<=Q)return;let k=w.x-oe.x,ue=(w.y-oe.y)*1.25,he=Math.hypot(k,ue)+1e-4,ce=(oe.r+w.r)*1.04-he;if(ce>0){let Se=ce*.5/he;oe.x-=k*Se,w.x+=k*Se,oe.y-=ue*Se*.8,w.y+=ue*Se*.8}}),oe.y=Math.max(-.62+oe.r,Math.min(.62-oe.r,oe.y))});let ve=new Float32Array(D.length),pe=new Float32Array(D.length);_=[],J.forEach((N,oe)=>{let Q=N.v.length,w=[],b=[];N.v.sort((Le,X)=>O[X]-O[Le]),N.v.forEach((Le,X)=>{let me=X*2.39996+oe,Ae=Math.sqrt((X+.3)/Q);w.push(Math.cos(me)*Ae),b.push(Math.sin(me)*Ae)});let k=new Map(N.v.map((Le,X)=>[Le,X])),ue=r.filter(([Le,X])=>k.has(Le)&&k.has(X)).map(([Le,X])=>[k.get(Le),k.get(X)]),he=1.55/Math.sqrt(Q);for(let Le=0;Le<260;Le++){let X=.06*(1-Le/260),me=new Float32Array(Q),Ae=new Float32Array(Q);for(let K=0;K<Q;K++){me[K]-=w[K]*.25,Ae[K]-=b[K]*.25;for(let de=K+1;de<Q;de++){let ge=w[K]-w[de],Ue=b[K]-b[de],Te=Math.hypot(ge,Ue)+.001,De=Math.min(3,(he/Te)**3)*.5;me[K]+=ge/Te*De,Ae[K]+=Ue/Te*De,me[de]-=ge/Te*De,Ae[de]-=Ue/Te*De}}for(let[K,de]of ue){let ge=w[de]-w[K],Ue=b[de]-b[K],Te=Math.hypot(ge,Ue)+.001,De=(Te-he)*.3;me[K]+=ge/Te*De,Ae[K]+=Ue/Te*De,me[de]-=ge/Te*De,Ae[de]-=Ue/Te*De}for(let K=0;K<Q;K++){let de=Math.hypot(me[K],Ae[K])||1,ge=Math.min(de*.2,X)/de;w[K]+=me[K]*ge,b[K]+=Ae[K]*ge}}let ce=Math.max(...w.map((Le,X)=>Math.hypot(Le,b[X])),.001)*1.06;N.v.forEach((Le,X)=>{w[X]/=ce,b[X]/=ce,ve[Le]=N.x+w[X]*N.r,pe[Le]=N.y+b[X]*N.r});let Se=new Set(ue.map(([Le,X])=>Le<X?Le+","+X:X+","+Le)),be=Array(Q).fill(1e9),Pe=Array(Q).fill(-1),ze=Array(Q).fill(!1);be[0]=0;for(let Le=0;Le<Q;Le++){let X=-1;for(let me=0;me<Q;me++)!ze[me]&&(X<0||be[me]<be[X])&&(X=me);ze[X]=!0,Pe[X]>=0&&_.push([N.v[Pe[X]],N.v[X]]);for(let me=0;me<Q;me++)if(!ze[me]){let Ae=Math.hypot(w[me]-w[X],b[me]-b[X])*(Se.has(X<me?X+","+me:me+","+X)?.55:1);Ae<be[me]&&(be[me]=Ae,Pe[me]=X)}}});let C=Math.max(...J.map(N=>Math.abs(N.x)+N.r)),ae=Math.max(...J.map(N=>Math.abs(N.y)+N.r)),z=.47*Math.min(1.5,Math.max(1,innerWidth/innerHeight/1.54)),Y=(N,oe)=>{let Q=-.255+z+N/C*z,w=.35+oe/ae*.15;return new I(Math.sin(Q)*Math.cos(w),Math.sin(w),-Math.cos(Q)*Math.cos(w)).multiplyScalar(Mf)};return{pos:D.map((N,oe)=>Y(ve[oe],pe[oe])),areas:J.map((N,oe)=>({f:N.f,n:N.v.length,k:oe*.618%1,q:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Q,w])=>Y(N.x+Q*N.r*1.55,N.y+w*N.r*1.55)),p:Y(N.x,N.y)}))}}let V=null;function j(D){V=D,u=-1,c=0,g.clear(),s=new Map(D.map((X,me)=>[X.t.toLowerCase(),me])),r=[];let O=new Set;D.forEach((X,me)=>X.l.forEach(Ae=>{let K=s.get(Ae.toLowerCase());if(K==null||K===me)return;let de=me<K?me+","+K:K+","+me;O.has(de)||(O.add(de),r.push([me,K]))}));let H=new Array(D.length).fill(0);r.forEach(([X,me])=>{H[X]++,H[me]++});let{pos:ee,areas:J}=S(D,H);i=D.map((X,me)=>({...X,p:ee[me],deg:H[me],c:new Be(_f[X.f]??14673646)}));let ve=new Ke,pe=i.length,C=new Set(J.flatMap(X=>i.map((me,Ae)=>[me,Ae]).filter(([me])=>(me.f||"Home")===X.f).sort((me,Ae)=>Ae[0].deg-me[0].deg).slice(0,X.n>14?2:1).map(me=>me[1]))),ae=i.map((X,me)=>C.has(me)?1:0);ve.setAttribute("big",new Ee(ae,1)),ve.setAttribute("position",new Ee(i.flatMap(X=>X.p.toArray()),3)),ve.setAttribute("color",new Ee(i.flatMap(X=>X.c.toArray()),3)),ve.setAttribute("size",new Ee(i.map((X,me)=>ae[me]?34+Math.min(18,X.deg):9+Math.min(7,Math.sqrt(X.deg)*1.9)),1)),ve.setAttribute("seed",new Ee(i.map((X,me)=>me*.618%1),1)),ve.setAttribute("hot",new Ee(new Float32Array(pe),1)),P=new Fi(ve,m),P.frustumCulled=!1;let z=new Set(_.map(([X,me])=>X<me?X+","+me:me+","+X)),Y=r.filter(([X,me])=>!z.has(X+","+me));a=_.concat(Y),o=a.map((X,me)=>me<_.length?.4:0);let N=new Set(r.map(X=>X.join()));l=a.map(([X,me])=>N.has(X<me?X+","+me:me+","+X));let oe=new Ke,Q=[],w=[],b=[],k=[],ue=[];a.forEach(([X,me],Ae)=>{Q.push(...i[X].p.toArray(),...i[me].p.toArray());let K=i[X].c.clone().lerp(i[me].c,.5).lerp(new Be(14674674),.35);w.push(...K.toArray(),...K.toArray()),b.push(o[Ae],o[Ae]),k.push(0,1);let de=Ae*.618%1;ue.push(de,de)});let he=(X,me,Ae)=>oe.setAttribute(X,new Ee(me,Ae));he("position",Q,3),he("color",w,3),he("a",b,1),he("t",k,1),he("k",ue,1),B=new js(oe,M),B.frustumCulled=!1;let ce=new Ke,Se=[],be=[],Pe=[],ze=[];J.forEach(X=>{let me=new Be(_f[X.f]??14673646);for(let Ae of[0,1,2,0,2,3])Se.push(...X.q[Ae].toArray()),be.push(...[[0,0],[1,0],[1,1],[0,1]][Ae]),Pe.push(...me.toArray()),ze.push(X.k)}),ce.setAttribute("position",new Ee(Se,3)),ce.setAttribute("uv",new Ee(be,2)),ce.setAttribute("color",new Ee(Pe,3)),ce.setAttribute("k",new Ee(ze,1));let Le=new He(ce,v);Le.frustumCulled=!1,Le.renderOrder=4,P.renderOrder=B.renderOrder=5,g.add(Le,B,P,T)}function U(D){if(D===u||!P)return;u=D;let O=P.geometry.attributes.hot,H=B.geometry.attributes.a;O.array.fill(0);for(let J=0;J<o.length;J++)H.array[J*2]=H.array[J*2+1]=D<0?o[J]:o[J]*.3;c=D<0?0:1,D>=0&&(O.array[D]=1,a.forEach(([J,ve],pe)=>{l[pe]&&(J===D||ve===D)&&(H.array[pe*2]=H.array[pe*2+1]=.95,O.array[J===D?ve:J]=.75)})),O.needsUpdate=H.needsUpdate=!0;let ee=Et("#star");D<0?ee.classList.remove("on"):(ee.textContent=i[D].t,ee.classList.add("on"))}let G=new I;function W(D,O){if(d<.3||!i.length||document.body.classList.contains("open")||document.body.classList.contains("leaf"))return-1;let H=-1,ee=225;for(let J=0;J<i.length;J++){if(G.copy(i[J].p).add(g.position).project(e),G.z>1)continue;let ve=(G.x+1)/2*innerWidth,pe=(1-G.y)/2*innerHeight,C=(ve-D)**2+(pe-O)**2;C<ee&&(ee=C,H=J)}if(H>=0){G.copy(i[H].p).add(g.position).project(e);let J=Et("#star");J.style.left=(G.x+1)/2*innerWidth+"px",J.style.top=(1-G.y)/2*innerHeight+"px"}return H}function te(D){D=D.replace(/^---\n[\s\S]*?\n---\n/,"");let O=[],H=D.split(`
`),ee=null,J=null,ve=!1,pe=ae=>gi(ae).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,(z,Y,N)=>`<a class="wl${s.has(Y.toLowerCase())?"":" miss"}" data-t="${gi(Y)}">${gi(N||Y)}</a>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\{([^}]+)\}/g,"<mark>{$1}</mark>"),C=()=>{ee&&(O.push(`</${ee}>`),ee=null),J&&(O.push("</table>"),J=null)};for(let ae of H){let z=ae.trimEnd();if(z.startsWith("```")){C(),ve=!ve,O.push(ve?"<pre>":"</pre>");continue}if(ve){O.push(gi(z));continue}let Y;if(Y=z.match(/^(#{1,3})\s+(.*)/))C(),O.push(`<h${Y[1].length}>${pe(Y[2])}</h${Y[1].length}>`);else if(/^\|.*\|$/.test(z)){if(/^\|[\s:-]+\|/.test(z)&&!/[a-z0-9]/i.test(z))continue;J||(ee&&(O.push(`</${ee}>`),ee=null),O.push("<table>"),J=1),O.push("<tr>"+z.slice(1,-1).split("|").map(N=>`<td>${pe(N.trim())}</td>`).join("")+"</tr>")}else if((Y=z.match(/^\s*[-*]\s+(.*)/))||(Y=z.match(/^\s*\d+\.\s+(.*)/))){let N=/^\s*\d+\./.test(z)?"ol":"ul";J&&(O.push("</table>"),J=null),ee!==N&&(ee&&O.push(`</${ee}>`),O.push(`<${N}>`),ee=N),O.push(`<li>${pe(Y[1])}</li>`)}else/^>\s?/.test(z)?(C(),O.push(`<blockquote>${pe(z.replace(/^>\s?/,""))}</blockquote>`)):z.trim()?(C(),O.push(`<p>${pe(z)}</p>`)):C()}return C(),O.join("")}function Z(D){document.body.classList.toggle("leaf",D),D?(U(-1),f||q()):f=null}function q(){f=null,Et("#lt").textContent="Notes",Et("#lobs").hidden=!0;let D=Et("#lfind").value.trim().toLowerCase(),O=D?i.filter(H=>H.t.toLowerCase().includes(D)||H.f.toLowerCase().includes(D)):[...i].sort((H,ee)=>ee.deg-H.deg).slice(0,40);Et("#lbody").innerHTML=(h.length&&!D?`<h3>Today's 3</h3><ol>${h.map(H=>`<li>${te(H).replace(/^<p>|<\/p>$/g,"")}</li>`).join("")}</ol>`:"")+`<h3>${D?"Found":"Most linked"}</h3><ul class="idx">${O.map(H=>`<li><a class="wl" data-t="${gi(H.t)}">${gi(H.t)}</a><span>${gi(H.f||"Home")}</span></li>`).join("")||"<li>No note by that name.</li>"}</ul>`,Et("#lfind").parentElement.hidden=!1}function ne(D){t({type:"note",title:D}),document.body.classList.add("leaf"),U(-1)}function ie(D){if(!D.text){Et("#lbody").innerHTML=`<p>Couldn't open \u201C${gi(D.title)}\u201D.</p>`;return}f=D.title,Et("#lt").textContent=D.title,Et("#lobs").hidden=!1,Et("#lfind").parentElement.hidden=!0,Et("#lbody").innerHTML=te(D.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/,"")),Et("#lbody").scrollTop=0}let fe=innerWidth/innerHeight,we=0;addEventListener("resize",()=>{clearTimeout(we),we=setTimeout(()=>{let D=innerWidth/innerHeight;Math.abs(D-fe)>.15&&V&&(fe=D,j(V))},400)}),Et("#lbody").addEventListener("click",D=>{let O=D.target.closest("a");O&&(O.dataset.t?ne(O.dataset.t):O.dataset.u&&t({type:"url",url:O.dataset.u}))}),Et("#lclose").onclick=()=>Z(!1),Et("#lback").onclick=()=>{f?q():Z(!1)},Et("#lobs").onclick=()=>f&&t({type:"obsidian",title:f}),Et("#lfind").oninput=q,Et("#lcap").addEventListener("keydown",D=>{if(D.key==="Enter"&&!D.shiftKey){D.preventDefault();let O=D.target.value.trim();O&&(t({type:"capture",text:O}),D.target.value="",D.target.placeholder="Saved to today\u2019s note \u2713",setTimeout(()=>D.target.placeholder="Jot a note \u2014 Enter saves it to today",2400))}}),addEventListener("keydown",D=>{D.key==="Escape"&&document.body.classList.contains("leaf")&&(D.stopPropagation(),Z(!1))},!0);function F(D){h=D||[];let O=Et("#today3");O.innerHTML=h.length?h.map(H=>`<li><span>${gi(H.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/\*\*/g,""))}</span></li>`).join(""):""}return{group:g,get count(){return i.length},receive(D){if(D.type==="vault"){D.notes=D.notes.filter(H=>H.f!=="Daily"&&H.f!=="History");let O=JSON.stringify(D.notes.map(H=>[H.t,H.l.length]));O!==this._k&&(this._k=O,j(D.notes)),F(D.today),!f&&document.body.classList.contains("leaf")&&q()}else D.type==="noteText"&&ie(D)},tick(D,O,H){g.position.copy(e.position);let ee=H?0:.16+.84*(1-Math.min(1,Re.uDay.value*1.6));if(d+=(ee-d)*Math.min(1,D*2),p.uVis.value=d,p.uT.value=O,p.uOn.value+=(c-p.uOn.value)*Math.min(1,D*6),E+=D,E>A&&d>.6){E=0,A=18+Math.random()*40;let J=-.35+Math.random()*.8,ve=.42+Math.random()*.12,pe=new I(Math.sin(J)*Math.cos(ve),Math.sin(ve),-Math.cos(J)*Math.cos(ve));T.position.copy(pe).multiplyScalar(Mf),T.lookAt(e.position.clone().sub(g.position)),T.rotateZ(-.35-Math.random()*.5+(Math.random()<.4?Math.PI+.8:0)),T.scale.set(62,5,1),T.visible=!0}T.visible&&(x.uniforms.uM.value=E/.95,E>.95&&(T.visible=!1)),g.visible=d>.01},move(D,O){let H=W(D,O);return U(H),H>=0},click(D,O){let H=W(D,O);return H<0?!1:(ne(i[H].t),!0)},panel:Z,open:ne}}function wf(){let n=new Pt(220,84,150,90);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let e=new He(n,ot({vertexShader:"varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return e.frustumCulled=!1,e}function _c(n,e,t,i,s,r,a,o,l,c){let u=Dn(c),h=new Ht,f=[],d=[];for(let m=0;m<=l;m++){let M=m/l;if(f.push(-1,M,0,1,M,0),m<l){let v=m*2;d.push(v,v+1,v+2,v+1,v+3,v+2)}}h.setAttribute("position",new Ee(f,3)),h.setIndex(d);let g=new Float32Array(n*4),y=new Float32Array(n*4);for(let m=0;m<n;m++)g.set([u()*e,t+(i-t)*Math.pow(u(),s),r+(a-r)*Math.pow(u(),1.5),u()*6.283],m*4),y.set([u(),u(),u(),o*(.6+.7*u())],m*4);h.setAttribute("aO",new pt(g,4)),h.setAttribute("aQ",new pt(y,4)),h.instanceCount=n;let p=new He(h,ot({side:tt,uniforms:{uW:{value:e}},vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
  void main(){ float t=position.y; float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y);
    float g=gust(b), clump=n2(b*.55+40.); float H=aO.z*(.62+.65*clump)*mix(1.,.6,smoothstep(-26.,-36.,aO.y));
    float dist=length(b-uCam.xz); float w=aQ.w*(1.+dist*.035)*(1.-pow(t,1.6));
    float lean=.22+.75*g+.2*sin(uTime*(2.6+aQ.x*1.4)+aO.w*.5+b.x*.9)*(0.3+g)+(aQ.y-.5)*.55;
    float a=lean*t; vec3 p=vec3(b.x,0.,b.y); float ca=cos(aO.w),sa=sin(aO.w);
    p.xz+=vec2(mix(ca,1.,.35),sa*.55)*position.x*w;
    p.x+=H*sin(a)*t; p.z+=H*(aQ.z-.5)*.5*t*t; p.y=terrain(b)+H*cos(a*.85)*t; vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*1.1; p.y-=pk*H*t*t*.42; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4;
    vW=p; vI=vec3(t,g,aQ.x); vS=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec3 vW,vI; varying float vS;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    float t=vI.x; vec3 base=cInk*.5; vec3 dry=mix(vec3(.20,.17,.105),vec3(.095,.145,.14),vI.z);
    vec3 c=mix(base,dry*uGreen,smoothstep(.05,.85,t)); c*=.55+.75*vI.y;
    c+=(cMoon*.34*back+cGlow*.1)*t*t*(.35+1.1*vI.y); c*=.82+.18*abs(vS); c=mix(c,(cGlow*.42+vec3(.10,.12,.13))*(.5+.8*vI.y),max(uFrost,uSnow*.8)*smoothstep(.35,1.,t)*(.45+.55*vI.z)); c*=1.-.22*uRain*(1.-t);
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return p.frustumCulled=!1,p}function Uy(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d"),t=Dn(99);e.lineCap="round";let i=r=>[70+70*r*r,505-455*r];for(let r=0;r<19;r++){let a=.12+.82*r/19,[o,l]=i(a),c=r%2?1:-1,u=(150-70*a)*(.8+.4*t());for(let h=0;h<34;h++){let f=h/34,d=o+c*18*Math.sin(f*2.2)+f*u*.5,g=l-u*.86*f+f*f*u*.42;for(let y=0;y<5;y++){let p=-1.15+t()*1.7,m=9+t()*17;e.strokeStyle=`rgba(255,255,255,${.22+.4*t()})`,e.lineWidth=.7+t()*1.1,e.beginPath(),e.moveTo(d,g),e.lineTo(d+Math.cos(p)*m,g+Math.sin(p)*m),e.stroke()}}}let s=new Kt(n);return s.anisotropy=4,s}function Ef(n,e,t,i,s,r){let a=Dn(r),o=new Ht,l=[],c=[],u=7;for(let p=0;p<=u;p++)if(l.push(-.5,p/u,0,.5,p/u,0),p<u){let m=p*2;c.push(m,m+1,m+2,m+1,m+3,m+2)}o.setAttribute("position",new Ee(l,3)),o.setIndex(c);let h=new Float32Array(n*4),f=new Float32Array(n*2),d=[];for(let p=0;p<n;p++)d.push([a()*e,t+(i-t)*Math.pow(a(),s),.95+.75*a(),a()*6.28]);d.sort((p,m)=>p[1]-m[1]),d.forEach((p,m)=>{h.set(p,m*4),f.set([a(),a()],m*2)}),o.setAttribute("aO",new pt(h,4)),o.setAttribute("aQ",new pt(f,2)),o.instanceCount=n;let g=p=>{let m=new He(o,ot({side:tt,transparent:!p,depthWrite:p,uniforms:{uW:{value:e},uT:{value:p?null:Uy()}},vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${p?"float t=position.y*.74; float w=.007;":"float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);"}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${p?"vec3 c=cInk+vec3(.06,.05,.03); float al=1.;":`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));return m.frustumCulled=!1,m.renderOrder=p?0:3,m},y=new ut;return y.add(g(!0),g(!1)),y}function Ny(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=Dn(321);e.lineCap="round",e.lineJoin="round";let i=256,s=338,r=(l,c,u,h,f)=>{let d=[];for(let g=0;g<=22;g++){let y=g/22,p=l+u*y*y*1.9,m=c*y;d.push([g?d[g-1][0]+Math.cos(p)*c/22:i+Math.cos(l)*9,g?d[g-1][1]+Math.sin(p)*c/22:s+Math.sin(l)*7])}for(let g=1;g<d.length;g++){let y=g/d.length,p=h*Math.sin(Math.PI*Math.min(1,.16+y*.84))*(1+.22*Math.sin(y*21+l*9)),m=f*(.55+.6*Math.sin(y*2.6));e.strokeStyle=`rgb(${Math.min(255,120+135*m)|0},${8+46*m*m|0},${14+38*m*m|0})`,e.lineWidth=Math.max(1.2,p),e.beginPath(),e.moveTo(...d[g-1]),e.lineTo(...d[g]),e.stroke()}e.strokeStyle=`rgba(255,${120*f|0},${96*f|0},.45)`,e.lineWidth=1,e.beginPath(),d.forEach((g,y)=>y?e.lineTo(g[0]-1,g[1]-1.2):e.moveTo(...g)),e.stroke()},a=l=>{let c=172+t()*50,u=l<-Math.PI/2?-1:1,h=i+Math.cos(l)*c*1.05,f=s+Math.sin(l)*c*.86-18,d=i+Math.cos(l)*c*.95,g=s+Math.sin(l)*c*.25+12;e.strokeStyle="rgba(196,26,34,.92)",e.lineWidth=2.5,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(d,g,h,f),e.stroke(),e.fillStyle="#5b1416",e.beginPath(),e.ellipse(h,f,5.4,2.3,l+.9*u,0,7),e.fill(),e.fillStyle="rgba(240,190,90,.8)",e.fillRect(h-1,f-1,2,2)};e.strokeStyle="#31402a",e.lineWidth=8,e.beginPath(),e.moveTo(i,s),e.lineTo(i+3,512),e.stroke(),e.strokeStyle="rgba(130,150,96,.6)",e.lineWidth=2,e.beginPath(),e.moveTo(i-2,s),e.lineTo(i+1,512),e.stroke();for(let l=0;l<17;l++)a(-Math.PI*(.04+.92*(l+t()*.5)/17));for(let l=0;l<2;l++)for(let c=0;c<19;c++){let u=(c+.5+(t()-.5)*.6)/19,h=-Math.PI*(.02+.96*u),f=u<.5?1:-1;r(h,(l?118:142)*(.82+.32*t()),f*(l?.62:.78)*(.7+.7*t())*(.55+.9*Math.abs(u-.5)*1.4),l?7.2:6,l?.6+.5*t():.25+.4*t())}let o=new Kt(n);return o.anisotropy=8,o}function Sf(n,e,t){let i=Dn(t),s=new Ht;s.setAttribute("position",new Ee([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=[],a=[];for(let l=0;l<16;l++)a.push([i()*e,4-13*Math.pow(i(),1.2)]);for(let l=0;l<n;l++){let c=a[l%16],u=i()*6.28,h=Math.sqrt(i())*1.5;r.push([c[0]+Math.cos(u)*h*1.5,Math.min(4.2,c[1]+Math.sin(u)*h*.8),.62+.3*i(),i()*6.28])}r.sort((l,c)=>l[1]-c[1]),s.setAttribute("aO",new pt(new Float32Array(r.flat()),4)),s.instanceCount=n;let o=new He(s,ot({side:tt,transparent:!0,depthWrite:!1,uniforms:{uW:{value:e},uT:{value:Ny()}},vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}var sr={uPet:{value:0},uMuch:{value:1},cA:{value:new Be},cB:{value:new Be}};function Tf(n){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.save(),t.translate(64,70),t.beginPath();for(let o=0;o<7;o++){let l=-Math.PI/2+(o-3)*.74,c=[34,46,56,62,56,46,34][o];t.moveTo(0,0),t.quadraticCurveTo(Math.cos(l-.3)*c*.6,Math.sin(l-.3)*c*.6,Math.cos(l)*c,Math.sin(l)*c),t.quadraticCurveTo(Math.cos(l+.3)*c*.6,Math.sin(l+.3)*c*.6,0,0)}t.fill(),t.fillRect(-1.5,0,3,44),t.restore(),t.translate(192,64),t.beginPath(),t.moveTo(0,50),t.bezierCurveTo(-46,22,-44,-34,-12,-50),t.lineTo(0,-36),t.lineTo(12,-50),t.bezierCurveTo(44,-34,46,22,0,50),t.fill();let i=Dn(5),s=new Ht;s.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=i();s.setAttribute("aO",new pt(r,4)),s.instanceCount=n;let a=new He(s,ot({side:tt,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new Kt(e)},...sr},vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return a.frustumCulled=!1,a.renderOrder=5,a}function Af(n=210){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.translate(32,32),t.beginPath(),t.moveTo(0,28),t.bezierCurveTo(-26,12,-24,-20,-6,-28),t.lineTo(0,-20),t.lineTo(6,-28),t.bezierCurveTo(24,-20,26,12,0,28),t.fill();let i=Dn(83),s=new Ht;s.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n*4;l++)r[l]=i(),a[l]=i();s.setAttribute("aO",new pt(r,4)),s.setAttribute("aQ",new pt(a,4)),s.instanceCount=n;let o=new He(s,ot({side:tt,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new Kt(e)},uAge:{value:-1},uFrom:{value:new I}},vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o}function Rf(n=90){let e=Dn(61),t=new Ht;t.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new pt(i,4)),t.instanceCount=n;let s=new He(t,ot({transparent:!0,depthWrite:!1,blending:nn,uniforms:{uAmt:{value:0}},vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }"}));return s.frustumCulled=!1,s.renderOrder=8,s}function Cf(n=11){let e=new Ht,t=[],i=[],s=[],r=u=>{let h=t.length/3;[[0,.1,-.02],[0,-.16,0],[.3,.13,0],[.3,-.1,0],[.66,.05,0],[.66,-.09,0],[1,-.16,0]].forEach(f=>{t.push(f[0]*u,0,f[1]),i.push(f[0])}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(f=>s.push(...f.map(d=>h+d)))};r(1),r(-1);let a=t.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(u=>{t.push(...u),i.push(0)}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(u=>s.push(...u.map(h=>a+h))),e.setAttribute("position",new Ee(t,3)),e.setAttribute("aX",new Ee(i,1)),e.setIndex(s);let o=Dn(17),l=new Float32Array(n*4);for(let u=0;u<n;u++){let h=Math.ceil(u/2),f=u%2?1:-1;l.set([-h*1.5+(o()-.5)*.6,(o()-.5)*.7-h*.1,f*h*1.15+(o()-.5)*.5,o()],u*4)}e.setAttribute("aO",new pt(l,4)),e.instanceCount=n;let c=new He(e,ot({side:tt,uniforms:{uAt:{value:new I},uDir:{value:1},uSz:{value:1}},vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }"}));return c.frustumCulled=!1,c.visible=!1,c}function Pf(){let n=new ut;return[-5,-11,-19,-30].forEach((e,t)=>{let i=new Pt(130,4.5+t*1.6),s=new He(i,ot({transparent:!0,depthWrite:!1,uniforms:{uZ:{value:e},uA:{value:[.26,.36,.46,.5][t]}},vertexShader:"uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));s.frustumCulled=!1,s.renderOrder=1,n.add(s)}),n}function Lf(n=7){let t=new Ht,i=[],s=[];for(let a=0;a<=220;a++)if(i.push(a/220,-1,0,a/220,1,0),a<220){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new Ee(i,3)),t.setIndex(s),t.setAttribute("aI",new pt(new Float32Array([...Array(n).keys()]),1)),t.instanceCount=n;let r=new He(t,ot({side:tt,transparent:!0,depthWrite:!1,vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }"}));return r.frustumCulled=!1,r.renderOrder=6,r}function If(n=3400){let e=Dn(77),t=new Ht;t.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new pt(i,4)),t.instanceCount=n;let s=new He(t,ot({side:tt,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }"}));return s.frustumCulled=!1,s.renderOrder=7,s}var Mc={Action:["#8f1216","#f1e6cf"],Adventure:["#1f4a3a","#f1e6cf"],Creative:["#e9dfc8","#17181a"],Puzzle:["#4a2350","#f3e3c6"],Racing:["#c46a12","#1a1410"],Sandbox:["#16384a","#f1e6cf"],Social:["#1a1817","#d8a650"],Sports:["#2b5f86","#f6eedb"],Strategy:["#5a3a1c","#f1e0bd"],Other:["#3c4448","#f1e6cf"]},pa=13,Df=2.95,Fy=.35,Oy=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function zy(n,e){let s=document.createElement("canvas");s.width=512,s.height=1536;let r=s.getContext("2d"),[a,o]=n.add?Mc.Creative:Mc[n.genre]||Mc.Other;r.fillStyle=a,r.fillRect(0,0,512,1536);let l=e*77+9,c=()=>(l=l*16807%2147483647)/2147483647;r.globalAlpha=.06;for(let d=0;d<900;d++)r.fillStyle=c()>.5?"#000":"#fff",c()>.5?r.fillRect(0,c()*1536,512,1):r.fillRect(c()*512,0,1,1536);r.globalAlpha=1,r.fillStyle=o,r.globalAlpha=.92,r.fillRect(0,1386,512,12),r.fillRect(0,1414,512,5),n.add||(r.globalAlpha=.95,r.font="76px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.genre,512/2,62)),r.beginPath(),r.arc(512/2,300,176,0,7),r.lineWidth=13,r.strokeStyle=o,r.setLineDash([]),r.stroke(),r.globalAlpha=1;let u=n.add?null:await Oy(n.icon);u?r.drawImage(u,512/2-128,172,256,256):(r.fillStyle=o,r.font="230px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.add?"+":n.name[0],512/2,308)),r.save(),r.translate(512/2,540),r.rotate(Math.PI/2),r.fillStyle=o,r.textAlign="left",r.textBaseline="middle";let h=216;do r.font=h+"px Yuji",h-=6;while(r.measureText(n.name).width>830&&h>50);r.fillText(n.name,0,0),r.restore();let f=new Kt(s);return f.colorSpace=Tt,f.anisotropy=8,f}async function Uf(n){let e=new ut;for(let t=0;t<n.length;t++){let i=new ut,s=n[t].x,r=Fy-t%2*.55,a=_n(s,r);i.position.set(s-.62,a,r),i.rotation.z=(t%3-1)*.018;let o=ot({vertexShader:"varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }"}),l=new He(new Ln(.022,.03,3.75,10),o);l.position.y=1.8;let c=new He(new Ln(.015,.015,1.16,8),o);c.rotation.z=Math.PI/2,c.position.set(.54,3.56,0);let u={uT:{value:await zy(n[t],t)},uS:{value:t*2.7},uHot:{value:0}},h=new Pt(1.02,2.95,26,44);h.translate(.54,-1.475,0);let f=new He(h,ot({uniforms:u,side:tt,vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));f.frustumCulled=!1,i.add(l,c,f);let d=new He(new Pt(1.2,3.2),new $s({visible:!1}));d.position.set(.54,2.05,.1),d.userData.k=t,i.add(d),i.userData={u,hit:d,target:0},e.add(i)}return e}function Nf(n,e,t,i){let s=t*7919+13,r=()=>(s=s*16807%2147483647)/2147483647,a=(c,u)=>c+r()*(u-c),o="",l=(c,u,h,f,d)=>{let g=Math.max(6,(u-c)/14|0),y=[],p=[];for(let m=0;m<=g;m++){let M=m/g,v=f*(1-.85*M**5)*(M<.06?.7+5*M:1),x=(r()-.5)*f*.35,T=Math.sin(M*2.6)*-e*.035;y.push([c+(u-c)*M,h+T-v/2+x]),p.unshift([c+(u-c)*M,h+T+v/2+x*.5])}o+=`<path opacity="${d.toFixed(2)}" d="M${y.concat(p).map(m=>m.map(M=>M.toFixed(1))).join("L")}Z"/>`};for(let c=0;c<15;c++){let u=c/14,h=Math.abs(u-.5)<.27;l(n*a(0,h?.02:.08),n*(h?a(.9,.99):a(.6,.97)),e*(.17+.66*u),e*(h?a(.13,.2):a(.04,.11)),h?a(.9,1):a(.3,.75))}for(let c=0;c<9;c++)l(n*a(.7,.88),n*a(.93,1),e*a(.2,.8),a(.8,2.4),a(.4,.8));return`<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="${i}">${o}</svg>`}var sn={cuts:.1,gap:.055,hold:.62,fall:.74,clear:1.75,arrive:2.95,end:3.25},By=329741,Ff=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`,ma=1,rn=()=>(ma=ma*16807%2147483647)/2147483647;function Of(n){return[[-.1,.02,21],[.35,.1,-38],[-.45,-.15,64],[.1,-.35,6],[-.2,.42,-17],[.75,-.1,78],[.05,.05,-62]].map(([t,i,s],r)=>{let a=(s+(rn()-.5)*10)*Math.PI/180;return{x:t*n+(rn()-.5)*.12,y:i+(rn()-.5)*.1,a,dir:r%2?-1:1,w:r===0?1:.5+rn()*.4}})}function ky(n,e){let t=-Math.sin(e.a),i=Math.cos(e.a),s=[],r=a=>(a[0]-e.x)*t+(a[1]-e.y)*i;for(let a of n){let o=[],l=[];a.forEach((c,u)=>{let h=a[(u+1)%a.length],f=r(c),d=r(h);if((f>=0?o:l).push(c),f*d<0){let g=f/(f-d),y=[c[0]+(h[0]-c[0])*g,c[1]+(h[1]-c[1])*g];o.push(y),l.push(y)}});for(let c of[o,l])c.length>2&&s.push(c)}return s}function zf(){let n,e,t=!1,i=null;function s(){n||(e=document.createElement("canvas"),e.id="gate",document.body.append(e),n=new ss({canvas:e,antialias:!0,powerPreference:"high-performance"}),n.setClearColor(By,1),n.autoClear=!1,i=a())}let r={uT:{value:0},uMap:{value:null},uAsp:{value:1},uFall:{value:0},uInk:{value:0},uPx:{value:1}};function a(){let x=new Gn,T=new At(58,1,.1,170),E={uT:r.uT,uZ:{value:0},uPx:r.uPx,uDawn:{value:0},uHono:{value:la}},A=`uniform float uZ,uT,uDawn; ${Ff}
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=.86+.14*sin(uT*9.+k*4.); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-166.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.2,.27,.37)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),vec3(.22,.4,.48),smoothstep(60.,150.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`,P=(q,ne={})=>new st({uniforms:E,side:tt,...ne,vertexShader:"varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vW,vN; ${A} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${q} }`}),B=fa(),_=24,S=new ht,V=B.children[0].geometry,j=Ur(B.children.slice(1).map(q=>{q.updateMatrix();let ne=(q.geometry.index?q.geometry.toNonIndexed():q.geometry.clone()).applyMatrix4(q.matrix);for(let ie of Object.keys(ne.attributes))ie!=="position"&&ie!=="normal"&&ne.deleteAttribute(ie);return ne})),U=(q,ne,ie,fe)=>{let we=new Ks(q,ne,ie);for(let F=0;F<ie;F++)we.setMatrixAt(F,fe(F));return we.frustumCulled=!1,x.add(we),we},G=q=>S.makeScale(1+.02*Math.sin(q*5),1+.03*Math.sin(q*3.1),1.15).setPosition(.06*Math.sin(q*2.3),0,-q*6.5),W=new st({uniforms:E,vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vP,vW,vN; ${A} ${ca} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }`});U(V,W,_,G),U(j,P("vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),5,q=>G(q*5+2));let te=new Wn(.24,40,48);{let q=te.attributes.position;for(let ne=0;ne<q.count;ne++){let ie=q.getY(ne)/.24,fe=Math.abs(ie)>.86?.52/Math.max(Math.sqrt(1-ie*ie),.02):1+.022*Math.cos(ie*62);q.setXYZ(ne,q.getX(ne)*Math.min(fe,1.4),q.getY(ne)*1.4,q.getZ(ne)*Math.min(fe,1.4))}te.computeVertexNormals()}U(te,P("float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=.92+.08*sin(uT*9.+k*4.); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);"),13,q=>S.identity().setPosition(q%2?1.75:-1.75,2.9,-q*13+.9)),U(new Pt(30,190,1,1).rotateX(-Math.PI/2),P(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5; gl_FragColor=vec4(fog(c,vW),1.);`),1,()=>S.identity().setPosition(0,0,-75)),U(new Ln(.32,.48,22,9),P("vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),90,q=>S.identity().setPosition((q%2?1:-1)*(4.4+rn()*9),10.5,-rn()*165+4));let Z=(q,ne,ie,fe)=>{let we=new Ke,F=[],D=[];for(let H=0;H<q;H++)F.push(...ne(H)),D.push(rn());we.setAttribute("position",new Ee(F,3)),we.setAttribute("k",new Ee(D,1));let O=new Fi(we,new st({uniforms:E,transparent:!0,depthWrite:!1,blending:nn,vertexShader:`attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${fe} }`,fragmentShader:`uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${ie} }`}));O.frustumCulled=!1,x.add(O)};return Z(260,()=>[(rn()-.5)*8,rn()*5.5,-rn()*130],"float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);","q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);"),Z(520,q=>{let ne=q*2.39996,ie=Math.sqrt((q+.5)/520);return[Math.cos(ne)*ie*13,2.6+Math.sin(ne)*ie*9,-156-rn()*14]},"gl_FragColor=vec4(mix(vec3(.56,.86,.94),vec3(1.,.95,.86),step(.7,vK)),(exp(-r*14.)*2.+exp(-r*3.)*.4)*vA);","q+=vec3(sin(uT+k*40.),cos(uT*.8+k*60.),0.)*.25; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(40.,uPx*(5.+k*7.)*(.5+uDawn*1.6)); vA=(.35+.65*k)*smoothstep(0.,.5,uDawn);"),{scene:x,cam:T,V:E}}function o(x,T){let E=T.reduce(ky,[[[-x,-1],[x,-1],[x,1],[-x,1]]]),A=[],P=[],B=[];for(let j of E){let U=j.reduce((te,Z)=>te+Z[0],0)/j.length,G=j.reduce((te,Z)=>te+Z[1],0)/j.length,W=[rn(),rn(),rn()];for(let te=1;te<j.length-1;te++)for(let Z of[j[0],j[te],j[te+1]])A.push(Z[0],Z[1],0),P.push(U,G),B.push(...W)}let _=new Ke,S=(j,U,G)=>_.setAttribute(j,new Ee(U,G));S("position",A,3),S("c",P,2),S("k",B,3);let V=new He(_,new st({uniforms:r,side:tt,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; uniform float uFall,uAsp; varying vec2 vU; varying float vL,vF;
      mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
      void main(){ vU=position.xy/vec2(uAsp,1.)*.5+.5; float slip=smoothstep(0.,.12,uFall),f=max(0.,uFall-.1-k.x*.16),e=f*f; vF=f; vec2 out2=normalize(c+vec2(.001,.0));
        mat3 R=rot(vec3(k.y-.5,k.z-.5,.25*(k.x-.5)),e*(3.+5.*k.y)); vec3 n=R*vec3(0.,0.,1.); vL=.72+.28*abs(n.z)+.5*pow(1.-abs(n.z),3.);
        vec3 q=R*vec3(position.xy-c,0.)+vec3(c,0.); q.xy+=out2*(.014*slip+e*(1.6+1.8*k.z)); q.y-=e*e*2.6; q.z+=e*(2.2+2.6*k.x); gl_Position=vec4(q.x/uAsp,q.y,-q.z*.05,1.-q.z*.17); }`,fragmentShader:"uniform sampler2D uMap; uniform float uInk,uFall; varying vec2 vU; varying float vL,vF; void main(){ vec3 c=texture2D(uMap,vU).rgb; float g=dot(c,vec3(.3,.59,.11)); vec3 ink=vec3(smoothstep(.2,.42,g))*vec3(.95,.93,.87)+.02; c=mix(c,ink,uInk); gl_FragColor=vec4(c*vL,1.); }"}));return V.frustumCulled=!1,V}function l(x,T){let E=[],A=[],P=[];T.forEach((S,V)=>{let j=x*.9+.45,U=.17*S.w,G=Math.cos(S.a),W=Math.sin(S.a);for(let[te,Z]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])E.push(S.x+G*j*te-W*U*Z,S.y+W*j*te+G*U*Z,0),A.push(te*S.dir,Z),P.push(sn.cuts+V*sn.gap,V*7.7,j/U,S.w)});let B=new Ke;B.setAttribute("position",new Ee(E,3)),B.setAttribute("a",new Ee(A,2)),B.setAttribute("b",new Ee(P,4));let _=new He(B,new st({uniforms:r,transparent:!0,depthTest:!1,depthWrite:!1,side:tt,vertexShader:"attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; void main(){ vA=a; vB=b; gl_Position=vec4(position.x/uAsp,position.y,0.,1.); }",fragmentShader:`uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${Ff} void main(){ float t=uT-vB.x; if(t<0.)discard; float x=vA.x*.5+.5,head=t/.075,trail=head-x; if(trail<0.)discard; float y=vA.y,bow=.42*sin(x*3.1)-.2; y-=bow;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.72)),0.),1.5),thin=exp(-max(t-.05,0.)*7.); vec2 sp=vec2(x*vB.z*.055+vB.y,vB.y);
        float bris=fb(vec2(sp.x*.8,y*17.+sp.y)),edge=fb(vec2(sp.x*3.1,sign(y)*5.+sp.y)),wd=lens*(.1+.9*thin)*(.35+1.15*edge); float e=abs(y)/max(wd,.012);
        float core=exp(-pow(abs(y)/max(lens*(.03+.13*edge)*(.25+thin),.005),2.)),hair=smoothstep(.47,.56,bris+.2*(1.-e)-.16*smoothstep(.45,1.,x)),dry=smoothstep(1.,.8,e)*hair*min(1.,thin*1.6),tip=exp(-trail*trail*1400.)*step(head,1.15)*step(abs(y),lens);
        float drop=smoothstep(.79,.84,n(vec2(sp.x*5.,y*6.+sp.y*3.)))*smoothstep(1.,.2,abs(y))*thin;
        vec3 c=mix(vec3(.015,.018,.025),vec3(.72,.05,.04),smoothstep(.5,.72,edge)*step(.25,y)); c=mix(c,vec3(1.,.985,.95),clamp(core*1.3+tip,0.,1.)); float a=clamp(dry+drop*.9+core+tip,0.,1.)*(1.-smoothstep(.05,.3,uFall)); gl_FragColor=vec4(c,a); }`}));return _.frustumCulled=!1,_.renderOrder=5,_}function c(){if(s(),u(),n.compile(i.scene,i.cam),t)return;ma=7;let x=Of(r.uAsp.value),T=new Gn;T.add(o(r.uAsp.value,x),l(r.uAsp.value,x)),n.compile(T,new is),f=T}function u(){let x=Math.min(devicePixelRatio||1,innerWidth>2e3?1:1.4);n.setPixelRatio(x),n.setSize(innerWidth,innerHeight,!1),r.uAsp.value=innerWidth/innerHeight,r.uPx.value=x*innerHeight/956,i.cam.aspect=r.uAsp.value,i.cam.updateProjectionMatrix()}let h=null,f=null,d=[];function g(x,T){if(t)return;t=!0,s(),u(),ma=(Math.random()*1e9|0)+1,e.className="on",r.uT.value=0,r.uFall.value=0,r.uInk.value=0;let E=Of(r.uAsp.value),A=new Gn,P=new is;A.add(o(r.uAsp.value,E),l(r.uAsp.value,E));let B=new Ct(x);B.colorSpace=Rt,B.minFilter=yt,B.generateMipmaps=!1,B.needsUpdate=!0,r.uMap.value=B,h={front:A,flat:P,tex:B,done:T,told:!1}}let y=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;function p(x){if(!h)return;r.uT.value=x;let{V:T,cam:E,scene:A}=i,P=Math.max(0,x-sn.hold)/(sn.arrive-sn.hold);r.uFall.value=Math.max(0,x-sn.fall),r.uInk.value=x>sn.hold-.06&&x<sn.fall+.03?1:0;let B=Math.min(1,P),_=5.5-146*Math.pow(B,2.1);E.position.set(.16*Math.sin(x*5.2)*(1-B),2.05+.07*Math.sin(x*10.4)*(1-B)+.5*B,_),E.lookAt(0,2.5+.1*B,_-30),E.rotation.z+=.02*Math.sin(x*2.6),E.fov=58+26*y(Math.min(1,B*1.15))-16*Math.max(0,B-.87)/.13,E.updateProjectionMatrix(),T.uZ.value=_,T.uDawn.value=Math.max(0,B-.45)/.55}function m(){if(!h)return;let x=r.uT.value;n.clear(),x>sn.hold&&n.render(i.scene,i.cam),n.clearDepth(),x<sn.clear+.3&&n.render(h.front,h.flat),e.style.opacity=1}function M(x,T){g(x,T);let E=0;d.length=0;let A=P=>{if(!h)return;E=E||P,d.push(P);let B=(P-E)/1e3;p(Math.min(B,sn.end)),m(),B>=sn.arrive&&!h.told&&(h.told=!0,T()),requestAnimationFrame(A)};requestAnimationFrame(A)}function v(){h&&(h.front.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}),h.tex.dispose(),h=null,t=!1,e.className="")}return{play:M,start:g,seek:p,draw:m,clear:v,prepare:c,get busy(){return t},pace(){let x=d.slice(1).map((T,E)=>T-d[E]).sort((T,E)=>T-E);return x.length?`${x.length} frames, middle ${x[x.length>>1].toFixed(1)}ms, worst ${x[x.length-1].toFixed(0)}ms`:"none"}}}var Vf=n=>new Be(n),Bf=Vf(9428208),kf=Vf(15986402),Hf=20261225,jt=()=>(Hf=Hf*16807%2147483647)/2147483647,Gf=()=>{for(;;){let n=new I(jt()*2-1,jt()*2-1,jt()*2-1);if(n.lengthSq()<1)return n}},Hy=()=>Gf().normalize().multiplyScalar(9+jt()*9),Wf=329741,zr=2100;function Xf(){let n=new Gn,e=new At(38,1,.1,80),t=new ut;n.add(t);let i=[],s=new Map,r=.25,a=v=>[v.x,v.y,v.z].map(x=>Math.floor(x/r)).join();for(;i.length<zr;){let v=Gf().normalize(),x=jt()<.74,T=v.x<0?-1:1,E=1+.085*Math.sin(v.y*11+3*Math.sin(v.z*7))+.06*Math.sin(v.z*15+v.x*9),A=(x?.93+jt()*.09:Math.cbrt(jt())*.88)*E,P=new I(v.x*1.12,v.y*.98,v.z*1.22).multiplyScalar(A*1.42);P.x+=T*.09,P.y<-.7&&P.multiplyScalar(.93);let B={p:P,f:Hy(),k:jt(),s:x?.55+jt()*.75:.4+jt()*.5,c:Bf.clone().lerp(kf,jt()*.6).multiplyScalar(x?.95:.6)};jt()<.03&&(B.s=2.1,B.c=kf.clone()),B.n=i.length,i.push(B);let _=a(P);(s.get(_)||s.set(_,[]).get(_)).push(B)}let o=[];for(let v of i){let[x,T,E]=a(v.p).split(",").map(Number),A=[];for(let P=-1;P<2;P++)for(let B=-1;B<2;B++)for(let _=-1;_<2;_++)for(let S of s.get([x+P,T+B,E+_].join())||[]){let V=S.p.distanceTo(v.p);S!==v&&V<r&&A.push([V,S])}A.sort((P,B)=>P[0]-B[0]).slice(0,4).forEach(([,P])=>{(P.k>v.k||jt()<.4)&&(o.push([v,P]),jt()<.06&&jt())})}let l={uK:{value:0},uPx:{value:1},uWire:{value:0},uGlow:{value:0},uAsp:{value:1},uTi:{value:0}},c=new kt(new Float32Array(zr*3),3),u=`uniform float uK,uPx,uTi; attribute vec3 from; attribute float seed; varying float vG;
    vec3 place(){ float s=seed,k=clamp(uK*1.55-s*.55,0.,1.),m=k*k*k*(k*(k*6.-15.)+10.); vG=m; vec3 w=vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,p=position+w; float o=1.-m,h=sin(m*3.1416);
      vec3 q=mix(from,p,m); q.y+=h*o*(1.2+2.4*fract(s*7.3)); q.x+=h*o*sin(s*40.+uTi*2.)*.9; float a=h*(.9+.7*fract(s*3.1)),c=cos(a),d=sin(a); q.xz=mat2(c,d,-d,c)*q.xz; return q; }`,h={transparent:!0,depthWrite:!1,depthTest:!1,blending:nn,uniforms:l},f=new Ke,d=(v,x,T,E)=>v.setAttribute(x,new Ee(E,T));d(f,"position",3,i.flatMap(v=>v.p.toArray())),d(f,"color",3,i.flatMap(v=>v.c.toArray())),d(f,"size",1,i.map(v=>v.s)),d(f,"seed",1,i.map(v=>v.k)),f.setAttribute("from",c);let g=new Fi(f,new st({...h,vertexShader:u+`attribute vec3 color; attribute float size; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=smoothstep(0.,.06,uK*1.55-seed*.55),hot=1.-smoothstep(.45,.97,vG); vC=mix(color,vec3(1.,.17,.06),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }"})),y=f.clone();for(let v of["position","seed"])y.setAttribute(v,f.attributes[v]);y.setAttribute("from",c),y.setIndex(o.flatMap(([v,x])=>[v.n,x.n]));let p=new js(y,new st({...h,vertexShader:u+"uniform float uWire; varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; vA=.15*uWire*smoothstep(.86,1.,vG)*smoothstep(-26.,-9.,m.z); }",fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(${Bf.toArray().map(v=>v.toFixed(5)).join()},vA); }`})),m=new He(new Pt(9,7.4),new st({...h,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }"}));m.renderOrder=-1;for(let v of[m,g,p])v.frustumCulled=!1,t.add(v);function M(v,x,T,E){e.aspect=l.uAsp.value=v/x,e.fov=v/x>1.2?38:60,e.position.set(0,0,v/x>2?11.4:12.6),e.lookAt(0,.05,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.uPx.value=T*x/956,t.rotation.set(.06,E,0),t.updateMatrixWorld()}return{scene:n,cam:e,mind:t,U:l,from:c,frame:M}}var ye={still:.42,close:1.62,blade:2,hit:2.12,wide:2.12,shut:3.05,rise:3.5,form:5,arrive:5.05},zi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),on=(n,e,t)=>{let i=zi((t-n)/(e-n));return i*i*(3-2*i)},qn=(n,e,t)=>n+(e-n)*t,Vy=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;function qf({scene:n,cam:e,renderer:t,ron:i,kat:s,lil:r,stars:a}){let o=-1,l=null,c=!1,u=!1,h=0,f=new I,d=new I,g=new I,y=new I,p=new I,m=11,M=()=>(m=m*16807%2147483647)/2147483647,v={t:{value:null},uT:{value:0},uPx:{value:new xe},uC:{value:new I},uF:{value:new I},uR:{value:new I},uU:{value:new I},uRon:{value:new I},uM:{value:new I},uDrain:{value:0},uWave:{value:-1},uSky:{value:0},uFig:{value:0},uGl:{value:new it},uOut:{value:0},uZb:{value:new it},uEm:{value:0},uAs:{value:1}},x=new us(new st({uniforms:v,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb; uniform float uEm; varying vec2 v; ${Vy}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    void main(){ vec4 s=texture2D(t,v); vec3 c=s.rgb; if(uZb.z>.001){ vec2 o=(uZb.xy-v)*uZb.z; float j=hh(v*917.); c=vec3(0.); for(int i=0;i<14;i++)c+=min(texture2D(t,v+o*(float(i)+j)/14.).rgb,vec3(6.)); c/=14.; } float d=s.a*60.; vec2 q=v*2.-1.; vec3 ray=uF+uR*q.x+uU*q.y,w=uC+ray*d,rd=normalize(ray); bool sky=s.a>.985; float L=dot(c,vec3(.3,.59,.11));
      float ratio=c.r/(max(c.g,c.b)+.004),red=smoothstep(1.5,3.2,ratio)*smoothstep(.02,.09,c.r),pure=smoothstep(4.2,6.5,ratio)*smoothstep(.02,.09,c.r)*(1.-uFig*smoothstep(2.4,3.2,length(w.xz-uRon.xz)));
      // the light a cut-out would catch: where the thing just above, towards the moon, is far behind
      float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(.25,1.)*uPx*float(i)*1.15; rim+=step(1.6+d*.06,D(v+o)-d)*(1.-float(i)*.22); rim+=.7*step(1.6+d*.06,D(v+vec2(1.,.15)*uPx*float(i))-d)*(1.-float(i)*.22); }
      float fig=uFig*smoothstep(2.6,1.2,length(w.xz-uRon.xz))*step(uRon.y+.12,w.y)*(sky?0.:1.);
      // colour leaves first: steel, crushed blacks, and the man himself burning at the edges
      vec3 g=vec3(L); g=pow(g,vec3(1.35))*vec3(.50,.66,.78)*(sky?.55:.75); g=mix(g,g*.55+vec3(.75,.93,1.05)*min(rim,1.6)*1.1,fig); g+=(1.-fig)*uFig*vec3(.35,.47,.55)*min(rim,1.)*.10*(sky?0.:1.);
      c=mix(c,g,uDrain*(1.-.9*pure)); 
      // then the dark itself, running over the ground
      if(uWave>0.){ float r=length(w.xz-uRon.xz); vec2 dir=(w.xz-uRon.xz)/max(r,.01); float a=atan(dir.y,dir.x); float n=ff(w.xz*.55+dir*uT*.6),f=r-uWave+(n-.5)*(2.5+uWave*.13)+2.2*(nn(vec2(a*11.,uWave*.12))-.5)*min(1.,uWave*.1); 
        float in1=sky?0.:smoothstep(.12,-.12,f);
        // overhead it climbs from the horizon, in tongues
        float el=asin(clamp(rd.y,-1.,1.)),az=atan(rd.x,-rd.z); float sk=uSky*1.75-el-.32*(ff(vec2(az*3.4,el*2.2-uT*.5))-.5)*2.; float in2=smoothstep(-.015,.03,sk); float I=sky?in2:in1;
        float md=acos(clamp(dot(rd,uM),-1.,1.)),mr=mix(.1465,.075,uEm),moon=smoothstep(mr+.0035+.05*uEm,mr-.0035-.05*uEm,md); vec3 vd;
        if(sky){ vec2 sp=vec2(az,el)*vec2(120.,120.); vec2 ic=floor(sp); float h=hh(ic); vec2 off=fract(sp)-.5-(vec2(hh(ic+3.),hh(ic+9.))-.5)*.7; float st=step(.93,h)*exp(-dot(off,off)*mix(60.,320.,hh(ic+5.)))*(.5+.5*sin(uT*3.+h*90.)); 
          float neb=pow(ff(vec2(az*2.2+uT*.015,el*3.-1.)),2.4); vd=vec3(.0006,.0009,.0016)+vec3(.012,.0022,.004)*neb*1.2+vec3(.55,.75,.9)*st*.55; float cr=.62+.75*pow(L,.8)*.6; vd=mix(vd,vec3(.46,.010,.008)*cr*1.25,moon); vd+=vec3(.42,.012,.008)*(exp(-max(md-mr,0.)*8.)*.10+exp(-max(md-mr,0.)*34.)*.20)*(1.-moon); }
        else { float lit=pow(max(L,0.),1.25); vd=vec3(.0008,.0011,.0018)+vec3(.09,.010,.009)*lit*.5*smoothstep(60.,4.,d)+vec3(.03,.045,.055)*lit*.35; vd+=vec3(.60,.022,.014)*min(rim,1.4)*(d>9.?.55:.16)*smoothstep(3.,8.,d+4.*step(uRon.y+.1,w.y)); 
          vd=mix(vd,vec3(1.,.030,.016)*(c.r*3.2+.08),red); }
        c=mix(c,vd,I);
        // the burning edge of it
        float e=sky?exp(-abs(sk)*95.)*.9:exp(-abs(f)*mix(7.,1.7,clamp(d/40.,0.,1.)))*(.35+1.3*n); float ahead=sky?0.:exp(-max(f,0.)*.42)*step(0.,f); c*=1.-.72*ahead; c+=vec3(1.5,.30,.16)*e*(sky?.55:1.25)*(1.-uOut); c+=vec3(1.1,1.,.92)*pow(e,5.)*1.1; }
      // the glint that runs up the steel
      if(uGl.z>0.){ vec2 o=(v-uGl.xy)*vec2(uAs,1.); o=mat2(.966,-.259,.259,.966)*o; float st=exp(-abs(o.y)*420.)*exp(-abs(o.x)*3.4)+exp(-abs(o.x)*520.)*exp(-abs(o.y)*11.)+exp(-dot(o,o)*2600.)*1.6+exp(-dot(o,o)*60.)*.10; c+=vec3(1.,.93,.86)*st*uGl.z*3.; }
      c*=1.-uOut; if(uEm>0.){ float md=acos(clamp(dot(rd,uM),-1.,1.)),mr=mix(.1465,.075,uEm),m=smoothstep(mr+.0035+.05*uEm,mr-.0035-.05*uEm,md)+.35*uEm*exp(-max(md-mr,0.)*11.); float a=uOut*(1.-smoothstep(.62,1.,uEm)); c+=mix(vec3(.58,.013,.010),vec3(.34,.10,.035),smoothstep(.1,.8,uEm))*m*a*(sky?1.:smoothstep(.15,.8,uOut)); } gl_FragColor=vec4(c,s.a); }`})),T=new ta(1,1);{let z=T.attributes.position;for(let Y=0;Y<z.count;Y++){let N=z.getX(Y),oe=z.getY(Y),Q=z.getZ(Y),w=.62+.5*Math.abs(Math.sin(N*3.1+oe*5.3)*Math.cos(Q*4.7-N*2.2));z.setXYZ(Y,N*w*1.25,oe*w*.72,Q*w)}}T.computeVertexNormals();let E=120,A=new Ks(T,ot({side:tt,vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }"}),E);A.frustumCulled=!1,A.visible=!1,n.add(A);let P=Array.from({length:E},(z,Y)=>{let N=M()*6.283,oe=1.3+Math.pow(M(),.7)*11;return{x:Math.cos(N)*oe,z:Math.sin(N)*oe,s:(.03+Math.pow(M(),3.2)*.3)*(oe>3?1:.55),v:.35+M()*.9,d:M()*.75,r:[M()*6,M()*6,M()*6],w:(M()-.5)*1.8}}),B=new ht,_=new Ot,S=new Vn,V=Xf(),j=r.geometry.attributes.aO.array,U=j.length/4,G=r.material.uniforms.uW.value,W=new ht,te=Array.from({length:zr},()=>[M()*6.283,M()*.2]),Z=new Yt(4,4,{type:Cn,samples:4,depthBuffer:!1}),q=new us(new st({uniforms:{t:{value:Z.texture},uB:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,blending:pi,blendSrc:pn,blendDst:ns,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uB; varying vec2 v; void main(){ gl_FragColor=vec4(texture2D(t,v).rgb+uB*vec3(${[16,8,0].map(z=>((Wf>>z&255)/255).toFixed(5)).join()}),uB); }`}));function ne(){W.copy(V.mind.matrixWorld).invert();let z=V.from.array,Y=V.cam.matrixWorld.elements,N=Math.tan(V.cam.fov*Math.PI/360),oe=V.cam.position.z;for(let Q=0;Q<zr;Q++){let w=Q*7%U,b=j[w*4],k=j[w*4+1],ue=((b-e.position.x+G*.5)%G+G)%G-G*.5+e.position.x;y.set(ue+Math.cos(te[Q][0])*te[Q][1],_n(ue,k)+j[w*4+2]-.05+Math.sin(te[Q][0])*te[Q][1]*.6,k);let he=zi((e.position.z-k)*.55+3.4,3.4,12);y.project(e),p.set(y.x*N*V.cam.aspect*he,y.y*N*he,-he).applyMatrix4(V.cam.matrixWorld).applyMatrix4(W),y.z>1&&p.set(0,-30,0),z[Q*3]=p.x,z[Q*3+1]=p.y,z[Q*3+2]=p.z}V.from.needsUpdate=!0}let ie=new I,fe=1.35;function we(){if(o<0)return;v.uRon.value.copy(i.position),v.uM.value.copy(Re.uMoon.value);let z=e.aspect<1;if(o>=ye.still&&o<ye.close||o>=ye.blade&&o<ye.hit){let Y=Math.min(1.25,(o-ye.still)/(ye.close-ye.still)),N=qn(z?7.6:6.6,z?6.6:5.5,Y)+9*Math.exp(-(o-ye.still)*13);ie.copy(i.position),ie.y+=1.42*fe,e.position.copy(ie).addScaledVector(Re.uMoon.value,-N),e.position.x+=qn(-1.25,-.75,Y)*(z?.3:1),e.position.y=Math.max(e.position.y,_n(e.position.x,e.position.z)+.55),y.copy(ie),y.x+=z?0:qn(-1.05,-.6,Y),y.y+=qn(.42,.32,Y)+(z?.5:0),e.up.set(0,1,0),e.lookAt(y),e.rotation.z+=qn(-.035,0,Y),e.fov=40,e.updateProjectionMatrix(),Re.uZoom.value=1}else if(o>=ye.close&&o<ye.blade){let Y=(o-ye.close)/(ye.blade-ye.close);s.updateMatrixWorld(),y.set(0,qn(-.1,-.16,Y),0).applyMatrix4(s.matrixWorld),p.set(.52,-.1,.62).applyMatrix4(s.matrixWorld).sub(y).normalize(),e.position.copy(y).addScaledVector(p,qn(.62,.52,Y)),e.lookAt(y),e.rotation.z+=.55,e.fov=z?52:34,e.updateProjectionMatrix(),Re.uZoom.value=1}else if(o<ye.still){let Y=Math.pow(zi((o-.1)/(ye.still-.1)),2.6);y.copy(i.position),y.y+=1.5,p.copy(y).sub(e.position);let N=z?49:45;e.rotation.y+=(Math.atan2(-p.x,-p.z)-e.rotation.y)*Y,e.rotation.x+=(Math.atan2(p.y,Math.hypot(p.x,p.z))-e.rotation.x)*Y,e.fov=qn(N,13,Y),e.updateProjectionMatrix(),Re.uZoom.value=on(0,.22,o)}else{let Y=on(ye.wide,ye.form,o);e.position.y+=.16*Y,Re.uZoom.value=1;let N=on(ye.rise,ye.form-.35,o);N>0&&(p.copy(Re.uMoon.value),e.rotation.y+=(Math.atan2(-p.x,-p.z)-e.rotation.y)*N,e.rotation.x+=(Math.atan2(p.y,Math.hypot(p.x,p.z))-e.rotation.x)*N);let oe=z?49:45;e.fov=oe-2.5*Y+9*Math.exp(-Math.max(o-ye.wide,0)*9)*(o>=ye.wide?1:0),e.updateProjectionMatrix();let Q=o>=ye.wide?.022*Math.exp(-(o-ye.wide)*5):0;e.rotation.x+=Math.sin(o*71)*Q,e.rotation.y+=Math.cos(o*57)*Q}}let F=[];function D(z){o<0||(!u&&o<ye.arrive&&F.push(performance.now()),u||(o=Math.min(ye.arrive,o+z)),O(),o>=ye.arrive&&!c&&(c=!0,l?.()))}function O(){Re.uCalm.value=o<ye.still?on(0,.22,o):o<ye.close?qn(.6,-1.1,on(ye.still,ye.still+.7,o)):o<ye.wide?1:o<ye.shut?-.9*(1-on(ye.wide+.5,ye.shut,o)):on(ye.shut,ye.shut+.2,o);let z=Re.uBlast.value[0];if(o>=ye.wide&&o<ye.rise?(Re.uBlastOn.value=1,z.set(i.position.x,i.position.z,Re.uTime.value-(o-ye.wide)-.25,1.5)):(z.w=0,Re.uBlastOn.value=0),A.visible=o>=ye.still&&o<ye.close||o>=ye.blade&&o<ye.hit,a.visible=o<ye.still,A.visible){let Y=o-ye.still;P.forEach((N,oe)=>{let Q=Math.max(0,Y+.55-N.d),w=i.position.x+N.x,b=i.position.z+N.z;_.setFromEuler(S.set(N.r[0]+N.w*Q,N.r[1]+N.w*.7*Q,N.r[2])),B.compose(y.set(w,_n(w,b)-.2+N.v*(1-Math.exp(-Q*1.7))*3.3,b),_,p.setScalar(Q>0?N.s:0)),A.setMatrixAt(oe,B)}),A.instanceMatrix.needsUpdate=!0}}function H(z,Y){v.t.value=z.texture,v.uT.value=Re.uTime.value,v.uPx.value.set(1/z.height*z.height/z.width,1/z.height).multiplyScalar(z.height/1080*1),v.uAs.value=e.aspect;let N=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld(),e.matrixWorld.extractBasis(d,g,f),v.uC.value.copy(e.position),v.uF.value.copy(f).negate(),v.uR.value.copy(d).multiplyScalar(N*e.aspect),v.uU.value.copy(g).multiplyScalar(N),v.uDrain.value=o<ye.still?on(.05,ye.still,o)*.75:1,v.uFig.value=o>=ye.still&&o<ye.close||o>=ye.blade&&o<ye.hit?on(ye.still,ye.still+.35,o):0;let oe=o-ye.wide;v.uWave.value=oe<0?-1:.4+62*Math.pow(zi(oe/(ye.shut-ye.wide)),1.9),v.uSky.value=oe<0?0:Math.pow(zi(oe/(ye.shut-ye.wide)),1.5)*1.05,v.uOut.value=on(ye.rise+.2,ye.form-.45,o),v.uEm.value=on(ye.rise+.35,ye.form,o);{let Q=o<ye.still?Math.pow(zi((o-.12)/(ye.still-.12)),2)*.42:o<ye.still+.3?.34*Math.exp(-(o-ye.still)*15):o>=ye.wide&&o<ye.wide+.3?.16*Math.exp(-(o-ye.wide)*14):0;y.copy(i.position),y.y+=1.6,y.project(e),v.uZb.value.set(y.x*.5+.5,y.y*.5+.5,Q,0)}if(o>=ye.close&&o<ye.blade){let Q=(o-ye.close)/(ye.blade-ye.close);y.set(.012,qn(-.02,-.42,Q*Q*(3-2*Q)),0).applyMatrix4(s.matrixWorld).project(e),v.uGl.value.set(y.x*.5+.5,y.y*.5+.5,Math.sin(Math.PI*zi(Q*1.05)),0)}else v.uGl.value.z=0;t.setRenderTarget(Y),x.render(t)}function ee(z,Y){if(h=o>=ye.arrive?h+1:0,o<ye.rise)return;let N=t.getPixelRatio(),oe=zi((o-ye.rise)/(ye.form-ye.rise)),Q=Math.round(z*N),w=Math.round(Y*N);(Z.width!==Q||Z.height!==w)&&Z.setSize(Q,w),V.frame(z,Y,N,-1.5*Math.pow(1-oe,2.2)),oe<.75&&ne();let b=V.U;b.uK.value=oe,b.uTi.value=o,b.uWire.value=on(.72,1,oe),b.uGlow.value=on(.45,1,oe),q.material.uniforms.uB.value=v.uOut.value*on(.4,.95,oe);let k=t.autoClear;t.getClearColor(J);let ue=t.getClearAlpha();t.setClearColor(0,0),t.setRenderTarget(Z),t.clear(),t.render(V.scene,V.cam),t.setClearColor(J,ue),t.setRenderTarget(null),t.autoClear=!1,q.render(t),t.autoClear=k}let J=new Be;function ve(z,Y){if(!(o>=0)){for(let N of[.3,1,1.8,2.6,4,4.9])pe(N),z(0),Y();ae(),u=!1,z(0),Y()}}function pe(z){u=!0,o<0&&(c=!0),o=z,O()}let C=()=>o>=ye.blade&&o<ye.blade+.06?1:o>=ye.blade+.06&&o<ye.hit?2:0;function ae(){o=-1,Re.uCalm.value=0,Re.uBlast.value[0].w=0,Re.uBlastOn.value=0,A.visible=!1,a.visible=!0,v.uWave.value=-1}return{X:ye,camera:we,tick:D,render:H,clear:ae,prepare:ve,top:ee,impact:C,stones:A,mind:V,play(z){l=z,c=!1,u=!1,F.length=0,o=0},pace(){let z=F.slice(1).map((Y,N)=>Y-F[N]).sort((Y,N)=>Y-N);return z.length?`${z.length} frames, middle ${z[z.length>>1].toFixed(1)}ms, worst ${z[z.length-1].toFixed(0)}ms`:"none"},seek:pe,free(){u=!1},get t(){return o},get active(){return o>=0},get rest(){return!u&&c&&o>=ye.arrive&&h>1}}}var Qt,ds,Gy=.42;function Yf(){try{Qt=Qt||new(window.AudioContext||window.webkitAudioContext),Qt.resume()}catch{return}bc(),ds=Qt.createGain(),ds.gain.value=Gy;let n=Qt.createDynamicsCompressor();ds.connect(n),n.connect(Qt.destination);let e=Qt.currentTime+.02,t=(r,a)=>{let o=Qt.createGain();o.gain.setValueAtTime(1e-4,r);for(let[l,c]of a)o.gain.exponentialRampToValueAtTime(Math.max(c,1e-4),r+l);return o.connect(ds),o},i=(r,a,o,l,c,u)=>{let h=Qt.sampleRate*a|0,f=Qt.createBuffer(1,h,Qt.sampleRate),d=f.getChannelData(0),g=0;for(let m=0;m<h;m++)g=.97*g+.03*(Math.random()*2-1),d[m]=g*9;let y=Qt.createBufferSource(),p=Qt.createBiquadFilter();y.buffer=f,p.type="bandpass",p.Q.value=c,p.frequency.setValueAtTime(o,r),p.frequency.exponentialRampToValueAtTime(l,r+a),y.connect(p),p.connect(t(r,u)),y.start(r)},s=(r,a,o,l,c)=>{let u=Qt.createOscillator();u.frequency.setValueAtTime(o,r),u.frequency.exponentialRampToValueAtTime(l,r+a*.6),u.connect(t(r,c)),u.start(r),u.stop(r+a)};i(e,ye.still+.1,300,1500,.8,[[ye.still-.04,.4],[ye.still+.08,1e-4]]),i(e+ye.still,1.3,140,420,.8,[[.8,.5],[1.14,.8],[1.2,1e-4]]),s(e+ye.still,1.25,34,52,[[1,.35],[1.18,1e-4]]);for(let[r,a]of[[2140,.05],[3420,.035],[5230,.02]])s(e+ye.close+.05,.5,r,r*1.01,[[.02,a],[.36,1e-4]]);s(e+ye.blade,1.2,88,30,[[.012,1],[1.1,1e-4]]),i(e+ye.blade,.25,1800,300,.6,[[.008,.8],[.22,1e-4]]),i(e+ye.wide,.98,90,520,.7,[[.3,.7],[.9,1.1],[.94,1e-4]]),s(e+ye.wide,.95,40,64,[[.8,.6],[.93,1e-4]]),i(e+ye.rise,1.7,1500,5200,1.2,[[.7,.05],[1.6,1e-4]]),s(e+ye.form-.1,1.9,110,55,[[.12,.38],[1.8,1e-4]])}function bc(n){if(ds){let e=ds;ds=null,e.gain.setTargetAtTime(0,Qt.currentTime,n?.06:.01),setTimeout(()=>e.disconnect(),500)}}var Wy=`
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`;function Zf({send:n,snap:e,still:t,expand:i,warm:s}){let r=document.createElement("style");r.textContent=Wy,document.head.append(r);let a=zf(),o="/",l=o,c=!1,u=!1,h=!1,f="",d=0,g=()=>{u||(u=!0,n({type:"asfaOpen",path:l}))};function y(){h||t||c||(h=!0,a.prepare(),s())}function p(v){let x=v||(l!==o?"gate":d>=2?f==="gate"?"expand":"gate":Math.random()<.5?"gate":"expand");return d=x===f?d+1:1,f=x,x}function m(v=o,x){if(c)return;l=v,y(),c=!0,u=!1;let T=t?"gate":p(x),E=T==="gate"&&!t?e():null;document.body.classList.add("leaving"),document.body.classList.toggle("expanding",T==="expand"),n({type:"asfaLoad",path:T==="expand"?"/?in=expand":l}),t?g():T==="expand"?(Yf(),i.play(g)):a.play(E,g)}addEventListener("pointerdown",()=>{c&&!u&&(bc(!0),g())},!0);function M(){c=!1,a.clear(),i.clear(),document.body.classList.remove("leaving","expanding")}return{enter:m,back:M,warm:y,gate:a,expand:i,T:sn,get way(){return f}}}var Xy=`
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`,$f=[5,12];function Jf({open:n}){let e=document.createElement("style");e.textContent=Xy,document.head.append(e);let t=document.getElementById("morn"),i=t.querySelector("ul"),s=null,r="",a=!1;function o(){let l=new Date().getHours(),c=new Date,u=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`,h=!!s?.lines?.length&&(a||s.date===u&&l>=$f[0]&&l<$f[1]),f=!t.hidden;if(t.hidden=!h,document.body.classList.toggle("mornon",h),!h)return;let d=JSON.stringify(s.lines);d!==r&&(r=d,i.innerHTML="",s.lines.slice(0,3).forEach((g,y)=>{let p=document.createElement("li"),m=document.createElement("button"),M=document.createElement("b");if(p.style.setProperty("--n",y),M.textContent=g.t,m.append(M),g.d){let v=document.createElement("span");v.textContent=g.d,m.append(v)}g.hot&&(m.className="hot"),m.onclick=()=>n(/^\/(?!\/)/.test(g.page||"")?g.page:"/"),p.append(m),i.append(p)})),f||(t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}return setInterval(o,3e4),{receive(l){s=l,o()},preview(){a=!0,o()},get on(){return!t.hidden}}}var Xe=n=>document.querySelector(n),lt=(n,e,t)=>Math.min(t,Math.max(e,n)),qy=n=>1-Math.pow(1-n,4),Kn=n=>{try{window.webkit.messageHandlers.ronin.postMessage(n)}catch{window.__sent=(window.__sent||[]).concat(n)}};window.addEventListener("error",n=>Kn({type:"log",msg:"error: "+n.message}));window.addEventListener("unhandledrejection",n=>Kn({type:"log",msg:"reject: "+n.reason}));var Gi=matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=new ss({canvas:Xe("#scene"),antialias:!1,powerPreference:"high-performance"});Mt.toneMapping=Hn;Mt.outputColorSpace=Pn;var Hi=new Gn,nt=new At(45,1.6,.05,700);Re.uNoise.value=lf();var gd=new ut,Ta=fa(),cn=pf(),Lc=df(),Gr=Rf(),On=Cf(),xa=Af();gd.add(Ta,cn,Lc);var Ze=gf(Hi,nt,{p:new I(1.12,_n(1.12,3.35)+1.5,3.35),q:new Ot().setFromEuler(new Vn(.06,-.5,.2,"ZYX"))},{ron:cn,tor:Ta}),vd=Ze.me,Vi=bf(Hi,nt,Kn),xd,ya=yf();Hi.add(ya,wf(),_c(52e3,30,5.1,-16,1.25,.42,.98,.0085,4,11),_c(3e4,120,-13,-56,1.35,.7,1.5,.035,2,23),Ef(900,36,3.4,-22,1.15,31),xd=Sf(300,32,47),Pf(),Tf(150),Lf(),If(),Gr,On,xa,gd);var Nn=new Yt(4,4,{type:Cn,samples:4}),Ic=new Yt(4,4,{type:Cn,depthBuffer:!1}),Jr=()=>new Yt(4,4,{type:Cn,depthBuffer:!1}),vi=Jr(),Dc=Jr(),Wr=Jr(),Uc=Jr(),Nc=Jr(),Yy="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ra=(n,e)=>new us(new st({uniforms:e,vertexShader:Yy,fragmentShader:n,depthTest:!1,depthWrite:!1})),Br=Ra(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new xe},uL:{value:new xe},uAs:{value:1.6}}),kr=Ra("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }",{t:{value:null},d:{value:new xe}}),wc=Ra(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new xe}}),_a={on:!0};var Zy=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
  vec3 h3(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
  // water on the glass: beads that swell and dry, and runners that slip down leaving a trail
  vec3 glass(vec2 uv){ vec2 o=vec2(0.);float s=0.; for(int k=0;k<2;k++){ float N=k==0?15.:27.; vec2 g=uv*vec2(uAs,1.)*N,i=floor(g); vec3 r=h3(i+float(k)*71.); if(r.z>.46*uWet)continue; vec2 cc=((i+.5)/(vec2(uAs,1.)*N)-uRon)*vec2(uAs,1.); if(length(cc*vec2(1.1,.8))<.085)continue; float t=fract(uT*(.05+.07*r.x)+r.y); float R=(.07+.15*r.y)*smoothstep(0.,.12,t)*smoothstep(1.,.6,t); vec2 q=fract(g)-.5-(r.xy-.5)*.5; q.y*=.86; float l=length(q); if(l<R){ float z=l/R; o+=q/R*z*z*.030; s+=(1.-z)*(1.-z)*.045*step(0.,q.y+R*.2)+smoothstep(.7,1.,z)*smoothstep(1.,.92,z)*.022*(q.y>0.?-.8:1.); } }
    vec2 g=uv*vec2(uAs*13.,1.); float c=floor(g.x); vec3 r=h3(vec2(c,9.)); if(r.x<.62*uWet&&abs((c+.5)/(uAs*13.)-uRon.x)>.055){ float y=1.15-fract(uT*(.035+.06*r.y)+r.z)*1.35; y+=.02*sin(uT*1.7+r.z*40.); float x=fract(g.x)-.5-(r.y-.5)*.5-.10*sin(uv.y*23.+r.z*30.); vec2 q=vec2(x/(uAs*13.)*uAs,uv.y-y); float l=length(q*vec2(1.,.72)); float R=.0105; if(l<R){ float z=l/R; o+=q/R*z*z*.034; s+=(1.-z)*.16; } else if(q.y>0.&&q.y<.22&&abs(q.x)<.0034){ float f=1.-q.y/.22; o.x+=q.x*2.2*f; s+=.035*f; } }
    return vec3(o,s); } float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 void main(){ vec2 p=v; float sp=0.; vec2 px=vec2(v.x,1.-v.y)*uRes,cd=uCutL.zw,cn=vec2(-cd.y,cd.x); float sd=0.,su=0.;
  // the rift is an arc of a huge circle: sd is the distance across it, su the distance along it
  if(uCutS.x+uCutS.y+uCutC.x>0.){ vec2 cc=uCutL.xy+cn*uCutC.w,q=px-cc; sd=uCutC.w-length(q); su=uCutC.w*atan(dot(q,cd),dot(q,-cn)); }
  float Lz=length(uRes)*(.62-.62*uCutC.z),un=clamp(abs(su)/max(Lz,1.),0.,1.);
  float zipG=uCutS.y*1.7*pow(max(1.-un*un,0.),.75)*(.55+.9*vn(vec2(su*.004+3.,uT*.15)));
  if(uCutS.y>0.){ float side=sign(sd); vec2 o=(cn*side+cd*side*.45)*zipG; p+=vec2(-o.x,o.y)/uRes;
    // space warps near the edges of the tear
    float e=exp(-pow(max(abs(sd)-zipG,0.)/26.,2.)); p+=vec2(cn.x,-cn.y)*side*e*(4.+3.*sin(su*.05+uT*6.))/uRes; } if(uWet>.02){ vec3 w=glass(v); p-=w.xy; sp=w.z; }
  if(uHz>.01){ float b=smoothstep(.36,.44,v.y)*smoothstep(.60,.50,v.y); p.x+=uHz*b*.0007*sin(v.y*210.+uT*5.)*sin(v.x*37.+uT*2.1); p.y+=uHz*b*.0007*sin(v.x*120.-uT*4.); }
  p=clamp(p,.001,.999); vec4 s0=texture2D(tDiffuse,p); vec3 c=s0.rgb;
  // things closer than arm's length fall out of focus, and spill softly over what's behind them
  if(v.y<.5&&uDof.y>0.){ float wt=1.; vec3 acc=c; for(int i=0;i<12;i++){ float fi=float(i)+.5,r=sqrt(fi/12.),a=fi*2.39996+h(v*311.)*6.28; vec4 s=texture2D(tDiffuse,p+vec2(cos(a),sin(a))*r*uDof); float w=smoothstep(.040,.019,s.a)*1.6; acc+=s.rgb*w; wt+=w; } c=acc/wt; }
  c+=texture2D(tB1,p).rgb*.30+texture2D(tB2,p).rgb*.34; c+=uSh*texture2D(tSh,p).r; c*=uTint; c+=sp*(.25+c); vec2 q=v-.5; c*=1.-.75*pow(length(q*vec2(1.,.9))*1.25,2.6); c*=uExp;
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.3,.6,.1)); c=mix(vec3(l),c,1.14); c+=mix(vec3(-.006,.004,.012),vec3(.012,.004,-.01),l);
  // darkness gathering: the light dims and black tendrils spiral in towards the ronin
  if(uCutC.x>0.){ vec2 r=(v-uRon)*vec2(uAs,1.); float rr=length(r),an=atan(r.y,r.x); float tw=vn(vec2(an*2.+rr*14.-uT*2.,rr*10.+uT*3.)); float k=uCutC.x;
    c*=1.-.5*k*smoothstep(.1,.8,rr); float ln=1.-smoothstep(.0,.035,abs(tw-.5)); c=mix(c,vec3(.01,.0,.015),k*ln*smoothstep(.3,.04,rr)*smoothstep(.01,.04,rr)*.9); }
  if(uCutS.x+uCutS.y>0.){ float ad=abs(sd),Lh=length(uRes)*.62,sgn=sd>0.?1.:-1.;
    float jag=(vn(vec2(su*.045,sgn*7.))-.5)*.5+(vn(vec2(su*.21,sgn*3.+11.))-.5)*.22+(h(vec2(floor(su/5.),sgn))-.5)*.08; float gap=zipG>0.?max(zipG*(1.+jag),0.):0.;
    // the void inside the rift: black, with faint violet motes drifting deep inside
    if(ad<gap){ float dpt=ad/max(gap,1.),f1=vn(vec2(su*.012-uT*.6,sd*.05)),f2=vn(vec2(su*.03+uT*.9,sd*.12-uT*.5)),sw=f1*.65+f2*.35;
      vec3 vc=mix(vec3(.004,0.,.012),vec3(.09,.02,.17),pow(sw,2.2))*(1.-.5*(1.-dpt));
      float st=step(.992,h(floor(vec2(su-uT*40.,sd)/1.6)))+.6*step(.996,h(floor(vec2(su-uT*12.,sd+50.)/1.2)));
      vc+=vec3(.75,.65,1.)*st*(.4+.6*dpt); vc+=vec3(.55,.25,1.)*pow(dpt,6.)*.55; c=vc; }
    else if(gap>0.){ float ed=ad-gap; if(ed<10.){ c.r=mix(c.r,c.r*1.2,.5); c.b=mix(c.b,c.b*1.35+.05,.7); c*=.8+.02*ed; }
      float fl=abs(vn(vec2(su*.06,ed*.09-uT*5.+sgn*9.))-.5),fil=(1.-smoothstep(.0,.03,fl))*exp(-ed/18.)*step(.35,vn(vec2(su*.01+uT*.7,sgn)));
      c=mix(c,vec3(.85,.75,1.),fil*.8*min(uCutS.y/10.,1.)); }
    // flakes of darkness drifting out of the rift
    float cell=floor(su/9.),r1=h(vec2(cell,3.1)),r2=h(vec2(cell,7.7)),r3=h(vec2(cell,1.3)); float life=uCutS.z; float off=gap+r1*r1*38.*life+r3*60.*life*life; vec2 dc=vec2(su-(cell+.5)*9.-r2*20.*life,ad-off);
    float sz=(1.3+3.2*r2)*(1.-life*.6); if(r2>.3&&abs(dc.x)+abs(dc.y)*1.4<sz&&life>0.)c=mix(c,vec3(.02,.01,.03),.92);
    // the black crescent tearing across, white-edged, and the burning line it leaves behind
    float front=mix(-Lh,Lh,uCutS.w),du=su-front+Lh*.18; float thick=50.*max(0.,1.-pow(du/(Lh*.22),2.))*step(.001,uCutS.w)*step(uCutS.w,.999);
    float cs=sd-thick*.35; if(abs(cs)<thick*.5){ c=mix(vec3(.01,.0,.02),vec3(1.),smoothstep(thick*.36,thick*.5,abs(cs))); }
    float drawn=step(su,front),g=uCutS.x*drawn; float ed=abs(ad-gap),flk=.75+.25*sin(uT*37.+su*.13); c=mix(c,vec3(1.,.98,1.),clamp(g*exp(-ed*ed/(gap>0.?2.2:1.6))*(gap>0.?flk:1.),0.,1.)); if(ad>=gap)c+=vec3(.7,.6,1.)*g*.22*exp(-ed/30.); }
  // the fight film: everywhere but the clock's digits, which stay live from the real sky
  if(uVid>0.){ float s=uAs/uVa; vec2 q=s>1.?vec2(v.x,.5+(v.y-.5)/s):vec2(.5+(v.x-.5)*s,v.y); vec3 fc=texture2D(tVid,q).rgb,pc=texture2D(tPl,q).rgb,dd=fc-pc; float k=texture2D(tK,v).r,yd=1.-v.y,band=smoothstep(.15,.27,yd)*(1.-smoothstep(.55,.67,yd))*smoothstep(.0,.06,v.x)*(1.-smoothstep(.94,1.,v.x)); float ch=smoothstep(.04,.13,max(max(abs(dd.r),abs(dd.g)),abs(dd.b)));
    // nobody ever stands on the right, so anything dark there is only the clip's own grass
    ch*=1.-smoothstep(.70,.76,v.x)*smoothstep(-.01,-.04,dot(dd,vec3(.3,.55,.15)));
    // low in the grass a real figure is properly dark; anything paler is just the clip's plumes swaying
    ch*=1.-smoothstep(-.01,-.04,dot(dd,vec3(.3,.55,.15)))*smoothstep(.525,.55,yd)*smoothstep(.34,.44,dot(fc,vec3(.3,.55,.15)));
    // only what changed is laid onto the live scene, so its own sky, fog and grass carry on underneath.
    // figures darken what's behind them by the same share as in the clip, so they sit in the live light; sparks and flashes add light
    vec2 e=vec2(1./784.,1./512.); vec3 av=(texture2D(tVid,q+vec2(e.x,0.)).rgb+texture2D(tVid,q-vec2(e.x,0.)).rgb+texture2D(tVid,q+vec2(0.,e.y)).rgb+texture2D(tVid,q-vec2(0.,e.y)).rgb)*.25;
    vec3 fs=clamp(fc+(fc-av)*.9,0.,1.),up=max(fs-pc,0.),dn=clamp(fs/max(pc,vec3(.04)),0.,1.); vec3 fo=clamp(c*dn+up*1.05,0.,1.);
    c=mix(c,fo,uVid*band*ch*(1.-smoothstep(.12,.55,k))); }
  // the impact frame: one stark black-and-white drawing, then one in blood red
  if(uImp>.5){ float l=dot(c,vec3(.3,.6,.1)); float m=smoothstep(.34,.42,l); c=uImp>2.5?mix(vec3(.02,.022,.03),vec3(.93,.90,.83),smoothstep(-.05,.05,l-.60-.15*(uImp-3.)+.10*(vn(v*vec2(uAs,1.)*70.)-.5))):uImp<1.5?(1.-c)*vec3(.9,.95,1.08):mix(vec3(.03,0.,.0),vec3(.86,.06,.05),m); }
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`,yi=Ra(Zy,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new I},uDof:{value:new xe},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new I(1,1,1)},uAs:{value:1.6},uRon:{value:new xe(-9,-9)},uImp:{value:0},uCutL:{value:new it},uCutS:{value:new it},uCutC:{value:new it},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new xe(1,1)}}),lr=1.3,zt=0,Dt=0;function Xr(){if(zt=innerWidth,Dt=innerHeight,!zt||!Dt)return;let n=Math.min(devicePixelRatio||1,lr);Mt.setPixelRatio(n),Mt.setSize(zt,Dt,!1);let e=Math.round(zt*n),t=Math.round(Dt*n);Nn.setSize(e,t),Ic.setSize(e,t);for(let i of[vi,Dc,Nc])i.setSize(e>>2,t>>2);for(let i of[Wr,Uc])i.setSize(e>>3,t>>3);nt.aspect=zt/Dt,nt.fov=yd=zt/Dt<1.5?49:45,nt.updateProjectionMatrix()}addEventListener("resize",()=>{Xr(),Pa()});var ln=qf({scene:Hi,cam:nt,renderer:Mt,ron:cn,kat:vd,lil:xd,stars:Vi.group}),Ca=!1,yd=45,Jn={apps:[],menu:[],games:[],insets:{}},St=[],_i=null,tn="home",en=0;var Mn=0,kc=0,Hc=0,ga=0,va=0,ps=1,$n=20,cr=!1,_d=30,Fc=0,Yr=-1,Kf=new I(0,1.42,6),Md=n=>Jn.apps.find(e=>e.id===n),Vc={rain:0,snow:0,cloud:0,temp:12,thunder:!1},Oc={lat:51.51,lon:-.13},Fn=null;function bd(n,e,t){let i=Math.PI/180,s=n/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*i,o=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*i,l=(23.439-4e-7*s)*i,c=Math.asin(Math.sin(l)*Math.sin(o)),u=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o))/i,h=((280.46061837+360.98564736629*s+t-u)%360+540)%360-180;return{h:Math.asin(Math.sin(e*i)*Math.sin(c)+Math.cos(e*i)*Math.cos(c)*Math.cos(h*i))/i,rising:h<0}}var wn=n=>new Be(n),jf={night:{moon:16771528,glow:9413542,mist:4939880,zen:726300,ink:857369,amb:[1,1,1],exp:1.55,clk:8327705},dusk:{moon:16759180,glow:11108492,mist:5068404,zen:1186360,ink:1053471,amb:[1.05,.98,1.12],exp:1.5,clk:3803670},sunset:{moon:16725776,glow:15764050,mist:8410730,zen:2763864,ink:1839642,amb:[1.5,1,.84],exp:1.22,clk:3998984},dawn:{moon:16741444,glow:15902864,mist:8159894,zen:2837108,ink:1579039,amb:[1.4,1.12,1.02],exp:1.22,clk:4852240},gold:{moon:16760937,glow:15646860,mist:9407628,zen:3498122,ink:2104346,amb:[1.9,1.55,1.12],exp:1.15,clk:7147528},day:{moon:16770992,glow:11848914,mist:7773356,zen:1923718,ink:1845803,amb:[2.1,2.05,1.75],exp:1.02,clk:9049618}},rt={moon:wn(16771528),glow:wn(9413542),mist:wn(4939880),zen:wn(726300),ink:wn(857369),amb:new Be(1,1,1),clk:wn(8327705),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new I(1,1,1),frost:0,heat:0,wet:0},Qf=[[0,.4,9313554,12076570,0,13220004,14207928,[1,1,1]],[0,.3,9313554,12076570,0,14857917,15847378,[1,1,.98]],[1,.55,15909836,16770278,.55,15243947,16503768,[.94,1.08,.9]],[1,1,15774656,16769252,1,15110052,16569562,[.8,1.16,.72]],[0,.22,5208620,8824900,1,3099174,6257728,[.72,1.22,.6]],[0,.2,5208620,8824900,1,2506783,5139510,[.7,1.2,.58]],[0,.2,5208620,8824900,1,2374686,4875827,[.78,1.16,.6]],[0,.24,5929516,10135620,1,2901024,6254132,[.92,1.1,.66]],[0,.55,10703386,13208106,1,6244896,9071148,[1.08,1.02,.74]],[0,1,9378320,13652506,1,6167056,10239768,[1.16,.98,.74]],[0,1,9376272,12859924,.8,5772302,9384472,[1.1,.97,.82]],[0,.55,9313554,12076570,0,9180944,12076570,[1,1,1]]];function wd(n){let e=n/864e5+24405875e-1-2451545,t=Math.PI/180,i=(357.528+.9856003*e)*t,s=280.46+.9856474*e+1.915*Math.sin(i)+.02*Math.sin(2*i),r=(134.963+13.064993*e)*t,a=(297.85+12.190749*e)*t,l=((218.316+13.176396*e+6.289*Math.sin(r)+1.274*Math.sin(2*a-r)+.658*Math.sin(2*a)-.186*Math.sin(i)+.214*Math.sin(2*r)-s)%360+360)%360;return{angle:l,lit:(1-Math.cos(l*t))/2}}var Ed=!1,Ma=6,Yn=-1,qr=1,vs=null;function $y(){let n=new Date,e=Fn?.month!=null?Fn.month+.5:n.getMonth()+(n.getDate()-1)/31,t=Math.floor(e+12-.5)%12,i=(t+1)%12,s=(e+12-.5)%1,r=Qf[t],a=Qf[i],o=h=>r[h]+(a[h]-r[h])*s,l=(h,f)=>h.copy(wn(r[f])).lerp(wn(a[f]),s),c=s<.5?r[0]:a[0],u=s<.5?r:a;return sr.uPet.value=c,sr.uMuch.value=o(1),sr.cA.value.copy(wn(u[2])),sr.cB.value.copy(wn(u[3])),Fr.uLeaf.value=o(4),l(Fr.cL1.value,5),l(Fr.cL2.value,6),Re.uGreen.value.set(...[0,1,2].map(h=>r[7][h]+(a[7][h]-r[7][h])*s)),e}function Jy(n){let e=Zn?.wx||Vc,t=1-rt.day,i=1-lt(e.rain*3+e.snow*3,0,1),s=$y(),r=lt((e.temp-11)/5,0,1)*lt((s-4.4)/.8,0,1)*lt((8.4-s)/.8,0,1);Gr.material.uniforms.uAmt.value+=(r*i*(1-rt.sun)-Gr.material.uniforms.uAmt.value)*(1-Math.exp(-n*.6)),Gr.visible=Gr.material.uniforms.uAmt.value>.01;let a=On.material.uniforms;if(Yn<0)Ma-=n,Ma<0&&(rt.sun>.5&&i>.7&&!Ze.active&&(Yn=0,qr=Math.random()<.7?1:-1,a.uDir.value=qr,On.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4}),Ma=(Zn?.low?16:45)+Math.random()*(Zn?.low?20:60));else{Yn+=n;let u=On.userData,h=-44+Yn*u.v;a.uAt.value.set(Mn+h*qr,u.y+h*.035+Math.sin(Yn*.5)*.35,u.z),a.uSz.value=1.05,On.visible=!0,h>46&&(Yn=-1,On.visible=!1)}let o=new I(cn.position.x,cn.position.y+2.1,cn.position.z);nt.updateMatrixWorld(),o.project(nt),vs=[(o.x+1)/2*zt,(1-o.y)/2*Dt],yi.material.uniforms.uRon.value.set((o.x+1)/2,(o.y+1)/2+.012);let l=(kc+1)/2*zt-vs[0],c=(Hc+1)/2*Dt-vs[1];cn.userData.update(n,{away:!Ze.active&&(Fn?.away??Ed),wet:e.rain>.05||e.snow>.05,near:Ze.active||zc>0&&$n-zc<4&&!document.body.classList.contains("open"),lx:Ze.active?0:lt(l/zt*1.5,-.75,.75),ly:Ze.active?0:lt(c/Dt*.5,-.22,.16),lamp:lt(1-rt.day*1.6,0,1)*(1-rt.warm*.35)})}var zc=-99,ed=!1,an={x:0,z:0,s:0,ok:!1},Hr=new I;function Ky(n,e){if(tn!=="home"||document.body.classList.contains("open"))return;if(Hr.set(n/zt*2-1,1-e/Dt*2,.5).unproject(nt).sub(nt.position).normalize(),Hr.y>-.03){an.ok=!1;return}let t=.3,i=0,s=0;for(let r=0;r<3;r++){let a=(t-nt.position.y)/Hr.y;i=nt.position.x+Hr.x*a,s=nt.position.z+Hr.z*a,t=_n(i,s)+.35}if(nt.position.z-s>22){an.ok=!1;return}an.ok&&(an.s=Math.min(1,an.s+Math.hypot(i-an.x,s-an.z)*.55)),an.x=i,an.z=s,an.ok=!0}var Sd=(n,e)=>vs&&tn==="home"&&!document.body.classList.contains("open")&&Math.abs(n-vs[0])<Dt*.045&&Math.abs(e-vs[1])<Dt*.07,Zn=null,td=!0;function Zr(){let n=Fn?.sun!=null?{h:Fn.sun,rising:!!Fn.rising}:bd(Date.now(),Oc.lat,Oc.lon),e=n.rising?"dawn":"sunset",t=[[-11,"night"],[-5,"dusk"],[-.5,e],[3,e],[7,"gold"],[11,"day"]],i=0;for(;i<t.length-1&&n.h>t[i+1][0];)i++;let s=jf[t[i][1]],r=jf[(t[i+1]||t[i])[1]],a=i<t.length-1?lt((n.h-t[i][0])/(t[i+1][0]-t[i][0]),0,1):0,o={sun:n.h>-4?1:0,exp:s.exp+(r.exp-s.exp)*a,day:lt((n.h-2)/8,0,1),warm:lt((n.h+7)/5,0,1)*lt((11-n.h)/6,0,1),low:n.h>-3&&n.h<7},l=Fn?.phase!=null?{angle:Fn.phase,lit:(1-Math.cos(Fn.phase*Math.PI/180))/2}:wd(Date.now());Re.uPhase.value.set(-Math.cos(l.angle*Math.PI/180),Math.sin(l.angle*Math.PI/180)),Re.uLit.value=.3+.7*l.lit;for(let g of["moon","glow","mist","zen","ink","clk"])o[g]=wn(s[g]).lerp(wn(r[g]),a);o.amb=new Be(...s.amb).lerp(new Be(...r.amb),a);let c=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]],u=0;for(;u<c.length-2&&n.h>c[u+1][0];)u++;o.y=c[u][1]+(c[u+1][1]-c[u][1])*lt((n.h-c[u][0])/(c[u+1][0]-c[u][0]),0,1);let h=Fn?.wx||Vc,f=window.__fightClear?{...h,rain:0,snow:0,cloud:.3,thunder:!1}:h,d=g=>{let y=g.r*.3+g.g*.55+g.b*.15;return g.lerp(new Be(y*.93,y*1,y*1.06),lt(f.cloud,0,1)*(.3+.25*o.day)+.15*f.rain)};for(let g of["glow","mist","zen"])d(o[g]);o.zen.lerp(o.mist,f.cloud*.35*o.day),o.exp*=1-.12*f.rain*(.4+.6*o.day)-.05*f.cloud*o.day,o.amb.multiplyScalar(1-.16*f.cloud*o.day-.12*f.rain*o.day),o.frost=lt((3.5-f.temp)/4,0,1),o.heat=lt((f.temp-23)/8,0,1),o.wet=lt(f.rain*1.15,0,1),o.tint=new I(1+.07*o.heat-.05*o.frost,1+.015*o.heat,1-.1*o.heat+.06*o.frost),o.wx=f,Zn=o}var Ec=0,Sc=0,nd=!1;function jy(n){!!window.__fightClear!==nd&&(nd=!!window.__fightClear,Zr()),Zn||Zr();let e=td?1:1-Math.exp(-n*.9);td=!1;for(let s of["moon","glow","mist","zen","ink","clk","amb"])rt[s].lerp(Zn[s],e);for(let s of["exp","sun","day","warm","frost","heat","wet"])rt[s]+=(Zn[s]-rt[s])*e;rt.y+=(Zn.y-rt.y)*e,rt.tint.lerp(Zn.tint,e),Re.cMoon.value.copy(rt.moon),Re.cGlow.value.copy(rt.glow),Re.cMist.value.copy(rt.mist),Re.cZen.value.copy(rt.zen),Re.cInk.value.copy(rt.ink),Re.cClk.value.copy(rt.clk),Re.uAmb.value.copy(rt.amb),Re.uSun.value=rt.sun,Re.uDay.value=rt.day,Re.uWarm.value=rt.warm,Re.uFrost.value=rt.frost,Re.uHeat.value=rt.heat,Re.uMoon.value.set(.118,rt.y,-1).normalize();let t=Zn.wx;Re.uRain.value+=(t.rain-Re.uRain.value)*e,Re.uSnow.value+=(t.snow-Re.uSnow.value)*e,Re.uCloud.value+=(t.cloud-Re.uCloud.value)*e,t.thunder&&!Gi?($n>Ec&&(Ec&&(Sc=1),Ec=$n+5+Math.random()*13),Sc*=Math.exp(-n*5),Re.uFlash.value=Sc*(.55+.45*Math.sin($n*47))):Re.uFlash.value=0,Re.uFlash.value+=Ze.flash;let i=yi.material.uniforms;i.uExp.value=rt.exp*(1-.24*Ze.dim),i.uWet.value=rt.wet,i.uHz.value=rt.heat,i.uTint.value.copy(rt.tint),i.uAs.value=nt.aspect}setInterval(Zr,2e4);var Qy=n=>{if(!St.length)return pa;let e=lt(Math.floor(n),0,St.length-1),t=Math.min(e+1,St.length-1);return St[e].x+(St[t].x-St[e].x)*(n-e)};function $r(n){let e=Ze.tick(n);Vi.tick(n,$n,Ze.active),n*=e,Ze.world(n),xa.visible=Ze.age>=0,xa.material.uniforms.uAge.value=Ze.age,xa.material.uniforms.uFrom.value.copy(Ze.from),Ze.hits===1&&!ed&&Yn<0&&rt.sun>.5&&Re.uRain.value<.1&&(qr=1,On.material.uniforms.uDir.value=1,On.userData={y:9.5,z:-40,v:10},Yn=1.1),ed=Ze.hits>0,yi.material.uniforms.uImp.value=Ze.impact>2?3+rt.day:Ze.impact;{let u=yi.material.uniforms;u.uCutL.value.copy(Ze.L),u.uCutS.value.copy(Ze.S),u.uCutC.value.copy(Ze.C),u.uRes.value.set(innerWidth,innerHeight)}ln.tick(n),ln.active&&(yi.material.uniforms.uImp.value=ln.impact()),$n+=n,Re.uTime.value=$n,yi.material.uniforms.uT.value=$n,jy(n),an.s*=Math.exp(-n*1.5);let t=Re.uPtr.value,i=1-Math.exp(-n*14);t.x+=(an.x-t.x)*i,t.y+=(an.z-t.y)*i,t.z=Gi?0:an.s;let s=1-Math.exp(-n*3.2);{let u=Ze.filmOn,h=u?Math.max(s,1-Math.exp(-n*4)):s;ga+=((u?0:kc)-ga)*h,va+=((u?0:Hc)-va)*h}let r=tn==="games"?Qy(en)-1.25:0;Mn+=(r-Mn)*(1-Math.exp(-n*(tn==="games"&&Mn>pa-4?5.5:2.6))),Math.abs(r-Mn)<5e-4&&(Mn=r),ps<1&&(ps=Math.min(1,ps+n/3.4));let a=qy(ps),o=lt(Mn/8,0,1),l=Kf.z-o*.35;nt.position.set(Mn+ga*.16+(1-a)*.95,Kf.y+va*-.07+(1-a)*.35+Math.sin($n*.35)*.012,l-(1-a)*1.75),Ze.active&&nt.position.add(Ze.camOff),nt.rotation.set(Yh.degToRad(5.6+(1-a)*7)-va*.012+o*.03,-ga*.022,(1-a)*.05,"YXZ");{let u=Ze.zoom;if(Re.uZoom.value=window.__noclock?1:u,u>0){let f=Ze.look.clone().sub(nt.position);nt.rotation.x+=(Math.atan2(f.y,Math.hypot(f.x,f.z))-nt.rotation.x)*u,nt.rotation.y+=(Math.atan2(-f.x,-f.z)-nt.rotation.y)*u}let h=yd*(1-(window.__zk||.6)*u);Math.abs(nt.fov-h)>1e-4&&(nt.fov=h,nt.updateProjectionMatrix())}ln.camera(),Re.uCam.value.copy(nt.position),Re.uHillX.value=5+Mn*.86,Re.uLow.value=o;let c=Re.uHillX.value;Ta.position.set(c-2.6,_n(c-2.6,-41)-.15,-41),Ta.rotation.y=.34,cn.position.set(c+2.7,_n(c+2.7,-37.5)+.25,-37.5),cn.scale.setScalar(1.35),Lc.position.set(c-11.2,_n(c-11.2,-42)-.2,-42),Lc.scale.setScalar(1.16),Jy(n),vd.visible=Mn<6&&Ze.shown&&!window.__noclock,cn.visible=!window.__noronin,e1(ba?Ze.hideRonin?0:Ze.ronA:1),_i&&(_i.visible=Mn>2.5,_i.children.forEach((u,h)=>{let f=u.userData.u.uHot;f.value+=((tn==="games"&&(h===Yr||Yr<0&&h===Math.round(en))?1:0)-f.value)*(1-Math.exp(-n*8))}))}var id=1,Tc=[];function e1(n){if(n!==id){Tc.length||cn.traverse(e=>{if(e.isMesh&&!e.userData.lamp){let t=e.material;Tc.push([e,t,e.renderOrder,{blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha}])}});for(let[e,t,i,s]of Tc)if(e.layers.set(n>0?0:31),n>=1)Object.assign(t,s),e.renderOrder=i;else{let r=s.blendDst===pn;Object.assign(t,{blending:pi,blendSrc:oc,blendDst:r?pn:ac,blendSrcAlpha:ls,blendDstAlpha:pn,blendAlpha:n}),e.renderOrder=Math.max(i,1)}id=n}}var Ac=new I,rr=null,or=null,ar=null,ba=!1,sd=new Be;function ur(){let n=yi.material.uniforms;Mt.setRenderTarget(Nn),Mt.render(Hi,nt);let e=ln.active?Ic:Nn;if(ln.active&&ln.render(Nn,Ic),_a.on){Ac.copy(Re.uMoon.value).multiplyScalar(300).add(nt.position).project(nt);let i=Ac.x*.5+.5,s=Ac.y*.5+.5,r=(c,u)=>{Mt.setRenderTarget(u),c.render(Mt)};Br.material.uniforms.t.value=e.texture,Br.material.uniforms.px.value.set(1/Nn.width,1/Nn.height),Br.material.uniforms.uL.value.set(i,s),Br.material.uniforms.uAs.value=nt.aspect,r(Br,vi);let a=kr.material.uniforms;a.t.value=vi.texture,a.d.value.set(1/vi.width,0),r(kr,Dc),a.t.value=Dc.texture,a.d.value.set(0,1/vi.height),r(kr,vi),a.t.value=vi.texture,a.d.value.set(1/Wr.width,0),r(kr,Wr),a.t.value=Wr.texture,a.d.value.set(0,1/Wr.height),r(kr,Uc),wc.material.uniforms.t.value=vi.texture,wc.material.uniforms.uL.value.set(i,s),r(wc,Nc);let o=(rt.sun>.5?.2+.4*rt.warm:.13*Re.uLit.value)*(1-.85*Re.uCloud.value),l=Re.cMoon.value;n.uSh.value.set(l.r*o,l.g*o,l.b*o),n.uDof.value.set(.0085/nt.aspect,.0085),n.tB1.value=vi.texture,n.tB2.value=Uc.texture,n.tSh.value=Nc.texture}else n.uSh.value.set(0,0,0),n.uDof.value.set(0,0),n.tB1.value=n.tB2.value=n.tSh.value=Td;Ze.filmOn&&!rr&&(rr=new Yo(Ze.vid),rr.colorSpace=Rt),ba=!!(rr&&rr.version>2&&Ze.filmOn),Ze.texReady=ba;let t=ba?Ze.filmA:0;if(n.uVid.value=t,t>0){or||(or=new Yt(Math.ceil(Nn.width/2),Math.ceil(Nn.height/2))),or.width!==Math.ceil(Nn.width/2)&&or.setSize(Math.ceil(Nn.width/2),Math.ceil(Nn.height/2));let i=Ze.vid;i.videoWidth&&(n.uVa.value=i.videoWidth/i.videoHeight),ya.material.uniforms.uKOnly.value=1,Mt.getClearColor(sd);let s=Mt.getClearAlpha();Mt.setClearColor(0,1),Mt.setRenderTarget(or),Mt.clear(),Mt.render(ya,nt),Mt.setClearColor(sd,s),ya.material.uniforms.uKOnly.value=0,n.tVid.value=rr,n.tK.value=or.texture;let r=Ze.plate;r&&(!ar||ar.image!==r)&&(ar?.dispose(),ar=new Kt(r),ar.colorSpace=Rt),n.tPl.value=ar}n.tDiffuse.value=e.texture,Mt.setRenderTarget(null),yi.render(Mt),ln.active&&ln.top(zt,Dt)}var Td=new Ni(new Uint8Array(4),1,1);Td.needsUpdate=!0;var wa=0,Ea=0,Rc=0,rd=1.3,bn=[];window.__pace=bn;function Ad(n){if(requestAnimationFrame(Ad),bn.push(-n),cr||!zt||xs.gate.busy||ln.rest)return;let e=ln.active?120:_d;if(n<Rc-5)return;Rc=Math.max(Rc+1e3/e,n);let t=Math.min(.1,(n-Fc)/1e3);Fc=n;let i=performance.now();$r(t);let s=performance.now();ur(),bn.push(n,s-i,performance.now()-s),bn.length>4e3&&(bn.length=0),wa++,n-Ea>2e3&&(window.__fps=wa/(n-Ea)*1e3,wa=0,Ea=n)}function Gc(n,e,t,i){n.innerHTML="";let s=document.createElement("span");s.className="ink-stroke";let r=document.createElement("span");r.className="lbl",r.textContent=e;let a=r.cloneNode(!0);a.className="lbl over",a.ariaHidden="true",n.append(s,r,a),n._s=t}function Wc(n){let e=n.querySelector(".lbl");if(!e)return;let t=parseFloat(getComputedStyle(n).fontSize),i=Math.round(e.offsetWidth+t*1.7),s=Math.round(t*1.95),r=n.querySelector(".ink-stroke");r.style.cssText=`width:${i}px;height:${s}px;left:${-t*.75}px;top:${(n.offsetHeight-s)/2}px`,r.innerHTML=Nf(i,s,n._s,n.classList.contains("red")?"#a8171b":"#f3eee2")}function Pa(){document.querySelectorAll(".ink").forEach(Wc)}function xi(n,e,t,i=""){let s=document.createElement("button");return s.className="ink "+i,Gc(s,n,e),s.onclick=t,s}function t1(n,e){if(Gi)return;let t=Xe("#cut");t.style.setProperty("--x",n+"px"),t.style.setProperty("--y",e+"px"),t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}function La(n,e,t){t1(e??zt/2,t??Dt/2),setTimeout(()=>Kn({type:"launch",id:n}),Gi?0:170)}var xs=Zf({send:Kn,still:Gi,expand:ln,warm:()=>ln.prepare($r,ur),snap:()=>{ur();let n=document.createElement("canvas"),e=Mt.domElement;return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}}),n1=()=>{let n=xi("ASFA",45,()=>xs.enter(),"red");return n.addEventListener("pointerenter",xs.warm),n};setTimeout(xs.warm,9e3);var od=Jf({open:n=>xs.enter(n)});function ad(){let n=Xe("#menu");n.innerHTML="",Jn.menu.map(Md).filter(Boolean).slice(0,8).forEach((r,a)=>n.append(xi(r.name,a+3,o=>La(r.id,o.clientX||void 0,o.clientY||void 0))));let e=Xe("#foot");e.innerHTML="",Ca&&e.append(xi("Games",41,()=>Mi("games"),"red")),e.append(xi("All apps",42,()=>zn(!0),"red"),xi("Notes",44,()=>Vi.panel(!0),"red"),n1(),xi("Power",43,()=>Sa(!0),"red"));let t=Xe("#power");t.innerHTML="",[["Lock","lock"],["Sleep","sleep"],["Restart","restart"],["Shut down","shutdown"]].forEach(([r,a],o)=>t.append(xi(r,61+o,()=>{Sa(!1),Kn({type:"power",action:a})},"red"))),t.append(xi("Cancel",66,()=>Sa(!1)));let i=document.documentElement.style,s=Jn.insets||{};for(let r of["top","bottom","left","right"])i.setProperty("--"+r,(s[r]||0)+"px");Pa()}function Sa(n){document.body.classList.toggle("power",n),Pa(),Xe(n?"#power":"#foot").firstElementChild?.focus({preventScroll:!0}),document.activeElement?.blur()}function i1(n){let e=Xe("#song");if(document.body.classList.toggle("music",!!n),!n)return;let t=n.name||"Nothing playing";Xe("#title").textContent!==t&&(Xe("#title").textContent=t,e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap")),Xe("#artist").textContent=n.artist||n.app||"",e.classList.toggle("paused",!n.playing),c1(!!n.playing)}function s1(n){let e=[];if(n.place&&(Oc=n.place),n.weather){e.push(`${Math.round(n.weather.temp)}\xB0 ${n.weather.text}`);let t=n.weather;Object.assign(Vc,{rain:t.rain,snow:t.snow,cloud:t.cloud,temp:t.temp,thunder:!!t.thunder})}Zr(),n.battery!=null&&e.push(`Battery ${n.battery}%${n.charging?", charging":""}`),Xe("#wx").innerHTML="",e.forEach(t=>{let i=document.createElement("p");i.textContent=t,Xe("#wx").append(i)})}var ld=0;async function r1(){if(!Ca)return;let n=++ld,e=Jn.genres||{};St=Jn.games.map(Md).filter(Boolean).map(s=>({...s,genre:e[s.id]||"Other"})).sort((s,r)=>s.genre.localeCompare(r.genre)),St.push({name:"Add a game",add:!0});let t=pa;St.forEach((s,r)=>{r&&(t+=Df+(s.genre!==St[r-1].genre?.75:0)),s.x=t});let i=await Uf(St);n===ld&&(_i&&(Hi.remove(_i),_i.traverse(s=>{s.geometry?.dispose(),s.material&&(s.material.uniforms?.uT?.value?.dispose(),s.material.dispose())})),_i=i,Hi.add(i),en=lt(en,0,St.length-1),Ia())}var Bc=-9;function Ia(){let n=lt(Math.round(en),0,St.length-1);if(n===Bc&&Xe("#gname").dataset.n===St[n]?.name)return;Bc=n;let e=St[n];if(!e)return;let t=Xe("#gname");t.dataset.n=e.name,t.textContent=e.name,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),Xe("#gcount").textContent=e.add?"Choose what hangs here":`${e.genre}, ${n+1} of ${St.length-1}`,Gc(Xe("#gplay"),e.add?"Choose a game":"Play "+e.name,77),Wc(Xe("#gplay"))}function Mi(n){n===tn||n==="games"&&!Ca||(tn=n,document.body.dataset.view=n,Yr=-1,n==="games"&&(Bc=-9,Ia(),Pa()))}function Xc(n,e,t){let i=St[n];i&&(i.add?Kn({type:"settings"}):La(i.id,e,t))}Xe("#gplay").onclick=n=>Xc(Math.round(en),n.clientX||void 0,n.clientY||void 0);Xe("#gback").onclick=()=>Mi("home");Gc(Xe("#gback"),"Back",88);var ms=0,gs=[],Rd=0,cd=0,o1=document.querySelector(".rod.a"),a1=document.querySelector(".rod.b");function ki(n,e,t){Rd=n;let i=Xe("#roll"),s=i.offsetWidth,r=74-34*Math.max(0,n),a=r/2+(s/2-r/2)*n,o=s/2-a,l=(a*1).toFixed(1);i.style.visibility=e>=1?"hidden":"visible",i.style.transform=`translateY(${(-e*46).toFixed(1)}vh) rotate(${(e*-7).toFixed(2)}deg)`,i.style.opacity=lt((1-e)*3,0,1),Xe("#sheet").style.clipPath=Xe("#under").style.clipPath=`inset(-60px ${o.toFixed(1)}px)`;for(let[u,h,f]of[[o1,o-r/2,-1],[a1,s-o-r/2,1]])u.style.setProperty("--x",h.toFixed(1)+"px"),u.style.setProperty("--w",r.toFixed(1)+"px"),u.style.setProperty("--o",f*l+"px"),u.style.setProperty("--c",(.35+.65*(1-n)).toFixed(2));let c=Xe("#tie").style;c.opacity=n>.02?0:lt((1-t)*2,0,1),c.transform=`translateY(${(t*70).toFixed(1)}px) rotate(${(t*24).toFixed(1)}deg) scaleX(${(1+t*.35).toFixed(2)})`}function l1(n,e){let t=++cd,i=performance.now(),s=Rd,r=f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,a=Xe("#roll").style.visibility!=="visible";if(Gi){ki(n?1:0,n?0:1,1);return}let o=n&&a?e?120:330:0,l=n&&a?e?60:210:0,c=n?(e?420:900)*(1-s*.6):520*Math.max(.3,s),u=n?0:260,h=f=>{if(t!==cd)return;let d=Math.max(0,f-i);if(n)if(d<o)ki(0,Math.pow(1-d/o,3)*.999,0);else if(d<o+l)ki(0,0,(d-o)/l);else{let g=lt((d-o-l)/c,0,1);if(ki(s+(1-s)*(1-Math.pow(1-g,3.4)+Math.sin(g*Math.PI)*0),0,1),g>=1)return}else{let g=lt(d/c,0,1);if(g<1)ki(s*(1-r(g)),0,1);else{let y=lt((d-c)/u,0,1);if(ki(0,y*y,y<1?0:1),y>=1)return}}requestAnimationFrame(h)};h(i)}addEventListener("resize",()=>{document.body.classList.contains("open")&&ki(1,0,1)});function zn(n,e=""){let t=document.body.classList.contains("open");document.body.classList.toggle("open",n),n&&(Xe("#find").value=e,Cd()),n!==t&&l1(n,!!e),n?Xe("#find").focus({preventScroll:!0}):Xe("#find").blur()}var ud=null,Cc=(n,e,t)=>xi(n,e,()=>Kn({type:"music",action:t}));function c1(n){if(n===ud)return;ud=n;let e=Xe("#sc");e.innerHTML="",e.append(Cc("Back",71,"previous"),Cc(n?"Pause":"Play",72,"toggle"),Cc("Next",73,"next")),e.querySelectorAll(".ink").forEach(Wc)}function Cd(){let n=Xe("#find").value.trim().toLowerCase();gs=Jn.apps.filter(t=>t.name.toLowerCase().includes(n)).sort((t,i)=>n&&i.name.toLowerCase().startsWith(n)-t.name.toLowerCase().startsWith(n)||t.name.localeCompare(i.name)),ms=0;let e=Xe("#grid");e.innerHTML="",gs.forEach((t,i)=>{let s=document.createElement("button");s.className="app";let r=t.icon?Object.assign(new Image,{src:t.icon,alt:"",loading:"lazy"}):Object.assign(document.createElement("i"),{textContent:t.name[0]}),a=document.createElement("span");a.textContent=t.name,s.append(r,a),s.onclick=o=>{zn(!1),La(t.id,o.clientX||void 0,o.clientY||void 0)},e.append(s)}),Xe("#none").hidden=!!gs.length,Pd()}function Pd(){[...Xe("#grid").children].forEach((n,e)=>{n.classList.toggle("sel",e===ms),e===ms&&n.scrollIntoView({block:"nearest"})})}Xe("#find").oninput=Cd;Xe("#shade").onclick=()=>zn(!1);Xe("#close").onclick=()=>zn(!1);addEventListener("keydown",n=>{if(document.body.classList.contains("open")){let e=Math.max(1,getComputedStyle(Xe("#grid")).gridTemplateColumns.split(" ").length),t={ArrowRight:1,ArrowLeft:-1,ArrowDown:e,ArrowUp:-e}[n.key];if(n.key==="Escape")zn(!1);else if(t&&gs.length)n.preventDefault(),ms=lt(ms+t,0,gs.length-1),Pd();else if(n.key==="Enter"&&gs[ms]&&n.target.id!=="close"){n.preventDefault();let i=gs[ms];zn(!1),La(i.id)}return}if(!(n.metaKey||n.ctrlKey)){if(document.body.classList.contains("power")&&n.key==="Escape"){Sa(!1);return}if(tn==="games"){n.key==="ArrowRight"?Aa(Math.round(en)+1):n.key==="ArrowLeft"?Aa(Math.round(en)-1):n.key==="Escape"?Mi("home"):n.key==="Enter"&&n.target.tagName!=="BUTTON"?Xc(Math.round(en)):/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),zn(!0,n.key));return}if(n.key==="ArrowRight")Mi("games");else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let e=[...document.querySelectorAll("#menu button,#foot button,#power button")].filter(i=>i.offsetParent&&getComputedStyle(i).visibility!=="hidden"),t=e.indexOf(document.activeElement);e[(t+(n.key==="ArrowDown"?1:-1)+e.length)%e.length]?.focus()}else/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),zn(!0,n.key))}});var hd;function Aa(n){en=lt(n,0,St.length-1),Ia()}var Bi=0,Vr=0,fd=0,dd=0;addEventListener("wheel",n=>{if(document.body.classList.contains("open"))return;let e=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY,t=performance.now(),i=t-fd,s=Math.abs(e)>dd*1.6+12;if(fd=t,dd=Math.abs(e),Vr){if(i<130&&!(s&&t-Vr>350))return;Vr=0}if(tn==="home"){if(!Ca)return;Bi=e>0?Bi+e:0,Bi>60&&(Bi=0,en=0,Mi("games"),Vr=t);return}if(en<=0&&e<0){Bi+=e,Bi<-160&&(Bi=0,Mi("home"),Vr=t);return}Bi=0,en=lt(en+lt(e,-70,70)*.0024,0,St.length-1),Ia(),clearTimeout(hd),hd=setTimeout(()=>Aa(Math.round(en)),170)},{passive:!0});var pd=new ia;function Ld(n,e){if(tn!=="games"||!_i)return-1;pd.setFromCamera(new xe(n/zt*2-1,1-e/Dt*2),nt);let t=pd.intersectObjects(_i.children.map(i=>i.userData.hit))[0];return t?t.object.userData.k:-1}var Pc=null;function Id(n,e){kc=n/zt*2-1,Hc=e/Dt*2-1,zc=$n,Ky(n,e);let t=document.elementFromPoint(n,e),i=t&&t.closest&&t.closest(".ink,.app");i!==Pc&&(Pc?.classList.remove("hot"),Pc=i,i?.classList.add("hot")),Yr=i||document.body.classList.contains("open")?-1:Ld(n,e);let s=tn==="home"&&!i?Vi.move(n,e):Vi.move(-1e5,-1e5),r=i||Yr>=0||s||Sd(n,e)||!Ze.active&&tn==="home"&&Ze.hit(n,e,zt,Dt)?"pointer":"";document.body.style.cursor!==r&&(document.body.style.cursor=r)}addEventListener("pointermove",n=>Id(n.clientX,n.clientY));Xe("#scene").addEventListener("click",n=>{if(tn==="home"&&!Gi&&!document.body.classList.contains("open")&&Ze.hit(n.clientX,n.clientY,zt,Dt)){Ze.start();return}if(tn==="home"&&Vi.click(n.clientX,n.clientY))return;if(Sd(n.clientX,n.clientY)){cn.userData.bow();return}let e=Ld(n.clientX,n.clientY);e>=0&&Xc(e,n.clientX,n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());function Dd(){let n=new Date,e=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});Xe("#time").textContent=e,vf(e),Xe("#date").textContent=n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),setTimeout(Dd,(60-n.getSeconds())*1e3+30)}function md(){if(Mi("home"),zn(!1),Gi){ps=1,document.body.classList.add("ready");return}ps=0,Mn=0,document.body.classList.remove("ready","cutting");let n=Xe("#intro");n.style.display="block",n.offsetWidth,document.body.classList.add("cutting"),setTimeout(()=>document.body.classList.add("ready"),1500),setTimeout(()=>{n.style.display="none",document.body.classList.remove("cutting")},2300)}window.ronin={async receive(n){if(n.type==="asfaClosed"){xs.back();return}if(n.type==="morning"){od.receive(n);return}if(n.type==="vault"||n.type==="noteText"){Vi.receive(n);return}if(n.type==="init"){let e=!Jn.apps.length;Jn=n,ad(),await r1(),e&&(n.intro?md():(Xe("#intro").style.display="none",document.body.classList.add("ready")))}else n.type==="insets"?(Jn.insets=n.insets,ad()):n.type==="pause"?(cr=n.on,cr||(Fc=performance.now()-40,Ea=performance.now(),wa=0)):n.type==="power"?(_d=n.low?24:30,lr=n.low?Math.min(1,rd):rd,Xr()):n.type==="status"?s1(n):n.type==="away"?Ed=n.on:n.type==="preview"?(Fn=n.look,Yn=-1,Ma=4,On.visible=!1,Zr(),Xe("#pv").textContent=n.label?`Preview: ${n.label}`:""):n.type==="music"?i1(n.track):n.type==="intro"?md():n.type==="move"?Id(n.x,n.y):n.type==="home"&&(zn(!1),Mi("home"))},xp:ln,go:Mi,snap:Aa,scroll:zn,poseScroll:ki,duel:Ze,vault:Vi,asfa:xs,morning:od,post:_a,grade:yi,pace(){let n=bn.filter(r=>r<0).map(r=>-r),e=[];for(let r=1;r<n.length;r++)e.push(n[r]-n[r-1]);let t=[];for(let r=0;r<bn.length;r++)bn[r]>0&&bn[r]>1e3&&(t.push([bn[r],bn[r+1],bn[r+2]]),r+=2);let i=[];for(let r=1;r<t.length;r++)i.push(t[r][0]-t[r-1][0]);let s=(r,a)=>(r=[...r].sort((o,l)=>o-l),+(r[Math.floor(r.length*a)]||0).toFixed(1));return JSON.stringify({raf:[s(e,.5),s(e,.95)],frame:[s(i,.5),s(i,.9),s(i,.99)],step:[s(t.map(r=>r[1]),.5),s(t.map(r=>r[1]),.95)],draw:[s(t.map(r=>r[2]),.5),s(t.map(r=>r[2]),.95)],n:i.length})},sunHeight:bd,moonPhase:wd,bow(){cn.userData.bow()},ron:()=>({...cn.userData.S,xy:vs}),flyNow(){Yn=5.5,qr=1,On.material.uniforms.uDir.value=1,On.userData={y:10,z:-38,v:5}},step:$r,draw:ur,bench(){let n=Mt.getContext(),e=new Uint8Array(4),t=["sky","ground","nearGrass","farGrass","plumes","lilies","mist","leaves","wisps","weather","hill","katana"],i=Hi.children.slice(0,12);cr=!0;let s=(o=14)=>{let l=()=>{$r(.01),ur(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e)};l(),l();let c=performance.now();for(let u=0;u<o;u++)l();return+((performance.now()-c)/o).toFixed(1)},r={all:s()};i.forEach((o,l)=>{o.visible=!1,r["-"+t[l]]=s(8),o.visible=!0}),_a.on=!1,r["-lens"]=s(8),_a.on=!0;let a=lr;for(let o of[1,.8])lr=o,Xr(),r["ratio"+o]=s(8);return lr=a,Xr(),r.allAgain=s(),cr=!1,JSON.stringify(r)},set introT(n){ps=n},set paused(n){cr=n},info:()=>({fps:window.__fps,w:zt,h:Dt,view:tn,ratio:lr,games:St.length,apps:Jn.apps.length,calls:Mt.info.render.calls})};(async()=>(Xr(),document.body.dataset.view="home",await Promise.all([document.fonts.load("40px Yuji"),xf().catch(n=>Kn({type:"log",msg:""+n}))]),Dd(),$r(.001),window.__test||(ur(),requestAnimationFrame(Ad)),Kn({type:"ready"})))();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
