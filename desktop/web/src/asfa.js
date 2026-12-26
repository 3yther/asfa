// ASFA's front door. Press ASFA and the way in (gate.js) plays, then hands over to the real ASFA, full screen, on Command.
// Everything else is one click away in ASFA's own top bar.
import { createGate, T } from './gate.js';
const CSS = `
.leaving .ui,.leaving #song,.leaving #star{opacity:0!important;transition:opacity .1s!important}
#gate{position:fixed;inset:0;width:100%;height:100%;z-index:50;display:none;background:#05080d}#gate.on{display:block}`;

export function createAsfa({ send, snap, still }) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const gate = createGate(), home = '/'; let path = home, leaving = false, sent = false, ready = false;
  const arrive = () => { if (!sent) { sent = true; send({ type: 'asfaOpen', path }); } };
  function warm() { if (ready || still || leaving) return; ready = true; gate.prepare(); }   // so the first cut doesn't stutter
  function enter(to = home) {
    if (leaving) return; path = to; warm(); leaving = true; sent = false; const img = snap(); document.body.classList.add('leaving');
    send({ type: 'asfaLoad', path });   // the page loads behind the passage, so it is ready on arrival
    if (still) arrive(); else gate.play(img, arrive);
  }
  addEventListener('pointerdown', () => { if (leaving) arrive(); }, true);   // a click skips the rest of the way
  // The app calls this once ASFA covers the screen (or could not open), so the desktop is whole again underneath.
  function back() { leaving = false; gate.clear(); document.body.classList.remove('leaving'); }
  return { enter, back, warm, gate, T };
}
