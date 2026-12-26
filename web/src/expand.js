// The expansion: the way from the desktop into ASFA, shot inside the live scene.
// The wind dies and the colour drains. One cut goes through the moon, and the dark runs out from the ronin across the
// real field until only the lilies are lit. They come apart into sparks, the halves of the moon close on them, everything
// falls into one point, and it bursts open as ASFA's hive mind (see birth.js).
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { U, mat, terrain } from './common.js';
import { createMind, N as SP } from './mind.js';
import { createBirth } from './birth.js';

export const X = { still: .34, close: 1.26, blade: 1.56, hit: 1.84, wide: 1.84, shut: 2.5, rise: 2.3, form: 3.42, burst: 3.5, arrive: 4.4 }; // seconds
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, k) => a + (b - a) * k;
const NOISE = `float hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
  float ff(vec2 p){ return .5*nn(p)+.25*nn(p*2.03+7.)+.125*nn(p*4.1+13.)+.0625*nn(p*8.3+29.); }`;

export function createExpand({ scene, cam, renderer, ron, kat, lil, stars }) {
  let t = -1, done = null, told = false, freeze = false, shown = 0; const fwd = new THREE.Vector3(), rt3 = new THREE.Vector3(), up3 = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---- the world as the darkness sees it. Depth sits in the scene's alpha, so every pixel knows where it stands ----
  const P = { t: { value: null }, uT: { value: 0 }, uPx: { value: new THREE.Vector2() }, uC: { value: new THREE.Vector3() }, uF: { value: new THREE.Vector3() }, uR: { value: new THREE.Vector3() }, uU: { value: new THREE.Vector3() }, uRon: { value: new THREE.Vector3() }, uM: { value: new THREE.Vector3() },
    uDrain: { value: 0 }, uWave: { value: -1 }, uSky: { value: 0 }, uFig: { value: 0 }, uGl: { value: new THREE.Vector4() }, uOut: { value: 0 }, uZb: { value: new THREE.Vector4() }, uEm: { value: 0 }, uAs: { value: 1 }, uRg: { value: new THREE.Vector2() }, uSl: { value: new THREE.Vector4() }, uSp: { value: new THREE.Vector2() } };
  const pass = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: P, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D t; uniform float uT,uDrain,uWave,uSky,uFig,uOut,uAs; uniform vec2 uPx; uniform vec3 uC,uF,uR,uU,uRon,uM; uniform vec4 uGl,uZb,uSl; uniform vec2 uRg,uSp; uniform float uEm; varying vec2 v; ${NOISE}
    float D(vec2 p){ return texture2D(t,p).a*60.; }
    // the moon as he leaves it: cut across, the halves slipping apart. How far inside its edge a direction is, in radians
    float moonAt(vec3 rd,float mr,out float gap){ vec3 X=normalize(cross(uM,vec3(0.,1.,0.))),Y=cross(X,uM); vec2 m=vec2(dot(rd,X),dot(rd,Y)),n=vec2(-.36,.933),l=vec2(.933,.36); float s=dot(m,n); gap=smoothstep(uSp.y*mr,uSp.y*mr+.0025,abs(s)); m+=l*sign(s)*uSp.x*mr-n*sign(s)*uSp.y*mr*.6; return dot(rd,uM)>0.?length(m):3.; }
    void main(){ vec2 v0=v,z0=(v-uZb.xy)*vec2(uAs,1.); if(uRg.y>0.){ float r0=length(z0),k0=(r0-uRg.x)*8.; v0-=normalize(z0+1e-5)/vec2(uAs,1.)*uRg.y*exp(-k0*k0); }
      // the cut itself: both halves of the picture slip along it
      float side=dot((v-.5)*vec2(uAs,1.),vec2(-.42,.9075))-uSl.x; if(uSl.w>0.){ v0+=vec2(.9075,.42)*sign(side)*uSl.w/vec2(uAs,1.); }
      vec4 s=texture2D(t,v0); vec3 c=s.rgb; if(uZb.z>.001){ vec2 o=(uZb.xy-v0)*uZb.z; float j=hh(v*917.); c=vec3(0.); for(int i=0;i<14;i++)c+=min(texture2D(t,v0+o*(float(i)+j)/14.).rgb,vec3(6.)); c/=14.; } float d=s.a*60.; vec2 q=v*2.-1.; vec3 ray=uF+uR*q.x+uU*q.y,w=uC+ray*d,rd=normalize(ray); bool sky=s.a>.985; float L=dot(c,vec3(.3,.59,.11));
      float ratio=c.r/(max(c.g,c.b)+.004),red=smoothstep(1.5,3.2,ratio)*smoothstep(.02,.09,c.r),pure=smoothstep(4.2,6.5,ratio)*smoothstep(.02,.09,c.r)*(1.-uFig*smoothstep(2.4,3.2,length(w.xz-uRon.xz)));
      // the light a cut-out would catch: where the thing just above, towards the moon, is far behind
      float rim=0.; for(int i=1;i<4;i++){ vec2 o=vec2(.25,1.)*uPx*float(i)*1.15; rim+=step(1.6+d*.06,D(v0+o)-d)*(1.-float(i)*.22); rim+=.7*step(1.6+d*.06,D(v0+vec2(1.,.15)*uPx*float(i))-d)*(1.-float(i)*.22); }
      float fig=uFig*smoothstep(2.6,1.2,length(w.xz-uRon.xz))*step(uRon.y+.12,w.y)*(sky?0.:1.);
      // colour leaves first: steel, crushed blacks, and the man himself burning at the edges
      vec3 g=vec3(L); g=pow(g,vec3(1.35))*vec3(.50,.66,.78)*(sky?.55:.75); g=mix(g,g*.55+vec3(.75,.93,1.05)*min(rim,1.6)*1.1,fig); g+=(1.-fig)*uFig*vec3(.35,.47,.55)*min(rim,1.)*.10*(sky?0.:1.);
      c=mix(c,g,uDrain*(1.-.9*pure)); 
      // then the dark itself, running over the ground
      if(uWave>0.){ float r=length(w.xz-uRon.xz); vec2 dir=(w.xz-uRon.xz)/max(r,.01); float a=atan(dir.y,dir.x); float n=ff(w.xz*.55+dir*uT*.6),f=r-uWave+(n-.5)*(2.5+uWave*.13)+2.2*(nn(vec2(a*11.,uWave*.12))-.5)*min(1.,uWave*.1); 
        float in1=sky?0.:smoothstep(.12,-.12,f);
        // overhead it climbs from the horizon, in tongues
        float el=asin(clamp(rd.y,-1.,1.)),az=atan(rd.x,-rd.z); vec3 to=normalize(uRon+vec3(0.,1.2,0.)-uC); float an=acos(clamp(dot(rd,to),-1.,1.)),n5=ff(vec2(az,el)*7.+uT*.25),n6=ff(vec2(az,el)*31.-uT*.4); float sk=uSky*1.65-an-.24*(n5-.45)-.10*(n6-.45); float in2=smoothstep(-.004,.012,sk); float I=sky?in2:in1;
        float gap,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gap),moon=smoothstep(mr+.0035,mr-.0035,md)*gap; vec3 vd;
        if(sky){ vec2 sp=vec2(az,el)*vec2(120.,120.); vec2 ic=floor(sp); float h=hh(ic); vec2 off=fract(sp)-.5-(vec2(hh(ic+3.),hh(ic+9.))-.5)*.7; float st=step(.93,h)*exp(-dot(off,off)*mix(60.,320.,hh(ic+5.)))*(.5+.5*sin(uT*3.+h*90.)); 
          float neb=pow(ff(vec2(az*2.2+uT*.015,el*3.-1.)),2.4); vd=vec3(.0006,.0009,.0016)+vec3(.012,.0022,.004)*neb*1.2+vec3(.55,.75,.9)*st*.55; float cr=.62+.75*pow(L,.8)*.6; vd=mix(vd,vec3(.46,.010,.008)*cr*1.25,moon); vd+=vec3(.42,.012,.008)*(exp(-max(md-mr,0.)*8.)*.10+exp(-max(md-mr,0.)*34.)*.20)*(1.-moon); vd+=vec3(1.3,.30,.13)*smoothstep(1.,.985,md/mr)*(1.-gap)*gap*4.*.8; }
        else { float lit=pow(max(L,0.),1.25); vd=vec3(.0008,.0011,.0018)+vec3(.09,.010,.009)*lit*.5*smoothstep(60.,4.,d)+vec3(.03,.045,.055)*lit*.35; vd+=vec3(.60,.022,.014)*min(rim,1.4)*(d>9.?.55:.16)*smoothstep(3.,8.,d+4.*step(uRon.y+.1,w.y)); 
          vd=mix(vd,vec3(1.,.030,.016)*(c.r*3.2+.08),red); }
        c=mix(c,vd,I);
        // the burning edge of it
        float e=sky?exp(-max(-sk,0.)*150.)*exp(-max(sk,0.)*46.)*(.10+1.05*smoothstep(.36,.66,n6)):exp(-abs(f)*mix(7.,1.7,clamp(d/40.,0.,1.)))*(.35+1.3*n); float ahead=sky?0.:exp(-max(f,0.)*.42)*step(0.,f); c*=1.-.72*ahead; c*=sky?1.-.55*exp(-max(-sk,0.)*26.)*step(sk,0.):1.; c+=vec3(1.5,.30,.16)*e*(sky?.9:1.45)*(1.-uOut); c+=vec3(1.1,1.,.92)*pow(e,5.)*1.1; }
      // the glint that runs up the steel
      if(uGl.z>0.){ vec2 o=(v-uGl.xy)*vec2(uAs,1.); o=mat2(.966,-.259,.259,.966)*o; float st=exp(-abs(o.y)*420.)*exp(-abs(o.x)*3.4)+exp(-abs(o.x)*520.)*exp(-abs(o.y)*11.)+exp(-dot(o,o)*2600.)*1.6+exp(-dot(o,o)*60.)*.10; c+=vec3(1.,.93,.86)*st*uGl.z*3.; }
      // his cut: a white-hot line that thins as it cools
      if(uSl.y>0.){ vec2 q0=(v-.5)*vec2(uAs,1.); float x0=dot(q0,vec2(.9075,.42))/uAs+.5,b0=side+.045*sin(x0*3.1416),hd=uSl.z-x0; float on=step(0.,hd),ln=pow(max(sin(3.1416*clamp(x0,0.,1.)),0.),.6); c+=(vec3(1.,.97,.93)*exp(-abs(b0)/max(.0008,.0042*ln))*6.*uSl.y*uSl.y+vec3(1.,.13,.07)*exp(-abs(b0)*70.)*.5*ln*uSl.y)*on; c+=vec3(1.,.95,.9)*exp(-hd*hd*300.)*exp(-abs(b0)*70.)*uSl.y*step(uSl.z,1.1); }
      c*=1.-uOut; if(uEm>0.){ float gp,mr=.1465*(1.-uEm*.93),md=moonAt(rd,mr,gp),m=smoothstep(mr+.0035,mr-.0035,md)*gp+.5*uEm*exp(-max(md-mr,0.)*13.); c+=mix(vec3(.58,.013,.010),vec3(1.4,.62,.36),pow(uEm,1.6))*m*uOut*(1.-smoothstep(.72,.95,uEm)); } gl_FragColor=vec4(c,s.a); }` }));

  // ---- broken ground, hanging in the air round him ----
  const rock = new THREE.IcosahedronGeometry(1, 1); { const p = rock.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = .62 + .5 * Math.abs(Math.sin(x * 3.1 + y * 5.3) * Math.cos(z * 4.7 - x * 2.2)); p.setXYZ(i, x * k * 1.25, y * k * .72, z * k); } } rock.computeVertexNormals();
  const N = 120, stones = new THREE.InstancedMesh(rock, mat({ side: THREE.DoubleSide, vertexShader: 'varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'varying vec3 vN,vW; void main(){ vec3 n=normalize(vN); float l=max(dot(n,normalize(uMoon+vec3(.2,.5,0.))),0.); gl_FragColor=vec4(vec3(.016,.020,.025)+vec3(.55,.62,.66)*pow(l,2.2)*.5*(.6+.8*n2(vW.xy*9.)),1.); }' }), N); stones.frustumCulled = false; stones.visible = false; scene.add(stones);
  const bits = Array.from({ length: N }, (_, i) => { const an = rnd() * 6.283, r = 1.3 + Math.pow(rnd(), .7) * 11; return { x: Math.cos(an) * r, z: Math.sin(an) * r, s: (.03 + Math.pow(rnd(), 3.2) * .30) * (r > 3 ? 1 : .55), v: .35 + rnd() * .9, d: rnd() * .75, r: [rnd() * 6, rnd() * 6, rnd() * 6], w: (rnd() - .5) * 1.8 }; }), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();

  // ---- the lilies come apart. Each spark leaves a real flower and ends as a cell of the hive mind ----
  const mind = createMind(), seat = lil.geometry.attributes.aO.array, count = seat.length / 4, W = lil.material.uniforms.uW.value, far = new THREE.Matrix4();
  const jig = Array.from({ length: SP }, () => [rnd() * 6.283, rnd() * .2]), birth = createBirth(mind, new THREE.Vector3(1, .17, .06));
  function seats() { // where the flowers really stand, carried over into the hive mind's own space
    far.copy(mind.mind.matrixWorld).invert(); const A = mind.from.array, mw = mind.cam.matrixWorld.elements, h = Math.tan(mind.cam.fov * Math.PI / 360), z0 = mind.cam.position.z;
    for (let i = 0; i < SP; i++) { const j = (i * 7) % count, x0 = seat[j * 4], z = seat[j * 4 + 1], x = ((x0 - cam.position.x + W * .5) % W + W) % W - W * .5 + cam.position.x; a.set(x + Math.cos(jig[i][0]) * jig[i][1], terrain(x, z) + seat[j * 4 + 2] - .05 + Math.sin(jig[i][0]) * jig[i][1] * .6, z);
      const deep = clamp((cam.position.z - z) * .45 + 2.2, 2.2, 7); a.project(cam); b.set(a.x * h * mind.cam.aspect * deep, a.y * h * deep, -deep).applyMatrix4(mind.cam.matrixWorld).applyMatrix4(far); if (a.z > 1) b.set(0, -30, 0); A[i * 3] = b.x; A[i * 3 + 1] = b.y; A[i * 3 + 2] = b.z; } mind.from.needsUpdate = true; }

  // ---- the shots ----
  const at = new THREE.Vector3(), H = 1.35;
  function camera() { // called once the desktop's own camera is set
    if (t < 0) return; P.uRon.value.copy(ron.position); P.uM.value.copy(U.uMoon.value); const tall = cam.aspect < 1;
    if (t >= X.still && t < X.close || t >= X.blade && t < X.hit) { // low behind him, the moon over his shoulder
      const u = Math.min(1.5, (t - X.still) / (X.close - X.still)), D = mix(tall ? 7.8 : 6.9, tall ? 6.3 : 5.1, u) + 9 * Math.exp(-(t - X.still) * 13); at.copy(ron.position); at.y += 1.42 * H; cam.position.copy(at).addScaledVector(U.uMoon.value, -D); cam.position.x += mix(-1.25, -.75, u) * (tall ? .3 : 1); cam.position.y = Math.max(cam.position.y, terrain(cam.position.x, cam.position.z) + .55); a.copy(at); a.x += tall ? 0 : mix(-1.05, -.6, u); a.y += mix(.42, .32, u) + (tall ? .5 : 0); cam.up.set(0, 1, 0); cam.lookAt(a); cam.rotation.z += mix(-.05, .0, u); if (t >= X.blade) { const k = Math.exp(-(t - X.blade) * 9) * .03; cam.rotation.x += Math.sin(t * 131) * k; cam.rotation.y += Math.cos(t * 97) * k; } cam.fov = 40; cam.updateProjectionMatrix(); U.uZoom.value = 1; }
    else if (t >= X.close && t < X.blade) { // the guard and the first hand of steel
      const u = (t - X.close) / (X.blade - X.close); kat.updateMatrixWorld(); a.set(0, mix(-.10, -.16, u), 0).applyMatrix4(kat.matrixWorld); b.set(.52, -.10, .62).applyMatrix4(kat.matrixWorld).sub(a).normalize(); cam.position.copy(a).addScaledVector(b, mix(.62, .52, u)); cam.lookAt(a); cam.rotation.z += .55; cam.fov = tall ? 52 : 34; cam.updateProjectionMatrix(); U.uZoom.value = 1; }
    else if (t < X.still) { // the pull towards him that the cut lands in
      const u = Math.pow(clamp((t - .1) / (X.still - .1)), 2.6); a.copy(ron.position); a.y += 1.5; b.copy(a).sub(cam.position); const f = tall ? 49 : 45; cam.rotation.y += (Math.atan2(-b.x, -b.z) - cam.rotation.y) * u; cam.rotation.x += (Math.atan2(b.y, Math.hypot(b.x, b.z)) - cam.rotation.x) * u; cam.fov = mix(f, 13, u); cam.updateProjectionMatrix(); U.uZoom.value = sm(0, .22, t); }
    else { const u = sm(X.wide, X.form, t); cam.position.y += .16 * u;  U.uZoom.value = 1; const lift = sm(X.shut - .15, X.form - .25, t); if (lift > 0) { b.copy(U.uMoon.value); cam.rotation.y += (Math.atan2(-b.x, -b.z) - cam.rotation.y) * lift; cam.rotation.x += (Math.atan2(b.y, Math.hypot(b.x, b.z)) - cam.rotation.x) * lift; } const f = tall ? 49 : 45; cam.fov = f + 16 * Math.exp(-Math.max(t - X.wide, 0) * 7) - 17 * Math.pow(clamp((t - X.shut) / (X.form - X.shut)), 2.2); cam.updateProjectionMatrix(); const sh = .034 * Math.exp(-Math.max(t - X.wide, 0) * 4.5) + .006 * Math.pow(clamp((t - X.rise) / (X.form - X.rise)), 3); cam.rotation.x += Math.sin(t * 71) * sh; cam.rotation.y += Math.cos(t * 57) * sh; }
  }
  const laps = [];
  function tick(dt) { if (t < 0) return; if (!freeze && t < X.arrive) laps.push(performance.now()); if (!freeze) t = Math.min(X.arrive, t + dt); world(); if (t >= X.arrive && !told) { told = true; done?.(); } }
  function world() {
    U.uCalm.value = t < X.still ? sm(0, .22, t) : t < X.close ? mix(.6, -1.1, sm(X.still, X.still + .7, t)) : t < X.wide ? 1 : t < X.shut ? -1.3 * (1 - sm(X.wide + .4, X.shut, t)) : sm(X.shut, X.shut + .2, t);
    const bl = U.uBlast.value[0]; if (t >= X.wide && t < X.rise) { U.uBlastOn.value = 1; bl.set(ron.position.x, ron.position.z, U.uTime.value - (t - X.wide) - .25, 1.5); } else { bl.w = 0; U.uBlastOn.value = 0; }
    stones.visible = t >= X.still && t < X.close || t >= X.blade && t < X.hit; stars.visible = t < X.still; if (stones.visible) { const u = t - X.still; bits.forEach((s, i) => { const k = Math.max(0, u + .55 - s.d), x = ron.position.x + s.x, z = ron.position.z + s.z; Q.setFromEuler(E.set(s.r[0] + s.w * k, s.r[1] + s.w * .7 * k, s.r[2])); M.compose(a.set(x, terrain(x, z) - .2 + s.v * (1 - Math.exp(-k * 1.7)) * 3.3, z), Q, b.setScalar(k > 0 ? s.s : 0)); stones.setMatrixAt(i, M); }); stones.instanceMatrix.needsUpdate = true; }
    
  }
  // Runs between the scene and the lens: rt in, out to a second target.
  function render(rt, out) {
    P.t.value = rt.texture; P.uT.value = U.uTime.value;  P.uPx.value.set(1 / rt.height * rt.height / rt.width, 1 / rt.height).multiplyScalar(rt.height / 1080 * 1.0); P.uAs.value = cam.aspect; const h = Math.tan(cam.fov * Math.PI / 360); cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(rt3, up3, fwd); P.uC.value.copy(cam.position); P.uF.value.copy(fwd).negate(); P.uR.value.copy(rt3).multiplyScalar(h * cam.aspect); P.uU.value.copy(up3).multiplyScalar(h);
    P.uDrain.value = t < X.still ? sm(.05, X.still, t) * .75 : 1; P.uFig.value = t >= X.still && t < X.close || t >= X.blade && t < X.hit ? sm(X.still, X.still + .35, t) : 0;
    const w = t - X.wide, wl = X.shut - X.wide, gone = clamp((t - X.rise) / (X.form - X.rise)); P.uWave.value = w < 0 ? -1 : .6 + 64 * Math.pow(clamp(w / wl), 1.55); P.uSky.value = w < 0 ? 0 : Math.pow(clamp(w / wl), 1.25); P.uOut.value = sm(.50, .92, gone); P.uEm.value = Math.pow(gone, 1.9);
    { const z = t < X.still ? Math.pow(clamp((t - .08) / (X.still - .08)), 2) * .46 : t < X.still + .3 ? .34 * Math.exp(-(t - X.still) * 15) : w >= 0 && t < X.rise ? .34 * Math.exp(-w * 9) : .20 * Math.pow(gone, 2.5); a.copy(ron.position); a.y += 1.6; if (t >= X.rise) a.copy(U.uMoon.value).multiplyScalar(200).add(cam.position); a.project(cam); P.uZb.value.set(a.x * .5 + .5, a.y * .5 + .5, z, 0); }
    P.uRg.value.set(w < 0 ? 0 : 2.3 * Math.pow(w, .8), w < 0 ? 0 : .055 * Math.exp(-w * 3.6)); // the air it pushes ahead of it
    const c = t - X.blade; P.uSl.value.set(.04, c < 0 || w > .3 ? 0 : w < 0 ? (c > .16 && c < .2 ? 1 : .35) : .8 * Math.exp(-w * 18), c < 0 ? 0 : clamp(c / .05) * 1.4, c < .05 || w >= 0 ? 0 : .006 + .022 * Math.pow((c - .05) / (X.wide - X.blade), .5)); // where the line runs, its heat, how far it has got, the slip
    P.uSp.value.set(w < 0 ? 0 : (.05 + .17 * (1 - Math.exp(-w * 3))) * (1 - sm(.45, .85, gone)), w < 0 ? 0 : (.018 + .035 * (1 - Math.exp(-w * 3))) * (1 - sm(.45, .85, gone)));
    if (t >= X.close && t < X.blade) { const u = (t - X.close) / (X.blade - X.close); a.set(.012, mix(-.02, -.42, u * u * (3 - 2 * u)), 0).applyMatrix4(kat.matrixWorld).project(cam); P.uGl.value.set(a.x * .5 + .5, a.y * .5 + .5, Math.sin(Math.PI * clamp(u * 1.05)), 0); } else P.uGl.value.z = 0;
    renderer.setRenderTarget(out); pass.render(renderer);
  }
  // Last of all, over the finished picture: the sparks, and Command's own background coming up beneath them.
  function top(W, H) {
    shown = t >= X.arrive ? shown + 1 : 0; if (t < X.rise) return;
    birth.render(renderer, W, H, { g: clamp((t - X.rise) / (X.form - X.rise)), b: clamp((t - X.burst) / (X.arrive - .04 - X.burst)), back: sm(X.form - .32, X.form - .02, t), t, seats }); }
  // Play one frame of every shot out of sight, so nothing is built for the first time on the way in.
  function prepare(step, draw) { if (t >= 0) return; for (const v of [.2, .8, 1.4, 1.7, 2.1, 3.2, 3.9]) { seek(v); step(0); draw(); } clear(); freeze = false; step(0); draw(); }
  function seek(v) { freeze = true; if (t < 0) told = true; t = v; world(); }
  // the blow, as a comic would draw it: his outline in white on black, then black on white, then blood red
  const impact = () => { const c = t - X.blade; return c < 0 || t >= X.hit ? 0 : c < .05 ? 6 : c < .11 ? 5 : c < .16 ? 6 : c < .20 ? 0 : 2; };
  function clear() { t = -1; U.uCalm.value = 0; U.uBlast.value[0].w = 0; U.uBlastOn.value = 0; stones.visible = false; stars.visible = true; P.uWave.value = -1; }
  return { X, camera, tick, render, clear, prepare, top, impact, stones, mind, play(f) { done = f; told = false; freeze = false; laps.length = 0; t = 0; }, pace() { const g = laps.slice(1).map((v, i) => [v - laps[i], (laps[i] - laps[0]) / 1000]), d = g.map(x => x[0]).sort((a, b) => a - b); return d.length ? `${d.length} frames, middle ${d[d.length >> 1].toFixed(1)}ms, slowest ${g.sort((a, b) => b[0] - a[0]).slice(0, 5).map(([v, t]) => `${v.toFixed(0)}ms at ${t.toFixed(2)}s`).join(', ')}` : 'none'; }, seek, free() { freeze = false; }, get t() { return t; }, get active() { return t >= 0; }, get rest() { return !freeze && told && t >= X.arrive && shown > 1; }, };
}
