// The expansion's sound, made on the spot: wind, the steel, one deep blow, the dark running out, then nothing.
import { X } from './expand.js';
let ac, out; const LOUD = .42;
export function score() {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { return; }
  hush(); out = ac.createGain(); out.gain.value = LOUD; const press = ac.createDynamicsCompressor(); out.connect(press); press.connect(ac.destination); const n = ac.currentTime + .02;
  const amp = (at, pts) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, at); for (const [t, v] of pts) g.gain.exponentialRampToValueAtTime(Math.max(v, .0001), at + t); g.connect(out); return g; };
  const air = (at, len, f0, f1, q, pts) => { const k = ac.sampleRate * len | 0, b = ac.createBuffer(1, k, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < k; i++) { l = .97 * l + .03 * (Math.random() * 2 - 1); d[i] = l * 9; } const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = b; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + len); s.connect(f); f.connect(amp(at, pts)); s.start(at); };
  const tone = (at, len, f0, f1, pts) => { const o = ac.createOscillator(); o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len * .6); o.connect(amp(at, pts)); o.start(at); o.stop(at + len); };
  air(n, X.still + .1, 300, 1500, .8, [[X.still - .04, .4], [X.still + .08, .0001]]);
  air(n + X.still, 1.3, 140, 420, .8, [[.8, .5], [1.14, .8], [1.2, .0001]]); tone(n + X.still, 1.25, 34, 52, [[1, .35], [1.18, .0001]]);
  for (const [f, g] of [[2140, .05], [3420, .035], [5230, .02]]) tone(n + X.close + .05, .5, f, f * 1.01, [[.02, g], [.36, .0001]]);
  tone(n + X.blade, 1.2, 88, 30, [[.012, 1], [1.1, .0001]]); air(n + X.blade, .25, 1800, 300, .6, [[.008, .8], [.22, .0001]]);
  air(n + X.wide, .98, 90, 520, .7, [[.3, .7], [.9, 1.1], [.94, .0001]]); tone(n + X.wide, .95, 40, 64, [[.8, .6], [.93, .0001]]);
  air(n + X.rise, 1.7, 1500, 5200, 1.2, [[.7, .05], [1.6, .0001]]); tone(n + X.form - .1, 1.9, 110, 55, [[.12, .38], [1.8, .0001]]);
}
export function hush(quick) { if (out) { const o = out; out = null; o.gain.setTargetAtTime(0, ac.currentTime, quick ? .06 : .01); setTimeout(() => o.disconnect(), 500); } }
