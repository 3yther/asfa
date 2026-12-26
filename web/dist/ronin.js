(()=>{var Yd=0,ru=1,Zd=2;var Vh=1,$d=2,ri=3,Ni=0,$t=1,it=2,Ii=0,Gs=1,Qt=2,ou=3,au=4,gi=5,ai=100,Jd=101,Kd=102,lu=103,cu=104,us=200,fn=201,jd=202,Qd=203,ss=204,rs=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,op=212,hc=213,fc=214,ap=0,lp=1,cp=2,Io=3,up=4,hp=5,fp=6,dp=7,Gh=0,pp=1,mp=2,Hn=0,gp=1,vp=2,xp=3,yp=4,_p=5,Mp=6;var Wh=300,Ys=301,Zs=302,bl=303,wl=304,aa=306,Tr=1e3,An=1001,Ar=1002,Vt=1003,uu=1004;var pr=1005;var Mt=1006,Ga=1007;var ci=1008;var Di=1009,bp=1010,wp=1011,dc=1012,qh=1013,Li=1014,li=1015,Cn=1016,Xh=1017,Yh=1018,ts=1020,Ep=1021,Rn=1023,Sp=1024,Tp=1025,ns=1026,$s=1027,Ap=1028,Zh=1029,Rp=1030,$h=1031,Jh=1033,Wa=33776,qa=33777,Xa=33778,Ya=33779,hu=35840,fu=35841,du=35842,pu=35843,Kh=36196,mu=37492,gu=37496,vu=37808,xu=37809,yu=37810,_u=37811,Mu=37812,bu=37813,wu=37814,Eu=37815,Su=37816,Tu=37817,Au=37818,Ru=37819,Cu=37820,Pu=37821,Za=36492,Lu=36494,Iu=36495,Cp=36283,Du=36284,Uu=36285,Nu=36286;var Do=2300,Uo=2301,$a=2302,Fu=2400,Ou=2401,zu=2402;var jh=3e3,is=3001,Pp=3200,Lp=3201,Ip=0,Dp=1,Pt="",Rt="srgb",Pn="srgb-linear",pc="display-p3",la="display-p3-linear",No="linear",mt="srgb",Fo="rec709",Oo="p3";var Ms=7680;var Bu=519,Up=512,Np=513,Fp=514,Qh=515,Op=516,zp=517,Bp=518,kp=519,ku=35044;var Hu="300 es",El=1035,ui=2e3,zo=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,Mr=Math.PI/180,Rr=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function mc(n,e){return(n%e+e)%e}function Hp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Vp(n,e,t){return n!==e?(t-n)/(e-n):0}function br(n,e,t){return(1-t)*n+t*e}function Gp(n,e,t,i){return br(n,e,1-Math.exp(-t*i))}function Wp(n,e=1){return e-Math.abs(mc(n,e*2)-e)}function qp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zp(n,e){return n+Math.random()*(e-n)}function $p(n){return n*(.5-Math.random())}function Jp(n){n!==void 0&&(Vu=n);let e=Vu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kp(n){return n*Mr}function jp(n){return n*Rr}function Sl(n){return(n&n-1)===0&&n!==0}function Qp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function em(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),p=r((i-e)/2),v=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*v,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*v,o*c);break;case"ZYZ":n.set(l*v,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ef={DEG2RAD:Mr,RAD2DEG:Rr,generateUUID:hs,clamp:zt,euclideanModulo:mc,mapLinear:Hp,inverseLerp:Vp,lerp:br,damp:Gp,pingpong:Wp,smoothstep:qp,smootherstep:Xp,randInt:Yp,randFloat:Zp,randFloatSpread:$p,seededRandom:Jp,degToRad:Kp,radToDeg:jp,isPowerOfTwo:Sl,ceilPowerOfTwo:Qp,floorPowerOfTwo:Bo,setQuaternionFromProperEuler:em,normalize:Kt,denormalize:zs},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],v=i[8],y=s[0],m=s[3],d=s[6],_=s[1],g=s[4],x=s[7],T=s[2],S=s[5],R=s[8];return r[0]=a*y+o*_+l*T,r[3]=a*m+o*g+l*S,r[6]=a*d+o*x+l*R,r[1]=c*y+u*_+h*T,r[4]=c*m+u*g+h*S,r[7]=c*d+u*x+h*R,r[2]=f*y+p*_+v*T,r[5]=f*m+p*g+v*S,r[8]=f*d+p*x+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,v=t*h+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=h*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new tt;function tf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tm(){let n=ko("canvas");return n.style.display="block",n}var Gu={};function Ws(n){n in Gu||(Gu[n]=!0,console.warn(n))}var Wu=new tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qu=new tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),no={[Pn]:{transfer:No,primaries:Fo,toReference:n=>n,fromReference:n=>n},[Rt]:{transfer:mt,primaries:Fo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[la]:{transfer:No,primaries:Oo,toReference:n=>n.applyMatrix3(qu),fromReference:n=>n.applyMatrix3(Wu)},[pc]:{transfer:mt,primaries:Oo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(qu),fromReference:n=>n.applyMatrix3(Wu).convertLinearToSRGB()}},nm=new Set([Pn,la]),ft={enabled:!0,_workingColorSpace:Pn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!nm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=no[e].toReference,s=no[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return no[n].primaries},getTransfer:function(n){return n===Pt?No:no[n].transfer}};function qs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ka(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,Ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=ko("canvas")),bs.width=e.width,bs.height=e.height;let i=bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qs(t[i]/255)*255):t[i]=qs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},im=0,Vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ja(s[a].image)):r.push(ja(s[a]))}else r=ja(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ja(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ho.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sm=0,Lt=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=An,s=An,r=Mt,a=ci,o=Rn,l=Di,c=n.DEFAULT_ANISOTROPY,u=Pt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=hs(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===is?Rt:Pt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tr:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tr:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Rt?is:jh}set encoding(e){Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===is?Rt:Pt}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Wh;Lt.DEFAULT_ANISOTROPY=1;var nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],v=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,x=(p+1)/2,T=(d+1)/2,S=(u+f)/4,R=(h+y)/4,I=(v+m)/4;return g>x&&g>T?g<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(g),s=S/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-v)*(m-v)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tl=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===is?Rt:Pt),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Lt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends Lt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Al=class extends Lt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],v=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=y;return}if(h!==y||l!==f||c!==p||u!==v){let m=1-o,d=l*f+c*p+u*v+h*y,_=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let T=Math.sqrt(g),S=Math.atan2(T,d*_);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let x=o*_;if(l=l*m+f*x,c=c*m+p*x,u=u*m+v*x,h=h*m+y*x,m===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+u*h+l*p-c*f,e[t+1]=l*v+u*f+c*h-o*p,e[t+2]=c*v+u*p+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"YXZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"ZXY":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"ZYX":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"YZX":this._x=f*u*h+c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h-f*p*v;break;case"XZY":this._x=f*u*h-c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new U,Xu=new kt,hi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),so.subVectors(this.max,mr),ws.subVectors(e.a,mr),Es.subVectors(e.b,mr),Ss.subVectors(e.c,mr),Si.subVectors(Es,ws),Ti.subVectors(Ss,Es),$i.subVectors(ws,Ss);let t=[0,-Si.z,Si.y,0,-Ti.z,Ti.y,0,-$i.z,$i.y,Si.z,0,-Si.x,Ti.z,0,-Ti.x,$i.z,0,-$i.x,-Si.y,Si.x,0,-Ti.y,Ti.x,0,-$i.y,$i.x,0];return!el(t,ws,Es,Ss,so)||(t=[1,0,0,0,1,0,0,0,1],!el(t,ws,Es,Ss,so))?!1:(ro.crossVectors(Si,Ti),t=[ro.x,ro.y,ro.z],el(t,ws,Es,Ss,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,io=new hi,ws=new U,Es=new U,Ss=new U,Si=new U,Ti=new U,$i=new U,mr=new U,so=new U,ro=new U,Ji=new U;function el(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ji.fromArray(n,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=i.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var rm=new hi,gr=new U,tl=new U,fi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);let t=gr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(tl)),this.expandByPoint(gr.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new U,nl=new U,oo=new U,Ai=new U,il=new U,ao=new U,sl=new U,Js=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nl.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(nl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=Ai.dot(this.direction),l=-Ai.dot(oo),c=Ai.lengthSq(),u=Math.abs(1-a*a),h,f,p,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nl).addScaledVector(oo,f),p}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,i,s,r){il.subVectors(t,e),ao.subVectors(i,e),sl.crossVectors(il,ao);let a=this.direction.dot(sl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ai.subVectors(this.origin,e);let l=o*this.direction.dot(ao.crossVectors(Ai,ao));if(l<0)return null;let c=o*this.direction.dot(il.cross(Ai));if(c<0||l+c>a)return null;let u=-o*Ai.dot(sl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,p,v,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,p,v,y,m)}set(e,t,i,s,r,a,o,l,c,u,h,f,p,v,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=v,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,v=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+v*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,v=c*u,y=c*h;t[0]=f+y*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,v=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,v=o*u,y=o*h;t[0]=l*u,t[4]=v*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=v*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+v,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=p*h-v,t[2]=v*h-p,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,am)}lookAt(e,t,i){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ri.crossVectors(i,cn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ri.crossVectors(i,cn)),Ri.normalize(),lo.crossVectors(cn,Ri),s[0]=Ri.x,s[4]=lo.x,s[8]=cn.x,s[1]=Ri.y,s[5]=lo.y,s[9]=cn.y,s[2]=Ri.z,s[6]=lo.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],v=i[2],y=i[6],m=i[10],d=i[14],_=i[3],g=i[7],x=i[11],T=i[15],S=s[0],R=s[4],I=s[8],Z=s[12],M=s[1],A=s[5],F=s[9],J=s[13],L=s[2],B=s[6],V=s[10],te=s[14],K=s[3],ee=s[7],re=s[11],oe=s[15];return r[0]=a*S+o*M+l*L+c*K,r[4]=a*R+o*A+l*B+c*ee,r[8]=a*I+o*F+l*V+c*re,r[12]=a*Z+o*J+l*te+c*oe,r[1]=u*S+h*M+f*L+p*K,r[5]=u*R+h*A+f*B+p*ee,r[9]=u*I+h*F+f*V+p*re,r[13]=u*Z+h*J+f*te+p*oe,r[2]=v*S+y*M+m*L+d*K,r[6]=v*R+y*A+m*B+d*ee,r[10]=v*I+y*F+m*V+d*re,r[14]=v*Z+y*J+m*te+d*oe,r[3]=_*S+g*M+x*L+T*K,r[7]=_*R+g*A+x*B+T*ee,r[11]=_*I+g*F+x*V+T*re,r[15]=_*Z+g*J+x*te+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],v=e[3],y=e[7],m=e[11],d=e[15];return v*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*p-i*l*p)+y*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*u-r*l*u)+m*(+t*c*h-t*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],v=e[12],y=e[13],m=e[14],d=e[15],_=h*m*c-y*f*c+y*l*p-o*m*p-h*l*d+o*f*d,g=v*f*c-u*m*c-v*l*p+a*m*p+u*l*d-a*f*d,x=u*y*c-v*h*c+v*o*p-a*y*p-u*o*d+a*h*d,T=v*h*l-u*y*l-v*o*f+a*y*f+u*o*m-a*h*m,S=t*_+i*g+s*x+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=_*R,e[1]=(y*f*r-h*m*r-y*s*p+i*m*p+h*s*d-i*f*d)*R,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*d+i*l*d)*R,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*p-i*l*p)*R,e[4]=g*R,e[5]=(u*m*r-v*f*r+v*s*p-t*m*p-u*s*d+t*f*d)*R,e[6]=(v*l*r-a*m*r-v*s*c+t*m*c+a*s*d-t*l*d)*R,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*p+t*l*p)*R,e[8]=x*R,e[9]=(v*h*r-u*y*r-v*i*p+t*y*p+u*i*d-t*h*d)*R,e[10]=(a*y*r-v*o*r+v*i*c-t*y*c-a*i*d+t*o*d)*R,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*p-t*o*p)*R,e[12]=T*R,e[13]=(u*y*s-v*h*s+v*i*f-t*y*f-u*i*m+t*h*m)*R,e[14]=(v*o*s-a*y*s-v*i*l+t*y*l+a*i*m-t*o*m)*R,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,v=r*h,y=a*u,m=a*h,d=o*h,_=l*c,g=l*u,x=l*h,T=i.x,S=i.y,R=i.z;return s[0]=(1-(y+d))*T,s[1]=(p+x)*T,s[2]=(v-g)*T,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(f+d))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(v+g)*R,s[9]=(m-_)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),o=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Sn.copy(this);let c=1/r,u=1/a,h=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ui){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),p,v;if(o===ui)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===zo)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ui){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,p=(i+s)*u,v,y;if(o===ui)v=(a+r)*h,y=-2*h;else if(o===zo)v=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ts=new U,Sn=new dt,om=new U(0,0,0),am=new U(1,1,1),Ri=new U,lo=new U,cn=new U,Yu=new dt,Zu=new kt,Vn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lm=0,$u=new U,As=new kt,ni=new dt,co=new U,vr=new U,cm=new U,um=new kt,Ju=new U(1,0,0),Ku=new U(0,1,0),ju=new U(0,0,1),hm={type:"added"},fm={type:"removed"},hn=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Vn,i=new kt,s=new U(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new tt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?co.copy(e):co.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(vr,co,this.up):ni.lookAt(co,vr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ni),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(hm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new U(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,ii=new U,rl=new U,si=new U,Rs=new U,Cs=new U,Qu=new U,ol=new U,al=new U,ll=new U,Bs=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Tn.subVectors(s,t),ii.subVectors(i,t),rl.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(ii),l=Tn.dot(rl),c=ii.dot(ii),u=ii.dot(rl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static isFrontFacing(e,t,i,s){return Tn.subVectors(i,t),ii.subVectors(e,t),Tn.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Tn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,i),Cs.subVectors(r,i),ol.subVectors(e,i);let l=Rs.dot(ol),c=Cs.dot(ol);if(l<=0&&c<=0)return t.copy(i);al.subVectors(e,s);let u=Rs.dot(al),h=Cs.dot(al);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Rs,a);ll.subVectors(e,r);let p=Rs.dot(ll),v=Cs.dot(ll);if(v>=0&&p<=v)return t.copy(r);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Cs,o);let m=u*v-p*h;if(m<=0&&h-u>=0&&p-v>=0)return Qu.subVectors(r,s),o=(h-u)/(h-u+(p-v)),t.copy(s).addScaledVector(Qu,o);let d=1/(m+y+f);return a=y*d,o=f*d,t.copy(i).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},uo={h:0,s:0,l:0};function cl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=mc(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=cl(a,r,e+1/3),this.g=cl(a,r,e),this.b=cl(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ft.fromWorkingColorSpace(Zt.copy(this),e),Math.round(zt(Zt.r*255,0,255))*65536+Math.round(zt(Zt.g*255,0,255))*256+Math.round(zt(Zt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Rt){ft.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(uo);let i=br(Ci.h,uo.h,t),s=br(Ci.s,uo.s,t),r=br(Ci.l,uo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Be;Be.NAMES=nf;var dm=0,Oi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Gs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ss,this.blendDst=rs,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ss&&(i.blendSrc=this.blendSrc),this.blendDst!==rs&&(i.blendDst=this.blendDst),this.blendEquation!==ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ks=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new U,ho=new _e,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ku,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Ws("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),s=Kt(s,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ku&&(e.usage=this.usage),e}};var Wo=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var pm=0,xn=new dt,ul=new hn,Ps=new U,un=new hi,xr=new hi,Ot=new U,Ke=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?qo:Wo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ee(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(un.min,xr.min),un.expandByPoint(Ot),Ot.addVectors(un.max,xr.max),un.expandByPoint(Ot)):(un.expandByPoint(xr.min),un.expandByPoint(xr.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ot.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),Ot.add(Ps)),s=Math.max(s,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let M=0;M<o;M++)c[M]=new U,u[M]=new U;let h=new U,f=new U,p=new U,v=new _e,y=new _e,m=new _e,d=new U,_=new U;function g(M,A,F){h.fromArray(s,M*3),f.fromArray(s,A*3),p.fromArray(s,F*3),v.fromArray(a,M*2),y.fromArray(a,A*2),m.fromArray(a,F*2),f.sub(h),p.sub(h),y.sub(v),m.sub(v);let J=1/(y.x*m.y-m.x*y.y);isFinite(J)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(J),_.copy(p).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(J),c[M].add(d),c[A].add(d),c[F].add(d),u[M].add(_),u[A].add(_),u[F].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let M=0,A=x.length;M<A;++M){let F=x[M],J=F.start,L=F.count;for(let B=J,V=J+L;B<V;B+=3)g(i[B+0],i[B+1],i[B+2])}let T=new U,S=new U,R=new U,I=new U;function Z(M){R.fromArray(r,M*3),I.copy(R);let A=c[M];T.copy(A),T.sub(R.multiplyScalar(R.dot(A))).normalize(),S.crossVectors(I,A);let J=S.dot(u[M])<0?-1:1;l[M*4]=T.x,l[M*4+1]=T.y,l[M*4+2]=T.z,l[M*4+3]=J}for(let M=0,A=x.length;M<A;++M){let F=x[M],J=F.start,L=F.count;for(let B=J,V=J+L;B<V;B+=3)Z(i[B+0]),Z(i[B+1]),Z(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,v=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let d=0;d<u;d++)f[v++]=c[p++]}return new Gt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new dt,Ki=new Js,fo=new fi,th=new U,Ls=new U,Is=new U,Ds=new U,hl=new U,po=new U,mo=new _e,go=new _e,vo=new _e,nh=new U,ih=new U,sh=new U,xo=new U,yo=new U,He=class extends hn{constructor(e=new Ke,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(hl.fromBufferAttribute(h,e),a?po.addScaledVector(hl,u):po.addScaledVector(hl.sub(t),u))}t.add(po)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(fo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(fo,th)===null||Ki.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(eh),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let m=f[v],d=a[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,T=g;x<T;x+=3){let S=o.getX(x),R=o.getX(x+1),I=o.getX(x+2);s=_o(this,d,e,i,c,u,h,S,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=v,d=y;m<d;m+=3){let _=o.getX(m),g=o.getX(m+1),x=o.getX(m+2);s=_o(this,a,e,i,c,u,h,_,g,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let m=f[v],d=a[m.materialIndex],_=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,T=g;x<T;x+=3){let S=x,R=x+1,I=x+2;s=_o(this,d,e,i,c,u,h,S,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=v,d=y;m<d;m+=3){let _=m,g=m+1,x=m+2;s=_o(this,a,e,i,c,u,h,_,g,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mm(n,e,t,i,s,r,a,o){let l;if(e.side===$t?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yo);return c<t.near||c>t.far?null:{distance:c,point:yo.clone(),object:n}}function _o(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ls),n.getVertexPosition(l,Is),n.getVertexPosition(c,Ds);let u=mm(n,e,t,i,Ls,Is,Ds,xo);if(u){s&&(mo.fromBufferAttribute(s,o),go.fromBufferAttribute(s,l),vo.fromBufferAttribute(s,c),u.uv=Bs.getInterpolation(xo,Ls,Is,Ds,mo,go,vo,new _e)),r&&(mo.fromBufferAttribute(r,o),go.fromBufferAttribute(r,l),vo.fromBufferAttribute(r,c),u.uv1=Bs.getInterpolation(xo,Ls,Is,Ds,mo,go,vo,new _e),u.uv2=u.uv1),a&&(nh.fromBufferAttribute(a,o),ih.fromBufferAttribute(a,l),sh.fromBufferAttribute(a,c),u.normal=Bs.getInterpolation(xo,Ls,Is,Ds,nh,ih,sh,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};Bs.getNormal(Ls,Is,Ds,h.normal),u.face=h}return u}var Pr=class n extends Ke{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(h,2));function v(y,m,d,_,g,x,T,S,R,I,Z){let M=x/R,A=T/I,F=x/2,J=T/2,L=S/2,B=R+1,V=I+1,te=0,K=0,ee=new U;for(let re=0;re<V;re++){let oe=re*A-J;for(let he=0;he<B;he++){let ye=he*M-F;ee[y]=ye*_,ee[m]=oe*g,ee[d]=L,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[m]=0,ee[d]=S>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(he/R),h.push(1-re/I),te+=1}}for(let re=0;re<I;re++)for(let oe=0;oe<R;oe++){let he=f+oe+B*re,ye=f+oe+B*(re+1),z=f+(oe+1)+B*(re+1),P=f+(oe+1)+B*re;l.push(he,ye,P),l.push(ye,z,P),K+=6}o.addGroup(p,K,Z),p+=K,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function gm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sf(n){return n.getRenderTarget()===null?n.outputColorSpace:ft.workingColorSpace}var vm={clone:js,merge:jt},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,st=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},zi=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,rh=new _e,oh=new _e,Ct=class extends zi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,rh,oh),t.subVectors(oh,rh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Us=-90,Ns=1,Rl=class extends hn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Us,Ns,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Us,Ns,e,t);r.layers=this.layers,this.add(r);let a=new Ct(Us,Ns,e,t);a.layers=this.layers,this.add(a);let o=new Ct(Us,Ns,e,t);o.layers=this.layers,this.add(o);let l=new Ct(Us,Ns,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Us,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Xo=class extends Lt{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ys,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cl=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===is?Rt:Pt),this.texture=new Xo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pr(5,5,5),r=new st({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:Ii});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=Mt),new Rl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},fl=new U,_m=new U,Mm=new tt,oi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fl.subVectors(i,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mm.getNormalMatrix(e),s=this.coplanarPoint(fl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new fi,Mo=new U,Yo=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],v=s[9],y=s[10],m=s[11],d=s[12],_=s[13],g=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-p,x-d).normalize(),i[1].setComponents(l+r,f+c,m+p,x+d).normalize(),i[2].setComponents(l+a,f+u,m+v,x+_).normalize(),i[3].setComponents(l-a,f-u,m-v,x-_).normalize(),i[4].setComponents(l-o,f-h,m-y,x-g).normalize(),t===ui)i[5].setComponents(l+o,f+h,m+y,x+g).normalize();else if(t===zo)i[5].setComponents(o,h,y,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bm(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,p=h.byteLength,v=n.createBuffer();n.bindBuffer(u,v),n.bufferData(u,h,f),c.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){let f=u.array,p=u._updateRange,v=u.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&v.length===0&&n.bufferSubData(h,0,f),v.length!==0){for(let y=0,m=v.length;y<m;y++){let d=v[y];t?n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}u.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var It=class n extends Ke{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],v=[],y=[],m=[];for(let d=0;d<u;d++){let _=d*f-a;for(let g=0;g<c;g++){let x=g*h-r;v.push(x,-_,0),y.push(0,0,1),m.push(g/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let g=_+c*d,x=_+c*(d+1),T=_+1+c*(d+1),S=_+1+c*d;p.push(g,x,S),p.push(x,T,S)}this.setIndex(p),this.setAttribute("position",new Ee(v,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`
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
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,C0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,X0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:wm,alphahash_pars_fragment:Em,alphamap_fragment:Sm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Im,begin_vertex:Dm,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Wm,color_vertex:qm,common:Xm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:$m,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:g0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:u0,lightmap_fragment:h0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:v0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:_0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:w0,lights_fragment_maps:E0,lights_fragment_end:S0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:L0,map_particle_fragment:I0,map_particle_pars_fragment:D0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:N0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:z0,morphtarget_vertex:B0,normal_fragment_begin:k0,normal_fragment_maps:H0,normal_pars_fragment:V0,normal_pars_vertex:G0,normal_vertex:W0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:X0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:$0,opaque_fragment:J0,packing:K0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:ug,skinnormal_vertex:hg,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:vg,uv_pars_fragment:xg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:bg,background_frag:wg,backgroundCube_vert:Eg,backgroundCube_frag:Sg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distanceRGBA_vert:Pg,distanceRGBA_frag:Lg,equirect_vert:Ig,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:qg,meshphysical_vert:Xg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:$g,points_vert:Jg,points_frag:Kg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:ev,sprite_frag:tv},Ce={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},kn={basic:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:jt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:jt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:jt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Be(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:jt([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:jt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:jt([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:jt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:jt([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:jt([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:jt([Ce.lights,Ce.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};kn.physical={uniforms:jt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var bo={r:0,b:0,g:0};function nv(n,e,t,i,s,r,a){let o=new Be(0),l=r===!0?0:1,c,u,h=null,f=0,p=null;function v(m,d){let _=!1,g=d.isScene===!0?d.background:null;g&&g.isTexture&&(g=(d.backgroundBlurriness>0?t:e).get(g)),g===null?y(o,l):g&&g.isColor&&(y(g,1),_=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),g&&(g.isCubeTexture||g.mapping===aa)?(u===void 0&&(u=new He(new Pr(1,1,1),new st({name:"BackgroundCubeMaterial",uniforms:js(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,u.material.toneMapped=ft.getTransfer(g.colorSpace)!==mt,(h!==g||f!==g.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=g,f=g.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new He(new It(2,2),new st({name:"BackgroundMaterial",uniforms:js(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=ft.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,d){m.getRGB(bo,sf(n)),i.buffers.color.setClear(bo.r,bo.g,bo.b,d,a)}return{getClearColor:function(){return o},setClearColor:function(m,d=1){o.set(m),l=d,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(o,l)},render:v}}function iv(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,u=!1;function h(L,B,V,te,K){let ee=!1;if(a){let re=y(te,V,B);c!==re&&(c=re,p(c.object)),ee=d(L,te,V,K),ee&&_(L,te,V,K)}else{let re=B.wireframe===!0;(c.geometry!==te.id||c.program!==V.id||c.wireframe!==re)&&(c.geometry=te.id,c.program=V.id,c.wireframe=re,ee=!0)}K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(ee||u)&&(u=!1,I(L,B,V,te),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function v(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function y(L,B,V){let te=V.wireframe===!0,K=o[L.id];K===void 0&&(K={},o[L.id]=K);let ee=K[B.id];ee===void 0&&(ee={},K[B.id]=ee);let re=ee[te];return re===void 0&&(re=m(f()),ee[te]=re),re}function m(L){let B=[],V=[],te=[];for(let K=0;K<s;K++)B[K]=0,V[K]=0,te[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:te,object:L,attributes:{},index:null}}function d(L,B,V,te){let K=c.attributes,ee=B.attributes,re=0,oe=V.getAttributes();for(let he in oe)if(oe[he].location>=0){let z=K[he],P=ee[he];if(P===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(P=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(P=L.instanceColor)),z===void 0||z.attribute!==P||P&&z.data!==P.data)return!0;re++}return c.attributesNum!==re||c.index!==te}function _(L,B,V,te){let K={},ee=B.attributes,re=0,oe=V.getAttributes();for(let he in oe)if(oe[he].location>=0){let z=ee[he];z===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));let P={};P.attribute=z,z&&z.data&&(P.data=z.data),K[he]=P,re++}c.attributes=K,c.attributesNum=re,c.index=te}function g(){let L=c.newAttributes;for(let B=0,V=L.length;B<V;B++)L[B]=0}function x(L){T(L,0)}function T(L,B){let V=c.newAttributes,te=c.enabledAttributes,K=c.attributeDivisors;V[L]=1,te[L]===0&&(n.enableVertexAttribArray(L),te[L]=1),K[L]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,B),K[L]=B)}function S(){let L=c.newAttributes,B=c.enabledAttributes;for(let V=0,te=B.length;V<te;V++)B[V]!==L[V]&&(n.disableVertexAttribArray(V),B[V]=0)}function R(L,B,V,te,K,ee,re){re===!0?n.vertexAttribIPointer(L,B,V,K,ee):n.vertexAttribPointer(L,B,V,te,K,ee)}function I(L,B,V,te){if(i.isWebGL2===!1&&(L.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let K=te.attributes,ee=V.getAttributes(),re=B.defaultAttributeValues;for(let oe in ee){let he=ee[oe];if(he.location>=0){let ye=K[oe];if(ye===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),ye!==void 0){let z=ye.normalized,P=ye.itemSize,O=t.get(ye);if(O===void 0)continue;let N=O.buffer,W=O.type,G=O.bytesPerElement,ue=i.isWebGL2===!0&&(W===n.INT||W===n.UNSIGNED_INT||ye.gpuType===qh);if(ye.isInterleavedBufferAttribute){let ne=ye.data,w=ne.stride,Y=ye.offset;if(ne.isInstancedInterleavedBuffer){for(let H=0;H<he.locationSize;H++)T(he.location+H,ne.meshPerAttribute);L.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let H=0;H<he.locationSize;H++)x(he.location+H);n.bindBuffer(n.ARRAY_BUFFER,N);for(let H=0;H<he.locationSize;H++)R(he.location+H,P/he.locationSize,W,z,w*G,(Y+P/he.locationSize*H)*G,ue)}else{if(ye.isInstancedBufferAttribute){for(let ne=0;ne<he.locationSize;ne++)T(he.location+ne,ye.meshPerAttribute);L.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ne=0;ne<he.locationSize;ne++)x(he.location+ne);n.bindBuffer(n.ARRAY_BUFFER,N);for(let ne=0;ne<he.locationSize;ne++)R(he.location+ne,P/he.locationSize,W,z,P*G,P/he.locationSize*ne*G,ue)}}else if(re!==void 0){let z=re[oe];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(he.location,z);break;case 3:n.vertexAttrib3fv(he.location,z);break;case 4:n.vertexAttrib4fv(he.location,z);break;default:n.vertexAttrib1fv(he.location,z)}}}}S()}function Z(){F();for(let L in o){let B=o[L];for(let V in B){let te=B[V];for(let K in te)v(te[K].object),delete te[K];delete B[V]}delete o[L]}}function M(L){if(o[L.id]===void 0)return;let B=o[L.id];for(let V in B){let te=B[V];for(let K in te)v(te[K].object),delete te[K];delete B[V]}delete o[L.id]}function A(L){for(let B in o){let V=o[B];if(V[L.id]===void 0)continue;let te=V[L.id];for(let K in te)v(te[K].object),delete te[K];delete V[L.id]}}function F(){J(),u=!0,c!==l&&(c=l,p(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:F,resetDefaultState:J,dispose:Z,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function sv(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let p,v;if(s)p=n,v="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<f;v++)this.render(u[v],h[v]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,f);let v=0;for(let y=0;y<f;y++)v+=h[y];t.update(v,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function rv(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),d=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),g=f>0,x=a||e.has("OES_texture_float"),T=g&&x,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:x,floatVertexTextures:T,maxSamples:S}}function ov(n){let e=this,t=null,i=0,s=!1,r=!1,a=new oi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,g=_*4,x=d.clippingState||null;l.value=x,x=u(v,f,g,p);for(let T=0;T!==g;++T)x[T]=t[T];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,v){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,v!==!0||m===null){let d=p+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let g=0,x=p;g!==y;++g,x+=4)a.copy(h[g]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function av(n){let e=new WeakMap;function t(a,o){return o===bl?a.mapping=Ys:o===wl&&(a.mapping=Zs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===bl||o===wl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Cl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Lr=class extends zi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ks=4,ah=[.125,.215,.35,.446,.526,.582],es=20,dl=new Lr,lh=new Be,pl=null,ml=0,gl=0,Qi=(1+Math.sqrt(5))/2,Fs=1/Qi,ch=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Qi,Fs),new U(0,Qi,-Fs),new U(Fs,0,Qi),new U(-Fs,0,Qi),new U(Qi,Fs,0),new U(-Qi,Fs,0)],Zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,ml,gl),e.scissorTest=!1,wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===Zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Cn,format:Rn,colorSpace:Pn,depthBuffer:!1},s=uh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lv(r)),this._blurMaterial=cv(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,i,s){let o=new Ct(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(lh),u.toneMapping=Hn,u.autoClear=!1;let p=new Ks({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),v=new He(new Pr,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(lh),y=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):_===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let g=this._cubeSize;wo(s,_*g,d>2?g:0,g,g),u.setRenderTarget(s),y&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ys||e.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new He(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;wo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,dl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ch[(s-1)%ch.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new He(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*es-1),y=r/v,m=isFinite(r)?1+Math.floor(u*y):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let d=[],_=0;for(let R=0;R<es;++R){let I=R/y,Z=Math.exp(-I*I/2);d.push(Z),R===0?_+=Z:R<m&&(_+=2*Z)}for(let R=0;R<d.length;R++)d[R]=d[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:g}=this;f.dTheta.value=v,f.mipInt.value=g-i;let x=this._sizeLods[s],T=3*x*(s>g-ks?s-g+ks:0),S=4*(this._cubeSize-x);wo(t,T,S,3*x,2*x),l.setRenderTarget(t),l.render(h,dl)}};function lv(n){let e=[],t=[],i=[],s=n,r=n-ks+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ks?l=ah[a-n+ks-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,v=6,y=3,m=2,d=1,_=new Float32Array(y*v*p),g=new Float32Array(m*v*p),x=new Float32Array(d*v*p);for(let S=0;S<p;S++){let R=S%3*2/3-1,I=S>2?0:-1,Z=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];_.set(Z,y*v*S),g.set(f,m*v*S);let M=[S,S,S,S,S,S];x.set(M,d*v*S)}let T=new Ke;T.setAttribute("position",new Gt(_,y)),T.setAttribute("uv",new Gt(g,m)),T.setAttribute("faceIndex",new Gt(x,d)),e.push(T),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function uh(n,e,t){let i=new Bt(n,e,t);return i.texture.mapping=aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cv(n,e,t){let i=new Float32Array(es),s=new U(0,1,0);return new st({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function hh(){return new st({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function fh(){return new st({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function uv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===bl||l===wl,u=l===Ys||l===Zs;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new Zo(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new Zo(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function hv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fv(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);for(let v in f.morphAttributes){let y=f.morphAttributes[v];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let v in f)e.update(f[v],n.ARRAY_BUFFER);let p=h.morphAttributes;for(let v in p){let y=p[v];for(let m=0,d=y.length;m<d;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(h){let f=[],p=h.index,v=h.attributes.position,y=0;if(p!==null){let _=p.array;y=p.version;for(let g=0,x=_.length;g<x;g+=3){let T=_[g+0],S=_[g+1],R=_[g+2];f.push(T,S,S,R,R,T)}}else if(v!==void 0){let _=v.array;y=v.version;for(let g=0,x=_.length/3-1;g<x;g+=3){let T=g+0,S=g+1,R=g+2;f.push(T,S,S,R,R,T)}}else return;let m=new(tf(f)?qo:Wo)(f,1);m.version=y;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function dv(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function u(p,v){n.drawElements(r,v,o,p*l),t.update(v,r,1)}function h(p,v,y){if(y===0)return;let m,d;if(s)m=n,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,v,o,p*l,y),t.update(v,r,y)}function f(p,v,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(p[d]/l,v[d]);else{m.multiDrawElementsWEBGL(r,v,0,o,p,0,y);let d=0;for(let _=0;_<y;_++)d+=v[_];t.update(d,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function pv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mv(n,e){return n[0]-e[0]}function gv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function vv(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new nt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=p!==void 0?p.length:0,y=r.get(u);if(y===void 0||y.count!==v){let L=function(){F.dispose(),r.delete(u),u.removeEventListener("dispose",L)};y!==void 0&&y.texture.dispose();let _=u.morphAttributes.position!==void 0,g=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,T=u.morphAttributes.position||[],S=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],I=0;_===!0&&(I=1),g===!0&&(I=2),x===!0&&(I=3);let Z=u.attributes.position.count*I,M=1;Z>e.maxTextureSize&&(M=Math.ceil(Z/e.maxTextureSize),Z=e.maxTextureSize);let A=new Float32Array(Z*M*4*v),F=new Go(A,Z,M,v);F.type=li,F.needsUpdate=!0;let J=I*4;for(let B=0;B<v;B++){let V=T[B],te=S[B],K=R[B],ee=Z*M*4*B;for(let re=0;re<V.count;re++){let oe=re*J;_===!0&&(a.fromBufferAttribute(V,re),A[ee+oe+0]=a.x,A[ee+oe+1]=a.y,A[ee+oe+2]=a.z,A[ee+oe+3]=0),g===!0&&(a.fromBufferAttribute(te,re),A[ee+oe+4]=a.x,A[ee+oe+5]=a.y,A[ee+oe+6]=a.z,A[ee+oe+7]=0),x===!0&&(a.fromBufferAttribute(K,re),A[ee+oe+8]=a.x,A[ee+oe+9]=a.y,A[ee+oe+10]=a.z,A[ee+oe+11]=K.itemSize===4?a.w:1)}}y={count:v,texture:F,size:new _e(Z,M)},r.set(u,y),u.addEventListener("dispose",L)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];let d=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",d),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let p=f===void 0?0:f.length,v=i[u.id];if(v===void 0||v.length!==p){v=[];for(let g=0;g<p;g++)v[g]=[g,0];i[u.id]=v}for(let g=0;g<p;g++){let x=v[g];x[0]=g,x[1]=f[g]}v.sort(gv);for(let g=0;g<8;g++)g<p&&v[g][1]?(o[g][0]=v[g][0],o[g][1]=v[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(mv);let y=u.morphAttributes.position,m=u.morphAttributes.normal,d=0;for(let g=0;g<8;g++){let x=o[g],T=x[0],S=x[1];T!==Number.MAX_SAFE_INTEGER&&S?(y&&u.getAttribute("morphTarget"+g)!==y[T]&&u.setAttribute("morphTarget"+g,y[T]),m&&u.getAttribute("morphNormal"+g)!==m[T]&&u.setAttribute("morphNormal"+g,m[T]),s[g]=S,d+=S):(y&&u.hasAttribute("morphTarget"+g)===!0&&u.deleteAttribute("morphTarget"+g),m&&u.hasAttribute("morphNormal"+g)===!0&&u.deleteAttribute("morphNormal"+g),s[g]=0)}let _=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",_),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function xv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var $o=class extends Lt{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:ns,u!==ns&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ns&&(i=Li),i===void 0&&u===$s&&(i=ts),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},of=new Lt,af=new $o(1,1);af.compareFunction=Qh;var lf=new Go,cf=new Al,uf=new Xo,dh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),vh=new Float32Array(4);function sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ca(n,e){let t=ph[e];t===void 0&&(t=new Int32Array(e),ph[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;vh.set(i),n.uniformMatrix2fv(this.addr,!1,vh),Ut(t,i)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;gh.set(i),n.uniformMatrix3fv(this.addr,!1,gh),Ut(t,i)}}function Sv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;mh.set(i),n.uniformMatrix4fv(this.addr,!1,mh),Ut(t,i)}}function Tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function Pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?af:of;t.setTexture2D(e||r,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cf,s)}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||uf,s)}function Ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lf,s)}function zv(n){switch(n){case 5126:return yv;case 35664:return _v;case 35665:return Mv;case 35666:return bv;case 35674:return wv;case 35675:return Ev;case 35676:return Sv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Lv;case 36295:return Iv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Bv(n,e){n.uniform1fv(this.addr,e)}function kv(n,e){let t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function Hv(n,e){let t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){let t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function Gv(n,e){let t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wv(n,e){let t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qv(n,e){let t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xv(n,e){n.uniform1iv(this.addr,e)}function Yv(n,e){n.uniform2iv(this.addr,e)}function Zv(n,e){n.uniform3iv(this.addr,e)}function $v(n,e){n.uniform4iv(this.addr,e)}function Jv(n,e){n.uniform1uiv(this.addr,e)}function Kv(n,e){n.uniform2uiv(this.addr,e)}function jv(n,e){n.uniform3uiv(this.addr,e)}function Qv(n,e){n.uniform4uiv(this.addr,e)}function ex(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||of,r[a])}function tx(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cf,r[a])}function nx(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||uf,r[a])}function ix(n,e,t){let i=this.cache,s=e.length,r=ca(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lf,r[a])}function sx(n){switch(n){case 5126:return Bv;case 35664:return kv;case 35665:return Hv;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return qv;case 5124:case 35670:return Xv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Jv;case 36294:return Kv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var Pl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},Ll=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}},Il=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function xh(n,e){n.seq.push(e),n.map[e.id]=e}function rx(n,e,t){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),a=vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xh(t,c===void 0?new Pl(o,n,e):new Ll(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Il(o),xh(t,h)),t=h}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);rx(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function yh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ox=37297,ax=0;function lx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function cx(n){let e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(n),i;switch(e===t?i="":e===Oo&&t===Fo?i="LinearDisplayP3ToLinearSRGB":e===Fo&&t===Oo&&(i="LinearSRGBToLinearDisplayP3"),n){case Pn:case la:return[i,"LinearTransferOETF"];case Rt:case pc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function _h(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+lx(n.getShaderSource(e),a)}else return s}function ux(n,e){let t=cx(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function hx(n,e){let t;switch(e){case gp:t="Linear";break;case vp:t="Reinhard";break;case xp:t="OptimizedCineon";break;case yp:t="ACESFilmic";break;case Mp:t="AgX";break;case _p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function fx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hs).join(`
`)}function dx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function px(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Hs(n){return n!==""}function Mh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(n){return n.replace(gx,xx)}var vx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function xx(n,e){let t=Je[e];if(t===void 0){let i=vx.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(n){return n.replace(yx,_x)}function _x(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Mx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$d?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function bx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ys:case Zs:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zs&&(e="ENVMAP_MODE_REFRACTION"),e}function Ex(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gh:e="ENVMAP_BLENDING_MULTIPLY";break;case pp:e="ENVMAP_BLENDING_MIX";break;case mp:e="ENVMAP_BLENDING_ADD";break}return e}function Sx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Mx(t),c=bx(t),u=wx(t),h=Ex(t),f=Sx(t),p=t.isWebGL2?"":fx(t),v=dx(t),y=px(r),m=s.createProgram(),d,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Hs).join(`
`),d.length>0&&(d+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Hs).join(`
`),_.length>0&&(_+=`
`)):(d=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),_=[p,Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Hn?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ux("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=Dl(a),a=Mh(a,t),a=bh(a,t),o=Dl(o),o=Mh(o,t),o=bh(o,t),a=wh(a),o=wh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,d=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=g+d+a,T=g+_+o,S=yh(s,s.VERTEX_SHADER,x),R=yh(s,s.FRAGMENT_SHADER,T);s.attachShader(m,S),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(F){if(n.debug.checkShaderErrors){let J=s.getProgramInfoLog(m).trim(),L=s.getShaderInfoLog(S).trim(),B=s.getShaderInfoLog(R).trim(),V=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,R);else{let K=_h(s,S,"vertex"),ee=_h(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+J+`
`+K+`
`+ee)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||B==="")&&(te=!1);te&&(F.diagnostics={runnable:V,programLog:J,vertexShader:{log:L,prefix:d},fragmentShader:{log:B,prefix:_}})}s.deleteShader(S),s.deleteShader(R),Z=new Xs(s,m),M=mx(s,m)}let Z;this.getUniforms=function(){return Z===void 0&&I(this),Z};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,ox)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ax++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=R,this}var Ax=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nl(e),t.set(e,i)),i}},Nl=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Rx(n,e,t,i,s,r,a){let o=new Cr,l=new Ul,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,v=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function d(M,A,F,J,L){let B=J.fog,V=L.geometry,te=M.isMeshStandardMaterial?J.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||te),ee=K&&K.mapping===aa?K.image.height:null,re=y[M.type];M.precision!==null&&(v=s.getMaxPrecision(M.precision),v!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",v,"instead."));let oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=oe!==void 0?oe.length:0,ye=0;V.morphAttributes.position!==void 0&&(ye=1),V.morphAttributes.normal!==void 0&&(ye=2),V.morphAttributes.color!==void 0&&(ye=3);let z,P,O,N;if(re){let ct=kn[re];z=ct.vertexShader,P=ct.fragmentShader}else z=M.vertexShader,P=M.fragmentShader,l.update(M),O=l.getVertexShaderID(M),N=l.getFragmentShaderID(M);let W=n.getRenderTarget(),G=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,ne=!!M.map,w=!!M.matcap,Y=!!K,H=!!M.aoMap,$=!!M.lightMap,k=!!M.bumpMap,fe=!!M.normalMap,ae=!!M.displacementMap,E=!!M.emissiveMap,b=!!M.metalnessMap,q=!!M.roughnessMap,pe=M.anisotropy>0,de=M.clearcoat>0,ce=M.iridescence>0,Se=M.sheen>0,we=M.transmission>0,Pe=pe&&!!M.anisotropyMap,ze=de&&!!M.clearcoatMap,Le=de&&!!M.clearcoatNormalMap,X=de&&!!M.clearcoatRoughnessMap,ve=ce&&!!M.iridescenceMap,Ae=ce&&!!M.iridescenceThicknessMap,Q=Se&&!!M.sheenColorMap,ge=Se&&!!M.sheenRoughnessMap,xe=!!M.specularMap,Ue=!!M.specularColorMap,Te=!!M.specularIntensityMap,De=we&&!!M.transmissionMap,Fe=we&&!!M.thicknessMap,ke=!!M.gradientMap,D=!!M.alphaMap,Me=M.alphaTest>0,be=!!M.alphaHash,Oe=!!M.extensions,Ie=Hn;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let Qe={isWebGL2:h,shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:z,fragmentShader:P,defines:M.defines,customVertexShaderID:O,customFragmentShaderID:N,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:v,batching:ue,instancing:G,instancingColor:G&&L.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Pn,alphaToCoverage:!!M.alphaToCoverage,map:ne,matcap:w,envMap:Y,envMapMode:Y&&K.mapping,envMapCubeUVHeight:ee,aoMap:H,lightMap:$,bumpMap:k,normalMap:fe,displacementMap:p&&ae,emissiveMap:E,normalMapObjectSpace:fe&&M.normalMapType===Dp,normalMapTangentSpace:fe&&M.normalMapType===Ip,metalnessMap:b,roughnessMap:q,anisotropy:pe,anisotropyMap:Pe,clearcoat:de,clearcoatMap:ze,clearcoatNormalMap:Le,clearcoatRoughnessMap:X,iridescence:ce,iridescenceMap:ve,iridescenceThicknessMap:Ae,sheen:Se,sheenColorMap:Q,sheenRoughnessMap:ge,specularMap:xe,specularColorMap:Ue,specularIntensityMap:Te,transmission:we,transmissionMap:De,thicknessMap:Fe,gradientMap:ke,opaque:M.transparent===!1&&M.blending===Gs&&M.alphaToCoverage===!1,alphaMap:D,alphaTest:Me,alphaHash:be,combine:M.combine,mapUv:ne&&m(M.map.channel),aoMapUv:H&&m(M.aoMap.channel),lightMapUv:$&&m(M.lightMap.channel),bumpMapUv:k&&m(M.bumpMap.channel),normalMapUv:fe&&m(M.normalMap.channel),displacementMapUv:ae&&m(M.displacementMap.channel),emissiveMapUv:E&&m(M.emissiveMap.channel),metalnessMapUv:b&&m(M.metalnessMap.channel),roughnessMapUv:q&&m(M.roughnessMap.channel),anisotropyMapUv:Pe&&m(M.anisotropyMap.channel),clearcoatMapUv:ze&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:ge&&m(M.sheenRoughnessMap.channel),specularMapUv:xe&&m(M.specularMap.channel),specularColorMapUv:Ue&&m(M.specularColorMap.channel),specularIntensityMapUv:Te&&m(M.specularIntensityMap.channel),transmissionMapUv:De&&m(M.transmissionMap.channel),thicknessMapUv:Fe&&m(M.thicknessMap.channel),alphaMapUv:D&&m(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(fe||pe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(ne||D),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ye,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ne&&M.map.isVideoTexture===!0&&ft.getTransfer(M.map.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===it,flipSided:M.side===$t,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:Oe&&M.extensions.derivatives===!0,extensionFragDepth:Oe&&M.extensions.fragDepth===!0,extensionDrawBuffers:Oe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:Oe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Oe&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function _(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)A.push(F),A.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(g(A,M),x(A,M),A.push(n.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function g(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function x(M,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),M.push(o.mask)}function T(M){let A=y[M.type],F;if(A){let J=kn[A];F=vm.clone(J.uniforms)}else F=M.uniforms;return F}function S(M,A){let F;for(let J=0,L=u.length;J<L;J++){let B=u[J];if(B.cacheKey===A){F=B,++F.usedTimes;break}}return F===void 0&&(F=new Tx(n,A,M,r),u.push(F)),F}function R(M){if(--M.usedTimes===0){let A=u.indexOf(M);u[A]=u[u.length-1],u.pop(),M.destroy()}}function I(M){l.remove(M)}function Z(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:T,acquireProgram:S,releaseProgram:R,releaseShaderCache:I,programs:u,dispose:Z}}function Cx(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Th(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,p,v,y,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:v,renderOrder:h.renderOrder,z:y,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=h.renderOrder,d.z=y,d.group=m),e++,d}function o(h,f,p,v,y,m){let d=a(h,f,p,v,y,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(h,f,p,v,y,m){let d=a(h,f,p,v,y,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||Px),i.length>1&&i.sort(f||Sh),s.length>1&&s.sort(f||Sh)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Lx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Th,n.set(i,[a])):s>=r.length?(a=new Th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ix(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Dx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ux=0;function Nx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fx(n,e){let t=new Ix,i=Dx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new U);let r=new U,a=new dt,o=new dt;function l(u,h){let f=0,p=0,v=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let y=0,m=0,d=0,_=0,g=0,x=0,T=0,S=0,R=0,I=0,Z=0;u.sort(Nx);let M=h===!0?Math.PI:1;for(let F=0,J=u.length;F<J;F++){let L=u[F],B=L.color,V=L.intensity,te=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=B.r*V*M,p+=B.g*V*M,v+=B.b*V*M;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)s.probe[ee].addScaledVector(L.sh.coefficients[ee],V);Z++}else if(L.isDirectionalLight){let ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity*M),L.castShadow){let re=L.shadow,oe=i.get(L);oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,s.directionalShadow[y]=oe,s.directionalShadowMap[y]=K,s.directionalShadowMatrix[y]=L.shadow.matrix,x++}s.directional[y]=ee,y++}else if(L.isSpotLight){let ee=t.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(B).multiplyScalar(V*M),ee.distance=te,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,s.spot[d]=ee;let re=L.shadow;if(L.map&&(s.spotLightMap[R]=L.map,R++,re.updateMatrices(L),L.castShadow&&I++),s.spotLightMatrix[d]=re.matrix,L.castShadow){let oe=i.get(L);oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,s.spotShadow[d]=oe,s.spotShadowMap[d]=K,S++}d++}else if(L.isRectAreaLight){let ee=t.get(L);ee.color.copy(B).multiplyScalar(V),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),s.rectArea[_]=ee,_++}else if(L.isPointLight){let ee=t.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity*M),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let re=L.shadow,oe=i.get(L);oe.shadowBias=re.bias,oe.shadowNormalBias=re.normalBias,oe.shadowRadius=re.radius,oe.shadowMapSize=re.mapSize,oe.shadowCameraNear=re.camera.near,oe.shadowCameraFar=re.camera.far,s.pointShadow[m]=oe,s.pointShadowMap[m]=K,s.pointShadowMatrix[m]=L.shadow.matrix,T++}s.point[m]=ee,m++}else if(L.isHemisphereLight){let ee=t.get(L);ee.skyColor.copy(L.color).multiplyScalar(V*M),ee.groundColor.copy(L.groundColor).multiplyScalar(V*M),s.hemi[g]=ee,g++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=v;let A=s.hash;(A.directionalLength!==y||A.pointLength!==m||A.spotLength!==d||A.rectAreaLength!==_||A.hemiLength!==g||A.numDirectionalShadows!==x||A.numPointShadows!==T||A.numSpotShadows!==S||A.numSpotMaps!==R||A.numLightProbes!==Z)&&(s.directional.length=y,s.spot.length=d,s.rectArea.length=_,s.point.length=m,s.hemi.length=g,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=S+R-I,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=Z,A.directionalLength=y,A.pointLength=m,A.spotLength=d,A.rectAreaLength=_,A.hemiLength=g,A.numDirectionalShadows=x,A.numPointShadows=T,A.numSpotShadows=S,A.numSpotMaps=R,A.numLightProbes=Z,s.version=Ux++)}function c(u,h){let f=0,p=0,v=0,y=0,m=0,d=h.matrixWorldInverse;for(let _=0,g=u.length;_<g;_++){let x=u[_];if(x.isDirectionalLight){let T=s.directional[f];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(x.isSpotLight){let T=s.spot[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),v++}else if(x.isRectAreaLight){let T=s.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),o.identity(),a.copy(x.matrixWorld),a.premultiply(d),o.extractRotation(a),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let T=s.point[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){let T=s.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:s}}function Ah(n,e){let t=new Fx(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ox(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Ah(n,e),t.set(r,[l])):a>=o.length?(l=new Ah(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Fl=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;function kx(n,e,t){let i=new Yo,s=new _e,r=new _e,a=new nt,o=new Fl({depthPacking:Lp}),l=new Ol,c={},u=t.maxTextureSize,h={[Ni]:$t,[$t]:Ni,[it]:it},f=new st({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:zx,fragmentShader:Bx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ke;v.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let d=this.type;this.render=function(S,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let Z=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ii),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let J=d!==ri&&this.type===ri,L=d===ri&&this.type!==ri;for(let B=0,V=S.length;B<V;B++){let te=S[B],K=te.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ee=K.getFrameExtents();if(s.multiply(ee),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,K.mapSize.y=r.y)),K.map===null||J===!0||L===!0){let oe=this.type!==ri?{minFilter:Vt,magFilter:Vt}:{};K.map!==null&&K.map.dispose(),K.map=new Bt(s.x,s.y,oe),K.map.texture.name=te.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let re=K.getViewportCount();for(let oe=0;oe<re;oe++){let he=K.getViewport(oe);a.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),F.viewport(a),K.updateMatrices(te,oe),i=K.getFrustum(),x(R,I,K.camera,te,this.type)}K.isPointLightShadow!==!0&&this.type===ri&&_(K,I),K.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(Z,M,A)};function _(S,R){let I=e.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Bt(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,I,p,y,null)}function g(S,R,I,Z){let M=null,A=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)M=A;else if(M=I.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=M.uuid,J=R.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let B=L[J];B===void 0&&(B=M.clone(),L[J]=B,R.addEventListener("dispose",T)),M=B}if(M.visible=R.visible,M.wireframe=R.wireframe,Z===ri?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=I}return M}function x(S,R,I,Z,M){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ri)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let J=e.update(S),L=S.material;if(Array.isArray(L)){let B=J.groups;for(let V=0,te=B.length;V<te;V++){let K=B[V],ee=L[K.materialIndex];if(ee&&ee.visible){let re=g(S,ee,Z,M);S.onBeforeShadow(n,S,R,I,J,re,K),n.renderBufferDirect(I,null,J,re,S,K),S.onAfterShadow(n,S,R,I,J,re,K)}}}else if(L.visible){let B=g(S,L,Z,M);S.onBeforeShadow(n,S,R,I,J,B,null),n.renderBufferDirect(I,null,J,B,S,null),S.onAfterShadow(n,S,R,I,J,B,null)}}let F=S.children;for(let J=0,L=F.length;J<L;J++)x(F[J],R,I,Z,M)}function T(S){S.target.removeEventListener("dispose",T);for(let I in c){let Z=c[I],M=S.target.uuid;M in Z&&(Z[M].dispose(),delete Z[M])}}}function Hx(n,e,t){let i=t.isWebGL2;function s(){let D=!1,Me=new nt,be=null,Oe=new nt(0,0,0,0);return{setMask:function(Ie){be!==Ie&&!D&&(n.colorMask(Ie,Ie,Ie,Ie),be=Ie)},setLocked:function(Ie){D=Ie},setClear:function(Ie,Qe,ct,Et,gn){gn===!0&&(Ie*=Et,Qe*=Et,ct*=Et),Me.set(Ie,Qe,ct,Et),Oe.equals(Me)===!1&&(n.clearColor(Ie,Qe,ct,Et),Oe.copy(Me))},reset:function(){D=!1,be=null,Oe.set(-1,0,0,0)}}}function r(){let D=!1,Me=null,be=null,Oe=null;return{setTest:function(Ie){Ie?G(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Ie){Me!==Ie&&!D&&(n.depthMask(Ie),Me=Ie)},setFunc:function(Ie){if(be!==Ie){switch(Ie){case ap:n.depthFunc(n.NEVER);break;case lp:n.depthFunc(n.ALWAYS);break;case cp:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case up:n.depthFunc(n.EQUAL);break;case hp:n.depthFunc(n.GEQUAL);break;case fp:n.depthFunc(n.GREATER);break;case dp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ie}},setLocked:function(Ie){D=Ie},setClear:function(Ie){Oe!==Ie&&(n.clearDepth(Ie),Oe=Ie)},reset:function(){D=!1,Me=null,be=null,Oe=null}}}function a(){let D=!1,Me=null,be=null,Oe=null,Ie=null,Qe=null,ct=null,Et=null,gn=null;return{setTest:function(pt){D||(pt?G(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(pt){Me!==pt&&!D&&(n.stencilMask(pt),Me=pt)},setFunc:function(pt,Jt,Bn){(be!==pt||Oe!==Jt||Ie!==Bn)&&(n.stencilFunc(pt,Jt,Bn),be=pt,Oe=Jt,Ie=Bn)},setOp:function(pt,Jt,Bn){(Qe!==pt||ct!==Jt||Et!==Bn)&&(n.stencilOp(pt,Jt,Bn),Qe=pt,ct=Jt,Et=Bn)},setLocked:function(pt){D=pt},setClear:function(pt){gn!==pt&&(n.clearStencil(pt),gn=pt)},reset:function(){D=!1,Me=null,be=null,Oe=null,Ie=null,Qe=null,ct=null,Et=null,gn=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},p={},v=new WeakMap,y=[],m=null,d=!1,_=null,g=null,x=null,T=null,S=null,R=null,I=null,Z=new Be(0,0,0),M=0,A=!1,F=null,J=null,L=null,B=null,V=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ee=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(re)[1]),K=ee>=1):re.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),K=ee>=2);let oe=null,he={},ye=n.getParameter(n.SCISSOR_BOX),z=n.getParameter(n.VIEWPORT),P=new nt().fromArray(ye),O=new nt().fromArray(z);function N(D,Me,be,Oe){let Ie=new Uint8Array(4),Qe=n.createTexture();n.bindTexture(D,Qe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<be;ct++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(Me,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(Me+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return Qe}let W={};W[n.TEXTURE_2D]=N(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=N(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(W[n.TEXTURE_2D_ARRAY]=N(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=N(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),G(n.DEPTH_TEST),l.setFunc(Io),ae(!1),E(ru),G(n.CULL_FACE),k(Ii);function G(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function ue(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function ne(D,Me){return p[D]!==Me?(n.bindFramebuffer(D,Me),p[D]=Me,i&&(D===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Me),D===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Me)),!0):!1}function w(D,Me){let be=y,Oe=!1;if(D)if(be=v.get(Me),be===void 0&&(be=[],v.set(Me,be)),D.isWebGLMultipleRenderTargets){let Ie=D.texture;if(be.length!==Ie.length||be[0]!==n.COLOR_ATTACHMENT0){for(let Qe=0,ct=Ie.length;Qe<ct;Qe++)be[Qe]=n.COLOR_ATTACHMENT0+Qe;be.length=Ie.length,Oe=!0}}else be[0]!==n.COLOR_ATTACHMENT0&&(be[0]=n.COLOR_ATTACHMENT0,Oe=!0);else be[0]!==n.BACK&&(be[0]=n.BACK,Oe=!0);Oe&&(t.isWebGL2?n.drawBuffers(be):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(be))}function Y(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let H={[ai]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};if(i)H[lu]=n.MIN,H[cu]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(H[lu]=D.MIN_EXT,H[cu]=D.MAX_EXT)}let $={[us]:n.ZERO,[fn]:n.ONE,[jd]:n.SRC_COLOR,[ss]:n.SRC_ALPHA,[sp]:n.SRC_ALPHA_SATURATE,[np]:n.DST_COLOR,[ep]:n.DST_ALPHA,[Qd]:n.ONE_MINUS_SRC_COLOR,[rs]:n.ONE_MINUS_SRC_ALPHA,[ip]:n.ONE_MINUS_DST_COLOR,[tp]:n.ONE_MINUS_DST_ALPHA,[rp]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[hc]:n.CONSTANT_ALPHA,[fc]:n.ONE_MINUS_CONSTANT_ALPHA};function k(D,Me,be,Oe,Ie,Qe,ct,Et,gn,pt){if(D===Ii){d===!0&&(ue(n.BLEND),d=!1);return}if(d===!1&&(G(n.BLEND),d=!0),D!==gi){if(D!==_||pt!==A){if((g!==ai||S!==ai)&&(n.blendEquation(n.FUNC_ADD),g=ai,S=ai),pt)switch(D){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qt:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,T=null,R=null,I=null,Z.set(0,0,0),M=0,_=D,A=pt}return}Ie=Ie||Me,Qe=Qe||be,ct=ct||Oe,(Me!==g||Ie!==S)&&(n.blendEquationSeparate(H[Me],H[Ie]),g=Me,S=Ie),(be!==x||Oe!==T||Qe!==R||ct!==I)&&(n.blendFuncSeparate($[be],$[Oe],$[Qe],$[ct]),x=be,T=Oe,R=Qe,I=ct),(Et.equals(Z)===!1||gn!==M)&&(n.blendColor(Et.r,Et.g,Et.b,gn),Z.copy(Et),M=gn),_=D,A=!1}function fe(D,Me){D.side===it?ue(n.CULL_FACE):G(n.CULL_FACE);let be=D.side===$t;Me&&(be=!be),ae(be),D.blending===Gs&&D.transparent===!1?k(Ii):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Oe=D.stencilWrite;c.setTest(Oe),Oe&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),q(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(D){F!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),F=D)}function E(D){D!==Yd?(G(n.CULL_FACE),D!==J&&(D===ru?n.cullFace(n.BACK):D===Zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),J=D}function b(D){D!==L&&(K&&n.lineWidth(D),L=D)}function q(D,Me,be){D?(G(n.POLYGON_OFFSET_FILL),(B!==Me||V!==be)&&(n.polygonOffset(Me,be),B=Me,V=be)):ue(n.POLYGON_OFFSET_FILL)}function pe(D){D?G(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function de(D){D===void 0&&(D=n.TEXTURE0+te-1),oe!==D&&(n.activeTexture(D),oe=D)}function ce(D,Me,be){be===void 0&&(oe===null?be=n.TEXTURE0+te-1:be=oe);let Oe=he[be];Oe===void 0&&(Oe={type:void 0,texture:void 0},he[be]=Oe),(Oe.type!==D||Oe.texture!==Me)&&(oe!==be&&(n.activeTexture(be),oe=be),n.bindTexture(D,Me||W[D]),Oe.type=D,Oe.texture=Me)}function Se(){let D=he[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function we(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(D){P.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),P.copy(D))}function Te(D){O.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),O.copy(D))}function De(D,Me){let be=h.get(Me);be===void 0&&(be=new WeakMap,h.set(Me,be));let Oe=be.get(D);Oe===void 0&&(Oe=n.getUniformBlockIndex(Me,D.name),be.set(D,Oe))}function Fe(D,Me){let Oe=h.get(Me).get(D);u.get(Me)!==Oe&&(n.uniformBlockBinding(Me,Oe,D.__bindingPointIndex),u.set(Me,Oe))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},oe=null,he={},p={},v=new WeakMap,y=[],m=null,d=!1,_=null,g=null,x=null,T=null,S=null,R=null,I=null,Z=new Be(0,0,0),M=0,A=!1,F=null,J=null,L=null,B=null,V=null,P.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:G,disable:ue,bindFramebuffer:ne,drawBuffers:w,useProgram:Y,setBlending:k,setMaterial:fe,setFlipSided:ae,setCullFace:E,setLineWidth:b,setPolygonOffset:q,setScissorTest:pe,activeTexture:de,bindTexture:ce,unbindTexture:Se,compressedTexImage2D:we,compressedTexImage3D:Pe,texImage2D:ge,texImage3D:xe,updateUBOMapping:De,uniformBlockBinding:Fe,texStorage2D:Ae,texStorage3D:Q,texSubImage2D:ze,texSubImage3D:Le,compressedTexSubImage2D:X,compressedTexSubImage3D:ve,scissor:Ue,viewport:Te,reset:ke}}function Vx(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,b){return p?new OffscreenCanvas(E,b):ko("canvas")}function y(E,b,q,pe){let de=1;if((E.width>pe||E.height>pe)&&(de=pe/Math.max(E.width,E.height)),de<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let ce=b?Bo:Math.floor,Se=ce(de*E.width),we=ce(de*E.height);h===void 0&&(h=v(Se,we));let Pe=q?v(Se,we):h;return Pe.width=Se,Pe.height=we,Pe.getContext("2d").drawImage(E,0,0,Se,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Se+"x"+we+")."),Pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Sl(E.width)&&Sl(E.height)}function d(E){return o?!1:E.wrapS!==An||E.wrapT!==An||E.minFilter!==Vt&&E.minFilter!==Mt}function _(E,b){return E.generateMipmaps&&b&&E.minFilter!==Vt&&E.minFilter!==Mt}function g(E){n.generateMipmap(E)}function x(E,b,q,pe,de=!1){if(o===!1)return b;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ce=b;if(b===n.RED&&(q===n.FLOAT&&(ce=n.R32F),q===n.HALF_FLOAT&&(ce=n.R16F),q===n.UNSIGNED_BYTE&&(ce=n.R8)),b===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ce=n.R8UI),q===n.UNSIGNED_SHORT&&(ce=n.R16UI),q===n.UNSIGNED_INT&&(ce=n.R32UI),q===n.BYTE&&(ce=n.R8I),q===n.SHORT&&(ce=n.R16I),q===n.INT&&(ce=n.R32I)),b===n.RG&&(q===n.FLOAT&&(ce=n.RG32F),q===n.HALF_FLOAT&&(ce=n.RG16F),q===n.UNSIGNED_BYTE&&(ce=n.RG8)),b===n.RGBA){let Se=de?No:ft.getTransfer(pe);q===n.FLOAT&&(ce=n.RGBA32F),q===n.HALF_FLOAT&&(ce=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ce=Se===mt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function T(E,b,q){return _(E,q)===!0||E.isFramebufferTexture&&E.minFilter!==Vt&&E.minFilter!==Mt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function S(E){return E===Vt||E===uu||E===pr?n.NEAREST:n.LINEAR}function R(E){let b=E.target;b.removeEventListener("dispose",R),Z(b),b.isVideoTexture&&u.delete(b)}function I(E){let b=E.target;b.removeEventListener("dispose",I),A(b)}function Z(E){let b=i.get(E);if(b.__webglInit===void 0)return;let q=E.source,pe=f.get(q);if(pe){let de=pe[b.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(E),Object.keys(pe).length===0&&f.delete(q)}i.remove(E)}function M(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let q=E.source,pe=f.get(q);delete pe[b.__cacheKey],a.memory.textures--}function A(E){let b=E.texture,q=i.get(E),pe=i.get(b);if(pe.__webglTexture!==void 0&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(q.__webglFramebuffer[de]))for(let ce=0;ce<q.__webglFramebuffer[de].length;ce++)n.deleteFramebuffer(q.__webglFramebuffer[de][ce]);else n.deleteFramebuffer(q.__webglFramebuffer[de]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[de])}else{if(Array.isArray(q.__webglFramebuffer))for(let de=0;de<q.__webglFramebuffer.length;de++)n.deleteFramebuffer(q.__webglFramebuffer[de]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let de=0;de<q.__webglColorRenderbuffer.length;de++)q.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[de]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let de=0,ce=b.length;de<ce;de++){let Se=i.get(b[de]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(b[de])}i.remove(b),i.remove(E)}let F=0;function J(){F=0}function L(){let E=F;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),F+=1,E}function B(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function V(E,b){let q=i.get(E);if(E.isVideoTexture&&fe(E),E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){let pe=E.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{P(q,E,b);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+b)}function te(E,b){let q=i.get(E);if(E.version>0&&q.__version!==E.version){P(q,E,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+b)}function K(E,b){let q=i.get(E);if(E.version>0&&q.__version!==E.version){P(q,E,b);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+b)}function ee(E,b){let q=i.get(E);if(E.version>0&&q.__version!==E.version){O(q,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+b)}let re={[Tr]:n.REPEAT,[An]:n.CLAMP_TO_EDGE,[Ar]:n.MIRRORED_REPEAT},oe={[Vt]:n.NEAREST,[uu]:n.NEAREST_MIPMAP_NEAREST,[pr]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[Ga]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},he={[Up]:n.NEVER,[kp]:n.ALWAYS,[Np]:n.LESS,[Qh]:n.LEQUAL,[Fp]:n.EQUAL,[Bp]:n.GEQUAL,[Op]:n.GREATER,[zp]:n.NOTEQUAL};function ye(E,b,q){if(b.type===li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Mt||b.magFilter===Ga||b.magFilter===pr||b.magFilter===ci||b.minFilter===Mt||b.minFilter===Ga||b.minFilter===pr||b.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),q?(n.texParameteri(E,n.TEXTURE_WRAP_S,re[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,re[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,re[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,oe[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,oe[b.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==An||b.wrapT!==An)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,S(b.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,S(b.minFilter)),b.minFilter!==Vt&&b.minFilter!==Mt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let pe=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Vt||b.minFilter!==pr&&b.minFilter!==ci||b.type===li&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===Cn&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(E,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function z(E,b){let q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",R));let pe=b.source,de=f.get(pe);de===void 0&&(de={},f.set(pe,de));let ce=B(b);if(ce!==E.__cacheKey){de[ce]===void 0&&(de[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),de[ce].usedTimes++;let Se=de[E.__cacheKey];Se!==void 0&&(de[E.__cacheKey].usedTimes--,Se.usedTimes===0&&M(b)),E.__cacheKey=ce,E.__webglTexture=de[ce].texture}return q}function P(E,b,q){let pe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pe=n.TEXTURE_3D);let de=z(E,b),ce=b.source;t.bindTexture(pe,E.__webglTexture,n.TEXTURE0+q);let Se=i.get(ce);if(ce.version!==Se.__version||de===!0){t.activeTexture(n.TEXTURE0+q);let we=ft.getPrimaries(ft.workingColorSpace),Pe=b.colorSpace===Pt?null:ft.getPrimaries(b.colorSpace),ze=b.colorSpace===Pt||we===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Le=d(b)&&m(b.image)===!1,X=y(b.image,Le,!1,s.maxTextureSize);X=ae(b,X);let ve=m(X)||o,Ae=r.convert(b.format,b.colorSpace),Q=r.convert(b.type),ge=x(b.internalFormat,Ae,Q,b.colorSpace,b.isVideoTexture);ye(pe,b,ve);let xe,Ue=b.mipmaps,Te=o&&b.isVideoTexture!==!0&&ge!==Kh,De=Se.__version===void 0||de===!0,Fe=ce.dataReady,ke=T(b,X,ve);if(b.isDepthTexture)ge=n.DEPTH_COMPONENT,o?b.type===li?ge=n.DEPTH_COMPONENT32F:b.type===Li?ge=n.DEPTH_COMPONENT24:b.type===ts?ge=n.DEPTH24_STENCIL8:ge=n.DEPTH_COMPONENT16:b.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ns&&ge===n.DEPTH_COMPONENT&&b.type!==dc&&b.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Li,Q=r.convert(b.type)),b.format===$s&&ge===n.DEPTH_COMPONENT&&(ge=n.DEPTH_STENCIL,b.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=ts,Q=r.convert(b.type))),De&&(Te?t.texStorage2D(n.TEXTURE_2D,1,ge,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,ge,X.width,X.height,0,Ae,Q,null));else if(b.isDataTexture)if(Ue.length>0&&ve){Te&&De&&t.texStorage2D(n.TEXTURE_2D,ke,ge,Ue[0].width,Ue[0].height);for(let D=0,Me=Ue.length;D<Me;D++)xe=Ue[D],Te?Fe&&t.texSubImage2D(n.TEXTURE_2D,D,0,0,xe.width,xe.height,Ae,Q,xe.data):t.texImage2D(n.TEXTURE_2D,D,ge,xe.width,xe.height,0,Ae,Q,xe.data);b.generateMipmaps=!1}else Te?(De&&t.texStorage2D(n.TEXTURE_2D,ke,ge,X.width,X.height),Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,X.width,X.height,Ae,Q,X.data)):t.texImage2D(n.TEXTURE_2D,0,ge,X.width,X.height,0,Ae,Q,X.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,ge,Ue[0].width,Ue[0].height,X.depth);for(let D=0,Me=Ue.length;D<Me;D++)xe=Ue[D],b.format!==Rn?Ae!==null?Te?Fe&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,xe.width,xe.height,X.depth,Ae,xe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,D,ge,xe.width,xe.height,X.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,D,0,0,0,xe.width,xe.height,X.depth,Ae,Q,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,D,ge,xe.width,xe.height,X.depth,0,Ae,Q,xe.data)}else{Te&&De&&t.texStorage2D(n.TEXTURE_2D,ke,ge,Ue[0].width,Ue[0].height);for(let D=0,Me=Ue.length;D<Me;D++)xe=Ue[D],b.format!==Rn?Ae!==null?Te?Fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,D,0,0,xe.width,xe.height,Ae,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,D,ge,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Fe&&t.texSubImage2D(n.TEXTURE_2D,D,0,0,xe.width,xe.height,Ae,Q,xe.data):t.texImage2D(n.TEXTURE_2D,D,ge,xe.width,xe.height,0,Ae,Q,xe.data)}else if(b.isDataArrayTexture)Te?(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,ge,X.width,X.height,X.depth),Fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,Ae,Q,X.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,X.width,X.height,X.depth,0,Ae,Q,X.data);else if(b.isData3DTexture)Te?(De&&t.texStorage3D(n.TEXTURE_3D,ke,ge,X.width,X.height,X.depth),Fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,Ae,Q,X.data)):t.texImage3D(n.TEXTURE_3D,0,ge,X.width,X.height,X.depth,0,Ae,Q,X.data);else if(b.isFramebufferTexture){if(De)if(Te)t.texStorage2D(n.TEXTURE_2D,ke,ge,X.width,X.height);else{let D=X.width,Me=X.height;for(let be=0;be<ke;be++)t.texImage2D(n.TEXTURE_2D,be,ge,D,Me,0,Ae,Q,null),D>>=1,Me>>=1}}else if(Ue.length>0&&ve){Te&&De&&t.texStorage2D(n.TEXTURE_2D,ke,ge,Ue[0].width,Ue[0].height);for(let D=0,Me=Ue.length;D<Me;D++)xe=Ue[D],Te?Fe&&t.texSubImage2D(n.TEXTURE_2D,D,0,0,Ae,Q,xe):t.texImage2D(n.TEXTURE_2D,D,ge,Ae,Q,xe);b.generateMipmaps=!1}else Te?(De&&t.texStorage2D(n.TEXTURE_2D,ke,ge,X.width,X.height),Fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Q,X)):t.texImage2D(n.TEXTURE_2D,0,ge,Ae,Q,X);_(b,ve)&&g(pe),Se.__version=ce.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function O(E,b,q){if(b.image.length!==6)return;let pe=z(E,b),de=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+q);let ce=i.get(de);if(de.version!==ce.__version||pe===!0){t.activeTexture(n.TEXTURE0+q);let Se=ft.getPrimaries(ft.workingColorSpace),we=b.colorSpace===Pt?null:ft.getPrimaries(b.colorSpace),Pe=b.colorSpace===Pt||Se===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ze=b.isCompressedTexture||b.image[0].isCompressedTexture,Le=b.image[0]&&b.image[0].isDataTexture,X=[];for(let D=0;D<6;D++)!ze&&!Le?X[D]=y(b.image[D],!1,!0,s.maxCubemapSize):X[D]=Le?b.image[D].image:b.image[D],X[D]=ae(b,X[D]);let ve=X[0],Ae=m(ve)||o,Q=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),xe=x(b.internalFormat,Q,ge,b.colorSpace),Ue=o&&b.isVideoTexture!==!0,Te=ce.__version===void 0||pe===!0,De=de.dataReady,Fe=T(b,ve,Ae);ye(n.TEXTURE_CUBE_MAP,b,Ae);let ke;if(ze){Ue&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,xe,ve.width,ve.height);for(let D=0;D<6;D++){ke=X[D].mipmaps;for(let Me=0;Me<ke.length;Me++){let be=ke[Me];b.format!==Rn?Q!==null?Ue?De&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me,0,0,be.width,be.height,Q,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me,xe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me,0,0,be.width,be.height,Q,ge,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me,xe,be.width,be.height,0,Q,ge,be.data)}}}else{ke=b.mipmaps,Ue&&Te&&(ke.length>0&&Fe++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,xe,X[0].width,X[0].height));for(let D=0;D<6;D++)if(Le){Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,X[D].width,X[D].height,Q,ge,X[D].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,xe,X[D].width,X[D].height,0,Q,ge,X[D].data);for(let Me=0;Me<ke.length;Me++){let Oe=ke[Me].image[D].image;Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me+1,0,0,Oe.width,Oe.height,Q,ge,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me+1,xe,Oe.width,Oe.height,0,Q,ge,Oe.data)}}else{Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,Q,ge,X[D]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,xe,Q,ge,X[D]);for(let Me=0;Me<ke.length;Me++){let be=ke[Me];Ue?De&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me+1,0,0,Q,ge,be.image[D]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me+1,xe,Q,ge,be.image[D])}}}_(b,Ae)&&g(n.TEXTURE_CUBE_MAP),ce.__version=de.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function N(E,b,q,pe,de,ce){let Se=r.convert(q.format,q.colorSpace),we=r.convert(q.type),Pe=x(q.internalFormat,Se,we,q.colorSpace);if(!i.get(b).__hasExternalTextures){let Le=Math.max(1,b.width>>ce),X=Math.max(1,b.height>>ce);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ce,Pe,Le,X,b.depth,0,Se,we,null):t.texImage2D(de,ce,Pe,Le,X,0,Se,we,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),k(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,de,i.get(q).__webglTexture,0,$(b)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,de,i.get(q).__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function W(E,b,q){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let pe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(q||k(b)){let de=b.depthTexture;de&&de.isDepthTexture&&(de.type===li?pe=n.DEPTH_COMPONENT32F:de.type===Li&&(pe=n.DEPTH_COMPONENT24));let ce=$(b);k(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,pe,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,pe,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,pe,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){let pe=$(b);q&&k(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,b.width,b.height):k(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let pe=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let de=0;de<pe.length;de++){let ce=pe[de],Se=r.convert(ce.format,ce.colorSpace),we=r.convert(ce.type),Pe=x(ce.internalFormat,Se,we,ce.colorSpace),ze=$(b);q&&k(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Pe,b.width,b.height):k(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Pe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function G(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let pe=i.get(b.depthTexture).__webglTexture,de=$(b);if(b.depthTexture.format===ns)k(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,pe,0);else if(b.depthTexture.format===$s)k(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function ue(E){let b=i.get(E),q=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");G(b.__webglFramebuffer,E)}else if(q){b.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[pe]),b.__webglDepthbuffer[pe]=n.createRenderbuffer(),W(b.__webglDepthbuffer[pe],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),W(b.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(E,b,q){let pe=i.get(E);b!==void 0&&N(pe.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ue(E)}function w(E){let b=E.texture,q=i.get(E),pe=i.get(b);E.addEventListener("dispose",I),E.isWebGLMultipleRenderTargets!==!0&&(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=b.version,a.memory.textures++);let de=E.isWebGLCubeRenderTarget===!0,ce=E.isWebGLMultipleRenderTargets===!0,Se=m(E)||o;if(de){q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(o&&b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer[we]=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)q.__webglFramebuffer[we][Pe]=n.createFramebuffer()}else q.__webglFramebuffer[we]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer=[];for(let we=0;we<b.mipmaps.length;we++)q.__webglFramebuffer[we]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ce)if(s.drawBuffers){let we=E.texture;for(let Pe=0,ze=we.length;Pe<ze;Pe++){let Le=i.get(we[Pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&k(E)===!1){let we=ce?b:[b];q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Pe=0;Pe<we.length;Pe++){let ze=we[Pe];q.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Pe]);let Le=r.convert(ze.format,ze.colorSpace),X=r.convert(ze.type),ve=x(ze.internalFormat,Le,X,ze.colorSpace,E.isXRRenderTarget===!0),Ae=$(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ve,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,q.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),W(q.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),ye(n.TEXTURE_CUBE_MAP,b,Se);for(let we=0;we<6;we++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)N(q.__webglFramebuffer[we][Pe],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Pe);else N(q.__webglFramebuffer[we],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);_(b,Se)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){let we=E.texture;for(let Pe=0,ze=we.length;Pe<ze;Pe++){let Le=we[Pe],X=i.get(Le);t.bindTexture(n.TEXTURE_2D,X.__webglTexture),ye(n.TEXTURE_2D,Le,Se),N(q.__webglFramebuffer,E,Le,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),_(Le,Se)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let we=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?we=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(we,pe.__webglTexture),ye(we,b,Se),o&&b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)N(q.__webglFramebuffer[Pe],E,b,n.COLOR_ATTACHMENT0,we,Pe);else N(q.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,we,0);_(b,Se)&&g(we),t.unbindTexture()}E.depthBuffer&&ue(E)}function Y(E){let b=m(E)||o,q=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let pe=0,de=q.length;pe<de;pe++){let ce=q[pe];if(_(ce,b)){let Se=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,we=i.get(ce).__webglTexture;t.bindTexture(Se,we),g(Se),t.unbindTexture()}}}function H(E){if(o&&E.samples>0&&k(E)===!1){let b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],q=E.width,pe=E.height,de=n.COLOR_BUFFER_BIT,ce=[],Se=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(E),Pe=E.isWebGLMultipleRenderTargets===!0;if(Pe)for(let ze=0;ze<b.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ze=0;ze<b.length;ze++){ce.push(n.COLOR_ATTACHMENT0+ze),E.depthBuffer&&ce.push(Se);let Le=we.__ignoreDepthValues!==void 0?we.__ignoreDepthValues:!1;if(Le===!1&&(E.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[ze]),Le===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Se]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Se])),Pe){let X=i.get(b[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,q,pe,0,0,q,pe,de,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let ze=0;ze<b.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,we.__webglColorRenderbuffer[ze]);let Le=i.get(b[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}}function $(E){return Math.min(s.maxSamples,E.samples)}function k(E){let b=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function fe(E){let b=a.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function ae(E,b){let q=E.colorSpace,pe=E.format,de=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===El||q!==Pn&&q!==Pt&&(ft.getTransfer(q)===mt?o===!1?e.has("EXT_sRGB")===!0&&pe===Rn?(E.format=El,E.minFilter=Mt,E.generateMipmaps=!1):b=Ho.sRGBToLinear(b):(pe!==Rn||de!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),b}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=V,this.setTexture2DArray=te,this.setTexture3D=K,this.setTextureCube=ee,this.rebindTextures=ne,this.setupRenderTarget=w,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=N,this.useMultisampledRTT=k}function Gx(n,e,t){let i=t.isWebGL2;function s(r,a=Pt){let o,l=ft.getTransfer(a);if(r===Di)return n.UNSIGNED_BYTE;if(r===Xh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Yh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===bp)return n.BYTE;if(r===wp)return n.SHORT;if(r===dc)return n.UNSIGNED_SHORT;if(r===qh)return n.INT;if(r===Li)return n.UNSIGNED_INT;if(r===li)return n.FLOAT;if(r===Cn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ep)return n.ALPHA;if(r===Rn)return n.RGBA;if(r===Sp)return n.LUMINANCE;if(r===Tp)return n.LUMINANCE_ALPHA;if(r===ns)return n.DEPTH_COMPONENT;if(r===$s)return n.DEPTH_STENCIL;if(r===El)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ap)return n.RED;if(r===Zh)return n.RED_INTEGER;if(r===Rp)return n.RG;if(r===$h)return n.RG_INTEGER;if(r===Jh)return n.RGBA_INTEGER;if(r===Wa||r===qa||r===Xa||r===Ya)if(l===mt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ya)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hu||r===fu||r===du||r===pu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===hu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===du)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===mu||r===gu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===mu)return l===mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===gu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vu||r===xu||r===yu||r===_u||r===Mu||r===bu||r===wu||r===Eu||r===Su||r===Tu||r===Au||r===Ru||r===Cu||r===Pu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===vu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_u)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Su)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Au)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ru)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Pu)return l===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Za||r===Lu||r===Iu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Za)return l===mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Iu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cp||r===Du||r===Uu||r===Nu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Za)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Du)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Uu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var zl=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Lt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}render(e,t){if(this.texture!==null){if(this.mesh===null){let i=t.cameras[0].viewport,s=new st({extensions:{fragDepth:!0},vertexShader:qx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new He(new It(20,20),s)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}},kl=class extends Fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,v=null,y=new Bl,m=t.getContextAttributes(),d=null,_=null,g=[],x=[],T=new _e,S=null,R=new Ct;R.layers.enable(1),R.viewport=new nt;let I=new Ct;I.layers.enable(2),I.viewport=new nt;let Z=[R,I],M=new zl;M.layers.enable(1),M.layers.enable(2);let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let P=g[z];return P===void 0&&(P=new wr,g[z]=P),P.getTargetRaySpace()},this.getControllerGrip=function(z){let P=g[z];return P===void 0&&(P=new wr,g[z]=P),P.getGripSpace()},this.getHand=function(z){let P=g[z];return P===void 0&&(P=new wr,g[z]=P),P.getHandSpace()};function J(z){let P=x.indexOf(z.inputSource);if(P===-1)return;let O=g[P];O!==void 0&&(O.update(z.inputSource,z.frame,c||a),O.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let z=0;z<g.length;z++){let P=x[z];P!==null&&(x[z]=null,g[z].disconnect(P))}A=null,F=null,y.reset(),e.setRenderTarget(d),p=null,f=null,h=null,s=null,_=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let P={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,P),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Bt(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let P=null,O=null,N=null;m.depth&&(N=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=m.stencil?$s:ns,O=m.stencil?ts:Li);let W={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(W),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Bt(f.textureWidth,f.textureHeight,{format:Rn,type:Di,depthTexture:new $o(f.textureWidth,f.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let G=e.properties.get(_);G.__ignoreDepthValues=f.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function B(z){for(let P=0;P<z.removed.length;P++){let O=z.removed[P],N=x.indexOf(O);N>=0&&(x[N]=null,g[N].disconnect(O))}for(let P=0;P<z.added.length;P++){let O=z.added[P],N=x.indexOf(O);if(N===-1){for(let G=0;G<g.length;G++)if(G>=x.length){x.push(O),N=G;break}else if(x[G]===null){x[G]=O,N=G;break}if(N===-1)break}let W=g[N];W&&W.connect(O)}}let V=new U,te=new U;function K(z,P,O){V.setFromMatrixPosition(P.matrixWorld),te.setFromMatrixPosition(O.matrixWorld);let N=V.distanceTo(te),W=P.projectionMatrix.elements,G=O.projectionMatrix.elements,ue=W[14]/(W[10]-1),ne=W[14]/(W[10]+1),w=(W[9]+1)/W[5],Y=(W[9]-1)/W[5],H=(W[8]-1)/W[0],$=(G[8]+1)/G[0],k=ue*H,fe=ue*$,ae=N/(-H+$),E=ae*-H;P.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(E),z.translateZ(ae),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let b=ue+ae,q=ne+ae,pe=k-E,de=fe+(N-E),ce=w*ne/q*b,Se=Y*ne/q*b;z.projectionMatrix.makePerspective(pe,de,ce,Se,b,q),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function ee(z,P){P===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(P.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;y.texture!==null&&(z.near=y.depthNear,z.far=y.depthFar),M.near=I.near=R.near=z.near,M.far=I.far=R.far=z.far,(A!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,F=M.far,R.near=A,R.far=F,I.near=A,I.far=F,R.updateProjectionMatrix(),I.updateProjectionMatrix(),z.updateProjectionMatrix());let P=z.parent,O=M.cameras;ee(M,P);for(let N=0;N<O.length;N++)ee(O[N],P);O.length===2?K(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),re(z,M,P)};function re(z,P,O){O===null?z.matrix.copy(P.matrixWorld):(z.matrix.copy(O.matrixWorld),z.matrix.invert(),z.matrix.multiply(P.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Rr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null};let oe=null;function he(z,P){if(u=P.getViewerPose(c||a),v=P,u!==null){let O=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let N=!1;O.length!==M.cameras.length&&(M.cameras.length=0,N=!0);for(let G=0;G<O.length;G++){let ue=O[G],ne=null;if(p!==null)ne=p.getViewport(ue);else{let Y=h.getViewSubImage(f,ue);ne=Y.viewport,G===0&&(e.setRenderTargetTextures(_,Y.colorTexture,f.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(_))}let w=Z[G];w===void 0&&(w=new Ct,w.layers.enable(G),w.viewport=new nt,Z[G]=w),w.matrix.fromArray(ue.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.projectionMatrix.fromArray(ue.projectionMatrix),w.projectionMatrixInverse.copy(w.projectionMatrix).invert(),w.viewport.set(ne.x,ne.y,ne.width,ne.height),G===0&&(M.matrix.copy(w.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),N===!0&&M.cameras.push(w)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")){let G=h.getDepthInformation(O[0]);G&&G.isValid&&G.texture&&y.init(e,G,s.renderState)}}for(let O=0;O<g.length;O++){let N=x[O],W=g[O];N!==null&&W!==void 0&&W.update(N,P,c||a)}y.render(e,M),oe&&oe(z,P),P.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:P}),v=null}let ye=new rf;ye.setAnimationLoop(he),this.setAnimationLoop=function(z){oe=z},this.dispose=function(){}}};function Yx(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,sf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,g,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,_,g):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$t&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$t&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let g=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*g,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,g){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=g*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zx(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,g){let x=g.program;i.uniformBlockBinding(_,x)}function c(_,g){let x=s[_.id];x===void 0&&(v(_),x=u(_),s[_.id]=x,_.addEventListener("dispose",m));let T=g.program;i.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let g=h();_.__bindingPointIndex=g;let x=n.createBuffer(),T=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let g=s[_.id],x=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let S=0,R=x.length;S<R;S++){let I=Array.isArray(x[S])?x[S]:[x[S]];for(let Z=0,M=I.length;Z<M;Z++){let A=I[Z];if(p(A,S,Z,T)===!0){let F=A.__offset,J=Array.isArray(A.value)?A.value:[A.value],L=0;for(let B=0;B<J.length;B++){let V=J[B],te=y(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,F+L,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,L),L+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,g,x,T){let S=_.value,R=g+"_"+x;if(T[R]===void 0)return typeof S=="number"||typeof S=="boolean"?T[R]=S:T[R]=S.clone(),!0;{let I=T[R];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return T[R]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function v(_){let g=_.uniforms,x=0,T=16;for(let R=0,I=g.length;R<I;R++){let Z=Array.isArray(g[R])?g[R]:[g[R]];for(let M=0,A=Z.length;M<A;M++){let F=Z[M],J=Array.isArray(F.value)?F.value:[F.value];for(let L=0,B=J.length;L<B;L++){let V=J[L],te=y(V),K=x%T;K!==0&&T-K<te.boundary&&(x+=T-K),F.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=te.storage}}}let S=x%T;return S>0&&(x+=T-S),_.__size=x,_.__cache={},this}function y(_){let g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=48,g.storage=48):_.isMatrix4?(g.boundary=64,g.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),g}function m(_){let g=_.target;g.removeEventListener("dispose",m);let x=a.indexOf(g.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var os=class{constructor(e={}){let{canvas:t=tm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let p=new Uint32Array(4),v=new Int32Array(4),y=null,m=null,d=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this._useLegacyLights=!1,this.toneMapping=Hn,this.toneMappingExposure=1;let g=this,x=!1,T=0,S=0,R=null,I=-1,Z=null,M=new nt,A=new nt,F=null,J=new Be(0),L=0,B=t.width,V=t.height,te=1,K=null,ee=null,re=new nt(0,0,B,V),oe=new nt(0,0,B,V),he=!1,ye=new Yo,z=!1,P=!1,O=null,N=new dt,W=new _e,G=new U,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return R===null?te:1}let w=i;function Y(C,j){for(let se=0;se<C.length;se++){let le=C[se],ie=t.getContext(le,j);if(ie!==null)return ie}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r161"),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",Me,!1),w===null){let j=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&j.shift(),w=Y(j,C),w===null)throw Y(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&w instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),w.getShaderPrecisionFormat===void 0&&(w.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let H,$,k,fe,ae,E,b,q,pe,de,ce,Se,we,Pe,ze,Le,X,ve,Ae,Q,ge,xe,Ue,Te;function De(){H=new hv(w),$=new rv(w,H,e),H.init($),xe=new Gx(w,H,$),k=new Hx(w,H,$),fe=new pv(w),ae=new Cx,E=new Vx(w,H,k,ae,$,xe,fe),b=new av(g),q=new uv(g),pe=new bm(w,$),Ue=new iv(w,H,pe,$),de=new fv(w,pe,fe,Ue),ce=new xv(w,de,pe,fe),Ae=new vv(w,$,E),Le=new ov(ae),Se=new Rx(g,b,q,H,$,Ue,Le),we=new Yx(g,ae),Pe=new Lx,ze=new Ox(H,$),ve=new nv(g,b,q,k,ce,f,l),X=new kx(g,ce,$),Te=new Zx(w,fe,$,k),Q=new sv(w,H,fe,$),ge=new dv(w,H,fe,$),fe.programs=Se.programs,g.capabilities=$,g.extensions=H,g.properties=ae,g.renderLists=Pe,g.shadowMap=X,g.state=k,g.info=fe}De();let Fe=new kl(g,w);this.xr=Fe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let C=H.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=H.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C!==void 0&&(te=C,this.setSize(B,V,!1))},this.getSize=function(C){return C.set(B,V)},this.setSize=function(C,j,se=!0){if(Fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,V=j,t.width=Math.floor(C*te),t.height=Math.floor(j*te),se===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(B*te,V*te).floor()},this.setDrawingBufferSize=function(C,j,se){B=C,V=j,te=se,t.width=Math.floor(C*se),t.height=Math.floor(j*se),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,j,se,le){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,j,se,le),k.viewport(M.copy(re).multiplyScalar(te).floor())},this.getScissor=function(C){return C.copy(oe)},this.setScissor=function(C,j,se,le){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,j,se,le),k.scissor(A.copy(oe).multiplyScalar(te).floor())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){k.setScissorTest(he=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){ee=C},this.getClearColor=function(C){return C.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(C=!0,j=!0,se=!0){let le=0;if(C){let ie=!1;if(R!==null){let Ne=R.texture.format;ie=Ne===Jh||Ne===$h||Ne===Zh}if(ie){let Ne=R.texture.type,Ge=Ne===Di||Ne===Li||Ne===dc||Ne===ts||Ne===Xh||Ne===Yh,We=ve.getClearColor(),qe=ve.getClearAlpha(),je=We.r,Ye=We.g,Ze=We.b;Ge?(p[0]=je,p[1]=Ye,p[2]=Ze,p[3]=qe,w.clearBufferuiv(w.COLOR,0,p)):(v[0]=je,v[1]=Ye,v[2]=Ze,v[3]=qe,w.clearBufferiv(w.COLOR,0,v))}else le|=w.COLOR_BUFFER_BIT}j&&(le|=w.DEPTH_BUFFER_BIT),se&&(le|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Pe.dispose(),ze.dispose(),ae.dispose(),b.dispose(),q.dispose(),ce.dispose(),Ue.dispose(),Te.dispose(),Se.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",gn),Fe.removeEventListener("sessionend",pt),O&&(O.dispose(),O=null),Jt.stop()};function ke(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=fe.autoReset,j=X.enabled,se=X.autoUpdate,le=X.needsUpdate,ie=X.type;De(),fe.autoReset=C,X.enabled=j,X.autoUpdate=se,X.needsUpdate=le,X.type=ie}function Me(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function be(C){let j=C.target;j.removeEventListener("dispose",be),Oe(j)}function Oe(C){Ie(C),ae.remove(C)}function Ie(C){let j=ae.get(C).programs;j!==void 0&&(j.forEach(function(se){Se.releaseProgram(se)}),C.isShaderMaterial&&Se.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,se,le,ie,Ne){j===null&&(j=ue);let Ge=ie.isMesh&&ie.matrixWorld.determinant()<0,We=Gd(C,j,se,le,ie);k.setMaterial(le,Ge);let qe=se.index,je=1;if(le.wireframe===!0){if(qe=de.getWireframeAttribute(se),qe===void 0)return;je=2}let Ye=se.drawRange,Ze=se.attributes.position,bt=Ye.start*je,ln=(Ye.start+Ye.count)*je;Ne!==null&&(bt=Math.max(bt,Ne.start*je),ln=Math.min(ln,(Ne.start+Ne.count)*je)),qe!==null?(bt=Math.max(bt,0),ln=Math.min(ln,qe.count)):Ze!=null&&(bt=Math.max(bt,0),ln=Math.min(ln,Ze.count));let Ft=ln-bt;if(Ft<0||Ft===1/0)return;Ue.setup(ie,le,We,se,qe);let Qn,xt=Q;if(qe!==null&&(Qn=pe.get(qe),xt=ge,xt.setIndex(Qn)),ie.isMesh)le.wireframe===!0?(k.setLineWidth(le.wireframeLinewidth*ne()),xt.setMode(w.LINES)):xt.setMode(w.TRIANGLES);else if(ie.isLine){let et=le.linewidth;et===void 0&&(et=1),k.setLineWidth(et*ne()),ie.isLineSegments?xt.setMode(w.LINES):ie.isLineLoop?xt.setMode(w.LINE_LOOP):xt.setMode(w.LINE_STRIP)}else ie.isPoints?xt.setMode(w.POINTS):ie.isSprite&&xt.setMode(w.TRIANGLES);if(ie.isBatchedMesh)xt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)xt.renderInstances(bt,Ft,ie.count);else if(se.isInstancedBufferGeometry){let et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ba=Math.min(se.instanceCount,et);xt.renderInstances(bt,Ft,Ba)}else xt.render(bt,Ft)};function Qe(C,j,se){C.transparent===!0&&C.side===it&&C.forceSinglePass===!1?(C.side=$t,C.needsUpdate=!0,to(C,j,se),C.side=Ni,C.needsUpdate=!0,to(C,j,se),C.side=it):to(C,j,se)}this.compile=function(C,j,se=null){se===null&&(se=C),m=ze.get(se),m.init(),_.push(m),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test(j.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),C!==se&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test(j.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),m.setupLights(g._useLegacyLights);let le=new Set;return C.traverse(function(ie){let Ne=ie.material;if(Ne)if(Array.isArray(Ne))for(let Ge=0;Ge<Ne.length;Ge++){let We=Ne[Ge];Qe(We,se,ie),le.add(We)}else Qe(Ne,se,ie),le.add(Ne)}),_.pop(),m=null,le},this.compileAsync=function(C,j,se=null){let le=this.compile(C,j,se);return new Promise(ie=>{function Ne(){if(le.forEach(function(Ge){ae.get(Ge).currentProgram.isReady()&&le.delete(Ge)}),le.size===0){ie(C);return}setTimeout(Ne,10)}H.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ct=null;function Et(C){ct&&ct(C)}function gn(){Jt.stop()}function pt(){Jt.start()}let Jt=new rf;Jt.setAnimationLoop(Et),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(C){ct=C,Fe.setAnimationLoop(C),C===null?Jt.stop():Jt.start()},Fe.addEventListener("sessionstart",gn),Fe.addEventListener("sessionend",pt),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(j),j=Fe.getCamera()),C.isScene===!0&&C.onBeforeRender(g,C,j,R),m=ze.get(C,_.length),m.init(),_.push(m),N.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ye.setFromProjectionMatrix(N),P=this.localClippingEnabled,z=Le.init(this.clippingPlanes,P),y=Pe.get(C,d.length),y.init(),d.push(y),Bn(C,j,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(K,ee),this.info.render.frame++,z===!0&&Le.beginShadows();let se=m.state.shadowsArray;if(X.render(se,C,j),z===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1)&&ve.render(y,C),m.setupLights(g._useLegacyLights),j.isArrayCamera){let le=j.cameras;for(let ie=0,Ne=le.length;ie<Ne;ie++){let Ge=le[ie];Qc(y,C,Ge,Ge.viewport)}}else Qc(y,C,j);R!==null&&(E.updateMultisampleRenderTarget(R),E.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(g,C,j),Ue.resetDefaultState(),I=-1,Z=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function Bn(C,j,se,le){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ye.intersectsSprite(C)){le&&G.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N);let Ge=ce.update(C),We=C.material;We.visible&&y.push(C,Ge,We,se,G.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ye.intersectsObject(C))){let Ge=ce.update(C),We=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),G.copy(C.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),G.copy(Ge.boundingSphere.center)),G.applyMatrix4(C.matrixWorld).applyMatrix4(N)),Array.isArray(We)){let qe=Ge.groups;for(let je=0,Ye=qe.length;je<Ye;je++){let Ze=qe[je],bt=We[Ze.materialIndex];bt&&bt.visible&&y.push(C,Ge,bt,se,G.z,Ze)}}else We.visible&&y.push(C,Ge,We,se,G.z,null)}}let Ne=C.children;for(let Ge=0,We=Ne.length;Ge<We;Ge++)Bn(Ne[Ge],j,se,le)}function Qc(C,j,se,le){let ie=C.opaque,Ne=C.transmissive,Ge=C.transparent;m.setupLightsView(se),z===!0&&Le.setGlobalState(g.clippingPlanes,se),Ne.length>0&&Vd(ie,Ne,j,se),le&&k.viewport(M.copy(le)),ie.length>0&&eo(ie,j,se),Ne.length>0&&eo(Ne,j,se),Ge.length>0&&eo(Ge,j,se),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Vd(C,j,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;let Ne=$.isWebGL2;O===null&&(O=new Bt(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")?Cn:Di,minFilter:ci,samples:Ne?4:0})),g.getDrawingBufferSize(W),Ne?O.setSize(W.x,W.y):O.setSize(Bo(W.x),Bo(W.y));let Ge=g.getRenderTarget();g.setRenderTarget(O),g.getClearColor(J),L=g.getClearAlpha(),L<1&&g.setClearColor(16777215,.5),g.clear();let We=g.toneMapping;g.toneMapping=Hn,eo(C,se,le),E.updateMultisampleRenderTarget(O),E.updateRenderTargetMipmap(O);let qe=!1;for(let je=0,Ye=j.length;je<Ye;je++){let Ze=j[je],bt=Ze.object,ln=Ze.geometry,Ft=Ze.material,Qn=Ze.group;if(Ft.side===it&&bt.layers.test(le.layers)){let xt=Ft.side;Ft.side=$t,Ft.needsUpdate=!0,eu(bt,se,le,ln,Ft,Qn),Ft.side=xt,Ft.needsUpdate=!0,qe=!0}}qe===!0&&(E.updateMultisampleRenderTarget(O),E.updateRenderTargetMipmap(O)),g.setRenderTarget(Ge),g.setClearColor(J,L),g.toneMapping=We}function eo(C,j,se){let le=j.isScene===!0?j.overrideMaterial:null;for(let ie=0,Ne=C.length;ie<Ne;ie++){let Ge=C[ie],We=Ge.object,qe=Ge.geometry,je=le===null?Ge.material:le,Ye=Ge.group;We.layers.test(se.layers)&&eu(We,j,se,qe,je,Ye)}}function eu(C,j,se,le,ie,Ne){C.onBeforeRender(g,j,se,le,ie,Ne),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(g,j,se,le,C,Ne),ie.transparent===!0&&ie.side===it&&ie.forceSinglePass===!1?(ie.side=$t,ie.needsUpdate=!0,g.renderBufferDirect(se,j,le,ie,C,Ne),ie.side=Ni,ie.needsUpdate=!0,g.renderBufferDirect(se,j,le,ie,C,Ne),ie.side=it):g.renderBufferDirect(se,j,le,ie,C,Ne),C.onAfterRender(g,j,se,le,ie,Ne)}function to(C,j,se){j.isScene!==!0&&(j=ue);let le=ae.get(C),ie=m.state.lights,Ne=m.state.shadowsArray,Ge=ie.state.version,We=Se.getParameters(C,ie.state,Ne,j,se),qe=Se.getProgramCacheKey(We),je=le.programs;le.environment=C.isMeshStandardMaterial?j.environment:null,le.fog=j.fog,le.envMap=(C.isMeshStandardMaterial?q:b).get(C.envMap||le.environment),je===void 0&&(C.addEventListener("dispose",be),je=new Map,le.programs=je);let Ye=je.get(qe);if(Ye!==void 0){if(le.currentProgram===Ye&&le.lightsStateVersion===Ge)return nu(C,We),Ye}else We.uniforms=Se.getUniforms(C),C.onBuild(se,We,g),C.onBeforeCompile(We,g),Ye=Se.acquireProgram(We,qe),je.set(qe,Ye),le.uniforms=We.uniforms;let Ze=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=Le.uniform),nu(C,We),le.needsLights=qd(C),le.lightsStateVersion=Ge,le.needsLights&&(Ze.ambientLightColor.value=ie.state.ambient,Ze.lightProbe.value=ie.state.probe,Ze.directionalLights.value=ie.state.directional,Ze.directionalLightShadows.value=ie.state.directionalShadow,Ze.spotLights.value=ie.state.spot,Ze.spotLightShadows.value=ie.state.spotShadow,Ze.rectAreaLights.value=ie.state.rectArea,Ze.ltc_1.value=ie.state.rectAreaLTC1,Ze.ltc_2.value=ie.state.rectAreaLTC2,Ze.pointLights.value=ie.state.point,Ze.pointLightShadows.value=ie.state.pointShadow,Ze.hemisphereLights.value=ie.state.hemi,Ze.directionalShadowMap.value=ie.state.directionalShadowMap,Ze.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ze.spotShadowMap.value=ie.state.spotShadowMap,Ze.spotLightMatrix.value=ie.state.spotLightMatrix,Ze.spotLightMap.value=ie.state.spotLightMap,Ze.pointShadowMap.value=ie.state.pointShadowMap,Ze.pointShadowMatrix.value=ie.state.pointShadowMatrix),le.currentProgram=Ye,le.uniformsList=null,Ye}function tu(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=Xs.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function nu(C,j){let se=ae.get(C);se.outputColorSpace=j.outputColorSpace,se.batching=j.batching,se.instancing=j.instancing,se.instancingColor=j.instancingColor,se.skinning=j.skinning,se.morphTargets=j.morphTargets,se.morphNormals=j.morphNormals,se.morphColors=j.morphColors,se.morphTargetsCount=j.morphTargetsCount,se.numClippingPlanes=j.numClippingPlanes,se.numIntersection=j.numClipIntersection,se.vertexAlphas=j.vertexAlphas,se.vertexTangents=j.vertexTangents,se.toneMapping=j.toneMapping}function Gd(C,j,se,le,ie){j.isScene!==!0&&(j=ue),E.resetTextureUnits();let Ne=j.fog,Ge=le.isMeshStandardMaterial?j.environment:null,We=R===null?g.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pn,qe=(le.isMeshStandardMaterial?q:b).get(le.envMap||Ge),je=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ye=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ze=!!se.morphAttributes.position,bt=!!se.morphAttributes.normal,ln=!!se.morphAttributes.color,Ft=Hn;le.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=g.toneMapping);let Qn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,xt=Qn!==void 0?Qn.length:0,et=ae.get(le),Ba=m.state.lights;if(z===!0&&(P===!0||C!==Z)){let vn=C===Z&&le.id===I;Le.setState(le,C,vn)}let _t=!1;le.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Ba.state.version||et.outputColorSpace!==We||ie.isBatchedMesh&&et.batching===!1||!ie.isBatchedMesh&&et.batching===!0||ie.isInstancedMesh&&et.instancing===!1||!ie.isInstancedMesh&&et.instancing===!0||ie.isSkinnedMesh&&et.skinning===!1||!ie.isSkinnedMesh&&et.skinning===!0||ie.isInstancedMesh&&et.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&et.instancingColor===!1&&ie.instanceColor!==null||et.envMap!==qe||le.fog===!0&&et.fog!==Ne||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Le.numPlanes||et.numIntersection!==Le.numIntersection)||et.vertexAlphas!==je||et.vertexTangents!==Ye||et.morphTargets!==Ze||et.morphNormals!==bt||et.morphColors!==ln||et.toneMapping!==Ft||$.isWebGL2===!0&&et.morphTargetsCount!==xt)&&(_t=!0):(_t=!0,et.__version=le.version);let Yi=et.currentProgram;_t===!0&&(Yi=to(le,j,ie));let iu=!1,dr=!1,ka=!1,Xt=Yi.getUniforms(),Zi=et.uniforms;if(k.useProgram(Yi.program)&&(iu=!0,dr=!0,ka=!0),le.id!==I&&(I=le.id,dr=!0),iu||Z!==C){Xt.setValue(w,"projectionMatrix",C.projectionMatrix),Xt.setValue(w,"viewMatrix",C.matrixWorldInverse);let vn=Xt.map.cameraPosition;vn!==void 0&&vn.setValue(w,G.setFromMatrixPosition(C.matrixWorld)),$.logarithmicDepthBuffer&&Xt.setValue(w,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Xt.setValue(w,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,dr=!0,ka=!0)}if(ie.isSkinnedMesh){Xt.setOptional(w,ie,"bindMatrix"),Xt.setOptional(w,ie,"bindMatrixInverse");let vn=ie.skeleton;vn&&($.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),Xt.setValue(w,"boneTexture",vn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ie.isBatchedMesh&&(Xt.setOptional(w,ie,"batchingTexture"),Xt.setValue(w,"batchingTexture",ie._matricesTexture,E));let Ha=se.morphAttributes;if((Ha.position!==void 0||Ha.normal!==void 0||Ha.color!==void 0&&$.isWebGL2===!0)&&Ae.update(ie,se,Yi),(dr||et.receiveShadow!==ie.receiveShadow)&&(et.receiveShadow=ie.receiveShadow,Xt.setValue(w,"receiveShadow",ie.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Zi.envMap.value=qe,Zi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),dr&&(Xt.setValue(w,"toneMappingExposure",g.toneMappingExposure),et.needsLights&&Wd(Zi,ka),Ne&&le.fog===!0&&we.refreshFogUniforms(Zi,Ne),we.refreshMaterialUniforms(Zi,le,te,V,O),Xs.upload(w,tu(et),Zi,E)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Xs.upload(w,tu(et),Zi,E),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Xt.setValue(w,"center",ie.center),Xt.setValue(w,"modelViewMatrix",ie.modelViewMatrix),Xt.setValue(w,"normalMatrix",ie.normalMatrix),Xt.setValue(w,"modelMatrix",ie.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let vn=le.uniformsGroups;for(let Va=0,Xd=vn.length;Va<Xd;Va++)if($.isWebGL2){let su=vn[Va];Te.update(su,Yi),Te.bind(su,Yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yi}function Wd(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function qd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,j,se){ae.get(C.texture).__webglTexture=j,ae.get(C.depthTexture).__webglTexture=se;let le=ae.get(C);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=se===void 0,le.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,j){let se=ae.get(C);se.__webglFramebuffer=j,se.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,se=0){R=C,T=j,S=se;let le=!0,ie=null,Ne=!1,Ge=!1;if(C){let qe=ae.get(C);qe.__useDefaultFramebuffer!==void 0?(k.bindFramebuffer(w.FRAMEBUFFER,null),le=!1):qe.__webglFramebuffer===void 0?E.setupRenderTarget(C):qe.__hasExternalTextures&&E.rebindTextures(C,ae.get(C.texture).__webglTexture,ae.get(C.depthTexture).__webglTexture);let je=C.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ge=!0);let Ye=ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[j])?ie=Ye[j][se]:ie=Ye[j],Ne=!0):$.isWebGL2&&C.samples>0&&E.useMultisampledRTT(C)===!1?ie=ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?ie=Ye[se]:ie=Ye,M.copy(C.viewport),A.copy(C.scissor),F=C.scissorTest}else M.copy(re).multiplyScalar(te).floor(),A.copy(oe).multiplyScalar(te).floor(),F=he;if(k.bindFramebuffer(w.FRAMEBUFFER,ie)&&$.drawBuffers&&le&&k.drawBuffers(C,ie),k.viewport(M),k.scissor(A),k.setScissorTest(F),Ne){let qe=ae.get(C.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+j,qe.__webglTexture,se)}else if(Ge){let qe=ae.get(C.texture),je=j||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,qe.__webglTexture,se||0,je)}I=-1},this.readRenderTargetPixels=function(C,j,se,le,ie,Ne,Ge){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(We=We[Ge]),We){k.bindFramebuffer(w.FRAMEBUFFER,We);try{let qe=C.texture,je=qe.format,Ye=qe.type;if(je!==Rn&&xe.convert(je)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ze=Ye===Cn&&(H.has("EXT_color_buffer_half_float")||$.isWebGL2&&H.has("EXT_color_buffer_float"));if(Ye!==Di&&xe.convert(Ye)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===li&&($.isWebGL2||H.has("OES_texture_float")||H.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-le&&se>=0&&se<=C.height-ie&&w.readPixels(j,se,le,ie,xe.convert(je),xe.convert(Ye),Ne)}finally{let qe=R!==null?ae.get(R).__webglFramebuffer:null;k.bindFramebuffer(w.FRAMEBUFFER,qe)}}},this.copyFramebufferToTexture=function(C,j,se=0){let le=Math.pow(2,-se),ie=Math.floor(j.image.width*le),Ne=Math.floor(j.image.height*le);E.setTexture2D(j,0),w.copyTexSubImage2D(w.TEXTURE_2D,se,0,0,C.x,C.y,ie,Ne),k.unbindTexture()},this.copyTextureToTexture=function(C,j,se,le=0){let ie=j.image.width,Ne=j.image.height,Ge=xe.convert(se.format),We=xe.convert(se.type);E.setTexture2D(se,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,se.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,se.unpackAlignment),j.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,le,C.x,C.y,ie,Ne,Ge,We,j.image.data):j.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,le,C.x,C.y,j.mipmaps[0].width,j.mipmaps[0].height,Ge,j.mipmaps[0].data):w.texSubImage2D(w.TEXTURE_2D,le,C.x,C.y,Ge,We,j.image),le===0&&se.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),k.unbindTexture()},this.copyTextureToTexture3D=function(C,j,se,le,ie=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ne=C.max.x-C.min.x+1,Ge=C.max.y-C.min.y+1,We=C.max.z-C.min.z+1,qe=xe.convert(le.format),je=xe.convert(le.type),Ye;if(le.isData3DTexture)E.setTexture3D(le,0),Ye=w.TEXTURE_3D;else if(le.isDataArrayTexture||le.isCompressedArrayTexture)E.setTexture2DArray(le,0),Ye=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,le.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,le.unpackAlignment);let Ze=w.getParameter(w.UNPACK_ROW_LENGTH),bt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),ln=w.getParameter(w.UNPACK_SKIP_PIXELS),Ft=w.getParameter(w.UNPACK_SKIP_ROWS),Qn=w.getParameter(w.UNPACK_SKIP_IMAGES),xt=se.isCompressedTexture?se.mipmaps[ie]:se.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,xt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,xt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,C.min.x),w.pixelStorei(w.UNPACK_SKIP_ROWS,C.min.y),w.pixelStorei(w.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?w.texSubImage3D(Ye,ie,j.x,j.y,j.z,Ne,Ge,We,qe,je,xt.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),w.compressedTexSubImage3D(Ye,ie,j.x,j.y,j.z,Ne,Ge,We,qe,xt.data)):w.texSubImage3D(Ye,ie,j.x,j.y,j.z,Ne,Ge,We,qe,je,xt),w.pixelStorei(w.UNPACK_ROW_LENGTH,Ze),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,bt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,ln),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ft),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Qn),ie===0&&le.generateMipmaps&&w.generateMipmap(Ye),k.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?E.setTextureCube(C,0):C.isData3DTexture?E.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?E.setTexture2DArray(C,0):E.setTexture2D(C,0),k.unbindTexture()},this.resetState=function(){T=0,S=0,R=null,k.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===pc?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===la?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Rt?is:jh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===is?Rt:Pn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Hl=class extends os{};Hl.prototype.isWebGL1Renderer=!0;var Gn=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Bi=class extends Lt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Vt,u=Vt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gt=class extends Gt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new dt,Rh=new dt,Eo=[],Ch=new hi,$x=new dt,yr=new He,_r=new fi,Qs=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gt(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),Ch.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Os),_r.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),Rh.multiplyMatrices(i,Os),yr.matrixWorld=Rh,yr.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=class extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ph=new U,Lh=new U,Ih=new dt,xl=new Js,So=new fi,Gl=class extends hn{constructor(e=new Ke,t=new Vl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ph.fromBufferAttribute(t,s-1),Lh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ph.distanceTo(Lh);e.setAttribute("lineDistance",new Ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;Ih.copy(s).invert(),xl.copy(e.ray).applyMatrix4(Ih);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new U,u=new U,h=new U,f=new U,p=this.isLineSegments?2:1,v=i.index,m=i.attributes.position;if(v!==null){let d=Math.max(0,a.start),_=Math.min(v.count,a.start+a.count);for(let g=d,x=_-1;g<x;g+=p){let T=v.getX(g),S=v.getX(g+1);if(c.fromBufferAttribute(m,T),u.fromBufferAttribute(m,S),xl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let I=e.ray.origin.distanceTo(f);I<e.near||I>e.far||t.push({distance:I,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let g=d,x=_-1;g<x;g+=p){if(c.fromBufferAttribute(m,g),u.fromBufferAttribute(m,g+1),xl.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(f);S<e.near||S>e.far||t.push({distance:S,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Dh=new U,Uh=new U,er=class extends Gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Dh.fromBufferAttribute(t,s),Uh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dh.distanceTo(Uh);e.setAttribute("lineDistance",new Ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wl=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nh=new dt,ql=new Js,To=new fi,Ao=new U,di=class extends hn{constructor(e=new Ke,t=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Nh.copy(s).invert(),ql.copy(e.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,y=p;v<y;v++){let m=c.getX(v);Ao.fromBufferAttribute(h,m),Fh(Ao,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,y=p;v<y;v++)Ao.fromBufferAttribute(h,v),Fh(Ao,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fh(n,e,t,i,s,r,a){let o=ql.distanceSqToPoint(n);if(o<t){let l=new U;ql.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Jo=class extends Lt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:Mt,this.magFilter=r!==void 0?r:Mt,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var en=class extends Lt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new U,s=[],r=[],a=[],o=new U,l=new dt;for(let p=0;p<=e;p++){let v=p/e;s[p]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(zt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends yn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new _e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Ir{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ro=new U,yl=new vc,_l=new vc,Ml=new vc,pi=class extends yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new U){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ro.subVectors(s[0],s[1]).add(s[0]),c=Ro);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ro.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),v<1e-4&&(v=y),m<1e-4&&(m=y),yl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,y,m),_l.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,y,m),Ml.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,y,m)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),_l.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ml.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(yl.calc(l),_l.calc(l),Ml.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Jx(n,e){let t=1-n;return t*t*e}function Kx(n,e){return 2*(1-n)*n*e}function jx(n,e){return n*n*e}function Er(n,e,t,i){return Jx(n,e)+Kx(n,t)+jx(n,i)}function Qx(n,e){let t=1-n;return t*t*t*e}function e1(n,e){let t=1-n;return 3*t*t*n*e}function t1(n,e){return 3*(1-n)*n*n*e}function n1(n,e){return n*n*n*e}function Sr(n,e,t,i,s){return Qx(n,e)+e1(n,t)+t1(n,i)+n1(n,s)}var Ko=class extends yn{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends yn{constructor(e=new U,t=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Sr(e,s.x,r.x,a.x,o.x),Sr(e,s.y,r.y,a.y,o.y),Sr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends yn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends yn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends yn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends yn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Oh(o,l.x,c.x,u.x,h.x),Oh(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},na=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:pi,CubicBezierCurve:Ko,CubicBezierCurve3:Yl,EllipseCurve:Ir,LineCurve:jo,LineCurve3:Zl,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:ea,SplineCurve:ta}),$l=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new na[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new na[s.type]().fromJSON(s))}return this}},ki=class extends $l{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new jo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Qo(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ko(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ta(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ir(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jl=class n extends Ke{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new U,f=new _e,p=new U,v=new U,y=new U,m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let _=0;_<=t;_++){let g=i+_*u*s,x=Math.sin(g),T=Math.cos(g);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*T,a.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),o.push(f.x,f.y);let R=l[3*S+0]*x,I=l[3*S+1],Z=l[3*S+0]*T;c.push(R,I,Z)}}for(let _=0;_<t;_++)for(let g=0;g<e.length-1;g++){let x=g+_*e.length,T=x,S=x+e.length,R=x+e.length+1,I=x+1;r.push(T,S,I),r.push(R,I,S)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ia=class n extends Jl{constructor(e=1,t=1,i=4,s=8){let r=new ki;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}};var Ln=class n extends Ke{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],v=0,y=[],m=i/2,d=0;_(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(p,2));function _(){let x=new U,T=new U,S=0,R=(t-e)/i;for(let I=0;I<=r;I++){let Z=[],M=I/r,A=M*(t-e)+e;for(let F=0;F<=s;F++){let J=F/s,L=J*l+o,B=Math.sin(L),V=Math.cos(L);T.x=A*B,T.y=-M*i+m,T.z=A*V,h.push(T.x,T.y,T.z),x.set(B,R,V).normalize(),f.push(x.x,x.y,x.z),p.push(J,1-M),Z.push(v++)}y.push(Z)}for(let I=0;I<s;I++)for(let Z=0;Z<r;Z++){let M=y[Z][I],A=y[Z+1][I],F=y[Z+1][I+1],J=y[Z][I+1];u.push(M,A,J),u.push(A,F,J),S+=6}c.addGroup(d,S,0),d+=S}function g(x){let T=v,S=new _e,R=new U,I=0,Z=x===!0?e:t,M=x===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),v++;let A=v;for(let F=0;F<=s;F++){let L=F/s*l+o,B=Math.cos(L),V=Math.sin(L);R.x=Z*V,R.y=m*M,R.z=Z*B,h.push(R.x,R.y,R.z),f.push(0,M,0),S.x=B*.5+.5,S.y=V*.5*M+.5,p.push(S.x,S.y),v++}for(let F=0;F<s;F++){let J=T+F,L=A+F;x===!0?u.push(L,L+1,J):u.push(L+1,L,J),I+=3}c.addGroup(d,I,x===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kl=class n extends Ke{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let g=new U,x=new U,T=new U;for(let S=0;S<t.length;S+=3)p(t[S+0],g),p(t[S+1],x),p(t[S+2],T),l(g,x,T,_)}function l(_,g,x,T){let S=T+1,R=[];for(let I=0;I<=S;I++){R[I]=[];let Z=_.clone().lerp(x,I/S),M=g.clone().lerp(x,I/S),A=S-I;for(let F=0;F<=A;F++)F===0&&I===S?R[I][F]=Z:R[I][F]=Z.clone().lerp(M,F/A)}for(let I=0;I<S;I++)for(let Z=0;Z<2*(S-I)-1;Z++){let M=Math.floor(Z/2);Z%2===0?(f(R[I][M+1]),f(R[I+1][M]),f(R[I][M])):(f(R[I][M+1]),f(R[I+1][M+1]),f(R[I+1][M]))}}function c(_){let g=new U;for(let x=0;x<r.length;x+=3)g.x=r[x+0],g.y=r[x+1],g.z=r[x+2],g.normalize().multiplyScalar(_),r[x+0]=g.x,r[x+1]=g.y,r[x+2]=g.z}function u(){let _=new U;for(let g=0;g<r.length;g+=3){_.x=r[g+0],_.y=r[g+1],_.z=r[g+2];let x=m(_)/2/Math.PI+.5,T=d(_)/Math.PI+.5;a.push(x,1-T)}v(),h()}function h(){for(let _=0;_<a.length;_+=6){let g=a[_+0],x=a[_+2],T=a[_+4],S=Math.max(g,x,T),R=Math.min(g,x,T);S>.9&&R<.1&&(g<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,g){let x=_*3;g.x=e[x+0],g.y=e[x+1],g.z=e[x+2]}function v(){let _=new U,g=new U,x=new U,T=new U,S=new _e,R=new _e,I=new _e;for(let Z=0,M=0;Z<r.length;Z+=9,M+=6){_.set(r[Z+0],r[Z+1],r[Z+2]),g.set(r[Z+3],r[Z+4],r[Z+5]),x.set(r[Z+6],r[Z+7],r[Z+8]),S.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),T.copy(_).add(g).add(x).divideScalar(3);let A=m(T);y(S,M+0,_,A),y(R,M+2,g,A),y(I,M+4,x,A)}}function y(_,g,x,T){T<0&&_.x===1&&(a[g]=_.x-1),x.x===0&&x.z===0&&(a[g]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var mi=class extends ki{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ki().fromJSON(s))}return this}},i1={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=hf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,p;if(i&&(r=l1(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let v=t;v<s;v+=t)h=n[v],f=n[v+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);p=Math.max(c-o,u-l),p=p!==0?32767/p:0}return Dr(r,a,t,o,l,p,0),a}};function hf(n,e,t,i,s){let r,a;if(s===y1(n,e,t,i)>0)for(r=e;r<t;r+=i)a=zh(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=zh(r,n[r],n[r+1],a);return a&&ua(a,a.next)&&(Nr(a),a=a.next),a}function as(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ua(t,t.next)||yt(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Dr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&d1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?r1(n,i,s,r):s1(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Nr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=o1(as(n),e,t),Dr(n,e,t,i,s,r,2)):a===2&&a1(n,e,t,i,s,r):Dr(as(n),e,t,i,s,r,1);break}}}function s1(n){let e=n.prev,t=n,i=n.next;if(yt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=p&&Vs(s,o,r,l,a,c,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function r1(n,e,t,i){let s=n.prev,r=n,a=n.next;if(yt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=o<l?o<c?o:c:l<c?l:c,v=u<h?u<f?u:f:h<f?h:f,y=o>l?o>c?o:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,d=jl(p,v,e,t,i),_=jl(y,m,e,t,i),g=n.prevZ,x=n.nextZ;for(;g&&g.z>=d&&x&&x.z<=_;){if(g.x>=p&&g.x<=y&&g.y>=v&&g.y<=m&&g!==s&&g!==a&&Vs(o,u,l,h,c,f,g.x,g.y)&&yt(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=p&&x.x<=y&&x.y>=v&&x.y<=m&&x!==s&&x!==a&&Vs(o,u,l,h,c,f,x.x,x.y)&&yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=d;){if(g.x>=p&&g.x<=y&&g.y>=v&&g.y<=m&&g!==s&&g!==a&&Vs(o,u,l,h,c,f,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=y&&x.y>=v&&x.y<=m&&x!==s&&x!==a&&Vs(o,u,l,h,c,f,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function o1(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!ua(s,r)&&ff(s,i,i.next,r)&&Ur(s,r)&&Ur(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Nr(i),Nr(i.next),i=n=r),i=i.next}while(i!==n);return as(i)}function a1(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g1(a,o)){let l=df(a,o);a=as(a,a.next),l=as(l,l.next),Dr(a,e,t,i,s,r,0),Dr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function l1(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=hf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(m1(c));for(s.sort(c1),r=0;r<s.length;r++)t=u1(s[r],t);return t}function c1(n,e){return n.x-e.x}function u1(n,e){let t=h1(n,e);if(!t)return e;let i=df(t,n);return as(i,i.next),as(t,t.next)}function h1(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Vs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Ur(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&f1(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function f1(n,e){return yt(n.prev,n,e.prev)<0&&yt(e.next,n,n.next)<0}function d1(n,e,t,i){let s=n;do s.z===0&&(s.z=jl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,p1(s)}function p1(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function jl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function m1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Vs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function g1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!v1(n,e)&&(Ur(n,e)&&Ur(e,n)&&x1(n,e)&&(yt(n.prev,n,e.prev)||yt(n,e.prev,e))||ua(n,e)&&yt(n.prev,n,n.next)>0&&yt(e.prev,e,e.next)>0)}function yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ua(n,e){return n.x===e.x&&n.y===e.y}function ff(n,e,t,i){let s=Po(yt(n,e,t)),r=Po(yt(n,e,i)),a=Po(yt(t,i,n)),o=Po(yt(t,i,e));return!!(s!==r&&a!==o||s===0&&Co(n,t,e)||r===0&&Co(n,i,e)||a===0&&Co(t,n,i)||o===0&&Co(t,e,i))}function Co(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Po(n){return n>0?1:n<0?-1:0}function v1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ff(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ur(n,e){return yt(n.prev,n,n.next)<0?yt(n,e,n.next)>=0&&yt(n,n.prev,e)>=0:yt(n,e,n.prev)<0||yt(n,n.next,e)<0}function x1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function df(n,e){let t=new Ql(n.i,n.x,n.y),i=new Ql(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zh(n,e,t,i){let s=new Ql(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ql(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y1(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ui=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Bh(e),kh(i,e);let a=e.length;t.forEach(Bh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,kh(i,t[l]);let o=i1.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var tr=class n extends Ke{constructor(e=new mi([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:_1,g,x=!1,T,S,R,I;d&&(g=d.getSpacedPoints(u),x=!0,f=!1,T=d.computeFrenetFrames(u,!1),S=new U,R=new U,I=new U),f||(m=0,p=0,v=0,y=0);let Z=o.extractPoints(c),M=Z.shape,A=Z.holes;if(!Ui.isClockWise(M)){M=M.reverse();for(let w=0,Y=A.length;w<Y;w++){let H=A[w];Ui.isClockWise(H)&&(A[w]=H.reverse())}}let J=Ui.triangulateShape(M,A),L=M;for(let w=0,Y=A.length;w<Y;w++){let H=A[w];M=M.concat(H)}function B(w,Y,H){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),w.clone().addScaledVector(Y,H)}let V=M.length,te=J.length;function K(w,Y,H){let $,k,fe,ae=w.x-Y.x,E=w.y-Y.y,b=H.x-w.x,q=H.y-w.y,pe=ae*ae+E*E,de=ae*q-E*b;if(Math.abs(de)>Number.EPSILON){let ce=Math.sqrt(pe),Se=Math.sqrt(b*b+q*q),we=Y.x-E/ce,Pe=Y.y+ae/ce,ze=H.x-q/Se,Le=H.y+b/Se,X=((ze-we)*q-(Le-Pe)*b)/(ae*q-E*b);$=we+ae*X-w.x,k=Pe+E*X-w.y;let ve=$*$+k*k;if(ve<=2)return new _e($,k);fe=Math.sqrt(ve/2)}else{let ce=!1;ae>Number.EPSILON?b>Number.EPSILON&&(ce=!0):ae<-Number.EPSILON?b<-Number.EPSILON&&(ce=!0):Math.sign(E)===Math.sign(q)&&(ce=!0),ce?($=-E,k=ae,fe=Math.sqrt(pe)):($=ae,k=E,fe=Math.sqrt(pe/2))}return new _e($/fe,k/fe)}let ee=[];for(let w=0,Y=L.length,H=Y-1,$=w+1;w<Y;w++,H++,$++)H===Y&&(H=0),$===Y&&($=0),ee[w]=K(L[w],L[H],L[$]);let re=[],oe,he=ee.concat();for(let w=0,Y=A.length;w<Y;w++){let H=A[w];oe=[];for(let $=0,k=H.length,fe=k-1,ae=$+1;$<k;$++,fe++,ae++)fe===k&&(fe=0),ae===k&&(ae=0),oe[$]=K(H[$],H[fe],H[ae]);re.push(oe),he=he.concat(oe)}for(let w=0;w<m;w++){let Y=w/m,H=p*Math.cos(Y*Math.PI/2),$=v*Math.sin(Y*Math.PI/2)+y;for(let k=0,fe=L.length;k<fe;k++){let ae=B(L[k],ee[k],$);N(ae.x,ae.y,-H)}for(let k=0,fe=A.length;k<fe;k++){let ae=A[k];oe=re[k];for(let E=0,b=ae.length;E<b;E++){let q=B(ae[E],oe[E],$);N(q.x,q.y,-H)}}}let ye=v+y;for(let w=0;w<V;w++){let Y=f?B(M[w],he[w],ye):M[w];x?(R.copy(T.normals[0]).multiplyScalar(Y.x),S.copy(T.binormals[0]).multiplyScalar(Y.y),I.copy(g[0]).add(R).add(S),N(I.x,I.y,I.z)):N(Y.x,Y.y,0)}for(let w=1;w<=u;w++)for(let Y=0;Y<V;Y++){let H=f?B(M[Y],he[Y],ye):M[Y];x?(R.copy(T.normals[w]).multiplyScalar(H.x),S.copy(T.binormals[w]).multiplyScalar(H.y),I.copy(g[w]).add(R).add(S),N(I.x,I.y,I.z)):N(H.x,H.y,h/u*w)}for(let w=m-1;w>=0;w--){let Y=w/m,H=p*Math.cos(Y*Math.PI/2),$=v*Math.sin(Y*Math.PI/2)+y;for(let k=0,fe=L.length;k<fe;k++){let ae=B(L[k],ee[k],$);N(ae.x,ae.y,h+H)}for(let k=0,fe=A.length;k<fe;k++){let ae=A[k];oe=re[k];for(let E=0,b=ae.length;E<b;E++){let q=B(ae[E],oe[E],$);x?N(q.x,q.y+g[u-1].y,g[u-1].x+H):N(q.x,q.y,h+H)}}}z(),P();function z(){let w=s.length/3;if(f){let Y=0,H=V*Y;for(let $=0;$<te;$++){let k=J[$];W(k[2]+H,k[1]+H,k[0]+H)}Y=u+m*2,H=V*Y;for(let $=0;$<te;$++){let k=J[$];W(k[0]+H,k[1]+H,k[2]+H)}}else{for(let Y=0;Y<te;Y++){let H=J[Y];W(H[2],H[1],H[0])}for(let Y=0;Y<te;Y++){let H=J[Y];W(H[0]+V*u,H[1]+V*u,H[2]+V*u)}}i.addGroup(w,s.length/3-w,0)}function P(){let w=s.length/3,Y=0;O(L,Y),Y+=L.length;for(let H=0,$=A.length;H<$;H++){let k=A[H];O(k,Y),Y+=k.length}i.addGroup(w,s.length/3-w,1)}function O(w,Y){let H=w.length;for(;--H>=0;){let $=H,k=H-1;k<0&&(k=w.length-1);for(let fe=0,ae=u+m*2;fe<ae;fe++){let E=V*fe,b=V*(fe+1),q=Y+$+E,pe=Y+k+E,de=Y+k+b,ce=Y+$+b;G(q,pe,de,ce)}}}function N(w,Y,H){l.push(w),l.push(Y),l.push(H)}function W(w,Y,H){ue(w),ue(Y),ue(H);let $=s.length/3,k=_.generateTopUV(i,s,$-3,$-2,$-1);ne(k[0]),ne(k[1]),ne(k[2])}function G(w,Y,H,$){ue(w),ue(Y),ue($),ue(Y),ue(H),ue($);let k=s.length/3,fe=_.generateSideWallUV(i,s,k-6,k-3,k-2,k-1);ne(fe[0]),ne(fe[1]),ne(fe[3]),ne(fe[1]),ne(fe[2]),ne(fe[3])}function ue(w){s.push(l[w*3+0]),s.push(l[w*3+1]),s.push(l[w*3+2])}function ne(w){r.push(w.x),r.push(w.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return M1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new na[s.type]().fromJSON(s)),new n(i,e.options)}},_1={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],v=e[s*3+2],y=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-h),new _e(f,1-v),new _e(y,1-d)]:[new _e(o,1-l),new _e(u,1-h),new _e(p,1-v),new _e(m,1-d)]}};function M1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sa=class n extends Kl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ra=class n extends Ke{constructor(e=new mi([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),p=f.shape,v=f.holes;Ui.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=v.length;m<d;m++){let _=v[m];Ui.isClockWise(_)===!0&&(v[m]=_.reverse())}let y=Ui.triangulateShape(p,v);for(let m=0,d=v.length;m<d;m++){let _=v[m];p=p.concat(_)}for(let m=0,d=p.length;m<d;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,d=y.length;m<d;m++){let _=y[m],g=_[0]+h,x=_[1]+h,T=_[2]+h;i.push(g,x,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return b1(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function b1(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Wn=class n extends Ke{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new U,f=new U,p=[],v=[],y=[],m=[];for(let d=0;d<=i;d++){let _=[],g=d/i,x=0;d===0&&a===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let S=T/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+g*o),h.y=e*Math.cos(a+g*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+g*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(S+x,1-g),_.push(c++)}u.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){let g=u[d][_+1],x=u[d][_],T=u[d+1][_],S=u[d+1][_+1];(d!==0||a>0)&&p.push(g,x,S),(d!==i-1||l<Math.PI)&&p.push(x,T,S)}this.setIndex(p),this.setAttribute("position",new Ee(v,3)),this.setAttribute("normal",new Ee(y,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nr=class n extends Ke{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new U,h=new U,f=new U;for(let p=0;p<=i;p++)for(let v=0;v<=s;v++){let y=v/s*r,m=p/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=s;v++){let y=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,d=(s+1)*(p-1)+v,_=(s+1)*p+v;a.push(y,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qn=class n extends Ke{constructor(e=new ea(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new _e,u=new U,h=[],f=[],p=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(p,2));function y(){for(let g=0;g<t;g++)m(g);m(r===!1?t:0),_(),d()}function m(g){u=e.getPointAt(g/t,u);let x=a.normals[g],T=a.binormals[g];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,I=Math.sin(R),Z=-Math.cos(R);l.x=Z*x.x+I*T.x,l.y=Z*x.y+I*T.y,l.z=Z*x.z+I*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let g=1;g<=t;g++)for(let x=1;x<=s;x++){let T=(s+1)*(g-1)+(x-1),S=(s+1)*g+(x-1),R=(s+1)*g+x,I=(s+1)*(g-1)+x;v.push(T,S,I),v.push(S,R,I)}}function _(){for(let g=0;g<=t;g++)for(let x=0;x<=s;x++)c.x=g/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new na[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Lo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function w1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ir=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ec=class extends ir{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:r=e,o=2*t-i;break;case zu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:a=e,l=2*i-t;break;case zu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-t)/(s-t),y=v*v,m=y*v,d=-f*m+2*f*y-f*v,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*v+1,g=(-1-p)*m+(1.5+p)*y+.5*v,x=p*m-p*y;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+_*a[c+T]+g*a[l+T]+x*a[h+T];return r}},tc=class extends ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},nc=class extends ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&w1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,p=h+i;for(let v=0;v!==i;++v){let y=t[h+v];if(y!==t[f+v]||y!==t[p+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Uo;var ls=class extends In{};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Do;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends In{};ic.prototype.ValueTypeName="color";var sc=class extends In{};sc.prototype.ValueTypeName="number";var rc=class extends ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)kt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fr=class extends In{InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.DefaultInterpolation=Uo;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends In{};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Do;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends In{};oc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}},E1=new ac,lc=class{constructor(e){this.manager=e!==void 0?e:E1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wt=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var xc="\\[\\]\\.:\\/",S1=new RegExp("["+xc+"]","g"),yc="[^"+xc+"]",T1="[^"+xc.replace("\\.","")+"]",A1=/((?:WC+[\/:])*)/.source.replace("WC",yc),R1=/(WCOD+)?/.source.replace("WCOD",T1),C1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),L1=new RegExp("^"+A1+R1+C1+P1+"$"),I1=["material","materials","bones","map"],cc=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(e){let t=L1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);I1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=cc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var oa=class{constructor(e,t,i=0,s=1/0){this.ray=new Js(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return uc(e,this,i,t),i.sort(Hh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)uc(e[s],this,i,t);return i.sort(Hh),i}};function Hh(n,e){return n.distance-e.distance}function uc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)uc(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"161"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="161");var D1=new Lr(-1,1,1,-1,0,1),_c=class extends Ke{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},U1=new _c,Xn=class{constructor(e){this._mesh=new He(U1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,D1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var rr=n=>new Be(n),N1=new U(.118,.262,-1).normalize(),Re={uTime:{value:0},uZoom:{value:0},uCam:{value:new U},uHillX:{value:5},uLow:{value:0},uRain:{value:0},uSnow:{value:0},uCloud:{value:0},uSun:{value:0},uDay:{value:0},uWarm:{value:0},uFrost:{value:0},uHeat:{value:0},uFlash:{value:0},uLit:{value:1},uPhase:{value:new _e(1,0)},uGreen:{value:new U(1,1,1)},uPtr:{value:new nt(0,0,0,0)},uShock:{value:new nt(0,0,-99,0)},uCalm:{value:0},uBlast:{value:[0,1,2,3].map(()=>new nt(0,0,-99,0))},uBlastOn:{value:0},uSpark:{value:new nt(0,0,-40,0)},cSpark:{value:new Be(1,.62,.3)},uAmb:{value:new Be(1,1,1)},cClk:{value:rr(8327705)},uNoise:{value:null},uMoon:{value:N1},cMoon:{value:rr(16771528)},cGlow:{value:rr(9413542)},cMist:{value:rr(4939880)},cZen:{value:rr(726300)},cInk:{value:rr(857369)}};function mf(){let e=new Uint8Array(262144),t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<e.length;r++)e[r]=i()*255;let s=new Bi(e,256,256);return s.wrapS=s.wrapT=Tr,s.magFilter=s.minFilter=Mt,s.needsUpdate=!0,s}var pf=`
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
`,_n=(n,e,t=Re.uHillX.value)=>{let i=(s,r,a)=>(a=Math.min(1,Math.max(0,(a-s)/(r-s))),a*a*(3-2*a));return .22*Math.sin(n*.35+1.3)*Math.cos(e*.3)+.1*Math.sin(n*.9+e*.7)+2.4*i(-14,-62,e)+4.3*Math.exp(-((n-t)**2/190+(e+42)**2/150))};function at(n){let e=!!n.transparent,t=n.blending===Qt,i=new st({...n,uniforms:{...n.uniforms||{}},vertexShader:pf+n.vertexShader,fragmentShader:pf+n.fragmentShader.replace(/}\s*$/," vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);"+(e?"":" gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);")+" }")});return e&&(i.blending=gi,i.blendSrc=ss,i.blendDst=t?fn:rs,i.blendSrcAlpha=us,i.blendDstAlpha=fn),Object.assign(i.uniforms,Re),i}var Dn=n=>()=>(n=n*16807%2147483647)/2147483647;function Or(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ke,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let v=0;v<p.count;++v)h.push(p.getX(v)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=gf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let y=0;y<a[u].length;++y)p.push(a[u][y][f]);let v=gf(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function gf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Gt(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let v=0;v<t;v++){let y=u.getComponent(f,v);o.setComponent(f+h,v,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Mc=(n,e,t)=>{let i=new Ke;return i.setAttribute("position",new Ee(n,3)),i.setAttribute("g",new Ee(e,4)),i.setIndex(t),i.computeVertexNormals(),i.toNonIndexed()};function zr(n,e,t,i,s=0,r=44){let a=[],o=[],l=[],c=n.length;return n.forEach(([h,f],p)=>{for(let v=0;v<=r;v++){let y=Math.PI/2+(v/r-.5)*Math.PI*2,m=i?0:.0035*Math.sin(y*7+f*1.3+t)+.0025*Math.sin(y*13-f*2.1);if(a.push(e+Math.cos(y)*(h+m)-s*(f-2.85),f,Math.sin(y)*(h+m)),o.push(f,(v/r-.5)*Math.PI*2*n[0][0],t,i),p<c-1&&v<r){let d=p*(r+1)+v;l.push(d,d+r+1,d+1,d+1,d+r+1,d+r+2)}}}),Mc(a,o,l)}function fs({L:n,h:e,d:t,x:i=0,y:s=0,z:r=0,up:a=0,seed:o=0,kind:l=0,n:c=1,b:u=.018,flare:h=0,roof:f=0,stand:p=!1}){let v=e/2,y=t/2,m=f?[[y,-v],[y,-v+.05],[0,v],[-y,-v+.05],[-y,-v]]:[[y,-v+u],[y,v-u],[y-u,v],[-y+u,v],[-y,v-u],[-y,-v+u],[-y+u,-v],[y-u,-v]],d=[],_=0,g=(x,T)=>{let S=x*n/2+Math.sign(x)*Math.pow(Math.abs(x),8)*h*T[1]/v,R=T[1]+a*Math.pow(Math.abs(x),2.6);return p?[i+T[1],s+S,r+T[0]]:[i+S,s+R,r+T[0]]};m.forEach((x,T)=>{let S=m[(T+1)%m.length],R=[],I=[],Z=[],M=Math.hypot(S[0]-x[0],S[1]-x[1]);for(let A=0;A<=c;A++){let F=A/c*2-1;if(R.push(...g(F,x),...g(F,S)),I.push(F*n/2,_,o,l,F*n/2,_+M,o,l),A<c){let J=A*2;p?Z.push(J,J+1,J+2,J+1,J+3,J+2):Z.push(J,J+2,J+1,J+1,J+2,J+3)}}_+=M,d.push(Mc(R,I,Z))});for(let x of[-1,1]){let T=[],S=[],R=[];m.forEach(I=>{T.push(...g(x,I)),S.push(I[0],I[1],o,l===3?3:5)});for(let I=1;I<m.length-1;I++)x>0!==p?R.push(0,I+1,I):R.push(0,I,I+1);d.push(Mc(T,S,R))}return d}function vf(){let n=[],e=[];for(let t=0;t<=22;t++){let i=t/22;e.push([.262-.05*i+.008*Math.sin(i*3.14),.2+i*5.2])}for(let t of[-1,1]){let i=t*2.15,s=t*.035;n.push(zr(e,i,t*3.7+9,0,s),zr([[.284,.24],[.29,.27],[.283,.98],[.274,1],[.256,1]],i,t+20,1,s),zr([[.292,.86],[.3,.865],[.3,.905],[.29,.91]],i,t+30,1,s)),n.push(zr([[.5,-.1],[.5,.06],[.47,.15],[.4,.22],[.31,.255],[.2,.26]],t*2.245,t+2,2),zr([[.215,5.3],[.3,5.33],[.315,5.36],[.315,5.41],[.29,5.44],[.1,5.44]],i,t+5,0,s));for(let r of[-1,1])n.push(...fs({L:.2,h:.075,d:.25,x:t*2.09+r*.31,y:4.735,seed:t*2+r*.7+40,flare:-r*0}),...fs({L:.17,h:.05,d:.24,x:t*2.09+r*.3,y:4.375,seed:t*3+r+50}))}return n.push(...fs({L:5.95,h:.3,d:.2,y:4.55,seed:1.3,n:4}),...fs({L:.72,h:.34,d:.17,y:5.07,seed:4.1,stand:!0})),n.push(...fs({L:6.5,h:.3,d:.38,y:5.59,up:.3,seed:6.6,n:36,flare:.07,b:.022}),...fs({L:7,h:.17,d:.5,y:5.83,up:.345,seed:8.2,n:36,flare:.06}),...fs({L:7.22,h:.2,d:.68,y:6.01,up:.36,seed:11,n:36,flare:.05,kind:3,roof:1})),Or(n)}function xf(){let n=t=>new U(t*2.02,4.2-.42*(1-t*t),.2),e=[];for(let t=0;t<3;t++){let i=[];for(let s=0;s<=110;s++){let r=s/55-1,a=r*31+t*2.0944,o=.046*(1.12-.35*Math.abs(r)),l=n(r);i.push(l.add(new U(0,Math.sin(a)*o,Math.cos(a)*o)))}e.push(new qn(new pi(i),220,.047,7))}return Or(e)}var ha=(()=>{let n=new Image,e=new Lt(n);return e.colorSpace=Pt,e.generateMipmaps=!0,n.onload=()=>{e.needsUpdate=!0},n.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADQCAAAAADdOTuRAAAOm0lEQVR4Xu1beXhURRKvOZKQSUgiSQiQcEREiAorK0YOAVkERAE/8AB1UURARAEVFPHCXeVSObxAREQQURAQZEVX5ZAgq4Qb5EgwQggRyEXIPZlJ+3VVv5n33rz35j0w/+w3vz8g87q7qqu7urq6uhoghBBCCOGvwg+M1a5u/VdR08BSxhgre7j+OIzlDBhbHlFfLFrWEYefEuuLw2ZiwLKvrCcOwwUDdrZz/XBwVUgc3A9a4mA3WbvyG6liWCOTTQhmGcAXPrInLDEwjahKaYysTYJpCSp+lPpy1nSnLA0RHBV0vXn1xMAt6B70WGLg1K4d2dt95vdKRVlz8WsV/z+8VevWqS1aJMTF1BZmbV9zRJ+nTbvIdrQtsNxjx3NycnKqeJWoLsuaUVVWVOSMaqycu41j8y2JBQBPSDrD6vJ3Z2SeErZID9mNrTKI/kOXmCZWWGUAQ60xqGtjmcNGSxzKRusw0JlkAIjJ6KDfqerymlp3rbu21n2xuLgo/7cTuqtPnwEkZ6QGcli/K/dUbmm51/SAGDCAxPVdoWTHzkPnClzxU29Hkuda1pgmbQIRT/VwUDXbKZqRF0y0uiR0J/qVyr3AFtXIaAQQOqZCjcfpwzfFAM6Epk2aNklOTm4aG2WDmrxjG74sNOi0bg/Cmsfba901FZWVTlfKjYuoXnUVczUIoOZd8Iz1mXm72soy2Bh0pALQ5pwVBuyf1mc27XcrHH7WZaA7yUfT191s3K3yQrfHW1vrri0/f2q/blWDwQtfohLcW1FaeL7g3MWyu7oBjPys2vqwqGD7gDF2fsU6Dw3W177iVmWMFVlzLrQRtnRhPwf8jTabcpll+jdfdMOlRi27xusQMIf1JMAkqm1r2KzVVd3c/MuyjvGRriY93yxjrHD79L7RmuSMFdjusDuGLaGG61ikKy4uLkbXk/L89NnKsgAmWgzim7dISUlulhDfKMqcjD4UvT5HbciVDJo/0jSlVUurZOX4ecgfRp1yFVlZXZo4nqBkoBzRyueN2JvC1Sr1Vc/BjOeMpt39695DeacLaqpsERGL+iLDrKmuhjExsbGxMTENGzZ0nR+zIUg/emdpSP7DQ71H5jDG3pY1Timhik/KCdpNHEOd4wqp5YU1T6Tj+ZgV8XFN5QZ8vmxIB9ACdHcxNXRypB5kdQdn93ACtKtFGqOwdAH/c02Yv+Zr1JGCtpY52FqJVfkqUviKCDyAPzaE+8g5thKHUymWORBs927n7fOF4nUkcrLdq0kBfcpqdWkc7l6EzfuL1i2JGhvqp/ag+HTmukvisA+bvy+1jRHUuCrFio9SAKC43yVw6IQES3yukE2cEb6I7rqZZS0dwBWqvdgrmHearhHUBbnXLwJAZJteD06d97lXiCBwaqIDgEaR4ztxAjKNx0XDqpIqJWE/tsZBolhufLXIJscEnqX+HtIjjvjeBhNkFVZeYYIwwf4xtXvX6R8DDXh7geOA7HteH7McnqRWPzgBhvymI0TVj1O4/t8iL677QNIvCdq203Y6mVc4kV7C/eN+fa5NiY+010aRE5V5sqqy4MyZnCxxIl87RN7t/HHBzCnHPdirC+2UAu+mvt6gGobUGqWIq5OCjtNQtHGe21QVDxKhhur26mkqCrbqRpICPaUmtIcYiEOPHy3RiZEhK6CKAhNoxX4YICiaPsZwJvw2FQDeV6uBYhNS43mqvUVm+AU2UEkSQPzDJccXjewgdTSpTMWhKk1fi2ZNwbKszlyBwBabEB8fGxsbGxfXICxdBCRKWSwpX8WujC/Rr54yS9XNAzfpnHlsuG0xdv4quOdo9uliyZbp4xhXUvsmdYXZ2prkXEEVizoAhB01ICvHGgdAnLqy+2otDmFrqWFxR17aU2U9dfE6ACTsUhW/p8EgbB1VKrmRCmfq05ShdCFuqdHLlbWlM4/MVIStGox0c/uLCJnjI1mQ92IeS47jxdULfy2qDI+MjE6MdtSU52f/Uiv6etsCeWzjcHuVCI1ezKcubG7iV7HxtKufWPEo1zuyzPpRTeeIY34p5ivpO14rp7Kq5xRbX4Nbxo/rL51fxpECaOsHwtZjMbnP5S+pXLy2u2nb2mR0jTIaqwSJatpvmLxy7xEtP+aKjpPXdjfoHcAIEtKwTgD85+SSkn1BmloPSFiJvnP9sdZ3ghVvBiO0YD6aZpkBhZoDD5KGsCJBeX0zuIgM6F/TsCJBKVKV7hFMwgqDkjpOVD9yc/k4zdfZ3y+fji6+YowFW41qWBki2AwAr9ajAJDsYTPqkz7AKwPrl34IIYQQQgghhBDC/zE0g4Ip0Vn9usQf+eJ8fQk+y4N+dPkYXQbW8rwCQGFxxthUHQ4JF/ZMjLkc8UTwjDEKfwUg+gJjF+ddRtYgv88lBIQeCXN5WekU4+iiEUTyJGPvatdKpWDVd+aj4Wr8V0igdy39CZUfCojSmsUzRGCXXn0pnrzSLEEVXGeJAcXAtPC2EPHeS+Mgrj8O6F9sJonMwfxLGiSbuNCknB9I8kfZ/HhPiDDuUkToSo2l7MN9LP/pgEhzZ8EA8+6sgrTUK24KXPzHty4VEdsF4rDFmLjmOfl6uv78eA+1reRhln6LVYQkDaMYjDXQDVGpb+Qz8fcDKiILSYK3rEsQfie2edkXIaUIzjyVCT1NlI8ZM9DCAOzZfp+hGSOmU3VlMZ4+/8O6BHijV/eYFJxLly7aC5SkKIQHxy1LkIK3Sj4rF5crBFinWnWj8Lv5AFj/9uKODSfvtG+BiisFtketpxQI1rVWaqRzvcmcMzCuN94RDZLKB4v+n8GrOzkolL3O7AiFdaMbei/amPVSs8Yi16tK3CnIQMF4C+Y0UXate5MgZPtaCHBfYEcfxaK1QSSQ5XgVbPJfSr7T9wI2nCjM3YzPAulQFi4m27s6tUttFOUuz8vek2vA0D76vOgvY9mYBtBJZNt9p2VRKEuhelLXiTso/QKR85YkvRZi5/mqlt8HkCbSGk6rMm7AeWXv0bN0M153DzXIj0mTNmPGnmqVR51y+zbmsNa9R/5r2baTwa7XdqUbDNSgE5K00oChc9Tn2SXbcs1efDHPCwbhzAbTlberO3jdG4PkRTNvsTK3YLXiOlWF6/7nnzRWxvUkMlv2RYGaXYunDLu5bSM7LFEWLDPSX/vL/g7jPWgLZeO6nc8P6rcDvy300ZmirCOS2/QwWHIe93tmcmG7jvUnNu15GnM0KO3En7R1l5JBsOS+9iex/icwne3HHbShlMfChBLSDbw/C7iDjEHejOHB/NYk1NEt4eA8yYrw+iucx8Y5hINBSub38CMlHatc9VDgbbcajm24LPkuOZex6mG8PEI4pJFYOZa4yTI6pQxVU/Hz6bxxBeaOD2KM1d2NRFcjTUqf4vadMbbAP9bfCAnNvAXqg+JS75BSFfLi+aGM4aUsPCzIlU6WDOZ8+kI3McZIxvH9hCrdgM128Kl9B/8k72Kxb073igQP4dCaeCMShiqeI05hw4jSrQDwBv5FW+sRHwNWdg9+6UtfsoJ1X3SuTkr5/Zbafc6vP/AvTLZMoaVIy6Xuaf4plSoeCMrgOayHS7T1hE+Pi57y9PCX8G9M7RZeUQ+RFM/Xm5OM7KFgDGivPRNr7zbzsH8YGGsD8Ar+xklFNWZboZ+oMgIAiJm2o5Q4bjS5okmUfchO7L0op84Y6y0NEa/WjkZoGAhHllVfAyI35aSmBJmMeTb2AhilToTxYwjADPzFCbyLfxVHAFwhclQz7bASP2qn2sf8yMtytqh6LccQgNkSgyaUAoBOpTgvsmHi3ObR3jCj9urSPkNJWN0B5kgMRD4OegaRYmc9DNOIBC3EALQs1uBQumXW4GZoLBhrBvChYNCRfINtRETyvm8Sr4P0TMUdyl3Ru2/hiGvEzspzoHg2B6WOQIRIjhOeu1NsFXMFp056ekpKyOHJfHOgXFD7M1vquI0k71JYDPa9ROh+anXwEfqfcnU1YEPVcP808zaNs28S39cop468Xna2qUTDRntPLfnbXHd1ZfAyZvQ+lY4KtGDPdvVTuZMoi6Oz0cm50xuzr1JyF84pwilzEXf7s6wA4GdkQPmjmH9pHmd3+L20NkQAcVDxkOlWmWhsrnnqAHCS1a2QHpvd7iPv2ap6eiFfoUEcFo5x1/o6wYXP70k/JyKD6lWL+zjUTkkXPskYSmTs0+ASbGLbpIRDtC9u0jwyQNq5jOP3LU/7nBis0WSQLH+fMJExr4gHTsY2F9EooL1iei/PQAqTiTRqFR7yZPgOftCOE5qDNa6nXm0HAAdZuOt1R4D2CJ1zYfhZxpb7FhhuHROQknB703y89NPbKaahDPD43Hj3UoDh+weI3qEVeAPzwMQ5vzsA3/YBivXTjMTMS1llKnA9YCyTTBA9OcRQUASJMFsa4mx9HSklCT7QrmGnEzFFPBLIsmJifg80DQshjhJX9aMrTqKvXGj+k04dGcfheOAr/AV/oMJsn4wjA4ONziwcUnypQi6B7CiVgd/DyQulCMFA3P3mTzpc8ttyEG6uIms4omkzvyMt7QN6KU7XkID0IqkxnZBl6WxtxQBIr3wRiZXM8/uXU3qiLyYyPdlYvVkih7+Koiq06/by16XojTrndxZ98+x95/7O0ilQI+xAELmUVJ6EKiE9DeDve6UncIokPZdGVrYiBiY/zoow6SQ8/JzDqZW54hU86xNHTz4ClfcGLgvMtdVCmhiDx6jwI/IkfIgUJ5j7lW3vCzhBq9K1ZeAvYRhjFHQE6PGp73ED4g4qnqbq3Bh1YEH/ZkRE1MXDsECsQQYB5n6AMmnZq//WUzwj2ao3hjHoDwVG6ToK346Qo9ccAH4hndNNXm/Ok141Qk7xwiVH/MeAgXA/9O/PWuyQvw2UoZd0TmEGrQHE8zzaajThmLZT+7F2+CiRGb1TfwoAIBkDCFopzSaQPjOjlK1Xv3BQoXkWY9XdTFDTQcBrvIDDgqt5eK6Zo3QIIYQQQggy/AkcmS4nhP2kYwAAAABJRU5ErkJggg==",e})(),fa=`uniform sampler2D uHono;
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
  vec3 bump(vec3 n,vec3 p,float h,float k){ vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a); float d=dot(a,r1); vec3 s=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*n-k*s); }`;var bc=(n,e={},t={})=>at({uniforms:e,...t,vertexShader:"varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${n}`});function pa(n,e,t,i=1,s=0){let r=new It(1,1,40,3);r.translate(.5,0,0);let a=new He(r,at({side:it,uniforms:{uL:{value:n},uH:{value:e},uA:{value:i},uS:{value:s},uC:{value:new Be(t)}},vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }"}));return a.frustumCulled=!1,a}var F1=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`,da=(n,e={})=>{let t=bc(n,e,{side:it});return t.fragmentShader=t.fragmentShader.replace("vec3 env(",F1+`
  vec3 env(`),t};function yf(){let n=new ut,e=.72,t=(O,N)=>{O.computeVertexNormals?.();let W=new He(O,N);return n.add(W),W},i=O=>{let N=-O/e;return-.034*N*N},s=150,r=15,a=[],o=[],l=[],c=[];for(let O of[1,-1]){let N=a.length/3;for(let W=0;W<=s;W++){let G=W/s,ue=-G*e,ne=.0158*(1-.2*G),w=G>.945?(G-.945)/.055:0,Y=1-Math.pow(w,1.7);for(let H=0;H<=r;H++){let $=H/r,k=$*2-1,fe=-.3,ae=k,E,b,q,pe=.0037*(1-.28*G)*(w?Math.max(.1,Y):1);if(k<fe){let ce=(k+1)/(fe+1);E=pe*(.74+.26*ce),b=-.17,q=1}else{let ce=(k-fe)/(1-fe);E=pe*Math.max(0,1-ce)*(1+.28*ce),b=.28+.16*ce,q=1}ae=-1+(k+1)*Y;let de=Math.hypot(b,q);if(a.push(i(ue)+ae*ne,ue,O*E),l.push(b/de,0,O*q/de),o.push(k,G),W<s&&H<r){let ce=N+W*(r+1)+H,Se=ce+r+1;O>0?c.push(ce,Se,ce+1,ce+1,Se,Se+1):c.push(ce,ce+1,Se,ce+1,Se+1,Se)}}}}let u=new Ke;u.setAttribute("position",new Ee(a,3)),u.setAttribute("uv",new Ee(o,2)),u.setAttribute("normal",new Ee(l,3)),u.setIndex(c),n.add(new He(u,da(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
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
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));let h=(O,N,W=0,G=1)=>da(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${G}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${W.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${N.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*N).toFixed(1)})*(1.-${(N*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new Be(O)}}),f=h(14199118,.38,.1),p=h(12159548,.5,.22),v=h(5986904,.62,.38),y=h(3421244,.42,.08),m=(O,N,W,G,ue,ne=1,w=8e-4)=>{let Y=new mi;Y.absellipse(0,0,O-w,N-w,0,Math.PI*2);let H=new tr(Y,{depth:W-w*2,bevelEnabled:!0,bevelSize:w,bevelThickness:w,bevelSegments:3,curveSegments:40});H.rotateX(-Math.PI/2);let $=H.attributes.position;if(ne!==1)for(let k=0;k<$.count;k++){let fe=1+(ne-1)*($.getY(k)/W);$.setX(k,$.getX(k)*fe),$.setZ(k,$.getZ(k)*fe)}return H.translate(0,G+w,0),t(H,ue)},d=new mi;[[-.0172,-.003],[-.0172,.003],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((O,N)=>N?d.lineTo(...O):d.moveTo(...O));let _=new tr(d,{depth:.027,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2});_.rotateX(-Math.PI/2),_.translate(0,-.0275,0);let g=h(14199118,.36,.04);g.fragmentShader=g.fragmentShader.replace("vec3 r=reflect(-v,n);","float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);"),t(_,g);let x=(O,N=144)=>{let W=[];for(let G=0;G<N;G++){let ue=G/N*Math.PI*2,ne=O*(1+.05*Math.cos(4*ue)-.012*Math.cos(8*ue));W.push(new _e(Math.cos(ue)*ne,Math.sin(ue)*ne*.95))}return W},T=new mi(x(.0392));for(let O of[0,1,2,3]){let N=O*Math.PI/2+Math.PI/4,W=new ki;W.absellipse(Math.cos(N)*.0272,Math.sin(N)*.0258,.0074,.0031,0,Math.PI*2,!0,N+Math.PI/2),T.holes.push(W)}for(let O of[-1,1]){let N=new ki;N.absellipse(O*.0275,0,.0026,.0045,0,Math.PI*2,!0,0),T.holes.push(N)}let S=new tr(T,{depth:.003,bevelEnabled:!0,bevelSize:6e-4,bevelThickness:6e-4,bevelSegments:2,curveSegments:20});S.rotateX(-Math.PI/2),S.translate(0,.003,0),t(S,v);let R=new qn(new pi(x(.0396,72).map(O=>new U(O.x,.0046,O.y)),!0),220,.0027,12,!0);t(R,v);let I=new qn(new pi(x(.0362,72).map(O=>new U(O.x,.007,O.y)),!0),180,45e-5,8,!0);t(I,p);let Z=I.clone();Z.translate(0,-.0049,0),t(Z,p),m(.0212,.0122,.0017,7e-4,f),m(.0212,.0122,.0017,.0074,f);let M=.009,A=.252,F=.0168,J=.0112,L=O=>1-.085*Math.sin(Math.PI*Math.min(1,O*1.05));m(.0186,.0124,.0125,M,y),m(.019,.0128,.0016,M+.0112,p);let B=new Ln(1,1,A,72,60,!0),V=B.attributes.position;for(let O=0;O<V.count;O++){let N=V.getY(O)/A+.5,W=L(N);V.setXYZ(O,V.getX(O)*F*W,M+.012+N*A,V.getZ(O)*J*W)}t(B,da(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));let te=10,K=A/(2*te),ee=2*K,re=da(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);for(let O of[1,-1]){let N=te*64,W=8,G=[],ue=[],ne=[];for(let Y=0;Y<=N;Y++){let H=Y/N,$=H*te*Math.PI*2,k=H*A,fe=Ae=>O*(Ae-.4*Math.sin(2*Ae)),ae=Math.cos($)**2,E=Math.pow(ae,5),q=(Math.round($/Math.PI)%2===0?1:-1)*O,pe=K*(.97-.56*Math.pow(ae,1.2)*1.14),de=.0011+E*(q>0?.0023:6e-4),ce=fe($),Se=.002,we=(fe($+Se)-fe($-Se))/(2*Se),Pe=A/(te*Math.PI*2),ze=Math.hypot(F*Math.cos(ce),J*Math.sin(ce)),Le=Math.hypot(we*ze,Pe),X=we*ze/Le,ve=Pe/Le;for(let Ae=0;Ae<=W;Ae++){let Q=Ae/W*2-1,ge=Q*pe,xe=ce-ve*ge/ze*E,Ue=k+ge*(X*Math.sign(we||1)*E+(1-E)),Te=de+.001*(1-Q*Q)*(1+.8*E)-(Math.abs(Q)>.99?.0011+de*.6:0),De=L(Math.min(1,Math.max(0,Ue/A)));if(G.push(Math.sin(xe)*(F*De+Te),M+.012+Math.min(A,Math.max(0,Ue)),Math.cos(xe)*(J*De+Te)),ue.push(H*te/12,Ae/W),Y<N&&Ae<W){let Fe=Y*(W+1)+Ae;ne.push(Fe,Fe+1,Fe+W+1,Fe+1,Fe+W+2,Fe+W+1)}}}let w=new Ke;w.setAttribute("position",new Ee(G,3)),w.setAttribute("uv",new Ee(ue,2)),w.setIndex(ne),t(w,re)}for(let O of[1,-1]){let N=new Wn(1,40,24),W=N.attributes.position;for(let G=0;G<W.count;G++){let ue=W.getX(G),ne=W.getY(G),w=W.getZ(G),Y=1+.16*Math.sin(ne*11+ue*4)+.1*Math.sin(ue*13-ne*6);W.setXYZ(G,(ue*Y+.5*Math.sin(ne*2.6))*.003,ne*.0165,w*Y*.0021)}N.translate(0,M+.012+A*(O>0?.4:.62),O*(J*.93+.0011)),t(N,f)}let oe=M+.012+A;m(.0182,.0124,.0016,oe-.0012,p);let he=new Wn(1,56,28,0,Math.PI*2,0,Math.PI/2),ye=he.attributes.position;for(let O=0;O<ye.count;O++){let N=ye.getY(O),W=Math.hypot(ye.getX(O),ye.getZ(O))||1,G=Math.pow(Math.max(0,1-N**3.4),.5)/W;ye.setXYZ(O,ye.getX(O)*G*.018,oe+N*.0118,ye.getZ(O)*G*.0122)}t(he,y);for(let O of[1,-1]){let N=new nr(.0026,8e-4,10,24);N.translate(0,oe+.0052,O*.0119),t(N,p)}let z=pa(.34,.013,10688026,.8,1.3);z.position.set(.004,oe+.004,.0128);let P=pa(.26,.011,9048084,1,4.1);return P.position.set(.004,oe+.002,.0118),n.add(z,P),n.scale.setScalar(1.72),n}function ma(){let n=new ut;n.add(new He(vf(),at({uniforms:{uHono:{value:ha}},vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vN,vW,vP; void main(){ vP=position; vG=g; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vN,vW,vP; ${fa} void main(){ float h,gl; vec3 a=timber(vG,vP,h,gl),n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; n=bump(n,vW,h,.012); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5),sky=.62+.38*n.y;
    vec3 c=a*(.20+.24*sky)+a*cMoon*.10*max(dot(n,uMoon),0.); c=mix(c,vec3(.6,.64,.67)*.55,uSnow*smoothstep(.55,.9,n.y)); c+=cMoon*(.10+.10*gl)*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`})));let e=bc("void main(){ vec3 n=normalize(vN); vec3 c=vec3(.5,.45,.33)*(.34+.3*n.y+.18*n2(vP.xy*vec2(40.,14.)))+cMoon*.05; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }"),t=bc("void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }",{},{side:it});n.add(new He(xf(),e));for(let i of[-.6,-.2,.2,.6]){let s=new mi;[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((a,o)=>o?s.lineTo(...a):s.moveTo(...a));let r=new He(new ra(s),t);r.position.set(i*2.02-.1,4.16-.42*(1-i*i),.24),n.add(r)}return n}var Br={uLeaf:{value:0},cL1:{value:new Be},cL2:{value:new Be}};function _f(){let n=4242,e=()=>(n=n*16807%2147483647)/2147483647,t=new ut,i=[],s=[],r=[],a=[],o=(...x)=>new U(...x),l=(x,T,S,R,I)=>{let Z=I<2?9:I<4?6:4,M=I<2?9:I<4?6:4,A=x.clone(),F=T.clone().normalize(),J=S/Z,L=R,B=i.length/3,V=[];for(let K=0;K<=Z;K++){let ee=K/Z,re=R*(1-ee*(I?.62:.5))*(I===0&&K===0?1.65:I===0&&K===1?1.15:1),oe=o(0,1,0).cross(F).lengthSq()<.01?o(1,0,0):o(0,1,0).cross(F).normalize(),he=F.clone().cross(oe).normalize();for(let ye=0;ye<M;ye++){let z=ye/M*6.2832,P=oe.clone().multiplyScalar(Math.cos(z)).add(he.clone().multiplyScalar(Math.sin(z))),O=1+(I<2?.16*Math.sin(z*3+K*1.3):0);if(i.push(...A.clone().addScaledVector(P,re*O).toArray()),s.push(...P.toArray()),K<Z){let N=B+K*M+ye,W=B+K*M+(ye+1)%M;r.push(N,N+M,W,W,N+M,W+M)}}(I>=3||I===2&&ee>.5)&&a.push([A.clone(),I]),K&&K<=Z&&I<5&&(I?ee>.22:ee>.48)&&V.push([A.clone(),F.clone(),re,ee]),F.add(o((e()-.5)*.42+(I?.02:.05),(e()-.5)*.28+(I>1?-.035:.05),(e()-.5)*.42)).normalize(),A.addScaledVector(F,J)}if(I>=5)return;let te=[0,0,0,0,0,0][I]||(I===0||I===1?5:I===2?4:3);for(let K=0;K<te;K++){let ee=V[Math.min(V.length-1,Math.floor((K+.35+e()*.5)/te*V.length))];if(!ee)continue;let re=(K/te+e()*.25)*6.2832+I,oe=o(Math.cos(re),I<2?.42+.25*e():.12+.3*e(),Math.sin(re)*.8),he=ee[1].clone().multiplyScalar(.5).add(oe.multiplyScalar(I?.85:1.05)).normalize();l(ee[0],he,S*(.56+.22*e())*(I?1:.92),ee[2]*(.58+.16*e()),I+1)}};l(o(0,-.5,0),o(.16,1,0),3.5,.34,0);let c=new Ke;c.setAttribute("position",new Ee(i,3)),c.setAttribute("normal",new Ee(s,3)),c.setIndex(r);let u="float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);",h=at({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${u} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`}),f=new He(c,h);f.frustumCulled=!1,t.add(f);let p=document.createElement("canvas");p.width=p.height=256;let v=p.getContext("2d");for(let x=0;x<46;x++){let T=e()*6.28,S=Math.sqrt(e())*96,R=128+Math.cos(T)*S,I=128+Math.sin(T)*S,Z=13+e()*9,M=e()*6,A=150+e()*105|0;for(let F=0;F<5;F++)v.fillStyle=`rgba(${A},${A},${A},.97)`,v.beginPath(),v.ellipse(R+Math.cos(M+F*1.257)*Z*.55,I+Math.sin(M+F*1.257)*Z*.55,Z*.52,Z*.38,M+F*1.257,0,7),v.fill();v.fillStyle="rgba(120,120,120,.9)",v.beginPath(),v.arc(R,I,Z*.16,0,7),v.fill()}let y=new en(p);y.anisotropy=4;let m=3400,d=new Wt;d.setAttribute("position",new Ee([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),d.setIndex([0,1,2,1,3,2]);let _=[];for(let x=0;x<m;x++){let T=a[Math.floor(e()*a.length)],S=.26;_.push([T[0].x+(e()-.5)*S*2,T[0].y+(e()-.42)*S*1.6,T[0].z+(e()-.5)*S*2,e()])}_.sort((x,T)=>x[2]-T[2]),d.setAttribute("aO",new gt(new Float32Array(_.flat()),4)),d.instanceCount=m;let g=new He(d,at({side:it,uniforms:{uT:{value:y},...Br},vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${u} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));return g.frustumCulled=!1,t.add(g),t}function Mf(){let n=new ut,e=new ut;n.add(e);let t=.6,i={uSit:{value:0},uBow:{value:0},uLook:{value:new _e},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new U(.95,.28,.3)}},s=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`,r=(z,P={})=>at({side:it,uniforms:i,vertexShader:s+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${P.hat?"turn(p,n);":""} ${P.wind||""} ${P.still?"":"body(p,n);"} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${z}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),a=(z,P)=>{let O=new He(z,P);return O.frustumCulled=!1,e.add(O),O},o=(z,P)=>(z.setAttribute("aP2",P.attributes.position),z.setAttribute("aN2",P.attributes.normal),z),l=(z,P)=>{let O=z.clone();return P?P(O):O.translate(0,-t,0),o(z,O)},c=(z,P,O)=>{let N=[],W=[],G=[];for(let ne=0;ne<=P;ne++)for(let w=0;w<=z;w++)if(N.push(...O(w/z,ne/P)),W.push(w/z,ne/P),w<z&&ne<P){let Y=ne*(z+1)+w;G.push(Y,Y+z+1,Y+1,Y+1,Y+z+1,Y+z+2)}let ue=new Ke;return ue.setAttribute("position",new Ee(N,3)),ue.setAttribute("uv",new Ee(W,2)),ue.setIndex(G),ue.computeVertexNormals(),ue},u=Math.PI*2,h=c(72,16,(z,P)=>{let O=z*u,N=.6*P,W=1+.018*Math.sin(O*3+1)+.012*Math.sin(O*7);return[Math.cos(O)*N*W,.3*(1-Math.pow(P,1.18))-.028*P*P*(1+.6*Math.sin(O*2+.6)),Math.sin(O)*N*W]});h.rotateZ(.05),h.rotateX(-.1),h.translate(0,1.6,-.02),a(l(h),r("float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;",{hat:1})),a(l(new Wn(.125,20,14).translate(0,1.57,-.01)),r("alb=vec3(.035,.032,.034);",{hat:1}));let f=z=>(P,O)=>{let N=P*u,W=Math.pow(O,.62),G=z?.17*O*O:0,ue=.115+.215*Math.min(1,O*5.5)**.6+.115*O+G*1.2,ne=.1+.12*Math.min(1,O*5)**.6+.13*O+G,w=.03*W*Math.sin(N*11+O*2+Math.sin(N*4))+.006*W*Math.sin(N*23+3*O),Y=1.5-.075*Math.min(1,O*6)-O*(.8+.06*Math.sin(N*3+.7)+.035*Math.sin(N*7));return[Math.cos(N)*(ue+w),z?Math.max(.035+.02*Math.sin(N*11),Y-t):Y,Math.sin(N)*(ne+w)]};a(o(c(132,40,f(0)),c(132,40,f(1))),r("float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);",{wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);"})),a(l(new nr(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),r("alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));"));let p=r("float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);",{still:1,wind:"float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);"});for(let z of[-1,1]){let P=(W,G)=>{let ue=W*u,ne=.125+.075*G,w=.014*G*Math.sin(ue*9);return[z*(.085+.105*G)+Math.cos(ue)*(ne+w),.88-.76*G+.015*Math.sin(ue*3),-.02+z*.05*G+Math.sin(ue)*(ne*.9+w)]},O=(W,G)=>{let ue=W*u,ne=G*Math.PI/2,w=Math.sin(ne),Y=.01*G*Math.sin(ue*9);return[z*.22+Math.cos(ue)*(w*.3+Y),.015+.25*Math.pow(Math.max(0,Math.cos(ne)),.75),-.16+Math.sin(ue)*(w*.24+Y)]};a(o(c(54,18,P),c(54,18,O)),p);let N=new ia(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(z*.195,.045,-.03+z*.05);a(l(N,W=>{W.scale(.3,.3,.3),W.translate(-z*.02,.02,-.18)}),r("alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;",{still:1}))}let v=z=>new pi(z.map(P=>new U(...P))),y=v([[.16,.99,-.3],[0,.975,-.05],[-.24,.93,.16],[-.5,.845,.35],[-.76,.735,.5]]),m=v([[-.3,1.24,.1],[-.345,1,.14],[-.4,.68,.19],[-.465,.35,.24],[-.54,.02,.3]]),d=r("float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ");a(o(new qn(y,80,.0215,14),new qn(m,80,.0215,14)),d);let _=z=>new Ln(.062,.062,.011,30).applyQuaternion(new kt().setFromUnitVectors(new U(0,1,0),z.getTangentAt(.27))).translate(...z.getPointAt(.27).toArray());a(o(_(y),_(m)),r("alb=vec3(.16,.14,.11);"));let g="uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }",x="alb*=1.-.25*uRain; ",T=c(144,22,(z,P)=>[z,P,0]);l(T,()=>{});let S=at({side:it,uniforms:i,vertexShader:s+g.replace("uniform float uDr; ","")+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`}),R=a(T,S),I=c(10,14,(z,P)=>[Math.cos(z*u)*.0125,-.2+P*1.4,Math.sin(z*u)*.0125]);l(I,()=>{});let Z=a(I,r("alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));",{still:1,wind:"p=umb(position);"}));Z.material.vertexShader=Z.material.vertexShader.replace("void main(){",g.replace("uniform float uDr; ","")+" void main(){");let M=v([[.2,1.39,0],[.37,1.25,0],[.42,1.17,-.07],[.315,1.23,-.12]]),A=new qn(M,24,.062,14),F=a(l(A),r("alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);",{wind:"p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);"})),J=new Wt;J.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),J.setIndex([0,1,2,1,3,2]),J.setAttribute("aO",new gt(new Float32Array([...Array(26)].flatMap((z,P)=>[(P+.5)/26,P*.618%1])),2)),J.instanceCount=26;let L=new He(J,at({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${g.replace("uniform float uDr; ","")} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }"}));L.frustumCulled=!1,L.renderOrder=4,e.add(L);let B=[.78,0,.1],V=c(28,14,(z,P)=>{let O=z*u,N=.105+.035*Math.sin(P*Math.PI)+.006*Math.cos(P*44);return[B[0]+Math.cos(O)*N,.07+P*.36,B[2]+Math.sin(O)*N]});l(V,()=>{});let te=r("float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);",{still:1});te.fragmentShader=te.fragmentShader.replace(/ gl_FragColor=vec4\(mix/," float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix"),a(V,te).userData.lamp=1;for(let[z,P,O]of[[.05,.04,.095],[.445,.035,.088]]){let N=new Ln(O,O*1.05,P,24).translate(B[0],z,B[2]);a(l(N,()=>{}),r("alb=vec3(.055,.035,.028);",{still:1})).userData.lamp=1}let K=new nr(.085,.009,8,24,Math.PI).translate(B[0],.46,B[2]);a(l(K,()=>{}),r("alb=vec3(.07,.045,.03);",{still:1})).userData.lamp=1;let ee=new He(new It(1,1),at({transparent:!0,depthWrite:!1,blending:Qt,uniforms:i,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${B[0].toFixed(2)},.26,${B[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:"uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }"}));ee.frustumCulled=!1,ee.renderOrder=6,ee.userData.lamp=1,e.add(ee),e.rotation.y=.38,e.scale.setScalar(1.62);let re=pa(1.75,.17,12064795,.9,7.7),oe=pa(1.35,.12,9245206,1,2.2);n.add(re,oe);let he={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},ye=z=>z*z*z*(z*(z*6-15)+10);return n.userData={K:i,S:he,bow(){he.bowT>2.8&&(he.bowT=0)},update(z,P){he.t+=z;let O=(k,fe,ae)=>k<fe?Math.min(fe,k+z/ae):Math.max(fe,k-z/ae);he.sit=O(he.sit,P.away?1:0,P.away?3:2.2),he.umb=O(he.umb,P.wet?1:0,2.4),he.bowT+=z;let N=he.bowT<2.8?Math.sin(Math.PI*Math.min(1,he.bowT/2.8))**1.4*.82:0;he.t>he.next&&(he.gx=(Math.random()-.5)*.9,he.gy=(Math.random()-.6)*.18,he.next=he.t+7+Math.random()*12,setTimeout(()=>{he.gx=he.gy=0},2600));let W=1-Math.exp(-z*2.4),G=P.near?P.lx:he.gx,ue=P.near?P.ly:he.gy;he.lookX+=(G-he.lookX)*W,he.lookY+=((P.away?.16:0)+ue-he.lookY)*W;let ne=ye(he.sit);i.uSit.value=ne,i.uBow.value=N+.46*Math.sin(Math.PI*he.sit)**1.3+.05*ne,i.uLook.value.set(he.lookX,he.lookY),i.uBr.value=Math.sin(he.t*(P.away?1.05:1.5)),i.uUmb.value=he.umb,i.uLamp.value+=(P.lamp-i.uLamp.value)*(1-Math.exp(-z*1.2));let w=he.umb>.004;R.visible=Z.visible=F.visible=L.visible=w,n.updateMatrixWorld(),e.localToWorld(i.uLampP.value.set(...B).setY(.3));let Y=(.92-t*ne)*1.62,H=(1.475-t*ne)*1.62-Y,$=i.uBow.value;for(let[k,fe,ae,E]of[[re,.1,-.05,0],[oe,.08,.06,-.04]])k.position.set(fe,Y+H*Math.cos($)+E,ae-H*Math.sin($))}},n}var qt=(n,e,t)=>new U(n,e,t),wc=Math.PI,Un=(n,e,t)=>Math.min(t,Math.max(e,n)),ds={io:n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,out:n=>1-Math.pow(1-n,3),hard:n=>1-Math.pow(1-n,6),in:n=>n*n*n,lin:n=>n},O1=1.238,z1=.5,B1=(n,e=0,t=0)=>new kt().setFromEuler(new Vn(t,e,n,"YXZ"));function k1(n,e){let t=yf(),i=[],s=new Set;return t.traverse(r=>{if(!r.isMesh)return;let a=r.material;if(s.has(a)){i.push([r,a,/varying vec3 vN,vW,vP/.test(a.fragmentShader)]);return}s.add(a);let o=/varying vec3 vN,vW,vP/.test(a.fragmentShader);Object.assign(a.uniforms,{uTint:{value:new Be(...n)},uPiece:{value:0},uCutY:{value:-.4},uFade:{value:0}}),a.fragmentShader=`uniform vec3 uTint; uniform float uPiece,uCutY,uFade;
`+a.fragmentShader.replace(" vec4 q_=gl_FragColor;",`${o?" if(uPiece*(vP.y-uCutY)<0.) discard;":""} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`),!o&&e&&a.uniforms.uC&&a.uniforms.uC.value.set(e),i.push([r,a,o])}),{k:t,mats:i,set(r,a){i.forEach(([,o])=>o.uniforms[r].value=a)}}}var bf=(n,e,t,i,s)=>{let r=1-s;return n.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(i,s*s*s)},H1={dusk:{hit:[[2,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3,.9]],cut:3.79,end:7.05}};function wf(n,e,t,i){let r=new ut,a=k1([1,1,1]);r.add(a.k),r.position.copy(t.p),r.quaternion.copy(t.q),n.add(r);let o=new ut;n.add(o);let l=180,c=new Wt;c.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),c.setIndex([0,1,2,1,3,2]);let u=new Float32Array(l*3),h=new Float32Array(l*3),f=new Float32Array(l),p=new Float32Array(l);c.setAttribute("aP",new gt(u,3)),c.setAttribute("aV",new gt(h,3)),c.setAttribute("aL",new gt(f,1)),c.instanceCount=l;let v={uSz:{value:1}},y=new He(c,at({uniforms:v,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }"}));y.frustumCulled=!1,y.renderOrder=10,o.add(y);let m=0;function d(Q,ge,xe){for(let Ue=0;Ue<ge;Ue++){let Te=m++%l,De=Math.random()*wc*2,Fe=(Math.random()-.5)*1.2,ke=(1+Math.random()*2.6)*xe;u.set(Q.toArray(),Te*3),h.set([Math.cos(De)*Math.cos(Fe)*ke,Math.sin(De)*Math.cos(Fe)*ke+.8,Math.sin(Fe)*ke*.6],Te*3),p[Te]=.25+Math.random()*.35,f[Te]=1}}let _=!0,g=t.p,x=-1,T=0,S=0,R=-1,I=0,Z=-1,M=qt(0,0,0),A=qt(),F=qt(),J=B1(-.4,.6,.2),L=new nt,B=new nt,V=new nt,te=null,K=null,ee={},re="cut",oe=null,he=0,ye=!1,z=document.createElement("video");z.muted=!0,z.playsInline=!0,z.preload="auto",Object.assign(z.style,{position:"fixed",left:"0",top:"0",width:"64px",height:"40px",opacity:"0",pointerEvents:"none"}),queueMicrotask(()=>{let Q=document.getElementById("scene");Q?Q.after(z):document.body.prepend(z)});let P={},O=null;function N(Q){let ge=new Image;ge.onload=()=>{P[Q]=ge},ge.src="fight-"+Q+".jpg"}for(let Q of["dusk","day"])fetch("fight-"+Q+".mp4").then(ge=>ge.ok?ge.blob():null).then(ge=>{ge&&ge.size>1e4&&(ee[Q]=URL.createObjectURL(ge),N(Q))}).catch(()=>{});let W=0,G=0,ue=0,ne=Q=>Q+.4*Q*(1-Q),w=0,Y=!1,H=!1,$=0,k=0,fe=0,ae=0,E=0,b=0,q=-1,pe=qt();function de(Q){pe.set(i.ron.position.x-.7,i.ron.position.y+2,i.ron.position.z+.4),Re.uBlast.value[b++%4].set(pe.x,pe.z,Re.uTime.value,.62*Q),Re.uBlastOn.value=1,ae=Math.max(ae,1.15*Q),Re.cSpark.value.setRGB(1,.62,.3),fe=Math.max(fe,.13*Q),S=Math.max(S,.03*Q),v.uSz.value=5,d(pe,Q>1?90:30,Q>1?2.4:1.5)}function ce(Q){let ge=H1[O],xe=z.currentTime;if(he>0&&!ye){for(;w<ge.hit.length&&xe>=ge.hit[w][0];)de(ge.hit[w++][1]);!Y&&xe>=ge.cut&&(Y=!0,de(1.9),Re.cSpark.value.setRGB(1,.9,.82),fe=.75,S=.075,E=1,q=0,T=.13,Z=x,I=3,z.pause()),!H&&xe>=ge.end&&(H=!0)}Se(Q)}function Se(Q){let ge=(Te,De,Fe)=>Te+(De-Te)*(1-Math.exp(-Q*Fe)),xe=x<0?0:Y?q<2.6?-.45:0:x>.25?1:0;$=ge($,xe,Y?2.4:2.2),Re.uCalm.value=Math.abs($)<.002?0:$,k=ge(k,x>=0&&!Y&&x>.25?1:0,Y?1.6:1.7),fe=fe<.004?0:fe*Math.exp(-Q*5.5),ae=ae<.004?0:ae*Math.exp(-Q*7),E=E<.01?0:E*Math.exp(-Q*6),Re.uSpark.value.set(pe.x,pe.y,pe.z,ae),q>=0&&(q+=Q,q>7&&(q=-1,Re.uBlastOn.value=0));let Ue=E*7;for(let Te of["home","song"]){let De=document.getElementById(Te);De&&(De.style.translate=E?`${(Math.sin(E*31)*Ue).toFixed(1)}px ${(Math.cos(E*23)*Ue*.6).toFixed(1)}px`:"")}}let we=()=>{W++,!ye&&z.requestVideoFrameCallback&&z.requestVideoFrameCallback(we)};z.addEventListener("playing",()=>{z.requestVideoFrameCallback?z.requestVideoFrameCallback(we):setTimeout(()=>{W=2},120)}),z.addEventListener("ended",()=>{ye=!0,window.__fightClear=!1});function Pe(){let Q=innerWidth,ge=innerHeight,xe=.4;L.set(Q*.56,ge*.46,Math.cos(xe),Math.sin(xe)),V.w=Q*1.75}let ze=()=>["home","song"].map(Q=>document.getElementById(Q)).filter(Q=>Q&&getComputedStyle(Q).display!=="none");function Le(Q){let ge=L.x,xe=L.y,Ue=L.z,Te=L.w,De=-Te,Fe=Ue,ke=V.w,D=ge+De*ke,Me=xe+Fe*ke,be=[];for(let Ie=0;Ie<=48;Ie++){let Qe=-1.3+2.6*Ie/48,ct=-De*Math.cos(Qe)+Ue*Math.sin(Qe),Et=-Fe*Math.cos(Qe)+Te*Math.sin(Qe);be.push([D+ct*ke,Me+Et*ke,ct,Et])}return"polygon("+(Q<0?be.map(Ie=>[Ie[0],Ie[1]]).concat(be.slice().reverse().map(Ie=>[Ie[0]+Ie[2]*6e3,Ie[1]+Ie[3]*6e3])):be.map(Ie=>[Ie[0],Ie[1]]).concat([[D,Me]])).map(Ie=>Ie[0].toFixed(0)+"px "+Ie[1].toFixed(0)+"px").join(",")+")"}function X(Q){let ge=ze();if(Q<=0){te&&(te.forEach(ke=>ke.remove()),te=K=null,ge.forEach(ke=>{ke.style.clipPath="",ke.style.translate=""}));return}te||(K=ge.map(ke=>ke.getBoundingClientRect()),te=ge.map(ke=>{let D=ke.cloneNode(!0);return D.style.pointerEvents="none",D.setAttribute("aria-hidden","true"),ke.after(D),D}));let xe=-L.w,Ue=L.z,Te=(xe+L.z*.45)*Q,De=(Ue+L.w*.45)*Q,Fe=ke=>ke.getBoundingClientRect();ge.forEach((ke,D)=>{let Me=K[D];ke.style.clipPath=Le(-1).replace(/(-?\d+)px (-?\d+)px/g,(Oe,Ie,Qe)=>+Ie-Me.left+"px "+(+Qe-Me.top)+"px"),ke.style.translate=(-Te).toFixed(1)+"px "+(-De).toFixed(1)+"px";let be=te[D];be.style.clipPath=Le(1).replace(/(-?\d+)px (-?\d+)px/g,(Oe,Ie,Qe)=>+Ie-Me.left+"px "+(+Qe-Me.top)+"px"),be.style.translate=Te.toFixed(1)+"px "+De.toFixed(1)+"px"})}function ve(Q,ge){Re.uShock.value.set(Q.x,Q.z,Re.uTime.value,ge)}let Ae={vid:z,texReady:!1,get ronA(){return re==="film"&&x>=0?ne(1-G):1},get hideRonin(){return re==="film"&&x>=0&&G>=1},get plate(){return P[O]||null},get filmOn(){return re==="film"&&x>=0},get filmA(){return re==="film"&&x>=0?he:0},get active(){return x>=0},get dim(){return k},get flash(){return fe},get age(){return q},from:pe,get struck(){return Y},get hits(){return w},ready:!0,camOff:M,get impact(){return I},zoom:0,look:A,L,S:B,C:V,start(){return x>=0?!1:(O=Re.uDay.value>.02?"day":"dusk",oe=P[O]&&ee[O]||null,re=oe?"film":"cut",ye=!1,he=0,W=0,G=0,ue=0,w=0,Y=!1,H=!1,Re.uBlast.value.forEach(Q=>Q.w=0),window.__fightClear=!!oe,oe&&(z.src=oe,z.currentTime=0),x=0,R=-1,Pe(),B.set(0,0,0,0),V.x=V.y=V.z=0,!0)},tick(Q){if(x<0)return q>=0||$||k>.001?Se(Q):Re.uCalm.value=Math.max(0,Re.uCalm.value-Q*.8),1;if(T>0)return T-=Q,I=Z>=0?re==="film"?3:T>.07?1:2:0,0;if(I=0,Z=-1,re==="film"&&x>=1.35&&x<4.55){_=!1;let Te=i.ron.userData.S,De=Te.umb<.02&&Te.sit<.02||ue>3;if(G<=0&&!ye&&(ue+=Q)>7&&(ye=!0,window.__fightClear=!1),De&&z.paused&&!ye&&!H&&z.play().catch(()=>{ye=!0,window.__fightClear=!1}),H?(G=Math.max(0,G-Q/.45),G<=0&&(ye=!0,window.__fightClear=!1)):ye?G=0:W>=2&&Ae.texReady&&(G=Math.min(1,G+Q/.45)),he=ne(G),ce(Q),S*=Math.exp(-Q*9),M.set((Math.random()-.5)*S,(Math.random()-.5)*S,0),ye&&he<=0)z.pause(),x=4.55,R=4.55-.001;else return R=x,1}x+=Q;let ge=i.ron;if(ge.updateMatrixWorld(!0),ge.localToWorld(F.set(.42,1.45,.3)),x<.35)_=!0,r.position.copy(g).add(qt(0,.1*ds.io(x/.35),0)),r.quaternion.copy(t.q);else if(x<1.35){let Te=(x-.35)/1,De=ds.io(Te),Fe=g.clone().lerp(F,.2).add(qt(0,3.2,0)),ke=g.clone().lerp(F,.75).add(qt(0,6.5,0));r.position.copy(bf(g,Fe,ke,F,De)),r.quaternion.copy(t.q).slerp(J,ds.io(Te)).multiply(new kt().setFromAxisAngle(qt(0,0,1),-wc*4*(1-Math.pow(1-Te,1.6))*(1-Te))),r.scale.setScalar(1+.3*De)}else if(x<4.55)_=!1;else if(x<5.65){_=!0;let Te=(x-4.55)/1.1,De=ds.io(Te),Fe=F.clone().lerp(g,.25).add(qt(0,7,0)),ke=F.clone().lerp(g,.8).add(qt(0,2.6,0));r.position.copy(bf(F,Fe,ke,g,De)),r.quaternion.copy(J).slerp(t.q,ds.io(Un(Te*1.15-.1,0,1))).multiply(new kt().setFromAxisAngle(qt(0,0,1),wc*4*(1-Math.pow(1-Te,1.6))*(1-Te))),r.scale.setScalar(1.3-.3*De)}else{let Te=x-5.65;r.position.copy(g).add(qt(0,-.07*Math.exp(-Te*5)*Math.cos(Te*11),0)),r.quaternion.copy(t.q),r.scale.setScalar(1)}re==="film"?Se(Q):Re.uCalm.value=x<6.2-1.2?Un((x-.8)/.8,0,1):Math.max(0,1-(x-(6.2-1.2))*1.2),V.x=Un((x-1.45)/.6,0,1)*(1-Un((x-2.25)/.25,0,1)),V.y=Un((x-2.12)/.16,0,1),V.z=Un((x-3.95)/.5,0,1);let xe=V.y,Ue=ds.out(Un((x-2.42)/.4,0,1))*(1-ds.in(Un((x-4.25)/.25,0,1)));B.set(x<2.12?0:Math.max(.3,1-(x-2.3)*.8)*(1-Un((x-4.45)/.4,0,1))+(x>4.42&&x<4.56?1.2:0),Ue*22,Un((x-2.42)/1.6,0,1)*(x<4.5?1:0),xe),re==="film"?(V.x=V.y=V.z=0,B.set(0,0,0,0)):X(Ue*22);for(let[Te,De]of[[1.35,"arrive"],[2.05,"glint"],[2.2,"cut"],[4.5,"release"],[5.65,"home"]])R<Te&&x>=Te&&!(re==="film"&&(De==="glint"||De==="cut"))&&(De==="arrive"&&(v.uSz.value=3,d(F,14,1.2)),De==="glint"&&(v.uSz.value=5,d(F.clone().add(qt(0,.4,0)),24,.6)),De==="cut"&&(Z=x,I=1,T=.15,S=.022,ve(ge.position,1.8),v.uSz.value=6,d(F,40,2.2)),De==="release"&&(v.uSz.value=3,d(F,14,1)),De==="home"&&(v.uSz.value=1,d(g.clone().add(qt(0,-.02,0)),18,.7),ve(qt(g.x,0,g.z),.7),re==="film"&&ge.userData.bow()));return R=x,x>=6.2&&(x=-1,X(0),B.set(0,0,0,0),V.x=V.y=V.z=0,_=!0,r.position.copy(g),r.quaternion.copy(t.q),r.scale.setScalar(1),re!=="film"&&(Re.uCalm.value=0)),S*=Math.exp(-Q*9),M.set((Math.random()-.5)*S,(Math.random()-.5)*S,0),1},world(Q){let ge=v.uSz.value;for(let xe=0;xe<l;xe++)f[xe]<=0||(u[xe*3]+=h[xe*3]*Q,u[xe*3+1]+=h[xe*3+1]*Q,u[xe*3+2]+=h[xe*3+2]*Q,h[xe*3+1]-=6.5*ge*.5*Q,h[xe*3]*=.985,f[xe]=Math.max(0,f[xe]-Q/p[xe]));c.attributes.aP.needsUpdate=c.attributes.aV.needsUpdate=c.attributes.aL.needsUpdate=!0},hit(Q,ge,xe,Ue){r.updateMatrixWorld(!0);let Te=qt(0,z1,0).applyMatrix4(r.matrixWorld).project(e),De=qt(0,-O1*.92,0).applyMatrix4(r.matrixWorld).project(e),Fe=[(Te.x+1)/2*xe,(1-Te.y)/2*Ue],ke=[(De.x+1)/2*xe,(1-De.y)/2*Ue],D=ke[0]-Fe[0],Me=ke[1]-Fe[1],be=Math.max(1,D*D+Me*Me),Oe=Un(((Q-Fe[0])*D+(ge-Fe[1])*Me)/be,0,1);return Math.hypot(Q-Fe[0]-D*Oe,ge-Fe[1]-Me*Oe)<Math.max(22,Ue*.025)},me:r,get shown(){return _},seek(Q){x<0&&Ae.start(),x=Math.max(0,Q-1/60),R=x-.001,T=0,Ae.tick(1/60)}};return Ae}var ga=document.createElement("canvas");ga.width=1280;ga.height=512;var kr=new en(ga);kr.anisotropy=8;function Ef(n){let e=ga.getContext("2d");e.clearRect(0,0,1280,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic",e.font="200px Yuji";let t=e.measureText(n).width,i=Math.min(560,200*1180/t);e.font=i+"px Yuji";let s=e.measureText(n);e.fillText(n,640,256+(s.actualBoundingBoxAscent-s.actualBoundingBoxDescent)/2),kr.needsUpdate=!0}var vi=new Bi(new Uint8Array(4),1,1);vi.needsUpdate=!0;async function Sf(){let n=u=>new Promise((h,f)=>{let p=new Image;p.onload=()=>h(p),p.onerror=()=>f(new Error("missing "+u)),p.src=u}),[e,t]=await Promise.all([n("peaks.webp"),n("outline.webp")]),i=e.width,s=e.height,r=document.createElement("canvas");r.width=i,r.height=s;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0);let o=a.getImageData(0,0,i,s).data;a.drawImage(t,0,0);let l=a.getImageData(0,0,i,s).data,c=new Uint8Array(i*s*4);for(let u=0;u<s;u++)for(let h=0;h<i;h++){let f=(u*i+h)*4,p=((s-1-u)*i+h)*4;c[p]=o[f],c[p+1]=o[f+1],c[p+2]=o[f+2],c[p+3]=l[f]}vi.image={data:c,width:i,height:s},vi.magFilter=Mt,vi.minFilter=ci,vi.generateMipmaps=!0,vi.anisotropy=4,vi.dispose(),vi.needsUpdate=!0}function Tf(){let n=new He(new Wn(300,48,32),at({side:$t,depthWrite:!1,depthTest:!1,uniforms:{uClk:{value:kr},uMt:{value:vi},uKOnly:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 vD; uniform sampler2D uClk,uMt; uniform float uZoom,uKOnly;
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
  }`}));return n.renderOrder=-10,n.frustumCulled=!1,n}var Af={Projects:16757575,Career:16739166,Education:11967743,Skills:9226495,Knowledge:9433308,Learning:8316578,Life:16769162,Me:16777215,People:16777215,AIOS:16777215,Daily:11187391,History:11187391},Ec=`uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`,Rf=240,Tt=n=>document.querySelector(n),xi=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);function Cf(n,e,t){let i=[],s=new Map,r=[],a=[],o=[],l=[],c=0,u=-1,h=[],f=null,p=0,v=new ut;v.renderOrder=2,n.add(v);let y={transparent:!0,depthWrite:!1,blending:gi,blendEquation:ai,blendSrc:ss,blendDst:fn,blendSrcAlpha:us,blendDstAlpha:fn},m={uVis:{value:0},uT:{value:0},uPx:{value:devicePixelRatio||1},uOn:{value:0},uClk:{value:kr},uZoom:Re.uZoom,uCam:Re.uCam},d=new st({...y,uniforms:m,vertexShader:Ec+`attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }`}),_=new st({...y,uniforms:m,vertexShader:`attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:Ec+`uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }`}),g=new st({...y,uniforms:{...m,uNoise:Re.uNoise},side:it,vertexShader:"attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Ec+`uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }`}),x=new st({...y,side:it,uniforms:{...m,uM:{value:-1}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }"}),T=new He(new It(1,1),x);T.frustumCulled=!1,T.renderOrder=5,T.visible=!1;let S=0,R=14,I=null,Z=null,M=[];function A(P,O){let N=new Map;P.forEach((k,fe)=>{let ae=k.f||"Home";(N.get(ae)||N.set(ae,[]).get(ae)).push(fe)});let W=[...N].filter(([,k])=>k.length<3);if(W.length>1){let k=W.flatMap(([fe,ae])=>(N.delete(fe),ae));N.set("Me",(N.get("Me")||[]).concat(k))}let G=[...N].sort((k,fe)=>fe[1].length-k[1].length).map(([k,fe],ae)=>({f:k,v:fe,r:.13+.062*Math.sqrt(fe.length),x:Math.cos(ae*2.4)*(.3+.2*ae),y:Math.sin(ae*2.4)*.3}));for(let k=0;k<500;k++)G.forEach((fe,ae)=>{fe.x*=.996,fe.y*=.985,G.forEach((E,b)=>{if(b<=ae)return;let q=E.x-fe.x,pe=(E.y-fe.y)*1.25,de=Math.hypot(q,pe)+1e-4,ce=(fe.r+E.r)*1.04-de;if(ce>0){let Se=ce*.5/de;fe.x-=q*Se,E.x+=q*Se,fe.y-=pe*Se*.8,E.y+=pe*Se*.8}}),fe.y=Math.max(-.62+fe.r,Math.min(.62-fe.r,fe.y))});let ue=new Float32Array(P.length),ne=new Float32Array(P.length);M=[],G.forEach((k,fe)=>{let ae=k.v.length,E=[],b=[];k.v.sort((Le,X)=>O[X]-O[Le]),k.v.forEach((Le,X)=>{let ve=X*2.39996+fe,Ae=Math.sqrt((X+.3)/ae);E.push(Math.cos(ve)*Ae),b.push(Math.sin(ve)*Ae)});let q=new Map(k.v.map((Le,X)=>[Le,X])),pe=r.filter(([Le,X])=>q.has(Le)&&q.has(X)).map(([Le,X])=>[q.get(Le),q.get(X)]),de=1.55/Math.sqrt(ae);for(let Le=0;Le<260;Le++){let X=.06*(1-Le/260),ve=new Float32Array(ae),Ae=new Float32Array(ae);for(let Q=0;Q<ae;Q++){ve[Q]-=E[Q]*.25,Ae[Q]-=b[Q]*.25;for(let ge=Q+1;ge<ae;ge++){let xe=E[Q]-E[ge],Ue=b[Q]-b[ge],Te=Math.hypot(xe,Ue)+.001,De=Math.min(3,(de/Te)**3)*.5;ve[Q]+=xe/Te*De,Ae[Q]+=Ue/Te*De,ve[ge]-=xe/Te*De,Ae[ge]-=Ue/Te*De}}for(let[Q,ge]of pe){let xe=E[ge]-E[Q],Ue=b[ge]-b[Q],Te=Math.hypot(xe,Ue)+.001,De=(Te-de)*.3;ve[Q]+=xe/Te*De,Ae[Q]+=Ue/Te*De,ve[ge]-=xe/Te*De,Ae[ge]-=Ue/Te*De}for(let Q=0;Q<ae;Q++){let ge=Math.hypot(ve[Q],Ae[Q])||1,xe=Math.min(ge*.2,X)/ge;E[Q]+=ve[Q]*xe,b[Q]+=Ae[Q]*xe}}let ce=Math.max(...E.map((Le,X)=>Math.hypot(Le,b[X])),.001)*1.06;k.v.forEach((Le,X)=>{E[X]/=ce,b[X]/=ce,ue[Le]=k.x+E[X]*k.r,ne[Le]=k.y+b[X]*k.r});let Se=new Set(pe.map(([Le,X])=>Le<X?Le+","+X:X+","+Le)),we=Array(ae).fill(1e9),Pe=Array(ae).fill(-1),ze=Array(ae).fill(!1);we[0]=0;for(let Le=0;Le<ae;Le++){let X=-1;for(let ve=0;ve<ae;ve++)!ze[ve]&&(X<0||we[ve]<we[X])&&(X=ve);ze[X]=!0,Pe[X]>=0&&M.push([k.v[Pe[X]],k.v[X]]);for(let ve=0;ve<ae;ve++)if(!ze[ve]){let Ae=Math.hypot(E[ve]-E[X],b[ve]-b[X])*(Se.has(X<ve?X+","+ve:ve+","+X)?.55:1);Ae<we[ve]&&(we[ve]=Ae,Pe[ve]=X)}}});let w=Math.max(...G.map(k=>Math.abs(k.x)+k.r)),Y=Math.max(...G.map(k=>Math.abs(k.y)+k.r)),H=.47*Math.min(1.5,Math.max(1,innerWidth/innerHeight/1.54)),$=(k,fe)=>{let ae=-.255+H+k/w*H,E=.35+fe/Y*.15;return new U(Math.sin(ae)*Math.cos(E),Math.sin(E),-Math.cos(ae)*Math.cos(E)).multiplyScalar(Rf)};return{pos:P.map((k,fe)=>$(ue[fe],ne[fe])),areas:G.map((k,fe)=>({f:k.f,n:k.v.length,k:fe*.618%1,q:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([ae,E])=>$(k.x+ae*k.r*1.55,k.y+E*k.r*1.55)),p:$(k.x,k.y)}))}}let F=null;function J(P){F=P,u=-1,c=0,v.clear(),s=new Map(P.map((X,ve)=>[X.t.toLowerCase(),ve])),r=[];let O=new Set;P.forEach((X,ve)=>X.l.forEach(Ae=>{let Q=s.get(Ae.toLowerCase());if(Q==null||Q===ve)return;let ge=ve<Q?ve+","+Q:Q+","+ve;O.has(ge)||(O.add(ge),r.push([ve,Q]))}));let N=new Array(P.length).fill(0);r.forEach(([X,ve])=>{N[X]++,N[ve]++});let{pos:W,areas:G}=A(P,N);i=P.map((X,ve)=>({...X,p:W[ve],deg:N[ve],c:new Be(Af[X.f]??14673646)}));let ue=new Ke,ne=i.length,w=new Set(G.flatMap(X=>i.map((ve,Ae)=>[ve,Ae]).filter(([ve])=>(ve.f||"Home")===X.f).sort((ve,Ae)=>Ae[0].deg-ve[0].deg).slice(0,X.n>14?2:1).map(ve=>ve[1]))),Y=i.map((X,ve)=>w.has(ve)?1:0);ue.setAttribute("big",new Ee(Y,1)),ue.setAttribute("position",new Ee(i.flatMap(X=>X.p.toArray()),3)),ue.setAttribute("color",new Ee(i.flatMap(X=>X.c.toArray()),3)),ue.setAttribute("size",new Ee(i.map((X,ve)=>Y[ve]?34+Math.min(18,X.deg):9+Math.min(7,Math.sqrt(X.deg)*1.9)),1)),ue.setAttribute("seed",new Ee(i.map((X,ve)=>ve*.618%1),1)),ue.setAttribute("hot",new Ee(new Float32Array(ne),1)),I=new di(ue,d),I.frustumCulled=!1;let H=new Set(M.map(([X,ve])=>X<ve?X+","+ve:ve+","+X)),$=r.filter(([X,ve])=>!H.has(X+","+ve));a=M.concat($),o=a.map((X,ve)=>ve<M.length?.4:0);let k=new Set(r.map(X=>X.join()));l=a.map(([X,ve])=>k.has(X<ve?X+","+ve:ve+","+X));let fe=new Ke,ae=[],E=[],b=[],q=[],pe=[];a.forEach(([X,ve],Ae)=>{ae.push(...i[X].p.toArray(),...i[ve].p.toArray());let Q=i[X].c.clone().lerp(i[ve].c,.5).lerp(new Be(14674674),.35);E.push(...Q.toArray(),...Q.toArray()),b.push(o[Ae],o[Ae]),q.push(0,1);let ge=Ae*.618%1;pe.push(ge,ge)});let de=(X,ve,Ae)=>fe.setAttribute(X,new Ee(ve,Ae));de("position",ae,3),de("color",E,3),de("a",b,1),de("t",q,1),de("k",pe,1),Z=new er(fe,_),Z.frustumCulled=!1;let ce=new Ke,Se=[],we=[],Pe=[],ze=[];G.forEach(X=>{let ve=new Be(Af[X.f]??14673646);for(let Ae of[0,1,2,0,2,3])Se.push(...X.q[Ae].toArray()),we.push(...[[0,0],[1,0],[1,1],[0,1]][Ae]),Pe.push(...ve.toArray()),ze.push(X.k)}),ce.setAttribute("position",new Ee(Se,3)),ce.setAttribute("uv",new Ee(we,2)),ce.setAttribute("color",new Ee(Pe,3)),ce.setAttribute("k",new Ee(ze,1));let Le=new He(ce,g);Le.frustumCulled=!1,Le.renderOrder=4,I.renderOrder=Z.renderOrder=5,v.add(Le,Z,I,T)}function L(P){if(P===u||!I)return;u=P;let O=I.geometry.attributes.hot,N=Z.geometry.attributes.a;O.array.fill(0);for(let G=0;G<o.length;G++)N.array[G*2]=N.array[G*2+1]=P<0?o[G]:o[G]*.3;c=P<0?0:1,P>=0&&(O.array[P]=1,a.forEach(([G,ue],ne)=>{l[ne]&&(G===P||ue===P)&&(N.array[ne*2]=N.array[ne*2+1]=.95,O.array[G===P?ue:G]=.75)})),O.needsUpdate=N.needsUpdate=!0;let W=Tt("#star");P<0?W.classList.remove("on"):(W.textContent=i[P].t,W.classList.add("on"))}let B=new U;function V(P,O){if(p<.3||!i.length||document.body.classList.contains("open")||document.body.classList.contains("leaf"))return-1;let N=-1,W=225;for(let G=0;G<i.length;G++){if(B.copy(i[G].p).add(v.position).project(e),B.z>1)continue;let ue=(B.x+1)/2*innerWidth,ne=(1-B.y)/2*innerHeight,w=(ue-P)**2+(ne-O)**2;w<W&&(W=w,N=G)}if(N>=0){B.copy(i[N].p).add(v.position).project(e);let G=Tt("#star");G.style.left=(B.x+1)/2*innerWidth+"px",G.style.top=(1-B.y)/2*innerHeight+"px"}return N}function te(P){P=P.replace(/^---\n[\s\S]*?\n---\n/,"");let O=[],N=P.split(`
`),W=null,G=null,ue=!1,ne=Y=>xi(Y).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g,(H,$,k)=>`<a class="wl${s.has($.toLowerCase())?"":" miss"}" data-t="${xi($)}">${xi(k||$)}</a>`).replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\{([^}]+)\}/g,"<mark>{$1}</mark>"),w=()=>{W&&(O.push(`</${W}>`),W=null),G&&(O.push("</table>"),G=null)};for(let Y of N){let H=Y.trimEnd();if(H.startsWith("```")){w(),ue=!ue,O.push(ue?"<pre>":"</pre>");continue}if(ue){O.push(xi(H));continue}let $;if($=H.match(/^(#{1,3})\s+(.*)/))w(),O.push(`<h${$[1].length}>${ne($[2])}</h${$[1].length}>`);else if(/^\|.*\|$/.test(H)){if(/^\|[\s:-]+\|/.test(H)&&!/[a-z0-9]/i.test(H))continue;G||(W&&(O.push(`</${W}>`),W=null),O.push("<table>"),G=1),O.push("<tr>"+H.slice(1,-1).split("|").map(k=>`<td>${ne(k.trim())}</td>`).join("")+"</tr>")}else if(($=H.match(/^\s*[-*]\s+(.*)/))||($=H.match(/^\s*\d+\.\s+(.*)/))){let k=/^\s*\d+\./.test(H)?"ol":"ul";G&&(O.push("</table>"),G=null),W!==k&&(W&&O.push(`</${W}>`),O.push(`<${k}>`),W=k),O.push(`<li>${ne($[1])}</li>`)}else/^>\s?/.test(H)?(w(),O.push(`<blockquote>${ne(H.replace(/^>\s?/,""))}</blockquote>`)):H.trim()?(w(),O.push(`<p>${ne(H)}</p>`)):w()}return w(),O.join("")}function K(P){document.body.classList.toggle("leaf",P),P?(L(-1),f||ee()):f=null}function ee(){f=null,Tt("#lt").textContent="Notes",Tt("#lobs").hidden=!0;let P=Tt("#lfind").value.trim().toLowerCase(),O=P?i.filter(N=>N.t.toLowerCase().includes(P)||N.f.toLowerCase().includes(P)):[...i].sort((N,W)=>W.deg-N.deg).slice(0,40);Tt("#lbody").innerHTML=(h.length&&!P?`<h3>Today's 3</h3><ol>${h.map(N=>`<li>${te(N).replace(/^<p>|<\/p>$/g,"")}</li>`).join("")}</ol>`:"")+`<h3>${P?"Found":"Most linked"}</h3><ul class="idx">${O.map(N=>`<li><a class="wl" data-t="${xi(N.t)}">${xi(N.t)}</a><span>${xi(N.f||"Home")}</span></li>`).join("")||"<li>No note by that name.</li>"}</ul>`,Tt("#lfind").parentElement.hidden=!1}function re(P){t({type:"note",title:P}),document.body.classList.add("leaf"),L(-1)}function oe(P){if(!P.text){Tt("#lbody").innerHTML=`<p>Couldn't open \u201C${xi(P.title)}\u201D.</p>`;return}f=P.title,Tt("#lt").textContent=P.title,Tt("#lobs").hidden=!1,Tt("#lfind").parentElement.hidden=!0,Tt("#lbody").innerHTML=te(P.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/,"")),Tt("#lbody").scrollTop=0}let he=innerWidth/innerHeight,ye=0;addEventListener("resize",()=>{clearTimeout(ye),ye=setTimeout(()=>{let P=innerWidth/innerHeight;Math.abs(P-he)>.15&&F&&(he=P,J(F))},400)}),Tt("#lbody").addEventListener("click",P=>{let O=P.target.closest("a");O&&(O.dataset.t?re(O.dataset.t):O.dataset.u&&t({type:"url",url:O.dataset.u}))}),Tt("#lclose").onclick=()=>K(!1),Tt("#lback").onclick=()=>{f?ee():K(!1)},Tt("#lobs").onclick=()=>f&&t({type:"obsidian",title:f}),Tt("#lfind").oninput=ee,Tt("#lcap").addEventListener("keydown",P=>{if(P.key==="Enter"&&!P.shiftKey){P.preventDefault();let O=P.target.value.trim();O&&(t({type:"capture",text:O}),P.target.value="",P.target.placeholder="Saved to today\u2019s note \u2713",setTimeout(()=>P.target.placeholder="Jot a note \u2014 Enter saves it to today",2400))}}),addEventListener("keydown",P=>{P.key==="Escape"&&document.body.classList.contains("leaf")&&(P.stopPropagation(),K(!1))},!0);function z(P){h=P||[];let O=Tt("#today3");O.innerHTML=h.length?h.map(N=>`<li><span>${xi(N.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/\*\*/g,""))}</span></li>`).join(""):""}return{group:v,get count(){return i.length},receive(P){if(P.type==="vault"){P.notes=P.notes.filter(N=>N.f!=="Daily"&&N.f!=="History");let O=JSON.stringify(P.notes.map(N=>[N.t,N.l.length]));O!==this._k&&(this._k=O,J(P.notes)),z(P.today),!f&&document.body.classList.contains("leaf")&&ee()}else P.type==="noteText"&&oe(P)},tick(P,O,N){v.position.copy(e.position);let W=N?0:.16+.84*(1-Math.min(1,Re.uDay.value*1.6));if(p+=(W-p)*Math.min(1,P*2),m.uVis.value=p,m.uT.value=O,m.uOn.value+=(c-m.uOn.value)*Math.min(1,P*6),S+=P,S>R&&p>.6){S=0,R=18+Math.random()*40;let G=-.35+Math.random()*.8,ue=.42+Math.random()*.12,ne=new U(Math.sin(G)*Math.cos(ue),Math.sin(ue),-Math.cos(G)*Math.cos(ue));T.position.copy(ne).multiplyScalar(Rf),T.lookAt(e.position.clone().sub(v.position)),T.rotateZ(-.35-Math.random()*.5+(Math.random()<.4?Math.PI+.8:0)),T.scale.set(62,5,1),T.visible=!0}T.visible&&(x.uniforms.uM.value=S/.95,S>.95&&(T.visible=!1)),v.visible=p>.01},move(P,O){let N=V(P,O);return L(N),N>=0},click(P,O){let N=V(P,O);return N<0?!1:(re(i[N].t),!0)},panel:K,open:re}}function Pf(){let n=new It(220,84,150,90);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let e=new He(n,at({vertexShader:"varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return e.frustumCulled=!1,e}function Sc(n,e,t,i,s,r,a,o,l,c){let u=Dn(c),h=new Wt,f=[],p=[];for(let d=0;d<=l;d++){let _=d/l;if(f.push(-1,_,0,1,_,0),d<l){let g=d*2;p.push(g,g+1,g+2,g+1,g+3,g+2)}}h.setAttribute("position",new Ee(f,3)),h.setIndex(p);let v=new Float32Array(n*4),y=new Float32Array(n*4);for(let d=0;d<n;d++)v.set([u()*e,t+(i-t)*Math.pow(u(),s),r+(a-r)*Math.pow(u(),1.5),u()*6.283],d*4),y.set([u(),u(),u(),o*(.6+.7*u())],d*4);h.setAttribute("aO",new gt(v,4)),h.setAttribute("aQ",new gt(y,4)),h.instanceCount=n;let m=new He(h,at({side:it,uniforms:{uW:{value:e}},vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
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
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));return m.frustumCulled=!1,m}function V1(){let n=document.createElement("canvas");n.width=256,n.height=512;let e=n.getContext("2d"),t=Dn(99);e.lineCap="round";let i=r=>[70+70*r*r,505-455*r];for(let r=0;r<19;r++){let a=.12+.82*r/19,[o,l]=i(a),c=r%2?1:-1,u=(150-70*a)*(.8+.4*t());for(let h=0;h<34;h++){let f=h/34,p=o+c*18*Math.sin(f*2.2)+f*u*.5,v=l-u*.86*f+f*f*u*.42;for(let y=0;y<5;y++){let m=-1.15+t()*1.7,d=9+t()*17;e.strokeStyle=`rgba(255,255,255,${.22+.4*t()})`,e.lineWidth=.7+t()*1.1,e.beginPath(),e.moveTo(p,v),e.lineTo(p+Math.cos(m)*d,v+Math.sin(m)*d),e.stroke()}}}let s=new en(n);return s.anisotropy=4,s}function Lf(n,e,t,i,s,r){let a=Dn(r),o=new Wt,l=[],c=[],u=7;for(let m=0;m<=u;m++)if(l.push(-.5,m/u,0,.5,m/u,0),m<u){let d=m*2;c.push(d,d+1,d+2,d+1,d+3,d+2)}o.setAttribute("position",new Ee(l,3)),o.setIndex(c);let h=new Float32Array(n*4),f=new Float32Array(n*2),p=[];for(let m=0;m<n;m++)p.push([a()*e,t+(i-t)*Math.pow(a(),s),.95+.75*a(),a()*6.28]);p.sort((m,d)=>m[1]-d[1]),p.forEach((m,d)=>{h.set(m,d*4),f.set([a(),a()],d*2)}),o.setAttribute("aO",new gt(h,4)),o.setAttribute("aQ",new gt(f,2)),o.instanceCount=n;let v=m=>{let d=new He(o,at({side:it,transparent:!m,depthWrite:m,uniforms:{uW:{value:e},uT:{value:m?null:V1()}},vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${m?"float t=position.y*.74; float w=.007;":"float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);"}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${m?"vec3 c=cInk+vec3(.06,.05,.03); float al=1.;":`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));return d.frustumCulled=!1,d.renderOrder=m?0:3,d},y=new ut;return y.add(v(!0),v(!1)),y}function G1(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d"),t=Dn(321);e.lineCap="round",e.lineJoin="round";let i=256,s=338,r=(l,c,u,h,f)=>{let p=[];for(let v=0;v<=22;v++){let y=v/22,m=l+u*y*y*1.9,d=c*y;p.push([v?p[v-1][0]+Math.cos(m)*c/22:i+Math.cos(l)*9,v?p[v-1][1]+Math.sin(m)*c/22:s+Math.sin(l)*7])}for(let v=1;v<p.length;v++){let y=v/p.length,m=h*Math.sin(Math.PI*Math.min(1,.16+y*.84))*(1+.22*Math.sin(y*21+l*9)),d=f*(.55+.6*Math.sin(y*2.6));e.strokeStyle=`rgb(${Math.min(255,120+135*d)|0},${8+46*d*d|0},${14+38*d*d|0})`,e.lineWidth=Math.max(1.2,m),e.beginPath(),e.moveTo(...p[v-1]),e.lineTo(...p[v]),e.stroke()}e.strokeStyle=`rgba(255,${120*f|0},${96*f|0},.45)`,e.lineWidth=1,e.beginPath(),p.forEach((v,y)=>y?e.lineTo(v[0]-1,v[1]-1.2):e.moveTo(...v)),e.stroke()},a=l=>{let c=172+t()*50,u=l<-Math.PI/2?-1:1,h=i+Math.cos(l)*c*1.05,f=s+Math.sin(l)*c*.86-18,p=i+Math.cos(l)*c*.95,v=s+Math.sin(l)*c*.25+12;e.strokeStyle="rgba(196,26,34,.92)",e.lineWidth=2.5,e.beginPath(),e.moveTo(i,s),e.quadraticCurveTo(p,v,h,f),e.stroke(),e.fillStyle="#5b1416",e.beginPath(),e.ellipse(h,f,5.4,2.3,l+.9*u,0,7),e.fill(),e.fillStyle="rgba(240,190,90,.8)",e.fillRect(h-1,f-1,2,2)};e.strokeStyle="#31402a",e.lineWidth=8,e.beginPath(),e.moveTo(i,s),e.lineTo(i+3,512),e.stroke(),e.strokeStyle="rgba(130,150,96,.6)",e.lineWidth=2,e.beginPath(),e.moveTo(i-2,s),e.lineTo(i+1,512),e.stroke();for(let l=0;l<17;l++)a(-Math.PI*(.04+.92*(l+t()*.5)/17));for(let l=0;l<2;l++)for(let c=0;c<19;c++){let u=(c+.5+(t()-.5)*.6)/19,h=-Math.PI*(.02+.96*u),f=u<.5?1:-1;r(h,(l?118:142)*(.82+.32*t()),f*(l?.62:.78)*(.7+.7*t())*(.55+.9*Math.abs(u-.5)*1.4),l?7.2:6,l?.6+.5*t():.25+.4*t())}let o=new en(n);return o.anisotropy=8,o}function If(n,e,t){let i=Dn(t),s=new Wt;s.setAttribute("position",new Ee([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=[],a=[];for(let l=0;l<16;l++)a.push([i()*e,4-13*Math.pow(i(),1.2)]);for(let l=0;l<n;l++){let c=a[l%16],u=i()*6.28,h=Math.sqrt(i())*1.5;r.push([c[0]+Math.cos(u)*h*1.5,Math.min(4.2,c[1]+Math.sin(u)*h*.8),.62+.3*i(),i()*6.28])}r.sort((l,c)=>l[1]-c[1]),s.setAttribute("aO",new gt(new Float32Array(r.flat()),4)),s.instanceCount=n;let o=new He(s,at({side:it,transparent:!0,depthWrite:!1,uniforms:{uW:{value:e},uT:{value:G1()}},vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));return o.frustumCulled=!1,o.renderOrder=2,o}var or={uPet:{value:0},uMuch:{value:1},cA:{value:new Be},cB:{value:new Be}};function Df(n){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d");t.fillStyle="#fff",t.save(),t.translate(64,70),t.beginPath();for(let o=0;o<7;o++){let l=-Math.PI/2+(o-3)*.74,c=[34,46,56,62,56,46,34][o];t.moveTo(0,0),t.quadraticCurveTo(Math.cos(l-.3)*c*.6,Math.sin(l-.3)*c*.6,Math.cos(l)*c,Math.sin(l)*c),t.quadraticCurveTo(Math.cos(l+.3)*c*.6,Math.sin(l+.3)*c*.6,0,0)}t.fill(),t.fillRect(-1.5,0,3,44),t.restore(),t.translate(192,64),t.beginPath(),t.moveTo(0,50),t.bezierCurveTo(-46,22,-44,-34,-12,-50),t.lineTo(0,-36),t.lineTo(12,-50),t.bezierCurveTo(44,-34,46,22,0,50),t.fill();let i=Dn(5),s=new Wt;s.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=i();s.setAttribute("aO",new gt(r,4)),s.instanceCount=n;let a=new He(s,at({side:it,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new en(e)},...or},vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return a.frustumCulled=!1,a.renderOrder=5,a}function Uf(n=210){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.fillStyle="#fff",t.translate(32,32),t.beginPath(),t.moveTo(0,28),t.bezierCurveTo(-26,12,-24,-20,-6,-28),t.lineTo(0,-20),t.lineTo(6,-28),t.bezierCurveTo(24,-20,26,12,0,28),t.fill();let i=Dn(83),s=new Wt;s.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),s.setIndex([0,1,2,1,3,2]);let r=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n*4;l++)r[l]=i(),a[l]=i();s.setAttribute("aO",new gt(r,4)),s.setAttribute("aQ",new gt(a,4)),s.instanceCount=n;let o=new He(s,at({side:it,transparent:!0,depthWrite:!1,uniforms:{uT:{value:new en(e)},uAge:{value:-1},uFrom:{value:new U}},vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o}function Nf(n=90){let e=Dn(61),t=new Wt;t.setAttribute("position",new Ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new gt(i,4)),t.instanceCount=n;let s=new He(t,at({transparent:!0,depthWrite:!1,blending:Qt,uniforms:{uAmt:{value:0}},vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }"}));return s.frustumCulled=!1,s.renderOrder=8,s}function Ff(n=11){let e=new Wt,t=[],i=[],s=[],r=u=>{let h=t.length/3;[[0,.1,-.02],[0,-.16,0],[.3,.13,0],[.3,-.1,0],[.66,.05,0],[.66,-.09,0],[1,-.16,0]].forEach(f=>{t.push(f[0]*u,0,f[1]),i.push(f[0])}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(f=>s.push(...f.map(p=>h+p)))};r(1),r(-1);let a=t.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(u=>{t.push(...u),i.push(0)}),[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(u=>s.push(...u.map(h=>a+h))),e.setAttribute("position",new Ee(t,3)),e.setAttribute("aX",new Ee(i,1)),e.setIndex(s);let o=Dn(17),l=new Float32Array(n*4);for(let u=0;u<n;u++){let h=Math.ceil(u/2),f=u%2?1:-1;l.set([-h*1.5+(o()-.5)*.6,(o()-.5)*.7-h*.1,f*h*1.15+(o()-.5)*.5,o()],u*4)}e.setAttribute("aO",new gt(l,4)),e.instanceCount=n;let c=new He(e,at({side:it,uniforms:{uAt:{value:new U},uDir:{value:1},uSz:{value:1}},vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:"varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }"}));return c.frustumCulled=!1,c.visible=!1,c}function Of(){let n=new ut;return[-5,-11,-19,-30].forEach((e,t)=>{let i=new It(130,4.5+t*1.6),s=new He(i,at({transparent:!0,depthWrite:!1,uniforms:{uZ:{value:e},uA:{value:[.26,.36,.46,.5][t]}},vertexShader:"uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));s.frustumCulled=!1,s.renderOrder=1,n.add(s)}),n}function zf(n=7){let t=new Wt,i=[],s=[];for(let a=0;a<=220;a++)if(i.push(a/220,-1,0,a/220,1,0),a<220){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}t.setAttribute("position",new Ee(i,3)),t.setIndex(s),t.setAttribute("aI",new gt(new Float32Array([...Array(n).keys()]),1)),t.instanceCount=n;let r=new He(t,at({side:it,transparent:!0,depthWrite:!1,vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }"}));return r.frustumCulled=!1,r.renderOrder=6,r}function Bf(n=3400){let e=Dn(77),t=new Wt;t.setAttribute("position",new Ee([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new Float32Array(n*4);for(let r=0;r<n*4;r++)i[r]=e();t.setAttribute("aO",new gt(i,4)),t.instanceCount=n;let s=new He(t,at({side:it,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }"}));return s.frustumCulled=!1,s.renderOrder=7,s}var Tc={Action:["#8f1216","#f1e6cf"],Adventure:["#1f4a3a","#f1e6cf"],Creative:["#e9dfc8","#17181a"],Puzzle:["#4a2350","#f3e3c6"],Racing:["#c46a12","#1a1410"],Sandbox:["#16384a","#f1e6cf"],Social:["#1a1817","#d8a650"],Sports:["#2b5f86","#f6eedb"],Strategy:["#5a3a1c","#f1e0bd"],Other:["#3c4448","#f1e6cf"]},va=13,kf=2.95,W1=.35,q1=n=>new Promise(e=>{if(!n)return e(null);let t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function X1(n,e){let s=document.createElement("canvas");s.width=512,s.height=1536;let r=s.getContext("2d"),[a,o]=n.add?Tc.Creative:Tc[n.genre]||Tc.Other;r.fillStyle=a,r.fillRect(0,0,512,1536);let l=e*77+9,c=()=>(l=l*16807%2147483647)/2147483647;r.globalAlpha=.06;for(let p=0;p<900;p++)r.fillStyle=c()>.5?"#000":"#fff",c()>.5?r.fillRect(0,c()*1536,512,1):r.fillRect(c()*512,0,1,1536);r.globalAlpha=1,r.fillStyle=o,r.globalAlpha=.92,r.fillRect(0,1386,512,12),r.fillRect(0,1414,512,5),n.add||(r.globalAlpha=.95,r.font="76px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.genre,512/2,62)),r.beginPath(),r.arc(512/2,300,176,0,7),r.lineWidth=13,r.strokeStyle=o,r.setLineDash([]),r.stroke(),r.globalAlpha=1;let u=n.add?null:await q1(n.icon);u?r.drawImage(u,512/2-128,172,256,256):(r.fillStyle=o,r.font="230px Yuji",r.textAlign="center",r.textBaseline="middle",r.fillText(n.add?"+":n.name[0],512/2,308)),r.save(),r.translate(512/2,540),r.rotate(Math.PI/2),r.fillStyle=o,r.textAlign="left",r.textBaseline="middle";let h=216;do r.font=h+"px Yuji",h-=6;while(r.measureText(n.name).width>830&&h>50);r.fillText(n.name,0,0),r.restore();let f=new en(s);return f.colorSpace=Rt,f.anisotropy=8,f}async function Hf(n){let e=new ut;for(let t=0;t<n.length;t++){let i=new ut,s=n[t].x,r=W1-t%2*.55,a=_n(s,r);i.position.set(s-.62,a,r),i.rotation.z=(t%3-1)*.018;let o=at({vertexShader:"varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }"}),l=new He(new Ln(.022,.03,3.75,10),o);l.position.y=1.8;let c=new He(new Ln(.015,.015,1.16,8),o);c.rotation.z=Math.PI/2,c.position.set(.54,3.56,0);let u={uT:{value:await X1(n[t],t)},uS:{value:t*2.7},uHot:{value:0}},h=new It(1.02,2.95,26,44);h.translate(.54,-1.475,0);let f=new He(h,at({uniforms:u,side:it,vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));f.frustumCulled=!1,i.add(l,c,f);let p=new He(new It(1.2,3.2),new Ks({visible:!1}));p.position.set(.54,2.05,.1),p.userData.k=t,i.add(p),i.userData={u,hit:p,target:0},e.add(i)}return e}function Vf(n,e,t,i){let s=t*7919+13,r=()=>(s=s*16807%2147483647)/2147483647,a=(c,u)=>c+r()*(u-c),o="",l=(c,u,h,f,p)=>{let v=Math.max(6,(u-c)/14|0),y=[],m=[];for(let d=0;d<=v;d++){let _=d/v,g=f*(1-.85*_**5)*(_<.06?.7+5*_:1),x=(r()-.5)*f*.35,T=Math.sin(_*2.6)*-e*.035;y.push([c+(u-c)*_,h+T-g/2+x]),m.unshift([c+(u-c)*_,h+T+g/2+x*.5])}o+=`<path opacity="${p.toFixed(2)}" d="M${y.concat(m).map(d=>d.map(_=>_.toFixed(1))).join("L")}Z"/>`};for(let c=0;c<15;c++){let u=c/14,h=Math.abs(u-.5)<.27;l(n*a(0,h?.02:.08),n*(h?a(.9,.99):a(.6,.97)),e*(.17+.66*u),e*(h?a(.13,.2):a(.04,.11)),h?a(.9,1):a(.3,.75))}for(let c=0;c<9;c++)l(n*a(.7,.88),n*a(.93,1),e*a(.2,.8),a(.8,2.4),a(.4,.8));return`<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="${i}">${o}</svg>`}var Xf=n=>new Be(n),Gf=Xf(9428208),Wf=Xf(15986402),qf=20261225,tn=()=>(qf=qf*16807%2147483647)/2147483647,Yf=()=>{for(;;){let n=new U(tn()*2-1,tn()*2-1,tn()*2-1);if(n.lengthSq()<1)return n}},Y1=()=>Yf().normalize().multiplyScalar(9+tn()*9),Zf=329741,Hr=2100;function $f(){let n=new Gn,e=new Ct(38,1,.1,80),t=new ut;n.add(t);let i=[],s=new Map,r=.25,a=g=>[g.x,g.y,g.z].map(x=>Math.floor(x/r)).join();for(;i.length<Hr;){let g=Yf().normalize(),x=tn()<.74,T=g.x<0?-1:1,S=1+.085*Math.sin(g.y*11+3*Math.sin(g.z*7))+.06*Math.sin(g.z*15+g.x*9),R=(x?.93+tn()*.09:Math.cbrt(tn())*.88)*S,I=new U(g.x*1.12,g.y*.98,g.z*1.22).multiplyScalar(R*1.42);I.x+=T*.09,I.y<-.7&&I.multiplyScalar(.93);let Z={p:I,f:Y1(),k:tn(),s:x?.55+tn()*.75:.4+tn()*.5,c:Gf.clone().lerp(Wf,tn()*.6).multiplyScalar(x?.95:.6)};tn()<.03&&(Z.s=2.1,Z.c=Wf.clone()),Z.n=i.length,i.push(Z);let M=a(I);(s.get(M)||s.set(M,[]).get(M)).push(Z)}let o=[];for(let g of i){let[x,T,S]=a(g.p).split(",").map(Number),R=[];for(let I=-1;I<2;I++)for(let Z=-1;Z<2;Z++)for(let M=-1;M<2;M++)for(let A of s.get([x+I,T+Z,S+M].join())||[]){let F=A.p.distanceTo(g.p);A!==g&&F<r&&R.push([F,A])}R.sort((I,Z)=>I[0]-Z[0]).slice(0,4).forEach(([,I])=>{(I.k>g.k||tn()<.4)&&(o.push([g,I]),tn()<.06&&tn())})}let l={uG:{value:0},uB:{value:0},uHot:{value:new U(1,.17,.06)},uPx:{value:1},uGlow:{value:0},uAsp:{value:1},uTi:{value:0}},c=new Gt(new Float32Array(Hr*3),3),u=`uniform float uG,uB,uPx,uTi; attribute vec3 from; attribute float seed; varying float vG;
    vec3 place(){ float s=seed; vec3 p=position+vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,n=normalize(p);
      if(uB<=0.){ vG=0.; float k=clamp((uG*1.25-s*.25)/.62,0.,1.),m=k*k*(3.-2.*k),e=clamp((uG-.42-.10*fract(s*5.3))/.48,0.,1.); e*=e*e; float a=s*151.+uG*2.6+e*7.,R=(1.55+1.5*pow(fract(s*9.7),1.6))*(1.-e); vec3 o=vec3(cos(a)*R,sin(a)*R,sin(a*2.+s*20.)*.5*(1.-e)),q=mix(from,o,m); q.xy+=vec2(sin(uTi*3.+s*40.),cos(uTi*2.6+s*55.))*.14*k*(1.-k); return q+n*.05*e; }
      float b=uB,rest=1.-smoothstep(.7,1.,b); vG=smoothstep(0.,.92,b); float f=exp(-b*6.5)*cos(b*9.5)*rest,fly=pow(b,.55)*pow(1.-b,2.6)*pow(fract(s*17.),5.)*15.; return p*(1.-f)+n*fly; }`,h={transparent:!0,depthWrite:!1,depthTest:!1,blending:Qt,uniforms:l},f=new Ke,p=(g,x,T,S)=>g.setAttribute(x,new Ee(S,T));p(f,"position",3,i.flatMap(g=>g.p.toArray())),p(f,"color",3,i.flatMap(g=>g.c.toArray())),p(f,"size",1,i.map(g=>g.s)),p(f,"seed",1,i.map(g=>g.k)),f.setAttribute("from",c);let v=new di(f,new st({...h,vertexShader:u+`attribute vec3 color; attribute float size; uniform vec3 uHot; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=uB>0.?1.:smoothstep(0.,.10,uG*1.25-seed*.25),hot=1.-smoothstep(.25,.9,vG); vC=mix(color,mix(uHot,vec3(1.,.93,.84),uB>0.?exp(-uB*9.):uG*uG*.6),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }"})),y=f.clone();for(let g of["position","seed"])y.setAttribute(g,f.attributes[g]);y.setAttribute("from",c),y.setIndex(o.flatMap(([g,x])=>[g.n,x.n]));let m=new er(y,new st({...h,vertexShader:u+"varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; float q=uB-.16-.42*fract(seed*5.7); vA=(.15*smoothstep(0.,.2,q)+.75*exp(-q*q*260.)*step(.001,uB))*smoothstep(-26.,-9.,m.z); }",fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(${Gf.toArray().map(g=>g.toFixed(5)).join()},vA); }`})),d=new He(new It(9,7.4),new st({...h,vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }"}));d.renderOrder=-1;for(let g of[d,v,m])g.frustumCulled=!1,t.add(g);function _(g,x,T,S,R=0){e.aspect=l.uAsp.value=g/x,e.fov=g/x>1.2?38:60,e.position.set(0,0,(g/x>2?11.4:12.6)-R),e.lookAt(0,.05,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.uPx.value=T*x/956,t.rotation.set(.06,S,0),t.updateMatrixWorld()}return{scene:n,cam:e,mind:t,U:l,from:c,frame:_}}var Z1=n=>Math.min(1,Math.max(0,n)),$1=(n,e,t)=>{let i=Z1((t-n)/(e-n));return i*i*(3-2*i)};function xa(n,e){let t=new Bt(4,4,{samples:4,depthBuffer:!1}),i=new Be,s={t:{value:t.texture},uBk:{value:0},uG:{value:0},uB:{value:0},uAs:{value:1},uHot:{value:e}},r=new Xn(new st({uniforms:s,transparent:!0,depthTest:!1,depthWrite:!1,blending:gi,blendSrc:fn,blendDst:rs,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uBk,uG,uB,uAs; uniform vec3 uHot; varying vec2 v; float hh(float x){ return fract(sin(x*127.1)*43758.5453); } float n1(float x){ float i=floor(x),f=fract(x); return mix(hh(i),hh(i+1.),f*f*(3.-2.*f)); }
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-vec2(0.,-.012); float r=length(p),a=atan(p.y,p.x),end=1.-smoothstep(.55,1.,uB); vec3 c=texture2D(t,v).rgb,o=vec3(0.);
      if(uB<=0.){ float g=pow(uG,4.),dim=1.-smoothstep(.965,1.,uG)*.75; o=(mix(uHot,vec3(1.,.93,.84),g)*(exp(-r*mix(9.,26.,g))*.9*g+exp(-r*r*mix(900.,5000.,uG))*2.2*smoothstep(.35,.9,uG)))*dim; o+=vec3(1.,.9,.8)*exp(-abs(p.y)*340.)*exp(-abs(p.x)*5.)*g*dim*.9; }
      else { float R=2.7*pow(uB,.62),w=mix(.035,.22,uB),d=(r-R)/w,ring=exp(-d*d)*(d>0.?1.:1.)+.35*exp(-max(-d,0.)*.9)*step(d,0.)*step(uB,.6); float sp=.45+1.1*n1(a*7.+4.)*n1(a*19.+9.); 
        o+=mix(vec3(1.,.95,.88),vec3(.30,.72,.85),smoothstep(.0,.35,uB))*ring*sp*exp(-uB*6.5)*1.15; // the front
        o+=vec3(1.,.96,.9)*(exp(-uB*26.)*.75+exp(-uB*7.)*exp(-r*mix(2.2,7.,uB))*1.5); // the light of it
        float ray=pow(n1(a*11.+1.7),5.)+.7*pow(n1(a*31.+8.),7.); o+=mix(vec3(1.,.86,.7),vec3(.56,.86,.94),smoothstep(0.,.3,uB))*ray*exp(-r*1.5)*smoothstep(0.,.12,r)*exp(-uB*8.)*2.2; 
        // where the front passes, the picture splits a little into its colours
        vec2 q=normalize(p+1e-4)*.012*exp(-d*d*.5)*end/vec2(uAs,1.); c=vec3(texture2D(t,v+q).r,c.g,texture2D(t,v-q).b); }
      gl_FragColor=vec4(c+o*end+uBk*vec3(${[16,8,0].map(o=>((Zf>>o&255)/255).toFixed(5)).join()}),uBk); }`}));function a(o,l,c,{g:u,b:h,back:f,t:p,seats:v}){let y=o.getPixelRatio(),m=Math.round(l*y),d=Math.round(c*y);(t.width!==m||t.height!==d)&&t.setSize(m,d);let _=Math.pow(1-h,3);n.frame(l,c,y,h>0?-2.6*_:0,5.2*Math.pow(1-h,2.4)),h<=0&&v&&v();let g=n.U;g.uG.value=u,g.uB.value=h,g.uTi.value=p,g.uGlow.value=$1(.05,.6,h),g.uHot.value.copy(e),s.uBk.value=f,s.uG.value=u,s.uB.value=h,s.uAs.value=l/c;let x=o.autoClear,T=o.getClearAlpha();o.getClearColor(i),o.setClearColor(0,0),o.setRenderTarget(t),o.clear(),o.render(n.scene,n.cam),o.setClearColor(i,T),o.setRenderTarget(null),o.autoClear=!1,r.render(o),o.autoClear=x}return{render:a}}var Ve={cuts:[.08,.28,.385,.465,.53,.58,.62],ink:.68,hold:.7,fall:.8,out:2.72,draw:1.78,form:2.8,burst:2.88,arrive:3.78,fade:2.78},ya=19,Kf=6.5,J1=5.5+(ya-1)*Kf+9,Hi=n=>Math.min(1,Math.max(0,n)),ps=(n,e,t)=>{let i=Hi((t-n)/(e-n));return i*i*(3-2*i)},jf=n=>{let e=Hi((n-Ve.hold)/(Ve.out-Ve.hold));return J1*(.13*e+.87*Math.pow(e,2.25))},Ma=Array.from({length:ya},(n,e)=>{let t=Ve.hold,i=Ve.out;for(let s=0;s<24;s++){let r=(t+i)/2;jf(r)<5.5+e*Kf?t=r:i=r}return t}),K1=329741,Ac=`float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`,_a=1,lt=()=>(_a=_a*16807%2147483647)/2147483647;function Jf(n){return[[-.1,.02,21],[.35,.1,-38],[-.45,-.15,64],[.1,-.35,6],[-.2,.42,-17],[.75,-.1,78],[.05,.05,-62]].map(([t,i,s],r)=>{let a=(s+(lt()-.5)*10)*Math.PI/180;return{x:t*n+(lt()-.5)*.12,y:i+(lt()-.5)*.1,a,dir:r%2?-1:1,w:r===0?1:.55+lt()*.35,t:Ve.cuts[r],slip:(r===0?.085:.03+lt()*.025)*(r%2?-1:1)}})}function j1(n,e,t){let i=-Math.sin(e.a),s=Math.cos(e.a),r=[],a=o=>(o[0]-e.x)*i+(o[1]-e.y)*s;for(let{p:o,s:l}of n){let c=[],u=[];o.forEach((h,f)=>{let p=o[(f+1)%o.length],v=a(h),y=a(p);if((v>=0?c:u).push(h),v*y<0){let m=v/(v-y),d=[h[0]+(p[0]-h[0])*m,h[1]+(p[1]-h[1])*m];c.push(d),u.push(d)}}),[c,u].forEach((h,f)=>{if(h.length>2){let p=[...l];p[t]=f?-1:1,r.push({p:h,s:p})}})}return r}function Qf({mind:n}){let e,t,i=!1,s=null,r=null,a=null,o=null;function l(){e||(t=document.createElement("canvas"),t.id="gate",document.body.append(t),e=new os({canvas:t,antialias:!0,powerPreference:"high-performance"}),e.setClearColor(K1,1),e.autoClear=!1,s=u(),r=xa(n,new U(1,.3,.08)),a=new Bt(4,4,{type:Cn,samples:4}),o=h())}let c={uT:{value:0},uMap:{value:null},uAsp:{value:1},uFall:{value:0},uInk:{value:0},uPx:{value:1},uShk:{value:new nt},uC:{value:Array.from({length:7},()=>new nt)},uD:{value:Array.from({length:7},()=>new nt)}};function u(){let F=new Gn,J=new Ct(58,1,.1,170),L={uT:c.uT,uZ:{value:0},uPx:c.uPx,uDawn:{value:0},uLit:{value:0},uHono:{value:ha}},B=`uniform float uZ,uT,uDawn,uLit; ${Ac}
      float lit(float k){ float a=uLit-k*13.; return smoothstep(0.,1.5,a)*(1.35+3.2*exp(-max(a,0.)*.10)); } // the lanterns catch one after another, running ahead of you, and flare as they do
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=(.86+.14*sin(uT*9.+k*4.))*lit(k); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-140.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.26,.33,.44)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=lit(k)*vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),mix(vec3(.16,.26,.31),vec3(.62,.24,.10),uDawn),smoothstep(40.,110.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`,V=(N,W={})=>new st({uniforms:L,side:it,...W,vertexShader:"varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec3 vP,vW,vN; ${B} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${N} }`}),te=ma(),K=ya,ee=new dt,re=te.children[0].geometry,oe=Or(te.children.slice(1).map(N=>{N.updateMatrix();let W=(N.geometry.index?N.geometry.toNonIndexed():N.geometry.clone()).applyMatrix4(N.matrix);for(let G of Object.keys(W.attributes))G!=="position"&&G!=="normal"&&W.deleteAttribute(G);return W})),he=(N,W,G,ue)=>{let ne=new Qs(N,W,G);for(let w=0;w<G;w++)ne.setMatrixAt(w,ue(w));return ne.frustumCulled=!1,F.add(ne),ne},ye=N=>ee.makeScale(1+.02*Math.sin(N*5),1+.03*Math.sin(N*3.1),1.15).setPosition(.06*Math.sin(N*2.3),0,-N*6.5),z=new st({uniforms:L,vertexShader:"attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec4 vG; varying vec3 vP,vW,vN; ${B} ${fa} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }`});he(re,z,K,ye),he(oe,V("vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),4,N=>ye(N*5+2));let P=new Wn(.24,40,48);{let N=P.attributes.position;for(let W=0;W<N.count;W++){let G=N.getY(W)/.24,ue=Math.abs(G)>.86?.52/Math.max(Math.sqrt(1-G*G),.02):1+.022*Math.cos(G*62);N.setXYZ(W,N.getX(W)*Math.min(ue,1.4),N.getY(W)*1.4,N.getZ(W)*Math.min(ue,1.4))}P.computeVertexNormals()}return he(P,V("float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=(.92+.08*sin(uT*9.+k*4.))*(.05+min(lit(k),2.4)); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);"),Math.ceil(ya/2),N=>ee.identity().setPosition(N%2?1.75:-1.75,2.9,-N*13+.9)),he(new It(30,190,1,1).rotateX(-Math.PI/2),V(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5*lit(k); gl_FragColor=vec4(fog(c,vW),1.);`),1,()=>ee.identity().setPosition(0,0,-75)),he(new Ln(.32,.48,22,9),V("vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);"),90,N=>ee.identity().setPosition((N%2?1:-1)*(4.4+lt()*9),10.5,-lt()*165+4)),((N,W,G,ue)=>{let ne=new Ke,w=[],Y=[];for(let $=0;$<N;$++)w.push(...W($)),Y.push(lt());ne.setAttribute("position",new Ee(w,3)),ne.setAttribute("k",new Ee(Y,1));let H=new di(ne,new st({uniforms:L,transparent:!0,depthWrite:!1,blending:Qt,vertexShader:`attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${ue} }`,fragmentShader:`uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${G} }`}));H.frustumCulled=!1,F.add(H)})(260,()=>[(lt()-.5)*8,lt()*5.5,-lt()*118],"float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);","q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);"),{scene:F,cam:J,V:L}}function h(){return new Xn(new st({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uV:{value:0},uT:c.uT,uAsp:c.uAsp,uDk:{value:0},uHit:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uV,uT,uAsp,uDk,uHit; varying vec2 v; ${Ac} void main(){ vec2 p=v-.5; float r=length(p*vec2(uAsp,1.)),j=h(gl_FragCoord.xy+fract(uT)*91.),am=uV*.34*smoothstep(.02,.75,r)+uHit*.16; vec3 c=vec3(0.),ws=vec3(0.);
      for(int i=0;i<14;i++){ float x=(float(i)+j)/14.; vec3 w=vec3(1.5-x*1.1,1.,.45+x*1.1); c+=min(texture2D(t,.5+p*(1.-am*x)).rgb,vec3(3.))*w; ws+=w; } c/=ws;
      float a=atan(p.y,p.x*uAsp)*46.,ln=pow(n(vec2(a,uT*17.)),7.)*pow(n(vec2(a*.31+9.,log(r+.02)*3.+uT*(7.+16.*uV))),2.); c+=vec3(1.,.62,.34)*ln*smoothstep(.12,.8,r)*uV*1.6;
      c*=1.-(.30+.35*uV)*smoothstep(.35,1.15,r); c=c*(1.+.35*uHit); gl_FragColor=vec4(c*(1.-uDk),1.); }`}))}function f(F,J){let B=J.reduce(j1,[{p:[[-F*1.16,-1.16],[F*1.16,-1.16],[F*1.16,1.16],[-F*1.16,1.16]],s:[0,0,0,0,0,0,0]}]),V=[],te=[],K=[],ee=[],re=[],oe=(P,O,N,W,G,ue)=>{for(let ne=1;ne<P.length-1;ne++)for(let w of[P[0],P[ne],P[ne+1]])V.push(w[0],w[1],0),te.push(O,N),K.push(...W),ee.push(G[0],G[1],G[2],G[3]),re.push(G[4],G[5],G[6],ue)};for(let{p:P,s:O}of B)oe(P,P.reduce((N,W)=>N+W[0],0)/P.length,P.reduce((N,W)=>N+W[1],0)/P.length,[lt(),lt(),lt()],O,0);for(let P=0;P<230;P++){let O=J[P%7],N=(lt()*2-1)*(F+.3),W=O.x+Math.cos(O.a)*N+(lt()-.5)*.1,G=O.y+Math.sin(O.a)*N+(lt()-.5)*.1,ue=.012+Math.pow(lt(),3)*.06,ne=lt()*6;Math.abs(W)>F||Math.abs(G)>1||oe([0,2.1+lt(),4.2+lt()].map(w=>[W+Math.cos(ne+w)*ue*(.6+lt()),G+Math.sin(ne+w)*ue*(.6+lt())]),W,G,[lt(),lt(),lt()],[0,0,0,0,0,0,0],1)}let he=new Ke,ye=(P,O,N)=>he.setAttribute(P,new Ee(O,N));ye("position",V,3),ye("c",te,2),ye("k",K,3),ye("sa",ee,4),ye("sb",re,4);let z=new He(he,new st({uniforms:c,side:it,depthTest:!0,vertexShader:`attribute vec2 c; attribute vec3 k; attribute vec4 sa,sb; uniform float uFall,uAsp,uT; uniform vec4 uShk,uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
      mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
      // every blade shoves its two halves apart along the line: at once, a little too far, and back
      vec2 shove(float s,vec4 a,vec4 d){ float t=uT-d.z-.052; if(t<0.)return vec2(0.); return s*.5*(a.zw*d.w*(1.-exp(-t*34.)*cos(t*46.))+vec2(-a.w,a.z)*.0035); }
      void main(){ vP=position.xy; vU=position.xy/vec2(uAsp,1.)*.5+.5; vS=sb.w; float t=uFall; vF=t;
        vec2 sl=shove(sa.x,uC[0],uD[0])+shove(sa.y,uC[1],uD[1])+shove(sa.z,uC[2],uD[2])+shove(sa.w,uC[3],uD[3])+shove(sb.x,uC[4],uD[4])+shove(sb.y,uC[5],uD[5])+shove(sb.z,uC[6],uD[6]);
        // it bursts, hangs, and then you are through it
        float hit=1.-exp(-t*15.),go=max(t-.26-.10*k.x,0.),e=.20*hit+.10*t+go*go*5.5; e*=1.+sb.w*(.5+1.6*k.z);
        mat3 R=rot(vec3(k.y-.5,k.z-.5,.3*(k.x-.5)),(.55*hit+t*1.1+go*go*5.)*(k.y>.5?1.:-1.)*(.5+k.x)*(1.+2.5*sb.w)*step(.0001,t)); vec3 n=R*vec3(0.,0.,1.); vL=.62+.38*abs(n.z)+1.1*pow(max(0.,1.-abs(n.z+.25*n.x)),4.)+hit*.25*pow(max(dot(n,normalize(vec3(.3,.5,.8))),0.),24.);
        vec3 q=R*vec3(position.xy-c,0.)*(1.-sb.w*step(t,.0001))+vec3(c+sl,0.); vec2 o=c+vec2(.02,.01); q.xy+=normalize(o)*e*(.35+1.1*k.z)+o*e*.9; q.y-=go*go*.8; q.z+=e*(1.3+3.*k.x)+sb.w*e*.8;
        float a=uShk.z; q.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xy*uShk.w+uShk.xy; gl_Position=vec4(q.x/uAsp,q.y,-q.z*.05,1.-q.z*.17); }`,fragmentShader:`uniform sampler2D uMap; uniform float uAsp,uInk,uFall,uT; uniform vec4 uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
        void main(){ vec3 c=texture2D(uMap,vU).rgb; float g=dot(c,vec3(.3,.59,.11)),hot=0.,red=0.;
          for(int i=0;i<7;i++){ float t=uT-uD[i].z; if(t<0.)continue; vec2 d=vP-uC[i].xy; float y=abs(dot(d,vec2(-uC[i].w,uC[i].z))),x=dot(d,uC[i].zw)*sign(uD[i].w); if(x>-uAsp-.6+t*70.)continue; float q=exp(-t*3.2); hot+=exp(-y*mix(900.,340.,q))*(.35+q*1.6); red+=exp(-y*mix(90.,26.,q))*q*.55; }
          c*=mix(1.,.72,clamp(uT*6.,0.,1.)); vec3 k=vec3(smoothstep(.16,.30,g)); // held darker than the desktop, so the steel can shine
          if(uInk>2.5) c=mix(vec3(.02,.0,.004),vec3(.86,.05,.035),1.-k.x)+vec3(1.,.9,.8)*clamp(hot,0.,1.); else if(uInk>1.5) c=mix(vec3(.012,.014,.02),vec3(.94,.92,.87),max(1.-k.x,clamp(hot*1.5,0.,1.))); else if(uInk>.5) c=mix(mix(vec3(.012,.014,.02),vec3(.94,.92,.87),k.x),vec3(.86,.05,.035),clamp(hot*1.6,0.,1.));
          else { float f=exp(-uFall*2.2); c=c*vL+(vec3(1.,.93,.84)*hot+vec3(1.,.16,.05)*red)*f+vS*vec3(.9,.35,.14)*f*.5; }
          gl_FragColor=vec4(c,1.); }`}));return z.frustumCulled=!1,z}let p="uniform vec4 uShk; vec2 shk(vec2 q){ float a=uShk.z; return mat2(cos(a),sin(a),-sin(a),cos(a))*q*uShk.w+uShk.xy; }";function v(F,J){let L=[],B=[],V=[];J.forEach((N,W)=>{let G=F*.95+.5,ue=.2*N.w,ne=Math.cos(N.a),w=Math.sin(N.a);for(let[Y,H]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])L.push(N.x+ne*G*Y-w*ue*H,N.y+w*G*Y+ne*ue*H,0),B.push(Y*N.dir,H),V.push(N.t,W*7.7,G/ue,N.w)});let te=new Ke;te.setAttribute("position",new Ee(L,3)),te.setAttribute("a",new Ee(B,2)),te.setAttribute("b",new Ee(V,4));let K={uniforms:c,transparent:!0,depthTest:!1,depthWrite:!1,side:it,blending:Qt},ee=new He(te,new st({...K,vertexShader:`attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; ${p} void main(){ vA=a; vB=b; vec2 q=shk(position.xy); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); }`,fragmentShader:`uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${Ac} void main(){ float t=uT-vB.x; if(t<0.||t>.24)discard; float x=vA.x*.5+.5,head=t/.05,tr=head-x; if(tr<0.)discard; float y=vA.y+.12*sin(x*3.1416)-.06;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.8)),0.),.8)*mix(smoothstep(0.,.55,tr),1.,smoothstep(1.,1.6,head)),die=exp(-max(t-.04,0.)*19.),thin=.25+.75*die; float hair=fb(vec2(x*vB.z*.05+vB.y,y*34.)),core=exp(-pow(abs(y)/max(lens*.058*thin,.003),1.5)),halo=exp(-abs(y)*11./max(lens,.05))*.55,tip=exp(-tr*tr*260.)*exp(-y*y*900.)*step(head,1.2)*1.6;
        float brs=smoothstep(.52,.62,hair)*exp(-abs(y)*5.)*lens*step(y*(mod(vB.y,2.)<1.?1.:-1.),.12); vec3 c=vec3(1.,.97,.92)*(core*2.+tip)+vec3(1.,.10,.05)*(halo+brs*.9); gl_FragColor=vec4(c*die,1.); }`})),re=322,oe=[],he=[],ye=[];for(let N=0;N<re;N++){let W=J[N%7],G=lt()*2-1,ue=F*.95+.5,ne=Math.cos(W.a),w=Math.sin(W.a),Y=W.dir*(.5+lt()*2.4),H=(lt()-.5)*1.5;oe.push(W.x+ne*ue*G,W.y+w*ue*G,0),he.push(ne*Y-w*H,w*Y+ne*H),ye.push(W.t+.05*(G*W.dir*.5+.5),lt())}let z=new Ke;z.setAttribute("position",new Ee(oe,3)),z.setAttribute("v",new Ee(he,2)),z.setAttribute("z",new Ee(ye,2));let P=new di(z,new st({...K,vertexShader:`attribute vec2 v,z; uniform float uT,uAsp,uPx; varying float vA,vH; ${p} void main(){ float t=uT-z.x,l=.16+.4*z.y; vA=t<0.||t>l?0.:1.-t/l; vH=vA; vec2 q=position.xy+v*(1.-exp(-t*7.))*.17; q.y-=t*t*1.1; q=shk(q); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); gl_PointSize=vA<=0.?0.:uPx*(3.+9.*z.y*z.y*z.y+4.*vA); }`,fragmentShader:"varying float vA,vH; void main(){ if(vA<=0.)discard; vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(mix(vec3(1.,.22,.06),vec3(1.,.9,.75),vH*vH)*(exp(-r*7.)*1.7)*vA,1.); }"}));ee.frustumCulled=P.frustumCulled=!1,ee.renderOrder=5,P.renderOrder=6;let O=new ut;return O.add(ee,P),O}function y(F){F.forEach((J,L)=>{c.uC.value[L].set(J.x,J.y,Math.cos(J.a),Math.sin(J.a)),c.uD.value[L].set(0,0,J.t,J.slip)})}function m(){let F=n.from.array,J=n.scene.children[0].children[1].geometry.attributes.seed.array,L=c.uAsp.value;for(let B=0;B<J.length;B++){let V=J[B]*977.3%1,te=J[B]*6283.1%6.2832,K=2.2+3.4*Math.sqrt(V);F[B*3]=Math.cos(te)*K*Math.max(1,L*.75),F[B*3+1]=Math.sin(te)*K,F[B*3+2]=3*(V-.5)}n.from.needsUpdate=!0}function d(){if(l(),_(),i)return;_a=7;let F=Jf(c.uAsp.value);y(F);let J=new Gn;J.add(f(c.uAsp.value,F),v(c.uAsp.value,F)),c.uMap.value=null,e.compile(J,new zi),x=J;let L=g;g={front:J,flat:new zi,home:!0};for(let B of[.4,1.2,2.5,3.2])I(B),Z();g=L,e.clear()}function _(){let F=Math.min(devicePixelRatio||1,innerWidth>2e3?1:1.4);e.setPixelRatio(F),e.setSize(innerWidth,innerHeight,!1),a.setSize(Math.round(innerWidth*F),Math.round(innerHeight*F)),c.uAsp.value=innerWidth/innerHeight,c.uPx.value=F*innerHeight/956,s.cam.aspect=c.uAsp.value,s.cam.updateProjectionMatrix()}let g=null,x=null,T=[];function S(F,J,L=!0){if(i)return;i=!0,l(),_(),_a=(Math.random()*1e9|0)+1,t.className="on",c.uT.value=0,c.uFall.value=0,c.uInk.value=0;let B=Jf(c.uAsp.value),V=new Gn,te=new zi;y(B),V.add(f(c.uAsp.value,B),v(c.uAsp.value,B));let K=new Lt(F);K.colorSpace=Pt,K.minFilter=Mt,K.generateMipmaps=!1,K.wrapS=K.wrapT=Ar,K.needsUpdate=!0,c.uMap.value=K,g={front:V,flat:te,tex:K,done:J,home:L,told:!1}}let R=()=>g.home?Ve.arrive:Ve.fade;function I(F){if(!g)return;c.uT.value=F;let{V:J,cam:L}=s,B=Hi((F-Ve.hold)/(Ve.out-Ve.hold)),V=Math.max(0,F-Ve.fall);c.uFall.value=V;let te=F-Ve.cuts[0];c.uInk.value=F>=Ve.fall+.012?0:F>=Ve.ink+.08?3:F>=Ve.ink+.04?2:F>=Ve.ink?1:te>=.035&&te<.07?2:0;let K=0,ee=0,re=0,oe=1;Ve.cuts.forEach((G,ue)=>{let ne=F-G-.02;if(ne<0)return;let w=Math.exp(-ne*17)*(ue?.55:1),Y=ue*2.4+1;K+=Math.cos(Y)*w*.03*Math.cos(ne*60),ee+=Math.sin(Y)*w*.03*Math.cos(ne*60),re+=(ue%2?-1:1)*w*.014*Math.cos(ne*48),oe+=w*.035}),oe+=.03*Hi(F/Ve.fall),c.uShk.value.set(K,ee,re,oe);let he=jf(F),ye=Math.pow(B,1.15),z=1-ps(.1,.75,B),P=(F-Ve.hold)*13,O=Math.exp(-V*9)*(V>0?1:0),N=ps(.72,1,B);L.position.set(.13*Math.sin(P*.5)*z,2.02+.075*Math.abs(Math.sin(P*.5))*z+.45*ps(.2,.9,B),5.5-he),L.up.set(0,1,0),L.lookAt(0,L.position.y+.35*(1-N),L.position.z-30),L.rotation.z+=.03*Math.sin(P*.5)*z+.1*Math.sin(B*5.6)*(1-N)*ps(.15,.6,B),L.rotation.x+=Math.sin(F*83)*.012*O+.0035*ye*Math.sin(F*71)*(1-N),L.rotation.y+=Math.cos(F*67)*.012*O,L.fov=60+44*ye-10*O,L.updateProjectionMatrix(),J.uZ.value=L.position.z,J.uDawn.value=ps(.35,.95,B),J.uLit.value=4+34*Hi((F-Ve.fall)/.4)+150*Math.pow(Hi((F-Ve.fall-.1)/1.1),1.6);let W=o.material.uniforms;W.uV.value=ye,W.uHit.value=O,W.uDk.value=g.home?0:ps(Ve.fade-.34,Ve.fade-.06,F)}function Z(){if(!g)return;let F=c.uT.value;e.setRenderTarget(null),e.clear(),F>=Ve.fall-.02&&F<Ve.out+.1&&(e.setRenderTarget(a),e.clear(),e.render(s.scene,s.cam),e.setRenderTarget(null),o.material.uniforms.t.value=a.texture,o.render(e)),e.clearDepth(),F<Ve.fall+1&&e.render(g.front,g.flat),g.home&&F>=Ve.draw&&r.render(e,innerWidth,innerHeight,{g:Hi((F-Ve.draw)/(Ve.form-Ve.draw)),b:Hi((F-Ve.burst)/(Ve.arrive-.04-Ve.burst)),back:ps(Ve.out-.2,Ve.out,F),t:F,seats:m})}function M(F,J,L){S(F,J,L);let B=0;T.length=0;let V=te=>{if(!g)return;B=B||te,T.push(te);let K=(te-B)/1e3;I(Math.min(K,R())),Z(),!(K>=R()&&(g.told||(g.told=!0,g.done()),K>R()+.1))&&requestAnimationFrame(V)};requestAnimationFrame(V)}function A(){g&&(g.front.traverse(F=>{F.geometry?.dispose(),F.material?.dispose()}),g.tex.dispose(),g=null,i=!1,t.className="")}return{play:M,start:S,seek:I,draw:Z,clear:A,prepare:d,get busy(){return i},pace(){let F=T.slice(1).map((L,B)=>[L-T[B],(T[B]-T[0])/1e3]),J=F.map(L=>L[0]).sort((L,B)=>L-B);return J.length?`${J.length} frames, middle ${J[J.length>>1].toFixed(1)}ms, slowest ${F.sort((L,B)=>B[0]-L[0]).slice(0,5).map(([L,B])=>`${L.toFixed(0)}ms at ${B.toFixed(2)}s`).join(", ")}`:"none"}}}var me={still:.34,close:1.26,blade:1.56,hit:1.84,wide:1.84,shut:2.5,rise:2.3,form:3.42,burst:3.5,arrive:4.4},mn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),pn=(n,e,t)=>{let i=mn((t-n)/(e-n));return i*i*(3-2*i)},Yn=(n,e,t)=>n+(e-n)*t,Q1=`float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;function ed({scene:n,cam:e,renderer:t,ron:i,kat:s,lil:r,stars:a}){let o=-1,l=null,c=!1,u=!1,h=0,f=new U,p=new U,v=new U,y=new U,m=new U,d=11,_=()=>(d=d*16807%2147483647)/2147483647,g={t:{value:null},uT:{value:0},uPx:{value:new _e},uC:{value:new U},uF:{value:new U},uR:{value:new U},uU:{value:new U},uRon:{value:new U},uM:{value:new U},uDrain:{value:0},uWave:{value:-1},uSky:{value:0},uFig:{value:0},uGl:{value:new nt},uOut:{value:0},uZb:{value:new nt},uEm:{value:0},uAs:{value:1},uRg:{value:new _e},uSl:{value:new nt},uSp:{value:new _e}},x=new Xn(new st({uniforms:g,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb,uSl; uniform vec2 uRg,uSp; uniform float uEm; varying vec2 v; ${Q1}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    // the moon as he leaves it: cut across, the halves slipping apart. How far inside its edge a direction is, in radians
    float moonAt(vec3 rd,float mr,out float gap){ vec3 X=normalize(cross(uM,vec3(0.,1.,0.))),Y=cross(X,uM); vec2 m=vec2(dot(rd,X),dot(rd,Y)),n=vec2(-.36,.933),l=vec2(.933,.36); float s=dot(m,n); gap=smoothstep(uSp.y*mr,uSp.y*mr+.0025,abs(s)); m+=l*sign(s)*uSp.x*mr-n*sign(s)*uSp.y*mr*.6; return dot(rd,uM)>0.?length(m):3.; }
    void main(){ vec2 v0=v,z0=(v-uZb.xy)*vec2(uAs,1.); if(uRg.y>0.){ float r0=length(z0),k0=(r0-uRg.x)*8.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRg.y*exp(-k0*k0); }
      // the cut itself: both halves of the picture slip along it
      float side=dot((v-.5)*vec2(uAs,1.),vec2(-.42,.9075))-uSl.x; if(uSl.w>0.){ v0+=vec2(.9075,.42)*sign(side)*uSl.w/vec2(uAs,1.); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb; if(uZb.z>.001){ vec2 o=(uZb.xy-v0)*uZb.z; float j=hh(v*917.); c=vec3(0.); for(int i=0;i<14;i++)c+=min(texture2D(t,v0+o*(float(i)+j)/14.).rgb,vec3(6.)); c/=14.; } float d=s.a*60.; vec2 q=v*2.-1.; vec3 ray=uF+uR*q.x+uU*q.y,w=uC+ray*d,rd=normalize(ray); bool sky=s.a>.985; float L=dot(c,vec3(.3,.59,.11));
      float ratio=c.r/(max(c.g,c.b)+.004),red=smoothstep(1.5,3.2,ratio)*smoothstep(.02,.09,c.r),pure=smoothstep(4.2,6.5,ratio)*smoothstep(.02,.09,c.r)*(1.-uFig*smoothstep(2.4,3.2,length(w.xz-uRon.xz)));
      // the light a cut-out would catch: where the thing just above, towards the moon, is far behind
      float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(.25,1.)*uPx*float(i)*1.15; rim+=step(1.6+d*.06,D(v0+o)-d)*(1.-float(i)*.22); rim+=.7*step(1.6+d*.06,D(v0+vec2(1.,.15)*uPx*float(i))-d)*(1.-float(i)*.22); }
      float fig=uFig*smoothstep(2.6,1.2,length(w.xz-uRon.xz))*step(uRon.y+.12,w.y)*(sky?0.:1.);
      // colour leaves first: steel, crushed blacks, and the man himself burning at the edges
      vec3 g=vec3(L); g=pow(g,vec3(1.35))*vec3(.50,.66,.78)*(sky?.55:.75); g=mix(g,g*.55+vec3(.75,.93,1.05)*min(rim,1.6)*1.1,fig); g+=(1.-fig)*uFig*vec3(.35,.47,.55)*min(rim,1.)*.10*(sky?0.:1.);
      c=mix(c,g,uDrain*(1.-.9*pure)); 
      // then the dark itself, running over the ground
      if(uWave>0.){ float r=length(w.xz-uRon.xz); vec2 dir=(w.xz-uRon.xz)/max(r,.01); float a=atan(dir.y,dir.x); float n=ff(w.xz*.55+dir*uT*.6),f=r-uWave+(n-.5)*(2.5+uWave*.13)+2.2*(nn(vec2(a*11.,uWave*.12))-.5)*min(1.,uWave*.1); 
        float in1=sky?0.:smoothstep(.12,-.12,f);
        // overhead it climbs from the horizon, in tongues
        float el=asin(clamp(rd.y,-1.,1.)),az=atan(rd.x,-rd.z); vec3 to=normalize(uRon+vec3(0.,1.2,0.)-uC); float an=acos(clamp(dot(rd,to),-1.,1.)),n5=ff(vec2(az,el)*7.+uT*.25),n6=ff(vec2(az,el)*31.-uT*.4); float sk=uSky*1.65-an-.24*(n5-.45)-.10*(n6-.45); float in2=smoothstep(-.004,.012,sk); float I=sky?in2:in1;
        float gap,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gap),moon=smoothstep(mr+.0035,mr-.0035,md)*gap; vec3 vd;
        if(sky){ vec2 sp=vec2(az,el)*vec2(120.,120.); vec2 ic=floor(sp); float h=hh(ic); vec2 off=fract(sp)-.5-(vec2(hh(ic+3.),hh(ic+9.))-.5)*.7; float st=step(.93,h)*exp(-dot(off,off)*mix(60.,320.,hh(ic+5.)))*(.5+.5*sin(uT*3.+h*90.)); 
          float neb=pow(ff(vec2(az*2.2+uT*.015,el*3.-1.)),2.4); vd=vec3(.0006,.0009,.0016)+vec3(.012,.0022,.004)*neb*1.2+vec3(.55,.75,.9)*st*.55; float cr=.62+.75*pow(L,.8)*.6; vd=mix(vd,vec3(.46,.010,.008)*cr*1.25,moon); vd+=vec3(.42,.012,.008)*(exp(-max(md-mr,0.)*8.)*.10+exp(-max(md-mr,0.)*34.)*.20)*(1.-moon); vd+=vec3(1.3,.30,.13)*smoothstep(1.,.985,md/mr)*(1.-gap)*gap*4.*.8; }
        else { float lit=pow(max(L,0.),1.25); vd=vec3(.0008,.0011,.0018)+vec3(.09,.010,.009)*lit*.5*smoothstep(60.,4.,d)+vec3(.03,.045,.055)*lit*.35; vd+=vec3(.60,.022,.014)*min(rim,1.4)*(d>9.?.55:.16)*smoothstep(3.,8.,d+4.*step(uRon.y+.1,w.y)); 
          vd=mix(vd,vec3(1.,.030,.016)*(c.r*3.2+.08),red); }
        c=mix(c,vd,I);
        // the burning edge of it
        float e=sky?exp(-max(-sk,0.)*150.)*exp(-max(sk,0.)*46.)*(.10+1.05*smoothstep(.36,.66,n6)):exp(-abs(f)*mix(7.,1.7,clamp(d/40.,0.,1.)))*(.35+1.3*n); float ahead=sky?0.:exp(-max(f,0.)*.42)*step(0.,f); c*=1.-.72*ahead; c*=sky?1.-.55*exp(-max(-sk,0.)*26.)*step(sk,0.):1.; c+=vec3(1.5,.30,.16)*e*(sky?.9:1.45)*(1.-uOut); c+=vec3(1.1,1.,.92)*pow(e,5.)*1.1; }
      // the glint that runs up the steel
      if(uGl.z>0.){ vec2 o=(v-uGl.xy)*vec2(uAs,1.); o=mat2(.966,-.259,.259,.966)*o; float st=exp(-abs(o.y)*420.)*exp(-abs(o.x)*3.4)+exp(-abs(o.x)*520.)*exp(-abs(o.y)*11.)+exp(-dot(o,o)*2600.)*1.6+exp(-dot(o,o)*60.)*.10; c+=vec3(1.,.93,.86)*st*uGl.z*3.; }
      // his cut: a white-hot line that thins as it cools
      if(uSl.y>0.){ vec2 q0=(v-.5)*vec2(uAs,1.); float x0=dot(q0,vec2(.9075,.42))/uAs+.5,b0=side+.045*sin(x0*3.1416),hd=uSl.z-x0; float on=step(0.,hd),ln=pow(max(sin(3.1416*clamp(x0,0.,1.)),0.),.6); c+=(vec3(1.,.97,.93)*exp(-abs(b0)/max(.0008,.0042*ln))*6.*uSl.y*uSl.y+vec3(1.,.13,.07)*exp(-abs(b0)*70.)*.5*ln*uSl.y)*on; c+=vec3(1.,.95,.9)*exp(-hd*hd*300.)*exp(-abs(b0)*70.)*uSl.y*step(uSl.z,1.1); }
      c*=1.-uOut; if(uEm>0.){ float gp,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gp),m=smoothstep(mr+.0035,mr-.0035,md)*gp+.5*uEm*exp(-max(md-mr,0.)*13.); c+=mix(vec3(.58,.013,.010),vec3(1.4,.62,.36),pow(uEm,1.6))*m*uOut*(1.-smoothstep(.72,.95,uEm)); } gl_FragColor=vec4(c,s.a); }`})),T=new sa(1,1);{let w=T.attributes.position;for(let Y=0;Y<w.count;Y++){let H=w.getX(Y),$=w.getY(Y),k=w.getZ(Y),fe=.62+.5*Math.abs(Math.sin(H*3.1+$*5.3)*Math.cos(k*4.7-H*2.2));w.setXYZ(Y,H*fe*1.25,$*fe*.72,k*fe)}}T.computeVertexNormals();let S=120,R=new Qs(T,at({side:it,vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }"}),S);R.frustumCulled=!1,R.visible=!1,n.add(R);let I=Array.from({length:S},(w,Y)=>{let H=_()*6.283,$=1.3+Math.pow(_(),.7)*11;return{x:Math.cos(H)*$,z:Math.sin(H)*$,s:(.03+Math.pow(_(),3.2)*.3)*($>3?1:.55),v:.35+_()*.9,d:_()*.75,r:[_()*6,_()*6,_()*6],w:(_()-.5)*1.8}}),Z=new dt,M=new kt,A=new Vn,F=$f(),J=r.geometry.attributes.aO.array,L=J.length/4,B=r.material.uniforms.uW.value,V=new dt,te=Array.from({length:Hr},()=>[_()*6.283,_()*.2]),K=xa(F,new U(1,.17,.06));function ee(){V.copy(F.mind.matrixWorld).invert();let w=F.from.array,Y=F.cam.matrixWorld.elements,H=Math.tan(F.cam.fov*Math.PI/360),$=F.cam.position.z;for(let k=0;k<Hr;k++){let fe=k*7%L,ae=J[fe*4],E=J[fe*4+1],b=((ae-e.position.x+B*.5)%B+B)%B-B*.5+e.position.x;y.set(b+Math.cos(te[k][0])*te[k][1],_n(b,E)+J[fe*4+2]-.05+Math.sin(te[k][0])*te[k][1]*.6,E);let q=mn((e.position.z-E)*.45+2.2,2.2,7);y.project(e),m.set(y.x*H*F.cam.aspect*q,y.y*H*q,-q).applyMatrix4(F.cam.matrixWorld).applyMatrix4(V),y.z>1&&m.set(0,-30,0),w[k*3]=m.x,w[k*3+1]=m.y,w[k*3+2]=m.z}F.from.needsUpdate=!0}let re=new U,oe=1.35;function he(){if(o<0)return;g.uRon.value.copy(i.position),g.uM.value.copy(Re.uMoon.value);let w=e.aspect<1;if(o>=me.still&&o<me.close||o>=me.blade&&o<me.hit){let Y=Math.min(1.5,(o-me.still)/(me.close-me.still)),H=Yn(w?7.8:6.9,w?6.3:5.1,Y)+9*Math.exp(-(o-me.still)*13);if(re.copy(i.position),re.y+=1.42*oe,e.position.copy(re).addScaledVector(Re.uMoon.value,-H),e.position.x+=Yn(-1.25,-.75,Y)*(w?.3:1),e.position.y=Math.max(e.position.y,_n(e.position.x,e.position.z)+.55),y.copy(re),y.x+=w?0:Yn(-1.05,-.6,Y),y.y+=Yn(.42,.32,Y)+(w?.5:0),e.up.set(0,1,0),e.lookAt(y),e.rotation.z+=Yn(-.05,0,Y),o>=me.blade){let $=Math.exp(-(o-me.blade)*9)*.03;e.rotation.x+=Math.sin(o*131)*$,e.rotation.y+=Math.cos(o*97)*$}e.fov=40,e.updateProjectionMatrix(),Re.uZoom.value=1}else if(o>=me.close&&o<me.blade){let Y=(o-me.close)/(me.blade-me.close);s.updateMatrixWorld(),y.set(0,Yn(-.1,-.16,Y),0).applyMatrix4(s.matrixWorld),m.set(.52,-.1,.62).applyMatrix4(s.matrixWorld).sub(y).normalize(),e.position.copy(y).addScaledVector(m,Yn(.62,.52,Y)),e.lookAt(y),e.rotation.z+=.55,e.fov=w?52:34,e.updateProjectionMatrix(),Re.uZoom.value=1}else if(o<me.still){let Y=Math.pow(mn((o-.1)/(me.still-.1)),2.6);y.copy(i.position),y.y+=1.5,m.copy(y).sub(e.position);let H=w?49:45;e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*Y,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*Y,e.fov=Yn(H,13,Y),e.updateProjectionMatrix(),Re.uZoom.value=pn(0,.22,o)}else{let Y=pn(me.wide,me.form,o);e.position.y+=.16*Y,Re.uZoom.value=1;let H=pn(me.shut-.15,me.form-.25,o);H>0&&(m.copy(Re.uMoon.value),e.rotation.y+=(Math.atan2(-m.x,-m.z)-e.rotation.y)*H,e.rotation.x+=(Math.atan2(m.y,Math.hypot(m.x,m.z))-e.rotation.x)*H);let $=w?49:45;e.fov=$+16*Math.exp(-Math.max(o-me.wide,0)*7)-17*Math.pow(mn((o-me.shut)/(me.form-me.shut)),2.2),e.updateProjectionMatrix();let k=.034*Math.exp(-Math.max(o-me.wide,0)*4.5)+.006*Math.pow(mn((o-me.rise)/(me.form-me.rise)),3);e.rotation.x+=Math.sin(o*71)*k,e.rotation.y+=Math.cos(o*57)*k}}let ye=[];function z(w){o<0||(!u&&o<me.arrive&&ye.push(performance.now()),u||(o=Math.min(me.arrive,o+w)),P(),o>=me.arrive&&!c&&(c=!0,l?.()))}function P(){Re.uCalm.value=o<me.still?pn(0,.22,o):o<me.close?Yn(.6,-1.1,pn(me.still,me.still+.7,o)):o<me.wide?1:o<me.shut?-1.3*(1-pn(me.wide+.4,me.shut,o)):pn(me.shut,me.shut+.2,o);let w=Re.uBlast.value[0];if(o>=me.wide&&o<me.rise?(Re.uBlastOn.value=1,w.set(i.position.x,i.position.z,Re.uTime.value-(o-me.wide)-.25,1.5)):(w.w=0,Re.uBlastOn.value=0),R.visible=o>=me.still&&o<me.close||o>=me.blade&&o<me.hit,a.visible=o<me.still,R.visible){let Y=o-me.still;I.forEach((H,$)=>{let k=Math.max(0,Y+.55-H.d),fe=i.position.x+H.x,ae=i.position.z+H.z;M.setFromEuler(A.set(H.r[0]+H.w*k,H.r[1]+H.w*.7*k,H.r[2])),Z.compose(y.set(fe,_n(fe,ae)-.2+H.v*(1-Math.exp(-k*1.7))*3.3,ae),M,m.setScalar(k>0?H.s:0)),R.setMatrixAt($,Z)}),R.instanceMatrix.needsUpdate=!0}}function O(w,Y){g.t.value=w.texture,g.uT.value=Re.uTime.value,g.uPx.value.set(1/w.height*w.height/w.width,1/w.height).multiplyScalar(w.height/1080*1),g.uAs.value=e.aspect;let H=Math.tan(e.fov*Math.PI/360);e.updateMatrixWorld(),e.matrixWorld.extractBasis(p,v,f),g.uC.value.copy(e.position),g.uF.value.copy(f).negate(),g.uR.value.copy(p).multiplyScalar(H*e.aspect),g.uU.value.copy(v).multiplyScalar(H),g.uDrain.value=o<me.still?pn(.05,me.still,o)*.75:1,g.uFig.value=o>=me.still&&o<me.close||o>=me.blade&&o<me.hit?pn(me.still,me.still+.35,o):0;let $=o-me.wide,k=me.shut-me.wide,fe=mn((o-me.rise)/(me.form-me.rise));g.uWave.value=$<0?-1:.6+64*Math.pow(mn($/k),1.55),g.uSky.value=$<0?0:Math.pow(mn($/k),1.25),g.uOut.value=pn(.5,.92,fe),g.uEm.value=Math.pow(fe,1.9);{let E=o<me.still?Math.pow(mn((o-.08)/(me.still-.08)),2)*.46:o<me.still+.3?.34*Math.exp(-(o-me.still)*15):$>=0&&o<me.rise?.34*Math.exp(-$*9):.2*Math.pow(fe,2.5);y.copy(i.position),y.y+=1.6,o>=me.rise&&y.copy(Re.uMoon.value).multiplyScalar(200).add(e.position),y.project(e),g.uZb.value.set(y.x*.5+.5,y.y*.5+.5,E,0)}g.uRg.value.set($<0?0:2.3*Math.pow($,.8),$<0?0:.055*Math.exp(-$*3.6));let ae=o-me.blade;if(g.uSl.value.set(.04,ae<0||$>.3?0:$<0?ae>.16&&ae<.2?1:.35:.8*Math.exp(-$*18),ae<0?0:mn(ae/.05)*1.4,ae<.05||$>=0?0:.006+.022*Math.pow((ae-.05)/(me.wide-me.blade),.5)),g.uSp.value.set($<0?0:(.05+.17*(1-Math.exp(-$*3)))*(1-pn(.45,.85,fe)),$<0?0:(.018+.035*(1-Math.exp(-$*3)))*(1-pn(.45,.85,fe))),o>=me.close&&o<me.blade){let E=(o-me.close)/(me.blade-me.close);y.set(.012,Yn(-.02,-.42,E*E*(3-2*E)),0).applyMatrix4(s.matrixWorld).project(e),g.uGl.value.set(y.x*.5+.5,y.y*.5+.5,Math.sin(Math.PI*mn(E*1.05)),0)}else g.uGl.value.z=0;t.setRenderTarget(Y),x.render(t)}function N(w,Y){h=o>=me.arrive?h+1:0,!(o<me.rise)&&K.render(t,w,Y,{g:mn((o-me.rise)/(me.form-me.rise)),b:mn((o-me.burst)/(me.arrive-.04-me.burst)),back:pn(me.form-.32,me.form-.02,o),t:o,seats:ee})}function W(w,Y){if(!(o>=0)){for(let H of[.2,.8,1.4,1.7,2.1,3.2,3.9])G(H),w(0),Y();ne(),u=!1,w(0),Y()}}function G(w){u=!0,o<0&&(c=!0),o=w,P()}let ue=()=>{let w=o-me.blade;return w<0||o>=me.hit?0:w<.05?6:w<.11?5:w<.16?6:w<.2?0:2};function ne(){o=-1,Re.uCalm.value=0,Re.uBlast.value[0].w=0,Re.uBlastOn.value=0,R.visible=!1,a.visible=!0,g.uWave.value=-1}return{X:me,camera:he,tick:z,render:O,clear:ne,prepare:W,top:N,impact:ue,stones:R,mind:F,play(w){l=w,c=!1,u=!1,ye.length=0,o=0},pace(){let w=ye.slice(1).map((H,$)=>[H-ye[$],(ye[$]-ye[0])/1e3]),Y=w.map(H=>H[0]).sort((H,$)=>H-$);return Y.length?`${Y.length} frames, middle ${Y[Y.length>>1].toFixed(1)}ms, slowest ${w.sort((H,$)=>$[0]-H[0]).slice(0,5).map(([H,$])=>`${H.toFixed(0)}ms at ${$.toFixed(2)}s`).join(", ")}`:"none"},seek:G,free(){u=!1},get t(){return o},get active(){return o>=0},get rest(){return!u&&c&&o>=me.arrive&&h>1}}}var yi,ms,ey=.5;function Rc(n,e,t,i){let s=n.sampleRate,r=n.createGain(),a=n.createGain(),o=n.createConvolver();r.connect(e),a.gain.value=.34,r.connect(a),a.connect(o),o.connect(e);{let d=s*2.2|0,_=n.createBuffer(2,d,s);for(let g=0;g<2;g++){let x=_.getChannelData(g),T=0;for(let S=0;S<d;S++){let R=Math.exp(-S/s*2.9),I=Math.max(.12,.75*Math.exp(-S/s*2.2));T+=I*(Math.random()*2-1-T),x[S]=T*R}}o.buffer=_}let l=n.createBuffer(1,s*3|0,s);{let d=l.getChannelData(0);for(let _=0;_<d.length;_++)d[_]=Math.random()*2-1}let c=(d,_,g=0,x=r)=>{let T=n.createGain(),S=n.createStereoPanner();S.pan.value=g,T.gain.setValueAtTime(1e-4,d);for(let[R,I]of _)T.gain.exponentialRampToValueAtTime(Math.max(I,1e-4),d+R);return T.connect(S),S.connect(x),T},u=(d,_,g,x,T,S,{pan:R=0,type:I="bandpass",bend:Z=1}={})=>{let M=n.createBufferSource(),A=n.createBiquadFilter();M.buffer=l,M.loop=!0,A.type=I,A.Q.value=T,A.frequency.setValueAtTime(g,d),A.frequency.exponentialRampToValueAtTime(x,d+_*Z),M.connect(A),A.connect(c(d,S,R)),M.start(d,Math.random()*2),M.stop(d+_+.05)},h=(d,_,g,x,T,{pan:S=0,type:R="sine",bend:I=.6}={})=>{let Z=n.createOscillator();Z.type=R,Z.frequency.setValueAtTime(g,d),Z.frequency.exponentialRampToValueAtTime(x,d+_*I),Z.connect(c(d,T,S)),Z.start(d),Z.stop(d+_+.02)},f=(d,_,g,x=1)=>{_*=1.9,u(d-.035,.15,1400,7800,1.1,[[.03,_*.9],[.06,_*.5],[.14,1e-4]],{pan:g,bend:.5}),u(d,.2,5200,2400,3,[[.006,_*.45],[.19,1e-4]],{pan:-g});for(let[T,S,R]of[[2637,.09,.7],[3951,.06,.55],[5870,.045,.4],[7912,.03,.28]])h(d,R*x,T*(1+g*.02),T*(1+g*.02)*.996,[[.004,S*_],[R*x,1e-4]],{pan:g*.6})},p=(d,_,g=92,x=27,T=1.5)=>{_*=.82,h(d,T,g,x,[[.008,_],[.25,_*.7],[T,1e-4]],{bend:.35}),h(d,T*.7,g*1.5,x*1.5,[[.006,_*.35],[T*.6,1e-4]],{bend:.25}),u(d,.5,900,90,.5,[[.006,_*.5],[.45,1e-4]],{type:"lowpass",bend:.4})},v=(d,_)=>{u(d,.34,6400,3e3,.7,[[.004,_],[.09,_*.4],[.32,1e-4]]);for(let g=0;g<46;g++){let x=d+Math.pow(Math.random(),2.1)*.95,T=2300+Math.random()*6200,S=.05+Math.random()*.22;h(x,S,T,T*.995,[[.002,_*(.02+.07*Math.random())*(1-(x-d)*.7)],[S,1e-4]],{pan:Math.random()*1.6-.8})}},y=(d,_,g)=>{let x=_-d;u(d,x,260,5200,1.4,[[x*.55,g*.22],[x*.96,g*.95],[x,1e-4]]);for(let[T,S]of[[110,1],[164.8,.7],[220,.5]])h(d,x,T,T*4,[[x*.5,g*.035*S],[x*.96,g*.15*S],[x,1e-4]],{type:"triangle",bend:1});h(d,x,38,74,[[x*.9,g*.5],[x,1e-4]],{bend:1})},m=d=>{p(d,1.15,118,30,2.3),u(d,1.4,7e3,420,.5,[[.006,.75],[.2,.3],[1.3,1e-4]],{bend:.7});for(let[_,g,x]of[[220,.1,0],[329.6,.085,.02],[440,.07,.04],[554.4,.055,.07],[659.3,.05,.1],[987.8,.03,.14]])for(let T of[-1,1])h(d+x,2.6,_*(1+T*.0022),_*(1+T*.0022),[[.05,g],[.7,g*.55],[2.5,1e-4]],{pan:T*.5,type:_<400?"triangle":"sine"});for(let _=0;_<34;_++){let g=d+.06+Math.pow(Math.random(),1.4)*.95,x=[1318.5,1760,2217.5,2637,3520,4435][Math.random()*6|0];h(g,.3,x,x,[[.004,.022*(1.1-(g-d)*.8)],[.28,1e-4]],{pan:Math.random()*1.8-.9})}};if(t==="gate")Ve.cuts.forEach((d,_)=>{let g=_===Ve.cuts.length-1;f(i+d+.02,_===0?1:.5+_*.06,_%2?.55:-.55,_===0?1.5:.8),h(i+d+.02,.16,_?150:110,48,[[.004,_?.32:.75],[.15,1e-4]]),g&&h(i+Ve.ink,.12,1200,900,[[.002,.1],[.1,1e-4]],{type:"triangle"})}),p(i+Ve.fall,1.1,96,29,1.2),v(i+Ve.fall,.62),u(i+Ve.fall+.1,Ve.out-Ve.fall-.1,180,1500,.7,[[.5,.16],[1.2,.34],[Ve.out-Ve.fall-.12,.85],[Ve.out-Ve.fall-.1,1e-4]],{bend:1}),Ma.forEach((d,_)=>{if(d<Ve.fall+.1)return;let g=(Ma[_+1]||Ve.out)-d,x=Math.min(.34,Math.max(.07,g*1.5)),T=_%2?1:-1,S=.55+.75*_/Ma.length;u(i+d-x*.55,x*1.3,420+_*34,210+_*12,1.1,[[x*.5,S],[x*1.25,1e-4]],{pan:T*.5,bend:1}),h(i+d-.01,Math.max(.07,x*.7),84+_*2,44,[[.01,S*.55],[Math.max(.06,x*.65),1e-4]])}),y(i+Ve.draw,i+Ve.form+.02,.85),m(i+Ve.burst);else{u(i,me.still+.06,260,1900,.8,[[me.still-.04,.42],[me.still+.05,1e-4]],{bend:1}),h(i+me.still,.5,64,36,[[.006,.6],[.45,1e-4]]),u(i+me.still,1.24,130,520,.8,[[.7,.34],[me.blade-me.still-.06,.6],[me.blade-me.still-.02,1e-4]],{bend:1}),h(i+me.still,me.blade-me.still,33,58,[[.9,.42],[me.blade-me.still-.02,1e-4]],{bend:1}),u(i+me.close+.03,.26,2200,6400,6,[[.03,.16],[.22,.22],[.26,1e-4]],{bend:1});for(let[d,_]of[[2140,.05],[3420,.035],[5230,.02]])h(i+me.close+.05,.5,d,d*1.01,[[.02,_],[.36,1e-4]]);f(i+me.blade+.02,1.25,.2,1.9),h(i+me.blade,.3,130,44,[[.004,.7],[.28,1e-4]]),p(i+me.wide,1.2,104,25,1.7),u(i+me.wide,.72,2600,240,.5,[[.01,.8],[.25,.42],[.7,1e-4]],{bend:.8}),u(i+me.wide+.1,1.1,480,1500,.6,[[.3,.3],[.8,.16],[1.05,1e-4]]);for(let d=0;d<40;d++){let _=i+me.wide+.1+Math.random()*1.1;u(_,.03,2600+Math.random()*3e3,1600,2,[[.002,.05+.14*Math.random()],[.028,1e-4]],{pan:Math.random()*1.6-.8})}y(i+me.rise,i+me.form+.02,.85),m(i+me.burst)}}function td(n){try{yi=yi||new(window.AudioContext||window.webkitAudioContext),yi.resume()}catch{return}Cc();let e=yi.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.attack.value=.003,e.release.value=.18,ms=yi.createGain(),ms.gain.value=ey,e.connect(ms),ms.connect(yi.destination),Rc(yi,e,n,yi.currentTime+.02)}function Cc(n){if(ms){let e=ms;ms=null,e.gain.setTargetAtTime(0,yi.currentTime,n?.06:.01),setTimeout(()=>e.disconnect(),500)}}var ty=`
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`;function nd({send:n,snap:e,still:t,expand:i,warm:s}){let r=document.createElement("style");r.textContent=ty,document.head.append(r);let a=Qf(i),o="/",l=o,c=!1,u=!1,h=!1,f="",p=0,v=()=>{u||(u=!0,n({type:"asfaOpen",path:l}))};function y(){h||t||c||(h=!0,a.prepare(),s())}function m(g){let x=g||(l!==o?"gate":p>=2?f==="gate"?"expand":"gate":Math.random()<.5?"gate":"expand");return p=x===f?p+1:1,f=x,x}function d(g=o,x){if(c)return;l=g,y(),c=!0,u=!1;let T=t?"gate":m(x),S=T==="gate"&&!t?e():null;document.body.classList.add("leaving"),document.body.classList.toggle("expanding",T==="expand"),n({type:"asfaLoad",path:l===o&&!t?"/?in=expand":l}),t?v():(td(T),T==="expand"?i.play(v):a.play(S,v,l===o))}addEventListener("pointerdown",()=>{c&&!u&&(Cc(!0),v())},!0);function _(){c=!1,a.clear(),i.clear(),document.body.classList.remove("leaving","expanding")}return{enter:d,back:_,sound:Rc,warm:y,gate:a,expand:i,T:Ve,get way(){return f}}}var ny=`
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`,id=[5,12];function sd({open:n}){let e=document.createElement("style");e.textContent=ny,document.head.append(e);let t=document.getElementById("morn"),i=t.querySelector("ul"),s=null,r="",a=!1;function o(){let l=new Date().getHours(),c=new Date,u=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`,h=!!s?.lines?.length&&(a||s.date===u&&l>=id[0]&&l<id[1]),f=!t.hidden;if(t.hidden=!h,document.body.classList.toggle("mornon",h),!h)return;let p=JSON.stringify(s.lines);p!==r&&(r=p,i.innerHTML="",s.lines.slice(0,3).forEach((v,y)=>{let m=document.createElement("li"),d=document.createElement("button"),_=document.createElement("b");if(m.style.setProperty("--n",y),_.textContent=v.t,d.append(_),v.d){let g=document.createElement("span");g.textContent=v.d,d.append(g)}v.hot&&(d.className="hot"),d.onclick=()=>n(/^\/(?!\/)/.test(v.page||"")?v.page:"/"),m.append(d),i.append(m)})),f||(t.classList.remove("in"),t.offsetWidth,t.classList.add("in"))}return setInterval(o,3e4),{receive(l){s=l,o()},preview(){a=!0,o()},get on(){return!t.hidden}}}var Xe=n=>document.querySelector(n),ht=(n,e,t)=>Math.min(t,Math.max(e,n)),iy=n=>1-Math.pow(1-n,4),jn=n=>{try{window.webkit.messageHandlers.ronin.postMessage(n)}catch{window.__sent=(window.__sent||[]).concat(n)}};window.addEventListener("error",n=>jn({type:"log",msg:"error: "+n.message}));window.addEventListener("unhandledrejection",n=>jn({type:"log",msg:"reject: "+n.reason}));var Xi=matchMedia("(prefers-reduced-motion: reduce)").matches,wt=new os({canvas:Xe("#scene"),antialias:!1,powerPreference:"high-performance"});wt.toneMapping=Hn;wt.outputColorSpace=Pn;var Wi=new Gn,rt=new Ct(45,1.6,.05,700);Re.uNoise.value=mf();var Ed=new ut,Ia=ma(),an=Mf(),zc=_f(),Xr=Nf(),On=Ff(),Ea=Uf();Ed.add(Ia,an,zc);var $e=wf(Wi,rt,{p:new U(1.12,_n(1.12,3.35)+1.5,3.35),q:new kt().setFromEuler(new Vn(.06,-.5,.2,"ZYX"))},{ron:an,tor:Ia}),Sd=$e.me,qi=Cf(Wi,rt,jn),Td,Sa=Tf();Wi.add(Sa,Pf(),Sc(52e3,30,5.1,-16,1.25,.42,.98,.0085,4,11),Sc(3e4,120,-13,-56,1.35,.7,1.5,.035,2,23),Lf(900,36,3.4,-22,1.15,31),Td=If(300,32,47),Of(),Df(150),zf(),Bf(),Xr,On,Ea,Ed);var Nn=new Bt(4,4,{type:Cn,samples:4}),Bc=new Bt(4,4,{type:Cn,depthBuffer:!1}),Qr=()=>new Bt(4,4,{type:Cn,depthBuffer:!1}),_i=Qr(),kc=Qr(),Yr=Qr(),Hc=Qr(),Vc=Qr(),sy="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ua=(n,e)=>new Xn(new st({uniforms:e,vertexShader:sy,fragmentShader:n,depthTest:!1,depthWrite:!1})),Vr=Ua(`uniform sampler2D t; uniform vec2 px,uL; uniform float uAs; varying vec2 v; void main(){ vec3 c=vec3(0.); float sky=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<.5?-1.:1.)*px; vec4 s=texture2D(t,v+o); float l=dot(s.rgb,vec3(.3,.6,.1)); c+=s.rgb*smoothstep(.62,1.5,l); sky+=step(.995,s.a)*min(l,2.5); }
  vec2 d=(v-uL)*vec2(uAs,1.); gl_FragColor=vec4(c*.25,sky*.25*exp(-dot(d,d)*11.)); }`,{t:{value:null},px:{value:new _e},uL:{value:new _e},uAs:{value:1.6}}),Gr=Ua("uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec4 c=texture2D(t,v)*.20; c+=(texture2D(t,v+d*1.4)+texture2D(t,v-d*1.4))*.165; c+=(texture2D(t,v+d*3.3)+texture2D(t,v-d*3.3))*.125; c+=(texture2D(t,v+d*5.2)+texture2D(t,v-d*5.2))*.075; c+=(texture2D(t,v+d*7.1)+texture2D(t,v-d*7.1))*.035; gl_FragColor=c; }",{t:{value:null},d:{value:new _e}}),Pc=Ua(`uniform sampler2D t; uniform vec2 uL; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} void main(){ vec2 d=(uL-v)/26.; vec2 p=v+d*h(v*700.); float a=0.,w=1.; for(int i=0;i<26;i++){ a+=texture2D(t,p).a*w; w*=.955; p+=d; } gl_FragColor=vec4(a/14.); }`,{t:{value:null},uL:{value:new _e}}),Ta={on:!0};var ry=`uniform sampler2D tDiffuse,tB1,tB2,tSh; uniform vec3 uSh; uniform vec2 uDof; uniform float uT,uFade,uExp,uWet,uHz,uAs; uniform vec3 uTint; uniform vec2 uRon; uniform float uImp; uniform vec4 uCutL,uCutS,uCutC; uniform vec2 uRes; uniform sampler2D tVid,tK,tPl; uniform float uVid,uVa; varying vec2 v;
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
  if(uImp>.5){ float l=dot(c,vec3(.3,.6,.1)); float m=smoothstep(.34,.42,l); c=uImp>4.5?mix(vec3(.93,.91,.86),vec3(.012,.014,.02),abs(step(5.5,uImp)-smoothstep(.10,.15,l+.05*(vn(v*vec2(uAs,1.)*90.)-.5)))):uImp>2.5?mix(vec3(.02,.022,.03),vec3(.93,.90,.83),smoothstep(-.05,.05,l-.60-.15*(uImp-3.)+.10*(vn(v*vec2(uAs,1.)*70.)-.5))):uImp<1.5?(1.-c)*vec3(.9,.95,1.08):mix(vec3(.03,0.,.0),vec3(.86,.06,.05),m); }
  c+=(h(v*900.+fract(uT))-.5)*.022; gl_FragColor=vec4(c*uFade,1.); }`,bi=Ua(ry,{tDiffuse:{value:null},tB1:{value:null},tB2:{value:null},tSh:{value:null},uSh:{value:new U},uDof:{value:new _e},uT:{value:0},uFade:{value:1},uExp:{value:1.55},uWet:{value:0},uHz:{value:0},uTint:{value:new U(1,1,1)},uAs:{value:1.6},uRon:{value:new _e(-9,-9)},uImp:{value:0},uCutL:{value:new nt},uCutS:{value:new nt},uCutC:{value:new nt},tVid:{value:null},tK:{value:null},tPl:{value:null},uVid:{value:0},uVa:{value:1.54},uRes:{value:new _e(1,1)}}),ur=1.3,Ht=0,Nt=0;function Zr(){if(Ht=innerWidth,Nt=innerHeight,!Ht||!Nt)return;let n=Math.min(devicePixelRatio||1,ur);wt.setPixelRatio(n),wt.setSize(Ht,Nt,!1);let e=Math.round(Ht*n),t=Math.round(Nt*n);Nn.setSize(e,t),Bc.setSize(e,t);for(let i of[_i,kc,Vc])i.setSize(e>>2,t>>2);for(let i of[Yr,Hc])i.setSize(e>>3,t>>3);rt.aspect=Ht/Nt,rt.fov=Ad=Ht/Nt<1.5?49:45,rt.updateProjectionMatrix()}addEventListener("resize",()=>{Zr(),Fa()});var on=ed({scene:Wi,cam:rt,renderer:wt,ron:an,kat:Sd,lil:Td,stars:qi.group}),Na=!1,Ad=45,Kn={apps:[],menu:[],games:[],insets:{}},At=[],wi=null,sn="home",nn=0;var Mn=0,Yc=0,Zc=0,ba=0,wa=0,gs=1,Jn=20,hr=!1,Rd=30,Gc=0,Jr=-1,rd=new U(0,1.42,6),Cd=n=>Kn.apps.find(e=>e.id===n),$c={rain:0,snow:0,cloud:0,temp:12,thunder:!1},Wc={lat:51.51,lon:-.13},Fn=null;function Pd(n,e,t){let i=Math.PI/180,s=n/864e5+24405875e-1-2451545,r=(280.46+.9856474*s)%360,a=(357.528+.9856003*s)%360*i,o=(r+1.915*Math.sin(a)+.02*Math.sin(2*a))*i,l=(23.439-4e-7*s)*i,c=Math.asin(Math.sin(l)*Math.sin(o)),u=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o))/i,h=((280.46061837+360.98564736629*s+t-u)%360+540)%360-180;return{h:Math.asin(Math.sin(e*i)*Math.sin(c)+Math.cos(e*i)*Math.cos(c)*Math.cos(h*i))/i,rising:h<0}}var wn=n=>new Be(n),od={night:{moon:16771528,glow:9413542,mist:4939880,zen:726300,ink:857369,amb:[1,1,1],exp:1.55,clk:8327705},dusk:{moon:16759180,glow:11108492,mist:5068404,zen:1186360,ink:1053471,amb:[1.05,.98,1.12],exp:1.5,clk:3803670},sunset:{moon:16725776,glow:15764050,mist:8410730,zen:2763864,ink:1839642,amb:[1.5,1,.84],exp:1.22,clk:3998984},dawn:{moon:16741444,glow:15902864,mist:8159894,zen:2837108,ink:1579039,amb:[1.4,1.12,1.02],exp:1.22,clk:4852240},gold:{moon:16760937,glow:15646860,mist:9407628,zen:3498122,ink:2104346,amb:[1.9,1.55,1.12],exp:1.15,clk:7147528},day:{moon:16770992,glow:11848914,mist:7773356,zen:1923718,ink:1845803,amb:[2.1,2.05,1.75],exp:1.02,clk:9049618}},ot={moon:wn(16771528),glow:wn(9413542),mist:wn(4939880),zen:wn(726300),ink:wn(857369),amb:new Be(1,1,1),clk:wn(8327705),exp:1.55,sun:0,day:0,warm:0,y:.262,tint:new U(1,1,1),frost:0,heat:0,wet:0},ad=[[0,.4,9313554,12076570,0,13220004,14207928,[1,1,1]],[0,.3,9313554,12076570,0,14857917,15847378,[1,1,.98]],[1,.55,15909836,16770278,.55,15243947,16503768,[.94,1.08,.9]],[1,1,15774656,16769252,1,15110052,16569562,[.8,1.16,.72]],[0,.22,5208620,8824900,1,3099174,6257728,[.72,1.22,.6]],[0,.2,5208620,8824900,1,2506783,5139510,[.7,1.2,.58]],[0,.2,5208620,8824900,1,2374686,4875827,[.78,1.16,.6]],[0,.24,5929516,10135620,1,2901024,6254132,[.92,1.1,.66]],[0,.55,10703386,13208106,1,6244896,9071148,[1.08,1.02,.74]],[0,1,9378320,13652506,1,6167056,10239768,[1.16,.98,.74]],[0,1,9376272,12859924,.8,5772302,9384472,[1.1,.97,.82]],[0,.55,9313554,12076570,0,9180944,12076570,[1,1,1]]];function Ld(n){let e=n/864e5+24405875e-1-2451545,t=Math.PI/180,i=(357.528+.9856003*e)*t,s=280.46+.9856474*e+1.915*Math.sin(i)+.02*Math.sin(2*i),r=(134.963+13.064993*e)*t,a=(297.85+12.190749*e)*t,l=((218.316+13.176396*e+6.289*Math.sin(r)+1.274*Math.sin(2*a-r)+.658*Math.sin(2*a)-.186*Math.sin(i)+.214*Math.sin(2*r)-s)%360+360)%360;return{angle:l,lit:(1-Math.cos(l*t))/2}}var Id=!1,Aa=6,Zn=-1,$r=1,ys=null;function oy(){let n=new Date,e=Fn?.month!=null?Fn.month+.5:n.getMonth()+(n.getDate()-1)/31,t=Math.floor(e+12-.5)%12,i=(t+1)%12,s=(e+12-.5)%1,r=ad[t],a=ad[i],o=h=>r[h]+(a[h]-r[h])*s,l=(h,f)=>h.copy(wn(r[f])).lerp(wn(a[f]),s),c=s<.5?r[0]:a[0],u=s<.5?r:a;return or.uPet.value=c,or.uMuch.value=o(1),or.cA.value.copy(wn(u[2])),or.cB.value.copy(wn(u[3])),Br.uLeaf.value=o(4),l(Br.cL1.value,5),l(Br.cL2.value,6),Re.uGreen.value.set(...[0,1,2].map(h=>r[7][h]+(a[7][h]-r[7][h])*s)),e}function ay(n){let e=$n?.wx||$c,t=1-ot.day,i=1-ht(e.rain*3+e.snow*3,0,1),s=oy(),r=ht((e.temp-11)/5,0,1)*ht((s-4.4)/.8,0,1)*ht((8.4-s)/.8,0,1);Xr.material.uniforms.uAmt.value+=(r*i*(1-ot.sun)-Xr.material.uniforms.uAmt.value)*(1-Math.exp(-n*.6)),Xr.visible=Xr.material.uniforms.uAmt.value>.01;let a=On.material.uniforms;if(Zn<0)Aa-=n,Aa<0&&(ot.sun>.5&&i>.7&&!$e.active&&(Zn=0,$r=Math.random()<.7?1:-1,a.uDir.value=$r,On.userData={y:8.5+Math.random()*5,z:-34-Math.random()*16,v:4.6+Math.random()*1.4}),Aa=($n?.low?16:45)+Math.random()*($n?.low?20:60));else{Zn+=n;let u=On.userData,h=-44+Zn*u.v;a.uAt.value.set(Mn+h*$r,u.y+h*.035+Math.sin(Zn*.5)*.35,u.z),a.uSz.value=1.05,On.visible=!0,h>46&&(Zn=-1,On.visible=!1)}let o=new U(an.position.x,an.position.y+2.1,an.position.z);rt.updateMatrixWorld(),o.project(rt),ys=[(o.x+1)/2*Ht,(1-o.y)/2*Nt],bi.material.uniforms.uRon.value.set((o.x+1)/2,(o.y+1)/2+.012);let l=(Yc+1)/2*Ht-ys[0],c=(Zc+1)/2*Nt-ys[1];an.userData.update(n,{away:!$e.active&&(Fn?.away??Id),wet:e.rain>.05||e.snow>.05,near:$e.active||qc>0&&Jn-qc<4&&!document.body.classList.contains("open"),lx:$e.active?0:ht(l/Ht*1.5,-.75,.75),ly:$e.active?0:ht(c/Nt*.5,-.22,.16),lamp:ht(1-ot.day*1.6,0,1)*(1-ot.warm*.35)})}var qc=-99,ld=!1,rn={x:0,z:0,s:0,ok:!1},Wr=new U;function ly(n,e){if(sn!=="home"||document.body.classList.contains("open"))return;if(Wr.set(n/Ht*2-1,1-e/Nt*2,.5).unproject(rt).sub(rt.position).normalize(),Wr.y>-.03){rn.ok=!1;return}let t=.3,i=0,s=0;for(let r=0;r<3;r++){let a=(t-rt.position.y)/Wr.y;i=rt.position.x+Wr.x*a,s=rt.position.z+Wr.z*a,t=_n(i,s)+.35}if(rt.position.z-s>22){rn.ok=!1;return}rn.ok&&(rn.s=Math.min(1,rn.s+Math.hypot(i-rn.x,s-rn.z)*.55)),rn.x=i,rn.z=s,rn.ok=!0}var Dd=(n,e)=>ys&&sn==="home"&&!document.body.classList.contains("open")&&Math.abs(n-ys[0])<Nt*.045&&Math.abs(e-ys[1])<Nt*.07,$n=null,cd=!0;function Kr(){let n=Fn?.sun!=null?{h:Fn.sun,rising:!!Fn.rising}:Pd(Date.now(),Wc.lat,Wc.lon),e=n.rising?"dawn":"sunset",t=[[-11,"night"],[-5,"dusk"],[-.5,e],[3,e],[7,"gold"],[11,"day"]],i=0;for(;i<t.length-1&&n.h>t[i+1][0];)i++;let s=od[t[i][1]],r=od[(t[i+1]||t[i])[1]],a=i<t.length-1?ht((n.h-t[i][0])/(t[i+1][0]-t[i][0]),0,1):0,o={sun:n.h>-4?1:0,exp:s.exp+(r.exp-s.exp)*a,day:ht((n.h-2)/8,0,1),warm:ht((n.h+7)/5,0,1)*ht((11-n.h)/6,0,1),low:n.h>-3&&n.h<7},l=Fn?.phase!=null?{angle:Fn.phase,lit:(1-Math.cos(Fn.phase*Math.PI/180))/2}:Ld(Date.now());Re.uPhase.value.set(-Math.cos(l.angle*Math.PI/180),Math.sin(l.angle*Math.PI/180)),Re.uLit.value=.3+.7*l.lit;for(let v of["moon","glow","mist","zen","ink","clk"])o[v]=wn(s[v]).lerp(wn(r[v]),a);o.amb=new Be(...s.amb).lerp(new Be(...r.amb),a);let c=[[-11,.262],[-4.01,-.17],[-4,-.17],[-.8,.035],[4,.125],[10,.25],[30,.285]],u=0;for(;u<c.length-2&&n.h>c[u+1][0];)u++;o.y=c[u][1]+(c[u+1][1]-c[u][1])*ht((n.h-c[u][0])/(c[u+1][0]-c[u][0]),0,1);let h=Fn?.wx||$c,f=window.__fightClear?{...h,rain:0,snow:0,cloud:.3,thunder:!1}:h,p=v=>{let y=v.r*.3+v.g*.55+v.b*.15;return v.lerp(new Be(y*.93,y*1,y*1.06),ht(f.cloud,0,1)*(.3+.25*o.day)+.15*f.rain)};for(let v of["glow","mist","zen"])p(o[v]);o.zen.lerp(o.mist,f.cloud*.35*o.day),o.exp*=1-.12*f.rain*(.4+.6*o.day)-.05*f.cloud*o.day,o.amb.multiplyScalar(1-.16*f.cloud*o.day-.12*f.rain*o.day),o.frost=ht((3.5-f.temp)/4,0,1),o.heat=ht((f.temp-23)/8,0,1),o.wet=ht(f.rain*1.15,0,1),o.tint=new U(1+.07*o.heat-.05*o.frost,1+.015*o.heat,1-.1*o.heat+.06*o.frost),o.wx=f,$n=o}var Lc=0,Ic=0,ud=!1;function cy(n){!!window.__fightClear!==ud&&(ud=!!window.__fightClear,Kr()),$n||Kr();let e=cd?1:1-Math.exp(-n*.9);cd=!1;for(let s of["moon","glow","mist","zen","ink","clk","amb"])ot[s].lerp($n[s],e);for(let s of["exp","sun","day","warm","frost","heat","wet"])ot[s]+=($n[s]-ot[s])*e;ot.y+=($n.y-ot.y)*e,ot.tint.lerp($n.tint,e),Re.cMoon.value.copy(ot.moon),Re.cGlow.value.copy(ot.glow),Re.cMist.value.copy(ot.mist),Re.cZen.value.copy(ot.zen),Re.cInk.value.copy(ot.ink),Re.cClk.value.copy(ot.clk),Re.uAmb.value.copy(ot.amb),Re.uSun.value=ot.sun,Re.uDay.value=ot.day,Re.uWarm.value=ot.warm,Re.uFrost.value=ot.frost,Re.uHeat.value=ot.heat,Re.uMoon.value.set(.118,ot.y,-1).normalize();let t=$n.wx;Re.uRain.value+=(t.rain-Re.uRain.value)*e,Re.uSnow.value+=(t.snow-Re.uSnow.value)*e,Re.uCloud.value+=(t.cloud-Re.uCloud.value)*e,t.thunder&&!Xi?(Jn>Lc&&(Lc&&(Ic=1),Lc=Jn+5+Math.random()*13),Ic*=Math.exp(-n*5),Re.uFlash.value=Ic*(.55+.45*Math.sin(Jn*47))):Re.uFlash.value=0,Re.uFlash.value+=$e.flash;let i=bi.material.uniforms;i.uExp.value=ot.exp*(1-.24*$e.dim),i.uWet.value=ot.wet,i.uHz.value=ot.heat,i.uTint.value.copy(ot.tint),i.uAs.value=rt.aspect}setInterval(Kr,2e4);var uy=n=>{if(!At.length)return va;let e=ht(Math.floor(n),0,At.length-1),t=Math.min(e+1,At.length-1);return At[e].x+(At[t].x-At[e].x)*(n-e)};function jr(n){let e=$e.tick(n);qi.tick(n,Jn,$e.active),n*=e,$e.world(n),Ea.visible=$e.age>=0,Ea.material.uniforms.uAge.value=$e.age,Ea.material.uniforms.uFrom.value.copy($e.from),$e.hits===1&&!ld&&Zn<0&&ot.sun>.5&&Re.uRain.value<.1&&($r=1,On.material.uniforms.uDir.value=1,On.userData={y:9.5,z:-40,v:10},Zn=1.1),ld=$e.hits>0,bi.material.uniforms.uImp.value=$e.impact>2?3+ot.day:$e.impact;{let u=bi.material.uniforms;u.uCutL.value.copy($e.L),u.uCutS.value.copy($e.S),u.uCutC.value.copy($e.C),u.uRes.value.set(innerWidth,innerHeight)}on.tick(n),on.active&&(bi.material.uniforms.uImp.value=on.impact()),Jn+=n,Re.uTime.value=Jn,bi.material.uniforms.uT.value=Jn,cy(n),rn.s*=Math.exp(-n*1.5);let t=Re.uPtr.value,i=1-Math.exp(-n*14);t.x+=(rn.x-t.x)*i,t.y+=(rn.z-t.y)*i,t.z=Xi?0:rn.s;let s=1-Math.exp(-n*3.2);{let u=$e.filmOn,h=u?Math.max(s,1-Math.exp(-n*4)):s;ba+=((u?0:Yc)-ba)*h,wa+=((u?0:Zc)-wa)*h}let r=sn==="games"?uy(nn)-1.25:0;Mn+=(r-Mn)*(1-Math.exp(-n*(sn==="games"&&Mn>va-4?5.5:2.6))),Math.abs(r-Mn)<5e-4&&(Mn=r),gs<1&&(gs=Math.min(1,gs+n/3.4));let a=iy(gs),o=ht(Mn/8,0,1),l=rd.z-o*.35;rt.position.set(Mn+ba*.16+(1-a)*.95,rd.y+wa*-.07+(1-a)*.35+Math.sin(Jn*.35)*.012,l-(1-a)*1.75),$e.active&&rt.position.add($e.camOff),rt.rotation.set(ef.degToRad(5.6+(1-a)*7)-wa*.012+o*.03,-ba*.022,(1-a)*.05,"YXZ");{let u=$e.zoom;if(Re.uZoom.value=window.__noclock?1:u,u>0){let f=$e.look.clone().sub(rt.position);rt.rotation.x+=(Math.atan2(f.y,Math.hypot(f.x,f.z))-rt.rotation.x)*u,rt.rotation.y+=(Math.atan2(-f.x,-f.z)-rt.rotation.y)*u}let h=Ad*(1-(window.__zk||.6)*u);Math.abs(rt.fov-h)>1e-4&&(rt.fov=h,rt.updateProjectionMatrix())}on.camera(),Re.uCam.value.copy(rt.position),Re.uHillX.value=5+Mn*.86,Re.uLow.value=o;let c=Re.uHillX.value;Ia.position.set(c-2.6,_n(c-2.6,-41)-.15,-41),Ia.rotation.y=.34,an.position.set(c+2.7,_n(c+2.7,-37.5)+.25,-37.5),an.scale.setScalar(1.35),zc.position.set(c-11.2,_n(c-11.2,-42)-.2,-42),zc.scale.setScalar(1.16),ay(n),Sd.visible=Mn<6&&$e.shown&&!window.__noclock,an.visible=!window.__noronin,hy(Ra?$e.hideRonin?0:$e.ronA:1),wi&&(wi.visible=Mn>2.5,wi.children.forEach((u,h)=>{let f=u.userData.u.uHot;f.value+=((sn==="games"&&(h===Jr||Jr<0&&h===Math.round(nn))?1:0)-f.value)*(1-Math.exp(-n*8))}))}var hd=1,Dc=[];function hy(n){if(n!==hd){Dc.length||an.traverse(e=>{if(e.isMesh&&!e.userData.lamp){let t=e.material;Dc.push([e,t,e.renderOrder,{blending:t.blending,blendSrc:t.blendSrc,blendDst:t.blendDst,blendSrcAlpha:t.blendSrcAlpha,blendDstAlpha:t.blendDstAlpha}])}});for(let[e,t,i,s]of Dc)if(e.layers.set(n>0?0:31),n>=1)Object.assign(t,s),e.renderOrder=i;else{let r=s.blendDst===fn;Object.assign(t,{blending:gi,blendSrc:hc,blendDst:r?fn:fc,blendSrcAlpha:us,blendDstAlpha:fn,blendAlpha:n}),e.renderOrder=Math.max(i,1)}hd=n}}var Uc=new U,ar=null,lr=null,cr=null,Ra=!1,fd=new Be;function fr(){let n=bi.material.uniforms;wt.setRenderTarget(Nn),wt.render(Wi,rt);let e=on.active?Bc:Nn;if(on.active&&on.render(Nn,Bc),Ta.on){Uc.copy(Re.uMoon.value).multiplyScalar(300).add(rt.position).project(rt);let i=Uc.x*.5+.5,s=Uc.y*.5+.5,r=(c,u)=>{wt.setRenderTarget(u),c.render(wt)};Vr.material.uniforms.t.value=e.texture,Vr.material.uniforms.px.value.set(1/Nn.width,1/Nn.height),Vr.material.uniforms.uL.value.set(i,s),Vr.material.uniforms.uAs.value=rt.aspect,r(Vr,_i);let a=Gr.material.uniforms;a.t.value=_i.texture,a.d.value.set(1/_i.width,0),r(Gr,kc),a.t.value=kc.texture,a.d.value.set(0,1/_i.height),r(Gr,_i),a.t.value=_i.texture,a.d.value.set(1/Yr.width,0),r(Gr,Yr),a.t.value=Yr.texture,a.d.value.set(0,1/Yr.height),r(Gr,Hc),Pc.material.uniforms.t.value=_i.texture,Pc.material.uniforms.uL.value.set(i,s),r(Pc,Vc);let o=(ot.sun>.5?.2+.4*ot.warm:.13*Re.uLit.value)*(1-.85*Re.uCloud.value),l=Re.cMoon.value;n.uSh.value.set(l.r*o,l.g*o,l.b*o),n.uDof.value.set(.0085/rt.aspect,.0085),n.tB1.value=_i.texture,n.tB2.value=Hc.texture,n.tSh.value=Vc.texture}else n.uSh.value.set(0,0,0),n.uDof.value.set(0,0),n.tB1.value=n.tB2.value=n.tSh.value=Ud;$e.filmOn&&!ar&&(ar=new Jo($e.vid),ar.colorSpace=Pt),Ra=!!(ar&&ar.version>2&&$e.filmOn),$e.texReady=Ra;let t=Ra?$e.filmA:0;if(n.uVid.value=t,t>0){lr||(lr=new Bt(Math.ceil(Nn.width/2),Math.ceil(Nn.height/2))),lr.width!==Math.ceil(Nn.width/2)&&lr.setSize(Math.ceil(Nn.width/2),Math.ceil(Nn.height/2));let i=$e.vid;i.videoWidth&&(n.uVa.value=i.videoWidth/i.videoHeight),Sa.material.uniforms.uKOnly.value=1,wt.getClearColor(fd);let s=wt.getClearAlpha();wt.setClearColor(0,1),wt.setRenderTarget(lr),wt.clear(),wt.render(Sa,rt),wt.setClearColor(fd,s),Sa.material.uniforms.uKOnly.value=0,n.tVid.value=ar,n.tK.value=lr.texture;let r=$e.plate;r&&(!cr||cr.image!==r)&&(cr?.dispose(),cr=new en(r),cr.colorSpace=Pt),n.tPl.value=cr}n.tDiffuse.value=e.texture,wt.setRenderTarget(null),bi.render(wt),on.active&&on.top(Ht,Nt)}var Ud=new Bi(new Uint8Array(4),1,1);Ud.needsUpdate=!0;var Ca=0,Pa=0,Nc=0,dd=1.3,bn=[];window.__pace=bn;function Nd(n){if(requestAnimationFrame(Nd),bn.push(-n),hr||!Ht||_s.gate.busy||on.rest)return;let e=on.active?120:Rd;if(n<Nc-5)return;Nc=Math.max(Nc+1e3/e,n);let t=Math.min(.1,(n-Gc)/1e3);Gc=n;let i=performance.now();jr(t);let s=performance.now();fr(),bn.push(n,s-i,performance.now()-s),bn.length>4e3&&(bn.length=0),Ca++,n-Pa>2e3&&(window.__fps=Ca/(n-Pa)*1e3,Ca=0,Pa=n)}function Jc(n,e,t,i){n.innerHTML="";let s=document.createElement("span");s.className="ink-stroke";let r=document.createElement("span");r.className="lbl",r.textContent=e;let a=r.cloneNode(!0);a.className="lbl over",a.ariaHidden="true",n.append(s,r,a),n._s=t}function Kc(n){let e=n.querySelector(".lbl");if(!e)return;let t=parseFloat(getComputedStyle(n).fontSize),i=Math.round(e.offsetWidth+t*1.7),s=Math.round(t*1.95),r=n.querySelector(".ink-stroke");r.style.cssText=`width:${i}px;height:${s}px;left:${-t*.75}px;top:${(n.offsetHeight-s)/2}px`,r.innerHTML=Vf(i,s,n._s,n.classList.contains("red")?"#a8171b":"#f3eee2")}function Fa(){document.querySelectorAll(".ink").forEach(Kc)}function Mi(n,e,t,i=""){let s=document.createElement("button");return s.className="ink "+i,Jc(s,n,e),s.onclick=t,s}function fy(n,e){if(Xi)return;let t=Xe("#cut");t.style.setProperty("--x",n+"px"),t.style.setProperty("--y",e+"px"),t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}function Oa(n,e,t){fy(e??Ht/2,t??Nt/2),setTimeout(()=>jn({type:"launch",id:n}),Xi?0:170)}var _s=nd({send:jn,still:Xi,expand:on,warm:()=>on.prepare(jr,fr),snap:()=>{fr();let n=document.createElement("canvas"),e=wt.domElement;return n.width=e.width,n.height=e.height,n.getContext("2d").drawImage(e,0,0),n}}),dy=()=>{let n=Mi("ASFA",45,()=>_s.enter(),"red");return n.addEventListener("pointerenter",_s.warm),n};setTimeout(_s.warm,9e3);var pd=sd({open:n=>_s.enter(n)});function md(){let n=Xe("#menu");n.innerHTML="",Kn.menu.map(Cd).filter(Boolean).slice(0,8).forEach((r,a)=>n.append(Mi(r.name,a+3,o=>Oa(r.id,o.clientX||void 0,o.clientY||void 0))));let e=Xe("#foot");e.innerHTML="",Na&&e.append(Mi("Games",41,()=>Ei("games"),"red")),e.append(Mi("All apps",42,()=>zn(!0),"red"),Mi("Notes",44,()=>qi.panel(!0),"red"),dy(),Mi("Power",43,()=>La(!0),"red"));let t=Xe("#power");t.innerHTML="",[["Lock","lock"],["Sleep","sleep"],["Restart","restart"],["Shut down","shutdown"]].forEach(([r,a],o)=>t.append(Mi(r,61+o,()=>{La(!1),jn({type:"power",action:a})},"red"))),t.append(Mi("Cancel",66,()=>La(!1)));let i=document.documentElement.style,s=Kn.insets||{};for(let r of["top","bottom","left","right"])i.setProperty("--"+r,(s[r]||0)+"px");Fa()}function La(n){document.body.classList.toggle("power",n),Fa(),Xe(n?"#power":"#foot").firstElementChild?.focus({preventScroll:!0}),document.activeElement?.blur()}function py(n){let e=Xe("#song");if(document.body.classList.toggle("music",!!n),!n)return;let t=n.name||"Nothing playing";Xe("#title").textContent!==t&&(Xe("#title").textContent=t,e.classList.remove("swap"),e.offsetWidth,e.classList.add("swap")),Xe("#artist").textContent=n.artist||n.app||"",e.classList.toggle("paused",!n.playing),_y(!!n.playing)}function my(n){let e=[];if(n.place&&(Wc=n.place),n.weather){e.push(`${Math.round(n.weather.temp)}\xB0 ${n.weather.text}`);let t=n.weather;Object.assign($c,{rain:t.rain,snow:t.snow,cloud:t.cloud,temp:t.temp,thunder:!!t.thunder})}Kr(),n.battery!=null&&e.push(`Battery ${n.battery}%${n.charging?", charging":""}`),Xe("#wx").innerHTML="",e.forEach(t=>{let i=document.createElement("p");i.textContent=t,Xe("#wx").append(i)})}var gd=0;async function gy(){if(!Na)return;let n=++gd,e=Kn.genres||{};At=Kn.games.map(Cd).filter(Boolean).map(s=>({...s,genre:e[s.id]||"Other"})).sort((s,r)=>s.genre.localeCompare(r.genre)),At.push({name:"Add a game",add:!0});let t=va;At.forEach((s,r)=>{r&&(t+=kf+(s.genre!==At[r-1].genre?.75:0)),s.x=t});let i=await Hf(At);n===gd&&(wi&&(Wi.remove(wi),wi.traverse(s=>{s.geometry?.dispose(),s.material&&(s.material.uniforms?.uT?.value?.dispose(),s.material.dispose())})),wi=i,Wi.add(i),nn=ht(nn,0,At.length-1),za())}var Xc=-9;function za(){let n=ht(Math.round(nn),0,At.length-1);if(n===Xc&&Xe("#gname").dataset.n===At[n]?.name)return;Xc=n;let e=At[n];if(!e)return;let t=Xe("#gname");t.dataset.n=e.name,t.textContent=e.name,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),Xe("#gcount").textContent=e.add?"Choose what hangs here":`${e.genre}, ${n+1} of ${At.length-1}`,Jc(Xe("#gplay"),e.add?"Choose a game":"Play "+e.name,77),Kc(Xe("#gplay"))}function Ei(n){n===sn||n==="games"&&!Na||(sn=n,document.body.dataset.view=n,Jr=-1,n==="games"&&(Xc=-9,za(),Fa()))}function jc(n,e,t){let i=At[n];i&&(i.add?jn({type:"settings"}):Oa(i.id,e,t))}Xe("#gplay").onclick=n=>jc(Math.round(nn),n.clientX||void 0,n.clientY||void 0);Xe("#gback").onclick=()=>Ei("home");Jc(Xe("#gback"),"Back",88);var vs=0,xs=[],Fd=0,vd=0,vy=document.querySelector(".rod.a"),xy=document.querySelector(".rod.b");function Gi(n,e,t){Fd=n;let i=Xe("#roll"),s=i.offsetWidth,r=74-34*Math.max(0,n),a=r/2+(s/2-r/2)*n,o=s/2-a,l=(a*1).toFixed(1);i.style.visibility=e>=1?"hidden":"visible",i.style.transform=`translateY(${(-e*46).toFixed(1)}vh) rotate(${(e*-7).toFixed(2)}deg)`,i.style.opacity=ht((1-e)*3,0,1),Xe("#sheet").style.clipPath=Xe("#under").style.clipPath=`inset(-60px ${o.toFixed(1)}px)`;for(let[u,h,f]of[[vy,o-r/2,-1],[xy,s-o-r/2,1]])u.style.setProperty("--x",h.toFixed(1)+"px"),u.style.setProperty("--w",r.toFixed(1)+"px"),u.style.setProperty("--o",f*l+"px"),u.style.setProperty("--c",(.35+.65*(1-n)).toFixed(2));let c=Xe("#tie").style;c.opacity=n>.02?0:ht((1-t)*2,0,1),c.transform=`translateY(${(t*70).toFixed(1)}px) rotate(${(t*24).toFixed(1)}deg) scaleX(${(1+t*.35).toFixed(2)})`}function yy(n,e){let t=++vd,i=performance.now(),s=Fd,r=f=>f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2,a=Xe("#roll").style.visibility!=="visible";if(Xi){Gi(n?1:0,n?0:1,1);return}let o=n&&a?e?120:330:0,l=n&&a?e?60:210:0,c=n?(e?420:900)*(1-s*.6):520*Math.max(.3,s),u=n?0:260,h=f=>{if(t!==vd)return;let p=Math.max(0,f-i);if(n)if(p<o)Gi(0,Math.pow(1-p/o,3)*.999,0);else if(p<o+l)Gi(0,0,(p-o)/l);else{let v=ht((p-o-l)/c,0,1);if(Gi(s+(1-s)*(1-Math.pow(1-v,3.4)+Math.sin(v*Math.PI)*0),0,1),v>=1)return}else{let v=ht(p/c,0,1);if(v<1)Gi(s*(1-r(v)),0,1);else{let y=ht((p-c)/u,0,1);if(Gi(0,y*y,y<1?0:1),y>=1)return}}requestAnimationFrame(h)};h(i)}addEventListener("resize",()=>{document.body.classList.contains("open")&&Gi(1,0,1)});function zn(n,e=""){let t=document.body.classList.contains("open");document.body.classList.toggle("open",n),n&&(Xe("#find").value=e,Od()),n!==t&&yy(n,!!e),n?Xe("#find").focus({preventScroll:!0}):Xe("#find").blur()}var xd=null,Fc=(n,e,t)=>Mi(n,e,()=>jn({type:"music",action:t}));function _y(n){if(n===xd)return;xd=n;let e=Xe("#sc");e.innerHTML="",e.append(Fc("Back",71,"previous"),Fc(n?"Pause":"Play",72,"toggle"),Fc("Next",73,"next")),e.querySelectorAll(".ink").forEach(Kc)}function Od(){let n=Xe("#find").value.trim().toLowerCase();xs=Kn.apps.filter(t=>t.name.toLowerCase().includes(n)).sort((t,i)=>n&&i.name.toLowerCase().startsWith(n)-t.name.toLowerCase().startsWith(n)||t.name.localeCompare(i.name)),vs=0;let e=Xe("#grid");e.innerHTML="",xs.forEach((t,i)=>{let s=document.createElement("button");s.className="app";let r=t.icon?Object.assign(new Image,{src:t.icon,alt:"",loading:"lazy"}):Object.assign(document.createElement("i"),{textContent:t.name[0]}),a=document.createElement("span");a.textContent=t.name,s.append(r,a),s.onclick=o=>{zn(!1),Oa(t.id,o.clientX||void 0,o.clientY||void 0)},e.append(s)}),Xe("#none").hidden=!!xs.length,zd()}function zd(){[...Xe("#grid").children].forEach((n,e)=>{n.classList.toggle("sel",e===vs),e===vs&&n.scrollIntoView({block:"nearest"})})}Xe("#find").oninput=Od;Xe("#shade").onclick=()=>zn(!1);Xe("#close").onclick=()=>zn(!1);addEventListener("keydown",n=>{if(document.body.classList.contains("open")){let e=Math.max(1,getComputedStyle(Xe("#grid")).gridTemplateColumns.split(" ").length),t={ArrowRight:1,ArrowLeft:-1,ArrowDown:e,ArrowUp:-e}[n.key];if(n.key==="Escape")zn(!1);else if(t&&xs.length)n.preventDefault(),vs=ht(vs+t,0,xs.length-1),zd();else if(n.key==="Enter"&&xs[vs]&&n.target.id!=="close"){n.preventDefault();let i=xs[vs];zn(!1),Oa(i.id)}return}if(!(n.metaKey||n.ctrlKey)){if(document.body.classList.contains("power")&&n.key==="Escape"){La(!1);return}if(sn==="games"){n.key==="ArrowRight"?Da(Math.round(nn)+1):n.key==="ArrowLeft"?Da(Math.round(nn)-1):n.key==="Escape"?Ei("home"):n.key==="Enter"&&n.target.tagName!=="BUTTON"?jc(Math.round(nn)):/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),zn(!0,n.key));return}if(n.key==="ArrowRight")Ei("games");else if(n.key==="ArrowDown"||n.key==="ArrowUp"){n.preventDefault();let e=[...document.querySelectorAll("#menu button,#foot button,#power button")].filter(i=>i.offsetParent&&getComputedStyle(i).visibility!=="hidden"),t=e.indexOf(document.activeElement);e[(t+(n.key==="ArrowDown"?1:-1)+e.length)%e.length]?.focus()}else/^[a-z0-9]$/i.test(n.key)&&(n.preventDefault(),zn(!0,n.key))}});var yd;function Da(n){nn=ht(n,0,At.length-1),za()}var Vi=0,qr=0,_d=0,Md=0;addEventListener("wheel",n=>{if(document.body.classList.contains("open"))return;let e=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY,t=performance.now(),i=t-_d,s=Math.abs(e)>Md*1.6+12;if(_d=t,Md=Math.abs(e),qr){if(i<130&&!(s&&t-qr>350))return;qr=0}if(sn==="home"){if(!Na)return;Vi=e>0?Vi+e:0,Vi>60&&(Vi=0,nn=0,Ei("games"),qr=t);return}if(nn<=0&&e<0){Vi+=e,Vi<-160&&(Vi=0,Ei("home"),qr=t);return}Vi=0,nn=ht(nn+ht(e,-70,70)*.0024,0,At.length-1),za(),clearTimeout(yd),yd=setTimeout(()=>Da(Math.round(nn)),170)},{passive:!0});var bd=new oa;function Bd(n,e){if(sn!=="games"||!wi)return-1;bd.setFromCamera(new _e(n/Ht*2-1,1-e/Nt*2),rt);let t=bd.intersectObjects(wi.children.map(i=>i.userData.hit))[0];return t?t.object.userData.k:-1}var Oc=null;function kd(n,e){Yc=n/Ht*2-1,Zc=e/Nt*2-1,qc=Jn,ly(n,e);let t=document.elementFromPoint(n,e),i=t&&t.closest&&t.closest(".ink,.app");i!==Oc&&(Oc?.classList.remove("hot"),Oc=i,i?.classList.add("hot")),Jr=i||document.body.classList.contains("open")?-1:Bd(n,e);let s=sn==="home"&&!i?qi.move(n,e):qi.move(-1e5,-1e5),r=i||Jr>=0||s||Dd(n,e)||!$e.active&&sn==="home"&&$e.hit(n,e,Ht,Nt)?"pointer":"";document.body.style.cursor!==r&&(document.body.style.cursor=r)}addEventListener("pointermove",n=>kd(n.clientX,n.clientY));Xe("#scene").addEventListener("click",n=>{if(sn==="home"&&!Xi&&!document.body.classList.contains("open")&&$e.hit(n.clientX,n.clientY,Ht,Nt)){$e.start();return}if(sn==="home"&&qi.click(n.clientX,n.clientY))return;if(Dd(n.clientX,n.clientY)){an.userData.bow();return}let e=Bd(n.clientX,n.clientY);e>=0&&jc(e,n.clientX,n.clientY)});addEventListener("contextmenu",n=>n.preventDefault());function Hd(){let n=new Date,e=n.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});Xe("#time").textContent=e,Ef(e),Xe("#date").textContent=n.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}),setTimeout(Hd,(60-n.getSeconds())*1e3+30)}function wd(){if(Ei("home"),zn(!1),Xi){gs=1,document.body.classList.add("ready");return}gs=0,Mn=0,document.body.classList.remove("ready","cutting");let n=Xe("#intro");n.style.display="block",n.offsetWidth,document.body.classList.add("cutting"),setTimeout(()=>document.body.classList.add("ready"),1500),setTimeout(()=>{n.style.display="none",document.body.classList.remove("cutting")},2300)}window.ronin={async receive(n){if(n.type==="asfaClosed"){_s.back();return}if(n.type==="morning"){pd.receive(n);return}if(n.type==="vault"||n.type==="noteText"){qi.receive(n);return}if(n.type==="init"){let e=!Kn.apps.length;Kn=n,md(),await gy(),e&&(n.intro?wd():(Xe("#intro").style.display="none",document.body.classList.add("ready")))}else n.type==="insets"?(Kn.insets=n.insets,md()):n.type==="pause"?(hr=n.on,hr||(Gc=performance.now()-40,Pa=performance.now(),Ca=0)):n.type==="power"?(Rd=n.low?24:30,ur=n.low?Math.min(1,dd):dd,Zr()):n.type==="status"?my(n):n.type==="away"?Id=n.on:n.type==="preview"?(Fn=n.look,Zn=-1,Aa=4,On.visible=!1,Kr(),Xe("#pv").textContent=n.label?`Preview: ${n.label}`:""):n.type==="music"?py(n.track):n.type==="intro"?wd():n.type==="move"?kd(n.x,n.y):n.type==="home"&&(zn(!1),Ei("home"))},xp:on,go:Ei,snap:Da,scroll:zn,poseScroll:Gi,duel:$e,vault:qi,asfa:_s,morning:pd,post:Ta,grade:bi,pace(){let n=bn.filter(r=>r<0).map(r=>-r),e=[];for(let r=1;r<n.length;r++)e.push(n[r]-n[r-1]);let t=[];for(let r=0;r<bn.length;r++)bn[r]>0&&bn[r]>1e3&&(t.push([bn[r],bn[r+1],bn[r+2]]),r+=2);let i=[];for(let r=1;r<t.length;r++)i.push(t[r][0]-t[r-1][0]);let s=(r,a)=>(r=[...r].sort((o,l)=>o-l),+(r[Math.floor(r.length*a)]||0).toFixed(1));return JSON.stringify({raf:[s(e,.5),s(e,.95)],frame:[s(i,.5),s(i,.9),s(i,.99)],step:[s(t.map(r=>r[1]),.5),s(t.map(r=>r[1]),.95)],draw:[s(t.map(r=>r[2]),.5),s(t.map(r=>r[2]),.95)],n:i.length})},sunHeight:Pd,moonPhase:Ld,bow(){an.userData.bow()},ron:()=>({...an.userData.S,xy:ys}),flyNow(){Zn=5.5,$r=1,On.material.uniforms.uDir.value=1,On.userData={y:10,z:-38,v:5}},step:jr,draw:fr,bench(){let n=wt.getContext(),e=new Uint8Array(4),t=["sky","ground","nearGrass","farGrass","plumes","lilies","mist","leaves","wisps","weather","hill","katana"],i=Wi.children.slice(0,12);hr=!0;let s=(o=14)=>{let l=()=>{jr(.01),fr(),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,e)};l(),l();let c=performance.now();for(let u=0;u<o;u++)l();return+((performance.now()-c)/o).toFixed(1)},r={all:s()};i.forEach((o,l)=>{o.visible=!1,r["-"+t[l]]=s(8),o.visible=!0}),Ta.on=!1,r["-lens"]=s(8),Ta.on=!0;let a=ur;for(let o of[1,.8])ur=o,Zr(),r["ratio"+o]=s(8);return ur=a,Zr(),r.allAgain=s(),hr=!1,JSON.stringify(r)},set introT(n){gs=n},set paused(n){hr=n},info:()=>({fps:window.__fps,w:Ht,h:Nt,view:sn,ratio:ur,games:At.length,apps:Kn.apps.length,calls:wt.info.render.calls})};(async()=>(Zr(),document.body.dataset.view="home",await Promise.all([document.fonts.load("40px Yuji"),Sf().catch(n=>jn({type:"log",msg:""+n}))]),Hd(),jr(.001),window.__test||(fr(),requestAnimationFrame(Nd)),jn({type:"ready"})))();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
