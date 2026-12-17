import * as THREE from 'three'; import {mat,terrain,G as _g} from './common.js';
export const GENRE={Action:['#8f1216','#f1e6cf'],Adventure:['#1f4a3a','#f1e6cf'],Creative:['#e9dfc8','#17181a'],Puzzle:['#4a2350','#f3e3c6'],Racing:['#c46a12','#1a1410'],Sandbox:['#16384a','#f1e6cf'],Social:['#1a1817','#d8a650'],Sports:['#2b5f86','#f6eedb'],Strategy:['#5a3a1c','#f1e0bd'],Other:['#3c4448','#f1e6cf']};
export const X0=13,STEP=2.95,Z=.35;
const img=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
async function face(item,k){
  const W=512,H=1536,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),[bg,fg]=item.add?GENRE.Creative:GENRE[item.genre]||GENRE.Other;
  x.fillStyle=bg;x.fillRect(0,0,W,H);
  let s=k*77+9;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  x.globalAlpha=.06;for(let i=0;i<900;i++){x.fillStyle=r()>.5?'#000':'#fff';r()>.5?x.fillRect(0,r()*H,W,1):x.fillRect(r()*W,0,1,H);}x.globalAlpha=1;
  x.fillStyle=fg;x.globalAlpha=.92;x.fillRect(0,H-150,W,12);x.fillRect(0,H-122,W,5);
  if(!item.add){x.globalAlpha=.95;x.font='76px Yuji';x.textAlign='center';x.textBaseline='middle';x.fillText(item.genre,W/2,62);}
  x.beginPath();x.arc(W/2,300,176,0,7);x.lineWidth=13;x.strokeStyle=fg;x.setLineDash([]);x.stroke();x.globalAlpha=1;
  const ic=item.add?null:await img(item.icon);
  if(ic)x.drawImage(ic,W/2-128,300-128,256,256);
  else{x.fillStyle=fg;x.font='230px Yuji';x.textAlign='center';x.textBaseline='middle';x.fillText(item.add?'+':item.name[0],W/2,308);}
  x.save();x.translate(W/2,540);x.rotate(Math.PI/2);x.fillStyle=fg;x.textAlign='left';x.textBaseline='middle';
  let f=216;do{x.font=f+'px Yuji';f-=6;}while(x.measureText(item.name).width>830&&f>50);x.fillText(item.name,0,0);x.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
export async function makeBanners(items){
  const G=new THREE.Group();
  for(let k=0;k<items.length;k++){
    const g=new THREE.Group(),x=items[k].x,z=Z-(k%2)*.55,y=terrain(x,z);g.position.set(x-.62,y,z);g.rotation.z=(k%3-1)*.018;
    const pm=mat({vertexShader:`varying vec3 vN,vW; void main(){ vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader:`varying vec3 vN,vW; void main(){ float l=.25+.75*max(dot(normalize(vN),normalize(vec3(-.5,.3,.6))),0.); gl_FragColor=vec4(applyMist(vec3(.13,.09,.055)*l+cMoon*.03,vW),1.); }`});
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,3.75,10),pm);pole.position.y=1.8;const arm=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.16,8),pm);arm.rotation.z=Math.PI/2;arm.position.set(.54,3.56,0);
    const u={uT:{value:await face(items[k],k)},uS:{value:k*2.7},uHot:{value:0}};
    const geo=new THREE.PlaneGeometry(1.02,2.95,26,44);geo.translate(.54,-1.475,0);
    const cloth=new THREE.Mesh(geo,mat({uniforms:u,side:THREE.DoubleSide,
      vertexShader:`uniform float uS; varying vec2 vUv; varying vec3 vW,vN;
      vec3 f(vec2 q){ float s=q.x, d=-q.y/2.95; float g=.35+.65*gust((modelMatrix*vec4(0.,0.,0.,1.)).xz); float a=d*(.3+.7*s)*g;
        float z=.17*a*sin(s*3.6-d*4.4-uTime*3.1+uS)+.06*a*sin(s*8.-d*9.-uTime*5.3+uS*2.)-.22*a*d; return vec3(q.x+.2*a*d*d,q.y+.1*a*d*s,z); }
      void main(){ vUv=uv; vec3 p=f(position.xy),dx=f(position.xy+vec2(.02,0.))-p,dy=f(position.xy+vec2(0.,.02))-p; vN=normalize(mat3(modelMatrix)*cross(dx,dy)); p.y+=3.54; vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader:`uniform sampler2D uT; uniform float uHot; varying vec2 vUv; varying vec3 vW,vN;
      void main(){ vec3 t=texture2D(uT,vUv).rgb; vec3 n=normalize(vN); if(n.z<0.)n=-n; float l=.2+.9*pow(max(dot(n,normalize(vec3(-.55,.25,.8))),0.),1.6);
        vec3 c=t*l*mix(.58,1.12,uHot)*vec3(1.,.97,.92)+t*cMoon*.1; gl_FragColor=vec4(applyMist(c,vW),1.); }`}));
    cloth.frustumCulled=false;g.add(pole,arm,cloth);
    const hit=new THREE.Mesh(new THREE.PlaneGeometry(1.2,3.2),new THREE.MeshBasicMaterial({visible:false}));hit.position.set(.54,2.05,.1);hit.userData.k=k;g.add(hit);
    g.userData={u,hit,target:0};G.add(g);
  }
  return G;
}
