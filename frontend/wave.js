// The Great Wave screen: Hokusai's own print, moving. The ink moves and the paper doesn't, which is what keeps it a print.
// It opens the way it was made, one woodblock at a time, and follows the sun into an indigo night. Choosing something runs it backwards:
// the colours lift off until only the line block is left, and then ink spreads from where you pressed until the sheet is the dark of the page.
const $ = s => document.querySelector(s), c = $('#sea'), links = [...document.querySelectorAll('#menu a')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
const VS = '#version 300 es\nin vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }';
// Everything in the shader is measured in the print: x runs 0 to 1.492, y 0 to 1 down the sheet, whatever shape the window is.
const FS = `#version 300 es
precision highp float; out vec4 o; uniform sampler2D tC,tM,tP; uniform vec2 uR,uV,uMs; uniform vec3 uZ,uAt; uniform float uT,uIn,uNi,uDu,uSw,uGo,uPx;
const float A=1.4918;
float hh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
vec3 ink(vec2 p){ return texture(tC,clamp(p/vec2(A,1.),.001,.999)).rgb; }
float mp(vec2 p,float k){ p=clamp(p/vec2(A,1.),.002,.998); return texture(tM,vec2(p.x,(p.y+k)*.5)).r; }
// a swell: slow to gather, quicker to let go
float sw(float t){ return sin(t+.55*sin(t)); }
vec2 act(vec2 p,vec2 c,vec2 r,vec2 pv,float a,vec2 m){ vec2 q=(p-c)/r; float w=exp(-dot(q,q)); vec2 d=p-pv; return w*(vec2(-d.y,d.x)*a+m); }
vec2 flow(vec2 p){ float t=uT*.72,k=uSw; vec2 d=vec2(0.);
  d+=act(p,vec2(.56,.24),vec2(.36,.27),vec2(.34,.74), .034*k*sw(t),vec2(.010*k*sw(t),0.));
  d+=act(p,vec2(.80,.32),vec2(.15,.16),vec2(.64,.27), .070*k*sw(t-.8),vec2(0.,.004*k*sw(t-.8)));
  d+=act(p,vec2(.15,.56),vec2(.24,.20),vec2(.1,.6),   .012*k*sw(t-1.6),vec2(-.004,.013)*k*sw(t-2.));
  d+=act(p,vec2(.50,.72),vec2(.25,.17),vec2(.5,.9),   .020*k*sw(t-2.7),vec2(.004,.016)*k*sw(t-2.9));
  d+=act(p,vec2(.90,.89),vec2(.32,.12),vec2(.86,.90), .034*k*sw(t-3.5),vec2(-.004,.015)*k*sw(t-3.9));
  d+=act(p,vec2(1.17,.70),vec2(.22,.09),vec2(1.14,.72),.024*k*sw(t-4.4),vec2(.002,.008)*k*sw(t-4.6));
  d+=act(p,vec2(1.42,.66),vec2(.24,.21),vec2(1.3,.8), .016*k*sw(t-5.1),vec2(-.003,.017)*k*sw(t-5.2));
  float sea=smoothstep(.62,.92,p.y+.10*p.x)*k; d+=sea*vec2(.0035*sin(p.x*9.-t*1.4),.0065*sin(p.x*7.+p.y*5.-t*1.7));
  // the claws, each finding its own grip
  float cl=exp(-dot((p-vec2(.68,.27))/vec2(.25,.17),(p-vec2(.68,.27))/vec2(.25,.17)))+.7*exp(-dot((p-vec2(.27,.46))/vec2(.24,.12),(p-vec2(.27,.46))/vec2(.24,.12)))+.6*exp(-dot((p-vec2(.40,.82))/vec2(.24,.14),(p-vec2(.40,.82))/vec2(.24,.14))); vec2 n=vec2(nn(p*17.+vec2(uT*.42,3.)),nn(p*17.+vec2(9.,-uT*.38)))-.5; d+=cl*k*n*.0105;
  // nothing near the title, his name or the mountain moves
  float still=1.-smoothstep(.20,.12,p.x)*smoothstep(.36,.30,p.y); still*=1.-.92*exp(-dot((p-vec2(.955,.675))/vec2(.075,.05),(p-vec2(.955,.675))/vec2(.075,.05))); still*=smoothstep(0.,.035,min(min(p.x,A-p.x),min(p.y,1.-p.y))); return d*still; }
void main(){ vec2 f=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),s=(f/uR-.5)*uV,zc=uZ.xy; vec2 p=zc+s; 
  float dep=smoothstep(.30,1.,p.y)*.6+.4*exp(-dot((p-vec2(.5,.3))/vec2(.4,.3),(p-vec2(.5,.3))/vec2(.4,.3))); vec2 q=p-uMs*(.004+.016*dep); q-=flow(q);
  vec3 col=ink(q); float sky=smoothstep(.10,.55,mp(q,0.)); vec3 paper=vec3(.985,.968,.905);
  if(uIn<1.){ // one block after another, rubbed down from the back by hand, and not quite in register until the last
    vec2 rw=p+.06*(vec2(nn(p*6.+1.),nn(p*6.+8.))-.5)+.018*(vec2(nn(p*25.+4.),nn(p*25.+2.))-.5); float rub=nn(rw*4.3)*.40+nn(rw*12.)*.24+nn(rw*34.)*.16+nn(rw*92.)*.11+nn(rw*vec2(260.,140.))*.09,swp=(p.x/A)*.55+p.y*.35; vec3 r=paper; float dry=0.; float reg=1.-smoothstep(.55,.95,uIn);
    for(int i=0;i<5;i++){ float fi=float(i),k=clamp((uIn*6.1-fi*1.05)/1.35,0.,1.); vec2 of=vec2(sin(fi*2.4+1.),cos(fi*1.7))*.0042*reg*step(.5,fi); vec3 x=ink(q+of); float l=dot(x,vec3(.3,.59,.11)),b=x.b-x.r,K=max(mp(q+of,1.),step(q.x,.137)*step(q.y,.31)*smoothstep(.62,.5,l)),D=smoothstep(.36,.27,l)*(1.-K),M=smoothstep(.62,.52,l)*smoothstep(.10,.18,b)*(1.-D)*(1.-K),P=smoothstep(-.03,.02,b)*(1.-D)*(1.-M)*(1.-K),W=(1.-D)*(1.-M)*(1.-P)*(1.-K); float w=i==0?K:i==1?W:i==2?P:i==3?M:D; float on=smoothstep(0.,.16,k*1.45-swp*.95-rub*.30); r=mix(r,r*x/paper,w*on); if(i==1)dry=on; }
    col=r; sky*=mix(1.,dry,uNi); }
  float L=dot(col,vec3(.3,.59,.11));
  // dusk is one more colour of ink; night is the indigo print, and the moon is where nobody put any
  vec3 du=mix(col,col*mix(vec3(1.02,.80,.70),vec3(.86,.60,.62),smoothstep(.15,.72,p.y)),sky); du=mix(du,du*vec3(.90,.86,.98),1.-sky); col=mix(col,du,uDu);
  if(uNi>0.){ float h=smoothstep(.0,.74,p.y); vec3 nk=mix(vec3(.030,.058,.130),vec3(.150,.250,.385),h*h); nk*=.80+.42*smoothstep(.70,.95,L)*(1.-h); nk+=vec3(.24,.27,.27)*exp(-pow(length((p-vec2(.955,.70))*vec2(.62,1.7)),2.)*22.)*.45; 
    vec2 g=p*46.,ic=floor(g),fc=fract(g)-.5-(vec2(hh(ic+3.),hh(ic+7.))-.5)*.7; float sr=hh(ic),st=smoothstep(.10*sr*sr*sr+.018,.0,length(fc))*step(.80,sr)*(1.-smoothstep(.40,.60,p.y)); nk+=vec3(.80,.82,.74)*st*(.55+.45*sin(uT*(.6+sr)+sr*40.));
    vec2 mo=p-vec2(1.005,.155); float ml=length(mo),me=ml-.0605+.0012*nn(p*90.); vec3 mc=paper*vec3(.93,.94,.93)*(1.-.09*smoothstep(.42,.66,nn(mo*30.+vec2(2.,7.))*.6+nn(mo*71.)*.4)); nk+=vec3(.20,.25,.30)*exp(-max(me,0.)*13.)*.55; nk=mix(nk,mc,smoothstep(uPx,-uPx,me)); nk=mix(nk,vec3(.66,.72,.74),smoothstep(.55,.25,L)*step(q.x,.15)*step(q.y,.325)*.95);
    vec3 wt=mix(col*vec3(.60,.74,.92)*.92,vec3(.70,.82,.90)*L,.35); wt=mix(wt*vec3(.55,.66,.90),wt,smoothstep(.15,.85,L)); float lit=exp(-dot((p-vec2(.62,.16))*vec2(1.,1.3),(p-vec2(.62,.16))*vec2(1.,1.3))*5.); float lee=exp(-pow(length((p-vec2(.62,.13))/vec2(.50,.34)),2.)); wt*=.62+.22*lit+.52*lee; wt=mix(wt,wt*vec3(1.12,1.04,.90),lee*smoothstep(.6,.95,L)); float wr=smoothstep(.10,.22,col.r-col.b)*(1.-sky); wt=mix(wt,col*vec3(.86,.66,.50),wr*.75); col=mix(col,mix(wt,nk,sky),uNi); }
  // the sheet itself, which never moves
  vec2 gp=f/uR.y*uV.y*2.05+3.; vec2 gm=abs(fract(gp*vec2(1.,1.4925)*.5)*2.-1.); float gr=texture(tP,gm).r*.4+.8; col*=mix(1.,gr,mix(1.,.8,uNi)); 
  vec2 v=f/uR-.5; col*=1.-dot(v,v)*mix(.10,.42,uNi); 
  if(uGo>0.){ // wet ink: it runs further along some fibres than others, is darkest where it stops, and the lines stay dry inside it
    vec2 w=p+.055*(vec2(nn(p*7.+1.),nn(p*7.+8.))-.5)+.020*(vec2(nn(p*23.+4.),nn(p*23.+2.))-.5); float th=nn(w*3.1+3.)*.44+nn(w*8.3)*.24+nn(w*21.)*.14+nn(w*52.)*.09+nn(w*131.)*.06+nn(p*vec2(310.,160.))*.03,R=uGo*uGo*.35+uGo*2.15,d=length(p-uAt.xy)-R*(.62+.62*th); float wet=smoothstep(.085,.0,d+.05*nn(w*61.)),a=max(smoothstep(.004,-.009,d),wet*wet*.30),rim=smoothstep(.030,.0,abs(d+.004)); vec3 dark=vec3(.0196,.0314,.0510); float key=max(mp(q,1.),smoothstep(.55,.30,L)*step(q.x,.14)*step(q.y,.33)); vec3 dry=mix(vec3(.56,.86,.94),vec3(.93,.90,.82),.35)*key*(1.-smoothstep(.52,.97,uGo)); col*=1.-.30*rim*(1.-a); col=mix(col,dark+dry*.80,a); col=mix(col,dark,smoothstep(.90,1.,uGo)); }
  o=vec4(col,1.); }`;
// what the wave throws: cut-paper flecks, like the ones he left unprinted
const DV = `#version 300 es
in vec4 p; in float a; uniform vec2 uV; uniform vec3 uZ; uniform float uH; out float vS; void main(){ vec2 s=(p.xy-uZ.xy)/uV*2.; gl_Position=vec4(s.x,-s.y,0.,1.); gl_PointSize=max(1.,p.z*uH/uV.y); vS=p.w; }`;
const DF = `#version 300 es
precision highp float; in float vS; uniform float uNi; out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float a=atan(q.y,q.x)+vS*6.,r=length(q)*(1.+.16*sin(a*3.+vS*9.)+.06*sin(a*5.+vS*21.)); if(r>.86)discard; o=vec4(mix(vec3(.985,.968,.905),vec3(.76,.85,.90),uNi),1.); }`;

function build() {
  const g = c.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!g) throw Error('no WebGL 2');
  const make = (vs, fs) => { const pr = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) { const sh = g.createShader(t); g.shaderSource(sh, s); g.compileShader(sh); if (!g.getShaderParameter(sh, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(sh)); g.attachShader(pr, sh); } g.bindAttribLocation(pr, 0, 'p'); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(pr)); const u = new Proxy({}, { get: (m, n) => n in m ? m[n] : m[n] = g.getUniformLocation(pr, n) }); return { pr, u }; };
  const sea = make(VS, FS), spray = make(DV, DF), quad = g.createBuffer(), dots = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, quad); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const tex = (im, i) => { const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const w of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, w, g.CLAMP_TO_EDGE); };
  return { load: ims => ims.forEach(tex), draw(v, D) {
    const q = Math.min(2, devicePixelRatio || 1), W = Math.round(c.clientWidth * q), H = Math.round(c.clientHeight * q); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } g.viewport(0, 0, W, H);
    const { V, Z } = view(W / H); g.useProgram(sea.pr); const u = sea.u; g.uniform1i(u.tC, 0); g.uniform1i(u.tM, 1); g.uniform1i(u.tP, 2); g.uniform2f(u.uR, W, H); g.uniform2f(u.uV, ...V); g.uniform3f(u.uZ, ...Z, 1); g.uniform2f(u.uMs, v.x, v.y); g.uniform1f(u.uT, v.t); g.uniform1f(u.uIn, v.open); g.uniform1f(u.uNi, v.night); g.uniform1f(u.uDu, v.dusk); g.uniform1f(u.uSw, v.swell); g.uniform1f(u.uGo, v.go); g.uniform3f(u.uAt, Z[0] + (v.ax - .5) * V[0], Z[1] + (v.ay - .5) * V[1], 0); g.uniform1f(u.uPx, V[1] / H);
    g.bindBuffer(g.ARRAY_BUFFER, quad); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.drawArrays(g.TRIANGLES, 0, 3);
    if (D && v.go < .02) { g.useProgram(spray.pr); g.uniform2f(spray.u.uV, ...V); g.uniform3f(spray.u.uZ, ...Z, 1); g.uniform1f(spray.u.uH, H); g.uniform1f(spray.u.uNi, v.night); g.bindBuffer(g.ARRAY_BUFFER, dots); g.bufferData(g.ARRAY_BUFFER, D, g.DYNAMIC_DRAW); g.vertexAttribPointer(0, 4, g.FLOAT, false, 0, 0); g.drawArrays(g.POINTS, 0, D.length / 4); } } };
}
// how much of the sheet shows: always full, never past its edges, and the crest and the mountain are kept in
const A = 1.4918, IN = .988;
function view(as) { let h = IN, w = h * as; if (w > A * IN) { w = A * IN; h = w / as; } const x = w >= A * IN - .001 ? A / 2 : Math.min(A - w / 2 - .02, Math.max(w / 2 + .02, .70)), y = h > .9 ? .5 : Math.max(h / 2 + .022, Math.min(.5, .055 + h / 2)); return { V: [w, h], Z: [x, y] }; }

// Day, dusk and night by the sun over Britain. It only has to be believable, not exact.
function sun(d = new Date()) { const y = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5, de = -23.44 * Math.cos(2 * Math.PI * (y + 10) / 365.25) * Math.PI / 180, la = 51.5 * Math.PI / 180, H = ((d.getUTCHours() + d.getUTCMinutes() / 60) - 12) * Math.PI / 12; return Math.asin(Math.sin(la) * Math.sin(de) + Math.cos(la) * Math.cos(de) * Math.cos(H)) * 180 / Math.PI; }
const st = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// the whole printing the first time; after that it starts from the lines, with the menu already there
const seen = (() => { try { const s = sessionStorage.getItem('wave'); sessionStorage.setItem('wave', '1'); return s; } catch { return null; } })();
const V = { t: 20 + (Date.now() / 1000 % 60), x: 0, y: 0, open: calm ? 1 : seen ? .24 : 0, night: 0, dusk: 0, swell: 1, go: 0, ax: .8, ay: .3 }, want = { x: 0, y: 0, swell: 1 }; let forced = null, last = 0, P = null, gone = null;
function light(h = forced ?? sun()) { V.night = st(-1, -7, h); V.dusk = st(9, 1, h) * (1 - V.night * .6); root.classList.toggle('night', V.night > .43); }
const R = (() => { let s = 7; return () => (s = s * 16807 % 2147483647) / 2147483647; })(), DOTS = Array.from({ length: 150 }, () => ({ a: -R() * 7 }));
// off the claws, up a little, and then down with the wind behind them
function fling(dt, lean) { const D = new Float32Array(DOTS.length * 4); DOTS.forEach((d, i) => { d.a += dt; if (d.a > (d.l || 0)) { if (d.a > 0 && R() > .25 + .6 * lean) { d.a = -R() * .8; d.l = 0; } else { const k = R(); d.x = .64 + .23 * k + R() * .03; d.y = .20 + .20 * k * k + R() * .06; d.vx = .035 + .085 * R(); d.vy = -.035 + .05 * R(); d.s = .0022 + .0062 * R() ** 2.4; d.l = 1.6 + 2.6 * R(); d.a = 0; d.k = R(); } } const on = d.a >= 0 && d.a < d.l; if (on) { d.vy += .040 * dt; d.x += d.vx * dt * .8; d.y += d.vy * dt; } const e = on ? Math.min(1, d.a * 5, (d.l - d.a) * 1.6) : 0; D.set([on ? d.x : -9, on ? d.y : -9, (d.s || 0) * e, d.k || 0], i * 4); }); return D; }
function frame(t) { requestAnimationFrame(frame); const dt = Math.min(.1, (t - last) / 1000); last = t; if (document.hidden) return; step(dt); P.draw(V, V.open > .8 ? dots : null); }
let dots = null;
function step(dt) { const k = 1 - Math.exp(-dt * 1.8); for (const n of ['x', 'y', 'swell']) V[n] += (want[n] - V[n]) * k; V.t += dt * (.86 + .14 * V.swell); if (V.open < 1 && !gone) { V.open = Math.min(1, V.open + dt / (seen ? 2.5 : 3.4)); if (V.open > .62) root.classList.add('printed'); } const p = V.t * .72; dots = fling(dt, .5 + .5 * Math.sin(p + .55 * Math.sin(p))); if (gone) { gone.t += dt; const u = Math.min(1, gone.t / 1.0); V.open = gone.from + (.19 - gone.from) * (u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u)); V.go = Math.min(1, Math.max(0, gone.t - .88) / .74); if (V.go >= 1 && !gone.done) { gone.done = 1; location.href = gone.to; } } }
links.forEach((a, i) => { const up = v => () => { want.swell = v ? 1.25 + .5 * i / (links.length - 1) : 1; }; for (const e of ['pointerenter', 'focus']) a.addEventListener(e, up(1)); for (const e of ['pointerleave', 'blur']) a.addEventListener(e, up(0)); a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || a.target || !P || calm) return; e.preventDefault(); if (gone) return; { const r = a.getBoundingClientRect(); V.ax = (r.left + Math.min(r.width, 90) / 2) / innerWidth; V.ay = (r.top + r.height / 2) / innerHeight; } gone = { t: 0, to: a.href, from: V.open }; root.classList.add('going'); }); });
addEventListener('pointermove', e => { want.x = e.clientX / innerWidth - .5; want.y = e.clientY / innerHeight - .5; });
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
addEventListener('keydown', e => { const i = links.indexOf(document.activeElement), d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); links[(i + d + links.length) % links.length].focus(); } });
const img = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('could not load ' + s)); i.src = s; });
const flat = e => { console.warn('the sea is still:', e.message); root.classList.add('flat', 'printed'); };
light(); setInterval(() => light(), 60000); if (seen) root.classList.add('printed');
let ready; try { const p = build(); ready = Promise.all(['paint', 'maps', 'paper'].map(n => img(c.dataset[n]))).then(ims => { p.load(ims); P = p; if (calm) { root.classList.add('printed'); const once = () => { light(); P.draw(V, null); }; once(); addEventListener('resize', once); setInterval(once, 60000); } else requestAnimationFrame(t => { last = t; frame(t); }); }).catch(flat); } catch (e) { flat(e); }
window.wave = { V, step, light(h) { forced = h; light(); }, draw() { P.draw(V, V.open > .8 ? dots : null); }, get ready() { return ready; } };
