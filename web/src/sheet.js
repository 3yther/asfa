import * as THREE from 'three';
import {U,noiseTex,mat} from './common.js';
import {animeFighter} from './anime.js';
import {P} from './fighters.js';
import {katana} from './props.js';
U.uNoise.value=noiseTex();U.cGlow.value.set(0xe0d4c2);U.cMoon.value.set(0xffe4bc);U.cMist.value.set(0x5a4c4a);U.uMoon.value.set(-.3,.5,.8).normalize();U.uTime.value=3;
const W=1800,H=1000,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H);document.body.appendChild(r.domElement);
r.setClearColor(0xf8f6f1);
const cam=new THREE.PerspectiveCamera(22,W/H,.1,200);
const D={
 ronin:{kimono:[.20,.20,.24],coat:[.10,.13,.30],coat2:[.62,.74,.88],pattern:'waves',py:.05,hakama:[.07,.07,.09],obi:[.55,.52,.48],collar:[.72,.08,.07],hair:[.045,.045,.07],hairSh:[.55,.55,.75],pd:8,iris:[.22,.50,1.0],tie:[.72,.08,.07],style:'long',seed:11},
 rival:{kimono:[.10,.08,.10],coat:[.30,.10,.22],coat2:[.86,.80,.70],pattern:'arrows',py:-.05,pd:9,hakama:[.82,.80,.76],obi:[.12,.10,.12],collar:[.10,.08,.10],inner:[.80,.62,.25],hair:[.88,.88,.94],hairSh:[.55,.55,.72],iris:[.95,.30,.18],tie:[.10,.08,.10],style:'pony',scar:1,seed:5},
};
const glow=()=>{const g=new THREE.Group();const m=mat({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:`varying vec2 vQ; void main(){ vQ=uv; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,
  fragmentShader:`varying vec2 vQ; void main(){ float x=abs(vQ.x-.5)*2.; float a=exp(-x*x*9.)*.55+exp(-x*x*90.)*.9; a*=smoothstep(0.,.08,vQ.y)*smoothstep(1.,.85,vQ.y)*(.75+.25*sin(vQ.y*40.)); gl_FragColor=vec4(vec3(.30,.62,1.)*a,1.); }`});
  for(const a of [0,Math.PI/2]){const p=new THREE.Mesh(new THREE.PlaneGeometry(.09,.70),m);p.position.y=-.37;p.rotation.y=a;g.add(p);}return g;};
const FIX=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2,0,0)),gp=new THREE.Vector3(),gq=new THREE.Quaternion(),gs=new THREE.Vector3();
function arm(F,sw){F.root.updateMatrixWorld(true);F.grip.matrixWorld.decompose(gp,gq,gs);sw.quaternion.copy(gq).multiply(FIX);sw.position.copy(gp).addScaledVector(new THREE.Vector3(0,-1,0).applyQuaternion(sw.quaternion),.13*1.34);sw.scale.setScalar(1.34);}
const gy=()=>-.25;
const mk=(o)=>{const f=animeFighter({...o,lineK:1.7});f.K.uFlat.value=.55;f.K.uScene.value=0;f.K.uRimC.value.set(0,0,0);return f;};
const shoot=(s,p,t,fov)=>{cam.position.copy(p);cam.lookAt(t);cam.fov=fov;cam.aspect=W/H;cam.updateProjectionMatrix();U.uCam.value.copy(cam.position);r.render(s,cam);};
window.turn=(who)=>{const s=new THREE.Scene(),o=D[who];[Math.PI,Math.PI-.75,-1.57,-.6,0].forEach((yaw,i)=>{const f=mk(o);f.pose({...P.stand,x:-5.6+i*2.8,z:0,yaw,fR:.3,fL:.3},gy);s.add(f.root);});
  shoot(s,new THREE.Vector3(0,2.3,30),new THREE.Vector3(0,2.2,0),15.5);};
window.act=(who)=>{const s=new THREE.Scene(),o=D[who],h=mk(o);h.pose({...P.chudan,x:0,z:0,yaw:-.75,look:.3,nod:.05},gy);s.add(h.root);const k=katana(),sw=new THREE.Group();sw.add(k);k.add(glow());arm(h,sw);s.add(sw);
  h.root.updateMatrixWorld(true);shoot(s,new THREE.Vector3(.3,2.4,12),new THREE.Vector3(.3,2.2,0),26);};
window.det=(who,kind)=>{const s=new THREE.Scene(),o=D[who],f=mk(o),V=(x,y,z)=>new THREE.Vector3(x,y,z),w=V();
  if(kind==='face'){f.pose({...P.stand,x:0,z:0,yaw:-.35,look:.1},gy);s.add(f.root);f.root.updateMatrixWorld(true);f.head.getWorldPosition(w);shoot(s,V(w.x+.55,w.y+.25,w.z+2.1),V(w.x+.05,w.y+.18,w.z),30);}
  if(kind==='belt'){f.pose({...P.stand,x:0,z:0,yaw:-.25},gy);s.add(f.root);f.root.updateMatrixWorld(true);f.root.localToWorld(w.set(0,.95,0));shoot(s,V(w.x+.4,w.y+.15,w.z+3.0),w,30);}
  if(kind==='hands'){const g=mk(o);f.pose({...P.stand,x:0,z:0,yaw:0,sR:[-1.3,0],eR:-.2,wr:1.6,fR:0},gy);g.pose({...P.stand,x:1.2,z:0,yaw:0,sR:[-1.3,0],eR:-.2,wr:1.6,fR:1},gy);s.add(f.root,g.root);f.root.updateMatrixWorld(true);g.root.updateMatrixWorld(true);f.handR.localToWorld(w.set(0,-.29,0));const w2=g.handR.localToWorld(V(0,-.29,0));const c=w.clone().lerp(w2,.5);shoot(s,V(c.x+.2,c.y+.5,c.z+2.4),c,30);}
  if(kind==='feet'){f.pose({...P.stand,x:0,z:0,yaw:-.7},gy);s.add(f.root);shoot(s,V(.4,.8,2.8),V(0,.45,0),30);}};
window.sheet=(who)=>{const s=new THREE.Scene(),F=[],o=D[who];
  [0,-.78,-1.57,Math.PI].forEach((yaw,i)=>{const f=animeFighter(o);f.pose({...P.stand,x:-5.6+i*2.7,z:0,yaw},gy);s.add(f.root);F.push(f);});
  const h=animeFighter(o);h.pose({...P.chudan,x:5.4,z:0,yaw:-.9+(who==='rival'?0:0),look:.3,nod:.05},gy);s.add(h.root);const k=katana();k.children.length;const sw=new THREE.Group();sw.add(k);k.add(glow());arm(h,sw);s.add(sw);
  cam.position.set(0,2.3,30);cam.lookAt(0,2.2,0);cam.fov=15.5;cam.aspect=W/H;cam.updateProjectionMatrix();U.uCam.value.copy(cam.position);r.render(s,cam);
  return s;};
window.close=(who)=>{const s=new THREE.Scene(),o=D[who],f=animeFighter(o);f.pose({...P.stand,x:0,z:0,yaw:-.35,look:.1},gy);s.add(f.root);
  f.root.updateMatrixWorld(true);const hp=new THREE.Vector3();f.head.getWorldPosition(hp);
  cam.position.set(hp.x+.55,hp.y+.25,hp.z+2.1);cam.lookAt(hp.x+.05,hp.y+.18,hp.z);cam.fov=30;cam.updateProjectionMatrix();U.uCam.value.copy(cam.position);r.render(s,cam);};
