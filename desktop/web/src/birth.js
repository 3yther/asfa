// The end both ways into ASFA share. Every spark is drawn into one point, there is a beat of dark, and it bursts open as
// ASFA's hive mind, settling on exactly the first frame Command draws (see mind.js), so the change of windows can't be seen.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { BACK } from './mind.js';
const clamp = v => Math.min(1, Math.max(0, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

export function createBirth(mind, hot) {
  const rt = new THREE.WebGLRenderTarget(4, 4, { samples: 4, depthBuffer: false }), cc = new THREE.Color();
  const U = { t: { value: rt.texture }, uBk: { value: 0 }, uG: { value: 0 }, uB: { value: 0 }, uAs: { value: 1 }, uHot: { value: hot } };
  const lay = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D t; uniform float uBk,uG,uB,uAs; uniform vec3 uHot; varying vec2 v; float hh(float x){ return fract(sin(x*127.1)*43758.5453); } float n1(float x){ float i=floor(x),f=fract(x); return mix(hh(i),hh(i+1.),f*f*(3.-2.*f)); }
    void main(){ vec2 p=(v*2.-1.)*vec2(uAs,1.)-vec2(0.,-.012); float r=length(p),a=atan(p.y,p.x),end=1.-smoothstep(.55,1.,uB); vec3 c=texture2D(t,v).rgb,o=vec3(0.);
      if(uB<=0.){ float g=pow(uG,4.),dim=1.-smoothstep(.965,1.,uG)*.75; o=(mix(uHot,vec3(1.,.93,.84),g)*(exp(-r*mix(9.,26.,g))*.9*g+exp(-r*r*mix(900.,5000.,uG))*2.2*smoothstep(.35,.9,uG)))*dim; o+=vec3(1.,.9,.8)*exp(-abs(p.y)*340.)*exp(-abs(p.x)*5.)*g*dim*.9; }
      else { float R=2.7*pow(uB,.62),w=mix(.035,.22,uB),d=(r-R)/w,ring=exp(-d*d)*(d>0.?1.:1.)+.35*exp(-max(-d,0.)*.9)*step(d,0.)*step(uB,.6); float sp=.45+1.1*n1(a*7.+4.)*n1(a*19.+9.); 
        o+=mix(vec3(1.,.95,.88),vec3(.30,.72,.85),smoothstep(.0,.35,uB))*ring*sp*exp(-uB*6.5)*1.15; // the front
        o+=vec3(1.,.96,.9)*(exp(-uB*26.)*.75+exp(-uB*7.)*exp(-r*mix(2.2,7.,uB))*1.5); // the light of it
        float ray=pow(n1(a*11.+1.7),5.)+.7*pow(n1(a*31.+8.),7.); o+=mix(vec3(1.,.86,.7),vec3(.56,.86,.94),smoothstep(0.,.3,uB))*ray*exp(-r*1.5)*smoothstep(0.,.12,r)*exp(-uB*8.)*2.2; 
        // where the front passes, the picture splits a little into its colours
        vec2 q=normalize(p+1e-4)*.012*exp(-d*d*.5)*end/vec2(uAs,1.); c=vec3(texture2D(t,v+q).r,c.g,texture2D(t,v-q).b); }
      gl_FragColor=vec4(c+o*end+uBk*vec3(${[16, 8, 0].map(b => ((BACK >> b & 255) / 255).toFixed(5)).join()}),uBk); }` }));
  // g and b run 0 to 1 one after the other; back is how much of what lies beneath has gone. seats(mind) says where the sparks start.
  function render(r, W, H, { g, b, back, t, seats }) {
    const q = r.getPixelRatio(), pw = Math.round(W * q), ph = Math.round(H * q); if (rt.width !== pw || rt.height !== ph) rt.setSize(pw, ph);
    const left = Math.pow(1 - b, 3); mind.frame(W, H, q, b > 0 ? -2.6 * left : 0, 5.2 * Math.pow(1 - b, 2.4)); if (b <= 0 && seats) seats();
    const u = mind.U; u.uG.value = g; u.uB.value = b; u.uTi.value = t; u.uGlow.value = sm(.05, .6, b); u.uHot.value.copy(hot); U.uBk.value = back; U.uG.value = g; U.uB.value = b; U.uAs.value = W / H;
    const auto = r.autoClear, ca = r.getClearAlpha(); r.getClearColor(cc); r.setClearColor(0, 0); r.setRenderTarget(rt); r.clear(); r.render(mind.scene, mind.cam); r.setClearColor(cc, ca); r.setRenderTarget(null); r.autoClear = false; lay.render(r); r.autoClear = auto;
  }
  return { render };
}
