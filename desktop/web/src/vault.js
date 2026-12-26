// The Obsidian vault as constellations in the sky. Each note is a star, each link a faint line between them.
// Bright at night, a ghost of ink by day. Hover a star to read its name; click to unroll the note on a scroll.
import * as THREE from 'three';
import { U } from './common.js'; import { clockTex } from './sky.js';

const COL = { Projects: 0xffb347, Career: 0xff6b5e, Education: 0xb69cff, Skills: 0x8cc8ff, Knowledge: 0x8ff0dc,
  Learning: 0x7ee6a2, Life: 0xffe08a, Me: 0xffffff, People: 0xffffff, AIOS: 0xffffff, Daily: 0xaab4bf, History: 0xaab4bf };
// How much of the sky clock's digits cover a direction d: the same placing as in sky.js, slightly blurred for a clean edge.
// The stars travel with the camera but the sky dome (radius 300) doesn't, so first find where the line of sight meets the dome.
const BEHIND = `uniform sampler2D uClk; uniform float uZoom; uniform vec3 uCam;
  float behind(vec3 s){ vec3 d=normalize(uCam+s*(300.-dot(uCam,s))); vec2 q=(d.xy/max(-d.z,.001)-vec2(.115,.315))/vec2(.66,.264)+.5;
    if(d.z>=0.||q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;
    return smoothstep(.06,.45,textureLod(uClk,q,3.).a)*(1.-smoothstep(.05,.5,uZoom)); }`;
const R = 240, $ = s => document.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function createVault(scene, cam, send) {
  let nodes = [], byT = new Map(), edges = [], links = [], base = [], isLink = [], lookAt = 0, hover = -1, today = [], cur = null, vis = 0;
  const group = new THREE.Group(); group.renderOrder = 2; scene.add(group);
  // colour adds onto the sky; the alpha channel (the scene's depth) is left untouched
  const blend = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
    blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
  // Stars: a hard bright point, a soft halo, and four fine rays on the well-linked ones. Each keeps its own slow twinkle.
  const uni = { uVis: { value: 0 }, uT: { value: 0 }, uPx: { value: devicePixelRatio || 1 }, uOn: { value: 0 }, uClk: { value: clockTex }, uZoom: U.uZoom, uCam: U.uCam };
  const starMat = new THREE.ShaderMaterial({ ...blend, uniforms: uni,
    vertexShader: BEHIND + `attribute float size,seed,hot,big; attribute vec3 color; varying vec3 vC; varying float vA,vB;
      uniform float uVis,uT,uPx,uOn;
      void main(){ vC=color; vB=big; float tw=.78+.22*sin(uT*(.7+seed*1.9)+seed*40.)*(1.-.4*big);
        vA=uVis*tw*mix(1.,.3+.9*hot,uOn)*(1.-.93*behind(normalize(position))*(1.-hot)); gl_PointSize=size*(1.+hot*.5)*uPx; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec3 vC; varying float vA,vB;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=dot(p,p); if(r>1.)discard; float e=1.-r;
        float core=exp(-r*mix(26.,120.,vB)),halo=exp(-r*mix(4.,11.,vB))*.34*e; vec2 q=abs(p); float ray=vB*(exp(-q.y*38.-q.x*3.6)+exp(-q.x*38.-q.y*3.6))*.55*e;
        gl_FragColor=vec4(mix(vC,vec3(1.),core*.75)*(core*2.6+halo*1.3+ray*1.2),min(1.,vA*(core*1.5+halo+ray))); }` });
  // Lines: only the figure of each constellation. A glint travels along every one now and then.
  const lineMat = new THREE.ShaderMaterial({ ...blend, uniforms: uni,
    vertexShader: `attribute vec3 color; attribute float a,t,k; varying vec3 vC,vD; varying float vA,vT,vK; uniform float uVis;
      void main(){ vC=color; vD=position; vA=a*uVis; vT=t; vK=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: BEHIND + `uniform float uT; varying vec3 vC,vD; varying float vA,vT,vK; void main(){ float f=fract(uT*.045+vK)*5.,d=vT-f,g=exp(-d*d*(d<0.?26.:260.))*step(f,1.4);
      float ends=smoothstep(0.,.1,vT)*smoothstep(1.,.9,vT); gl_FragColor=vec4(mix(vC,vec3(1.),g*.7),min(1.,vA*(.35+.65*ends)*(1.+g*2.6))*(1.-.96*behind(normalize(vD)))); }` });
  // Mist: a breath of colour behind each constellation, so the areas read apart at a glance.
  const mistMat = new THREE.ShaderMaterial({ ...blend, uniforms: { ...uni, uNoise: U.uNoise }, side: THREE.DoubleSide,
    vertexShader: `attribute vec3 color; attribute float k; varying vec2 vU; varying vec3 vC,vD; varying float vK; void main(){ vU=uv*2.-1.; vC=color; vK=k; vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: BEHIND + `uniform float uVis,uT; uniform sampler2D uNoise; varying vec2 vU; varying vec3 vC,vD; varying float vK;
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(uNoise,(i+f+.5)/256.).r; } float fb(vec2 p){ return .5*n2(p)+.25*n2(p*2.1+7.)+.125*n2(p*4.3+3.)+.07*n2(p*8.7+9.); }
      void main(){ vec2 p=vU+.35*(vec2(fb(vU*1.7+vK*19.),fb(vU*1.7+vK*31.+5.))-.47); float r=dot(p,p),m=fb(vU*2.6+vK*50.+uT*.012); float a=smoothstep(1.,.0,r)*smoothstep(.3,.72,m)*uVis*.075; gl_FragColor=vec4(mix(vC,vec3(.62,.76,.95),.5)*(.6+m),a*(1.-.7*behind(normalize(vD)))); }` });
  // One shooting star at a time, rarely.
  const metMat = new THREE.ShaderMaterial({ ...blend, side: THREE.DoubleSide, uniforms: { ...uni, uM: { value: -1 } }, vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float uM,uVis; varying vec2 vU; void main(){ float h=uM*1.45,d=h-vU.x,a=step(0.,d)*exp(-d*7.)*exp(-pow((vU.y-.5)*9.,2.)*(1.+d*4.))*smoothstep(0.,.1,uM)*smoothstep(1.,.6,uM); gl_FragColor=vec4(vec3(.86,.94,1.)*(1.+2.*exp(-d*60.)),a*uVis); }` });
  const met = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), metMat); met.frustumCulled = false; met.renderOrder = 5; met.visible = false; let metT = 0, metAt = 14;
  let stars = null, lines = null, tree = [];

  // Each area of the vault gets its own patch of sky, sized by how much is in it. Patches settle side by side without touching;
  // inside one, linked notes sit close and the rest keep their distance.
  function layout(list, deg) {
    const by = new Map(); list.forEach((o, i) => { const f = o.f || 'Home'; (by.get(f) || by.set(f, []).get(f)).push(i); });
    // very small areas share one patch
    const small = [...by].filter(([, v]) => v.length < 3); if (small.length > 1) { const all = small.flatMap(([f, v]) => (by.delete(f), v)); by.set('Me', (by.get('Me') || []).concat(all)); }
    const G = [...by].sort((a, b) => b[1].length - a[1].length).map(([f, v], i) => ({ f, v, r: .13 + .062 * Math.sqrt(v.length), x: Math.cos(i * 2.4) * (.3 + .2 * i), y: Math.sin(i * 2.4) * .3 }));
    for (let it = 0; it < 500; it++) { G.forEach((a, i) => { a.x *= .996; a.y *= .985; G.forEach((b, j) => { if (j <= i) return; let dx = b.x - a.x, dy = (b.y - a.y) * 1.25, d = Math.hypot(dx, dy) + 1e-4, o = (a.r + b.r) * 1.04 - d; if (o > 0) { const q = o * .5 / d; a.x -= dx * q; b.x += dx * q; a.y -= dy * q * .8; b.y += dy * q * .8; } }); a.y = Math.max(-.62 + a.r, Math.min(.62 - a.r, a.y)); }); }
    const x = new Float32Array(list.length), y = new Float32Array(list.length); tree = [];
    G.forEach((g, gi) => { const n = g.v.length, X = [], Y = []; g.v.sort((a, b) => deg[b] - deg[a]);
      g.v.forEach((_, i) => { const a = i * 2.39996 + gi, r = Math.sqrt((i + .3) / n); X.push(Math.cos(a) * r); Y.push(Math.sin(a) * r); });
      const at = new Map(g.v.map((v, i) => [v, i])), E = edges.filter(([a, b]) => at.has(a) && at.has(b)).map(([a, b]) => [at.get(a), at.get(b)]), gap = 1.55 / Math.sqrt(n);
      for (let it = 0; it < 260; it++) { const t = .06 * (1 - it / 260), fx = new Float32Array(n), fy = new Float32Array(n);
        for (let i = 0; i < n; i++) { fx[i] -= X[i] * .25; fy[i] -= Y[i] * .25; for (let j = i + 1; j < n; j++) { const dx = X[i] - X[j], dy = Y[i] - Y[j], d = Math.hypot(dx, dy) + 1e-3, f = Math.min(3, (gap / d) ** 3) * .5; fx[i] += dx / d * f; fy[i] += dy / d * f; fx[j] -= dx / d * f; fy[j] -= dy / d * f; } }
        for (const [a, b] of E) { const dx = X[b] - X[a], dy = Y[b] - Y[a], d = Math.hypot(dx, dy) + 1e-3, f = (d - gap) * .3; fx[a] += dx / d * f; fy[a] += dy / d * f; fx[b] -= dx / d * f; fy[b] -= dy / d * f; }
        for (let i = 0; i < n; i++) { const m = Math.hypot(fx[i], fy[i]) || 1, c = Math.min(m * .2, t) / m; X[i] += fx[i] * c; Y[i] += fy[i] * c; } }
      const R0 = Math.max(...X.map((v, i) => Math.hypot(v, Y[i])), .001) * 1.06; g.v.forEach((v, i) => { X[i] /= R0; Y[i] /= R0; x[v] = g.x + X[i] * g.r; y[v] = g.y + Y[i] * g.r; });
      // the figure: the shortest set of lines that joins every star, favouring real links (a minimum spanning tree)
      const linked = new Set(E.map(([a, b]) => a < b ? a + ',' + b : b + ',' + a)), dist = Array(n).fill(1e9), from = Array(n).fill(-1), done = Array(n).fill(false); dist[0] = 0;
      for (let q = 0; q < n; q++) { let u = -1; for (let i = 0; i < n; i++) if (!done[i] && (u < 0 || dist[i] < dist[u])) u = i; done[u] = true; if (from[u] >= 0) tree.push([g.v[from[u]], g.v[u]]);
        for (let i = 0; i < n; i++) if (!done[i]) { const d = Math.hypot(X[i] - X[u], Y[i] - Y[u]) * (linked.has(u < i ? u + ',' + i : i + ',' + u) ? .55 : 1); if (d < dist[i]) { dist[i] = d; from[i] = u; } } } });
    const w = Math.max(...G.map(g => Math.abs(g.x) + g.r)), h = Math.max(...G.map(g => Math.abs(g.y) + g.r)), half = .47 * Math.min(1.5, Math.max(1, innerWidth / innerHeight / 1.54)), dir = (u, v) => { const az = -.255 + half + u / w * half, el = .35 + v / h * .15; return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).multiplyScalar(R); };
    return { pos: list.map((_, i) => dir(x[i], y[i])), areas: G.map((g, i) => ({ f: g.f, n: g.v.length, k: (i * .618) % 1, q: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => dir(g.x + a * g.r * 1.55, g.y + b * g.r * 1.55)), p: dir(g.x, g.y) })) };
  }

  let raw = null;
  function build(list) {
    raw = list; hover = -1; lookAt = 0;
    group.clear(); byT = new Map(list.map((o, i) => [o.t.toLowerCase(), i])); edges = [];
    const seen = new Set();
    list.forEach((o, i) => o.l.forEach(t => { const j = byT.get(t.toLowerCase()); if (j == null || j === i) return;
      const k = i < j ? i + ',' + j : j + ',' + i; if (!seen.has(k)) { seen.add(k); edges.push([i, j]); } }));
    const deg = new Array(list.length).fill(0); edges.forEach(([a, b]) => { deg[a]++; deg[b]++; });
    const { pos, areas } = layout(list, deg);
    nodes = list.map((o, i) => ({ ...o, p: pos[i], deg: deg[i], c: new THREE.Color(COL[o.f] ?? 0xdfe6ee) }));
    const g = new THREE.BufferGeometry(), N = nodes.length, best = new Set(areas.flatMap(a => nodes.map((o, i) => [o, i]).filter(([o]) => (o.f || 'Home') === a.f).sort((p, q) => q[0].deg - p[0].deg).slice(0, a.n > 14 ? 2 : 1).map(q => q[1]))), rays = nodes.map((_, i) => best.has(i) ? 1 : 0);
    g.setAttribute('big', new THREE.Float32BufferAttribute(rays, 1));
    g.setAttribute('position', new THREE.Float32BufferAttribute(nodes.flatMap(o => o.p.toArray()), 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(nodes.flatMap(o => o.c.toArray()), 3));
    g.setAttribute('size', new THREE.Float32BufferAttribute(nodes.map((o, i) => rays[i] ? 34 + Math.min(18, o.deg) : 9 + Math.min(7, Math.sqrt(o.deg) * 1.9)), 1));
    g.setAttribute('seed', new THREE.Float32BufferAttribute(nodes.map((o, i) => (i * 0.618) % 1), 1));
    g.setAttribute('hot', new THREE.Float32BufferAttribute(new Float32Array(N), 1));
    stars = new THREE.Points(g, starMat); stars.frustumCulled = false;
    // the figures first, then every real link, which stays unseen until you point at one of its ends
    const inTree = new Set(tree.map(([a, b]) => a < b ? a + ',' + b : b + ',' + a)), rest = edges.filter(([a, b]) => !inTree.has(a + ',' + b)); links = tree.concat(rest); base = links.map((_, i) => i < tree.length ? .4 : 0);
    const real = new Set(edges.map(e => e.join())); isLink = links.map(([a, b]) => real.has(a < b ? a + ',' + b : b + ',' + a));
    const lg = new THREE.BufferGeometry(), lp = [], lc = [], la = [], lt = [], lk = [];
    links.forEach(([a, b], i) => { lp.push(...nodes[a].p.toArray(), ...nodes[b].p.toArray());
      const c = nodes[a].c.clone().lerp(nodes[b].c, .5).lerp(new THREE.Color(0xdfeaf2), .35); lc.push(...c.toArray(), ...c.toArray()); la.push(base[i], base[i]); lt.push(0, 1); const k = (i * .618) % 1; lk.push(k, k); });
    const f = (k, v, n) => lg.setAttribute(k, new THREE.Float32BufferAttribute(v, n)); f('position', lp, 3); f('color', lc, 3); f('a', la, 1); f('t', lt, 1); f('k', lk, 1);
    lines = new THREE.LineSegments(lg, lineMat); lines.frustumCulled = false;
    const mg = new THREE.BufferGeometry(), mp = [], mu = [], mc = [], mk = []; areas.forEach(a => { const c = new THREE.Color(COL[a.f] ?? 0xdfe6ee); for (const q of [0, 1, 2, 0, 2, 3]) { mp.push(...a.q[q].toArray()); mu.push(...[[0, 0], [1, 0], [1, 1], [0, 1]][q]); mc.push(...c.toArray()); mk.push(a.k); } });
    mg.setAttribute('position', new THREE.Float32BufferAttribute(mp, 3)); mg.setAttribute('uv', new THREE.Float32BufferAttribute(mu, 2)); mg.setAttribute('color', new THREE.Float32BufferAttribute(mc, 3)); mg.setAttribute('k', new THREE.Float32BufferAttribute(mk, 1));
    const mist = new THREE.Mesh(mg, mistMat); mist.frustumCulled = false; mist.renderOrder = 4; stars.renderOrder = lines.renderOrder = 5; group.add(mist, lines, stars, met);
  }

  function setHover(i) {
    if (i === hover || !stars) return; hover = i;
    const h = stars.geometry.attributes.hot, a = lines.geometry.attributes.a;
    h.array.fill(0); for (let k = 0; k < base.length; k++) a.array[k * 2] = a.array[k * 2 + 1] = i < 0 ? base[k] : base[k] * .3; lookAt = i < 0 ? 0 : 1;
    if (i >= 0) { h.array[i] = 1; links.forEach(([x, y], k) => { if (isLink[k] && (x === i || y === i)) { a.array[k * 2] = a.array[k * 2 + 1] = .95; h.array[x === i ? y : x] = .75; } }); }
    h.needsUpdate = a.needsUpdate = true;
    const lab = $('#star');
    if (i < 0) lab.classList.remove('on'); else { lab.textContent = nodes[i].t; lab.classList.add('on'); }
  }
  const tmp = new THREE.Vector3();
  function nearest(x, y) {
    if (vis < .3 || !nodes.length || document.body.classList.contains('open') || document.body.classList.contains('leaf')) return -1;
    let best = -1, bd = 15 * 15;
    for (let i = 0; i < nodes.length; i++) {
      tmp.copy(nodes[i].p).add(group.position).project(cam); if (tmp.z > 1) continue;
      const sx = (tmp.x + 1) / 2 * innerWidth, sy = (1 - tmp.y) / 2 * innerHeight, d = (sx - x) ** 2 + (sy - y) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    if (best >= 0) { tmp.copy(nodes[best].p).add(group.position).project(cam);
      const l = $('#star'); l.style.left = ((tmp.x + 1) / 2 * innerWidth) + 'px'; l.style.top = ((1 - tmp.y) / 2 * innerHeight) + 'px'; }
    return best;
  }

  // ---- the note scroll ----
  function md(src) {
    src = src.replace(/^---\n[\s\S]*?\n---\n/, '');
    const out = [], L = src.split('\n'); let list = null, table = null, code = false;
    const inline = s => esc(s).replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (_, t, a) => `<a class="wl${byT.has(t.toLowerCase()) ? '' : ' miss'}" data-t="${esc(t)}">${esc(a || t)}</a>`)
      .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a class="ext" data-u="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\{([^}]+)\}/g, '<mark>{$1}</mark>');
    const flush = () => { if (list) { out.push(`</${list}>`); list = null; } if (table) { out.push('</table>'); table = null; } };
    for (const raw of L) {
      const l = raw.trimEnd();
      if (l.startsWith('```')) { flush(); code = !code; out.push(code ? '<pre>' : '</pre>'); continue; }
      if (code) { out.push(esc(l)); continue; }
      let m;
      if ((m = l.match(/^(#{1,3})\s+(.*)/))) { flush(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); }
      else if (/^\|.*\|$/.test(l)) { if (/^\|[\s:-]+\|/.test(l) && !/[a-z0-9]/i.test(l)) continue;
        if (!table) { if (list) { out.push(`</${list}>`); list = null; } out.push('<table>'); table = 1; }
        out.push('<tr>' + l.slice(1, -1).split('|').map(c => `<td>${inline(c.trim())}</td>`).join('') + '</tr>'); }
      else if ((m = l.match(/^\s*[-*]\s+(.*)/)) || (m = l.match(/^\s*\d+\.\s+(.*)/))) {
        const t = /^\s*\d+\./.test(l) ? 'ol' : 'ul'; if (table) { out.push('</table>'); table = null; }
        if (list !== t) { if (list) out.push(`</${list}>`); out.push(`<${t}>`); list = t; } out.push(`<li>${inline(m[1])}</li>`); }
      else if (/^>\s?/.test(l)) { flush(); out.push(`<blockquote>${inline(l.replace(/^>\s?/, ''))}</blockquote>`); }
      else if (!l.trim()) flush();
      else { flush(); out.push(`<p>${inline(l)}</p>`); }
    }
    flush(); return out.join('');
  }
  function panel(on) { document.body.classList.toggle('leaf', on); if (on) { setHover(-1); if (!cur) index(); } else { cur = null; } }
  function index() {
    cur = null; $('#lt').textContent = 'Notes'; $('#lobs').hidden = true;
    const q = $('#lfind').value.trim().toLowerCase();
    const list = (q ? nodes.filter(o => o.t.toLowerCase().includes(q) || o.f.toLowerCase().includes(q)) : [...nodes].sort((a, b) => b.deg - a.deg).slice(0, 40));
    $('#lbody').innerHTML = (today.length && !q ? `<h3>Today's 3</h3><ol>${today.map(t => `<li>${md(t).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ol>` : '') +
      `<h3>${q ? 'Found' : 'Most linked'}</h3><ul class="idx">${list.map(o => `<li><a class="wl" data-t="${esc(o.t)}">${esc(o.t)}</a><span>${esc(o.f || 'Home')}</span></li>`).join('') || '<li>No note by that name.</li>'}</ul>`;
    $('#lfind').parentElement.hidden = false;
  }
  function open(t) { send({ type: 'note', title: t }); document.body.classList.add('leaf'); setHover(-1); }
  function show(m) {
    if (!m.text) { $('#lbody').innerHTML = `<p>Couldn't open “${esc(m.title)}”.</p>`; return; }
    cur = m.title; $('#lt').textContent = m.title; $('#lobs').hidden = false; $('#lfind').parentElement.hidden = true;
    $('#lbody').innerHTML = md(m.text.replace(/^(---\n[\s\S]*?\n---\n)?\s*#\s+[^\n]*\n/, '')); $('#lbody').scrollTop = 0;
  }
  // a different screen shape gets its own arrangement
  let shape = innerWidth / innerHeight, wait = 0; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => { const q = innerWidth / innerHeight; if (Math.abs(q - shape) > .15 && raw) { shape = q; build(raw); } }, 400); });
  // wiring
  $('#lbody').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.t) open(a.dataset.t); else if (a.dataset.u) send({ type: 'url', url: a.dataset.u }); });
  $('#lclose').onclick = () => panel(false);
  $('#lback').onclick = () => { if (cur) index(); else panel(false); };
  $('#lobs').onclick = () => cur && send({ type: 'obsidian', title: cur });
  $('#lfind').oninput = index;
  $('#lcap').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const v = e.target.value.trim();
    if (v) { send({ type: 'capture', text: v }); e.target.value = ''; e.target.placeholder = 'Saved to today\u2019s note \u2713'; setTimeout(() => e.target.placeholder = 'Jot a note \u2014 Enter saves it to today', 2400); } } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('leaf')) { e.stopPropagation(); panel(false); } }, true);
  function setToday(list) {
    today = list || []; const el = $('#today3');
    el.innerHTML = today.length ? today.map(t => `<li><span>${esc(t.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, '$1').replace(/\*\*/g, ''))}</span></li>`).join('') : '';
  }

  return { group,
    get count() { return nodes.length; },
    receive(m) {
      if (m.type === 'vault') { m.notes = m.notes.filter(o => o.f !== 'Daily' && o.f !== 'History'); const key = JSON.stringify(m.notes.map(o => [o.t, o.l.length])); if (key !== this._k) { this._k = key; build(m.notes); } setToday(m.today); if (!cur && document.body.classList.contains('leaf')) index(); }
      else if (m.type === 'noteText') show(m);
    },
    // brightness: full at night, a faint ghost by day, gone while a duel or cut plays
    tick(dt, time, hidden) {
      group.position.copy(cam.position);
      const want = hidden ? 0 : .16 + .84 * (1 - Math.min(1, U.uDay.value * 1.6));
      vis += (want - vis) * Math.min(1, dt * 2); uni.uVis.value = vis; uni.uT.value = time; uni.uOn.value += (lookAt - uni.uOn.value) * Math.min(1, dt * 6);
      metT += dt; if (metT > metAt && vis > .6) { metT = 0; metAt = 18 + Math.random() * 40; const az = -.35 + Math.random() * .8, el = .42 + Math.random() * .12, d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); met.position.copy(d).multiplyScalar(R); met.lookAt(cam.position.clone().sub(group.position)); met.rotateZ(-.35 - Math.random() * .5 + (Math.random() < .4 ? Math.PI + .8 : 0)); met.scale.set(62, 5, 1); met.visible = true; }
      if (met.visible) { metMat.uniforms.uM.value = metT / .95; if (metT > .95) met.visible = false; }
      group.visible = vis > .01;
    },
    move(x, y) { const i = nearest(x, y); setHover(i); return i >= 0; },
    click(x, y) { const i = nearest(x, y); if (i < 0) return false; open(nodes[i].t); return true; },
    panel, open,
  };
}
