/* What Day, System and Scout's newer tabs share: talking to ASFA, building elements, and one line of feedback. */
const UI = (() => {
  async function api(url, body, method) {
    const opts = { credentials: "include", method: method || (body === undefined ? "GET" : "POST") };
    if (body !== undefined) { opts.headers = { "Content-Type": "application/json" }; opts.body = JSON.stringify(body); }
    let r;
    try { r = await fetch(url, opts); } catch { throw new Error("ASFA isn’t answering. Try again in a moment."); }
    const d = await r.json().catch(() => null);
    if (!r.ok) throw new Error((d && (d.message || d.error)) || "That didn’t work.");
    return d;
  }
  /* h("button.quiet", {type: "button", onclick: fn}, "Save") — text always goes in as text, never as markup. */
  function h(tag, props, ...kids) {
    const [name, ...cls] = tag.split("."), e = document.createElement(name || "div");
    if (cls.length) e.className = cls.join(" ");
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (k in e && k !== "list" && k !== "form") e[k] = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
    return e;
  }
  let timer;
  function say(text, bad) {
    let t = document.getElementById("say-line");
    if (!t) { t = h("p", { id: "say-line", role: "status" }); document.body.append(t); }
    t.textContent = text; t.className = bad ? "on bad" : "on"; clearTimeout(timer); timer = setTimeout(() => { t.className = ""; }, bad ? 6000 : 3200);
  }
  const oops = (e) => say(e.message || String(e), true);
  /* Fill a box from ASFA. If it fails, say so in the box itself with a way to try again, rather than leaving it blank. */
  async function fill(box, load) {
    const el = typeof box === "string" ? document.querySelector(box) : box; if (!el) return;
    try { const kids = await load(); el.replaceChildren(...[kids].flat().filter(Boolean)); }
    catch (e) { el.replaceChildren(h("p.soft", {}, e.message + " "), h("button.link", { type: "button", onclick: () => fill(el, load) }, "Try again")); }
    el.removeAttribute("aria-busy");
  }
  const day = (v) => { const d = new Date(String(v).slice(0, 10) + "T12:00"); return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }); };
  const money = (v) => "£" + Number(v || 0).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { api, h, say, oops, fill, day, money };
})();
