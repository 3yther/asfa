import * as THREE from 'three'; import {mat,rng} from './common.js';
export function ground(){
  const g=new THREE.PlaneGeometry(220,84,150,90);g.rotateX(-Math.PI/2);g.translate(0,0,-34);
  const m=new THREE.Mesh(g,mat({vertexShader:`varying vec3 vW; void main(){ vec3 p=position; p.x+=floor(uCam.x/2.)*2.; p.y=terrain(p.xz)-.02; vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`varying vec3 vW; void main(){ float n=fbm(vW.xz*1.3); float g=gust(vW.xz); float d=length(vW-uCam);
    vec3 c=cMist*(.05+.1*n)+cGlow*(.05+.3*g)*smoothstep(10.,36.,d)*(.5+.6*n); gl_FragColor=vec4(applyMist(c,vW),1.); }`}));
  m.frustumCulled=false;return m;
}
function blades(N,W,z0,z1,bias,hMin,hMax,wid,seg,seed){
  const r=rng(seed),g=new THREE.InstancedBufferGeometry(),v=[],ix=[];
  for(let i=0;i<=seg;i++){const t=i/seg;v.push(-1,t,0,1,t,0);if(i<seg){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);
  const o=new Float32Array(N*4),q=new Float32Array(N*4);
  for(let i=0;i<N;i++){o.set([r()*W,z0+(z1-z0)*Math.pow(r(),bias),hMin+(hMax-hMin)*Math.pow(r(),1.5),r()*6.283],i*4);q.set([r(),r(),r(),wid*(.6+.7*r())],i*4);}
  g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.setAttribute('aQ',new THREE.InstancedBufferAttribute(q,4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,uniforms:{uW:{value:W}},
  vertexShader:`attribute vec4 aO,aQ; uniform float uW; varying vec3 vW; varying vec3 vI; varying float vS;
  void main(){ float t=position.y; float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y);
    float g=gust(b), clump=n2(b*.55+40.); float H=aO.z*(.62+.65*clump)*mix(1.,.6,smoothstep(-26.,-36.,aO.y));
    float dist=length(b-uCam.xz); float w=aQ.w*(1.+dist*.035)*(1.-pow(t,1.6));
    float lean=.22+.75*g+.2*sin(uTime*(2.6+aQ.x*1.4)+aO.w*.5+b.x*.9)*(0.3+g)+(aQ.y-.5)*.55;
    float a=lean*t; vec3 p=vec3(b.x,0.,b.y); float ca=cos(aO.w),sa=sin(aO.w);
    p.xz+=vec2(mix(ca,1.,.35),sa*.55)*position.x*w;
    p.x+=H*sin(a)*t; p.z+=H*(aQ.z-.5)*.5*t*t; p.y=terrain(b)+H*cos(a*.85)*t; vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*1.1; p.y-=pk*H*t*t*.42; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4;
    vW=p; vI=vec3(t,g,aQ.x); vS=position.x; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`varying vec3 vW,vI; varying float vS;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    float t=vI.x; vec3 base=cInk*.5; vec3 dry=mix(vec3(.20,.17,.105),vec3(.095,.145,.14),vI.z);
    vec3 c=mix(base,dry*uGreen,smoothstep(.05,.85,t)); c*=.55+.75*vI.y;
    c+=(cMoon*.34*back+cGlow*.1)*t*t*(.35+1.1*vI.y); c*=.82+.18*abs(vS); c=mix(c,(cGlow*.42+vec3(.10,.12,.13))*(.5+.8*vI.y),max(uFrost,uSnow*.8)*smoothstep(.35,1.,t)*(.45+.55*vI.z)); c*=1.-.22*uRain*(1.-t);
    gl_FragColor=vec4(applyMist(c,vW),1.); }`}));
  m.frustumCulled=false;return m;
}
// A susuki plume, drawn hair by hair.
function plumeTex(){
  const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d'),r=rng(99);x.lineCap='round';
  const sp=t=>[70+70*t*t,505-455*t];
  for(let k=0;k<19;k++){const t0=.12+.82*k/19,[bx,by]=sp(t0),side=k%2?1:-1,L=(150-70*t0)*(0.8+.4*r());
    for(let j=0;j<34;j++){const u=j/34,px=bx+side*18*Math.sin(u*2.2)+u*L*.5,py=by-L*.86*u+u*u*L*.42;
      for(let h=0;h<5;h++){const a=-1.15+r()*1.7,l=9+r()*17;x.strokeStyle=`rgba(255,255,255,${.22+.4*r()})`;x.lineWidth=.7+r()*1.1;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke();}}}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;
}
export function plumes(N,W,z0,z1,bias,seed){
  const r=rng(seed),g=new THREE.InstancedBufferGeometry(),v=[],ix=[],S=7;
  for(let i=0;i<=S;i++){v.push(-.5,i/S,0,.5,i/S,0);if(i<S){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);
  const o=new Float32Array(N*4),q=new Float32Array(N*2);const L=[];
  for(let i=0;i<N;i++)L.push([r()*W,z0+(z1-z0)*Math.pow(r(),bias),.95+.75*r(),r()*6.28]);
  L.sort((a,b)=>a[1]-b[1]);L.forEach((l,i)=>{o.set(l,i*4);q.set([r(),r()],i*2);});
  g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.setAttribute('aQ',new THREE.InstancedBufferAttribute(q,2));g.instanceCount=N;
  const mk=(stem)=>{const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,transparent:!stem,depthWrite:stem,uniforms:{uW:{value:W},uT:{value:stem?null:plumeTex()}},
  vertexShader:`attribute vec4 aO; attribute vec2 aQ; uniform float uW; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); float H=aO.z*mix(1.,.66,uLow)*mix(.8,1.1,n2(b*.4));
    ${stem?'float t=position.y*.74; float w=.007;':'float t=.62+position.y*.6; float w=.25*(.75+.6*aQ.x);'}
    float a=(.16+.62*g+.13*sin(uTime*2.3+aO.w*.6+b.x*.5)*(.4+g))*t*(1.+t*.35); vec3 p=vec3(b.x+H*t*sin(a),terrain(b)+H*t*cos(a),b.y);
    p.x+=position.x*w*cos(a); p.y-=position.x*w*sin(a); vec2 pd=b-uPtr.xy; float pk=uPtr.z*exp(-dot(pd,pd)/.9); p.xz+=normalize(pd+vec2(.0001))*pk*H*t*.8; p.y-=pk*H*t*t*.3; vec2 sd=b-uShock.xy; float st=uTime-uShock.z,sl=length(sd); float sk=uShock.w*step(0.,st)*exp(-st*1.5)*exp(-pow((sl-st*3.4)/.45,2.)); p.xz+=sd/max(sl,.001)*sk*H*t; p.y-=sk*H*t*t*.4; vUv=vec2(position.x+.5,position.y); vW=p; vG=g;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vG;
  void main(){ vec3 rd=normalize(vW-uCam); float back=pow(max(dot(rd,uMoon),0.),5.);
    ${stem?'vec3 c=cInk+vec3(.06,.05,.03); float al=1.;':`float al=texture2D(uT,vUv).a; if(al<.03) discard;
    float sh=texture2D(uT,vUv+vec2(.05,.035)).a; vec3 c=mix(vec3(.10,.095,.085),vec3(.36,.345,.31),vUv.y*.6+.4*vG)*(1.-.62*sh)+cMoon*back*(.95-.8*al*sh)*(.4+.55*vG); c=mix(c,vec3(.50,.54,.56)*(1.-.5*sh),max(uFrost,uSnow)*.55); al*=smoothstep(1.1,2.4,length(vW-uCam));`}
    gl_FragColor=vec4(applyMist(c,vW),al); }`}));m.frustumCulled=false;m.renderOrder=stem?0:3;return m;};
  const G=new THREE.Group();G.add(mk(true),mk(false));return G;
}
// Higanbana: red spider lilies, the one hot colour growing in the field.
function lilyTex(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),r=rng(321);x.lineCap='round';x.lineJoin='round';
  // seven florets in a ring, each with strap petals that curl right back and long whiskers sweeping up
  const X=256,Y=338;const petal=(a,L,curl,w,lit)=>{const P=[];for(let i=0;i<=22;i++){const t=i/22,an=a+curl*t*t*1.9,q=L*t;P.push([i?P[i-1][0]+Math.cos(an)*L/22:X+Math.cos(a)*9,i?P[i-1][1]+Math.sin(an)*L/22:Y+Math.sin(a)*7]);}
    for(let i=1;i<P.length;i++){const t=i/P.length,ww=w*Math.sin(Math.PI*Math.min(1,.16+t*.84))*(1+.22*Math.sin(t*21+a*9));const k=lit*(.55+.6*Math.sin(t*2.6));x.strokeStyle=`rgb(${Math.min(255,120+135*k)|0},${(8+46*k*k)|0},${(14+38*k*k)|0})`;x.lineWidth=Math.max(1.2,ww);x.beginPath();x.moveTo(...P[i-1]);x.lineTo(...P[i]);x.stroke();}
    x.strokeStyle=`rgba(255,${120*lit|0},${96*lit|0},.45)`;x.lineWidth=1;x.beginPath();P.forEach((p,i)=>i?x.lineTo(p[0]-1,p[1]-1.2):x.moveTo(...p));x.stroke();};
  const whisk=a=>{const L=172+r()*50,s=a<-Math.PI/2?-1:1;const ex=X+Math.cos(a)*L*1.05,ey=Y+Math.sin(a)*L*.86-18,cx=X+Math.cos(a)*L*.95,cy=Y+Math.sin(a)*L*.25+12;x.strokeStyle='rgba(196,26,34,.92)';x.lineWidth=2.5;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(cx,cy,ex,ey);x.stroke();x.fillStyle='#5b1416';x.beginPath();x.ellipse(ex,ey,5.4,2.3,a+.9*s,0,7);x.fill();x.fillStyle='rgba(240,190,90,.8)';x.fillRect(ex-1,ey-1,2,2);};
  x.strokeStyle='#31402a';x.lineWidth=8;x.beginPath();x.moveTo(X,Y);x.lineTo(X+3,512);x.stroke();x.strokeStyle='rgba(130,150,96,.6)';x.lineWidth=2;x.beginPath();x.moveTo(X-2,Y);x.lineTo(X+1,512);x.stroke();
  for(let i=0;i<17;i++)whisk(-Math.PI*(.04+.92*(i+r()*.5)/17));
  for(let k=0;k<2;k++)for(let i=0;i<19;i++){const t=(i+.5+(r()-.5)*.6)/19,a=-Math.PI*(.02+.96*t),s=t<.5?1:-1;petal(a,(k?118:142)*(.82+.32*r()),s*(k?.62:.78)*(.7+.7*r())*(.55+.9*Math.abs(t-.5)*1.4),k?7.2:6,k?.6+.5*r():.25+.4*r());}
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;}
export function lilies(N,W,seed){
  const r=rng(seed),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3));g.setIndex([0,1,2,1,3,2]);
  const L=[],P=[];for(let i=0;i<16;i++)P.push([r()*W,4.0-13*Math.pow(r(),1.2)]);
  for(let i=0;i<N;i++){const p=P[i%16],a=r()*6.28,d=Math.sqrt(r())*1.5;L.push([p[0]+Math.cos(a)*d*1.5,Math.min(4.2,p[1]+Math.sin(a)*d*.8),.62+.3*r(),r()*6.28]);}
  L.sort((a,b)=>a[1]-b[1]);g.setAttribute('aO',new THREE.InstancedBufferAttribute(new Float32Array(L.flat()),4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:{uW:{value:W},uT:{value:lilyTex()}},
  vertexShader:`attribute vec4 aO; uniform float uW; varying vec2 vUv; varying vec3 vW;
  void main(){ float x=mod(aO.x-uCam.x+uW*.5,uW)-uW*.5+uCam.x; vec2 b=vec2(x,aO.y); float g=gust(b); vec3 p=vec3(b.x+g*.24+.035*sin(uTime*3.+aO.w)*(.4+g),terrain(b)+aO.z,b.y);
   p.xy+=vec2(position.x*(fract(aO.w*7.)>.5?1.:-1.),position.y-.34)*(.36+.1*fract(aO.w*3.)); vUv=position.xy+vec2(.5,0.); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vUv); if(t.a<.05) discard;
   vec3 c=pow(t.rgb,vec3(2.2)); c*=mix(vec3(.80,.86,.9),vec3(1.12,1.0,.92),fract(vW.x*1.37+vW.z*.71)); float bk=pow(max(dot(normalize(vW-uCam),uMoon),0.),4.); c*=.16+.42*vUv.y*vUv.y+.5*bk*vUv.y; gl_FragColor=vec4(applyMist(c,vW),t.a); }`}));m.frustumCulled=false;m.renderOrder=2;return m;
}
// What the wind carries: maple leaves in autumn, cherry petals in spring, a few green leaves in summer.
export const SEASON={uPet:{value:0},uMuch:{value:1},cA:{value:new THREE.Color()},cB:{value:new THREE.Color()}};
export function leaves(N){
  const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.save();x.translate(64,70);x.beginPath();
  for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.74,L=[34,46,56,62,56,46,34][i];x.moveTo(0,0);x.quadraticCurveTo(Math.cos(a-.3)*L*.6,Math.sin(a-.3)*L*.6,Math.cos(a)*L,Math.sin(a)*L);x.quadraticCurveTo(Math.cos(a+.3)*L*.6,Math.sin(a+.3)*L*.6,0,0);}
  x.fill();x.fillRect(-1.5,0,3,44);x.restore();
  x.translate(192,64);x.beginPath();x.moveTo(0,50);x.bezierCurveTo(-46,22,-44,-34,-12,-50);x.lineTo(0,-36);x.lineTo(12,-50);x.bezierCurveTo(44,-34,46,22,0,50);x.fill();
  const r=rng(5),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);
  const o=new Float32Array(N*4);for(let i=0;i<N*4;i++)o[i]=r();g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:{uT:{value:new THREE.CanvasTexture(c)},...SEASON},
  vertexShader:`attribute vec4 aO; uniform float uPet,uMuch; varying vec2 vUv; varying vec3 vW; varying float vL,vR;
  void main(){ float sp=mix(1.5,.95,uPet)+aO.w*mix(2.1,1.3,uPet); float W=18.; float t=uTime*sp+aO.x*W; vec3 o; o.x=mod(t-uCam.x,W)-W*.5+uCam.x; o.z=uCam.z-1.9-aO.y*13.;
    o.y=.5+aO.z*3.8+.45*sin(t*.7+aO.y*20.)+.15*sin(t*1.9); float a=t*1.7+aO.z*9.,b=t*1.1+aO.x*9.;
    vec3 p=position*(.028+.024*aO.w)*mix(1.,.62,uPet)*step(fract(aO.x*7.31+aO.z*3.7),uMuch); p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy; vec3 q=vec3(p.x,p.y*cos(b),p.y*sin(b));
    vL=abs(cos(b)); vR=aO.w; vUv=vec2((position.x*.5+.5+step(.5,uPet))*.5,position.y*.5+.5); vW=o+q; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
  fragmentShader:`uniform sampler2D uT; uniform vec3 cA,cB; varying vec2 vUv; varying vec3 vW; varying float vL,vR; void main(){ float a=texture2D(uT,vUv).a; if(a<.1) discard;
    vec3 rd=normalize(vW-uCam); vec3 c=mix(cA,cB,vR)*(.45+.6*vL)*(1.+1.4*pow(max(dot(rd,uMoon),0.),8.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));
  m.frustumCulled=false;m.renderOrder=5;return m;
}
// The last cut bursts into petals: they pour off the hill, sweep past the viewer and settle in the grass.
export function burst(N=210){
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.translate(32,32);x.beginPath();x.moveTo(0,28);x.bezierCurveTo(-26,12,-24,-20,-6,-28);x.lineTo(0,-20);x.lineTo(6,-28);x.bezierCurveTo(24,-20,26,12,0,28);x.fill();
  const r=rng(83),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);
  const o=new Float32Array(N*4),q=new Float32Array(N*4);for(let i=0;i<N*4;i++){o[i]=r();q[i]=r();}g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.setAttribute('aQ',new THREE.InstancedBufferAttribute(q,4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:{uT:{value:new THREE.CanvasTexture(c)},uAge:{value:-1},uFrom:{value:new THREE.Vector3()}},
  vertexShader:`attribute vec4 aO,aQ; uniform float uAge; uniform vec3 uFrom; varying vec2 vUv; varying vec3 vW; varying float vL,vA;
  void main(){ float t=max(uAge-aQ.x*.55,0.); float e=1.-exp(-t*(.85+.7*aQ.y));
    vec3 a=uFrom+vec3((aO.x-.5)*2.2,(aO.y-.3)*2.4,0.), b=vec3(uCam.x+(aO.x-.5)*13.-2.2,.6+aO.y*3.6,uCam.z-3.-aO.z*aO.z*12.);
    vec3 o=mix(a,b,e); o.y+=1.5*sin(3.1416*e)*(.4+aQ.z); o.x+=1.15*t*e+.35*sin(t*2.1+aO.w*20.)*e; o.y+=.22*sin(t*2.7+aO.x*17.)*e-.22*t*e;
    float k=t*(3.2+3.*aQ.z)+aO.w*9.,l=t*2.3+aQ.w*9.; vec3 p=position*(.022+.024*aQ.w)*(1.+2.6*(1.-e)); p.xy=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xy;
    vL=abs(cos(l)); vA=step(0.,uAge)*smoothstep(0.,.25,t)*smoothstep(5.6,3.6,t); vUv=position.xy*.5+.5; vW=o+vec3(p.x,p.y*cos(l),p.y*sin(l)); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,
  fragmentShader:`uniform sampler2D uT; varying vec2 vUv; varying vec3 vW; varying float vL,vA; void main(){ float a=texture2D(uT,vUv).a*vA; if(a<.03) discard;
    vec3 c=mix(vec3(.10,.003,.005),vec3(.30,.014,.016),vL)*(1.+.9*pow(max(dot(normalize(vW-uCam),uMoon),0.),6.)); gl_FragColor=vec4(applyMist(c,vW),a); }`}));
  m.frustumCulled=false;m.renderOrder=6;m.visible=false;return m;
}
// Fireflies: each drifts on its own loop and glows in its own slow rhythm.
export function fireflies(N=90){
  const r=rng(61),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);const o=new Float32Array(N*4);for(let i=0;i<N*4;i++)o[i]=r();g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uAmt:{value:0}},
  vertexShader:`attribute vec4 aO; uniform float uAmt; varying vec2 vQ; varying float vB; void main(){ float t=uTime*(.16+.16*aO.w)+aO.x*40.; vec3 p; p.x=mod(aO.x*24.+1.3*sin(t)+.6*sin(t*2.3+aO.y*9.)-uCam.x,24.)-12.+uCam.x; p.z=uCam.z-2.4-aO.y*aO.y*17.+.8*cos(t*.8); p.y=terrain(p.xz)+.55+aO.z*1.25+.28*sin(t*1.7+aO.z*8.);
    float ph=fract(uTime*(.13+.09*aO.z)+aO.w); vB=smoothstep(0.,.10,ph)*smoothstep(.46,.12,ph)*uAmt; float s=.018+.10*vB; vQ=position.xy; vec4 v=viewMatrix*vec4(p,1.); v.xy+=position.xy*s; gl_Position=projectionMatrix*v; }`,
  fragmentShader:`varying vec2 vQ; varying float vB; void main(){ float d=length(vQ); if(d>1.) discard; float a=exp(-d*d*42.)*3.2+exp(-d*d*7.)*.26*(1.-d); gl_FragColor=vec4(vec3(.78,1.,.28)*a*vB,1.); }`}));
  m.frustumCulled=false;m.renderOrder=8;return m;
}
// Birds crossing the valley in a loose V, each beating slightly out of step and gliding now and then.
export function birds(N=11){
  const g=new THREE.InstancedBufferGeometry(),P=[],X=[],I=[];
  const strip=(s)=>{const b=P.length/3;[[0,.10,-.02],[0,-.16,0],[.30,.13,0],[.30,-.10,0],[.66,.05,0],[.66,-.09,0],[1.0,-.16,0]].forEach(q=>{P.push(q[0]*s,0,q[1]);X.push(q[0]);});[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(t=>I.push(...t.map(k=>b+k)));};strip(1);strip(-1);
  const b=P.length/3;[[0,0,.46],[-.045,0,.16],[.045,0,.16],[-.06,0,-.12],[.06,0,-.12],[-.07,0,-.36],[.07,0,-.36]].forEach(q=>{P.push(...q);X.push(0);});[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6]].forEach(t=>I.push(...t.map(k=>b+k)));
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aX',new THREE.Float32BufferAttribute(X,1));g.setIndex(I);const r=rng(17),o=new Float32Array(N*4);for(let i=0;i<N;i++){const k=Math.ceil(i/2),s=i%2?1:-1;o.set([-k*1.5+(r()-.5)*.6,(r()-.5)*.7-k*.10,s*k*1.15+(r()-.5)*.5,r()],i*4);}g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,uniforms:{uAt:{value:new THREE.Vector3()},uDir:{value:1},uSz:{value:1}},
  vertexShader:`attribute float aX; attribute vec4 aO; uniform vec3 uAt; uniform float uDir,uSz; varying vec3 vW; void main(){ float t=uTime*(6.4+aO.w*.9)+aO.w*20.; float gl=smoothstep(.25,.55,sin(uTime*.45+aO.w*9.+aO.x*.3)); float f=sin(t)*mix(.62,.06,gl)+.10; float f2=sin(t-.9)*mix(.75,.05,gl);
    vec3 p=position; float s=sign(p.x); p.y+=aX*f+max(aX-.3,0.)*f2*.8; p.x=s*abs(p.x)*(1.-.18*abs(f)); p.y+=-.10*sin(t)*(1.-gl);
    vec3 q=vec3(p.z*uDir,p.y,p.x); q.y+=.28*q.z; vec3 o=aO.xyz; o.x*=uDir; o.y+=.25*sin(uTime*.8+aO.w*12.); vec3 w=uAt+o+q*uSz; vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
  fragmentShader:`varying vec3 vW; void main(){ vec3 c=cInk*.7; vec3 m=applyMist(c,vW); gl_FragColor=vec4(mix(c*uAmb,m,.42),1.); }`}));
  m.frustumCulled=false;m.visible=false;return m;
}
// Low mist sheets sliding between the grass rows.
export function mist(){
  const G=new THREE.Group();[-5,-11,-19,-30].forEach((z,i)=>{const g=new THREE.PlaneGeometry(130,4.5+i*1.6);const m=new THREE.Mesh(g,mat({transparent:true,depthWrite:false,uniforms:{uZ:{value:z},uA:{value:[.26,.36,.46,.5][i]}},
  vertexShader:`uniform float uZ; varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=vec3(position.x+uCam.x,position.y+1.1+terrain(vec2(uCam.x,uZ)),uZ); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`uniform float uA,uZ; varying vec2 vUv; varying vec3 vW; void main(){ float n=fbm(vec2(vW.x*.13-uTime*.1+uZ,vW.y*.5+uTime*.02)); float a=smoothstep(.36,.75,n)*smoothstep(0.,.35,vUv.y)*smoothstep(1.,.45,vUv.y)*uA;
   gl_FragColor=vec4(mistCol(normalize(vW-uCam))*1.12,a); }`}));m.frustumCulled=false;m.renderOrder=1;G.add(m);});return G;
}
// Wisps: single brushed lines of wind that draw themselves across the air, some with a curl.
export function wisps(N=7){
  const S=220,g=new THREE.InstancedBufferGeometry(),v=[],ix=[];for(let i=0;i<=S;i++){v.push(i/S,-1,0,i/S,1,0);if(i<S){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}
  g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.setAttribute('aI',new THREE.InstancedBufferAttribute(new Float32Array([...Array(N).keys()]),1));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:`attribute float aI; varying float vA,vS; float hh(float q){ return fract(sin(q*91.7)*4758.5); }
  vec3 path(float u,vec4 r,float L){ float curl=step(.4,r.w)*(.24+.16*r.x); float f=6.2832*smoothstep(.44,.58,u); return vec3(u*L*.82+curl*sin(f), .34*sin(u*5.+r.x*6.28)+.13*sin(u*11.+r.y*9.)+curl*(1.-cos(f)), .5*sin(u*3.+r.z*6.)); }
  void main(){ float P=4.6+hh(aI)*2.4, q=uTime/P+hh(aI+7.), c=floor(q), h=fract(q)*1.55; vec4 r=vec4(hh(aI+c*3.1),hh(aI+c*5.3+1.),hh(aI+c*7.7+2.),hh(aI+c*2.9+4.));
    float u=position.x,L=7.+4.*r.y; vec3 o=vec3(uCam.x-8.5+r.x*8.,.95+r.y*2.1,uCam.z-5.4-r.z*6.);
    vec3 a=path(u,r,L),b=path(u+.003,r,L); vec2 t=normalize(b.xy-a.xy); float tail=smoothstep(h-.52,h-.06,u)*smoothstep(h,h-.03,u)*smoothstep(0.,.12,u)*smoothstep(1.,.85,u);
    vec3 p=o+a; p.xy+=vec2(-t.y,t.x)*position.y*(.003+.013*tail); vA=tail*tail*(.42+.3*r.w); vS=position.y; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`varying float vA,vS; void main(){ float a=vA*pow(max(1.-vS*vS,0.),1.5); if(a<.004) discard; gl_FragColor=vec4(mix(cGlow,cMoon,.7)*.95,a); }`}));
  m.frustumCulled=false;m.renderOrder=6;return m;
}
// Rain or snow in a box that travels with the camera.
export function weather(N=3400){
  const r=rng(77),g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);
  const o=new Float32Array(N*4);for(let i=0;i<N*4;i++)o[i]=r();g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,4));g.instanceCount=N;
  const m=new THREE.Mesh(g,mat({side:THREE.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:`attribute vec4 aO; varying float vA; varying vec2 vQ; void main(){ float amt=max(uRain,uSnow), s=step(uRain,uSnow); float on=step(aO.w,amt);
    float sp=mix(9.+3.*aO.x,.75+.5*aO.x,s); vec3 b; float fy=fract(aO.y-uTime*sp/7.); b.y=fy*7.-.4; float drift=mix(.22,.9,s)*(1.-fy)*7.;
    b.x=mod(aO.x*37.+drift+s*.5*sin(uTime*.9+aO.z*30.)-uCam.x,18.)-9.+uCam.x; b.z=uCam.z-.9-aO.z*aO.z*15.;
    vec2 q=mix(vec2(.0016+.0026*aO.z,.30+.30*aO.w),vec2(.022+.02*aO.x),s); vec3 p=b+vec3(position.x*q.x+(1.-s)*position.y*q.y*-.22, (position.y-s*.5)*q.y*(1.+s), 0.);
    vQ=vec2(position.x,position.y*2.-1.); vA=on*mix(.22+.36*aO.z,.85,s)*smoothstep(0.,.8,b.y-terrain(b.xz)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
  fragmentShader:`varying float vA; varying vec2 vQ; void main(){ float s=step(uRain,uSnow); float a=vA*mix(max(1.-abs(vQ.x),0.)*smoothstep(1.,.2,abs(vQ.y)),smoothstep(1.,.2,length(vQ)),s); if(a<.004) discard; gl_FragColor=vec4(cGlow*1.15+cMoon*.12+s*.22,a); }`}));
  m.frustumCulled=false;m.renderOrder=7;return m;
}
export {blades};
