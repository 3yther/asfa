/* System: how ASFA behaves. Every switch saves the moment it is changed. */
(() => {
  const { api, h, say, oops, fill } = UI;
  const save = (body, back) => api("/api/settings/notifications", body).then(() => say("Saved.")).catch((e) => { oops(e); back(); });
  const tick = (p, key, label, note) => h("label.tick", {}, h("input", { type: "checkbox", checked: p[key], onchange: (e) => save({ [key]: e.target.checked }, () => { e.target.checked = !e.target.checked; }) }), h("span", {}, label, note && h("small.under", { style: "display:block;color:var(--soft);font-size:15px" }, note)));
  const prefs = api("/api/settings/notifications").then((r) => r.preferences);

  fill("#alerts", async () => { const p = await prefs; return [tick(p, "alert_water_intake", "No water for three hours"), tick(p, "alert_missed_meal", "Nothing eaten by 18:30"), tick(p, "alert_below_calorie_target", "Well under your calories by 18:30"), tick(p, "alert_low_steps", "Under 5,000 steps by 18:30"), tick(p, "alert_skipped_workout", "Today’s session not done by 18:30"), tick(p, "job_alerts_enabled", "New roles, and ones closing soon")]; });
  fill("#quiet", async () => { const p = await prefs, time = (k, label) => h("label", {}, label, h("input", { type: "time", value: p[k], onchange: (e) => e.target.value && save({ [k]: e.target.value }, () => {}) }));
    return [h("p.soft", {}, "Reminders still wait on Command and the Day page. They just don’t reach out."), tick(p, "quiet_hours_enabled", "Keep quiet hours"), h("form", {}, time("quiet_hours_start", "From"), time("quiet_hours_end", "Until"))]; });
  fill("#channels", async () => { const [p, c] = await Promise.all([prefs, api("/api/system/channels")]);
    return [tick(p, "mac_notifications", "Mac notifications"), tick(p, "obsidian_daily", "A daily note in Obsidian", c.vault ? "In Life, ASFA Days. It won’t touch your own notes." : "Your vault isn’t where I expected, so nothing will be written yet."), c.telegram ? tick(p, "telegram_notifications", "Telegram") : h("p.soft", { style: "margin-top:10px" }, "Telegram needs a new bot token before it can send anything.")]; });

  fill("#entrance", async () => { const now = (await api("/api/settings/entrance-theme")).entrance_theme;
    // Inside Ronin the desktop changes at once, behind this page. In a browser, Ronin picks it up within ten minutes.
    const chosen = (v) => { const a = document.querySelector(".nav-logo"); a.toggleAttribute("data-desktop", v === "wave"); a.href = v === "cosmos" ? "/cosmos-theme" : "/";
      const ronin = window.webkit?.messageHandlers?.asfaDesk; ronin?.postMessage("desk:" + (v === "wave" ? "wave" : "samurai")); say(ronin ? "Saved. It’s ready behind this page." : "Saved."); };
    return [["cosmos", "The samurai", "The ASFA logo opens Cosmos."], ["none", "The samurai, without Cosmos", "The ASFA logo opens Command."], ["wave", "The Great Wave", "The ASFA logo takes you back to it."]].map(([v, label, note]) => h("label.tick", {}, h("input", { type: "radio", name: "entrance", checked: now === v, onchange: () => api("/api/settings/entrance-theme", { entrance_theme: v }).then(() => chosen(v)).catch(oops) }), h("span", {}, label, h("small.under", { style: "display:block;color:var(--soft);font-size:15px" }, note)))); });

  const clock = () => fill("#clock-set", async () => { const c = await api("/api/settings/current-time"), when = h("input", { type: "datetime-local", value: String(c.current_time).slice(0, 16) }), set = (dt) => api("/api/settings/simulated-time", { dt }).then(() => { dispatchEvent(new Event("asfa:clock-changed")); say(dt ? "New entries will go on that day." : "Back to now."); clock(); }).catch(oops);
    return [h("p.soft", {}, c.is_simulated ? "New entries are going on the day below. Switch back when you’re done." : "Forgot a day? Set it here, log what you missed, then switch back."), h("form", { onsubmit: (e) => { e.preventDefault(); when.value && set(when.value); } }, h("label", {}, "Day and time", when), h("button.quiet", {}, "Use this")), c.is_simulated && h("div.row", {}, h("button.go", { type: "button", onclick: () => set(null) }, "Back to now"))]; });

  const NAMES = { patterns: "Weekly patterns", supplements_morning: "Supplements, morning", supplements_evening: "Supplements, evening", water: "Water check", day_check: "Early evening check", evening: "Day summary", reflection: "How was today", bedtime_weeknights: "Bedtime", crew_tick: "Agents", obsidian: "Obsidian note", scout_archive: "Tidy old roles", scout_cleanup: "Clear untouched roles", weekly_csv_export: "Weekly export", scout_daily_scan: "Part-time job scan", apprenticeship_scan: "Apprenticeship scan", apprenticeship_detail_fetch: "Role details" };
  fill("#jobs", async () => { const rows = (await api("/api/system/jobs")).sort((a, b) => String(a.next).localeCompare(String(b.next)));
    return rows.length ? h("ul.list", {}, rows.map((j) => h("li", {}, h("span", {}, NAMES[j.id] || j.id), h("small", {}, j.next ? new Date(j.next).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" }) : "paused")))) : h("p.soft", {}, "Nothing is scheduled in this copy of ASFA."); });

  const watch = () => fill("#watch", async () => { const keys = (await api("/api/keys/list")).filter((k) => k.scope === "health_sync" && !k.revoked_at), box = h("div");
    return [h("p.soft", {}, "Not set up yet. When it is, your watch will use a key made here, which can only send and read health data."), keys.length && h("ul.list", {}, keys.map((k) => h("li", {}, h("span", {}, `${k.prefix}…`), h("small", {}, k.last_used_at ? "used" : "never used"), h("button.link", { type: "button", onclick: () => api(`/api/keys/${k.id}/revoke`, {}).then(() => { say("Key cancelled."); watch(); }).catch(oops) }, "Cancel key")))), box,
      h("div.row", {}, h("button.quiet", { type: "button", onclick: (e) => { e.target.disabled = true; api("/api/keys/generate", { name: "Apple Watch", scope: "health_sync" }).then((r) => box.replaceChildren(h("p.soft", {}, "Copy this now. It won’t be shown again."), h("code.key", {}, r.key))).catch((x) => { oops(x); e.target.disabled = false; }); } }, "Make a key"))]; });
  clock(); watch();
})();
