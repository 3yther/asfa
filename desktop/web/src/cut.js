
// Built from what makes the great anime duels work: stillness before the storm, a handful of blurring exchanges,
// hit-stop on every clash, one black-and-white impact frame on the decisive cut, and a Hokusai ink wave.
import * as THREE from 'three';
import {U,mat,terrain} from './common.js';
import {katana} from './props.js';

const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const EASE={io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3),hard:t=>1-Math.pow(1-t,6),in:t=>t*t*t,lin:t=>t};
const BL=1.238,PL=.50;                      // blade and grip length below/above the guard
const Q=(th,yaw=0,pitch=0)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch,yaw,th,'YXZ'));

// Every material on a sword can be tinted, cut in two, or dissolved.
function blade(tint,cord){
  const k=katana(),mats=[],seen=new Set();
  k.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(seen.has(m)){mats.push([o,m,/varying vec3 vN,vW,vP/.test(m.fragmentShader)]);return;}seen.add(m);const lit=/varying vec3 vN,vW,vP/.test(m.fragmentShader);
    Object.assign(m.uniforms,{uTint:{value:new THREE.Color(...tint)},uPiece:{value:0},uCutY:{value:-.40},uFade:{value:0}});
    m.fragmentShader='uniform vec3 uTint; uniform float uPiece,uCutY,uFade;\n'+m.fragmentShader.replace(' vec4 q_=gl_FragColor;',
      `${lit?' if(uPiece*(vP.y-uCutY)<0.) discard;':''} if(uFade>0.&&n2(gl_FragCoord.xy*.31)<uFade) discard; gl_FragColor.rgb*=uTint; vec4 q_=gl_FragColor;`);
    if(!lit&&cord&&m.uniforms.uC)m.uniforms.uC.value.set(cord);mats.push([o,m,lit]);});
  return {k,mats,set(n,v){mats.forEach(([,m])=>m.uniforms[n].value=v);}};
}

// Every pose is blended from the poses in fighters.js; keys are {t, p:pose, x, z, yaw, up, arc, e:ease into this key}.
function track(keys){return t=>{let i=0;while(i<keys.length-2&&t>keys[i+1].t)i++;const a=keys[i],b=keys[i+1],s=clamp((t-a.t)/Math.max(1e-4,b.t-a.t),0,1),e=EASE[b.e||'io'](s);
  const o=mix(a.p,b.p,e),L=(k,d=0)=>(a[k]??d)+((b[k]??d)-(a[k]??d))*e;o.x=L('x');o.z=L('z');o.yaw=L('yaw');o.up=L('up')+(b.arc||0)*Math.sin(Math.PI*clamp((t-a.t)/Math.max(1e-4,b.t-a.t),0,1));return o;};}
const bez=(a,b,c,d,t)=>{const u=1-t;return a.clone().multiplyScalar(u*u*u).addScaledVector(b,3*u*u*t).addScaledVector(c,3*u*t*t).addScaledVector(d,t*t*t);};

// Easter egg: click the sword and it flies to the ronin on the hill. Darkness gathers round him, there is a glint, and a black
// crescent with a white edge tears across the whole desktop: space splits along a curved rift into a void, flakes of dark drift
// out, and the rift zips shut from both ends. The sword flies home. The swing itself is never shown: too fast to see.
// When swords meet in each clip, in clip seconds (measured frame by frame), how hard, then the last cut and where to leave the clip.
const CUES={dusk:{hit:[[2.0,.8],[2.33,1],[2.71,1],[3.12,.85]],cut:4.21,end:6.85},day:{hit:[[2.08,.9],[2.6,.85],[3.0,.9]],cut:3.79,end:7.05}};
export function createCut(scene,cam,rest,hill){
  const T0=6.2,me=new THREE.Group(),mine=blade([1,1,1]);me.add(mine.k);me.position.copy(rest.p);me.quaternion.copy(rest.q);scene.add(me);
  const fx=new THREE.Group();scene.add(fx);
  // sparks
  const NS=180,sp=new THREE.InstancedBufferGeometry();sp.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3));sp.setIndex([0,1,2,1,3,2]);
  const aP=new Float32Array(NS*3),aV=new Float32Array(NS*3),aL=new Float32Array(NS),life=new Float32Array(NS);
  sp.setAttribute('aP',new THREE.InstancedBufferAttribute(aP,3));sp.setAttribute('aV',new THREE.InstancedBufferAttribute(aV,3));sp.setAttribute('aL',new THREE.InstancedBufferAttribute(aL,1));sp.instanceCount=NS;
  const SZ={uSz:{value:1}};
  const spM=new THREE.Mesh(sp,mat({uniforms:SZ,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`attribute vec3 aP,aV; attribute float aL; uniform float uSz; varying float vL; varying vec2 vQ; void main(){ vL=aL; vQ=position.xy; vec4 v=viewMatrix*vec4(aP,1.); vec3 vv=mat3(viewMatrix)*aV; vec2 d=normalize(vv.xy+vec2(1e-4)); float L=(.015+.03*length(aV))*aL*uSz; float w=.0055*uSz*step(.001,aL);
      v.xy+=d*position.y*L*-1.+vec2(-d.y,d.x)*position.x*w; gl_Position=projectionMatrix*v; }`,
    fragmentShader:`varying float vL; varying vec2 vQ; void main(){ float a=(1.-vQ.x*vQ.x)*vL*(.4+.6*(1.-vQ.y)); gl_FragColor=vec4(vec3(1.,.78,.45)*a*2.6,1.); }`}));spM.frustumCulled=false;spM.renderOrder=10;fx.add(spM);
  let si=0;function sparks(at,n,pow){for(let k=0;k<n;k++){const i=si++%NS,a=Math.random()*PI*2,b=(Math.random()-.5)*1.2,s=(1+Math.random()*2.6)*pow;aP.set(at.toArray(),i*3);aV.set([Math.cos(a)*Math.cos(b)*s,Math.sin(a)*Math.cos(b)*s+.8,Math.sin(b)*s*.6],i*3);life[i]=.25+Math.random()*.35;aL[i]=1;}}

  let shown=true;const R=rest.p;let t=-1,stop=0,shake=0,last=-1,impact=0,impT=-1;const camOff=V(0,0,0),look=V(),hand=V(),handQ=Q(-.4,.6,.2);
  // the cut, in screen pixels: a point on the line, its direction, then [glow, gap, ink, how far it has drawn]
  const L=new THREE.Vector4(),S=new THREE.Vector4(),C=new THREE.Vector4();   // C: [darkness gathering, crescent sweep, zip, arc radius]
  let clones=null,rects=null;
  // the fight film: drawn by hand-off, one for daylight and one for dusk and night. Loaded whole into memory, so WebKit never has to stream it
  const films={};let mode='cut',film=null,fa=0,filmDone=false;
  const vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.preload='auto';
  Object.assign(vid.style,{position:'fixed',left:'0',top:'0',width:'64px',height:'40px',opacity:'0',pointerEvents:'none'});
  queueMicrotask(()=>{const sc=document.getElementById('scene');sc?sc.after(vid):document.body.prepend(vid);});
  // each clip's first frame is the empty scene it was made from: the fight is whatever differs from it
  const plates={};let fkey=null;
  function plate(k){const im=new Image();im.onload=()=>{plates[k]=im;};im.src='fight-'+k+'.jpg';}
  for(const k of ['dusk','day'])fetch('fight-'+k+'.mp4').then(r=>r.ok?r.blob():null).then(b=>{if(b&&b.size>1e4){films[k]=URL.createObjectURL(b);plate(k);}}).catch(()=>{});
  // count frames the clip has actually put on screen, so the switch never shows an empty texture
  let shownFrames=0,xf=0,wait=0;const over=x=>x+.4*x*(1-x);
  // how the living scene answers the fight: stillness, dimmed light, a flash, and a ring of wind from every clash
  let ci=0,struck=false,ending=false,calm=0,dim=0,flash=0,glow=0,jolt=0,bi=0,age=-1;const at=V();
  function strike(p){at.set(hill.ron.position.x-.7,hill.ron.position.y+2.0,hill.ron.position.z+.4);
    U.uBlast.value[bi++%4].set(at.x,at.z,U.uTime.value,.62*p);U.uBlastOn.value=1;glow=Math.max(glow,1.15*p);U.cSpark.value.setRGB(1,.62,.3);
    flash=Math.max(flash,.13*p);shake=Math.max(shake,.03*p);SZ.uSz.value=5;sparks(at,p>1?90:30,p>1?2.4:1.5);}
  function react(dt){const c=CUES[fkey],T=vid.currentTime,on=fa>0&&!filmDone;
    if(on){while(ci<c.hit.length&&T>=c.hit[ci][0])strike(c.hit[ci++][1]);
      if(!struck&&T>=c.cut){struck=true;strike(1.9);U.cSpark.value.setRGB(1,.9,.82);flash=.75;shake=.075;jolt=1;age=0;stop=.13;impT=t;impact=3;vid.pause();}
      if(!ending&&T>=c.end){ending=true;}}
    ease(dt);}
  function ease(dt){const go=(v,to,r)=>v+(to-v)*(1-Math.exp(-dt*r));
    // dead calm before the challenger comes, near-still while they trade blows so each ring reads, then the wind breaks loose
    const want=t<0?0:struck?(age<2.6?-.45:0):t>.25?1:0;calm=go(calm,want,struck?2.4:2.2);U.uCalm.value=Math.abs(calm)<.002?0:calm;
    dim=go(dim,t>=0&&!struck&&t>.25?1:0,struck?1.6:1.7);
    flash=flash<.004?0:flash*Math.exp(-dt*5.5);glow=glow<.004?0:glow*Math.exp(-dt*7);jolt=jolt<.01?0:jolt*Math.exp(-dt*6);
    U.uSpark.value.set(at.x,at.y,at.z,glow);if(age>=0){age+=dt;if(age>7){age=-1;U.uBlastOn.value=0;}}
    const j=jolt*7;for(const id of ['home','song']){const e=document.getElementById(id);if(e)e.style.translate=jolt?`${(Math.sin(jolt*31)*j).toFixed(1)}px ${(Math.cos(jolt*23)*j*.6).toFixed(1)}px`:'';}}const onFrame=()=>{shownFrames++;if(!filmDone&&vid.requestVideoFrameCallback)vid.requestVideoFrameCallback(onFrame);};
  vid.addEventListener('playing',()=>{if(vid.requestVideoFrameCallback)vid.requestVideoFrameCallback(onFrame);else setTimeout(()=>{shownFrames=2;},120);});
  vid.addEventListener('ended',()=>{filmDone=true;window.__fightClear=false;});
  function line(){const W=innerWidth,H=innerHeight,a=.40;L.set(W*.56,H*.46,Math.cos(a),Math.sin(a));C.w=W*1.75;}
  // the page's text is cut too: each piece keeps one side of the line and slides with it
  const parts=()=>['home','song'].map(id=>document.getElementById(id)).filter(e=>e&&getComputedStyle(e).display!=='none');
  // one side of the curved rift as a clip polygon: the arc, then either far outside it or its centre
  function poly(side){const x=L.x,y=L.y,dx=L.z,dy=L.w,nx=-dy,ny=dx,Rc=C.w,cx=x+nx*Rc,cy=y+ny*Rc,pts=[];
    for(let i=0;i<=48;i++){const a=-1.3+2.6*i/48,ux=-nx*Math.cos(a)+dx*Math.sin(a),uy=-ny*Math.cos(a)+dy*Math.sin(a);pts.push([cx+ux*Rc,cy+uy*Rc,ux,uy]);}
    const out=side<0?pts.map(p=>[p[0],p[1]]).concat(pts.slice().reverse().map(p=>[p[0]+p[2]*6000,p[1]+p[3]*6000])):pts.map(p=>[p[0],p[1]]).concat([[cx,cy]]);
    return 'polygon('+out.map(q=>q[0].toFixed(0)+'px '+q[1].toFixed(0)+'px').join(',')+')';}
  function split(g){const els=parts();
    if(g<=0){if(clones){clones.forEach(c=>c.remove());clones=rects=null;els.forEach(e=>{e.style.clipPath='';e.style.translate='';});}return;}
    if(!clones){rects=els.map(e=>e.getBoundingClientRect());clones=els.map(e=>{const c=e.cloneNode(true);c.style.pointerEvents='none';c.setAttribute('aria-hidden','true');e.after(c);return c;});
      }
    const nx=-L.w,ny=L.z,ax=(nx+L.z*.45)*g,ay=(ny+L.w*.45)*g,r=el=>el.getBoundingClientRect();
    els.forEach((e,i)=>{const b=rects[i];e.style.clipPath=poly(-1).replace(/(-?\d+)px (-?\d+)px/g,(m,x,y)=>(+x-b.left)+'px '+(+y-b.top)+'px');e.style.translate=(-ax).toFixed(1)+'px '+(-ay).toFixed(1)+'px';
      const c=clones[i];c.style.clipPath=poly(1).replace(/(-?\d+)px (-?\d+)px/g,(m,x,y)=>(+x-b.left)+'px '+(+y-b.top)+'px');c.style.translate=ax.toFixed(1)+'px '+ay.toFixed(1)+'px';});}
  function shock(p,amp){U.uShock.value.set(p.x,p.z,U.uTime.value,amp);}
  const D={vid,texReady:false,get ronA(){return mode==='film'&&t>=0?over(1-xf):1;},get hideRonin(){return mode==='film'&&t>=0&&xf>=1;},get plate(){return plates[fkey]||null;},get filmOn(){return mode==='film'&&t>=0;},get filmA(){return mode==='film'&&t>=0?fa:0;},get active(){return t>=0;},get dim(){return dim;},get flash(){return flash;},get age(){return age;},from:at,get struck(){return struck;},get hits(){return ci;},ready:true,camOff,get impact(){return impact;},zoom:0,look,L,S,C,
    start(){if(t>=0)return false;fkey=U.uDay.value>.02?'day':'dusk';film=plates[fkey]&&films[fkey]||null;mode=film?'film':'cut';filmDone=false;fa=0;shownFrames=0;xf=0;wait=0;ci=0;struck=false;ending=false;U.uBlast.value.forEach(b=>b.w=0);window.__fightClear=!!film;if(film){vid.src=film;vid.currentTime=0;}t=0;last=-1;line();S.set(0,0,0,0);C.x=C.y=C.z=0;return true;},
    tick(dt){ if(t<0){if(age>=0||calm||dim>.001)ease(dt);else U.uCalm.value=Math.max(0,U.uCalm.value-dt*.8);return 1;}
      if(stop>0){stop-=dt;impact=impT>=0?(mode==='film'?3:stop>.07?1:2):0;return 0;} impact=0;impT=-1;
      if(mode==='film'&&t>=1.35&&t<4.55){shown=false;
        // he folds his umbrella or stands up first, so he is in the pose the clip opens with; then one melts into the other
        const S=hill.ron.userData.S,set=S.umb<.02&&S.sit<.02||wait>3;
        // never get stuck: if no picture arrives in good time, skip the clip and send the sword home
        if(xf<=0&&!filmDone&&(wait+=dt)>7){filmDone=true;window.__fightClear=false;}
        if(set&&vid.paused&&!filmDone&&!ending)vid.play().catch(()=>{filmDone=true;window.__fightClear=false;});
        if(ending){xf=Math.max(0,xf-dt/.45);if(xf<=0){filmDone=true;window.__fightClear=false;}}else if(filmDone)xf=0;else if(shownFrames>=2&&D.texReady)xf=Math.min(1,xf+dt/.45);
        fa=over(xf);
        react(dt);shake*=Math.exp(-dt*9);camOff.set((Math.random()-.5)*shake,(Math.random()-.5)*shake,0);
        if(filmDone&&fa<=0){vid.pause();t=4.55;last=4.55-.001;}else{last=t;return 1;}}
      t+=dt;const ron=hill.ron;ron.updateMatrixWorld(true);ron.localToWorld(hand.set(.42,1.45,.30));
      if(t<.35){shown=true;me.position.copy(R).add(V(0,.10*EASE.io(t/.35),0));me.quaternion.copy(rest.q);}
      else if(t<1.35){const s=(t-.35)/1.0,e=EASE.io(s),c1=R.clone().lerp(hand,.2).add(V(0,3.2,0)),c2=R.clone().lerp(hand,.75).add(V(0,6.5,0));
        me.position.copy(bez(R,c1,c2,hand,e));me.quaternion.copy(rest.q).slerp(handQ,EASE.io(s)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),-PI*4*(1-Math.pow(1-s,1.6))*(1-s)));me.scale.setScalar(1+.3*e);}
      else if(t<4.55)shown=false;
      else if(t<5.65){shown=true;const s=(t-4.55)/1.1,e=EASE.io(s),c1=hand.clone().lerp(R,.25).add(V(0,7,0)),c2=hand.clone().lerp(R,.8).add(V(0,2.6,0));
        me.position.copy(bez(hand,c1,c2,R,e));me.quaternion.copy(handQ).slerp(rest.q,EASE.io(clamp(s*1.15-.1,0,1))).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),PI*4*(1-Math.pow(1-s,1.6))*(1-s)));me.scale.setScalar(1.3-.3*e);}
      else{const k=t-5.65;me.position.copy(R).add(V(0,-.07*Math.exp(-k*5)*Math.cos(k*11),0));me.quaternion.copy(rest.q);me.scale.setScalar(1);}
      if(mode==='film')ease(dt);else U.uCalm.value=t<T0-1.2?clamp((t-.8)/.8,0,1):Math.max(0,1-(t-(T0-1.2))*1.2);
      // darkness gathers, the crescent tears across in a blink, the rift opens, holds, and zips shut from both ends
      C.x=clamp((t-1.45)/.6,0,1)*(1-clamp((t-2.25)/.25,0,1));C.y=clamp((t-2.12)/.16,0,1);C.z=clamp((t-3.95)/.5,0,1);
      const draw=C.y,open=EASE.out(clamp((t-2.42)/.4,0,1))*(1-EASE.in(clamp((t-4.25)/.25,0,1)));
      S.set(t<2.12?0:Math.max(.3,1-(t-2.3)*.8)*(1-clamp((t-4.45)/.4,0,1))+(t>4.42&&t<4.56?1.2:0),open*22,clamp((t-2.42)/1.6,0,1)*(t<4.5?1:0),draw);
      if(mode==='film'){C.x=C.y=C.z=0;S.set(0,0,0,0);}else split(open*22);
      for(const [et,ev] of [[1.35,'arrive'],[2.05,'glint'],[2.2,'cut'],[4.5,'release'],[5.65,'home']])if(last<et&&t>=et&&!(mode==='film'&&(ev==='glint'||ev==='cut'))){
        if(ev==='arrive'){SZ.uSz.value=3;sparks(hand,14,1.2);}
        if(ev==='glint'){SZ.uSz.value=5;sparks(hand.clone().add(V(0,.4,0)),24,.6);}
        if(ev==='cut'){impT=t;impact=1;stop=.15;shake=.022;shock(ron.position,1.8);SZ.uSz.value=6;sparks(hand,40,2.2);}
        if(ev==='release'){SZ.uSz.value=3;sparks(hand,14,1);}
        if(ev==='home'){SZ.uSz.value=1;sparks(R.clone().add(V(0,-.02,0)),18,.7);shock(V(R.x,0,R.z),.7);if(mode==='film')ron.userData.bow();}}
      last=t;
      if(t>=T0){t=-1;split(0);S.set(0,0,0,0);C.x=C.y=C.z=0;shown=true;me.position.copy(R);me.quaternion.copy(rest.q);me.scale.setScalar(1);if(mode!=='film')U.uCalm.value=0;}
      shake*=Math.exp(-dt*9);camOff.set((Math.random()-.5)*shake,(Math.random()-.5)*shake,0);
      return 1;},
    world(dt){const gk=SZ.uSz.value;for(let i=0;i<NS;i++){if(aL[i]<=0)continue;aP[i*3]+=aV[i*3]*dt;aP[i*3+1]+=aV[i*3+1]*dt;aP[i*3+2]+=aV[i*3+2]*dt;aV[i*3+1]-=6.5*gk*.5*dt;aV[i*3]*=.985;aL[i]=Math.max(0,aL[i]-dt/life[i]);}
      sp.attributes.aP.needsUpdate=sp.attributes.aV.needsUpdate=sp.attributes.aL.needsUpdate=true;},
    hit(x,y,W,H){me.updateMatrixWorld(true);const a=V(0,PL,0).applyMatrix4(me.matrixWorld).project(cam),b=V(0,-BL*.92,0).applyMatrix4(me.matrixWorld).project(cam);
      const P=[(a.x+1)/2*W,(1-a.y)/2*H],B_=[(b.x+1)/2*W,(1-b.y)/2*H],dx=B_[0]-P[0],dy=B_[1]-P[1],l=Math.max(1,dx*dx+dy*dy),s=clamp(((x-P[0])*dx+(y-P[1])*dy)/l,0,1);return Math.hypot(x-P[0]-dx*s,y-P[1]-dy*s)<Math.max(22,H*.025);},
    me,get shown(){return shown;},seek(tt){if(t<0)D.start();t=Math.max(0,tt-1/60);last=t-.001;stop=0;D.tick(1/60);}};
  return D;
}
