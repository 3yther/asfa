/* Scout's quieter tabs: part-time jobs, employers to watch, and the applications you've sent. */
window.ScoutMore = (() => {
  const { api, h, say, oops, fill, day } = UI, $ = (q) => document.querySelector(q), values = (f) => Object.fromEntries(new FormData(f));
  const STATUS = { pending: "Waiting", interview: "Interview", offer: "Offer", rejected: "Turned down", withdrawn: "Withdrawn" };

  const applications = () => fill("#apps", async () => {
    const rows = await api("/api/scout/applications");
    if (!rows.length) return h("p.soft", {}, "None yet. Marking a role as applied adds it here, or add one below.");
    return [h("ul.list", {}, rows.map((a) => h("li", {}, h("span", {}, a.role, h("small.under", {}, [a.company, a.applied_date && `sent ${day(a.applied_date)}`, a.notes].filter(Boolean).join(", "))),
      h("select", { "aria-label": `Where ${a.role} at ${a.company} stands`, onchange: (e) => api(`/api/scout/applications/${a.id}`, { status: e.target.value }, "PUT").then(() => say("Saved.")).catch(oops) },
        Object.entries(a.status in STATUS ? STATUS : { ...STATUS, [a.status]: a.status }).map(([k, v]) => h("option", { value: k, selected: k === a.status }, v))),
      h("button.link", { type: "button", "aria-label": `Remove ${a.role} at ${a.company}`, onclick: (e) => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Really remove?"; setTimeout(() => { delete b.dataset.sure; b.textContent = "Remove"; }, 4000); return; } api(`/api/scout/applications/${a.id}`, undefined, "DELETE").then(() => { say("Removed."); applications(); }).catch(oops); } }, "Remove")))),
      h("div.row", {}, h("a.link", { href: "/api/scout/export/csv" }, "Download as a spreadsheet"))];
  });

  const partTime = () => fill("#jobs", async () => {
    const rows = (await api("/api/scout/jobs/active?source=job")).slice(0, 60);
    const look = h("button.quiet", { type: "button", onclick: async (e) => { const b = e.target; b.disabled = true; b.textContent = "Looking…"; try { const r = await api("/api/scout/scan", {}); say(r.error ? "That site didn’t answer. Try again later." : r.new_jobs ? `${r.new_jobs} new.` : "Nothing new.", !!r.error); if (r.new_jobs) return partTime(); } catch (x) { oops(x); } b.disabled = false; b.textContent = "Look now"; } }, "Look now");
    return [rows.length ? h("ul.list.jobs", {}, rows.map((j) => h("li", {}, h("span", {}, j.url ? h("a", { href: /^https?:/.test(j.url) ? j.url : "#", target: "_blank", rel: "noopener noreferrer" }, j.title) : j.title, h("small.under", {}, [j.company, j.location, j.salary].filter(Boolean).join(", "))),
      j.applied ? h("small", {}, "Applied") : h("button.link", { type: "button", "aria-label": `Mark ${j.title} as applied`, onclick: () => api("/api/scout/apply", { job_id: j.id }).then(() => { say("Added to your applications."); partTime(); }).catch(oops) }, "I applied")))) : h("p.soft", {}, "Nothing open right now. Scout looks each morning."), h("div.row", {}, look)];
  });

  const employers = () => fill("#employers", async () => {
    const rows = await api("/api/scout/employers");
    if (!rows.length) return h("p.soft", {}, "Nobody yet. Add the first one below.");
    return h("ul.list", {}, rows.map((e) => h("li", {}, h("span", {}, h("label.tick", { style: "min-height:32px" }, h("input", { type: "checkbox", checked: e.watching, onchange: (ev) => api(`/api/scout/employers/${e.id}`, { watching: ev.target.checked }, "PUT").then(() => say(ev.target.checked ? `Watching ${e.name}.` : `Stopped watching ${e.name}.`)).catch((x) => { ev.target.checked = !ev.target.checked; oops(x); }) }), h("span", {}, e.name)), e.aliases && h("small.under", { style: "padding-left:35px" }, "also ", e.aliases)), h("small", {}, e.sector || ""))));
  });

  document.addEventListener("DOMContentLoaded", () => {
    const form = (id, url, done, extra) => { $(id).onsubmit = (e) => { e.preventDefault(); const v = { ...values(e.target), ...extra }; for (const k in v) if (v[k] === "") delete v[k]; api(url, v).then(() => { e.target.reset(); say("Added."); done(); }).catch(oops); }; };
    form("#app-form", "/api/scout/applications", applications); form("#employer-form", "/api/scout/employers", employers, { watching: true });
  });
  return { applications, partTime, employers };
})();
