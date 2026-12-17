import * as THREE from 'three'; import {mat,terrain,U} from './common.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const lit=(frag,uniforms={},extra={})=>mat({uniforms,...extra,
  vertexShader:`varying vec3 vN,vW,vP; varying vec2 vUv; void main(){ vP=position; vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`varying vec3 vN,vW,vP; varying vec2 vUv;
  vec3 env(vec3 d,float rough){ float m=max(dot(d,uMoon),0.); vec3 c=mix(cMist*.75,cZen*1.6,smoothstep(-.05,.6,d.y)); c=mix(c,cInk*.35,smoothstep(.03,-.25,d.y));
    c+=cGlow*.9*exp(-d.y*d.y*38.)*(.5+.5*m); c+=cMoon*(2.6*pow(m,mix(140.,14.,rough))*(1.-rough*.6)+.4*pow(m,6.)); return c; }
  ${frag}`});
const metal=(col,rough=.45)=>lit(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.);
  vec3 c=env(r,${rough.toFixed(2)})*mix(uC,vec3(1.),f*.6)*1.25+uC*.05; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new THREE.Color(col)}},{side:THREE.DoubleSide});
// Ribbon that streams downwind; used for the sword cord and the ronin's scarf.
export function ribbon(len,w,col,amp=1,seed=0){
  const g=new THREE.PlaneGeometry(1,1,40,3);g.translate(.5,0,0);
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,uniforms:{uL:{value:len},uH:{value:w},uA:{value:amp},uS:{value:seed},uC:{value:new THREE.Color(col)}},
  vertexShader:`uniform float uL,uH,uA,uS; varying vec3 vW; varying float vB,vT; void main(){ float t=position.x; float g=.55+.6*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float ph=t*7.-uTime*4.2+uS;
   float a=uA*t*uL; vec3 p=vec3(t*uL*(.72+.22*g), position.y*uH*(1.-.35*t)-t*t*uL*(.75-.6*g)+a*.16*sin(ph), a*.16*cos(ph*.8+position.y*2.)); vB=cos(ph)*.5+.5; vT=t;
   vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`uniform vec3 uC; varying vec3 vW; varying float vB,vT; void main(){ vec3 c=uC*(.3+.95*vB)+cMoon*.05*vB; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));
  m.frustumCulled=false;return m;
}
// A katana built the way a real one is: ridged and gently curved blade, gold collar, iron guard,
// ray-skin grip under a flat silk braid whose two strands cross over and under each other.
const STEEL=`
  // What polished steel would see: sky ahead, hazy moonlit air behind the viewer, dark field below.
  vec3 world(vec3 d,float r){ vec3 c=mix(cMist*.95,cZen*1.5,smoothstep(0.,.75,d.y));
    float cl=fbm(vec2(atan(d.x,d.z)*2.2,d.y*5.)+3.); c*=mix(1.,.55+.95*cl,1.-r*.7);
    c+=cGlow*(.75-.3*r)*exp(-pow((d.y-.06)*mix(7.,3.,r),2.)); c=mix(c,cInk*.7+cMist*.07,smoothstep(.02+.12*r,-.22-.2*r,d.y));
    float m=max(dot(d,uMoon),0.); return c+cMoon*(3.2*pow(m,mix(220.,10.,r))*(1.-.75*r)+.5*pow(m,5.)); }`;
const part=(frag,u={})=>{const m=lit(frag,u,{side:THREE.DoubleSide});m.fragmentShader=m.fragmentShader.replace('vec3 env(',STEEL+'\n  vec3 env(');return m;};
export function katana(){
  const G=new THREE.Group(),B=.72,add=(g,m)=>{g.computeVertexNormals?.();const x=new THREE.Mesh(g,m);G.add(x);return x;};
  const curve=y=>{const t=-y/B;return -.034*t*t;};   // the edge is on the outside of the curve
  // blade
  const S=150,A=15,pos=[],uv=[],nor=[],ix=[];
  for(const side of [1,-1]){const base=pos.length/3;
    for(let i=0;i<=S;i++){const t=i/S,y=-t*B,w=.0158*(1-.2*t),tip=t>.945?(t-.945)/.055:0,cut=1-Math.pow(tip,1.7);
      for(let j=0;j<=A;j++){const q=j/A,u=q*2.0-1,ridge=-.30;let x=u,z,nx,nz; // u: -1 spine, ridge, 1 edge
        const h=.0037*(1-.28*t)*(tip?Math.max(.1,cut):1);
        if(u<ridge){const k=(u+1)/(ridge+1);z=h*(.74+.26*k);nx=-.17;nz=1;}else{const k=(u-ridge)/(1-ridge);z=h*Math.max(0,1-k)*(1+.28*k);nx=.28+.16*k;nz=1;}
        x=-1+(u+1)*cut;const L=Math.hypot(nx,nz);pos.push(curve(y)+x*w,y,side*z);nor.push(nx/L,0,side*nz/L);uv.push(u,t);
        if(i<S&&j<A){const a=base+i*(A+1)+j,c=a+A+1;side>0?ix.push(a,c,a+1,a+1,c,c+1):ix.push(a,a+1,c,a+1,c+1,c);}}}}
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));bg.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));bg.setIndex(ix);
  G.add(new THREE.Mesh(bg,part(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float u=vUv.x,t=vUv.y,L=t*.72,X=u*.0158;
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
    c*=mix(.45,1.,smoothstep(.0,.035,t)); gl_FragColor=vec4(applyMist(c,vW),1.); }`)));
  const metal=(col,rough,bump=0,fr=1)=>part(`uniform vec3 uC; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 q=vP*vec3(${fr}.); float a=n2(q.xy*900.+q.z*700.),b=n2(q.zx*900.+q.y*500.); n=normalize(n+vec3(a-.5,b-.5,a-b)*${bump.toFixed(2)});
    vec3 r=reflect(-v,n); float f=pow(max(1.-max(dot(n,v),0.),0.),4.); vec3 c=(world(r,${rough.toFixed(2)})*1.15+cMoon*.5*pow(max(dot(n,normalize(v+uMoon+vec3(-.5,.6,1.2))),0.),${(60-50*rough).toFixed(1)})*(1.-${(rough*.6).toFixed(2)}))*mix(uC,vec3(1.),f*.5); c+=uC*vec3(1.25,.95,.7)*(.03+.20*pow(max(dot(n,normalize(vec3(-.5,.5,.8))),0.),2.5))*step(.1,uC.r-uC.b); c*=.82+.3*a; gl_FragColor=vec4(applyMist(c,vW),1.); }`,{uC:{value:new THREE.Color(col)}});
  const gold=metal(0xd8a94e,.38,.10),oldGold=metal(0xb98a3c,.5,.22),iron=metal(0x5b5a58,.62,.38),shakudo=metal(0x34343c,.42,.08);
  const oval=(rx,rz,h,y,mt,top=1,bev=.0008)=>{const s=new THREE.Shape();s.absellipse(0,0,rx-bev,rz-bev,0,Math.PI*2);const g=new THREE.ExtrudeGeometry(s,{depth:h-bev*2,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:3,curveSegments:40});g.rotateX(-Math.PI/2);const p=g.attributes.position;
    if(top!==1)for(let i=0;i<p.count;i++){const k=1+(top-1)*(p.getY(i)/h);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k);}g.translate(0,y+bev,0);return add(g,mt);};
  // collar, with its filed slant lines
  const hb=new THREE.Shape();[[-.0172,-.0030],[-.0172,.0030],[-.005,.0052],[.0172,.0012],[.0172,-.0012],[-.005,-.0052]].forEach((q,i)=>i?hb.lineTo(...q):hb.moveTo(...q));
  const hg=new THREE.ExtrudeGeometry(hb,{depth:.027,bevelEnabled:true,bevelSize:.0006,bevelThickness:.0006,bevelSegments:2});hg.rotateX(-Math.PI/2);hg.translate(0,-.0275,0);
  const hm=metal(0xd8a94e,.36,.04);hm.fragmentShader=hm.fragmentShader.replace('vec3 r=reflect(-v,n);','float ln=sin((vP.x+vP.y*.7)*2300.); n=normalize(n+vec3(ln,ln*.7,0.)*.16*step(-.0165,vP.y)); vec3 r=reflect(-v,n);');add(hg,hm);
  // guard: four-lobed iron plate, raised rim, pierced
  const lobe=(R,n=144)=>{const s=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=R*(1+.05*Math.cos(4*a)-.012*Math.cos(8*a));s.push(new THREE.Vector2(Math.cos(a)*r,Math.sin(a)*r*.95));}return s;};
  const plate=new THREE.Shape(lobe(.0392));
  for(const a of [0,1,2,3]){const c=a*Math.PI/2+Math.PI/4,h=new THREE.Path();h.absellipse(Math.cos(c)*.0272,Math.sin(c)*.0258,.0074,.0031,0,Math.PI*2,true,c+Math.PI/2);plate.holes.push(h);}
  for(const x of [-1,1]){const h=new THREE.Path();h.absellipse(x*.0275,0,.0026,.0045,0,Math.PI*2,true,0);plate.holes.push(h);}
  const tg=new THREE.ExtrudeGeometry(plate,{depth:.0030,bevelEnabled:true,bevelSize:.0006,bevelThickness:.0006,bevelSegments:2,curveSegments:20});tg.rotateX(-Math.PI/2);tg.translate(0,.0030,0);add(tg,iron);
  const rim=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lobe(.0396,72).map(q=>new THREE.Vector3(q.x,.0046,q.y)),true),220,.0027,12,true);add(rim,iron);
  const inlay=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lobe(.0362,72).map(q=>new THREE.Vector3(q.x,.0070,q.y)),true),180,.00045,8,true);add(inlay,oldGold);const in2=inlay.clone();in2.translate(0,-.0049,0);add(in2,oldGold);
  oval(.0212,.0122,.0017,.0007,gold);oval(.0212,.0122,.0017,.0074,gold);
  const Y0=.0090,L=.252,Rx=.0168,Rz=.0112,wa=t=>1-.085*Math.sin(Math.PI*Math.min(1,t*1.05));
  oval(.0186,.0124,.0125,Y0,shakudo);oval(.0190,.0128,.0016,Y0+.0112,oldGold);
  // ray skin: pearly nodules, a few large ones down the middle
  const cg=new THREE.CylinderGeometry(1,1,L,72,60,true),cp=cg.attributes.position;for(let i=0;i<cp.count;i++){const t=cp.getY(i)/L+.5,k=wa(t);cp.setXYZ(i,cp.getX(i)*Rx*k,Y0+.012+t*L,cp.getZ(i)*Rz*k);}
  add(cg,part(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); vec2 q=vec2(atan(vP.x/.0168,vP.z/.0112)*.0142,vP.y)*720.; q.x+=.5*mod(floor(q.y),2.); vec2 id=floor(q),f=fract(q)-.5; float h=texture2D(uNoise,(id+.5)/256.).r; float R=.30+.2*h; float d=length(f); float dome=sqrt(max(0.,1.-d*d/(R*R)));
    n=normalize(n+vec3(f.x,f.y,0.)*1.5*step(d,R)); vec3 c=mix(vec3(.10,.09,.075),vec3(.60,.57,.49)*(.8+.3*h),smoothstep(0.,.5,dome)); float dif=.30+.8*max(dot(n,normalize(vec3(-.45,.55,.8))),0.);
    c=c*dif*(cGlow*1.35+.06)+world(reflect(-v,n),.6)*.16*dome; gl_FragColor=vec4(applyMist(c,vW),1.); }`));
  // silk braid
  const N=10,d=L/(2*N),pitch=2*d,silk=part(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; float e=abs(vUv.y*2.-1.);
    vec2 w=vec2(vUv.x*620.,vUv.y*9.); float rib=sin((w.y+abs(fract(w.x*.5)-.5)*2.)*6.2832)*.5+.5, th=sin(w.x*6.2832+w.y*3.)*.5+.5; n=normalize(n+vec3(th-.5,rib-.5,0.)*.28);
    vec3 base=mix(vec3(.006,.007,.009),vec3(.026,.028,.033),rib*.65+th*.35); float dif=.22+.95*max(dot(n,normalize(vec3(-.45,.55,.8))),0.); float sh=pow(max(dot(n,normalize(v+normalize(vec3(-.6,.7,.5)))),0.),18.);
    vec3 c=base*dif*(cGlow*3.2+.15)+cGlow*sh*.10*(.5+.5*th)+world(reflect(-v,n),.9)*.022; c*=1.-.6*smoothstep(.78,1.,e); gl_FragColor=vec4(applyMist(c,vW),1.); }`);
  for(const dir of [1,-1]){const M=N*64,Q=8,P=[],UV=[],I=[];
    for(let i=0;i<=M;i++){const s=i/M,ph=s*N*Math.PI*2,y=s*L;const at=p=>dir*(p-.40*Math.sin(2*p));   // steepens where the strands cross
      const c2=Math.cos(ph)**2,c8=Math.pow(c2,5),turn=Math.round(ph/Math.PI);const over=(turn%2===0?1:-1)*dir;   // over, then under
      const half=d*(.97-.56*Math.pow(c2,1.2)*1.14),lift=.0011+c8*(over>0?.0023:.0006);
      const a=at(ph),e=.002,dth=(at(ph+e)-at(ph-e))/(2*e),dy=L/(N*Math.PI*2),r0=Math.hypot(Rx*Math.cos(a),Rz*Math.sin(a)),tl=Math.hypot(dth*r0,dy),tx=dth*r0/tl,ty=dy/tl;
      for(let j=0;j<=Q;j++){const v=j/Q*2-1,off=v*half,aa=a-ty*off/r0*c8,yy=y+off*(tx*Math.sign(dth||1)*c8+(1-c8)),bul=lift+.0010*(1-v*v)*(1+.8*c8)-(Math.abs(v)>.99?.0011+lift*.6:0),k=wa(Math.min(1,Math.max(0,yy/L)));
        P.push(Math.sin(aa)*(Rx*k+bul),Y0+.012+Math.min(L,Math.max(0,yy)),Math.cos(aa)*(Rz*k+bul));UV.push(s*N/12,j/Q);if(i<M&&j<Q){const q=i*(Q+1)+j;I.push(q,q+1,q+Q+1,q+1,q+Q+2,q+Q+1);}}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);add(g,silk);}
  // gold ornaments tucked under the braid
  for(const z of [1,-1]){const m=new THREE.SphereGeometry(1,40,24),p=m.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),q=p.getZ(i),b=1+.16*Math.sin(y*11+x*4)+.1*Math.sin(x*13-y*6);p.setXYZ(i,(x*b+.5*Math.sin(y*2.6))*.0030,y*.0165,q*b*.0021);}
    m.translate(0,Y0+.012+L*(z>0?.40:.62),z*(Rz*.93+.0011));add(m,gold);}
  // pommel
  const kY=Y0+.012+L;oval(.0182,.0124,.0016,kY-.0012,oldGold);
  const kg=new THREE.SphereGeometry(1,56,28,0,Math.PI*2,0,Math.PI/2),kp=kg.attributes.position;for(let i=0;i<kp.count;i++){const y=kp.getY(i),r=Math.hypot(kp.getX(i),kp.getZ(i))||1,k=Math.pow(Math.max(0,1-y**3.4),.5)/r;kp.setXYZ(i,kp.getX(i)*k*.0180,kY+y*.0118,kp.getZ(i)*k*.0122);}add(kg,shakudo);
  for(const z of [1,-1]){const r=new THREE.TorusGeometry(.0026,.0008,10,24);r.translate(0,kY+.0052,z*.0119);add(r,oldGold);}
  const c1=ribbon(.34,.013,0xa3161a,.8,1.3);c1.position.set(.004,kY+.004,.0128);const c2=ribbon(.26,.011,0x8a1014,1,4.1);c2.position.set(.004,kY+.002,.0118);G.add(c1,c2);
  G.scale.setScalar(1.72);return G;
}
export function torii(){
  const G=new THREE.Group(),A=[],bx=(w,h,d,x,y,z,r=0)=>{const g=new THREE.BoxGeometry(w,h,d).toNonIndexed();if(r)g.rotateZ(r);g.translate(x,y,z);A.push(g);};
  for(const s of [-1,1]){const g=new THREE.CylinderGeometry(.21,.27,5.7,20).toNonIndexed();g.rotateZ(s*.035);g.translate(s*2.15,2.85,0);A.push(g);const f=new THREE.CylinderGeometry(.36,.4,.4,20).toNonIndexed();f.translate(s*2.25,.2,0);A.push(f);}
  bx(5.9,.3,.24,0,4.55,0);bx(.34,.75,.2,0,5.05,0);
  const beam=(L,h,d,y,up)=>{const g=new THREE.BoxGeometry(L,h,d,30,1,1).toNonIndexed(),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/(L/2);p.setY(i,p.getY(i)+y+up*Math.pow(Math.abs(u),2.6));if(p.getY(i)>y)p.setX(i,p.getX(i)*1.02);}A.push(g);};
  beam(6.5,.32,.4,5.6,.3);beam(7.1,.22,.58,5.88,.36);
  A.forEach(g=>g.computeVertexNormals());
  G.add(new THREE.Mesh(mergeGeometries(A),lit(`void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.5); float w=n2(vP.xy*vec2(9.,1.3));
    vec3 c=mix(vec3(.30,.035,.022),cInk,smoothstep(5.75,5.8,vP.y))*(.32+.35*w); c+=cMoon*.14*rim; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c,m,.5),1.); }`)));
  // shimenawa rope with paper shide
  const pts=[];for(let i=0;i<=20;i++){const u=i/10-1;pts.push(new THREE.Vector3(u*2.1,4.2-.42*(1-u*u),.16));}
  const pale=lit(`void main(){ vec3 c=vec3(.5,.47,.4)*.6+cMoon*.06; gl_FragColor=vec4(mix(c,applyMist(c,vW),.55),1.); }`,{},{side:THREE.DoubleSide});
  G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.075,8),pale));
  for(const u of [-.6,-.2,.2,.6]){const s=new THREE.Shape();[[0,0],[.2,0],[.2,-.28],[.32,-.28],[.32,-.56],[.44,-.56],[.44,-.86],[.2,-.86],[.2,-.6],[.1,-.6],[.1,-.32],[0,-.32]].forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));const m=new THREE.Mesh(new THREE.ShapeGeometry(s),pale);m.position.set(u*2.1-.1,4.17-.42*(1-u*u),.22);G.add(m);}
  return G;
}
// An old cherry beside the gate. One skeleton all year: blossom, green, red, then bare with snow along the boughs.
export const TREE={uLeaf:{value:0},cL1:{value:new THREE.Color()},cL2:{value:new THREE.Color()}};
export function tree(){
  let s=4242;const r=()=>(s=(s*16807)%2147483647)/2147483647,G=new THREE.Group(),P=[],N=[],I=[],tips=[];const V=(...a)=>new THREE.Vector3(...a);
  const limb=(p,d,len,rad,lv)=>{const n=lv<2?9:lv<4?6:4,K=lv<2?9:lv<4?6:4;let q=p.clone(),v=d.clone().normalize();const step=len/n;let pr=rad,base=P.length/3;const kids=[];
    for(let i=0;i<=n;i++){const t=i/n,ra=rad*(1-t*(lv?.62:.50))*(lv===0&&i===0?1.65:lv===0&&i===1?1.15:1);const side=V(0,1,0).cross(v).lengthSq()<.01?V(1,0,0):V(0,1,0).cross(v).normalize(),up=v.clone().cross(side).normalize();
      for(let k=0;k<K;k++){const a=k/K*6.2832,nn=side.clone().multiplyScalar(Math.cos(a)).add(up.clone().multiplyScalar(Math.sin(a)));const b=1+(lv<2?.16*Math.sin(a*3+i*1.3):0);P.push(...q.clone().addScaledVector(nn,ra*b).toArray());N.push(...nn.toArray());if(i<n){const c=base+i*K+k,e=base+i*K+(k+1)%K;I.push(c,c+K,e,e,c+K,e+K);}}
      if(lv>=3||(lv===2&&t>.5))tips.push([q.clone(),lv]);if(i&&i<=n&&lv<5&&(lv?t>.22:t>.48))kids.push([q.clone(),v.clone(),ra,t]);
      v.add(V((r()-.5)*.42+(lv?.02:.05),(r()-.5)*.28+(lv>1?-.035:.05),(r()-.5)*.42)).normalize();q.addScaledVector(v,step);}
    if(lv>=5)return;const c=[0,0,0,0,0,0][lv]||(lv===0?5:lv===1?5:lv===2?4:3);for(let i=0;i<c;i++){const k=kids[Math.min(kids.length-1,Math.floor((i+.35+r()*.5)/c*kids.length))];if(!k)continue;const a=(i/c+r()*.25)*6.2832+lv;const out=V(Math.cos(a),lv<2?.42+.25*r():.12+.3*r(),Math.sin(a)*.8);const nd=k[1].clone().multiplyScalar(.5).add(out.multiplyScalar(lv?.85:1.05)).normalize();limb(k[0],nd,len*(.56+.22*r())*(lv?1:.92),k[2]*(.58+.16*r()),lv+1);}};
  limb(V(0,-.5,0),V(.16,1,0),3.5,.34,0);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);
  const sway='float w=gust(vec2(uHillX,-41.)); float hh=max(p.y-1.,0.)/5.; p.x+=hh*hh*(.10+.22*w)+hh*.05*sin(uTime*1.7+p.y*1.8+p.z)*(.3+w); p.y+=hh*.03*sin(uTime*2.1+p.x*2.);';
  const bark=mat({vertexShader:`varying vec3 vN,vW,vP; void main(){ vec3 p=position; vP=p; ${sway} vN=normalize(mat3(modelMatrix)*normal); vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; gl_Position=projectionMatrix*viewMatrix*w2; }`,
   fragmentShader:`varying vec3 vN,vW,vP; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); float b=n2(vec2(atan(n.x,n.z)*5.,vP.y*13.)); vec3 alb=mix(vec3(.045,.034,.030),vec3(.13,.105,.09),b); alb=mix(alb,vec3(.62,.66,.69),max(uFrost*.7,uSnow)*smoothstep(.15,.6,n.y+.35*b)); float rim=min(pow(1.-max(dot(n,v),0.),2.4),.4);
    vec3 c=alb*(cGlow*(.35+.45*max(n.y,0.)+.25*max(-n.x,0.))+cMist*.35)+cMoon*rim*.16; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20),1.); }`});
  const t1=new THREE.Mesh(g,bark);t1.frustumCulled=false;G.add(t1);
  // foliage: little sprays of five-petalled flowers (or leaves) clustered along the outer twigs
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
  for(let i=0;i<46;i++){const a=r()*6.28,d=Math.sqrt(r())*96,X=128+Math.cos(a)*d,Y=128+Math.sin(a)*d,R=13+r()*9,q=r()*6,l=150+r()*105|0;for(let k=0;k<5;k++){x.fillStyle=`rgba(${l},${l},${l},.97)`;x.beginPath();x.ellipse(X+Math.cos(q+k*1.257)*R*.55,Y+Math.sin(q+k*1.257)*R*.55,R*.52,R*.38,q+k*1.257,0,7);x.fill();}x.fillStyle='rgba(120,120,120,.9)';x.beginPath();x.arc(X,Y,R*.16,0,7);x.fill();}
  const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;const M=3400,f=new THREE.InstancedBufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3));f.setIndex([0,1,2,1,3,2]);const L=[];
  for(let i=0;i<M;i++){const k=tips[Math.floor(r()*tips.length)],j=.26;L.push([k[0].x+(r()-.5)*j*2,k[0].y+(r()-.42)*j*1.6,k[0].z+(r()-.5)*j*2,r()]);}L.sort((a,b)=>a[2]-b[2]);
  f.setAttribute('aO',new THREE.InstancedBufferAttribute(new Float32Array(L.flat()),4));f.instanceCount=M;
  const t2=new THREE.Mesh(f,mat({side:THREE.DoubleSide,uniforms:{uT:{value:tx},...TREE},
   vertexShader:`attribute vec4 aO; uniform float uLeaf; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec3 p=aO.xyz; vO=p; vR=aO.w; ${sway} float a=aO.w*6.28+.25*sin(uTime*2.+aO.w*30.); float on=smoothstep(aO.w*.8,aO.w*.8+.2,uLeaf); vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*(.30+.24*fract(aO.w*9.))*on; vUv=position.xy+.5; vec4 w2=modelMatrix*vec4(p,1.); vW=w2.xyz; vec4 vv=viewMatrix*w2; vv.xy+=q*1.0*length(modelMatrix[0].xyz); gl_Position=projectionMatrix*vv; }`,
   fragmentShader:`uniform sampler2D uT; uniform vec3 cL1,cL2; varying vec2 vUv; varying vec3 vW,vO; varying float vR; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.42) discard; float up=smoothstep(2.0,6.2,vO.y); float core=clamp(length(vO.xz-vec2(.7,0.))/2.4,0.,1.); vec3 alb=mix(cL1,cL2,vR)*(t.r*t.r*.75+.42);
    float sh=(.30+.70*up)*(.50+.50*core)*(.80+.35*vR); vec3 rd=normalize(vW-uCam); float bk=pow(max(dot(rd,uMoon),0.),6.); vec3 c=alb*(cGlow*.95+cMist*.35)*sh+alb*cMoon*(.22+.9*bk)*(.35+.65*core); c=mix(c,vec3(.6,.64,.67),uSnow*.5*up); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.34),1.); }`}));
  t2.frustumCulled=false;G.add(t2);return G;
}

// A lone ronin, seen from behind. Every part is modelled twice, standing and seated, and the body blends between the two;
// a bend at the hips, a turn of the hat, breath and wind are laid on top, so any mix of them still looks like one body.
export function ronin(){
  const O=new THREE.Group(),G=new THREE.Group();O.add(G);const D=.60;
  const K={uSit:{value:0},uBow:{value:0},uLook:{value:new THREE.Vector2()},uBr:{value:0},uUmb:{value:0},uLamp:{value:0},uLampP:{value:new THREE.Vector3(.95,.28,.30)}};
  const HEAD=`attribute vec3 aP2,aN2; uniform float uSit,uBow,uBr,uUmb; uniform vec2 uLook; varying vec3 vW,vP,vN; varying vec2 vUv;
   void body(inout vec3 p,inout vec3 n){ float hip=.92-.60*uSit; p.y+=uBr*.010*smoothstep(hip,hip+.5,p.y); float a=uBow*smoothstep(hip-.05,hip+.42,p.y); float q=p.y-hip,c=cos(a),s=sin(a); if(p.y>hip-.05){ p=vec3(p.x,hip+q*c+p.z*s*.9,p.z*c-q*s); n=vec3(n.x,n.y*c+n.z*s,n.z*c-n.y*s); } }
   void turn(inout vec3 p,inout vec3 n){ vec3 o=vec3(0.,1.50-.60*uSit,0.); p-=o; float a=uLook.x,c=cos(a),s=sin(a); p.xz=mat2(c,-s,s,c)*p.xz; n.xz=mat2(c,-s,s,c)*n.xz; a=uLook.y; c=cos(a); s=sin(a); p.yz=mat2(c,-s,s,c)*p.yz; n.yz=mat2(c,-s,s,c)*n.yz; p+=o; }`;
  const M=(shade,o={})=>mat({side:THREE.DoubleSide,uniforms:K,vertexShader:HEAD+`void main(){ vec3 p=mix(position,aP2,uSit),n=normalize(mix(normal,aN2,uSit)); vP=position; vUv=uv; ${o.hat?'turn(p,n);':''} ${o.wind||''} ${o.still?'':'body(p,n);'} vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
   fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=vec3(.1); float k=1.,glow=0.; ${shade}
    float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))); rim=min(rim,.42);
    vec3 tl=uLampP-vW; float ld=length(tl); float lamp=uLamp*max(dot(n,tl/ld)*.75+.25,0.)/(1.+ld*ld*.55);
    vec3 c=alb*k*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2)+alb*k*cMoon*glow; vec3 l=alb*k*vec3(1.,.46,.14)*lamp*5.; gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`});
  const add=(g,m)=>{const x=new THREE.Mesh(g,m);x.frustumCulled=false;G.add(x);return x;};
  const two=(a,b)=>{a.setAttribute('aP2',b.attributes.position);a.setAttribute('aN2',b.attributes.normal);return a;};
  const low=(g,f)=>{const b=g.clone();if(f)f(b);else b.translate(0,-D,0);return two(g,b);};
  const surf=(nu,nv,f)=>{const P=[],U=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){P.push(...f(i/nu,j/nv));U.push(i/nu,j/nv);if(i<nu&&j<nv){const q=j*(nu+1)+i;I.push(q,q+nu+1,q+1,q+1,q+nu+1,q+nu+2);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;};
  const T=Math.PI*2;
  // hat and head
  const hg=surf(72,16,(u,v)=>{const a=u*T,r=.60*v,w=1+.018*Math.sin(a*3+1)+.012*Math.sin(a*7);return [Math.cos(a)*r*w,.30*(1-Math.pow(v,1.18))-.028*v*v*(1+.6*Math.sin(a*2+.6)),Math.sin(a)*r*w];});hg.rotateZ(.05);hg.rotateX(-.10);hg.translate(0,1.60,-.02);
  add(low(hg),M(`float a=vUv.x*64.,q=vUv.y*15.; float wv=sin(a*3.1416)*.5+.5, rg=smoothstep(.0,.25,fract(q))*smoothstep(1.,.75,fract(q)); float over=step(.5,fract(floor(a)*.5+floor(q)*.5)); alb=mix(vec3(.23,.17,.095),vec3(.60,.47,.28),wv*.55+rg*.45)*(.72+.35*over)*(.8+.4*n2(vec2(a*2.,q*2.))); alb*=mix(1.,.55,smoothstep(.93,1.,vUv.y)); alb=mix(alb,vec3(.62,.66,.69),uSnow*.7*smoothstep(.2,.6,n.y)); k=gl_FrontFacing?1.:.28;`,{hat:1}));
  add(low(new THREE.SphereGeometry(.125,20,14).translate(0,1.57,-.01)),M('alb=vec3(.035,.032,.034);',{hat:1}));
  // cloak
  const ck=(sit)=>(u,v)=>{const a=u*T,s=Math.pow(v,.62),sp=sit?.17*v*v:0,rx=.115+.215*Math.min(1,v*5.5)**.6+.115*v+sp*1.2,rz=.10+.12*Math.min(1,v*5)**.6+.13*v+sp,f=.030*s*Math.sin(a*11+v*2+Math.sin(a*4))+.006*s*Math.sin(a*23+3*v);const y=1.50-.075*Math.min(1,v*6)-v*(.80+.06*Math.sin(a*3+.7)+.035*Math.sin(a*7));return [Math.cos(a)*(rx+f),sit?Math.max(.035+.02*Math.sin(a*11),y-D):y,Math.sin(a)*(rz+f)];};
  add(two(surf(132,40,ck(0)),surf(132,40,ck(1))),M(`float th=sin(vUv.x*900.)*sin(vP.y*520.); alb=mix(vec3(.050,.060,.074),vec3(.094,.104,.118),n2(vec2(vUv.x*26.,vP.y*7.)))*(1.+.16*th); alb=mix(alb,vec3(.24,.20,.15),smoothstep(.86,.99,vUv.y)*.35*n2(vec2(vUv.x*40.,vP.y*18.))); alb=mix(alb,vec3(.30,.035,.03),smoothstep(.955,.965,vUv.y)*.7); alb=mix(alb,vec3(.5,.54,.58),uSnow*.45*smoothstep(.35,.0,vUv.y)); float fold=sin(vUv.x*6.2832*11.+vUv.y*2.+sin(vUv.x*25.)); k=mix(1.,.55+.55*(fold*.5+.5),smoothstep(.08,.5,vUv.y))*(gl_FrontFacing?1.:.4);`,
   {wind:`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.+.5*uRain); float f=uv.y*uv.y*mix(1.,.28,uSit); float sd=.35+.65*smoothstep(-.5,.5,position.x); float wv=sin(uTime*2.7+position.y*5.-position.x*4.); p.x+=f*sd*(.16+.34*g+.07*wv*(.4+g)); p.y+=f*sd*(.06+.16*g)*(.6+.4*wv); p.z+=f*.06*sin(uTime*2.1+position.x*7.)*(.4+g);`}));
  add(low(new THREE.TorusGeometry(.135,.045,12,36).rotateX(Math.PI/2).translate(0,1.475,-.005)),M('alb=vec3(.30,.030,.028)*(.6+.6*n2(vP.xy*60.));'));
  // hakama: planted legs, or crossed beneath him
  const hak=M('float pl=abs(fract(vUv.x*9.)-.5)*2.; alb=mix(vec3(.030,.032,.038),vec3(.088,.088,.094),smoothstep(.1,.8,pl))*(.85+.3*n2(vP.xy*40.)); alb=mix(alb,vec3(.20,.16,.11),smoothstep(.80,1.,vUv.y)*.5);',{still:1,wind:`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); p.x+=uv.y*uv.y*(.03+.07*g)*(.7+.3*sin(uTime*3.3+position.y*8.))*(1.-uSit);`});
  for(const sd of [-1,1]){const st=(u,v)=>{const a=u*T,r=.125+.075*v,pl=.014*v*Math.sin(a*9);return [sd*(.085+.105*v)+Math.cos(a)*(r+pl),.88-.76*v+.015*Math.sin(a*3),-.02+sd*.05*v+Math.sin(a)*(r*.9+pl)];},si=(u,v)=>{const a=u*T,q=v*Math.PI/2,r=Math.sin(q),pl=.010*v*Math.sin(a*9);return [sd*.22+Math.cos(a)*(r*.30+pl),.015+.25*Math.pow(Math.max(0,Math.cos(q)),.75),-.16+Math.sin(a)*(r*.24+pl)];};add(two(surf(54,18,st),surf(54,18,si)),hak);
    const ft=new THREE.CapsuleGeometry(.047,.15,6,14).rotateX(Math.PI/2).scale(1,.7,1).translate(sd*.195,.045,-.03+sd*.05);add(low(ft,b=>{b.scale(.3,.3,.3);b.translate(-sd*.02,.02,-.18);}),M('alb=mix(vec3(.16,.13,.085),vec3(.05),step(.5,fract(vP.z*26.)))*.9;',{still:1}));}
  // sword: through the belt when standing, resting against his shoulder when seated
  const cv=a=>new THREE.CatmullRomCurve3(a.map(q=>new THREE.Vector3(...q))),C=cv([[.16,.99,-.30],[.0,.975,-.05],[-.24,.93,.16],[-.50,.845,.35],[-.76,.735,.50]]),E=cv([[-.30,1.24,.10],[-.345,1.0,.14],[-.40,.68,.19],[-.465,.35,.24],[-.54,.02,.30]]);
  const say=M('float s=vUv.x; alb=s<.26?mix(vec3(.02),vec3(.40,.37,.31),step(.62,abs(fract(s*34.)-.5)*2.*abs(sin(vUv.y*6.2832)))):vec3(.055,.012,.012); k=1.15; if(s>.965||abs(s-.275)<.012)alb=vec3(.48,.34,.12); ');
  add(two(new THREE.TubeGeometry(C,80,.0215,14),new THREE.TubeGeometry(E,80,.0215,14)),say);
  const gd=k=>new THREE.CylinderGeometry(.062,.062,.011,30).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),k.getTangentAt(.27))).translate(...k.getPointAt(.27).toArray());add(two(gd(C),gd(E)),M('alb=vec3(.16,.14,.11);'));
  // wagasa: an oiled-paper umbrella. uUmb lifts it from his side, then spreads the ribs.
  const UM=`uniform float uDr; vec3 umb(vec3 q){ float up=smoothstep(0.,.45,uUmb); float a=mix(-.62,-.085,up),c=cos(a),s=sin(a); q.xy=mat2(c,-s,s,c)*q.xy; a=mix(.5,-.27,up); c=cos(a); s=sin(a); q.yz=mat2(c,s,-s,c)*q.yz; return q+vec3(mix(.50,mix(.70,.30,smoothstep(.55,1.,uUmb)),up),mix(.62,1.21,up)-.60*uSit+uBr*.01,mix(-.10,-.12,up)); }`;
  const wet=`alb*=1.-.25*uRain; `;
  const canopy=surf(144,22,(u,v)=>[u,v,0]);low(canopy,()=>{});
  const top=mat({side:THREE.DoubleSide,uniforms:K,vertexShader:HEAD+UM.replace('uniform float uDr; ','')+`void main(){ float a=uv.x*6.2832,v=uv.y; float op=smoothstep(.50,1.,uUmb); op+=.10*sin(op*3.1416)*op; float th=mix(.075,1.30,op); float rib=abs(sin(a*9.)); float R=.86*v; float sag=(1.-rib)*.0; float r=R*sin(th)*(1.-.035*v*(1.-rib)*op),y=-R*cos(th)-.05*v*v*op-.018*(1.-rib)*v*op; r*=1.+(1.-op)*.35*(1.-rib)*v; float fl=.006*v*v*sin(uTime*9.+a*5.)*op*(.5+uRain);
     vec3 q=vec3(cos(a)*r,1.16+y+fl,sin(a)*r); vec3 n=normalize(vec3(cos(a)*cos(th),sin(th)+.12,sin(a)*cos(th))); n=normalize(n+vec3(-sin(a),0.,cos(a))*cos(a*9.)*sin(a*9.)*.5); vP=q; vUv=uv; vec3 p=umb(q); vN=normalize(mat3(modelMatrix)*n); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
   fragmentShader:`uniform float uLamp; uniform vec3 uLampP; varying vec3 vW,vP,vN; varying vec2 vUv; void main(){ vec3 n=normalize(vN),v=normalize(uCam-vW); bool und=dot(n,v)<0.; if(und)n=-n; float rb=abs(fract(vUv.x*18.)-.5)*2.; vec3 red=vec3(.50,.040,.030)*(.82+.3*n2(vec2(vUv.x*70.,vUv.y*12.))),cr=vec3(.74,.66,.50); float band=smoothstep(.50,.52,vUv.y)*smoothstep(.70,.68,vUv.y); vec3 alb=mix(red,cr,band); alb=mix(alb,vec3(.07,.035,.03),smoothstep(.11,.09,vUv.y)); alb=mix(alb,alb*.42,smoothstep(.86,.98,rb)); alb=mix(alb,vec3(.16,.03,.025),smoothstep(.965,.975,vUv.y)); alb=mix(alb,vec3(.66,.70,.73),uSnow*.8*smoothstep(.25,.7,n.y)*(und?0.:1.)*(.6+.5*n2(vUv*vec2(30.,9.))));
     float amb=.5+.45*n.y; float sp=pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.8,.2))),0.),24.)*uRain; vec3 c=alb*(cGlow*(und?.42:1.0)*amb+cMist*.3)+alb*cMoon*(und?.42:.20)+cGlow*sp*.5; vec3 tl=uLampP-vW; float ld=length(tl); vec3 l=und?alb*vec3(1.,.46,.14)*uLamp*3.2/(1.+ld*ld*.6):vec3(0.); gl_FragColor=vec4(mix(c*uAmb,applyMist(c,vW),.20)+l,1.); }`});
  const U1=add(canopy,top);
  const sh=surf(10,14,(u,v)=>[Math.cos(u*T)*.0125,-.20+v*1.40,Math.sin(u*T)*.0125]);low(sh,()=>{});
  const U2=add(sh,M('alb=mix(vec3(.30,.21,.10),vec3(.46,.35,.19),step(.12,fract(vP.y*7.)));',{still:1,wind:'p=umb(position);'}));U2.material.vertexShader=U2.material.vertexShader.replace('void main(){',UM.replace('uniform float uDr; ','')+' void main(){');
  // the arm that carries it
  const arm=cv([[.20,1.39,.0],[.37,1.25,.0],[.42,1.17,-.07],[.315,1.23,-.12]]),ag=new THREE.TubeGeometry(arm,24,.062,14);const A=add(low(ag),M('alb=mix(vec3(.060,.070,.084),vec3(.10,.11,.124),n2(vP.xy*30.)); if(vUv.x>.86)alb=vec3(.34,.22,.15);',{wind:'p=mix(vec3(.16,1.25-.60*uSit,0.),p,smoothstep(0.,.45,uUmb)); p.x+=.38*(1.-smoothstep(.55,1.,uUmb))*smoothstep(.35,1.,uv.x)*smoothstep(0.,.45,uUmb);'}));
  // water running off the rim
  const dg=new THREE.InstancedBufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3));dg.setIndex([0,1,2,1,3,2]);dg.setAttribute('aO',new THREE.InstancedBufferAttribute(new Float32Array([...Array(26)].flatMap((_,i)=>[(i+.5)/26,(i*.618)%1])),2));dg.instanceCount=26;
  const DR=new THREE.Mesh(dg,mat({transparent:true,depthWrite:false,uniforms:K,vertexShader:`attribute vec2 aO; uniform float uSit,uUmb,uBr; varying float vA; varying vec2 vQ; ${UM.replace('uniform float uDr; ','')} void main(){ float a=aO.x*6.2832,f=fract(uTime*(.9+.5*aO.y)+aO.y*7.); vec3 q=vec3(cos(a)*.815,1.16-.28,sin(a)*.815); vec3 p=umb(q); p.y-=f*f*1.9; p.y=max(p.y,.02); vec4 w=viewMatrix*modelMatrix*vec4(p,1.); w.xy+=vec2(position.x*.010,position.y*.13*(.3+f)); vA=uRain*smoothstep(.9,1.,uUmb)*smoothstep(0.,.08,f)*(1.-f*.7); vQ=position.xy; gl_Position=projectionMatrix*w; }`,fragmentShader:`varying float vA; varying vec2 vQ; void main(){ float a=vA*(1.-vQ.x*vQ.x)*.55; if(a<.01)discard; gl_FragColor=vec4((cGlow+cMoon*.2)*mix(vec3(1.),uAmb,.3),a); }`}));DR.frustumCulled=false;DR.renderOrder=4;G.add(DR);
  // paper lantern on the grass beside him
  const LP=[.78,0,.10],lg=surf(28,14,(u,v)=>{const a=u*T,r=.105+.035*Math.sin(v*Math.PI)+.006*Math.cos(v*44);return [LP[0]+Math.cos(a)*r,.07+v*.36,LP[2]+Math.sin(a)*r];});low(lg,()=>{});
  const lm=M('float rb=.5+.5*cos(vUv.y*44.); alb=mix(vec3(.62,.54,.40),vec3(.40,.32,.22),rb*.5);',{still:1});lm.fragmentShader=lm.fragmentShader.replace(/ gl_FragColor=vec4\(mix/,' float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float hot=exp(-pow((vUv.y-.36)*2.3,2.)); l=vec3(1.,.47,.13)*(1.1+2.5*hot)*uLamp*fk*(.82+.18*(1.-rb)); gl_FragColor=vec4(mix');add(lg,lm);
  for(const [y,h,r] of [[.05,.04,.095],[.445,.035,.088]]){const q=new THREE.CylinderGeometry(r,r*1.05,h,24).translate(LP[0],y,LP[2]);add(low(q,()=>{}),M('alb=vec3(.055,.035,.028);',{still:1}));}
  const hp=new THREE.TorusGeometry(.085,.009,8,24,Math.PI).translate(LP[0],.46,LP[2]);add(low(hp,()=>{}),M('alb=vec3(.07,.045,.03);',{still:1}));
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:K,vertexShader:`varying vec2 vQ; void main(){ vQ=position.xy*2.; vec4 w=viewMatrix*modelMatrix*vec4(${LP[0].toFixed(2)},.26,${LP[2].toFixed(2)}+.02,1.); w.xy+=position.xy*vec2(4.6,3.6); w.z+=.25; gl_Position=projectionMatrix*w; }`,fragmentShader:`uniform float uLamp; varying vec2 vQ; void main(){ float d=length(vQ); float fk=.90+.07*sin(uTime*9.1)+.05*sin(uTime*23.7+1.); float a=(exp(-d*d*9.)*.34+exp(-d*d*2.6)*.11)*smoothstep(1.,.5,d)*uLamp*fk; gl_FragColor=vec4(vec3(1.,.44,.13)*a,1.); }`}));gl.frustumCulled=false;gl.renderOrder=6;G.add(gl);
  G.rotation.y=.38;G.scale.setScalar(1.62);
  const s1=ribbon(1.75,.17,0xb8181b,.9,7.7),s2=ribbon(1.35,.12,0x8d1216,1,2.2);O.add(s1,s2);
  // ── behaviour ──
  const S={sit:0,umb:0,bow:0,bowT:9,lookX:0,lookY:0,gx:0,gy:0,next:14,t:0},io=t=>t*t*t*(t*(t*6-15)+10);
  O.userData={K,S,bow(){if(S.bowT>2.8)S.bowT=0;},
   update(dt,w){S.t+=dt;const go=(v,to,d)=>v<to?Math.min(to,v+dt/d):Math.max(to,v-dt/d);
    S.sit=go(S.sit,w.away?1:0,w.away?3.0:2.2);S.umb=go(S.umb,w.wet?1:0,2.4);S.bowT+=dt;
    const b=S.bowT<2.8?Math.sin(Math.PI*Math.min(1,S.bowT/2.8))**1.4*.82:0;
    if(S.t>S.next){S.gx=(Math.random()-.5)*.9;S.gy=(Math.random()-.6)*.18;S.next=S.t+7+Math.random()*12;setTimeout(()=>{S.gx=S.gy=0;},2600);}
    const k=1-Math.exp(-dt*2.4),tx=w.near?w.lx:S.gx,ty=w.near?w.ly:S.gy;S.lookX+=(tx-S.lookX)*k;S.lookY+=((w.away?.16:0)+ty-S.lookY)*k;   // seated, his chin sinks a little
    const si=io(S.sit);K.uSit.value=si;K.uBow.value=b+.46*Math.sin(Math.PI*S.sit)**1.3+.05*si;K.uLook.value.set(S.lookX,S.lookY);K.uBr.value=Math.sin(S.t*(w.away?1.05:1.5));K.uUmb.value=S.umb;K.uLamp.value+=(w.lamp-K.uLamp.value)*(1-Math.exp(-dt*1.2));
    const on=S.umb>.004;U1.visible=U2.visible=A.visible=DR.visible=on;O.updateMatrixWorld();G.localToWorld(K.uLampP.value.set(...LP).setY(.3));
    const hip=(.92-D*si)*1.62,q=(1.475-D*si)*1.62-hip,a=K.uBow.value;for(const [r,x,z,dy] of [[s1,.10,-.05,0],[s2,.08,.06,-.04]])r.position.set(x,hip+q*Math.cos(a)+dy,z-q*Math.sin(a));}};
  return O;
}
