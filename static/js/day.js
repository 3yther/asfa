/* The Day page: what isn't a workout, a meal or a role. */
(() => {
  const { api, h, say, oops, fill, day, money } = UI, $ = (q) => document.querySelector(q), values = (f) => Object.fromEntries(new FormData(f));

  const reminders = () => fill("#reminders", async () => {
    const rows = (await api("/api/notifications")).notifications.filter((n) => !n.is_read && Date.now() - new Date(String(n.created_at).slice(0, 19).replace(" ", "T") + "Z") < 4 * 864e5);
    if (!rows.length) return h("p.soft", {}, "Nothing waiting.");
    return [h("ul.list", {}, rows.map((n) => h("li", {}, h("span", {}, n.message), h("small", {}, day(n.created_at))))),
      h("div.row", {}, h("button.link", { type: "button", onclick: () => api("/api/notifications/read", {}).then(reminders).catch(oops) }, "Clear them"))];
  });

  const supps = () => fill("#supps", async () => {
    const d = await api("/api/supplements");
    $("#supps").parentElement.hidden = !d.items.length;
    return [...d.items.map((s) => h(s.taken ? "label.tick.done" : "label.tick", {}, h("input", { type: "checkbox", checked: s.taken, onchange: (e) => api("/api/supplements", { name: s.name, taken: e.target.checked }).then(supps).catch((x) => { oops(x); supps(); }) }), h("span", {}, s.label))),
      d.streak > 1 && h("p.soft", {}, `${d.streak} days in a row.`)];
  });

  const goals = () => fill("#goals", async () => {
    const rows = await api("/api/goals");
    if (!rows.length) return h("p.soft", {}, "None yet. One or two is plenty.");
    return rows.map((g) => {
      const pct = h("small", {}, g.progress >= 100 ? "Done" : `${g.progress || 0}%`);
      return h("div.goal", {}, h("header", {}, h("b", {}, g.title), pct), g.target && h("p.soft", { style: "margin:2px 0 4px" }, g.target),
        h("input", { type: "range", min: 0, max: 100, step: 5, value: g.progress || 0, "aria-label": `Progress on ${g.title}`, oninput: (e) => { pct.textContent = +e.target.value >= 100 ? "Done" : e.target.value + "%"; },
          onchange: (e) => api(`/api/goals/${g.id}`, { progress: +e.target.value }, "PATCH").catch(oops) }));
    });
  });
  $("#goal-form").onsubmit = (e) => { e.preventDefault(); api("/api/goals", values(e.target)).then(() => { e.target.reset(); goals(); }).catch(oops); };

  const past = () => fill("#past", async () => {
    const rows = await api("/api/reflection");
    return rows.length ? h("ul.list", { style: "margin-top:18px" }, rows.slice(0, 5).map((r) => h("li", {}, h("span", {}, r.content || "No words that day"), h("small", {}, `${r.score}/10, ${day(r.date)}`)))) : null;
  });
  $("#score").append(...Array.from({ length: 10 }, (_, i) => h("label", {}, h("input", { type: "radio", name: "score", value: i + 1, required: true, "aria-label": String(i + 1) }), h("span", {}, String(i + 1)))));
  $("#reflect").onsubmit = (e) => { e.preventDefault(); const v = values(e.target); api("/api/reflection", { score: +v.score, content: v.content.trim() }).then(() => { e.target.reset(); say("Saved."); past(); }).catch(oops); };

  const spending = () => {
    fill("#month", async () => {
      const [s, p] = await Promise.all([api("/api/finance/summary"), api("/api/finance/pace")]);
      if (!s.transaction_count) return h("p.soft", {}, "Nothing spent this month yet.");
      const top = Object.entries(s.by_category).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, v]) => `${money(v)} on ${k}`).join(", ");
      return [h("p.big", {}, money(s.total_spent)), h("p.soft", {}, `${top}. At this pace the month ends at ${money(p.projected_month_total)}.`)];
    });
    fill("#recent", async () => {
      const rows = (await api("/api/finance/recent")).slice(0, 6);
      return rows.length ? h("ul.list", { style: "margin-top:18px" }, rows.map((r) => h("li", {}, h("span", {}, r.merchant || r.category, " ", h("small", {}, r.merchant ? r.category : "")), h("small", {}, `${money(r.amount)}, ${day(r.date)}`),
        h("button.link", { type: "button", "aria-label": `Remove ${money(r.amount)}`, onclick: () => api(`/api/finance/${r.id}`, undefined, "DELETE").then(() => { say("Removed."); spending(); }).catch(oops) }, "Remove")))) : null;
    });
  };
  $("#spend").onsubmit = (e) => { e.preventDefault(); const v = values(e.target), n = parseFloat(v.amount.replace(/[£,\s]/g, ""));
    if (!(n > 0)) return say("Type the amount in pounds, like 4.50.", true);
    api("/api/finance/log", { amount: n, category: v.category, merchant: v.merchant.trim() || null }).then(() => { e.target.reset(); spending(); }).catch(oops); };

  /* Counts up. The start is kept in this browser, so leaving the page doesn't lose it. */
  const KEY = "asfa-focus", btn = $("#focus"), clock = $("#clock"); let since = 0;
  const get = () => { try { return +localStorage.getItem(KEY) || 0; } catch { return since; } }, set = (v) => { since = v; try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* private window */ } };
  const show = () => { const t = get(), s = t ? Math.floor((Date.now() - t) / 1000) : 0, m = Math.floor(s / 60); clock.textContent = (m >= 60 ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}` : m) + ":" + String(s % 60).padStart(2, "0"); btn.textContent = t ? "Stop" : "Start"; };
  const total = (s) => { const m = Math.round(s / 60); $("#focus-day").textContent = m ? `${m >= 60 ? Math.floor(m / 60) + " h " : ""}${m % 60} min today` : "Nothing yet today."; };
  btn.onclick = () => { const t = get(); if (!t) { set(Date.now()); return show(); } const s = Math.min(Math.floor((Date.now() - t) / 1000), 12 * 3600);
    if (s < 60) { set(0); show(); return say("Under a minute, so it wasn’t saved."); }
    api("/api/asfa/focus/session", { duration_seconds: s }).then((d) => { set(0); show(); total(d.focus_seconds_today); }).catch(oops); };
  setInterval(show, 1000); show(); api("/api/asfa/focus/today").then((d) => total(d.focus_seconds_today)).catch(() => {});

  $("#export").onclick = async (e) => { const b = e.target; b.disabled = true;
    try { const r = await fetch("/api/export/all-data", { method: "POST", credentials: "include" }); if (!r.ok) throw new Error("The download didn’t work."); const a = h("a", { href: URL.createObjectURL(await r.blob()), download: `asfa-${new Date().toISOString().slice(0, 10)}.zip` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say("Downloaded."); } catch (x) { oops(x); } b.disabled = false; };

  reminders(); supps(); goals(); past(); spending();
})();
