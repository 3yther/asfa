// Easter egg: click the sword and it flies to the ronin on the hill, where a challenger leaps down from the torii to meet him.
// The ronin always wins, then sends the sword home.
// Built from what makes the great anime duels work: stillness before the storm, a handful of blurring exchanges,
// hit-stop on every clash, one black-and-white impact frame on the decisive cut, and a Hokusai ink wave.
import * as THREE from 'three';
import {U,mat,terrain} from './common.js';
import {katana} from './props.js';
import {loadCast,SCALE} from './cast.js';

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

export function createDuel(scene,cam,rest,hill){
  const T0=13.2,SC=.36*SCALE,me=new THREE.Group(),foe=new THREE.Group(),tipG=new THREE.Group();
  const mine=blade([1,1,1]),ch=blade([.52,.48,.58],0x3a1240),tip=blade([.52,.48,.58],0x3a1240);
  me.add(mine.k);foe.add(ch.k);tip.k.position.y=.963;tipG.add(tip.k);tip.set('uPiece',-1);tip.mats.forEach(([o,,lit])=>{if(!lit)o.visible=false;});
  me.position.copy(rest.p);me.quaternion.copy(rest.q);foe.visible=tipG.visible=false;foe.scale.setScalar(SC);tipG.scale.setScalar(SC);scene.add(me,foe,tipG);
  // the two swordsmen load in the background; until then a click on the sword does nothing
  let A=null,B=null,ready=false;
  setTimeout(()=>loadCast().then(c=>{A=c.A;B=c.B;scene.add(A.root,B.root);ready=true;}).catch(e=>console.warn('duel cast',e)),window.__test?0:2500);
  // toon lights for the characters only (everything else lights itself), tinted by the sky each frame
  const hemi=new THREE.HemisphereLight(0xffffff,0x445566,1.1),key=new THREE.DirectionalLight(0xffffff,1.7);key.position.set(-3,6,6);hemi.visible=key.visible=false;scene.add(hemi,key);
  const fog=new THREE.Fog(0x8fa3a6,10,120);
  const gy=(x,z)=>terrain(x,z)+.25,R=rest.p;
  let X0,Z0,look=V(),tipEnd=V(),cutAt=V();
  function plan(){const rp=hill.ron.position;X0=rp.x;Z0=rp.z;const tb=new THREE.Box3().setFromObject(hill.tor);const TX=hill.tor.position.x+.9,TZ=hill.tor.position.z,TOP=tb.max.y;
    const ya=-PI/2+.3,y0=PI+.38,yb=PI/2-.3,z=Z0;look.set(X0-2.0,gy(X0-2,Z0)+2.3,Z0);tipEnd.set(X0+2.6,0,Z0+.9);tipEnd.y=gy(tipEnd.x,tipEnd.z)+.55*SC;
    const k=(t,x,yaw,e,o={})=>Object.assign({t,x,z,y:gy(x,o.z??z),yaw,e},o);
    A.plan([[0,'idle',0,-1],[3.95,'block',0,null],[4.45,'impact',0,null],[5.35,'slash4',0,null],[7.15,'idle',0,-1],[7.8,'slide',0,null],[9.95,'idle',0,-1]],
      [k(0,X0,y0),k(.6,X0,y0),k(1.35,X0,ya,'out'),k(3.95,X0-.2,ya),k(4.45,X0-.2,ya),k(4.9,X0+.3,ya,'out'),k(5.5,X0+.3,ya),k(6.15,X0-.7,ya,'hard'),k(7.2,X0-.5,ya),k(8.35,X0-.6,ya),k(9.1,X0-2.6,ya,'hard'),k(T0,X0-2.7,ya,'out')]);
    B.plan([[0,'crouch',.67,.67],[1.75,'jump',.1,null],[2.35,'crouch',.35,.67],[2.75,'idle',0,-1],[3.3,'jumpattack',0,null],[5.5,'block2',0,null],[6.2,'impact2',0,null],[7.4,'idle',0,-1],[8.0,'slash5',0,null],[9.15,'death',1.3,null]],
      [k(0,TX,yb+.25,'lin',{z:TZ,y:TOP}),k(1.8,TX,yb+.25,'lin',{z:TZ,y:TOP}),k(2.35,X0-5.0,yb,'lin',{arc:2.6}),k(3.3,X0-5.0,yb),k(3.8,X0-4.6,yb),k(4.4,X0-3.6,yb,'out'),k(5.5,X0-3.7,yb),
       k(6.3,X0-4.4,yb,'out'),k(7.5,X0-4.4,yb),k(8.35,X0-4.2,yb),k(9.1,X0+.9,yb,'hard',{z:Z0+.9}),k(10.5,X0+1.0,yb,'lin',{z:Z0+.9}),k(12.4,X0+1.0,yb,'lin',{z:Z0+.9,y:gy(X0+1,Z0+.9)-.6}),k(T0,X0+1.0,yb,'lin',{z:Z0+.9,y:gy(X0+1,Z0+.9)-3})]);}
  // where a fighter's hand puts the sword
  const FIX=new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI/2,0,0)),gp=V(),gq=new THREE.Quaternion(),gs=V();
  function held(F,g,sc){F.hand.updateWorldMatrix(true,false);F.hand.matrixWorld.decompose(gp,gq,gs);g.quaternion.copy(gq).multiply(FIX);g.position.copy(gp);g.scale.setScalar(sc);}
  // ── effects ──
  const fx=new THREE.Group();scene.add(fx);
  // light streaks behind each blade
  function trail(col,N=18){const P=new Float32Array(N*2*3),A=new Float32Array(N*2),I=[];for(let i=0;i<N;i++){A[i*2]=A[i*2+1]=i/(N-1);if(i<N-1){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aA',new THREE.BufferAttribute(A,1));g.setIndex(I);
    const m=new THREE.Mesh(g,mat({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{uK:{value:0},uC:{value:new THREE.Color(...col)}},
      vertexShader:`attribute float aA; varying float vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader:`uniform float uK; uniform vec3 uC; varying float vA; void main(){ float a=pow(1.-vA,2.6)*uK*.55; gl_FragColor=vec4((cMoon*.7+uC)*a*mix(vec3(1.),uAmb,.4),1.); }`}));
    m.frustumCulled=false;m.renderOrder=9;fx.add(m);const H=[];
    return {m,push(a,b,speed){H.unshift([a.clone(),b.clone()]);if(H.length>N)H.length=N;for(let i=0;i<N;i++){const h=H[Math.min(i,H.length-1)];P.set(h[0].toArray(),i*6);P.set(h[1].toArray(),i*6+3);}
      g.attributes.position.needsUpdate=true;m.material.uniforms.uK.value+=((clamp((speed-1.2)/5,0,1))*.9-m.material.uniforms.uK.value)*.5;},clear(){H.length=0;m.material.uniforms.uK.value=0;}};}
  const trM=trail([.9,.95,1]),trC=trail([.7,.35,.9]);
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
  // the ink wave of the decisive cut, in the manner of Hokusai
  const wg=new THREE.PlaneGeometry(1,1,120,14),WU={uRev:{value:0},uOut:{value:0},uS:{value:2.4},uC:{value:V()}};
  const wave=new THREE.Mesh(wg,mat({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:WU,
    vertexShader:`uniform vec3 uC; uniform float uS; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv+.5; float u=vUv.x,v=vUv.y; float a=radians(mix(48.,222.,u)); float r=mix(.55,1.18,v)*(1.+.06*sin(u*11.)+.05*v*sin(u*23.+v*4.));
      vec3 p=uC+uS*vec3(cos(a)*r,sin(a)*r*.92,-.18*sin(u*3.1416)+.06*v); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader:`uniform float uRev,uOut; varying vec2 vUv; varying vec3 vW; void main(){ float u=vUv.x,v=vUv.y,s=uRev-u; if(s<0.||s>.95) discard;
      float edge=.62+.33*smoothstep(0.,.3,s)-.18*smoothstep(.45,.95,s)+.06*sin(u*40.+s*6.); if(v>edge) discard;
      float claw=n2(vec2(u*120.,3.)); if(v>edge-.07*claw*claw-.015) { if(n2(vec2(u*260.,v*30.))<.45) discard; }
      float lines=smoothstep(.86,.95,abs(fract(v*7.-s*3.2+n2(vec2(u*14.,v*3.))*.8)-.5)*2.);
      vec3 deep=vec3(.006,.022,.07),mid=vec3(.025,.08,.20),foam=vec3(.80,.80,.74);
      vec3 c=mix(deep,mid,smoothstep(.1,.8,v/edge)); c=mix(c,foam*.7,lines*.8*smoothstep(.25,.7,v/edge)); c=mix(c,foam,smoothstep(edge-.12,edge-.05,v));
      float a=smoothstep(0.,.03,s)*smoothstep(.95,.5,s)*.94; if(n2(vUv*vec2(70.,11.))<uOut) discard; c*=mix(vec3(1.),uAmb,.5); gl_FragColor=vec4(c+cMoon*.02,a); }`}));
  wave.frustumCulled=false;wave.renderOrder=8;wave.visible=false;fx.add(wave);
  // ── running ──
  let t=-1,stop=0,shake=0,last=-1,impact=0,impT=-1,zoom=0;const camOff=V(0,0,0),pt=V(),pb=V(),mt=V(),mb=V(),lastS=V(),lastC=V(),tmp=new THREE.Group();
  const ends=(g,a,b)=>{a.set(0,0,0).applyMatrix4(g.matrixWorld);b.set(0,-BL,0).applyMatrix4(g.matrixWorld);};
  function closest(a0,a1,b0,b1){const u=a1.clone().sub(a0),v=b1.clone().sub(b0),w=a0.clone().sub(b0),A_=u.dot(u),B_=u.dot(v),Cc=v.dot(v),D_=u.dot(w),E_=v.dot(w),den=A_*Cc-B_*B_;let s=den>1e-6?clamp((B_*E_-Cc*D_)/den,0,1):0,q=clamp((B_*s+E_)/Cc,0,1);s=clamp((B_*q-D_)/A_,0,1);return a0.clone().addScaledVector(u,s).add(b0.clone().addScaledVector(v,q)).multiplyScalar(.5);}
  function shock(p,amp){U.uShock.value.set(p.x,p.z,U.uTime.value,amp);}
  const events=[[1.6,'catch'],[2.35,'land'],[4.4,'clash'],[6.15,'clash'],[9.05,'cut'],[9.45,'snap'],[9.9,'stick'],[10.6,'fall'],[12.4,'home']];
  function fly(t0,t1,from,fromQ,fromS,to,toQ,toS,out){const s=clamp((t-t0)/(t1-t0),0,1),e=EASE.io(s),up=V(0,1,0);
    const c1=from.clone().lerp(to,.2).addScaledVector(up,out?3.2:7),c2=from.clone().lerp(to,.75).addScaledVector(up,out?6.5:2.6);
    me.position.copy(bez(from,c1,c2,to,e));me.quaternion.copy(fromQ).slerp(toQ,EASE.io(clamp(s*1.15-.1,0,1))).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),(out?-1:1)*PI*4*(1-Math.pow(1-s,1.6))*(1-s)));me.scale.setScalar(fromS+(toS-fromS)*e);}
  function show(on){A.root.visible=B.root.visible=foe.visible=hemi.visible=key.visible=on;hill.ron.visible=!on;scene.fog=on?fog:null;}
  const D={get active(){return t>=0;},get ready(){return ready;},camOff,get impact(){return impact;},get zoom(){return zoom;},look,
    start(){if(t>=0||!ready)return false;plan();t=0;last=-1;show(true);tipG.visible=false;ch.set('uPiece',0);ch.set('uFade',0);tip.set('uFade',0);trM.clear();trC.clear();wave.visible=false;WU.uOut.value=0;return true;},
    tick(dt){ if(t<0){U.uCalm.value=Math.max(0,U.uCalm.value-dt*.8);return 1;}
      if(stop>0){stop-=dt;impact=impT>=0?(t-impT<.01&&stop>.07?1:2):0;return 0;} impact=0;impT=-1;
      t+=dt;A.update(t,dt);B.update(t,dt);
      // the toon lights follow the sky: moonlit at night, warm at dusk
      key.color.copy(U.cMoon.value).lerp(U.cGlow.value,.35).multiply(U.uAmb.value);hemi.color.copy(U.cGlow.value).multiply(U.uAmb.value);hemi.groundColor.copy(U.cMist.value).multiplyScalar(.6);
      fog.color.copy(U.cMist.value).multiplyScalar(.62).lerp(U.cGlow.value,.45);
      held(B,foe,SC);
      if(t<.35){me.position.copy(R).add(V((Math.random()-.5)*.006*t/.35,.10*EASE.io(t/.35),0));me.quaternion.copy(rest.q);me.scale.setScalar(1);}
      else if(t<1.6){held(A,tmp,SC);fly(.35,1.6,R,rest.q,1,tmp.position,tmp.quaternion,SC,true);}
      else if(t<11.2)held(A,me,SC);
      else if(t<12.4){held(A,tmp,SC);fly(11.2,12.4,tmp.position.clone(),tmp.quaternion.clone(),SC,R,rest.q,1,false);}
      else{const k=t-12.4;me.position.copy(R).add(V(0,-.07*Math.exp(-k*5)*Math.cos(k*11),0));me.quaternion.copy(rest.q);me.scale.setScalar(1);}
      zoom=t<.45?0:t<11.3?EASE.io(clamp((t-.45)/1.35,0,1)):1-EASE.io(clamp((t-11.3)/1.3,0,1));
      U.uCalm.value=t<T0-1.3?clamp(t/.8,0,1):Math.max(0,1-(t-(T0-1.3))*1.2);
      me.updateMatrixWorld(true);foe.updateMatrixWorld(true);
      for(const [et,ev] of events)if(last<et&&t>=et){ends(me,mt,mb);ends(foe,pt,pb);const hit=closest(mt,mb,pt,pb);
        if(ev==='catch'){SZ.uSz.value=4;sparks(mt.clone().lerp(mb,.1),16,1.4);}
        if(ev==='land'){SZ.uSz.value=5;const g=B.root.position.clone();sparks(g,26,1.6);shock(g,1.2);shake=.006;}
        if(ev==='clash'){SZ.uSz.value=5;sparks(hit,40,2.4);shock(V(hit.x,0,hit.z),.9);shake=.008;stop=.07;}
        if(ev==='cut'){SZ.uSz.value=6;cutAt.copy(A.root.position).lerp(B.root.position,.5);sparks(mt.clone().lerp(mb,.5),80,3);shock(cutAt,1.6);shake=.02;stop=.2;impT=t;impact=1;wave.visible=true;WU.uC.value.set(cutAt.x,cutAt.y+2.2,cutAt.z+.4);}
        if(ev==='snap'){ch.set('uPiece',1);tipG.visible=true;tipG.position.set(0,-.963,0).applyMatrix4(foe.matrixWorld);tipG.quaternion.copy(foe.quaternion);tipG.userData={p0:tipG.position.clone(),q0:tipG.quaternion.clone()};SZ.uSz.value=4;sparks(tipG.position,20,1.5);}
        if(ev==='stick'){SZ.uSz.value=4;sparks(tipEnd.clone().add(V(0,-.6*SC,0)),14,1);shock(tipEnd,.5);}
        if(ev==='fall'){shock(B.root.position,.6);}
        if(ev==='home'){SZ.uSz.value=1;sparks(R.clone().add(V(0,-.02,0)),18,.7);shock(V(R.x,0,R.z),.7);}}
      last=t;
      if(tipG.visible){const k=clamp((t-9.45)/.45,0,1),u=tipG.userData,end=Q(.3,.2,.1);
        tipG.position.copy(u.p0).lerp(tipEnd,EASE.in(k)).add(V(0,2.6*Math.sin(PI*k),0));tipG.quaternion.copy(u.q0).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),-9*k)).slerp(end,EASE.in(k));
        const f=clamp((t-11.6)/1.2,0,1);tip.set('uFade',f);}
      if(t>10.8){const f=clamp((t-10.8)/1.6,0,1);ch.set('uFade',f);}
      if(wave.visible){WU.uRev.value=clamp((t-8.9)/.18,0,1)+Math.max(0,t-9.08)*.18;WU.uOut.value=clamp((t-9.4)/.7,0,1);if(t>10.15)wave.visible=false;}
      ends(me,mt,mb);ends(foe,pt,pb);const vS=mb.distanceTo(lastS)/Math.max(dt,1e-3)/me.scale.x,vC=pb.distanceTo(lastC)/Math.max(dt,1e-3)/SC;lastS.copy(mb);lastC.copy(pb);
      trM.push(mt.clone().lerp(mb,.80),mb,t>.35&&t<12.4?vS:0);trC.push(pt.clone().lerp(pb,.80),pb,t>2.3&&t<9.45?vC:0);
      if(t>=T0){t=-1;show(false);tipG.visible=false;me.position.copy(R);me.quaternion.copy(rest.q);me.scale.setScalar(1);trM.clear();trC.clear();U.uCalm.value=0;zoom=0;}
      shake*=Math.exp(-dt*9);camOff.set((Math.random()-.5)*shake,(Math.random()-.5)*shake,0);
      return 1;},
    world(dt){const gk=SZ.uSz.value;for(let i=0;i<NS;i++){if(aL[i]<=0)continue;aP[i*3]+=aV[i*3]*dt;aP[i*3+1]+=aV[i*3+1]*dt;aP[i*3+2]+=aV[i*3+2]*dt;aV[i*3+1]-=6.5*gk*.5*dt;aV[i*3]*=.985;aL[i]=Math.max(0,aL[i]-dt/life[i]);}
      sp.attributes.aP.needsUpdate=sp.attributes.aV.needsUpdate=sp.attributes.aL.needsUpdate=true;},
    hit(x,y,W,H){me.updateMatrixWorld(true);const a=V(0,PL,0).applyMatrix4(me.matrixWorld).project(cam),b=V(0,-BL*.92,0).applyMatrix4(me.matrixWorld).project(cam);
      const P=[(a.x+1)/2*W,(1-a.y)/2*H],B_=[(b.x+1)/2*W,(1-b.y)/2*H],dx=B_[0]-P[0],dy=B_[1]-P[1],l=Math.max(1,dx*dx+dy*dy),s=clamp(((x-P[0])*dx+(y-P[1])*dy)/l,0,1);return Math.hypot(x-P[0]-dx*s,y-P[1]-dy*s)<Math.max(22,H*.025);},
    me,foe,get A(){return A;},get B(){return B;},
    seek(tt){if(t<0)D.start();t=Math.max(0,tt-1/60);last=t-.001;stop=0;D.tick(1/60);}};
  return D;
}
