// Jointed samurai for the duel on the hill. They are seen from far away, so silhouette and timing matter more than detail:
// a wide straw hat and red scarf for the ronin, a bare head and topknot for the challenger.
import * as THREE from 'three';
import {mat} from './common.js';
import {ribbon} from './props.js';

const T=Math.PI*2;
const lathe=(pts,n=28)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),n);
// a tube hanging down from its joint: top at 0, bottom at -len
const limb=(len,r0,r1,n=12)=>new THREE.CylinderGeometry(r0,r1,len,n,4).translate(0,-len/2,0);

export function fighter(o){
  const K={uFade:{value:0}};
  const cel=o.anime?1:0;
  const M=(col,wind='',spec=0)=>{const m=mat({side:THREE.DoubleSide,uniforms:{...K,uCol:{value:new THREE.Color(...col)},uSp:{value:spec}},
    vertexShader:`varying vec3 vW,vN,vL; void main(){ vec3 p=position; vL=position; ${wind} vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader:`uniform vec3 uCol; uniform float uFade,uSp; varying vec3 vW,vN,vL; void main(){
      float d=n2(vW.xy*6.+vW.z*2.)*.7+n2(vW.xy*23.)*.3, cut=uFade*1.2-.12; if(d<cut) discard;
      vec3 n=normalize(vN),v=normalize(uCam-vW); if(dot(n,v)<0.)n=-n; vec3 c;
      ${cel?`vec3 alb=uCol; vec3 L=normalize(normalize(uMoon)*.5+vec3(.55,.75,.45)); float lt=smoothstep(.08,.16,dot(n,L));
      vec3 sh=alb*(cMist*.62+cGlow*.30+vec3(.05,.03,.09)), hi=alb*(cGlow*1.05+cMoon*.32+.10);
      c=mix(sh,hi,lt); c+=(cMoon*.55+.12)*smoothstep(.70,.76,1.-max(dot(n,v),0.))*(.35+.65*lt)*(.4+alb*1.6);
      c+=(cMoon+cGlow)*uSp*smoothstep(.93,.96,max(dot(reflect(-v,n),L),0.))*.8;`
      :`vec3 alb=uCol*(.82+.36*n2(vL.xy*55.+vL.z*30.));
      float amb=.42+.40*n.y+.22*max(-n.x*.6+n.z*.5,0.); float rim=min(pow(max(1.-max(dot(n,v),0.),0.),2.6)*max(0.,.35+.65*dot(n,normalize(uMoon+vec3(.5,.5,0.)))),.42);
      c=alb*(cGlow*.95*max(amb,.12)+cMist*.35)+cMoon*(.55*rim)*(.35+alb*2.2); c+=(cMoon+cGlow)*uSp*(pow(max(dot(reflect(-v,n),normalize(uMoon)),0.),18.)*.9+pow(1.-max(dot(n,v),0.),4.)*.25);`}
      c=mix(c,vec3(.01),step(.001,uFade)*smoothstep(.10,0.,d-cut));                  // ink edge where he dissolves
      gl_FragColor=vec4(mix(c*mix(uAmb,vec3(1.),${cel?'.35':'0.'}),applyMist(c,vW),${cel?'.10':'.20'}),1.); }`});
    if(cel)m.userData.ol=mat({side:THREE.BackSide,uniforms:K,vertexShader:`void main(){ vec3 p=position; ${wind} p+=normal*.016; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(p,1.); }`,
      fragmentShader:`uniform float uFade; void main(){ if(uFade>.02) discard; gl_FragColor=vec4(.012,.01,.016,1.); }`});
    return m;};
  const flap=`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.-.85*uCalm); float f=clamp(-position.y/.45,0.,1.); f*=f; p.x+=f*(.03+.07*g)*sin(uTime*3.1+position.y*7.); p.z+=f*(.04+.05*g)*sin(uTime*2.3+position.x*9.);`;
  const C=(k,d)=>o[k]||d,cloth=M(o.cloth,flap),body=M(o.cloth),hak=M(o.hakama,flap),dark=M(C('hair',[.03,.03,.035])),skin=M(C('skin',[.32,.22,.16])),belt=M(o.belt);
  const arm_=o.armor?M(o.armor,'',.9):null,trim=M(C('trim',[.75,.55,.18]),'',1.2),acc=M(C('accent',[.55,.05,.04]));
  const root=new THREE.Group(),pelvis=new THREE.Group(),chest=new THREE.Group(),head=new THREE.Group();
  const add=(p,g,m,x=0,y=0,z=0)=>{const e=new THREE.Mesh(g,m);e.position.set(x,y,z);e.frustumCulled=false;p.add(e);if(m.userData.ol){const h=new THREE.Mesh(g,m.userData.ol);h.frustumCulled=false;e.add(h);}return e;};
  root.add(pelvis);pelvis.position.y=.92;pelvis.add(chest);chest.position.y=.02;
  // body: kimono, with a haori or armour over it, flaring into a skirt that hangs from the belt
  add(chest,lathe([[.15,0],[.175,.18],[.20,.40],[.17,.50],[.07,.56],[0,.57]]),body);
  add(chest,new THREE.CylinderGeometry(.165,.165,.055,24),belt,0,.04,0);
  add(pelvis,lathe([[.16,.06],[.20,-.10],[.26,-.30],[.30,-.42],[.0,-.42]]),cloth);
  if(o.armor){ // dō (cuirass), sode (shoulder plates) and kusazuri (tassets), laced in rows
    add(chest,lathe([[.19,.06],[.215,.20],[.235,.38],[.20,.48],[.10,.52],[0,.52]],24),arm_);
    for(let r=0;r<4;r++)add(chest,new THREE.TorusGeometry(.20+.012*r,.006,5,24).rotateX(Math.PI/2),trim,0,.12+r*.10,0);
    for(let i=0;i<6;i++){const a=i/6*T+.26,p=new THREE.Group();p.position.set(Math.sin(a)*.19,.0,Math.cos(a)*.19);p.rotation.y=a;pelvis.add(p);
      for(let r=0;r<3;r++)add(p,new THREE.BoxGeometry(.17,.085,.018).rotateX(-.22),arm_,0,-.05-r*.075,.03+r*.016);add(p,new THREE.BoxGeometry(.17,.012,.024).rotateX(-.22),acc,0,-.24,.08);}}
  if(o.cape)add(chest,lathe([[.0,.56],[.18,.52],[.26,.40],[.32,.0],[.40,-.55],[.46,-.95]],36).applyMatrix4(new THREE.Matrix4().makeScale(1,1,.8)),M(o.cape,`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.-.85*uCalm); float f=clamp((.4-position.y)/1.3,0.,1.); f*=f; p.x+=f*(.05+.16*g)*(1.+.3*sin(uTime*2.7+position.y*5.)); p.z-=f*(.06+.08*g)*(.6+.4*sin(uTime*2.1+position.x*7.)); if(position.z>0.)p.z-=.0;`),0,0,-.02);
  // head
  chest.add(head);head.position.y=.56;add(head,new THREE.SphereGeometry(.105,18,14),skin,0,.09,.01);add(head,new THREE.SphereGeometry(.108,18,14,0,T,0,1.5),dark,0,.10,-.005);
  const hd=o.head||'topknot';
  if(o.anime)head.scale.setScalar(1.28);
  if(o.hair){const hm=M(o.hair,`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.-.85*uCalm); p.x+=position.y*position.y*(.3+.6*g)*.25*sin(uTime*4.+position.x*30.);`,.5);let sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
    for(let i=0;i<o.spikes;i++){const a=-1.9+3.8*i/(o.spikes-1)+(r()-.5)*.3,up=.25+r()*.9,len=.15+r()*.13,dir=new THREE.Vector3(Math.sin(a)*.8,up,-Math.cos(a)*.9-.25).normalize();
      const g=new THREE.ConeGeometry(.042,len,5).translate(0,len/2,0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),dir));add(head,g,hm,dir.x*.07,.12+dir.y*.05,dir.z*.07-.01);}}
  if(o.mask)add(head,new THREE.SphereGeometry(.109,18,10,-1.25,2.5,1.55,.75),M(o.mask,'',.4),0,.09,.012);
  if(o.tails){const t=[ribbon(1.1,.07,o.tails,1.2,3.3),ribbon(.85,.06,o.tails,1.3,5.1)];t.forEach((r,i)=>{r.scale.setScalar(1/1.62/1.28);r.position.set(.02,.15,-.09-i*.01);head.add(r);});}
  if(hd==='kasa')add(head,lathe([[0,.30],[.12,.26],[.30,.15],[.50,.035],[.53,0],[.50,.005],[.0,.12]],40),M(C('hat',[.42,.32,.18])),0,.08,0);
  if(hd==='oni'||hd==='fox'||(hd==='topknot'&&!o.hair)){add(head,new THREE.CylinderGeometry(.03,.035,.10,10).rotateX(-.5),dark,0,.21,-.03);}
  if(hd==='topknot'||hd==='band')add(head,new THREE.TorusGeometry(.105,.016,6,24).rotateX(Math.PI/2),M(C('band',[.78,.76,.72])),0,.12,0);
  if(hd==='kabuto'){ // bowl, flared neck guard and a crest
    add(head,new THREE.SphereGeometry(.13,22,12,0,T,0,1.62),arm_,0,.12,0);
    for(let r=0;r<3;r++)add(head,lathe([[.14+r*.035,.0],[.19+r*.045,-.05]],28),r==2?trim:arm_,0,.09-r*.045,-.01);
    if(o.crest==='horns')for(const sd of [-1,1])add(head,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[sd*.06,.18,.08],[sd*.14,.28,.1],[sd*.17,.42,.04],[sd*.13,.52,-.03]].map(p=>new THREE.Vector3(...p))),12,.016,6),trim);
    else add(head,new THREE.TorusGeometry(.17,.016,6,30,Math.PI).rotateZ(0).translate(0,.2,.12),trim);
    add(head,new THREE.SphereGeometry(.1,16,10,-1.1,2.2,1.3,.9),M(C('mask',[.07,.05,.05]),'',.6),0,.06,.03);}
  if(hd==='tengai')add(head,lathe([[.0,.36],[.13,.35],[.16,.28],[.165,.0],[.15,-.16],[.0,-.16]],30),M(C('hat',[.50,.40,.24])),0,.17,0);
  if(hd==='oni'){add(head,new THREE.SphereGeometry(.11,18,12,-1.2,2.4,.3,1.9),M([.62,.06,.04],'',.8),0,.09,.025);for(const sd of [-1,1])add(head,new THREE.ConeGeometry(.022,.11,8).rotateZ(-sd*.4),M([.85,.80,.65]),sd*.07,.22,.05);}
  if(hd==='fox'){add(head,new THREE.SphereGeometry(.11,18,12,-1.1,2.2,.35,1.8),M([.90,.88,.84],'',.5),0,.09,.025);add(head,new THREE.ConeGeometry(.04,.12,8).rotateX(Math.PI/2),M([.90,.88,.84],'',.5),0,.06,.14);for(const sd of [-1,1])add(head,new THREE.ConeGeometry(.03,.09,4),M([.90,.88,.84]),sd*.07,.22,.0);for(const sd of [-1,1])add(head,new THREE.BoxGeometry(.05,.008,.01).rotateZ(sd*.3),acc,sd*.045,.11,.125);}
  // arms: wide sleeves hanging from the upper arm, then bare forearms. Facing +z, his right side is -x.
  const arm=sd=>{const s=new THREE.Group();s.position.set(sd*.20,.47,0);chest.add(s);add(s,limb(.30,.075,.10),cloth);
    if(o.sleeves)add(s,new THREE.CapsuleGeometry(.12,.12,6,16).scale(.16,1,1).translate(0,-.20,-.02),M(o.cloth,`float g=gust((modelMatrix*vec4(0.,0.,0.,1.)).xz)*(1.-.85*uCalm); float f=clamp(-position.y/.37,0.,1.); p.z-=f*f*(.04+.08*g)*(1.+.4*sin(uTime*3.+position.y*6.));`),sd*.05,0,0);
    if(o.armor)add(s,new THREE.BoxGeometry(.03,.26,.22).translate(0,-.10,0).rotateZ(-sd*.18),arm_,sd*.07,-.01,0);
    const e=new THREE.Group();e.position.y=-.29;s.add(e);add(e,limb(.25,.05,.042),o.armor?arm_:skin);add(e,new THREE.SphereGeometry(.048,10,8),skin,0,-.26,0);
    const g=new THREE.Group();g.position.y=-.27;e.add(g);return {s,e,g};};
  const R=arm(-1),L=arm(1);
  // legs inside the hakama
  const leg=sd=>{const h=new THREE.Group();h.position.set(sd*.10,-.02,0);pelvis.add(h);add(h,limb(.46,.12,.155),hak);
    const k=new THREE.Group();k.position.y=-.44;h.add(k);add(k,limb(.42,.15,.175),hak);if(o.armor)add(k,new THREE.CylinderGeometry(.09,.10,.30,10,1,true,-1.2,2.4).translate(0,-.16,.02),arm_);add(k,new THREE.CapsuleGeometry(.045,.13,4,10).rotateX(Math.PI/2).scale(1,.6,1),M([.14,.11,.07]),0,-.44,.05);return {h,k};};
  const LL=leg(1),LR=leg(-1);
  let scarf=null;
  if(o.scarf){const c=o.scarf===1?[0xb8181b,0x8d1216]:o.scarf;scarf=[ribbon(1.75,.17,c[0],.9,7.7),ribbon(1.35,.12,c[1],1,2.2)];scarf.forEach(r=>{r.scale.setScalar(1/1.62);chest.add(r);});scarf[0].position.set(.02,.50,-.06);scarf[1].position.set(.0,.48,.04);}
  const S=1.62*1.35;root.scale.setScalar(S);
  // pose: every field optional, angles in radians
  function pose(p,gy){const v=(k,d=0)=>p[k]??d;
    root.position.set(p.x,gy(p.x,p.z)+.25+v('up'),p.z);root.rotation.set(0,v('yaw'),0);
    pelvis.position.y=.92-v('crouch');pelvis.rotation.set(v('lean'),v('twist'),v('tilt'),'YXZ');chest.rotation.set(v('bend'),v('turn'),0,'YXZ');head.rotation.set(v('nod'),v('look'),0,'YXZ');
    const a=(A,s,e,w)=>{A.s.rotation.set(s[0],0,s[1],'XYZ');A.e.rotation.set(e,0,0);A.g.rotation.set(w,0,0);};
    a(R,v('sR',[0,0]),v('eR'),v('wr'));a(L,v('sL',[0,0]),v('eL'),0);
    const l=(A,q)=>{A.h.rotation.set(q[0],0,q[2]||0);A.k.rotation.set(q[1],0,0);};l(LL,v('lL',[0,0]));l(LR,v('lR',[0,0]));}
  return {root,K,pose,grip:R.g,S,set fade(f){K.uFade.value=f;}};
}

// The poses the choreography is written in. Right arm leads; the left hand follows it onto the hilt.
// Shoulder [pitch (−forward), roll (+toward his left)], elbow (−bends forward), wr (+lowers the blade).
export const P={
  stand:{sR:[.05,-.06],eR:-.15,sL:[.05,.06],eL:-.15,wr:1.6,lL:[0,0],lR:[0,0]},
  catch:{sR:[-1.9,-.25],eR:-.3,wr:.2,sL:[.1,.1],eL:-.2,lL:[-.1,.15],lR:[.12,.15],crouch:.03},
  chudan:{sR:[-.55,.42],eR:-.75,wr:.45,sL:[-.42,-.30],eL:-.95,lL:[-.42,.42],lR:[.40,.30],crouch:.10,lean:.08},
  jodan:{sR:[-2.75,.35],eR:-.6,wr:1.25,sL:[-2.6,-.25],eL:-.75,lL:[-.40,.38],lR:[.42,.30],crouch:.10,lean:-.05},
  down:{sR:[-1.05,.40],eR:-.15,wr:-.05,sL:[-.95,-.30],eL:-.35,lL:[-.65,.55],lR:[.50,.20],crouch:.20,lean:.32},
  block:{sR:[-2.05,.55],eR:-1.2,wr:-.35,sL:[-1.9,-.15],eL:-1.45,lL:[-.30,.45],lR:[.45,.35],crouch:.16,lean:-.08},
  side:{sR:[-1.35,-.40],eR:-.25,wr:-.2,sL:[-1.25,-.85],eL:-.45,lL:[-.55,.45],lR:[.45,.25],crouch:.16,lean:.15,twist:.55},
  windup:{sR:[-1.6,.95],eR:-1.3,wr:1.0,sL:[-1.4,.55],eL:-1.5,lL:[-.35,.40],lR:[.40,.30],crouch:.14,twist:-.6},
  parry:{sR:[-1.25,.75],eR:-1.0,wr:.95,sL:[-1.1,.25],eL:-1.2,lL:[-.35,.45],lR:[.40,.30],crouch:.15,twist:-.25},
  lunge:{sR:[-1.25,.30],eR:-.1,wr:.25,sL:[-1.2,-.25],eL:-.25,lL:[-.95,.25],lR:[.75,.15],crouch:.30,lean:.45},
  low:{sR:[-.35,-.55],eR:-.05,wr:-.15,sL:[.15,.35],eL:-.1,lL:[-.80,.75],lR:[.55,.35],crouch:.38,lean:.40,twist:.35},
  flick:{sR:[-.55,-.75],eR:-.05,wr:.55,sL:[.1,.2],eL:-.15,lL:[-.40,.35],lR:[.35,.20],crouch:.16,lean:.15,twist:.2},
  salute:{sR:[-1.25,.35],eR:-1.2,wr:1.45,sL:[.05,.08],eL:-.15,lL:[-.1,.1],lR:[.1,.1],crouch:.04},
  kneel:{sR:[-.2,.1],eR:-.2,wr:1.6,sL:[-.1,-.1],eL:-.2,lL:[-1.55,1.6],lR:[.2,1.9],crouch:.42,lean:.35,nod:.4},
  fallen:{sR:[-.9,.2],eR:-.2,wr:1.6,sL:[-.8,-.2],eL:-.2,lL:[-1.4,1.7],lR:[.2,1.9],crouch:.55,lean:1.25,nod:.4},
  perch:{sR:[-.3,.25],eR:-.5,wr:1.2,sL:[-.3,-.25],eL:-.5,lL:[-.75,1.05],lR:[.15,.75],crouch:.24,lean:.3},
  leap:{sR:[-2.9,.3],eR:-.4,wr:1.1,sL:[-2.8,-.2],eL:-.5,lL:[-1.3,1.6],lR:[-.2,1.4],crouch:.0,lean:.15},
  land:{sR:[-.75,.35],eR:-.4,wr:.1,sL:[-.65,-.3],eL:-.6,lL:[-1.1,1.4],lR:[.6,1.2],crouch:.48,lean:.42},
};
// blend two poses (numbers and arrays)
export function mix(a,b,t){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k]??(Array.isArray(b[k])?b[k].map(()=>0):0),y=b[k]??(Array.isArray(x)?x.map(()=>0):0);o[k]=Array.isArray(x)?x.map((q,i)=>q+((y[i]??0)-q)*t):x+(y-x)*t;}return o;}
