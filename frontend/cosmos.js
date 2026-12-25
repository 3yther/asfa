// The Cosmos screen: the menu on the left, the black hole on the right. Moving down the menu tips you further over the disk;
// choosing something drops you in.
import { createHole } from './hole.js';
const $ = s => document.querySelector(s), c = $('#hole'), links = [...document.querySelectorAll('#menu a')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let H = null; try { H = createHole(c, { quality: 1 }); } catch (e) { console.warn('black hole unavailable:', e.message); } if (!H) document.body.classList.add('flat');
const narrow = () => innerWidth < 820 || innerWidth < innerHeight, home = () => ({ mid: narrow() ? [0, .2] : [Math.min(.3, .16 * innerWidth / innerHeight), .02], dist: narrow() ? 40 : 20, tilt: .115, roll: -.16, glow: 1 });
const now = { ...home() }, to = { ...home() }; let px = 0, py = 0, turn = 0, sx = 0, sy = 0, fall = null, last = 0, t0 = performance.now();
function aim(i) { Object.assign(to, home()); if (i < 0) return; const k = i / (links.length - 1); to.tilt = .07 + .36 * k; to.roll = -.2 + .26 * k; to.dist = narrow() ? 36 : 17.5; to.glow = 1.16; }
links.forEach((a, i) => { for (const e of ['pointerenter', 'focus']) a.addEventListener(e, () => aim(i)); for (const e of ['pointerleave', 'blur']) a.addEventListener(e, () => aim(-1)); a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || a.target || !H || calm) return; e.preventDefault(); if (fall) return; fall = { t: performance.now(), to: a.href, d: now.dist, m: [...now.mid], tilt: now.tilt }; document.body.classList.add('falling'); }); });
addEventListener('pointermove', e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
addEventListener('pageshow', e => { if (e.persisted) location.reload(); }); addEventListener('resize', () => aim(-1));
addEventListener('keydown', e => { const i = links.indexOf(document.activeElement), d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); links[(i + d + links.length) % links.length].focus(); } });
let open = calm ? 1 : 0;
function frame(t) { const ms = Math.min(100, t - last), dt = ms / 1000; last = t; if (!document.hidden) { H.pace(ms); const k = 1 - Math.exp(-dt * 1.9); for (const n of ['dist', 'tilt', 'roll', 'glow']) now[n] += (to[n] - now[n]) * k; now.mid = now.mid.map((v, i) => v + (to.mid[i] - v) * k); sx += (px - sx) * k; sy += (py - sy) * k; turn += dt * .012;
    open = Math.min(1, open + dt / 2.6); const o = 1 - Math.pow(1 - open, 3), V = H.V; V.mid = [...now.mid]; V.dist = now.dist + (1 - o) * 26; V.tilt = now.tilt + sy * .07 + (1 - o) * .3; V.turn = turn + sx * .16; V.roll = now.roll; V.glow = now.glow; V.dim = 1 - Math.min(1, open * 2.2); V.fall = 0;
    if (fall) { const f = Math.min(1, (t - fall.t) / 1450), e = f * f * f; V.dist = fall.d * (1 - e) + 2.2 * e; V.mid = fall.m.map(v => v * (1 - Math.min(1, f * 1.5)) ** 2); V.roll += e * 1.5; V.fall = f; V.fov = .92 + .5 * e; V.dim = Math.max(0, (f - .8) / .2); if (f >= 1 && !fall.gone) { fall.gone = 1; location.href = fall.to; } }
    H.draw((t - t0) / 1000 + 40); } requestAnimationFrame(frame); }
if (H) { if (calm) { Object.assign(H.V, home()); const once = () => { Object.assign(H.V, home()); H.draw(40); }; once(); addEventListener('resize', once); } else requestAnimationFrame(t => { last = t; frame(t); }); }
window.cosmos = { get H() { return H; } };
