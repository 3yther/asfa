// The sound of both ways in, made on the spot: nothing is loaded. Steel, wind, air, one deep blow and the light opening.
// `play(ac, out, way, at)` writes the whole thing onto any audio clock, so it can be mixed offline as well as played.
import { X } from './expand.js';
import { T, PASSES } from './gate.js';
let ac, out; const LOUD = .5;

export function play(ac, dest, way, n) {
  const sr = ac.sampleRate, dry = ac.createGain(), wet = ac.createGain(), hall = ac.createConvolver(); dry.connect(dest); wet.gain.value = .34; dry.connect(wet); wet.connect(hall); hall.connect(dest);
  { const k = sr * 2.2 | 0, b = ac.createBuffer(2, k, sr); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; for (let i = 0; i < k; i++) { const e = Math.exp(-i / sr * 2.9), w = Math.max(.12, .75 * Math.exp(-i / sr * 2.2)); l += w * (Math.random() * 2 - 1 - l); d[i] = l * e; } } hall.buffer = b; }
  const noise = ac.createBuffer(1, sr * 3 | 0, sr); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  // pts: [seconds after `at`, level]
  const amp = (at, pts, pan = 0, to = dry) => { const g = ac.createGain(), p = ac.createStereoPanner(); p.pan.value = pan; g.gain.setValueAtTime(.0001, at); for (const [t, v] of pts) g.gain.exponentialRampToValueAtTime(Math.max(v, .0001), at + t); g.connect(p); p.connect(to); return g; };
  const air = (at, len, f0, f1, q, pts, { pan = 0, type = 'bandpass', bend = 1 } = {}) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + len * bend); s.connect(f); f.connect(amp(at, pts, pan)); s.start(at, Math.random() * 2); s.stop(at + len + .05); };
  const tone = (at, len, f0, f1, pts, { pan = 0, type = 'sine', bend = .6 } = {}) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len * bend); o.connect(amp(at, pts, pan)); o.start(at); o.stop(at + len + .02); };
  // steel through air: a hiss that climbs, and the blade's own ring after it
  const cut = (at, g, pan, ring = 1) => { g *= 1.9; air(at - .035, .15, 1400, 7800, 1.1, [[.03, g * .9], [.06, g * .5], [.14, .0001]], { pan, bend: .5 }); air(at, .2, 5200, 2400, 3, [[.006, g * .45], [.19, .0001]], { pan: -pan }); for (const [f, k, l] of [[2637, .09, .7], [3951, .06, .55], [5870, .045, .4], [7912, .03, .28]]) tone(at, l * ring, f * (1 + pan * .02), f * (1 + pan * .02) * .996, [[.004, k * g], [l * ring, .0001]], { pan: pan * .6 }); };
  // a blow you feel more than hear: no drum in it, only weight
  const blow = (at, g, f0 = 92, f1 = 27, len = 1.5) => { g *= .82; tone(at, len, f0, f1, [[.008, g], [.25, g * .7], [len, .0001]], { bend: .35 }); tone(at, len * .7, f0 * 1.5, f1 * 1.5, [[.006, g * .35], [len * .6, .0001]], { bend: .25 }); air(at, .5, 900, 90, .5, [[.006, g * .5], [.45, .0001]], { type: 'lowpass', bend: .4 }); };
  const glass = (at, g) => { air(at, .34, 6400, 3000, .7, [[.004, g], [.09, g * .4], [.32, .0001]]); for (let i = 0; i < 46; i++) { const t = at + Math.pow(Math.random(), 2.1) * .95, f = 2300 + Math.random() * 6200, l = .05 + Math.random() * .22; tone(t, l, f, f * .995, [[.002, g * (.02 + .07 * Math.random()) * (1 - (t - at) * .7)], [l, .0001]], { pan: Math.random() * 1.6 - .8 }); } };
  // everything drawn in to a point, then let go
  const draw = (a, b, g) => { const l = b - a; air(a, l, 260, 5200, 1.4, [[l * .55, g * .22], [l * .96, g * .95], [l, .0001]]); for (const [f, k] of [[110, 1], [164.8, .7], [220, .5]]) tone(a, l, f, f * 4, [[l * .5, g * .035 * k], [l * .96, g * .15 * k], [l, .0001]], { type: 'triangle', bend: 1 }); tone(a, l, 38, 74, [[l * .9, g * .5], [l, .0001]], { bend: 1 }); };
  const open = at => { blow(at, 1.15, 118, 30, 2.3); air(at, 1.4, 7000, 420, .5, [[.006, .75], [.2, .30], [1.3, .0001]], { bend: .7 });
    for (const [f, k, d] of [[220, .10, 0], [329.6, .085, .02], [440, .07, .04], [554.4, .055, .07], [659.3, .05, .1], [987.8, .03, .14]]) for (const u of [-1, 1]) tone(at + d, 2.6, f * (1 + u * .0022), f * (1 + u * .0022), [[.05, k], [.7, k * .55], [2.5, .0001]], { pan: u * .5, type: f < 400 ? 'triangle' : 'sine' });
    for (let i = 0; i < 34; i++) { const t = at + .06 + Math.pow(Math.random(), 1.4) * .95, f = [1318.5, 1760, 2217.5, 2637, 3520, 4435][Math.random() * 6 | 0]; tone(t, .3, f, f, [[.004, .022 * (1.1 - (t - at) * .8)], [.28, .0001]], { pan: Math.random() * 1.8 - .9 }); } };

  if (way === 'gate') {
    T.cuts.forEach((c, i) => { const last = i === T.cuts.length - 1; cut(n + c + .02, i === 0 ? 1 : .5 + i * .06, i % 2 ? .55 : -.55, i === 0 ? 1.5 : .8); tone(n + c + .02, .16, i ? 150 : 110, 48, [[.004, i ? .32 : .75], [.15, .0001]]); if (last) tone(n + T.ink, .12, 1200, 900, [[.002, .10], [.1, .0001]], { type: 'triangle' }); });
    blow(n + T.fall, 1.1, 96, 29, 1.2); glass(n + T.fall, .62);
    air(n + T.fall + .1, T.out - T.fall - .1, 180, 1500, .7, [[.5, .16], [1.2, .34], [T.out - T.fall - .12, .85], [T.out - T.fall - .1, .0001]], { bend: 1 });
    PASSES.forEach((p, i) => { if (p < T.fall + .1) return; const near = (PASSES[i + 1] || T.out) - p, l = Math.min(.34, Math.max(.07, near * 1.5)), s = i % 2 ? 1 : -1, g = .55 + .75 * i / PASSES.length; air(n + p - l * .55, l * 1.3, 420 + i * 34, 210 + i * 12, 1.1, [[l * .5, g], [l * 1.25, .0001]], { pan: s * .5, bend: 1 }); tone(n + p - .01, Math.max(.07, l * .7), 84 + i * 2, 44, [[.01, g * .55], [Math.max(.06, l * .65), .0001]]); });
    draw(n + T.draw, n + T.form + .02, .85); open(n + T.burst);
  } else {
    air(n, X.still + .06, 260, 1900, .8, [[X.still - .04, .42], [X.still + .05, .0001]], { bend: 1 }); tone(n + X.still, .5, 64, 36, [[.006, .6], [.45, .0001]]);
    air(n + X.still, 1.24, 130, 520, .8, [[.7, .34], [X.blade - X.still - .06, .6], [X.blade - X.still - .02, .0001]], { bend: 1 }); tone(n + X.still, X.blade - X.still, 33, 58, [[.9, .42], [X.blade - X.still - .02, .0001]], { bend: 1 });
    air(n + X.close + .03, .26, 2200, 6400, 6, [[.03, .16], [.22, .22], [.26, .0001]], { bend: 1 }); for (const [f, g] of [[2140, .05], [3420, .035], [5230, .02]]) tone(n + X.close + .05, .5, f, f * 1.01, [[.02, g], [.36, .0001]]);
    cut(n + X.blade + .02, 1.25, .2, 1.9); tone(n + X.blade, .3, 130, 44, [[.004, .7], [.28, .0001]]);                 // the strike, and then he holds it
    blow(n + X.wide, 1.2, 104, 25, 1.7); air(n + X.wide, .72, 2600, 240, .5, [[.01, .8], [.25, .42], [.7, .0001]], { bend: .8 });   // what it does
    air(n + X.wide + .1, 1.1, 480, 1500, .6, [[.3, .30], [.8, .16], [1.05, .0001]]); for (let i = 0; i < 40; i++) { const t = n + X.wide + .1 + Math.random() * 1.1; air(t, .03, 2600 + Math.random() * 3000, 1600, 2, [[.002, .05 + .14 * Math.random()], [.028, .0001]], { pan: Math.random() * 1.6 - .8 }); }   // the sky burning
    draw(n + X.rise, n + X.form + .02, .85); open(n + X.burst);
  }
}
export function score(way) {
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { return; }
  hush(); const press = ac.createDynamicsCompressor(); press.threshold.value = -14; press.ratio.value = 5; press.attack.value = .003; press.release.value = .18; out = ac.createGain(); out.gain.value = LOUD; press.connect(out); out.connect(ac.destination); play(ac, press, way, ac.currentTime + .02);
}
export function hush(quick) { if (out) { const o = out; out = null; o.gain.setTargetAtTime(0, ac.currentTime, quick ? .06 : .01); setTimeout(() => o.disconnect(), 500); } }
