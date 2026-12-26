// One of the two ways into ASFA. A flurry of cuts, each faster than the last and each shoving the picture out of line; one
// beat drawn in ink; then the scene bursts, and behind it is a run of torii gates that lights itself ahead of you. The
// embers race you to the far end, fall into one point, and open as ASFA's hive mind (birth.js).
// It draws on a canvas of its own, only while it plays.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { torii } from './props.js';
import { WOOD, HONO } from './torii.js';
import { createBirth } from './birth.js';

// in seconds; `fade` is where the way ends for ASFA's other pages, which have no hive mind to become
export const T = { cuts: [.08, .28, .385, .465, .53, .58, .62], ink: .68, hold: .70, fall: .80, out: 2.72, draw: 1.78, form: 2.80, burst: 2.88, arrive: 3.78, fade: 2.78 };
const GATES = 19, GAP = 6.5, FAR = 5.5 + (GATES - 1) * GAP + 9, clamp = v => Math.min(1, Math.max(0, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// How far down the path you are: a drift while the pieces hang in the air, then it takes hold.
const along = t => { const u = clamp((t - T.hold) / (T.out - T.hold)); return FAR * (.13 * u + .87 * Math.pow(u, 2.25)); };
export const PASSES = Array.from({ length: GATES }, (_, i) => { let a = T.hold, b = T.out; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; along(m) < 5.5 + i * GAP ? a = m : b = m; } return a; });   // when you go through each gate
const INK = 0x05080d, NOISE = `float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ return .5*n(p)+.25*n(p*2.03+7.)+.125*n(p*4.1+13.)+.0625*n(p*8.3+29.); }`;
let sd = 1; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

// Each cut is a line across the screen: a point it passes through, and its angle. In units of half the screen height.
function cuts(asp) {
  const base = [[-.1, .02, 21], [.35, .1, -38], [-.45, -.15, 64], [.1, -.35, 6], [-.2, .42, -17], [.75, -.1, 78], [.05, .05, -62]];
  return base.map(([x, y, d], i) => { const a = (d + (rnd() - .5) * 10) * Math.PI / 180; return { x: x * asp + (rnd() - .5) * .12, y: y + (rnd() - .5) * .1, a, dir: i % 2 ? -1 : 1, w: i === 0 ? 1 : .55 + rnd() * .35, t: T.cuts[i], slip: (i === 0 ? .085 : .03 + rnd() * .025) * (i % 2 ? -1 : 1) }; });
}
// Cut every piece along the line, remembering for each which side of which cut it fell on.
function split(polys, c, k) { const nx = -Math.sin(c.a), ny = Math.cos(c.a), out = [], d = p => (p[0] - c.x) * nx + (p[1] - c.y) * ny;
  for (const { p: P, s } of polys) { const A = [], B = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], u = d(p), v = d(q); (u >= 0 ? A : B).push(p); if (u * v < 0) { const t = u / (u - v), m = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; A.push(m); B.push(m); } });
    [A, B].forEach((Q, j) => { if (Q.length > 2) { const e = [...s]; e[k] = j ? -1 : 1; out.push({ p: Q, s: e }); } }); }
  return out; }

export function createGate({ mind }) {
  let r, cv, busy = false, warm = null, birth = null, rt = null, lens = null;
  function open() {
    if (r) return; cv = document.createElement('canvas'); cv.id = 'gate'; document.body.append(cv);
    r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); r.setClearColor(INK, 1); r.autoClear = false;
    warm = passage(); birth = createBirth(mind, new THREE.Vector3(1, .30, .08)); rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); lens = rush();
  }
  const S = { uT: { value: 0 }, uMap: { value: null }, uAsp: { value: 1 }, uFall: { value: 0 }, uInk: { value: 0 }, uPx: { value: 1 }, uShk: { value: new THREE.Vector4() }, uC: { value: Array.from({ length: 7 }, () => new THREE.Vector4()) }, uD: { value: Array.from({ length: 7 }, () => new THREE.Vector4()) } };

  // ---- the passage ----
  function passage() {
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .1, 170), V = { uT: S.uT, uZ: { value: 0 }, uPx: S.uPx, uDawn: { value: 0 }, uLit: { value: 0 }, uHono: { value: HONO } };
    const FOG = `uniform float uZ,uT,uDawn,uLit; ${NOISE}
      float lit(float k){ float a=uLit-k*13.; return smoothstep(0.,1.5,a)*(1.35+3.2*exp(-max(a,0.)*.10)); } // the lanterns catch one after another, running ahead of you, and flare as they do
      vec3 light(vec3 c,vec3 w,vec3 nn){ // a lantern hangs every second gate, on alternate sides
        float k=floor(-w.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9),v=s-w; float d2=dot(v,v),fl=(.86+.14*sin(uT*9.+k*4.))*lit(k); float lam=.35+.65*max(dot(nn,normalize(v)),0.);
        vec3 e=vec3(0.,2.6,-140.)-w; float back=pow(max(dot(nn,normalize(e)),0.),1.)*.5;
        return c*(vec3(.26,.33,.44)+vec3(1.9,.92,.42)*fl*lam*3.9/(1.+d2*.42)+vec3(.55,.85,1.)*back*(.5+uDawn)); }
      vec3 shine(vec3 w,vec3 nn,float gl){ vec3 e=normalize(cameraPosition-w),a=vec3(0.); float k0=floor(-w.z/13.+.5); for(int i=0;i<2;i++){ float k=k0+float(i)*sign(-w.z/13.+.5-k0-.5); vec3 v=vec3(mod(k,2.)<.5?-1.75:1.75,2.9,-k*13.+.9)-w; float d2=dot(v,v); a+=lit(k)*vec3(1.,.62,.32)*pow(max(dot(nn,normalize(normalize(v)+e)),0.),12.+70.*gl)*gl*2.6/(1.+d2*.3); }
        return a+vec3(.35,.62,.8)*pow(max(1.-dot(nn,e),0.),4.)*gl*(.10+.5*uDawn); }
      vec3 fog(vec3 c,vec3 w){ float d=uZ-w.z,f=1.-exp(-pow(max(d,0.)*.0165,1.35)); vec3 m=mix(vec3(.03,.05,.072),mix(vec3(.16,.26,.31),vec3(.62,.24,.10),uDawn),smoothstep(40.,110.,d)*exp(-pow((w.y-2.6)*.2,2.)-pow(w.x*.22,2.))*(.55+uDawn*.6)); return mix(c,m,f); }`;
    const mat = (body, extra = {}) => new THREE.ShaderMaterial({ uniforms: V, side: THREE.DoubleSide, ...extra,
      vertexShader: 'varying vec3 vP,vW,vN; void main(){ vP=position; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vP,vW,vN; ${FOG} void main(){ vec3 nn=normalize(vN)*(gl_FrontFacing?1.:-1.); ${body} }` });
    const src = torii(), N = GATES, M = new THREE.Matrix4(), bodyG = src.children[0].geometry, ropeG = mergeGeometries(src.children.slice(1).map(m => { m.updateMatrix(); const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix); for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); return g; }));
    const inst = (g, m, n, f) => { const x = new THREE.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) x.setMatrixAt(i, f(i)); x.frustumCulled = false; scene.add(x); return x; };
    const at = i => M.makeScale(1 + .02 * Math.sin(i * 5), 1 + .03 * Math.sin(i * 3.1), 1.15).setPosition(.06 * Math.sin(i * 2.3), 0, -i * 6.5);
    const timber = new THREE.ShaderMaterial({ uniforms: V, vertexShader: 'attribute vec4 g; varying vec4 vG; varying vec3 vP,vW,vN; varying float vI; void main(){ vP=position; vG=vec4(g.xy,g.z+instanceMatrix[3].z*.37,g.w); vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec4 vG; varying vec3 vP,vW,vN; ${FOG} ${WOOD} void main(){ float b,gl; vec3 c=timber(vG,vP,b,gl),nn=normalize(vN); nn=bump(nn,vW,b,.016*smoothstep(38.,6.,uZ-vW.z));
        float under=mix(.45,1.,smoothstep(0.,.5,abs(vP.y-5.36)+step(5.4,vP.y))); c*=mix(1.,under,step(4.9,vP.y)); vec3 o=light(c*1.05,vW,nn); float m=max(o.r,max(o.g,o.b))+1e-4,t=1.-exp(-m*1.5); o*=t/m; o=mix(o,vec3(dot(o,vec3(.4,.45,.15))),.10)+o.r*o.r*vec3(.0,.10,.035); gl_FragColor=vec4(fog(o*.94+shine(vW,nn,gl)*.8,vW),1.); }` });
    inst(bodyG, timber, N, at);
    inst(ropeG, mat('vec3 c=mix(vec3(.72,.62,.42),vec3(.80,.78,.72),step(.225,vP.z)); c*=.62+.55*fb(vP.xy*vec2(26.,9.)); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);'), 4, i => at(i * 5 + 2));
    // paper lanterns
    const lan = new THREE.SphereGeometry(.24, 40, 48); { const p = lan.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .24, k = Math.abs(y) > .86 ? .52 / Math.max(Math.sqrt(1 - y * y), .02) : 1 + .022 * Math.cos(y * 62); p.setXYZ(i, p.getX(i) * Math.min(k, 1.4), p.getY(i) * 1.4, p.getZ(i) * Math.min(k, 1.4)); } lan.computeVertexNormals(); }
    inst(lan, mat(`float y=vP.y/.336,k=floor(-vW.z/13.+.5),rib=.86+.14*cos(y*62.),face=abs(dot(nn,normalize(cameraPosition-vW))),fib=fb(vec2(atan(vP.x,vP.z)*9.,vP.y*60.)),fl=(.92+.08*sin(uT*9.+k*4.))*(.05+min(lit(k),2.4)); float core=exp(-pow((y+.18)*1.5,2.))*pow(face,1.3); vec3 c=mix(vec3(.92,.33,.09),vec3(1.7,1.12,.56),core)*rib*(.82+.36*fib)*fl; c=mix(c,vec3(.05,.035,.03)*(.6+face),step(.865,abs(y))); gl_FragColor=vec4(fog(c,vW),1.);`), Math.ceil(GATES / 2), i => M.identity().setPosition(i % 2 ? 1.75 : -1.75, 2.9, -i * 13 + .9));
    // wet stone path between dark grass
    inst(new THREE.PlaneGeometry(30, 190, 1, 1).rotateX(-Math.PI / 2), mat(`vec2 q=vW.xz*vec2(.95,.7); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float seam=smoothstep(.5,.44,max(f.x,f.y)),st=h(floor(q)),path=smoothstep(1.95,1.75,abs(vW.x)+.18*n(vW.xz*3.));
      vec3 stone=vec3(.25,.27,.3)*(.55+.6*st)*(.35+.65*seam)*(.7+.6*fb(vW.xz*6.)),grass=vec3(.028,.045,.04)*(.4+1.2*fb(vW.xz*vec2(5.,2.)));
      float k=floor(-vW.z/13.+.5); vec3 s=vec3(mod(k,2.)<.5?-1.75:1.75,0.,-k*13.+.9); float wet=exp(-pow((vW.x-s.x)*1.3,2.)-pow((vW.z-s.z)*.22,2.))*(.35+.65*fb(vW.xz*vec2(9.,2.)));
      vec3 c=light(mix(grass,stone,path),vW,vec3(0.,1.,0.))+vec3(1.,.42,.15)*wet*path*.5*lit(k); gl_FragColor=vec4(fog(c,vW),1.);`), 1, () => M.identity().setPosition(0, 0, -75));
    // cedar trunks standing back in the dark
    inst(new THREE.CylinderGeometry(.32, .48, 22, 9), mat('vec3 c=vec3(.05,.055,.06)*(.5+fb(vP.xy*vec2(9.,.6))); gl_FragColor=vec4(fog(light(c,vW,nn),vW),1.);'), 90, i => M.identity().setPosition((i % 2 ? 1 : -1) * (4.4 + rnd() * 9), 10.5, -rnd() * 165 + 4));
    // petals close by, sparks at the far end
    const pts = (n, f, frag, vert) => { const g = new THREE.BufferGeometry(), p = [], k = []; for (let i = 0; i < n; i++) { p.push(...f(i)); k.push(rnd()); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(k, 1));
      const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: V, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute float k; uniform float uT,uPx,uDawn; varying float vK,vA; void main(){ vK=k; vec3 q=position; ${vert} }`, fragmentShader: `uniform float uT; varying float vK,vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; ${frag} }` })); m.frustumCulled = false; scene.add(m); };
    pts(260, () => [(rnd() - .5) * 8, rnd() * 5.5, -rnd() * 118], 'float a=vK*20.+uT*5.; vec2 e=mat2(cos(a),-sin(a),sin(a),cos(a))*p; if(abs(e.y)>.42*(1.-e.x*e.x))discard; gl_FragColor=vec4(.85,.12,.08,vA*.8);',
      'q.y-=mod(uT*.7+k*5.,5.)-2.5; q.x+=sin(uT*1.6+k*30.)*.5; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(26.,uPx*62./-m.z); vA=smoothstep(.4,2.,-m.z)*exp(m.z*.03);');
    return { scene, cam, V };
  }

  // What speed does to the eye: the edges pull out into lines and split into their colours while the middle holds still.
  function rush() { return new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, uV: { value: 0 }, uT: S.uT, uAsp: S.uAsp, uDk: { value: 0 }, uHit: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D t; uniform float uV,uT,uAsp,uDk,uHit; varying vec2 v; ${NOISE} void main(){ vec2 p=v-.5; float r=length(p*vec2(uAsp,1.)),j=h(gl_FragCoord.xy+fract(uT)*91.),am=uV*.34*smoothstep(.02,.75,r)+uHit*.16; vec3 c=vec3(0.),ws=vec3(0.);
      for(int i=0;i<14;i++){ float x=(float(i)+j)/14.; vec3 w=vec3(1.5-x*1.1,1.,.45+x*1.1); c+=min(texture2D(t,.5+p*(1.-am*x)).rgb,vec3(3.))*w; ws+=w; } c/=ws;
      float a=atan(p.y,p.x*uAsp)*46.,ln=pow(n(vec2(a,uT*17.)),7.)*pow(n(vec2(a*.31+9.,log(r+.02)*3.+uT*(7.+16.*uV))),2.); c+=vec3(1.,.62,.34)*ln*smoothstep(.12,.8,r)*uV*1.6;
      c*=1.-(.30+.35*uV)*smoothstep(.35,1.15,r); c=c*(1.+.35*uHit); gl_FragColor=vec4(c*(1.-uDk),1.); }` })); }

  // ---- the pieces and the cuts ----
  function pieces(asp, list) {
    const e = 1.16, polys = list.reduce(split, [{ p: [[-asp * e, -e], [asp * e, -e], [asp * e, e], [-asp * e, e]], s: [0, 0, 0, 0, 0, 0, 0] }]), P = [], C = [], K = [], A = [], B = [];
    const put = (pts, cx, cy, k, sg, small) => { for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) { P.push(q[0], q[1], 0); C.push(cx, cy); K.push(...k); A.push(sg[0], sg[1], sg[2], sg[3]); B.push(sg[4], sg[5], sg[6], small); } };
    for (const { p, s } of polys) put(p, p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length, [rnd(), rnd(), rnd()], s, 0);
    for (let i = 0; i < 230; i++) { const c = list[i % 7], u = (rnd() * 2 - 1) * (asp + .3), x = c.x + Math.cos(c.a) * u + (rnd() - .5) * .1, y = c.y + Math.sin(c.a) * u + (rnd() - .5) * .1, z = .012 + Math.pow(rnd(), 3) * .06, a = rnd() * 6; if (Math.abs(x) > asp || Math.abs(y) > 1) continue; // splinters, thrown off the lines
      put([0, 2.1 + rnd(), 4.2 + rnd()].map(d => [x + Math.cos(a + d) * z * (.6 + rnd()), y + Math.sin(a + d) * z * (.6 + rnd())]), x, y, [rnd(), rnd(), rnd()], [0, 0, 0, 0, 0, 0, 0], 1); }
    const g = new THREE.BufferGeometry(), s = (n, v, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(v, k)); s('position', P, 3); s('c', C, 2); s('k', K, 3); s('sa', A, 4); s('sb', B, 4);
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: S, side: THREE.DoubleSide, depthTest: true, vertexShader: `attribute vec2 c; attribute vec3 k; attribute vec4 sa,sb; uniform float uFall,uAsp,uT; uniform vec4 uShk,uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
      mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),q=cos(t),o=1.-q; return mat3(o*a.x*a.x+q,o*a.x*a.y-a.z*s,o*a.z*a.x+a.y*s,o*a.x*a.y+a.z*s,o*a.y*a.y+q,o*a.y*a.z-a.x*s,o*a.z*a.x-a.y*s,o*a.y*a.z+a.x*s,o*a.z*a.z+q); }
      // every blade shoves its two halves apart along the line: at once, a little too far, and back
      vec2 shove(float s,vec4 a,vec4 d){ float t=uT-d.z-.052; if(t<0.)return vec2(0.); return s*.5*(a.zw*d.w*(1.-exp(-t*34.)*cos(t*46.))+vec2(-a.w,a.z)*.0035); }
      void main(){ vP=position.xy; vU=position.xy/vec2(uAsp,1.)*.5+.5; vS=sb.w; float t=uFall; vF=t;
        vec2 sl=shove(sa.x,uC[0],uD[0])+shove(sa.y,uC[1],uD[1])+shove(sa.z,uC[2],uD[2])+shove(sa.w,uC[3],uD[3])+shove(sb.x,uC[4],uD[4])+shove(sb.y,uC[5],uD[5])+shove(sb.z,uC[6],uD[6]);
        // it bursts, hangs, and then you are through it
        float hit=1.-exp(-t*15.),go=max(t-.26-.10*k.x,0.),e=.20*hit+.10*t+go*go*5.5; e*=1.+sb.w*(.5+1.6*k.z);
        mat3 R=rot(vec3(k.y-.5,k.z-.5,.3*(k.x-.5)),(.55*hit+t*1.1+go*go*5.)*(k.y>.5?1.:-1.)*(.5+k.x)*(1.+2.5*sb.w)*step(.0001,t)); vec3 n=R*vec3(0.,0.,1.); vL=.62+.38*abs(n.z)+1.1*pow(max(0.,1.-abs(n.z+.25*n.x)),4.)+hit*.25*pow(max(dot(n,normalize(vec3(.3,.5,.8))),0.),24.);
        vec3 q=R*vec3(position.xy-c,0.)*(1.-sb.w*step(t,.0001))+vec3(c+sl,0.); vec2 o=c+vec2(.02,.01); q.xy+=normalize(o)*e*(.35+1.1*k.z)+o*e*.9; q.y-=go*go*.8; q.z+=e*(1.3+3.*k.x)+sb.w*e*.8;
        float a=uShk.z; q.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xy*uShk.w+uShk.xy; gl_Position=vec4(q.x/uAsp,q.y,-q.z*.05,1.-q.z*.17); }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uAsp,uInk,uFall,uT; uniform vec4 uC[7],uD[7]; varying vec2 vU,vP; varying float vL,vF,vS;
        void main(){ vec3 c=texture2D(uMap,vU).rgb; float g=dot(c,vec3(.3,.59,.11)),hot=0.,red=0.;
          for(int i=0;i<7;i++){ float t=uT-uD[i].z; if(t<0.)continue; vec2 d=vP-uC[i].xy; float y=abs(dot(d,vec2(-uC[i].w,uC[i].z))),x=dot(d,uC[i].zw)*sign(uD[i].w); if(x>-uAsp-.6+t*70.)continue; float q=exp(-t*3.2); hot+=exp(-y*mix(900.,340.,q))*(.35+q*1.6); red+=exp(-y*mix(90.,26.,q))*q*.55; }
          c*=mix(1.,.72,clamp(uT*6.,0.,1.)); vec3 k=vec3(smoothstep(.16,.30,g)); // held darker than the desktop, so the steel can shine
          if(uInk>2.5) c=mix(vec3(.02,.0,.004),vec3(.86,.05,.035),1.-k.x)+vec3(1.,.9,.8)*clamp(hot,0.,1.); else if(uInk>1.5) c=mix(vec3(.012,.014,.02),vec3(.94,.92,.87),max(1.-k.x,clamp(hot*1.5,0.,1.))); else if(uInk>.5) c=mix(mix(vec3(.012,.014,.02),vec3(.94,.92,.87),k.x),vec3(.86,.05,.035),clamp(hot*1.6,0.,1.));
          else { float f=exp(-uFall*2.2); c=c*vL+(vec3(1.,.93,.84)*hot+vec3(1.,.16,.05)*red)*f+vS*vec3(.9,.35,.14)*f*.5; }
          gl_FragColor=vec4(c,1.); }` }));
    m.frustumCulled = false; return m;
  }
  // The blade itself: a razor of light that crosses the screen in a few hundredths of a second, with a spray of sparks behind it.
  const SHOVE = 'uniform vec4 uShk; vec2 shk(vec2 q){ float a=uShk.z; return mat2(cos(a),sin(a),-sin(a),cos(a))*q*uShk.w+uShk.xy; }';
  function strokes(asp, list) {
    const P = [], A = [], B = []; list.forEach((c, i) => { const L = asp * .95 + .5, w = .20 * c.w, dx = Math.cos(c.a), dy = Math.sin(c.a); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { P.push(c.x + dx * L * u - dy * w * v, c.y + dy * L * u + dx * w * v, 0); A.push(u * c.dir, v); B.push(c.t, i * 7.7, L / w, c.w); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(A, 2)); g.setAttribute('b', new THREE.Float32BufferAttribute(B, 4));
    const add = { uniforms: S, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...add, vertexShader: `attribute vec2 a; attribute vec4 b; uniform float uAsp; varying vec2 vA; varying vec4 vB; ${SHOVE} void main(){ vA=a; vB=b; vec2 q=shk(position.xy); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); }`,
      fragmentShader: `uniform float uT,uFall; varying vec2 vA; varying vec4 vB; ${NOISE} void main(){ float t=uT-vB.x; if(t<0.||t>.24)discard; float x=vA.x*.5+.5,head=t/.05,tr=head-x; if(tr<0.)discard; float y=vA.y+.12*sin(x*3.1416)-.06;
        float lens=pow(max(sin(3.1416*pow(clamp(x,0.,1.),.8)),0.),.8)*mix(smoothstep(0.,.55,tr),1.,smoothstep(1.,1.6,head)),die=exp(-max(t-.04,0.)*19.),thin=.25+.75*die; float hair=fb(vec2(x*vB.z*.05+vB.y,y*34.)),core=exp(-pow(abs(y)/max(lens*.058*thin,.003),1.5)),halo=exp(-abs(y)*11./max(lens,.05))*.55,tip=exp(-tr*tr*260.)*exp(-y*y*900.)*step(head,1.2)*1.6;
        float brs=smoothstep(.52,.62,hair)*exp(-abs(y)*5.)*lens*step(y*(mod(vB.y,2.)<1.?1.:-1.),.12); vec3 c=vec3(1.,.97,.92)*(core*2.+tip)+vec3(1.,.10,.05)*(halo+brs*.9); gl_FragColor=vec4(c*die,1.); }` }));
    const n = 7 * 46, q = [], v = [], z = []; for (let i = 0; i < n; i++) { const c = list[i % 7], u = rnd() * 2 - 1, L = asp * .95 + .5, dx = Math.cos(c.a), dy = Math.sin(c.a), f = c.dir * (.5 + rnd() * 2.4), o = (rnd() - .5) * 1.5; q.push(c.x + dx * L * u, c.y + dy * L * u, 0); v.push(dx * f - dy * o, dy * f + dx * o); z.push(c.t + .05 * (u * c.dir * .5 + .5), rnd()); }
    const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); e.setAttribute('v', new THREE.Float32BufferAttribute(v, 2)); e.setAttribute('z', new THREE.Float32BufferAttribute(z, 2));
    const sp = new THREE.Points(e, new THREE.ShaderMaterial({ ...add, vertexShader: `attribute vec2 v,z; uniform float uT,uAsp,uPx; varying float vA,vH; ${SHOVE} void main(){ float t=uT-z.x,l=.16+.4*z.y; vA=t<0.||t>l?0.:1.-t/l; vH=vA; vec2 q=position.xy+v*(1.-exp(-t*7.))*.17; q.y-=t*t*1.1; q=shk(q); gl_Position=vec4(q.x/uAsp,q.y,0.,1.); gl_PointSize=vA<=0.?0.:uPx*(3.+9.*z.y*z.y*z.y+4.*vA); }`,
      fragmentShader: 'varying float vA,vH; void main(){ if(vA<=0.)discard; vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); gl_FragColor=vec4(mix(vec3(1.,.22,.06),vec3(1.,.9,.75),vH*vH)*(exp(-r*7.)*1.7)*vA,1.); }' }));
    m.frustumCulled = sp.frustumCulled = false; m.renderOrder = 5; sp.renderOrder = 6; const all = new THREE.Group(); all.add(m, sp); return all;
  }
  function lines(list) { list.forEach((c, i) => { S.uC.value[i].set(c.x, c.y, Math.cos(c.a), Math.sin(c.a)); S.uD.value[i].set(0, 0, c.t, c.slip); }); }

  // Where the embers are when they start to be drawn in: all round the edges, streaming the way you are going.
  function seats() { const a = mind.from.array, s = mind.scene.children[0].children[1].geometry.attributes.seed.array, w = S.uAsp.value; for (let i = 0; i < s.length; i++) { const q = s[i] * 977.3 % 1, d = s[i] * 6283.1 % 6.2832, R = 2.2 + 3.4 * Math.sqrt(q); a[i * 3] = Math.cos(d) * R * Math.max(1, w * .75); a[i * 3 + 1] = Math.sin(d) * R; a[i * 3 + 2] = 3 * (q - .5); } mind.from.needsUpdate = true; }

  // Get the shaders ready while the menu is open, so the first cut doesn't stutter.
  function prepare() { open(); size(); if (busy) return; sd = 7; const l = cuts(S.uAsp.value); lines(l); const f = new THREE.Scene(); f.add(pieces(S.uAsp.value, l), strokes(S.uAsp.value, l)); S.uMap.value = null; r.compile(f, new THREE.Camera()); keep = f;
    const was = run; run = { front: f, flat: new THREE.Camera(), home: true }; for (const t of [.4, 1.2, 2.5, 3.2]) { seek(t); draw(); } run = was; r.clear(); }
  function size() { const p = Math.min(devicePixelRatio || 1, innerWidth > 2000 ? 1 : 1.4); r.setPixelRatio(p); r.setSize(innerWidth, innerHeight, false); rt.setSize(Math.round(innerWidth * p), Math.round(innerHeight * p)); S.uAsp.value = innerWidth / innerHeight; S.uPx.value = p * innerHeight / 956; warm.cam.aspect = S.uAsp.value; warm.cam.updateProjectionMatrix(); }
  let run = null, keep = null; const laps = [];
  // home: the way ends as Command's hive mind. Anywhere else it ends in the dark.
  function start(img, done, home = true) {
    if (busy) return; busy = true; open(); size(); sd = (Math.random() * 1e9 | 0) + 1; cv.className = 'on'; S.uT.value = 0; S.uFall.value = 0; S.uInk.value = 0;
    const list = cuts(S.uAsp.value), front = new THREE.Scene(), flat = new THREE.Camera(); lines(list); front.add(pieces(S.uAsp.value, list), strokes(S.uAsp.value, list));
    const tex = new THREE.Texture(img); tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping; tex.needsUpdate = true; S.uMap.value = tex;
    run = { front, flat, tex, done, home, told: false };
  }
  const end = () => run.home ? T.arrive : T.fade;
  function seek(t) { if (!run) return; S.uT.value = t; const { V, cam } = warm, u = clamp((t - T.hold) / (T.out - T.hold)), w = Math.max(0, t - T.fall);
    S.uFall.value = w; const c0 = t - T.cuts[0]; S.uInk.value = t >= T.fall + .012 ? 0 : t >= T.ink + .08 ? 3 : t >= T.ink + .04 ? 2 : t >= T.ink ? 1 : c0 >= .035 && c0 < .07 ? 2 : 0;
    // every cut knocks the picture, the last blow hardest
    let x = 0, y = 0, a = 0, z = 1.0; T.cuts.forEach((c, i) => { const d = t - c - .02; if (d < 0) return; const k = Math.exp(-d * 17) * (i ? .55 : 1), g = i * 2.4 + 1; x += Math.cos(g) * k * .030 * Math.cos(d * 60); y += Math.sin(g) * k * .030 * Math.cos(d * 60); a += (i % 2 ? -1 : 1) * k * .014 * Math.cos(d * 48); z += k * .035; }); z += .03 * clamp(t / T.fall); S.uShk.value.set(x, y, a, z);
    const d = along(t), v = Math.pow(u, 1.15), calm = 1 - sm(.1, .75, u), step = (t - T.hold) * 13, hit = Math.exp(-w * 9) * (w > 0 ? 1 : 0), lv = sm(.72, 1, u);
    cam.position.set(.13 * Math.sin(step * .5) * calm, 2.02 + .075 * Math.abs(Math.sin(step * .5)) * calm + .45 * sm(.2, .9, u), 5.5 - d); cam.up.set(0, 1, 0); cam.lookAt(0, cam.position.y + .35 * (1 - lv), cam.position.z - 30);
    cam.rotation.z += .03 * Math.sin(step * .5) * calm + .10 * Math.sin(u * 5.6) * (1 - lv) * sm(.15, .6, u); cam.rotation.x += Math.sin(t * 83) * .012 * hit + .0035 * v * Math.sin(t * 71) * (1 - lv); cam.rotation.y += Math.cos(t * 67) * .012 * hit; cam.fov = 60 + 44 * v - 10 * hit; cam.updateProjectionMatrix();
    V.uZ.value = cam.position.z; V.uDawn.value = sm(.35, .95, u); V.uLit.value = 4 + 34 * clamp((t - T.fall) / .4) + 150 * Math.pow(clamp((t - T.fall - .1) / 1.1), 1.6);
    const L = lens.material.uniforms; L.uV.value = v; L.uHit.value = hit; L.uDk.value = run.home ? 0 : sm(T.fade - .34, T.fade - .06, t); }
  function draw() { if (!run) return; const t = S.uT.value; r.setRenderTarget(null); r.clear();
    if (t >= T.fall - .02 && t < T.out + .1) { r.setRenderTarget(rt); r.clear(); r.render(warm.scene, warm.cam); r.setRenderTarget(null); lens.material.uniforms.t.value = rt.texture; lens.render(r); }
    r.clearDepth(); if (t < T.fall + 1.0) r.render(run.front, run.flat);
    if (run.home && t >= T.draw) birth.render(r, innerWidth, innerHeight, { g: clamp((t - T.draw) / (T.form - T.draw)), b: clamp((t - T.burst) / (T.arrive - .04 - T.burst)), back: sm(T.out - .20, T.out, t), t, seats }); }
  function play(img, done, home) { start(img, done, home); let t0 = 0; laps.length = 0; const f = now => { if (!run) return; t0 = t0 || now; laps.push(now); const t = (now - t0) / 1000; seek(Math.min(t, end())); draw(); if (t >= end()) { if (!run.told) { run.told = true; run.done(); } if (t > end() + .1) return; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
  function clear() { if (!run) return; run.front.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); run.tex.dispose(); run = null; busy = false; cv.className = ''; }
  return { play, start, seek, draw, clear, prepare, get busy() { return busy; }, pace() { const g = laps.slice(1).map((v, i) => [v - laps[i], (laps[i] - laps[0]) / 1000]), d = g.map(x => x[0]).sort((a, b) => a - b); return d.length ? `${d.length} frames, middle ${d[d.length >> 1].toFixed(1)}ms, slowest ${g.sort((a, b) => b[0] - a[0]).slice(0, 5).map(([v, t]) => `${v.toFixed(0)}ms at ${t.toFixed(2)}s`).join(', ')}` : 'none'; } };
}
