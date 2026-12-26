// ASFA's front door. There are two ways in, the cuts and torii gates (gate.js) and the expansion (expand.js), and which
// one you get is chance. Both end on the exact picture Command opens with, and then the real ASFA takes over, full screen.
// Everything else is one click away in ASFA's own top bar.
import { createGate, T } from './gate.js';
import { score, hush, play } from './score.js';
const CSS = `
.leaving .ui,.leaving #song,.leaving #star,.expanding #tone{opacity:0!important;transition:opacity .16s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`;

export function createAsfa({ send, snap, still, expand, warm: rehearse }) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const gate = createGate(expand), home = '/'; let path = home, leaving = false, sent = false, ready = false, last = '', run = 0;
  const arrive = () => { if (!sent) { sent = true; send({ type: 'asfaOpen', path }); } };
  function warm() { if (ready || still || leaving) return; ready = true; gate.prepare(); rehearse(); }   // so the first cut doesn't stutter
  // Chance, but never the same one three times running. Only Command has the hive mind both ways end on, so other pages get the gates, ending in the dark.
  function choose(want) { const w = want || (path !== home ? 'gate' : run >= 2 ? (last === 'gate' ? 'expand' : 'gate') : Math.random() < .5 ? 'gate' : 'expand'); run = w === last ? run + 1 : 1; last = w; return w; }
  function enter(to = home, want) {
    if (leaving) return; path = to; warm(); leaving = true; sent = false; const way = still ? 'gate' : choose(want), img = way === 'gate' && !still ? snap() : null; document.body.classList.add('leaving'); document.body.classList.toggle('expanding', way === 'expand');
    send({ type: 'asfaLoad', path: path === home && !still ? '/?in=expand' : path });   // the page loads behind the passage, so it is ready on arrival
    if (still) arrive(); else { score(way); way === 'expand' ? expand.play(arrive) : gate.play(img, arrive, path === home); }
  }
  addEventListener('pointerdown', () => { if (leaving && !sent) { hush(true); arrive(); } }, true);   // a click skips the rest of the way
  // The app calls this once ASFA covers the screen (or could not open), so the desktop is whole again underneath.
  function back() { leaving = false; gate.clear(); expand.clear(); document.body.classList.remove('leaving', 'expanding'); }
  return { enter, back, sound: play, warm, gate, expand, T, get way() { return last; } };
}
