// Anime-style swordsmen, built the way 3D anime studios do it: two-tone shading with warm shadows, a hand-placed key light
// per character, black inverted-hull outlines, faces painted in the shader, and hair as a few big tapered clumps.
import * as THREE from 'three';
import {mat} from './common.js';

const T=Math.PI*2,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const lathe=(pts,n=32,a0=0,al=T)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),n,a0,al);
const limb=(len,r0,r1,n=14)=>new THREE.CylinderGeometry(r0,r1,len,n,5).translate(0,-len/2,0);
// a tapered, slightly flattened tube along a curve: one lock of hair
function clump(pts,r0,flat=.6,seg=12,rad=7){
  const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),F=c.computeFrenetFrames(seg,false),P=[],I=[];
  for(let i=0;i<=seg;i++){const t=i/seg,q=c.getPointAt(t),r=r0*Math.pow(1-t,.8)+.0015,N=F.normals[i],B=F.binormals[i];
    for(let j=0;j<rad;j++){const a=j/rad*T;P.push(...q.clone().addScaledVector(N,Math.cos(a)*r).addScaledVector(B,Math.sin(a)*r*flat).toArray());}}
  for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*rad+j,b=i*rad+(j+1)%rad;I.push(a,a+rad,b,b,a+rad,b+rad);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

const PAT={
  wrap:`{ float b=fract(vL.y*38.+vL.x*6.); alb*=1.-.22*smoothstep(.80,.92,b); }`,
  // seigaiha: rows of overlapping wave-scales
  waves:`{ vec2 q=vec2(atan(vL.x,vL.z)*.26,vL.y)*uPd; float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 f=fract(q)-vec2(.5,0.); float d=length(f*vec2(1.,1.5));
    float l=smoothstep(.035,0.,abs(fract(d*3.0)-.5)-.43)*step(d,.66)*step(.12,d); alb=mix(alb,uP2,l*smoothstep(uPy+.04,uPy-.04,vL.y)); }`,
  // yagasuri: arrow-feather chevrons
  arrows:`{ vec2 q=vec2(atan(vL.x,vL.z)*.26,vL.y)*uPd; float col=floor(q.x); float t=fract(q.y+(mod(col,2.)<1.?1.:-1.)*abs(fract(q.x)-.5)*.9);
    alb=mix(alb,uP2,step(.5,t)*smoothstep(uPy+.04,uPy-.04,vL.y)); alb*=1.-.35*smoothstep(.47,.5,abs(fract(q.x)-.5)); }`,
};

export function animeFighter(o){
  const K={uFade:{value:0},uKey:{value:V(.45,.62,.65).normalize()},uKeyC:{value:new THREE.Color(1,1,1)},uRimC:{value:new THREE.Color(.95,.85,.7)},uMistK:{value:.10},uScene:{value:1},uFlat:{value:0}};
  const wind=(f)=>`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.-.85*uCalm); float f=${f}; p.x+=f*(.04+.10*g)*(1.+.35*sin(uTime*3.3+position.y*6.)); p.z-=f*(.03+.08*g)*(.6+.4*sin(uTime*2.4+position.x*8.));`;
  const OL=new THREE.Color(...(o.line||[.06,.035,.04]));
  const M=(col,x={})=>{const u={...K,uCol:{value:new THREE.Color(...col)},uSh:{value:new THREE.Color(...(x.sh||o.sh||[.52,.40,.46]))},uP2:{value:new THREE.Color(...(x.p2||[1,1,1]))},uPd:{value:x.pd||14},uPy:{value:x.py??9},uIris:{value:new THREE.Color(...(o.iris||[.2,.45,.9]))},uScar:{value:o.scar?1:0}};
    const w=x.wind?wind(x.wind):'';
    const m=mat({side:THREE.DoubleSide,uniforms:u,
      vertexShader:`varying vec3 vW,vN,vL; void main(){ vec3 p=position; vL=position; ${w} vN=normalize(mat3(modelMatrix)*normal); vec4 q=modelMatrix*vec4(p,1.); vW=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }`,
      fragmentShader:`uniform vec3 uCol,uSh,uP2,uIris,uKey,uKeyC,uRimC; uniform float uFade,uPd,uPy,uScar,uMistK,uScene,uFlat; varying vec3 vW,vN,vL;
        void main(){ float d=n2(vW.xy*6.+vW.z*2.)*.7+n2(vW.xy*23.)*.3, cut=uFade*1.2-.12; if(d<cut) discard;
        vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 alb=uCol; float flat_=0.;
        ${x.pat||''} ${x.face?FACE:''}
        float nl=dot(n,uKey),lt=smoothstep(-.02,.04,nl${x.soft?'+.25':''});
        vec3 c=mix(alb*mix(uSh,vec3(1.),uFlat),alb,lt)*uKeyC;
        ${x.hair?'c+=vec3(.35,.45,.70)*uKeyC*smoothstep(.88,.91,dot(n,normalize(uKey+v)))*lt*.55;':''}
        c+=(1.-uFlat)*uRimC*alb*1.4*smoothstep(.70,.76,1.-max(dot(n,v),0.))*smoothstep(-.1,.3,nl);
        c=mix(c,alb*uKeyC,flat_);
        c=mix(c,vec3(.01),step(.001,uFade)*smoothstep(.10,0.,d-cut));
        gl_FragColor=vec4(mix(c*mix(uAmb,vec3(1.),.4),applyMist(c,vW),uMistK*uScene),1.); }`});
    m.userData.ol=mat({side:THREE.BackSide,uniforms:{...K,uOL:{value:OL},uW:{value:(x.ow??.0085)*(o.lineK||1)}},vertexShader:`uniform float uW; void main(){ vec3 p=position; ${w} p+=normal*uW; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.); }`,
      fragmentShader:`uniform float uFade; uniform vec3 uOL; void main(){ if(uFade>.02) discard; gl_FragColor=vec4(uOL,1.); }`});
    return m;};
  const root=new THREE.Group(),pelvis=new THREE.Group(),chest=new THREE.Group(),head=new THREE.Group();
  const add=(p,g,m,x=0,y=0,z=0,line=true)=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);e.frustumCulled=false;p.add(e);if(line){const h=new THREE.Mesh(g,m.userData.ol);h.frustumCulled=false;e.add(h);}return e;};
  root.add(pelvis);pelvis.position.y=.92;pelvis.add(chest);chest.position.y=.02;
  const coat={pat:PAT[o.pattern],p2:o.coat2,pd:o.pd||15,py:o.py??.20};
  const kim=M(o.kimono),coatM=M(o.coat,{...coat,wind:'clamp((.25-position.y)/.9,0.,1.)*clamp((.25-position.y)/.9,0.,1.)'}),coatS=M(o.coat,{...coat,py:9,wind:'clamp(-position.y/.4,0.,1.)'}),
    hak=M(o.hakama,{wind:'clamp(-position.y/.5,0.,1.)*.3'}),skin=M(o.skin||[.93,.74,.60],{sh:[.78,.55,.50]}),collar=M(o.collar,{soft:1}),inner=M(o.inner||[.92,.90,.86],{soft:1}),tabi=M([.92,.90,.86]),zori=M([.30,.22,.14]);
  const metal=M([.82,.80,.74],{soft:1}),btn=M(o.button||[.86,.70,.30],{soft:1}),wrapM=M([.95,.94,.90],{pat:PAT.wrap,soft:1}),saya=M(o.saya||[.08,.06,.07]);
  // torso: a high-collared uniform jacket with a row of buttons, and a white belt with a buckle
  add(chest,lathe([[.145,0],[.17,.18],[.19,.36],[.17,.47],[.10,.53],[.06,.545]]),kim);
  add(chest,new THREE.CylinderGeometry(.064,.072,.075,24,1,true),kim,0,.545,0);
  for(let i=0;i<4;i++){const y=.44-i*.10,r=y>.36?.175:y>.18?.19:.175;add(chest,new THREE.SphereGeometry(.011,10,8),btn,0,y,r-.002,false);}
  add(chest,new THREE.CylinderGeometry(.176,.18,.055,28),M(o.belt||[.94,.93,.90],{soft:1}),0,.03,0);add(chest,new THREE.BoxGeometry(.05,.04,.02),metal,0,.03,.183);
  if(o.collar){for(const sd of [-1,1])add(chest,new THREE.BoxGeometry(.03,.065,.012).rotateZ(-sd*.25),collar,sd*.032,.55,.07,false);}
  // haori: an open coat to mid-thigh, with a gap down the front
  add(chest,lathe([[.205,.50],[.215,.40],[.215,.20],[.23,0],[.255,-.18],[.28,-.34]],40,.50,T-1.0),coatM);
  // hakama skirt over puffed trousers
  add(pelvis,lathe([[.17,.04],[.20,-.08],[.235,-.20]],32),hak);
  // head: a chin-tapered skull with the face painted on
  chest.add(head);head.position.y=.59;head.scale.setScalar(o.headScale||1.32);
  const hg=new THREE.SphereGeometry(.105,40,30),hp=hg.attributes.position;for(let i=0;i<hp.count;i++){let x=hp.getX(i),y=hp.getY(i),z=hp.getZ(i);if(y<0){const t=-y/.105;x*=1-.30*Math.pow(t,1.4);z*=1-.12*t;y*=1.10;z+=.015*t*Math.max(0,z/.105);}hp.setXYZ(i,x,y,z);}hg.computeVertexNormals();
  add(head,hg,M(o.skin||[.93,.74,.60],{sh:[.80,.56,.52],face:1}),0,.09,.01);
  add(head,new THREE.CylinderGeometry(.038,.046,.14,14),skin,0,-.03,0);
  // hair: a skull cap, a fringe over the brow, locks at the sides, and the long mass behind
  const hair=M(o.hair,{hair:1,sh:o.hairSh||[.40,.40,.55],wind:'clamp((.10-position.y)/.40,0.,1.)*1.4',ow:.006});seed=o.seed||11;
  add(head,new THREE.SphereGeometry(.113,26,18,0,T,0,1.75).rotateX(-.30),hair,0,.10,-.008);
  const H=(pts,r,fl)=>add(head,clump(pts,r,fl),hair);
  for(let i=0;i<7;i++){const x=-.085+i*.028+(rnd()-.5)*.01,sw=(rnd()-.5)*.03;H([[x*.6,.20,.03],[x*1.05+sw*.3,.17,.10],[x*1.12+sw,.09+rnd()*.025,.118]],.030,.45);}
  for(const sd of [-1,1]){H([[sd*.085,.17,.04],[sd*.118,.07,.065],[sd*.112+sd*.01*rnd(),-.05-.03*rnd(),.04]],.032,.5);H([[sd*.095,.16,-.01],[sd*.13,.05,.0],[sd*.13,-.08,-.03]],.03,.55);}
  const long=o.style==='pony'?14:16;
  for(let i=0;i<long;i++){const a=(i/(long-1)-.5)*2.6+(rnd()-.5)*.25,len=o.style==='pony'?.18:.30+rnd()*.12,sx=Math.sin(a),cz=-Math.cos(a);
    if(o.style==='pony')H([[sx*.05,.20,cz*.05],[sx*.11,.22+rnd()*.04,cz*.11-.02],[sx*.17,.18+rnd()*.07,cz*.16-.05]],.04,.55);
    else H([[sx*.06,.20,cz*.06-.01],[sx*.13,.15,cz*.12-.03],[sx*(.14+rnd()*.05),.15-len*.6,cz*.15-.06],[sx*(.16+rnd()*.07),.15-len,cz*(.13+rnd()*.06)-.08]],.045,.55);}
  if(o.style==='pony'){add(head,new THREE.TorusGeometry(.022,.009,6,14),M(o.tie||[.75,.08,.06]),0,.19,-.11);
    for(let i=0;i<8;i++){const sx=(rnd()-.5)*.06;H([[sx*.3,.20,-.11],[sx,.24,-.20],[sx*1.6+(rnd()-.5)*.05,.10,-.30],[sx*2+(rnd()-.5)*.08,-.12-rnd()*.08,-.32-rnd()*.05]],.035,.6);}}
  else{add(head,new THREE.TorusGeometry(.02,.008,6,14),M(o.tie||[.75,.08,.06]),0,.04,-.12);
    for(let i=0;i<6;i++){const sx=(rnd()-.5)*.05;H([[sx*.4,.05,-.11],[sx,-.08,-.15],[sx*1.8+(rnd()-.5)*.05,-.30-rnd()*.08,-.18-rnd()*.05]],.03,.6);}}
  // hands: a palm, four fingers and a thumb that curl into a fist
  const hand=(e,sd)=>{const h=new THREE.Group();h.position.y=-.255;e.add(h);add(h,new THREE.SphereGeometry(.036,14,10).scale(.75,1.1,1.05),skin,0,-.025,0);const F=[];
    for(let i=0;i<4;i++){const f=new THREE.Group();f.position.set(0,-.058,.028-i*.019);h.add(f);add(f,new THREE.CapsuleGeometry(.0085,.038-.004*Math.abs(i-1.2),3,8).translate(0,-.024,0),skin);F.push(f);}
    const t=new THREE.Group();t.position.set(-sd*.018,-.02,.03);t.rotation.set(.6,0,sd*.5);h.add(t);add(t,new THREE.CapsuleGeometry(.009,.03,3,8).translate(0,-.02,0),skin);
    return k=>{F.forEach((f,i)=>f.rotation.set(-1.75*k,0,0));t.rotation.set(.6+.9*k,0,sd*(.5-.3*k));};};
  // arms: haori sleeve hanging from the upper arm, jacket sleeve, then a hand
  const arm=sd=>{const s=new THREE.Group();s.position.set(sd*.205,.47,0);chest.add(s);add(s,limb(.29,.07,.085),coatS);
    add(s,new THREE.CapsuleGeometry(.12,.20,6,18).scale(.16,1,1).translate(0,-.24,-.03),coatS,sd*.065,0,0);
    const e=new THREE.Group();e.position.y=-.28;s.add(e);add(e,limb(.22,.052,.046),kim);add(e,new THREE.CylinderGeometry(.034,.032,.05,12),skin,0,-.235,0);
    const fist=hand(e,sd);const g=new THREE.Group();g.position.y=-.30;e.add(g);return {s,e,g,fist};};
  const R=arm(-1),L=arm(1);
  // legs: puffed trousers gathered at the calf, white leg wraps, sandals
  const leg=sd=>{const h=new THREE.Group();h.position.set(sd*.10,-.02,0);pelvis.add(h);add(h,limb(.46,.12,.165),hak);
    const k=new THREE.Group();k.position.y=-.44;h.add(k);add(k,lathe([[.0,.03],[.16,.02],[.175,-.08],[.15,-.17],[.075,-.23],[.0,-.23]],24),hak);
    add(k,new THREE.CylinderGeometry(.062,.05,.19,16,8),wrapM,0,-.32,0);add(k,new THREE.CapsuleGeometry(.042,.09,4,10).rotateX(Math.PI/2),wrapM,0,-.43,.04);add(k,new THREE.BoxGeometry(.095,.02,.22),zori,0,-.475,.05);
    for(const z of [.07,.12])add(k,new THREE.BoxGeometry(.10,.012,.012),M([.25,.18,.12]),0,-.445+(z-.07)*.3,z,false);return {h,k};};
  const LL=leg(1),LR=leg(-1);
  // scabbard tucked through the belt on the left hip, hilt forward
  const sg=new THREE.Group();sg.position.set(.175,.03,.08);sg.rotation.set(1.22,0,.10);pelvis.add(sg);add(sg,new THREE.CylinderGeometry(.020,.016,.66,12).translate(0,-.30,0),saya);add(sg,new THREE.CylinderGeometry(.024,.024,.03,12),metal,0,.01,0);
  root.scale.setScalar(1.62*1.35);
  function pose(p,gy){const v=(k,d=0)=>p[k]??d;
    root.position.set(p.x,gy(p.x,p.z)+.25+v('up'),p.z);root.rotation.set(0,v('yaw'),0);
    pelvis.position.y=.92-v('crouch');pelvis.rotation.set(v('lean'),v('twist'),v('tilt'),'YXZ');chest.rotation.set(v('bend'),v('turn'),0,'YXZ');head.rotation.set(v('nod'),v('look'),0,'YXZ');
    const a=(A,s,e,w)=>{A.s.rotation.set(s[0],0,s[1],'XYZ');A.e.rotation.set(e,0,0);A.g.rotation.set(w,0,0);};
    a(R,v('sR',[0,0]),v('eR'),v('wr'));a(L,v('sL',[0,0]),v('eL'),0);R.fist(v('fR',v('wr')<1.5?1:.25));L.fist(v('fL',v('wr')<1.5?1:.25));
    const l=(A,q)=>{A.h.rotation.set(q[0],0,q[2]||0);A.k.rotation.set(q[1],0,0);};l(LL,v('lL',[0,0]));l(LR,v('lR',[0,0]));}
  return {root,K,pose,grip:R.g,head,handR:R.e,handL:L.e,set fade(f){K.uFade.value=f;}};
}

// The face, painted onto the front of the head: almond eyes with a dark upper lid and a flick at the corner,
// a big iris with a lighter lower half and a catch-light, stern brows, a hint of nose and a short mouth.
const FACE=`{ vec3 p=normalize(vL); if(p.z>.1){ vec2 e=p.xy/(.55+.45*p.z); vec3 ink=vec3(.05,.03,.035);
  for(int k=0;k<2;k++){ float s=k==0?-1.:1.; vec2 c=vec2(s*.38,-.05),dd=e-c; float ex=s*dd.x; vec2 q=vec2(dd.x,dd.y-.10*ex*ex/.04*.0+.06*ex);
    float el=length(q*vec2(1./.23,1./.135));
    if(el<1.){ vec2 id=q-vec2(-s*.02,-.012); float ir=length(id*vec2(1.,.80))*.87; vec3 col=vec3(.97,.95,.93);
      if(ir<.10){ col=mix(uIris*.28,uIris*1.35,smoothstep(.07,-.08,id.y)); col*=1.-.55*smoothstep(.075,.10,ir); if(ir<.042)col=ink; }
      if(length(id-vec2(-s*.03,.035))<.026||length(id-vec2(s*.035,-.045))<.012)col=vec3(1.);
      col=mix(col,col*.72,smoothstep(.02,.07,q.y)*step(ir,.2));
      alb=col; flat_=1.; }
    float lid=smoothstep(.93,.98,el)*smoothstep(1.32,1.24,el)*step(-.035,q.y); if(lid>0.){alb=ink;flat_=1.;}
    if(ex>.15&&ex<.27&&abs(q.y-(.02+(ex-.15)*.55))<.018){alb=ink;flat_=1.;}
    if(el>.96&&el<1.09&&q.y<-.04&&abs(dd.x)<.13){alb=mix(alb,ink,.55);}
    float by=c.y+.215+.28*ex; if(abs(e.y-by)<.022-.06*max(ex,0.)&&ex>-.17&&ex<.19){alb=ink;flat_=1.;}
  }
  if(abs(e.x+.02+(e.y+.19)*.25)<.009&&e.y<-.14&&e.y>-.23){alb*=.62;}
  if(abs(e.y+.40)<.008&&abs(e.x)<.065){alb=mix(alb,ink,.8);flat_=1.;}
  if(uScar>.5){ vec2 a=vec2(-.62,.30),b=vec2(-.16,-.30); vec2 pa=e-a,ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); if(length(pa-ba*h)<.013){alb=vec3(.55,.18,.16);flat_=1.;} }
} }`;
