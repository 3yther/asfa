// The heart of ASFA's Command screen, point for point, so the way in can end on exactly the picture Command begins with.
// The seed, the order of the random calls, the camera and the shading all mirror core() in ASFA's frontend/hive.js:
// if that changes, change this with it. Command opens at /?in=expand, holding this same first frame until it is shown.
import * as THREE from 'three';
const C = h => new THREE.Color(h), ICE = C(0x8fdcf0), PAPER = C(0xf3eee2);
let seed = 20261225; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ball = () => { for (;;) { const v = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1); if (v.lengthSq() < 1) return v; } };
const far = () => ball().normalize().multiplyScalar(9 + rnd() * 9);
export const BACK = 0x05080d, N = 2100;

export function createMind() {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 80), mind = new THREE.Group(); scene.add(mind);
  const pts = [], cell = new Map(), G = .25, key = v => [v.x, v.y, v.z].map(q => Math.floor(q / G)).join();
  while (pts.length < N) {
    const d = ball().normalize(), shell = rnd() < .74, side = d.x < 0 ? -1 : 1;
    const fold = 1 + .085 * Math.sin(d.y * 11 + 3 * Math.sin(d.z * 7)) + .06 * Math.sin(d.z * 15 + d.x * 9);
    const r = (shell ? .93 + rnd() * .09 : Math.cbrt(rnd()) * .88) * fold, p = new THREE.Vector3(d.x * 1.12, d.y * .98, d.z * 1.22).multiplyScalar(r * 1.42);
    p.x += side * .09; if (p.y < -.7) p.multiplyScalar(.93);
    const o = { p, f: far(), k: rnd(), s: shell ? .55 + rnd() * .75 : .4 + rnd() * .5, c: ICE.clone().lerp(PAPER, rnd() * .6).multiplyScalar(shell ? .95 : .6) };
    if (rnd() < .03) { o.s = 2.1; o.c = PAPER.clone(); }
    o.n = pts.length; pts.push(o); const k = key(p); (cell.get(k) || cell.set(k, []).get(k)).push(o);
  }
  const L = [];
  for (const o of pts) { const [x, y, z] = key(o.p).split(',').map(Number), near = [];
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) for (const q of cell.get([x + i, y + j, z + k].join()) || []) { const d = q.p.distanceTo(o.p); if (q !== o && d < G) near.push([d, q]); }
    near.sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([, q]) => { if (q.k > o.k || rnd() < .4) { L.push([o, q]); if (rnd() < .06) rnd(); } }); }
  const U = { uK: { value: 0 }, uPx: { value: 1 }, uWire: { value: 0 }, uGlow: { value: 0 }, uAsp: { value: 1 }, uTi: { value: 0 } }, from = new THREE.BufferAttribute(new Float32Array(N * 3), 3);
  // Each spark swings out and round before it finds its place. At uK 1 it stands exactly where Command has it.
  const FLY = `uniform float uK,uPx,uTi; attribute vec3 from; attribute float seed; varying float vG;
    vec3 place(){ float s=seed,k=clamp(uK*1.55-s*.55,0.,1.),m=k*k*k*(k*(k*6.-15.)+10.); vG=m; vec3 w=vec3(sin(s*31.),cos(s*47.),sin(s*23.))*.035,p=position+w; float o=1.-m,h=sin(m*3.1416);
      vec3 q=mix(from,p,m); q.y+=h*o*(1.2+2.4*fract(s*7.3)); q.x+=h*o*sin(s*40.+uTi*2.)*.9; float a=h*(.9+.7*fract(s*3.1)),c=cos(a),d=sin(a); q.xz=mat2(c,d,-d,c)*q.xz; return q; }`;
  const add = { transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: U };
  const cloud = new THREE.BufferGeometry(), f = (g, k, n, a) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n));
  f(cloud, 'position', 3, pts.flatMap(o => o.p.toArray())); f(cloud, 'color', 3, pts.flatMap(o => o.c.toArray())); f(cloud, 'size', 1, pts.map(o => o.s)); f(cloud, 'seed', 1, pts.map(o => o.k)); cloud.setAttribute('from', from);
  const dots = new THREE.Points(cloud, new THREE.ShaderMaterial({ ...add,
    vertexShader: FLY + `attribute vec3 color; attribute float size; varying vec3 vC; varying float vA; void main(){ vec3 p=place(); float tw=.72+.28*sin(seed*60.),fresh=smoothstep(0.,.06,uK*1.55-seed*.55),hot=1.-smoothstep(.45,.97,vG); vC=mix(color,vec3(1.,.17,.06),hot);
      vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(120.,size*(1.+hot*(1.3+1.6*fract(seed*13.)))*uPx*58./-m.z); vA=(tw+hot*1.3)*fresh*mix(1.,smoothstep(-26.,-9.,m.z),vG); }`,
    fragmentShader: 'varying vec3 vC; varying float vA; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float core=exp(-r*20.),halo=exp(-r*4.)*(1.-r); gl_FragColor=vec4(vC*(core*2.2+halo*.55),vA); }' }));
  const wire = cloud.clone(); for (const k of ['position', 'seed']) wire.setAttribute(k, cloud.attributes[k]); wire.setAttribute('from', from); wire.setIndex(L.flatMap(([a, b]) => [a.n, b.n]));
  const lines = new THREE.LineSegments(wire, new THREE.ShaderMaterial({ ...add, vertexShader: FLY + 'uniform float uWire; varying float vA; void main(){ vec4 m=modelViewMatrix*vec4(place(),1.); gl_Position=projectionMatrix*m; vA=.15*uWire*smoothstep(.86,1.,vG)*smoothstep(-26.,-9.,m.z); }', fragmentShader: `varying float vA; void main(){ gl_FragColor=vec4(${ICE.toArray().map(v => v.toFixed(5)).join()},vA); }` }));
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(9, 7.4), new THREE.ShaderMaterial({ ...add, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.); m.xy+=position.xy; gl_Position=projectionMatrix*m; }',
    fragmentShader: 'uniform float uGlow; varying vec2 v; void main(){ float r=length(v); vec3 c=mix(vec3(.10,.34,.44),vec3(.42,.30,.16),exp(-r*r*14.)); gl_FragColor=vec4(c,exp(-r*r*5.5)*.62*smoothstep(1.,.7,r)*uGlow); }' })); glow.renderOrder = -1;
  for (const m of [glow, dots, lines]) { m.frustumCulled = false; mind.add(m); }
  function frame(W, H, ratio, spin) { cam.aspect = U.uAsp.value = W / H; cam.fov = W / H > 1.2 ? 38 : 60; cam.position.set(0, 0, W / H > 2 ? 11.4 : 12.6); cam.lookAt(0, .05, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); U.uPx.value = ratio * H / 956; mind.rotation.set(.06, spin, 0); mind.updateMatrixWorld(); }
  return { scene, cam, mind, U, from, frame };
}
