import * as THREE from 'three';
const C = h => new THREE.Color(h);
export const MOON = new THREE.Vector3(0.118, 0.262, -1).normalize();
// One set of uniforms shared by every material, so wind, mist and light agree.
export const U = {
  uTime:{value:0}, uZoom:{value:0}, uCam:{value:new THREE.Vector3()}, uHillX:{value:5}, uLow:{value:0}, uRain:{value:0}, uSnow:{value:0}, uCloud:{value:0}, uSun:{value:0}, uDay:{value:0}, uWarm:{value:0}, uFrost:{value:0}, uHeat:{value:0}, uFlash:{value:0}, uLit:{value:1}, uPhase:{value:new THREE.Vector2(1,0)}, uGreen:{value:new THREE.Vector3(1,1,1)}, uPtr:{value:new THREE.Vector4(0,0,0,0)}, uShock:{value:new THREE.Vector4(0,0,-99,0)}, uCalm:{value:0}, uBlast:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,0,-99,0))}, uBlastOn:{value:0}, uSpark:{value:new THREE.Vector4(0,0,-40,0)}, cSpark:{value:new THREE.Color(1,.62,.3)}, uAmb:{value:new THREE.Color(1,1,1)}, cClk:{value:C(0x7f1219)}, uNoise:{value:null}, uMoon:{value:MOON},
  cMoon:{value:C(0xffe9c8)}, cGlow:{value:C(0x8fa3a6)}, cMist:{value:C(0x4b6068)}, cZen:{value:C(0x0b151c)}, cInk:{value:C(0x0d1519)},
};
export function noiseTex(){
  const n=256,d=new Uint8Array(n*n*4);let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<d.length;i++)d[i]=r()*255;
  const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t;
}
export const G = /* glsl */`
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
`;
export const terrain=(x,z,hx=U.uHillX.value)=>{const ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
  return .22*Math.sin(x*.35+1.3)*Math.cos(z*.3)+.1*Math.sin(x*.9+z*.7)+2.4*ss(-14,-62,z)+4.3*Math.exp(-((x-hx)**2/190+(z+42)**2/150));};
export function mat(o){ const tr=!!o.transparent,add=o.blending===THREE.AdditiveBlending;
  const m=new THREE.ShaderMaterial({...o,uniforms:{...(o.uniforms||{})},vertexShader:G+o.vertexShader,fragmentShader:G+o.fragmentShader.replace(/}\s*$/,' vec4 q_=gl_FragColor; gl_FragColor=(q_.r>=0.&&q_.g>=0.&&q_.b>=0.&&q_.a>=0.)?min(q_,vec4(40.)):vec4(0.);'+(tr?'':' gl_FragColor.a=clamp(35./(700.-gl_FragCoord.z*699.95)/60.,0.,1.);')+' }')});
  // see-through things leave the recorded distance alone
  if(tr){m.blending=THREE.CustomBlending;m.blendSrc=THREE.SrcAlphaFactor;m.blendDst=add?THREE.OneFactor:THREE.OneMinusSrcAlphaFactor;m.blendSrcAlpha=THREE.ZeroFactor;m.blendDstAlpha=THREE.OneFactor;}
  Object.assign(m.uniforms,U); return m; }
export const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
