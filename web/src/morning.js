// This morning: a few lines from ASFA under the date, from five until noon. Each one opens the page it is about.
const CSS = `
#morn{margin-top:1.15em;max-width:min(30vw,440px);text-shadow:0 1px 10px rgba(5,10,14,.95),0 0 3px rgba(5,10,14,.6)}#morn[hidden]{display:none}
#morn h2{font:400 clamp(19px,1.45vw,25px)/1.2 Yuji,serif;margin:0 0 .3em}#morn ul{list-style:none;margin:0;padding:0}
#morn button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;padding:.28em 0 .28em .85em;position:relative;font-size:clamp(14.5px,1.08vw,18.5px);line-height:1.35}
#morn button::before{content:'';position:absolute;left:0;top:.45em;bottom:.45em;width:3px;background:#f3eee2;opacity:.55;clip-path:polygon(30% 0,100% 6%,70% 100%,0 92%)}#morn .hot::before{background:#e5383b;opacity:1}
#morn span{display:block;opacity:.82;font-size:.92em}#morn button:hover::before,#morn button:focus-visible::before{background:#e5383b;opacity:1}#morn button:hover b{color:#fff}#morn b{font-weight:500}
#morn button:focus-visible{outline:2px solid #f3eee2;outline-offset:2px}
#morn.in li{animation:morn .7s cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--n)*.13s + .3s)}@keyframes morn{from{opacity:0;transform:translateX(-18px)}}
@media (max-aspect-ratio:1/1){#home header{position:relative}#morn{position:absolute;top:36vh;margin:0;width:62vw;max-width:none}.mornon #menu{margin-top:19vh}}
@media (min-aspect-ratio:2/1){#home header{position:relative}#morn{position:absolute;left:18.4vw;top:.25em;margin:0;width:16.4vw;max-width:none}#morn h2{font-size:clamp(22px,1.25vw,34px)}}
@media (min-aspect-ratio:1/1) and (max-aspect-ratio:2/1){.mornon #today3 span{-webkit-line-clamp:1}#morn{margin-top:.5em}#morn h2{position:absolute;clip-path:inset(50%)}#morn button{padding:.08em 0 .08em .85em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#morn button::before{top:.25em;bottom:.25em}#morn span{display:inline;margin-left:.5em}}`;
export const HOURS = [5, 12];
export function createMorning({ open }) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const el = document.getElementById('morn'), ul = el.querySelector('ul'); let m = null, key = '', always = false;
  function show() { const h = new Date().getHours(), d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const on = !!m?.lines?.length && (always || (m.date === day && h >= HOURS[0] && h < HOURS[1])), was = !el.hidden; el.hidden = !on; document.body.classList.toggle('mornon', on); if (!on) return;
    const k = JSON.stringify(m.lines); if (k !== key) { key = k; ul.innerHTML = ''; m.lines.slice(0, 3).forEach((x, i) => { const li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('b'); li.style.setProperty('--n', i); t.textContent = x.t; b.append(t); if (x.d) { const s = document.createElement('span'); s.textContent = x.d; b.append(s); } if (x.hot) b.className = 'hot'; b.onclick = () => open(/^\/(?!\/)/.test(x.page || '') ? x.page : '/'); li.append(b); ul.append(li); }); }
    if (!was) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); } }
  setInterval(show, 30000);
  return { receive(x) { m = x; show(); }, preview() { always = true; show(); }, get on() { return !el.hidden; } };
}
