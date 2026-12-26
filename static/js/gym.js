/* ══════════════════════════════════════════════════════════════════════════
   gym.js — Iron Log gym tracker frontend for ASFA.
   Vanilla JS, Chart.js for graphs. Self-contained (own api helpers so it can
   run on the standalone /gym page without main.js). Sections:
     0. helpers / config      4. workout engine
     1. tab routing           5. history
     2. dashboard             6. exercises
     3. bodygraph SVG         7. progress
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
"use strict";

/* ── 0. Helpers & config ──────────────────────────────────────────────── */
const API = "/api/gym";

// A failed call throws an Error carrying `status`, plus `code`/`serverMessage`
// when the body is our JSON error shape. It used to be `new Error(r.status)`,
// which kept the status only as a message string and dropped the server's
// explanation, so no caller could tell a deleted session from an expired login
// from a CSRF failure — they all surfaced the same unactionable toast.
async function httpError(r) {
  const err = new Error(String(r.status));
  err.status = r.status;
  try {
    const body = await r.json();
    if (body && typeof body === "object") { err.code = body.code; err.serverMessage = body.error; }
  } catch (e) { /* not JSON — a proxy error page, or the redirect to /login */ }
  return err;
}
async function apiGet(url) {
  const r = await fetch(url, { credentials: "include" });
  if (!r.ok) throw await httpError(r);
  return r.json();
}
async function apiSend(url, method, body) {
  const opts = { method, credentials: "include" };
  if (body !== undefined) {
    opts.headers = { "Content-Type": "application/json" };
    opts.body = JSON.stringify(body);
  }
  const r = await fetch(url, opts);
  if (!r.ok) throw await httpError(r);
  return r.json();
}
const apiPost = (u, b) => apiSend(u, "POST", b);
const apiDel  = (u)    => apiSend(u, "DELETE");

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const fmtKg = (n) => (Math.round((+n || 0) * 100) / 100).toString();
const round1 = (n) => Math.round((+n || 0) * 10) / 10;

const RANK_ORDER  = ["Bronze", "Silver", "Gold", "Platinum", "Diamond"];
const RANK_COLORS = { Bronze:"#cd7f32", Silver:"#c0c0c0", Gold:"#ffd700", Platinum:"#e5e4e2", Diamond:"#00d9ff" };
const RANK_ABBR   = { Bronze:"Bz", Silver:"Sv", Gold:"Gd", Platinum:"Pt", Diamond:"Dia" };
const UNRANKED    = "#1a1a2e";

// Our muscle groups → body-highlighter MuscleType slugs (a group may map to
// several library regions). Reverse map turns a tapped slug back into a group.
const MUSCLE_TO_SLUGS = {
  chest: ["chest"], back: ["upper-back", "lower-back"],
  shoulders: ["front-deltoids", "back-deltoids"], biceps: ["biceps"],
  triceps: ["triceps"], quads: ["quadriceps"], hamstrings: ["hamstring"],
  calves: ["calves"], core: ["abs"],
};
const SLUG_TO_MUSCLE = {};
Object.entries(MUSCLE_TO_SLUGS).forEach(([g, slugs]) => slugs.forEach(s => SLUG_TO_MUSCLE[s] = g));

const LS_TARGETS  = "gym_routine_targets";      // { routineId: minutes }
const LS_AI       = "gym_ai_trainer_enabled";   // "1" | "0" (default off)
const LS_DELOAD   = "gym_deload_dismissed";     // ISO-week key of last dismissal
const CARDIO_DEFAULT_MIN = 30;

function isCardioEx(ex) {
  if (!ex) return false;
  return ex.is_cardio === true || ex.exercise_type === "cardio" || ex.muscle_group === "cardio";
}
function isoWeekKey(d) {
  d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const wk = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  return d.getUTCFullYear() + "-W" + wk;
}
function loadTargets() { try { return JSON.parse(localStorage.getItem(LS_TARGETS) || "{}"); } catch (e) { return {}; } }
function saveTarget(rid, mins) { const t = loadTargets(); t[rid] = mins; localStorage.setItem(LS_TARGETS, JSON.stringify(t)); }
function aiEnabled() { return localStorage.getItem(LS_AI) === "1"; }
const CYAN = "#00d9ff", GOLD = "#ffd700", VIOLET = "#7f77dd";
// 6-day split, calendar week Mon–Sun: Mon Push (heavy bench), Tue Pull, Wed Bike
// + Core, Thu Push (volume bench), Fri Pull (same as Tuesday), Sat + Sun rest.
// Each trained day has its own day_type so the up-next suggestion cycles through
// all five (upper_a → lower_a → upper_b → lower_b → arms).
const ROTATION = ["upper_a", "lower_a", "upper_b", "lower_b", "arms"];
// Weekly Quick Start schedule in calendar order (Sept 1-15 upper/lower/arms
// split). Gym days resolve to a routine by day_type. Mon + Thu are rest — cards
// only, no routine behind them — so the first trained day of the week is Tuesday.
const WEEK_SCHEDULE = [
  { kind: "rest", day: "Monday", name: "Rest" },
  { kind: "gym",  day_type: "upper_a", day: "Tuesday" },
  { kind: "gym",  day_type: "lower_a", day: "Wednesday" },
  { kind: "rest", day: "Thursday", name: "Rest" },
  { kind: "gym",  day_type: "upper_b", day: "Friday" },
  { kind: "gym",  day_type: "lower_b", day: "Saturday" },
  { kind: "gym",  day_type: "arms",    day: "Sunday" },
];
// Pre-workout supplement labels — keys mirror db.PRE_WORKOUT_TYPES.
const PRE_WORKOUT_LABELS = { energy_drink: "Energy Drink", origin_pre_workout: "Origin Pre-Workout" };
const CARDIO_TYPE_LABELS = { cycling: "Cycling", treadmill: "Treadmill", other: "Other" };
const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
const PLATE_COLORS = { 25:"#e23", 20:"#25c", 15:"#fb0", 10:"#2a5", 5:"#eee", 2.5:"#888", 1.25:"#c9a" };
const BAR_KG = 20;

/* Inline monochrome icons (currentColor) — replace colourful emoji on the
   compact icon buttons so the tracker reads clean, not decorated. */
const IC_FLAME = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 1.5-4 .5 1 1 1.5 1.8 1.7C9.5 7.5 12 5 12 2z"/></svg>';
const IC_PLATE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M3 9h2v6H3zM6 7h2v10H6zM16 7h2v10h-2zM19 9h2v6h-2zM8 11h8v2H8z"/></svg>';
const IC_DUMBBELL = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 12h2M20 12h2M6 8v8M8 8v8M16 8v8M18 8v8M8 12h8"/></svg>';
const IC_BIKE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 17.5 8.5 9.5l4-2.5 2.5 4h2.5"/></svg>';

function corners(elm) { ["corner-bl", "corner-br"].forEach(c => elm.appendChild(el("div", c))); }

function toast(msg, ms = 2200) {
  const t = el("div", "gym-toast", esc(msg));
  document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
function computeRank(ex, weight) {
  weight = +weight || 0; let rank = "Bronze";
  for (const r of RANK_ORDER) { const th = ex["rank_" + r.toLowerCase()]; if (th != null && weight >= th) rank = r; }
  return rank;
}
function oneRm(w, reps) { return round1((+w || 0) * (1 + (+reps || 0) / 30)); }

/* WebAudio — lazy, unlocked on first workout gesture */
let audioCtx = null;
function initAudio() { if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } }
function beep(freq = 660, dur = 0.16, type = "sine", when = 0) {
  if (!audioCtx) return;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type; o.frequency.value = freq; o.connect(g); g.connect(audioCtx.destination);
  const t = audioCtx.currentTime + when;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.3, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.start(t); o.stop(t + dur + 0.02);
}
function chime() { initAudio(); [880, 1108, 1318].forEach((f, i) => beep(f, 0.22, "triangle", i * 0.09)); }
function restBeep() { initAudio(); beep(720, 0.18, "sine", 0); beep(960, 0.2, "sine", 0.18); }

/* Global caches */
let EXERCISES = [];      // full library
let EX_BY_ID = {};
let ROUTINES = [];
let PR_BY_EX = {};       // exercise_id -> PR row (avoids per-exercise 404s)
let CHARTS = {};         // named Chart instances

async function loadPRs() {
  const prs = await apiGet(`${API}/prs`).catch(() => []);
  PR_BY_EX = {}; prs.forEach(p => PR_BY_EX[p.exercise_id] = p);
  return prs;
}

// Routine details never change during a session — cache them to avoid refetching
// (the workout tab would otherwise fire one request per routine on every visit).
const ROUTINE_CACHE = {};
async function getRoutineFull(id) {
  if (!ROUTINE_CACHE[id]) ROUTINE_CACHE[id] = await apiGet(`${API}/routines/${id}`);
  return ROUTINE_CACHE[id];
}

function killChart(name) { if (CHARTS[name]) { CHARTS[name].destroy(); delete CHARTS[name]; } }

/* ── 1. Tab routing ───────────────────────────────────────────────────── */
const loaded = {};
document.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) switchTab(b.dataset.go); });

function switchTab(name) {
  $$(".gym-subtab").forEach(b => b.classList.toggle("active", b.dataset.subtab === name));
  $$(".gym-panel").forEach(p => p.classList.toggle("active", p.dataset.panel === name));
  if (LOADERS[name]) LOADERS[name]();       // (re)load each visit for freshness
  location.hash = name;
}
$$(".gym-subtab").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.subtab)));

/* ══ 2. DASHBOARD ═════════════════════════════════════════════════════════ */
async function loadDashboard() {
  try {
    const [xp, ranks, prs, sessions, recovery, weekly, cal, body, deload, restDays, cardio, expenditure, rephno] = await Promise.all([
      apiGet(`${API}/xp`), apiGet(`${API}/ranks`), apiGet(`${API}/prs`),
      apiGet(`${API}/sessions?limit=60`), apiGet(`${API}/muscle-recovery`),
      apiGet(`${API}/volume/weekly`), apiGet(`${API}/sessions/calendar?months=3`),
      apiGet(`${API}/body-stats?limit=1`),
      apiGet(`${API}/deload-check`).catch(() => ({})),
      apiGet(`${API}/rest-days`).catch(() => []),
      apiGet(`${API}/cardio?limit=30`).catch(() => []),
      apiGet(`${API}/expenditure-trend?days=7`).catch(() => null),
      apiGet(`${API}/bodyweight`).catch(() => ({ has_data: false })),
    ]);
    PR_BY_EX = {}; prs.forEach(p => PR_BY_EX[p.exercise_id] = p);
    renderStats(xp, sessions, body, rephno);
    renderWorkoutBodyweight(rephno);
    renderBodygraph(ranks, prs);
    renderRankList(ranks, prs);
    renderRecovery(recovery);
    renderQuickStart(sessions);
    renderNextTargets(sessions);
    renderCalendar(cal, sessions);
    renderWeeklyVolume(weekly);
    renderExpenditure(expenditure);
    renderDeloadBanner(deload);
    renderRestDayPrompt(sessions, restDays, cardio);
  } catch (e) { console.error("dashboard load failed", e); toast("Could not load dashboard"); }
}

/* ── Deload banner (dismissible, per ISO week) ── */
function renderDeloadBanner(deload) {
  const banner = $("#deload-banner");
  if (!banner) return;
  const dismissedWeek = localStorage.getItem(LS_DELOAD);
  const thisWeek = isoWeekKey(new Date());
  if (deload && deload.deload_recommended && dismissedWeek !== thisWeek) {
    banner.hidden = false;
    $("#deload-dismiss").onclick = () => { localStorage.setItem(LS_DELOAD, thisWeek); banner.hidden = true; };
  } else {
    banner.hidden = true;
  }
}

/* ── Rest-day prompt (only when nothing logged today) ── */
function renderRestDayPrompt(sessions, restDays, cardio) {
  const prompt = $("#rest-day-prompt");
  if (!prompt) return;
  const todayStr = new Date().toISOString().slice(0, 10);
  const workedToday = (sessions || []).some(s => String(s.date).slice(0, 10) === todayStr);
  const restedToday = (restDays || []).some(d => String(d).slice(0, 10) === todayStr);
  const cardioToday = (cardio || []).some(c => String(c.date).slice(0, 10) === todayStr);
  if (workedToday || restedToday || cardioToday) { prompt.hidden = true; return; }
  prompt.hidden = false;
  $("#mark-rest-day").onclick = async () => {
    try {
      await apiPost(`${API}/rest-day`, {});
      prompt.hidden = true;
      toast("Rest day logged — streak kept alive");
      loadDashboard();
    } catch (e) { toast("Could not mark rest day"); }
  };
  $("#mark-cardio").onclick = () => openQuickCardio("cycling");
}

function startOfWeekCount(sessions) {
  const now = new Date(); const day = (now.getDay() + 6) % 7; // Mon=0
  const monday = new Date(now); monday.setDate(now.getDate() - day); monday.setHours(0,0,0,0);
  return sessions.filter(s => new Date(s.date + "T00:00:00") >= monday).length;
}
function fmtWeighDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.round((today - d) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

// Workout-tab header: current bodyweight from the Rephno weigh-in (same source
// as the Gym dashboard stat and the Command page), so the number is consistent
// wherever it shows. Links to Progress to log / sync a fresh weigh-in.
function renderWorkoutBodyweight(rephno) {
  const el = $("#workout-bodyweight");
  if (!el) return;
  if (rephno && rephno.has_data && rephno.weight_kg != null) {
    const src = rephno.source === "rephno" ? "Rephno" : "logged";
    el.innerHTML = `<span class="wbw-label">BODYWEIGHT</span>
      <span class="wbw-val">${fmtKg(rephno.weight_kg)}kg</span>
      <span class="wbw-meta">${src} · ${esc(fmtWeighDate(rephno.date_scanned))}</span>
      <button class="wbw-link" type="button" data-go="progress">Log weight ▶</button>`;
  } else {
    el.innerHTML = `<span class="wbw-label">BODYWEIGHT</span>
      <span class="wbw-val">—</span>
      <span class="wbw-meta">no weigh-in yet</span>
      <button class="wbw-link" type="button" data-go="progress">Log weight ▶</button>`;
  }
}

function renderStats(xp, sessions, body, rephno) {
  const grid = $("#gym-stats");
  // Bodyweight comes from the latest Rephno scale sync (the same body_composition
  // source the Command page reads); fall back to a manually logged gym body-stat.
  const rb = (rephno && rephno.has_data) ? rephno : null;
  const bw = rb ? rb.weight_kg : ((body && body[0]) ? body[0].weight_kg : null);
  const bwSub = rb
    ? (rb.source === "rephno" ? "Rephno · " : "logged · ") + fmtWeighDate(rb.date_scanned)
    : (bw != null ? "latest" : "log in Progress");
  const rank = xp.overall_rank || "Bronze";
  const cards = [
    { v: xp.streak_days || 0, l: "Day Streak", sub: "keep it alive", gold: true },
    { v: (xp.total_xp || 0).toLocaleString(), l: "Total XP", sub: rank },
    { v: bw != null ? fmtKg(bw) + "kg" : "—", l: "Bodyweight", sub: bwSub },
    { v: startOfWeekCount(sessions), l: "This Week", sub: "sessions" },
  ];
  grid.innerHTML = "";
  cards.forEach(c => {
    const card = el("div", "stat-card sci-fi-panel");
    card.innerHTML = `<div class="stat-value ${c.gold ? "gold" : ""}">${c.v}</div>
      <div class="stat-label">${c.l}</div><div class="stat-sub">${esc(c.sub)}</div>`;
    corners(card); grid.appendChild(card);
  });
}

/* Best lift per muscle group from PRs (for tooltip + rank list) */
function bestLiftByMuscle(prs) {
  const map = {};
  prs.forEach(p => {
    const m = p.muscle_group;
    if (!map[m] || (p.one_rep_max || 0) > (map[m].one_rep_max || 0)) map[m] = p;
  });
  return map;
}

function renderRankList(ranks, prs) {
  const wrap = $("#rank-list"); wrap.innerHTML = "";
  const best = bestLiftByMuscle(prs);
  const rankMap = {}; ranks.forEach(r => rankMap[r.muscle_group] = r);
  // union of all muscle groups we know about
  const groups = new Set([...ranks.map(r => r.muscle_group), ...Object.keys(best)]);
  const rows = Array.from(groups).map(g => ({
    group: g, rank: (rankMap[g] && rankMap[g].current_rank) || "Bronze",
    ranked: !!rankMap[g], best: best[g],
  }));
  rows.sort((a, b) => (RANK_ORDER.indexOf(b.rank) - RANK_ORDER.indexOf(a.rank))
    || ((b.best?.one_rep_max || 0) - (a.best?.one_rep_max || 0)));
  if (!rows.length) { wrap.innerHTML = `<div class="empty-note">No lifts logged yet — start a workout!</div>`; return; }
  rows.forEach(r => {
    const pct = ((RANK_ORDER.indexOf(r.rank) + 1) / RANK_ORDER.length) * 100;
    const color = r.ranked ? RANK_COLORS[r.rank] : "#3a4a5a";
    const liftTxt = r.best ? `${esc(r.best.exercise_name)} ${fmtKg(r.best.weight_kg)}kg` : "—";
    const row = el("div", "rank-list-row");
    row.innerHTML = `<div class="rl-top"><span class="rl-name">${esc(r.group)}</span>
      <span class="rl-rank" style="color:${color}">${r.ranked ? r.rank : "Unranked"}</span></div>
      <div class="rl-bar"><span style="width:${r.ranked?pct:6}%;background:${color}"></span></div>
      <div class="muted-sub" style="margin-top:3px">${liftTxt}</div>`;
    wrap.appendChild(row);
  });
}

function renderRecovery(recovery) {
  const wrap = $("#muscle-recovery"); wrap.innerHTML = "";
  if (!recovery.length) { wrap.innerHTML = `<div class="empty-note">No training data yet.</div>`; return; }
  recovery.forEach(r => {
    let cls = "rec-never", label = "Untrained";
    if (r.days_since != null) {
      if (r.days_since <= 1) { cls = "rec-recovering"; label = "Recovering"; }
      else if (r.days_since <= 3) { cls = "rec-ready"; label = "Ready"; }
      else { cls = "rec-overdue"; label = "Overdue"; }
    }
    const days = r.days_since == null ? "—" : (r.days_since === 0 ? "today" : `${r.days_since}d ago`);
    const row = el("div", "recovery-row");
    row.innerHTML = `<span class="rec-name">${esc(r.muscle_group)} <small class="muted-sub">${days}</small></span>
      <span class="rec-status ${cls}">${label}</span>`;
    wrap.appendChild(row);
  });
}

function suggestNextDayType(sessions) {
  const last = sessions.find(s => s.day_type && ROTATION.includes(s.day_type));
  if (!last) return ROTATION[0];   // fresh week → Upper A (Tuesday) is up next
  const idx = ROTATION.indexOf(last.day_type);
  return ROTATION[(idx + 1) % ROTATION.length];
}
function renderQuickStart(sessions) {
  const wrap = $("#quick-start"); wrap.innerHTML = "";
  const nextType = suggestNextDayType(sessions);
  WEEK_SCHEDULE.forEach(slot => {
    if (slot.kind === "gym") {
      const r = ROUTINES.find(x => x.day_type === slot.day_type);
      if (!r) return;
      const up = r.day_type === nextType;
      const b = el("button", "qs-btn" + (up ? " up-next" : ""));
      b.innerHTML = `<span>${esc(r.name)}<br><span class="qs-meta">${esc(r.description||"")}</span></span>
        ${up ? '<span class="qs-badge">Up next</span>' : '<span class="qs-meta">Start ▶</span>'}`;
      b.addEventListener("click", () => { switchTab("workout"); startRoutine(r.id); });
      wrap.appendChild(b);
    } else if (slot.kind === "cardio") {
      // Cardio is parallel to the split — logging it never advances the rotation.
      const b = el("button", "qs-btn qs-cardio");
      b.innerHTML = `<span>${IC_BIKE} ${esc(slot.name)} · ${esc(slot.day)}<br><span class="qs-meta">Cardio — parallel to the split</span></span>
        <span class="qs-meta">Log ▶</span>`;
      b.addEventListener("click", () => openQuickCardio(slot.type || "cycling"));
      wrap.appendChild(b);
    } else {
      const b = el("button", "qs-btn qs-rest disabled");
      b.innerHTML = `<span>${esc(slot.name)} · ${esc(slot.day)}<br><span class="qs-meta">10k steps, mobility only</span></span>`;
      wrap.appendChild(b);
    }
  });
}

/* ── Next Session Targets — per-exercise recs for the up-next routine ── */
async function renderNextTargets(sessions) {
  const wrap = $("#next-targets"); if (!wrap) return;
  const label = $("#next-targets-routine");
  const nextType = suggestNextDayType(sessions || []);
  const routine = ROUTINES.find(r => r.day_type === nextType) || ROUTINES[0];
  if (!routine) { wrap.innerHTML = `<div class="empty-note">No routines yet.</div>`; return; }
  if (label) label.textContent = routine.name;
  try {
    const recs = await apiGet(`${API}/routines/${routine.id}/recommendations`);
    wrap.innerHTML = "";
    if (!recs.length) { wrap.innerHTML = `<div class="empty-note">No lifts in this routine.</div>`; return; }
    recs.forEach(rec => {
      const row = el("div", "nt-row");
      const chip = rec.found
        ? `<span class="nt-chip ${(REC_META[rec.verdict] || {}).cls || ""}">${esc(ntChipText(rec))}</span>`
        : `<span class="nt-chip nt-new">first time — set baseline</span>`;
      row.innerHTML = `<span class="nt-name">${esc(rec.exercise_name)}</span>${chip}`;
      wrap.appendChild(row);
    });
  } catch (e) { wrap.innerHTML = `<div class="empty-note">Could not load targets.</div>`; }
}
function ntChipText(rec) {
  const w = fmtKg(rec.recommended_weight), lw = fmtKg(rec.last_top_weight);
  switch (rec.verdict) {
    case "progress":  return `${w}kg × ${rec.recommended_reps}`;
    case "beat_reps": return rec.last_top_weight > 0 ? `same ${lw}kg, +reps` : `bodyweight, +reps`;
    case "hold":      return `hold ${lw}kg`;
    case "deload":    return `drop to ${w}kg`;
    default:          return "";
  }
}

function renderCalendar(cal, sessions) {
  const wrap = $("#consistency-calendar"); wrap.innerHTML = "";
  const byDate = {}; sessions.forEach(s => byDate[s.date] = s.routine_name || "Workout");
  const today = new Date(); today.setHours(0,0,0,0);
  const todayStr = today.toISOString().slice(0, 10);
  // 12 weeks ending this week; align to Monday
  const day = (today.getDay() + 6) % 7;
  const thisMon = new Date(today); thisMon.setDate(today.getDate() - day);
  const start = new Date(thisMon); start.setDate(thisMon.getDate() - 11 * 7);
  for (let w = 0; w < 12; w++) {
    const col = el("div", "cc-week");
    for (let d = 0; d < 7; d++) {
      const dt = new Date(start); dt.setDate(start.getDate() + w * 7 + d);
      const key = dt.toISOString().slice(0, 10);
      const dot = el("div", "cc-dot");
      const status = cal[key];
      if (key > todayStr) dot.classList.add("future");
      if (status === "workout" || byDate[key]) dot.classList.add("worked");
      else if (status === "rest") { dot.classList.add("rest"); }
      if (key === todayStr) dot.classList.add("today");
      dot.title = `${key}${byDate[key] ? " · " + byDate[key] : (status === "workout" ? " · Workout" : (status === "rest" ? " · Rest day" : ""))}`;
      col.appendChild(dot);
    }
    wrap.appendChild(col);
  }
}

function renderWeeklyVolume(weekly) {
  killChart("weekly");
  const empty = $("#weekly-volume-empty");
  const data = (weekly || []).filter(w => w.current > 0);
  if (!data.length) { empty.hidden = false; return; }
  empty.hidden = true;
  const labels = data.map(w => {
    const c = w.change_pct;
    const tag = c == null ? "" : (c >= 0 ? `  ▲${c}%` : `  ▼${Math.abs(c)}%`);
    return w.muscle_group + tag;
  });
  const ctx = $("#weekly-volume-chart");
  CHARTS.weekly = new Chart(ctx, {
    type: "bar",
    data: { labels, datasets: [{
      data: data.map(w => w.current),
      backgroundColor: data.map(w => (w.change_pct == null || w.change_pct >= 0) ? "rgba(0,217,255,.55)" : "rgba(255,77,77,.5)"),
      borderColor: data.map(w => (w.change_pct == null || w.change_pct >= 0) ? CYAN : "#ff4d4d"),
      borderWidth: 1, borderRadius: 4,
    }] },
    options: { indexAxis: "y", responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => fmtKg(c.raw) + " kg" } } },
      scales: gridScales(true) },
  });
}

/* ── Caloric expenditure (burn / goal ETA / pace + 7-day trend) ── */
const PACE_LABEL = {
  "on-track": { text: "On track", cls: "good" },
  "too-fast": { text: "Too fast", cls: "warn" },
  "plateau":  { text: "Plateau",  cls: "warn" },
};
// A day the backend could not compute, explained in the user's terms.
const EXP_REASON = {
  "no-intake": "no food logged",
  "no-weight": "no weigh-in nearby",
  "implausible": "reading out of range",
};

function renderExpenditure(exp) {
  const cards = $("#exp-cards"), empty = $("#exp-empty"), foot = $("#exp-foot");
  if (!cards) return;
  killChart("exp");
  if (!exp) {
    cards.innerHTML = "";
    $("#exp-chart-wrap").hidden = true;
    empty.hidden = false; empty.textContent = "Expenditure data unavailable.";
    foot.textContent = "";
    return;
  }

  const burn = exp.daily_burn;
  const pace = PACE_LABEL[exp.pace_status] || PACE_LABEL.plateau;
  // pace_kg_week is signed (negative = losing); show it as a rate with direction.
  const paceKg = exp.pace_kg_week;
  const paceSub = paceKg == null ? "not enough weigh-ins"
    : `${paceKg > 0 ? "+" : ""}${round1(paceKg)} kg/week`;
  const etaSub = exp.goal_eta_date
    ? new Date(exp.goal_eta_date + "T00:00:00").toLocaleDateString("en-GB", { month: "short", day: "numeric", year: "numeric" })
    : (exp.note || "not on a losing trend");
  const there = exp.goal_eta_days === 0;
  const etaVal = exp.goal_eta_days == null ? "—" : there ? "Reached" : `${exp.goal_eta_days}d`;

  cards.innerHTML = `
    <div class="stat-card sci-fi-panel">
      <div class="stat-value">${burn == null ? "—" : Math.round(burn).toLocaleString()}</div>
      <div class="stat-label">Daily Burn</div>
      <div class="stat-sub">${burn == null ? "log food + weight" : `kcal · ${exp.valid_days}/${exp.window_days}d measured`}</div>
    </div>
    <div class="stat-card sci-fi-panel">
      <div class="stat-value gold">${etaVal}</div>
      <div class="stat-label">${there ? "Your" : "To"} ${fmtKg(exp.target_kg)}kg${there ? " target" : ""}</div>
      <div class="stat-sub">${there ? "set a new one in the plan" : esc(etaSub)}</div>
    </div>
    <div class="stat-card sci-fi-panel">
      <div class="stat-value exp-pace-${pace.cls}">${pace.text}</div>
      <div class="stat-label">Pace</div>
      <div class="stat-sub">${esc(paceSub)}${exp.current_kg != null ? ` · now ${fmtKg(exp.current_kg)}kg` : ""}</div>
    </div>`;

  const trend = exp.trend || [];
  const measured = trend.filter(d => d.expenditure != null);
  if (!measured.length) {
    $("#exp-chart-wrap").hidden = true;
    empty.hidden = false;
    empty.textContent = "Log meals and step on the scale for a few days to see your burn trend.";
    foot.textContent = "";
    return;
  }
  empty.hidden = true;
  $("#exp-chart-wrap").hidden = false;

  const labels = trend.map(d => new Date(d.date + "T00:00:00").toLocaleDateString(undefined, { weekday: "short" }));
  CHARTS.exp = new Chart($("#exp-chart"), {
    type: "line",
    data: {
      labels,
      datasets: [
        { label: "Burn", data: trend.map(d => d.expenditure), borderColor: CYAN,
          backgroundColor: "rgba(0,217,255,.1)", fill: true, tension: .3,
          pointRadius: 3, spanGaps: true },
        { label: "7-day avg", data: trend.map(d => d.rolling_avg), borderColor: GOLD,
          borderDash: [5, 4], fill: false, tension: .3, pointRadius: 0, spanGaps: true },
        { label: "Eaten", data: trend.map(d => d.meal_count ? d.calories_logged : null),
          borderColor: "rgba(138,170,170,.6)", fill: false, tension: .3,
          pointRadius: 0, borderWidth: 1 },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#8aa" } },
        tooltip: { callbacks: { label: c => {
          const d = trend[c.dataIndex];
          if (c.raw == null) return `${c.dataset.label}: ${EXP_REASON[d.reason] || "no data"}`;
          return `${c.dataset.label}: ${Math.round(c.raw).toLocaleString()} kcal`;
        } } },
      },
      scales: gridScales(),
    },
  });

  const skipped = trend.length - measured.length;
  foot.textContent = skipped
    ? `${skipped} day${skipped > 1 ? "s" : ""} not shown — needs both a food log and a weigh-in.`
    : "";
}

/* ══ 3. BODYGRAPH (body-highlighter, front + back) ═════════════════════════ */
function jumpToExercises(group) {
  exFilter = group.charAt(0).toUpperCase() + group.slice(1);
  switchTab("exercises");
  $$(".filter-pill").forEach(x => x.classList.toggle("active", x.dataset.f === exFilter));
  renderExGrid();
}

function renderBodygraph(ranks, prs) {
  const front = $("#bodygraph-front"), back = $("#bodygraph-back");
  if (!window.BodyHighlighter || !front || !back) return;
  const rankMap = {}; ranks.forEach(r => rankMap[r.muscle_group] = r);
  const best = bestLiftByMuscle(prs);
  // colour each library slug by the rank of the group it belongs to
  const colors = {};
  Object.entries(MUSCLE_TO_SLUGS).forEach(([group, slugs]) => {
    const rk = rankMap[group];
    const color = rk ? (RANK_COLORS[rk.current_rank] || UNRANKED) : UNRANKED;
    slugs.forEach(s => colors[s] = color);
  });
  const onClick = (slug) => { const g = SLUG_TO_MUSCLE[slug]; if (g) jumpToExercises(g); };
  BodyHighlighter.render(front, { view: "anterior",  colors, defaultColor: UNRANKED, onClick });
  BodyHighlighter.render(back,  { view: "posterior", colors, defaultColor: UNRANKED, onClick });
  attachBodygraphTooltips([front, back], rankMap, best);
}

function attachBodygraphTooltips(holders, rankMap, best) {
  const tooltip = $("#bodygraph-tooltip");
  holders.forEach(holder => {
    $$(".bh-muscle", holder).forEach(poly => {
      const slug = poly.getAttribute("data-muscle");
      const group = SLUG_TO_MUSCLE[slug];
      poly.addEventListener("mousemove", (e) => {
        if (!group) { tooltip.hidden = true; return; }
        const rk = rankMap[group]; const rank = rk ? rk.current_rank : null;
        const b = best[group];
        const liftTxt = b ? `${b.exercise_name} — ${fmtKg(b.weight_kg)}kg × ${b.reps}` : "no lift yet";
        const color = rank ? RANK_COLORS[rank] : "#8aa";
        tooltip.innerHTML = `<div class="tt-rank" style="color:${color}">${esc(group)} · ${rank ? rank : "Unranked"}</div>
          <div class="tt-lift">${esc(liftTxt)} · tap to see exercises</div>`;
        tooltip.hidden = false;
        const pad = 14; let x = e.clientX + pad, y = e.clientY + pad;
        if (x + 200 > window.innerWidth) x = e.clientX - 200 - pad;
        tooltip.style.left = x + "px"; tooltip.style.top = y + "px";
      });
      poly.addEventListener("mouseleave", () => { tooltip.hidden = true; });
    });
  });
}


/* ══ 4. WORKOUT ENGINE ════════════════════════════════════════════════════ */
const LS_KEY = "gym_active_session";
let S = null;          // active session state object
let CURRENT_EX_ID = null;   // last exercise interacted with (AI-trainer context)

function saveLS() { if (S) localStorage.setItem(LS_KEY, JSON.stringify(S)); else localStorage.removeItem(LS_KEY); }
function clearSession() { S = null; localStorage.removeItem(LS_KEY); stopRestTimer(); stopSessionTimer(); }

/* Does the server still hold this session? Only a definite 404 counts as "no" —
   a network drop or a 5xx must leave the session alone, or finishing a workout
   in a gym with bad signal would throw the sets away. */
async function sessionStillOnServer(id) {
  if (!id) return false;
  try { await apiGet(`${API}/sessions/${id}`); return true; }
  catch (e) { return e.status !== 404; }
}

async function loadWorkout() {
  // If a session is live in memory, keep showing it — but only once we know the
  // server still has it. This used to return unconditionally, which made
  // localStorage the sole authority over an "active" session for as long as the
  // browser kept it: if the row was gone, /gym happily rendered the card and ran
  // the timer for days while every write against that id was refused. Verifying
  // once per load turns that permanent dead end into a discarded session.
  if (S) {
    if (await sessionStillOnServer(S.id)) { renderActiveSession(); return; }
    clearSession();
    toast("Your last session was no longer on the server — cleared", 4200);
  }
  renderRoutinePicker();
  // detect resumable session (server truth)
  try {
    const active = await apiGet(`${API}/sessions/active`);
    if (active && active.id) {
      const banner = $("#resume-banner");
      $("#resume-name").textContent = active.routine_name || "workout";
      // The server no longer restricts this to today, so say which day when it
      // isn't — "(started 19:42)" on a session from Monday reads as this evening.
      const started = active.start_time ? new Date(active.start_time) : null;
      const today = new Date().toISOString().slice(0, 10);
      const stale = active.date && active.date.slice(0, 10) !== today;
      $("#resume-started").textContent = !started ? ""
        : stale ? `(left open since ${started.toLocaleDateString(undefined, { weekday: "short" })} ${started.toTimeString().slice(0,5)})`
                : `(started ${started.toTimeString().slice(0,5)})`;
      banner.hidden = false;
      $("#resume-yes").onclick = () => resumeSession(active);
      $("#resume-discard").onclick = async () => {
        banner.hidden = true;
        try { await apiDel(`${API}/sessions/${active.id}`); } catch (e) {}
        localStorage.removeItem(LS_KEY);
        toast("Session discarded");
      };
    } else {
      $("#resume-banner").hidden = true;
      localStorage.removeItem(LS_KEY);
    }
  } catch (e) { /* ignore */ }
}

function renderRoutinePicker() {
  const wrap = $("#workout-routines"); wrap.hidden = false; $("#active-session").hidden = true;
  wrap.innerHTML = "";
  // suggested routine uses recent sessions
  apiGet(`${API}/sessions?limit=10`).then(sessions => {
    const nextType = suggestNextDayType(sessions);
    ROUTINES.forEach(r => {
      getRoutineFull(r.id).then(full => {
        const exCount = (full.exercises || []).length;
        const targets = loadTargets();
        const target = targets[r.id] || estimateRoutineMinutes(full);
        const up = r.day_type === nextType;
        const card = el("div", "routine-card sci-fi-panel" + (up ? " up-next" : ""));
        card.innerHTML = `${up ? '<span class="rc-badge">Up next</span>' : ""}
          <div class="rc-name">${esc(r.name)}</div>
          <div class="rc-desc">${esc(r.description || "")}</div>
          <div class="rc-meta"><span><b>${exCount}</b> exercises</span>
            <span class="rc-duration" data-rid="${r.id}">target
              <button class="dur-step rc-dur-minus" aria-label="Decrease">−</button>
              <b class="rc-dur-val">${target}</b><span class="dur-unit">min</span>
              <button class="dur-step rc-dur-plus" aria-label="Increase">+</button>
            </span></div>`;
        card.addEventListener("click", () => startRoutine(r.id));
        // duration steppers must not start the workout
        const dwrap = card.querySelector(".rc-duration");
        const valEl = dwrap.querySelector(".rc-dur-val");
        const bump = (delta, e) => {
          e.stopPropagation();
          let v = Math.max(5, Math.min(240, (parseInt(valEl.textContent, 10) || target) + delta));
          valEl.textContent = v; saveTarget(r.id, v);
        };
        dwrap.querySelector(".rc-dur-minus").addEventListener("click", (e) => bump(-5, e));
        dwrap.querySelector(".rc-dur-plus").addEventListener("click", (e) => bump(5, e));
        corners(card); wrap.appendChild(card);
      });
    });
  });
}

function estimateRoutineMinutes(full) {
  const totalSets = (full.exercises || []).reduce((a, e) => a + (e.sets || 0), 0);
  return Math.max(5, Math.round(totalSets * 2.5));
}

async function startRoutine(routineId) {
  if (S) { toast("Finish your current session first"); switchTab("workout"); return; }
  initAudio();
  requestNotifyPermission();
  const routine = await getRoutineFull(routineId);
  const startTime = new Date().toISOString();
  const res = await apiPost(`${API}/sessions/start`, { routine_id: routineId, start_time: startTime });
  const targets = loadTargets();
  const target = targets[routineId] || estimateRoutineMinutes(routine);
  S = {
    id: res.session_id, routineId, routineName: routine.name, dayType: routine.day_type,
    startTime, targetDuration: target, preWorkout: "none",
    exercises: routine.exercises.map(rex => buildExState(rex)),
  };
  saveLS();
  switchTab("workout");
  renderActiveSession();
  drainPendingAdds();  // drain any legacy queued adds (pre inline-discovery)
  // fetch last-session data per exercise (async, fills ghosts + overload hints)
  S.exercises.forEach(ex => hydrateLastSession(ex));
}

function buildExState(rex) {
  return {
    routineExerciseId: rex.routine_exercise_id, exerciseId: rex.exercise_id,
    name: rex.name, muscle_group: rex.muscle_group, equipment: rex.equipment,
    exercise_type: rex.exercise_type, is_cardio: !!rex.is_cardio,
    rep_min: rex.rep_min, rep_max: rex.rep_max, rest_seconds: rex.rest_seconds || 90,
    // Prescribed working weight + cue from the locked plan. Targets only — they
    // seed placeholders, never a logged value.
    targetWeight: rex.target_weight != null ? +rex.target_weight : null,
    slotNotes: rex.notes || null,
    plannedSets: rex.sets || 3, rowCount: rex.sets || 3,
    lastSession: undefined, loggedSets: [],
    ranks: { bronze: rex.rank_bronze, silver: rex.rank_silver, gold: rex.rank_gold, platinum: rex.rank_platinum, diamond: rex.rank_diamond },
  };
}

async function hydrateLastSession(ex) {
  const excl = S ? `?exclude_session=${S.id}` : "";
  try {
    if (isCardioEx(ex)) {
      // cardio keeps the raw last-session shape (needs notes for the intensity ghost)
      const ls = await apiGet(`${API}/exercises/${ex.exerciseId}/last-session${excl}`);
      ex.lastSession = (ls && ls.sets) ? ls : null;
    } else {
      const lp = await apiGet(`${API}/exercises/${ex.exerciseId}/last-performance${excl}`);
      ex.lastSession = lp.found
        ? { date: lp.session_date, days_ago: lp.days_ago, sets: lp.sets,
            best: lp.best_working, top_set_1rm: lp.top_set_1rm }
        : null;
      hydrateRecommendation(ex);
    }
    saveLS();
    refreshExerciseCard(ex);
  } catch (e) { ex.lastSession = null; }
}

async function hydrateRecommendation(ex) {
  if (isCardioEx(ex)) { ex.recommendation = null; return; }
  try {
    const q = new URLSearchParams();
    if (S) q.set("exclude_session", S.id);
    if (ex.rep_min) q.set("rep_min", ex.rep_min);
    if (ex.rep_max) q.set("rep_max", ex.rep_max);
    const rec = await apiGet(`${API}/exercises/${ex.exerciseId}/recommendation?${q}`);
    ex.recommendation = (rec && rec.found) ? rec : null;
  } catch (e) { ex.recommendation = null; }
  saveLS();
  // only repaint the chip — a full refresh would wipe half-typed set inputs
  const card = $(`.exercise-card[data-ex="${ex.exerciseId}"]`);
  if (card) renderRecChip(ex, card);
}

async function resumeSession(active) {
  $("#resume-banner").hidden = true;
  const routine = await getRoutineFull(active.routine_id);
  const targets = loadTargets();
  const priorPw = (active.sets || [])
    .map(st => st.pre_workout_type)
    .find(t => t && t !== "none") || "none";
  S = {
    id: active.id, routineId: active.routine_id, routineName: active.routine_name || routine.name,
    dayType: active.day_type || routine.day_type, startTime: active.start_time,
    targetDuration: targets[active.routine_id] || estimateRoutineMinutes(routine),
    preWorkout: priorPw,
    exercises: routine.exercises.map(rex => buildExState(rex)),
  };
  // merge already-logged sets from server
  const byEx = {};
  (active.sets || []).forEach(st => { (byEx[st.exercise_id] = byEx[st.exercise_id] || []).push(st); });
  S.exercises.forEach(ex => {
    const logged = byEx[ex.exerciseId] || [];
    ex.loggedSets = logged.map(st => ({
      setId: st.id, setNumber: st.set_number, setType: st.set_type,
      weight: st.weight_kg, reps: st.reps, rpe: st.rpe, isPr: st.is_pr, oneRm: oneRm(st.weight_kg, st.reps),
    }));
    if (ex.loggedSets.length > ex.rowCount) ex.rowCount = ex.loggedSets.length;
    delete byEx[ex.exerciseId];
  });
  // any sets for exercises not in routine (swapped) — append as extra cards
  Object.keys(byEx).forEach(exId => {
    const lib = EX_BY_ID[exId]; if (!lib) return;
    const st = buildExState({ routine_exercise_id: null, exercise_id: +exId, name: lib.name,
      muscle_group: lib.muscle_group, equipment: lib.equipment, exercise_type: lib.exercise_type,
      is_cardio: lib.exercise_type === "cardio", rep_min: 8, rep_max: 12, rest_seconds: 90, sets: byEx[exId].length,
      rank_bronze: lib.rank_bronze, rank_silver: lib.rank_silver, rank_gold: lib.rank_gold,
      rank_platinum: lib.rank_platinum, rank_diamond: lib.rank_diamond });
    st.loggedSets = byEx[exId].map(x => ({ setId: x.id, setNumber: x.set_number, setType: x.set_type,
      weight: x.weight_kg, reps: x.reps, rpe: x.rpe, isPr: x.is_pr, oneRm: oneRm(x.weight_kg, x.reps) }));
    S.exercises.push(st);
  });
  saveLS();
  initAudio(); requestNotifyPermission();
  renderActiveSession();
  S.exercises.forEach(ex => hydrateLastSession(ex));
  toast("Session resumed");
}

function renderActiveSession() {
  $("#workout-routines").hidden = true;
  $("#resume-banner").hidden = true;
  const wrap = $("#active-session"); wrap.hidden = false;
  $("#sh-routine").textContent = S.routineName;
  const durInput = $("#sh-dur-input");
  if (durInput) durInput.value = S.targetDuration || estimateRoutineMinutes({ exercises: S.exercises.map(e => ({ sets: e.plannedSets })) });
  syncPreWorkoutControl();
  const list = $("#exercise-list"); list.innerHTML = "";
  S.exercises.forEach(ex => list.appendChild(buildExerciseCard(ex)));
  updateSessionTotals();
  startSessionTimer();
}

/* ── Pre-workout control (logged once, carried on every set this session) ── */
function syncPreWorkoutControl() {
  const toggle = $("#pw-toggle"), sel = $("#pw-select");
  if (!toggle || !sel) return;
  const pw = (S && S.preWorkout) || "none";
  const on = pw !== "none";
  toggle.checked = on;
  sel.disabled = !on;
  if (on) sel.value = pw;
}
function wirePreWorkout() {
  const toggle = $("#pw-toggle"), sel = $("#pw-select");
  if (!toggle || !sel) return;
  const commit = () => {
    if (!S) return;
    S.preWorkout = toggle.checked ? (sel.value || "energy_drink") : "none";
    sel.disabled = !toggle.checked;
    saveLS();
  };
  toggle.addEventListener("change", commit);
  sel.addEventListener("change", commit);
}

/* ── Session target-duration stepper (header) ── */
function adjustSessionTarget(delta) {
  const input = $("#sh-dur-input"); if (!input) return;
  let v = parseInt(input.value, 10); if (isNaN(v)) v = 60;
  v = Math.max(5, Math.min(240, v + delta));
  input.value = v; commitSessionTarget();
}
function commitSessionTarget() {
  const input = $("#sh-dur-input"); if (!input || !S) return;
  let v = parseInt(input.value, 10); if (isNaN(v) || v < 5) v = 5; if (v > 240) v = 240;
  input.value = v; S.targetDuration = v;
  if (S.routineId != null) saveTarget(S.routineId, v);
  saveLS();
}
(function wireSessionTarget() {
  const minus = $("#sh-dur-minus"), plus = $("#sh-dur-plus"), input = $("#sh-dur-input");
  if (minus) minus.addEventListener("click", () => adjustSessionTarget(-5));
  if (plus)  plus.addEventListener("click", () => adjustSessionTarget(5));
  if (input) input.addEventListener("change", commitSessionTarget);
})();

/* The prescribed target for this slot — "PLAN 60kg × 5×5 · warm-up 20×5, 40×3,
   50×2". Rendered from the routine, so it says what the plan asks for; what was
   actually lifted always comes from the LAST line and the logged rows below.
   Exercises added ad-hoc mid-session carry no prescription and show nothing. */
function planPrescription(ex) {
  if (isCardioEx(ex)) {
    if (ex.rep_min == null) return "";
    return ex.rep_min === ex.rep_max ? `${ex.rep_min} min` : `${ex.rep_min}–${ex.rep_max} min`;
  }
  if (ex.rep_min == null) return "";
  const reps = ex.rep_min === ex.rep_max ? `${ex.rep_min}` : `${ex.rep_min}–${ex.rep_max}`;
  const sets = `${ex.plannedSets}×${reps}`;
  return ex.targetWeight ? `${fmtKg(ex.targetWeight)}kg × ${sets}` : sets;
}
function planLine(ex) {
  const p = planPrescription(ex);
  if (!p && !ex.slotNotes) return "";
  return `<div class="ec-plan"><span class="plan-label">PLAN</span>${esc(p)}` +
    (ex.slotNotes ? ` <span class="muted-sub">· ${esc(ex.slotNotes)}</span>` : "") + `</div>`;
}

/* ── Exercise card ── */
function buildExerciseCard(ex) {
  const card = el("div", "exercise-card sci-fi-panel"); card.dataset.ex = ex.exerciseId;
  const cardio = isCardioEx(ex);
  const addLabel = cardio ? "+ Add Bout" : "+ Add Set";
  card.innerHTML = `
    <div class="ec-head">
      <div class="ec-title">
        <div class="ec-name">${esc(ex.name)}
          ${cardio ? "" : `<button class="ec-icon-btn warmup-btn" title="Warmup calculator">${IC_FLAME}</button>`}
        </div>
        <div class="ec-muscle">${esc(ex.muscle_group)} · ${esc(ex.equipment||(cardio?"cardio":""))}</div>
      </div>
      <div class="ec-actions">
        ${cardio ? "" : '<button class="ec-icon-btn swap-btn" title="Swap exercise">⇄</button>'}
        <button class="ec-icon-btn watch-btn" title="Watch">▶</button>
        <button class="ec-icon-btn remove-ex-btn" title="Remove from session">✕</button>
      </div>
    </div>
    <div class="ec-rankline"></div>
    ${planLine(ex)}
    <div class="ec-lasttime-slot"></div>
    <div class="ec-rec-slot"></div>
    <div class="set-rows"></div>
    <button class="btn add-set-btn">${addLabel}</button>`;
  corners(card);
  // wire header buttons
  const warmupBtn = card.querySelector(".warmup-btn");
  if (warmupBtn) warmupBtn.addEventListener("click", (e) => openWarmup(e.currentTarget, ex));
  const swapBtn = card.querySelector(".swap-btn");
  if (swapBtn) swapBtn.addEventListener("click", () => openSwap(ex));
  card.querySelector(".watch-btn").addEventListener("click", () => openVideo(EX_BY_ID[ex.exerciseId] || ex));
  card.querySelector(".remove-ex-btn").addEventListener("click", () => removeExercise(ex));
  card.querySelector(".add-set-btn").addEventListener("click", () => { ex.rowCount++; renderSetRows(ex, card); });
  renderSetRows(ex, card);
  if (ex._pr === undefined) ex._pr = PR_BY_EX[ex.exerciseId] || null;
  refreshExtras(ex, card);
  return card;
}

/* ── Remove exercise from the current session (session-only) ── */
async function removeExercise(ex) {
  if (!S) return;
  const n = ex.loggedSets.length;
  const msg = n
    ? `Remove ${ex.name} from this session? Its ${n} logged set${n > 1 ? "s" : ""} will be deleted. Sets for other exercises are kept.`
    : `Remove ${ex.name} from this session?`;
  if (!confirm(msg)) return;
  // delete this exercise's logged sets from the server (others untouched)
  for (const s of ex.loggedSets) {
    if (s.setId) { try { await apiDel(`${API}/sets/${s.setId}`); } catch (e) {} }
  }
  const idx = S.exercises.indexOf(ex);
  if (idx >= 0) S.exercises.splice(idx, 1);
  saveLS();
  renderActiveSession();
  updateSessionTotals();
  discoverSessionChanged();
  toast(`Removed ${ex.name}`);
}

/* ── Add an exercise to the current session (session-only, not the template) ── */
function addExerciseToSession(lib) {
  if (!S) return;
  if (S.exercises.some(e => e.exerciseId === lib.id)) { toast("Already in this session"); return; }
  const st = buildExState({
    routine_exercise_id: null, exercise_id: lib.id, name: lib.name,
    muscle_group: lib.muscle_group, equipment: lib.equipment,
    exercise_type: lib.exercise_type, is_cardio: lib.exercise_type === "cardio",
    rep_min: 8, rep_max: 12, rest_seconds: 90, sets: isCardioEx(lib) ? 1 : 3,
    rank_bronze: lib.rank_bronze, rank_silver: lib.rank_silver, rank_gold: lib.rank_gold,
    rank_platinum: lib.rank_platinum, rank_diamond: lib.rank_diamond,
  });
  S.exercises.push(st);
  saveLS();
  renderActiveSession();
  hydrateLastSession(st);
  discoverSessionChanged();
  const card = $(`.exercise-card[data-ex="${lib.id}"]`);
  if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  toast(`Added ${lib.name}`);
}
/* ── Legacy pending-adds drain ───────────────────────────────────────────────
   The old separate exercise-library page queued "Add to workout" rows in
   localStorage under LS_PENDING for the next /gym load to pick up. That page is
   gone (discovery is now inline), but we still drain any rows a previous build
   left queued so nothing is silently dropped. New adds go straight into the
   session via addCatalogueToSession. */
const LS_PENDING = "gym_pending_adds";
function drainPendingAdds() {
  if (!S) return;
  let q;
  try { q = JSON.parse(localStorage.getItem(LS_PENDING) || "[]"); } catch (e) { q = []; }
  if (!Array.isArray(q) || !q.length) return;
  localStorage.removeItem(LS_PENDING);
  q.forEach(lib => { if (lib && lib.id != null) addExerciseToSession(lib); });
}
/* ══ TRY SOMETHING NEW — inline, muscle-aware exercise discovery ═══════════
   Folds the 1,324-exercise catalogue into the active session: Suggested mode
   ranks moves for the muscle(s) being trained now; Search mode is a debounced
   name lookup. Both add via the EXISTING bridge (POST add-to-workout →
   addExerciseToSession), so there is no parallel logger. */
const DISC_API = "/api/exercises";
const DISC = { mode: "suggested", query: "", seq: 0, loadedOnce: false };

function debounce(fn, ms) {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/* Muscle groups + names already in today's session — the suggestion signal. */
function sessionMuscles() {
  if (!S) return [];
  return [...new Set(S.exercises.map(e => e.muscle_group).filter(Boolean))];
}
function sessionExerciseNames() {
  return S ? S.exercises.map(e => e.name).filter(Boolean) : [];
}

/* A GIF thumbnail with a skeleton shimmer until it loads; clean placeholder on
   miss or error — never a broken image. */
function gifThumb(url, alt, cls) {
  const wrap = el("div", "disc-gif" + (cls ? " " + cls : ""));
  if (!url) { wrap.classList.add("disc-gif-empty"); wrap.innerHTML = IC_DUMBBELL; return wrap; }
  wrap.classList.add("disc-gif-loading");
  const img = el("img");
  img.loading = "lazy"; img.decoding = "async"; img.alt = alt || "";
  img.addEventListener("load", () => wrap.classList.remove("disc-gif-loading"));
  img.addEventListener("error", () => {
    wrap.classList.remove("disc-gif-loading");
    wrap.classList.add("disc-gif-empty"); wrap.innerHTML = IC_DUMBBELL;
  });
  img.src = url;
  wrap.appendChild(img);
  return wrap;
}

/* One horizontally-scrollable discovery card. */
function discoverCard(ex) {
  const card = el("div", "disc-card");
  card.appendChild(gifThumb(ex.gif_url, ex.name));
  const muscle = ex.muscle || ex.category || ex.target_muscle || "";
  const body = el("div", "disc-cbody");
  // The dataset names machines by mechanism ("lever seated fly"); when we know
  // the gym-floor name ("Pec Deck") lead with it and keep the catalogue name as
  // the tooltip, so the card matches what's written on the machine.
  const name = ex.aka || ex.name;
  body.innerHTML = `
    <div class="disc-name" title="${esc(ex.name)}">${esc(name)}</div>
    <div class="disc-tags">
      ${muscle ? `<span class="disc-tag disc-muscle">${esc(muscle)}</span>` : ""}
      ${ex.equipment ? `<span class="disc-tag disc-equip">${esc(ex.equipment)}</span>` : ""}
      ${ex.is_home_friendly ? `<span class="disc-tag disc-home" title="Home-friendly">🏠</span>` : ""}
    </div>`;
  const add = el("button", "btn btn-grad disc-add", "＋ Add");
  add.addEventListener("click", (e) => { e.stopPropagation(); addCatalogueToSession(ex, add, card); });
  body.appendChild(add);
  card.appendChild(body);
  // Tap anywhere else on the card → detail bottom-sheet.
  card.addEventListener("click", () => openExDetail(ex));
  return card;
}

/* Skeleton cards while a fetch is in flight (matches ASFA shimmer, not a spinner). */
function discoverSkeletons(n = 5) {
  const wrap = $("#disc-cards"); wrap.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const c = el("div", "disc-card disc-card-skel");
    c.appendChild(el("div", "disc-gif skeleton"));
    c.appendChild(el("div", "disc-cbody", '<div class="skeleton skeleton-row"></div><div class="skeleton skeleton-row short"></div>'));
    wrap.appendChild(c);
  }
}

function discoverRender(list, emptyMsg) {
  const wrap = $("#disc-cards"); wrap.innerHTML = "";
  if (!list || !list.length) { wrap.appendChild(el("div", "disc-empty", esc(emptyMsg || "Nothing to show."))); return; }
  list.forEach(ex => wrap.appendChild(discoverCard(ex)));
}

async function loadSuggested() {
  const seq = ++DISC.seq;
  DISC.loadedOnce = true;
  discoverSkeletons();
  const params = new URLSearchParams({ limit: "12" });
  const m = sessionMuscles(); if (m.length) params.set("muscles", m.join(","));
  const ex = sessionExerciseNames(); if (ex.length) params.set("exclude", ex.join(","));
  let data;
  try { data = await apiGet(`${DISC_API}/suggested?${params}`); }
  catch (e) { if (seq === DISC.seq) discoverRender([], "Couldn't load suggestions."); return; }
  if (seq !== DISC.seq) return;                    // a newer request superseded us
  const hint = $("#disc-hint");
  if (data.fallback) hint.textContent = "Log a set and these tune to what you're training.";
  else hint.textContent = `Fresh ideas for ${data.muscles.join(", ")} — not in today's session.`;
  discoverRender(data.exercises, "No new moves for this muscle right now.");
}

async function runSearch(q) {
  const seq = ++DISC.seq;
  q = (q || "").trim();
  const hint = $("#disc-hint");
  if (!q) { hint.textContent = "Type an exercise, muscle, or equipment."; $("#disc-cards").innerHTML = ""; return; }
  hint.textContent = `Results for “${q}”.`;
  discoverSkeletons();
  let data;
  try { data = await apiGet(`${DISC_API}?q=${encodeURIComponent(q)}&per_page=24`); }
  catch (e) { if (seq === DISC.seq) discoverRender([], "Search failed . Try again."); return; }
  if (seq !== DISC.seq) return;
  discoverRender(data.exercises, "No match — try a broader term.");
}
const runSearchDebounced = debounce(runSearch, 300);

/* Add a catalogue exercise via the existing bridge, then hand the resulting
   gym_exercises row to the normal session flow. Keeps the GIF around so the
   how-to modal can show it. */
async function addCatalogueToSession(ex, btn, card) {
  if (!S) { toast("Start a workout first"); return; }
  if (btn) { btn.disabled = true; btn.textContent = "…"; }
  try {
    const res = await apiPost(`${DISC_API}/${ex.id}/add-to-workout`);
    const gymEx = res.gym_exercise;
    if (!gymEx) throw new Error("no gym_exercise");
    // Remember the demo GIF + instructions against the gym id so the ▶ modal
    // can show them (the gym-library cache was built at boot without this row).
    EX_BY_ID[gymEx.id] = Object.assign({}, gymEx, {
      gif_url: ex.gif_url, image_url: ex.image_url,
      instructions: ex.instructions || gymEx.instructions,
      target_muscle: ex.target_muscle,
    });
    if (!EXERCISES.some(e => e.id === gymEx.id)) EXERCISES.push(EX_BY_ID[gymEx.id]);
    const already = S.exercises.some(e => e.exerciseId === gymEx.id);
    addExerciseToSession(gymEx);                   // ← the one true add path
    if (btn) { btn.textContent = "✓ Added"; btn.classList.add("added"); }
    if (card) card.classList.add("disc-card-added");
    // Refresh suggestions so the just-added move drops out (Suggested mode only).
    if (!already && DISC.mode === "suggested") setTimeout(loadSuggested, 400);
  } catch (e) {
    if (btn) { btn.disabled = false; btn.textContent = "＋ Add"; }
    toast("Couldn't add . Try again");
  }
}

/* ── Detail bottom-sheet ── */
function openExDetail(ex) {
  const body = $("#exdetail-body");
  const muscle = ex.muscle || ex.category || "";
  const secondary = ex.target_muscle && ex.target_muscle !== muscle ? ex.target_muscle : "";
  body.innerHTML = "";
  body.appendChild(gifThumb(ex.gif_url, ex.name, "disc-gif-lg"));
  const meta = el("div", "exd-meta");
  meta.innerHTML = `
    <h2 class="exd-name">${esc(ex.name)} ${ex.is_home_friendly ? '<span class="disc-tag disc-home" title="Home-friendly">🏠</span>' : ""}</h2>
    <div class="exd-tags">
      ${muscle ? `<span class="disc-tag disc-muscle">${esc(muscle)}</span>` : ""}
      ${secondary ? `<span class="disc-tag">${esc(secondary)}</span>` : ""}
      ${ex.equipment ? `<span class="disc-tag disc-equip">${esc(ex.equipment)}</span>` : ""}
    </div>
    ${ex.instructions ? `<div class="exd-section"><h4>How To</h4><div class="exd-steps">${esc(ex.instructions)}</div></div>` : ""}`;
  body.appendChild(meta);
  const add = el("button", "btn btn-grad exd-add", "＋ Add to today's workout");
  add.addEventListener("click", () => {
    addCatalogueToSession(ex, add, null);
    setTimeout(closeExDetail, 500);
  });
  body.appendChild(add);
  openSheet();
}
function openSheet() {
  const s = $("#exdetail-sheet"); s.hidden = false;
  requestAnimationFrame(() => s.classList.add("open"));
  document.body.classList.add("sheet-open");
}
function closeExDetail() {
  const s = $("#exdetail-sheet"); s.classList.remove("open");
  document.body.classList.remove("sheet-open");
  setTimeout(() => { s.hidden = true; }, 220);
}

/* Called after the session changes (add/remove) so Suggested stays relevant. */
function discoverSessionChanged() {
  if (DISC.mode === "suggested" && DISC.loadedOnce && !$("#discover-body").hidden) loadSuggested();
}

function setDiscoverMode(mode) {
  DISC.mode = mode;
  $$(".disc-mode").forEach(b => b.classList.toggle("active", b.dataset.dmode === mode));
  $("#disc-search-wrap").hidden = mode !== "search";
  if (mode === "search") { const s = $("#disc-search"); runSearch(s.value); s.focus(); }
  else loadSuggested();
}

function initDiscover() {
  const toggle = $("#discover-toggle"), bodyEl = $("#discover-body");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const open = bodyEl.hidden;
    bodyEl.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    $("#discover-panel").classList.toggle("open", open);
    $("#disc-toggle-sub").textContent = open ? "" : "tap to explore";
    if (open && DISC.mode === "suggested") loadSuggested();
  });
  $$(".disc-mode").forEach(b => b.addEventListener("click", () => setDiscoverMode(b.dataset.dmode)));
  const search = $("#disc-search");
  if (search) search.addEventListener("input", (e) => { DISC.query = e.target.value; runSearchDebounced(e.target.value); });
  const sheet = $("#exdetail-sheet");
  $("#exdetail-close").addEventListener("click", closeExDetail);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeExDetail(); });
}

function refreshExerciseCard(ex) {
  const card = $(`.exercise-card[data-ex="${ex.exerciseId}"]`); if (card) refreshExtras(ex, card);
}
function refreshExtras(ex, card) {
  const cardio = isCardioEx(ex);
  // rank + PR line (cardio has no rank/PR — show a cardio tag instead)
  const rl = card.querySelector(".ec-rankline");
  if (cardio) {
    rl.innerHTML = `<span class="rank-badge rank-cardio">Cardio · +50 XP</span>`;
  } else if (ex._pr && ex._pr.weight_kg != null) {
    const lib = EX_BY_ID[ex.exerciseId] || {};
    const rank = computeRank(lib, ex._pr.weight_kg);
    rl.innerHTML = `<span class="rank-badge rank-${rank.toLowerCase()}">${rank}</span>
      <span class="muted-sub" style="margin-left:6px">PR ${fmtKg(ex._pr.weight_kg)}kg × ${ex._pr.reps}</span>`;
  } else { rl.innerHTML = `<span class="rank-badge rank-unranked">Unranked</span>`; }
  // last time
  const slot = card.querySelector(".ec-lasttime-slot");
  if (ex.lastSession && ex.lastSession.sets && ex.lastSession.sets.length) {
    const sets = cardio
      ? ex.lastSession.sets.map(s => `${s.reps} min${s.notes ? " (" + esc(s.notes) + ")" : ""}`).join(", ")
      : ex.lastSession.sets.map(s => `${fmtKg(s.weight_kg)}kg×${s.reps}`).join(", ");
    const d = ex.lastSession.date ? new Date(ex.lastSession.date + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "";
    const daysAgo = ex.lastSession.days_ago != null ? ex.lastSession.days_ago
      : (ex.lastSession.date ? Math.max(0, Math.round((Date.now() - new Date(ex.lastSession.date + "T00:00:00")) / 86400000)) : null);
    const ago = daysAgo == null ? "" : ` · ${daysAgo === 0 ? "today" : daysAgo + " day" + (daysAgo > 1 ? "s" : "") + " ago"}`;
    slot.innerHTML = `<div class="ec-lasttime"><span class="lt-label">LAST</span>${sets} <span class="muted-sub">(${esc(d)}${ago})</span>
      ${cardio ? "" : `<button class="lt-fill-btn">↻ Fill all from last time (${esc(d)})</button>`}</div>`;
    const fillBtn = slot.querySelector(".lt-fill-btn");
    if (fillBtn) fillBtn.addEventListener("click", () => fillAllFromLast(ex, card));
  } else if (ex.lastSession === null) {
    slot.innerHTML = cardio ? "" :
      `<div class="ec-lasttime first-time"><span class="lt-label">NEW</span>First time logging this — set your baseline.</div>`;
  }
  // add-weight recommendation chip (replaces v2's flat overload hint)
  renderRecChip(ex, card);
  renderSetRows(ex, card);
}

/* ── Smart progression: fill-all + recommendation chip ── */
function fillAllFromLast(ex, card) {
  const lastSets = (ex.lastSession && ex.lastSession.sets) || [];
  if (!lastSets.length) return;
  if (ex.rowCount < lastSets.length) { ex.rowCount = lastSets.length; renderSetRows(ex, card); }
  card.querySelectorAll(".set-row").forEach((row, i) => {
    if (row.classList.contains("done")) return;
    const ghost = lastSets[i]; if (!ghost) return;   // extra rows stay blank
    const typeSel = row.querySelector(".set-type-sel");
    if (typeSel && ghost.set_type) typeSel.value = ghost.set_type;
    const w = row.querySelector(".w-in"), r = row.querySelector(".r-in");
    if (w) w.value = fmtKg(ghost.weight_kg);
    if (r) r.value = ghost.reps;
  });
  toast("Filled from last time — edit anything, then ✓ to log");
}

const REC_META = {
  progress:  { cls: "rec-progress" },
  beat_reps: { cls: "rec-beat" },
  hold:      { cls: "rec-hold" },
  deload:    { cls: "rec-deload" },
};
function recChipText(rec) {
  const w = fmtKg(rec.recommended_weight), lw = fmtKg(rec.last_top_weight);
  switch (rec.verdict) {
    case "progress":  return `Add ${fmtKg(rec.increment)}kg → try ${w}kg × ${rec.recommended_reps}`;
    case "beat_reps": return rec.last_top_weight > 0
      ? `Same ${lw}kg — beat last time, aim ${rec.recommended_reps}+ reps`
      : `Bodyweight — beat last time, aim ${rec.recommended_reps}+ reps`;
    case "hold":      return `Hold ${lw}kg — consolidate this weight`;
    case "deload":    return `Drop to ${w}kg — rebuild form, you missed the range`;
    default:          return "";
  }
}
function renderRecChip(ex, card) {
  const slot = card.querySelector(".ec-rec-slot"); if (!slot) return;
  const rec = ex.recommendation;
  if (isCardioEx(ex) || !rec || !rec.found) { slot.innerHTML = ""; return; }
  const meta = REC_META[rec.verdict] || REC_META.beat_reps;
  const reason = (rec.reason || "") + (rec.confidence === "medium"
    ? " (based on 1 session — more data will sharpen this)" : "");
  slot.innerHTML = `
    <div class="rec-chip ${meta.cls}">
      <button class="rec-text" title="Tap for why">${esc(recChipText(rec))}</button>
      <button class="btn rec-use">Use</button>
      <div class="rec-reason" hidden>${esc(reason)}</div>
    </div>`;
  slot.querySelector(".rec-text").addEventListener("click", () => {
    const r = slot.querySelector(".rec-reason"); r.hidden = !r.hidden;
  });
  slot.querySelector(".rec-use").addEventListener("click", () => applyRecommendation(ex, card));
}
function applyRecommendation(ex, card) {
  const rec = ex.recommendation; if (!rec || !rec.found) return;
  card.querySelectorAll(".set-row").forEach(row => {
    if (row.classList.contains("done")) return;
    const typeSel = row.querySelector(".set-type-sel");
    if (typeSel && typeSel.value !== "working") return;  // only working rows
    const w = row.querySelector(".w-in"), r = row.querySelector(".r-in");
    if (w) w.value = fmtKg(rec.recommended_weight);
    if (r) r.value = rec.recommended_reps;
  });
  toast("Targets filled — still yours to confirm with ✓");
}

/* Tap-to-confirm: fill this row from the double-progression recommendation
   (preferred) or the ghost/last-time values, then log it in the same tap via
   the normal submit path. Only offered on weight rows that have a ghost — cardio
   and first-time (no ghost/rec) exercises never show the ↯ button. */
function quickLogSet(ex, idx, row, card) {
  if (isCardioEx(ex)) return;                         // weight-based only
  if (row.classList.contains("done")) return;
  const rec = ex.recommendation;
  const ghost = ((ex.lastSession && ex.lastSession.sets) || [])[idx];
  const typeSel = row.querySelector(".set-type-sel");
  const w = row.querySelector(".w-in"), r = row.querySelector(".r-in");
  const working = !typeSel || typeSel.value === "working";
  if (rec && rec.found && working) {                  // recommendation takes priority
    w.value = fmtKg(rec.recommended_weight);
    r.value = rec.recommended_reps;
  } else if (ghost) {                                 // else plain last-time values
    if (typeSel && ghost.set_type) typeSel.value = ghost.set_type;
    w.value = fmtKg(ghost.weight_kg);
    r.value = ghost.reps;
  } else {
    return;                                           // nothing to pull from
  }
  completeSet(ex, idx, row, card);                    // reuse the canonical log path
}

function renderSetRows(ex, card) {
  if (isCardioEx(ex)) { renderCardioRows(ex, card); return; }
  const wrap = card.querySelector(".set-rows"); wrap.innerHTML = "";
  const barbell = (ex.equipment === "barbell");
  const lastSets = (ex.lastSession && ex.lastSession.sets) ? ex.lastSession.sets : [];
  const rows = Math.max(ex.rowCount, ex.loggedSets.length);
  for (let i = 0; i < rows; i++) {
    const logged = ex.loggedSets[i];
    const ghost = lastSets[i];
    const row = el("div", "set-row" + (logged ? " done" : "")); row.dataset.idx = i;
    const defType = "working";
    const typeOpts = ["warmup", "working", "dropset", "failure"].map(t =>
      `<option value="${t}" ${((logged?logged.setType:defType) === t) ? "selected" : ""}>${t[0].toUpperCase()+t.slice(1)}</option>`).join("");
    // Placeholder priority: last time > the plan's prescription > a bare unit
    // hint. Never a value — the field stays empty until it's typed or filled.
    const wHint = ghost ? fmtKg(ghost.weight_kg) : (ex.targetWeight ? fmtKg(ex.targetWeight) : "kg");
    const rHint = ghost ? ghost.reps : (ex.rep_min != null ? ex.rep_min : "reps");
    const wGhost = `placeholder="${wHint}"`;
    const rGhost = `placeholder="${rHint}"`;
    row.innerHTML = `
      <div class="set-num">${i + 1}</div>
      <select class="set-type-sel" ${logged ? "disabled" : ""}>${typeOpts}</select>
      <div class="num-wrap">
        <input class="num-input w-in" inputmode="decimal" ${wGhost} value="${logged ? fmtKg(logged.weight) : ""}" ${logged ? "disabled" : ""}>
        ${barbell ? `<button class="plate-btn" title="Plate calculator" tabindex="-1">${IC_PLATE}</button>` : ""}
      </div>
      <input class="num-input r-in" inputmode="numeric" ${rGhost} value="${logged ? logged.reps : ""}" ${logged ? "disabled" : ""}>
      <input class="num-input rpe-in" inputmode="numeric" min="6" max="10" placeholder="RPE"
             title="RPE — 6 = easy · 10 = max effort · blank if unsure"
             value="${logged && logged.rpe != null ? logged.rpe : ""}" ${logged ? "disabled" : ""}>
      <button class="set-check" title="${logged ? "Delete set" : "Complete set"}">${logged ? "✕" : "✓"}</button>`;
    const check = row.querySelector(".set-check");
    if (logged) {
      check.addEventListener("click", () => deleteLoggedSet(ex, i, card));
    } else {
      check.addEventListener("click", () => completeSet(ex, i, row, card));
      if (ghost) {
        // ↯ tap-to-confirm (fill from rec/ghost + log in one tap) alongside the
        // ↻ fill-only button, grouped just left of the manual ✓. Ghost-gated, so
        // first-time exercises (no ghost) show neither and keep baseline messaging.
        const mini = el("div", "set-mini");
        const quick = el("button", "set-quicklog", "↯");
        quick.title = (ex.recommendation && ex.recommendation.found)
          ? "Log this set with the recommended weight × reps"
          : "Log this set with last time's weight × reps";
        const fill = el("button", "ec-icon-btn set-fill", "↻");
        fill.title = "Fill last time (edit before logging)";
        mini.appendChild(quick);
        mini.appendChild(fill);
        check.insertAdjacentElement("beforebegin", mini);
        quick.addEventListener("click", () => quickLogSet(ex, i, row, card));
        fill.addEventListener("click", () => {
          row.querySelector(".w-in").value = fmtKg(ghost.weight_kg);
          row.querySelector(".r-in").value = ghost.reps;
        });
      }
      const plateBtn = row.querySelector(".plate-btn");
      if (plateBtn) plateBtn.addEventListener("click", (e) => openPlate(e.currentTarget, +row.querySelector(".w-in").value || 0));
    }
    wrap.appendChild(row);
  }
}

/* Cardio rows: duration (min) + intensity/notes only — no weight/reps/type. */
function renderCardioRows(ex, card) {
  const wrap = card.querySelector(".set-rows"); wrap.innerHTML = "";
  const lastSets = (ex.lastSession && ex.lastSession.sets) ? ex.lastSession.sets : [];
  const rows = Math.max(ex.rowCount, ex.loggedSets.length, 1);
  for (let i = 0; i < rows; i++) {
    const logged = ex.loggedSets[i];
    const ghost = lastSets[i];
    const row = el("div", "set-row cardio-row" + (logged ? " done" : "")); row.dataset.idx = i;
    const durVal = logged ? logged.reps : "";
    // The plan's prescribed duration beats the generic 30 min default.
    const planMin = ex.rep_min != null ? ex.rep_min : CARDIO_DEFAULT_MIN;
    const durGhost = ghost ? `placeholder="${ghost.reps}"` : `placeholder="${planMin}"`;
    const intVal = logged ? (logged.notes || "") : "";
    const intGhost = (ghost && ghost.notes) ? `placeholder="${esc(ghost.notes)}"` : `placeholder="speed / incline e.g. 3.5 / 13"`;
    row.innerHTML = `
      <div class="set-num">${i + 1}</div>
      <div class="cardio-dur"><input class="num-input dur-min" inputmode="numeric" ${durGhost} value="${durVal}" ${logged ? "disabled" : ""}><span class="dur-unit">min</span></div>
      <input class="num-input int-in" type="text" ${intGhost} value="${esc(intVal)}" ${logged ? "disabled" : ""}>
      <button class="set-check" title="${logged ? "Delete" : "Log cardio"}">${logged ? "✕" : "✓"}</button>`;
    const check = row.querySelector(".set-check");
    if (logged) {
      check.addEventListener("click", () => deleteLoggedSet(ex, i, card));
    } else {
      // default the duration to 30 min if left blank on focus-out convenience
      const durEl = row.querySelector(".dur-min");
      if (!durEl.value && !ghost) durEl.value = planMin;
      check.addEventListener("click", () => completeSet(ex, i, row, card));
    }
    wrap.appendChild(row);
  }
}

async function completeSet(ex, idx, row, card) {
  const cardio = isCardioEx(ex);
  const setNumber = idx + 1;
  let weight, reps, type, notes = "", rpe = null;
  if (cardio) {
    reps = parseInt(row.querySelector(".dur-min").value, 10);
    if (isNaN(reps) || reps <= 0) reps = CARDIO_DEFAULT_MIN;
    weight = 0; type = "working";
    notes = (row.querySelector(".int-in").value || "").trim();
  } else {
    const w = parseFloat(row.querySelector(".w-in").value);
    reps = parseInt(row.querySelector(".r-in").value, 10);
    type = row.querySelector(".set-type-sel").value;
    if (isNaN(reps) || reps <= 0) { toast("Enter reps"); return; }
    weight = isNaN(w) ? 0 : w;
    const rpeEl = row.querySelector(".rpe-in");           // optional 6–10, blank = null
    const rv = rpeEl ? parseInt(rpeEl.value, 10) : NaN;
    rpe = (!isNaN(rv) && rv >= 6 && rv <= 10) ? rv : null;
  }
  CURRENT_EX_ID = ex.exerciseId;
  try {
    const res = await apiPost(`${API}/sets`, { session_id: S.id, exercise_id: ex.exerciseId,
      set_number: setNumber, set_type: type, weight_kg: weight, reps, notes, rpe,
      pre_workout_type: (S && S.preWorkout) || "none" });
    ex.loggedSets[idx] = { setId: res.id, setNumber, setType: type, weight, reps, notes, rpe,
      isPr: res.is_pr, oneRm: res.one_rep_max };
    saveLS();
    row.classList.add("done");
    if (res.is_pr && !cardio) {
      ex._pr = { weight_kg: weight, reps, one_rep_max: res.one_rep_max };
      firePR(ex, weight, reps, res.one_rep_max);
    }
    refreshExtras(ex, card);
    updateSessionTotals();
    // rest timer for non-cardio working-ish sets only
    if (!cardio && type !== "warmup") startRestTimer(ex, setNumber + 1);
  } catch (e) { console.error(e); toast("Could not log set"); }
}

async function deleteLoggedSet(ex, idx, card) {
  const logged = ex.loggedSets[idx]; if (!logged) return;
  const desc = isCardioEx(ex) ? `${logged.reps} min` : `${fmtKg(logged.weight)}kg × ${logged.reps}`;
  if (!confirm(`Delete set ${idx + 1}? (${desc})`)) return;
  try {
    if (logged.setId) await apiDel(`${API}/sets/${logged.setId}`);
    ex.loggedSets.splice(idx, 1);
    if (ex.rowCount > ex.plannedSets && ex.rowCount > ex.loggedSets.length) ex.rowCount--;
    saveLS();
    refreshExtras(ex, card);
    updateSessionTotals();
    toast("Set deleted");
  } catch (e) { toast("Could not delete set"); }
}

function updateSessionTotals() {
  let vol = 0, sets = 0;
  S.exercises.forEach(ex => ex.loggedSets.forEach(s => { vol += (s.weight || 0) * (s.reps || 0); sets++; }));
  $("#sh-volume").textContent = Math.round(vol).toLocaleString();
  $("#sh-sets").textContent = sets;
}

/* ── Session timer (timestamp-based, survives refresh/background) ── */
let sessionTimerId = null;
function startSessionTimer() {
  stopSessionTimer();
  const tick = () => {
    const ms = Date.now() - new Date(S.startTime).getTime();
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    $("#sh-timer").textContent = (h > 0 ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0");
  };
  tick(); sessionTimerId = setInterval(tick, 1000);
}
function stopSessionTimer() { if (sessionTimerId) { clearInterval(sessionTimerId); sessionTimerId = null; } }

/* ── Rest timer (timestamp-based) ── */
let restTimerId = null, restEndTime = 0, restFired = false, restCtx = null;
const RT_CIRC = 2 * Math.PI * 52;
function startRestTimer(ex, nextSetNo) {
  const dur = ex.rest_seconds || 90;
  restEndTime = Date.now() + dur * 1000; restFired = false;
  restCtx = { total: dur, label: `Set ${nextSetNo} · ${ex.name}` };
  const panel = $("#rest-timer"); panel.hidden = false;
  document.body.classList.add("rest-active");   // adds bottom padding so ✓ buttons clear the timer
  $("#rt-label").textContent = restCtx.label;
  $("#rt-progress").style.strokeDasharray = RT_CIRC;
  stopRestTimerInterval();
  const tick = () => {
    const remain = Math.max(0, restEndTime - Date.now());
    const secs = Math.ceil(remain / 1000);
    $("#rt-count").textContent = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
    const frac = restCtx.total > 0 ? (remain / 1000) / restCtx.total : 0;
    $("#rt-progress").style.strokeDashoffset = RT_CIRC * (1 - frac);
    if (remain <= 0 && !restFired) { restFired = true; onRestOver(); }
  };
  tick(); restTimerId = setInterval(tick, 250);
}
function onRestOver() {
  restBeep();
  notify("Rest over", restCtx ? restCtx.label : "Next set");
  const panel = $("#rest-timer");
  $("#rt-count").textContent = "0:00";
  setTimeout(() => { if (restFired) stopRestTimer(); }, 1500);
}
function stopRestTimerInterval() { if (restTimerId) { clearInterval(restTimerId); restTimerId = null; } }
function stopRestTimer() { stopRestTimerInterval(); const p = $("#rest-timer"); if (p) p.hidden = true; document.body.classList.remove("rest-active"); }
$("#rt-skip").addEventListener("click", stopRestTimer);
$("#rt-add").addEventListener("click", () => { restEndTime += 30000; if (restCtx) restCtx.total += 30; restFired = false; });

/* ── Notifications ── */
function requestNotifyPermission() {
  if ("Notification" in window && Notification.permission === "default") {
    try { Notification.requestPermission(); } catch (e) {}
  }
}
function notify(title, body) {
  if ("Notification" in window && Notification.permission === "granted") {
    try { new Notification(title, { body, silent: false }); } catch (e) {}
  }
}

/* ── PR celebration + confetti ── */
function firePR(ex, weight, reps, orm) {
  chime();
  const t = el("div", "pr-toast", `NEW PR — ${fmtKg(weight)}kg × ${reps} <span class="muted-sub">(est. 1RM ${fmtKg(orm)}kg)</span>`);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
  const card = $(`.exercise-card[data-ex="${ex.exerciseId}"]`); if (card) { card.classList.add("pulse-pr"); setTimeout(() => card.classList.remove("pulse-pr"), 1000); }
  confettiBurst();
}
function confettiBurst() {
  const canvas = $("#confetti-canvas"); const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const colors = ["#00d9ff", "#ffd700", "#7f77dd", "#ff006e", "#3FB950"];
  const parts = [];
  for (let i = 0; i < 64; i++) {
    parts.push({ x: canvas.width / 2, y: canvas.height / 3,
      vx: (Math.random() - 0.5) * 14, vy: Math.random() * -12 - 4,
      g: 0.35 + Math.random() * 0.2, s: 5 + Math.random() * 6, rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.4, color: colors[i % colors.length], life: 1 });
  }
  let frame = 0;
  (function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    parts.forEach(p => {
      p.vy += p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.012;
      if (p.life > 0 && p.y < canvas.height + 20) {
        alive = true; ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore();
      }
    });
    frame++;
    if (alive && frame < 200) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  })();
}

/* ── Warmup calculator ── */
let openPopover = null;
function closePopover() { if (openPopover) { openPopover.remove(); openPopover = null; document.removeEventListener("click", outsidePopover, true); } }
function outsidePopover(e) { if (openPopover && !openPopover.contains(e.target)) closePopover(); }
function placePopover(anchor, pop) {
  document.body.appendChild(pop);
  const r = anchor.getBoundingClientRect();
  let left = r.left, top = r.bottom + 6;
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  if (left + pw > window.innerWidth - 8) left = window.innerWidth - pw - 8;
  if (top + ph > window.innerHeight - 8) top = r.top - ph - 6;
  pop.style.left = Math.max(8, left) + "px"; pop.style.top = Math.max(8, top) + "px";
  openPopover = pop;
  setTimeout(() => document.addEventListener("click", outsidePopover, true), 0);
}
function openWarmup(anchor, ex) {
  closePopover();
  // base weight = first working weight entered, else last-session best, else 20
  const card = anchor.closest(".exercise-card");
  let base = 0;
  card.querySelectorAll(".set-row").forEach(r => { const w = parseFloat(r.querySelector(".w-in").value); if (!base && !isNaN(w) && w > 0) base = w; });
  if (!base && ex.lastSession && ex.lastSession.best) base = ex.lastSession.best.weight_kg;
  if (!base) base = 20;
  const steps = [["Bar", BAR_KG, 10], ["40%", round1(base * 0.4), 8], ["60%", round1(base * 0.6), 5], ["80%", round1(base * 0.8), 3]];
  const pop = el("div", "popover");
  pop.innerHTML = `<h4>Warmup for ${fmtKg(base)}kg</h4>` +
    steps.map(s => `<div class="pop-row"><span>${s[0]}</span><b>${fmtKg(s[1])}kg × ${s[2]}</b></div>`).join("") +
    `<button class="btn btn-primary" style="width:100%;margin-top:10px" id="add-warmup">Add as warmup sets</button>`;
  placePopover(anchor, pop);
  pop.querySelector("#add-warmup").addEventListener("click", () => {
    // insert warmup rows at the top (pre-filled), pushing existing rows down
    const pre = steps.map(s => ({ setType: "warmup", weight: s[1], reps: s[2], warm: true }));
    ex._pendingWarmups = pre;
    ex.rowCount += pre.length;
    // render then fill the first N rows as warmups
    renderSetRows(ex, card);
    const rows = card.querySelectorAll(".set-row");
    pre.forEach((p, i) => {
      const row = rows[i]; if (!row) return;
      row.querySelector(".set-type-sel").value = "warmup";
      row.querySelector(".w-in").value = fmtKg(p.weight);
      row.querySelector(".r-in").value = p.reps;
    });
    closePopover();
    toast("Warmup sets added");
  });
}

/* ── Plate calculator ── */
function platesFor(weight) {
  let perSide = (weight - BAR_KG) / 2; const out = [];
  if (perSide <= 0) return out;
  for (const p of PLATES) { while (perSide >= p - 1e-6) { out.push(p); perSide = round1(perSide - p); } }
  return out;
}
function openPlate(anchor, weight) {
  closePopover();
  const pop = el("div", "popover");
  if (!weight || weight <= BAR_KG) {
    pop.innerHTML = `<h4>Plates</h4><div class="plate-bar-note">Enter a weight above the ${BAR_KG}kg bar.</div>`;
  } else {
    const plates = platesFor(weight);
    if (!plates.length) {
      pop.innerHTML = `<h4>${fmtKg(weight)}kg</h4><div class="plate-bar-note">Just the ${BAR_KG}kg bar.</div>`;
    } else {
      const maxP = Math.max(...plates);
      const visual = plates.map(p => {
        const h = 22 + (p / maxP) * 30, w = 8 + (p / 25) * 8;
        return `<div class="plate-disc" style="height:${h}px;width:${w}px;background:${PLATE_COLORS[p]||"#888"};color:${p===5?'#111':'#fff'}">${p}</div>`;
      }).join("");
      const counts = {}; plates.forEach(p => counts[p] = (counts[p] || 0) + 1);
      const txt = Object.keys(counts).map(Number).sort((a, b) => b - a)
        .map(p => counts[p] > 1 ? `${counts[p]}×${p}` : `${p}`).join(" + ");
      pop.innerHTML = `<h4>${fmtKg(weight)}kg</h4>
        <div class="plate-bar-note">${BAR_KG}kg bar</div>
        <div class="plate-visual">${visual}</div>
        <div class="plate-per-side">per side: ${txt}</div>`;
    }
  }
  placePopover(anchor, pop);
}

/* ── Exercise swap ── */
async function openSwap(ex) {
  const modal = $("#swap-modal"); const body = $("#swap-modal-body");
  body.innerHTML = `<div class="empty-note">Loading…</div>`;
  openModal("swap-modal");
  const opts = await apiGet(`${API}/exercises/muscle/${encodeURIComponent(ex.muscle_group)}`);
  body.innerHTML = "";
  opts.filter(o => o.id !== ex.exerciseId).forEach(o => {
    const b = el("button", "qs-btn"); b.innerHTML = `<span>${esc(o.name)}<br><span class="qs-meta">${esc(o.equipment||"")} · ${esc(o.exercise_type||"")}</span></span><span class="qs-meta">Swap ⇄</span>`;
    b.addEventListener("click", () => { swapExercise(ex, o); closeModal("swap-modal"); });
    body.appendChild(b);
  });
  if (!body.children.length) body.innerHTML = `<div class="empty-note">No alternatives for this muscle group.</div>`;
}
async function swapExercise(ex, newLib) {
  // "Replace": the athlete logged the wrong exercise and wants it recorded as
  // the right one. When sets are already logged we re-point them to the new
  // exercise on the server (weight/reps/rpe untouched) and KEEP them on the
  // card, so the numbers carry over — orphaning them under the old exercise
  // (invisible on the card yet still in the session totals) would just be a
  // silent inconsistency. With nothing logged yet there's nothing to move.
  const oldId = ex.exerciseId;
  if (newLib.id === oldId) return;
  if (S.exercises.some(e => e !== ex && e.exerciseId === newLib.id)) {
    toast(`${newLib.name} is already in this session`); return;
  }
  const hadSets = ex.loggedSets && ex.loggedSets.length > 0;
  if (hadSets) {
    try {
      await apiPost(`${API}/sessions/${S.id}/swap-exercise`,
        { from_exercise_id: oldId, to_exercise_id: newLib.id });
    } catch (e) { console.error(e); toast("Could not swap exercise"); return; }
  }
  ex.exerciseId = newLib.id; ex.name = newLib.name; ex.muscle_group = newLib.muscle_group;
  ex.equipment = newLib.equipment; ex.exercise_type = newLib.exercise_type;
  ex.is_cardio = newLib.exercise_type === "cardio";
  ex.lastSession = undefined; ex.recommendation = undefined;
  ex._pr = PR_BY_EX[newLib.id] || null;
  // Keep the logged sets (now re-tagged) and enough rows to show them; only
  // reset to the planned count when the slot was empty.
  if (!hadSets) { ex.loggedSets = []; ex.rowCount = ex.plannedSets; }
  else { ex.rowCount = Math.max(ex.plannedSets, ex.loggedSets.length); }
  ex.ranks = { bronze: newLib.rank_bronze, silver: newLib.rank_silver, gold: newLib.rank_gold, platinum: newLib.rank_platinum, diamond: newLib.rank_diamond };
  saveLS();
  renderActiveSession();
  const swapped = S.exercises.find(e => e.exerciseId === newLib.id);
  if (swapped && !hadSets) hydrateLastSession(swapped);
  updateSessionTotals();
  toast(hadSets ? `Replaced with ${newLib.name} — sets kept` : `Swapped to ${newLib.name}`);
}

/* ── Finish workout ── */
$("#finish-workout").addEventListener("click", finishWorkout);
async function finishWorkout() {
  if (!S) return;
  const totalSets = S.exercises.reduce((a, ex) => a + ex.loggedSets.length, 0);
  if (totalSets === 0) {
    if (!confirm("No sets logged. Discard this session?")) return;
    try { await apiDel(`${API}/sessions/${S.id}`); } catch (e) {}
    clearSession(); loadWorkout(); return;
  }
  let res;
  try { res = await apiPost(`${API}/sessions/${S.id}/end`, { end_time: new Date().toISOString() }); }
  catch (e) {
    // The server has no such session. Retrying can only fail the same way, and
    // the old generic toast left the athlete pressing a dead button forever
    // against a session the server had already lost. Clear the local copy so
    // /gym goes back to the routine picker and the next workout can start.
    if (e.status === 404 || e.code === "session_not_found") {
      clearSession();
      loadWorkout();
      toast("This session is no longer on the server — cleared it, start a new one", 4200);
      return;
    }
    if (e.status === 401 || e.status === 403) {
      toast("Session expired — reload the page. Your sets are saved", 4200);
      return;
    }
    toast(`Could not finish session${e.status ? ` (${e.status})` : ""}`, 3200);
    return;
  }
  showSummary(res);
}

function showSummary(res) {
  const sid = S.id;
  const dur = res.duration_minutes || 0;
  const vol = res.total_volume_kg || 0;
  const sets = res.total_sets || 0;
  let avgEff = res.avg_efficiency;   // rolling routine average (may be null)
  // gather PRs + per-muscle volume from state
  const prs = []; const muscleVol = {}; let cardioSets = 0;
  S.exercises.forEach(ex => {
    const cardio = isCardioEx(ex);
    ex.loggedSets.forEach(s => {
      if (cardio) { cardioSets++; return; }
      muscleVol[ex.muscle_group] = (muscleVol[ex.muscle_group] || 0) + (s.weight || 0) * (s.reps || 0);
      if (s.isPr) prs.push({ name: ex.name, weight: s.weight, reps: s.reps, orm: s.oneRm });
    });
  });
  const xpSets = sets * 10, xpPr = prs.length * 50, xpCardio = cardioSets * 50, xpSession = 100, xpStreak = 25;
  const xpTotal = xpSets + xpPr + xpCardio + xpSession + xpStreak;
  const body = $("#summary-modal-body");
  const muscleRows = Object.keys(muscleVol).sort((a, b) => muscleVol[b] - muscleVol[a])
    .map(m => `<div class="xp-line"><span style="text-transform:capitalize">${esc(m)}</span><b>${Math.round(muscleVol[m]).toLocaleString()} kg</b></div>`).join("");
  body.innerHTML = `
    <div class="summary-hero"><div class="sh-big">Workout Complete</div>
      <div class="muted-sub">${esc(S.routineName)} · streak ${res.streak || 0}</div></div>
    <div class="summary-stats">
      <div class="ss"><b>${Math.round(vol).toLocaleString()}</b><small>kg vol</small></div>
      <div class="ss"><b>${sets}</b><small>sets</small></div>
    </div>
    <div class="modal-section"><h4>Logged duration</h4>
      <div class="dur-override">
        <button class="dur-step" id="sum-dur-minus" aria-label="Decrease">−</button>
        <input type="number" id="sum-dur-input" class="dur-input" inputmode="numeric" min="1" max="480" step="1" value="${dur}">
        <span class="dur-unit">min</span>
        <button class="dur-step" id="sum-dur-plus" aria-label="Increase">+</button>
        <span class="muted-sub" style="margin-left:8px">actual elapsed — adjust before saving</span>
      </div>
    </div>
    <div class="modal-section" id="eff-section"><h4>Session efficiency</h4>
      <div id="eff-line" class="eff-line"></div>
    </div>
    ${prs.length ? `<div class="modal-section"><h4>Personal Records</h4>${prs.map(p => `<div class="pr-hit-row">${esc(p.name)} — ${fmtKg(p.weight)}kg × ${p.reps} <span class="muted-sub">(1RM ${fmtKg(p.orm)}kg)</span></div>`).join("")}</div>` : ""}
    <div class="modal-section"><h4>XP Earned</h4>
      <div class="xp-breakdown">
        <div class="xp-line"><span>Sets (${sets} × 10)</span><b>+${xpSets}</b></div>
        ${prs.length ? `<div class="xp-line"><span>PRs (${prs.length} × 50)</span><b>+${xpPr}</b></div>` : ""}
        ${cardioSets ? `<div class="xp-line"><span>Cardio (${cardioSets} × 50)</span><b>+${xpCardio}</b></div>` : ""}
        <div class="xp-line"><span>Session complete</span><b>+${xpSession}</b></div>
        <div class="xp-line"><span>Streak bonus</span><b>+${xpStreak}</b></div>
        <div class="xp-line" style="border-top:1px solid rgba(255,255,255,.1);margin-top:6px;padding-top:6px"><span><b>Total</b></span><b>+${xpTotal}</b></div>
      </div>
    </div>
    <div class="modal-section"><h4>Volume by muscle</h4><div class="xp-breakdown">${muscleRows || '<div class="muted-sub">—</div>'}</div></div>
    <div class="modal-section"><h4>Notes</h4>
      <textarea class="summary-notes" id="summary-notes" placeholder="How did it feel? Any tweaks for next time…"></textarea></div>
    <button class="btn btn-finish" style="width:100%" id="summary-done">Done</button>`;
  openModal("summary-modal");

  const durInput = $("#sum-dur-input");
  const effSection = $("#eff-section");
  function renderEff() {
    const d = Math.max(1, parseInt(durInput.value, 10) || dur);
    if (!vol) { effSection.hidden = true; return; }   // cardio-only → no volume
    effSection.hidden = false;
    const eff = round1(vol / d);
    let cmp = "";
    if (avgEff != null && avgEff > 0) {
      const pct = Math.round((eff - avgEff) / avgEff * 100);
      const up = eff >= avgEff;
      cmp = `<span class="eff-cmp ${up ? "up" : "down"}">vs ${avgEff} kg/min avg — ${up ? "▲" : "▼"} ${Math.abs(pct)}%</span>`;
    } else {
      cmp = `<span class="muted-sub">no prior average for this routine</span>`;
    }
    $("#eff-line").innerHTML = `<span class="eff-val">${eff} kg/min</span> ${cmp}`;
  }
  renderEff();
  let effTimer = null;
  const bumpDur = (delta) => { durInput.value = Math.max(1, Math.min(480, (parseInt(durInput.value, 10) || dur) + delta)); renderEff(); };
  $("#sum-dur-minus").addEventListener("click", () => bumpDur(-1));
  $("#sum-dur-plus").addEventListener("click", () => bumpDur(1));
  durInput.addEventListener("input", () => { clearTimeout(effTimer); effTimer = setTimeout(renderEff, 150); });

  $("#summary-done").addEventListener("click", async () => {
    const notes = $("#summary-notes").value.trim();
    const newDur = Math.max(1, parseInt(durInput.value, 10) || dur);
    if (newDur !== dur) { try { await apiPost(`${API}/sessions/${sid}/duration`, { minutes: newDur }); } catch (e) {} }
    if (notes) { try { await apiPost(`${API}/sessions/${sid}/notes`, { notes }); } catch (e) {} }
    clearSession();
    closeModal("summary-modal");
    switchTab("dashboard");
    loadWorkout();
  });
}

/* ══ 5. HISTORY ═══════════════════════════════════════════════════════════ */
let histMonth = null; // Date pointing at first of month
async function loadHistory() {
  if (!histMonth) { histMonth = new Date(); histMonth.setDate(1); histMonth.setHours(0,0,0,0); }
  renderHistoryCalendar();
  const sessions = await apiGet(`${API}/sessions?limit=40`);
  const wrap = $("#history-list"); wrap.innerHTML = "";
  if (!sessions.length) { wrap.innerHTML = `<div class="empty-note">No sessions logged yet.</div>`; return; }
  sessions.forEach(s => wrap.appendChild(historyRow(s)));
}
function historyRow(s) {
  const row = el("div", "hist-row");
  const d = new Date(s.date + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const pw = PRE_WORKOUT_LABELS[s.pre_workout_type];
  const pwBadge = pw ? `<span class="hist-pw" title="Pre-workout">⚡ ${esc(pw)}</span>` : "";
  row.innerHTML = `<div class="hist-summary">
      <span class="hist-date">${d}</span>
      <span class="hist-routine">${esc(s.routine_name || "Workout")}${pwBadge}</span>
      <span class="hist-meta">${s.duration_minutes||0}m · ${s.total_sets||0} sets<br>${Math.round(s.total_volume_kg||0).toLocaleString()}kg · +${s.xp_earned||0}xp</span>
    </div><div class="hist-detail"></div>`;
  const summ = row.querySelector(".hist-summary");
  summ.addEventListener("click", async () => {
    row.classList.toggle("open");
    const det = row.querySelector(".hist-detail");
    if (row.classList.contains("open") && !det.dataset.loaded) {
      det.dataset.loaded = "1"; det.innerHTML = `<div class="muted-sub">Loading…</div>`;
      const full = await apiGet(`${API}/sessions/${s.id}`);
      det.innerHTML = renderSessionDetail(full);
    }
  });
  return row;
}
function renderSessionDetail(full) {
  const byEx = {};
  (full.sets || []).forEach(st => { (byEx[st.exercise_name] = byEx[st.exercise_name] || []).push(st); });
  let html = Object.keys(byEx).map(name => {
    const rows = byEx[name];
    const cardio = rows.some(s => s.exercise_type === "cardio" || s.muscle_group === "cardio");
    const sets = cardio
      ? rows.map(s => `${s.reps} min${s.notes ? " (" + esc(s.notes) + ")" : ""}`).join(", ")
      : rows.map(s => `${fmtKg(s.weight_kg)}kg×${s.reps}${s.is_pr ? " (PR)" : ""}`).join(", ");
    return `<div class="hist-ex-block"><div class="heb-name">${esc(name)}</div><div class="heb-set">${cardio ? sets : esc(sets)}</div></div>`;
  }).join("");
  if (!html) html = `<div class="muted-sub">No sets recorded.</div>`;
  const pwType = (full.sets || []).map(st => st.pre_workout_type).find(t => t && t !== "none");
  const pw = PRE_WORKOUT_LABELS[pwType];
  if (pw) html += `<div class="hist-pw-line">⚡ Pre-workout: ${esc(pw)}</div>`;
  if (full.notes) html += `<div class="hist-notes">${esc(full.notes)}</div>`;
  return html;
}
async function renderHistoryCalendar() {
  const label = $("#hist-month-label");
  label.textContent = histMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const wrap = $("#history-calendar"); wrap.innerHTML = "";
  ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].forEach(d => wrap.appendChild(el("div", "mc-dow", d)));
  const year = histMonth.getFullYear(), month = histMonth.getMonth();
  const first = new Date(year, month, 1); const startDow = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0, 10);
  // fetch sessions in range
  const cal = await apiGet(`${API}/sessions/calendar?months=1`).catch(() => ({}));
  const sessions = await apiGet(`${API}/sessions?limit=60`).catch(() => []);
  const byDate = {}; sessions.forEach(s => byDate[s.date] = s);
  for (let i = 0; i < startDow; i++) wrap.appendChild(el("div", "mc-day empty"));
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const cell = el("div", "mc-day", String(d));
    const status = cal[key];
    if (byDate[key] || status === "workout") {
      cell.classList.add("worked");
      cell.title = byDate[key] ? (byDate[key].routine_name||"Workout") : "Workout";
      if (byDate[key]) cell.addEventListener("click", () => openSessionModal(byDate[key].id));
    } else if (status === "rest") {
      cell.classList.add("rest"); cell.title = "Rest day";
    }
    if (key === todayStr) cell.classList.add("today");
    wrap.appendChild(cell);
  }
}
async function openSessionModal(sessionId) {
  const full = await apiGet(`${API}/sessions/${sessionId}`);
  const body = $("#video-modal-body");
  const d = new Date(full.date + "T00:00:00").toLocaleDateString(undefined, { weekday:"long", month:"short", day:"numeric" });
  body.innerHTML = `<h2>${esc(full.routine_name || "Workout")}</h2>
    <div class="muted-sub" style="margin-bottom:12px">${d} · ${full.duration_minutes||0}min · ${Math.round(full.total_volume_kg||0).toLocaleString()}kg · +${full.xp_earned||0}xp</div>
    ${renderSessionDetail(full)}`;
  openModal("video-modal");
}
$("#hist-prev").addEventListener("click", () => { histMonth.setMonth(histMonth.getMonth() - 1); renderHistoryCalendar(); });
$("#hist-next").addEventListener("click", () => { histMonth.setMonth(histMonth.getMonth() + 1); renderHistoryCalendar(); });

/* ══ 6. EXERCISES ═════════════════════════════════════════════════════════ */
const FILTERS = ["All","Chest","Back","Shoulders","Biceps","Triceps","Quads","Hamstrings","Calves","Core","Cardio"];
let exFilter = "All", exQuery = "";
function loadExercises() {
  const fwrap = $("#ex-filters");
  if (!fwrap.children.length) {
    FILTERS.forEach(f => {
      const p = el("button", "filter-pill" + (f === exFilter ? " active" : ""), f); p.dataset.f = f;
      p.addEventListener("click", () => { exFilter = f; $$(".filter-pill").forEach(x => x.classList.toggle("active", x.dataset.f === f)); renderExGrid(); });
      fwrap.appendChild(p);
    });
    $("#ex-search").addEventListener("input", (e) => { exQuery = e.target.value.toLowerCase(); renderExGrid(); });
  }
  renderExGrid();
}
async function renderExGrid() {
  const grid = $("#ex-grid");
  await loadPRs();
  const prByEx = PR_BY_EX;
  const list = EXERCISES.filter(ex => {
    const okF = exFilter === "All" || ex.muscle_group.toLowerCase() === exFilter.toLowerCase();
    const okQ = !exQuery || ex.name.toLowerCase().includes(exQuery) || ex.muscle_group.toLowerCase().includes(exQuery);
    return okF && okQ;
  });
  grid.innerHTML = "";
  if (!list.length) { grid.innerHTML = `<div class="empty-note">No exercises match.</div>`; return; }
  list.forEach(ex => {
    const pr = prByEx[ex.id];
    const rank = pr ? computeRank(ex, pr.weight_kg) : null;
    const badge = rank ? `<span class="rank-badge rank-${rank.toLowerCase()}">${rank}</span>` : `<span class="rank-badge rank-unranked">Unranked</span>`;
    const strip = `<div class="rank-strip"><span class="rank-bronze">${RANK_ABBR.Bronze} ${fmtKg(ex.rank_bronze)}</span><span class="rank-silver">${RANK_ABBR.Silver} ${fmtKg(ex.rank_silver)}</span><span class="rank-gold">${RANK_ABBR.Gold} ${fmtKg(ex.rank_gold)}</span><span class="rank-platinum">${RANK_ABBR.Platinum} ${fmtKg(ex.rank_platinum)}</span><span class="rank-diamond">${RANK_ABBR.Diamond} ${fmtKg(ex.rank_diamond)}+</span></div>`;
    const card = el("div", "ex-card sci-fi-panel");
    card.innerHTML = `<div class="exc-name">${esc(ex.name)}</div>
      <div class="exc-meta">${esc(ex.muscle_group)} · ${esc(ex.exercise_type||"")} · ${esc(ex.equipment||"")}</div>
      ${badge}
      ${pr ? `<div class="exc-pr">PR ${fmtKg(pr.weight_kg)}kg × ${pr.reps} · 1RM ${fmtKg(pr.one_rep_max)}kg</div>` : ""}
      ${strip}
      <div class="exc-row"><button class="btn btn-ghost how-btn">▶ How To</button></div>`;
    card.querySelector(".how-btn").addEventListener("click", () => openVideo(ex));
    corners(card); grid.appendChild(card);
  });
}

async function openVideo(ex) {
  const body = $("#video-modal-body");
  const gif = ex.gif_url || (EX_BY_ID[ex.id || ex.exerciseId] || {}).gif_url;
  const pr = PR_BY_EX[ex.id || ex.exerciseId] || null;
  let ormTable = "";
  if (pr && pr.one_rep_max) {
    const orm = pr.one_rep_max;
    ormTable = `<div class="modal-section"><h4>1RM Percentages</h4><table class="orm-table">` +
      [95,90,85,80,75,70].map(p => `<tr><td>${p}%</td><td>${fmtKg(round1(orm * p / 100))}kg</td></tr>`).join("") +
      `</table></div>`;
  }
  body.innerHTML = `<h2>${esc(ex.name)}</h2>
    <div class="muted-sub" style="margin-bottom:12px">${esc(ex.muscle_group)} · ${esc(ex.exercise_type||"")} · ${esc(ex.equipment||"")}</div>
    <div class="video-gif-slot"></div>
    ${ex.instructions ? `<div class="modal-section"><h4>How To</h4><div class="modal-steps">${esc(ex.instructions)}</div></div>` : ""}
    ${ex.tips ? `<div class="modal-section"><h4>Form Tips</h4><div class="form-tip">${esc(ex.tips)}</div></div>` : ""}
    ${ormTable}
    <div class="modal-section"><h4>Recent progress</h4><div class="chart-wrap" style="height:180px"><canvas id="mini-ex-chart"></canvas></div></div>`;
  // Demo GIF (from the catalogue), replacing the old YouTube embed. Clean
  // placeholder when no match, never a broken image.
  const slot = body.querySelector(".video-gif-slot");
  if (slot) slot.appendChild(gifThumb(gif, ex.name, "disc-gif-lg"));
  openModal("video-modal");
  // mini progress chart
  const hist = await apiGet(`${API}/history/${ex.id || ex.exerciseId}?limit=10`).catch(() => []);
  const pts = hist.slice().reverse();
  killChart("mini");
  if (pts.length) {
    CHARTS.mini = new Chart($("#mini-ex-chart"), {
      type: "line",
      data: { labels: pts.map(p => new Date(p.date + "T00:00:00").toLocaleDateString(undefined, { month:"short", day:"numeric" })),
        datasets: [{ data: pts.map(p => p.weight_kg), borderColor: CYAN, backgroundColor: "rgba(0,217,255,.1)", fill: true, tension: .3, pointRadius: 3 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: gridScales() },
    });
  } else {
    $("#mini-ex-chart").parentElement.innerHTML = `<div class="empty-note">No history yet.</div>`;
  }
}

/* ══ 7. PROGRESS ══════════════════════════════════════════════════════════ */
async function loadProgress() {
  await loadPRs();
  renderXpBar();
  renderBodyweightChart();
  renderRankingsOverview();
  setupExerciseProgress();
}
async function renderXpBar() {
  const wrap = $("#xp-progress");
  const xp = await apiGet(`${API}/xp`);
  const tiers = [["Bronze",0],["Silver",500],["Gold",1500],["Platinum",3500],["Diamond",7000]];
  const total = xp.total_xp || 0; const rank = xp.overall_rank || "Bronze";
  let idx = 0; for (let i = 0; i < tiers.length; i++) if (total >= tiers[i][1]) idx = i;
  const next = tiers[idx + 1];
  if (!next) {
    wrap.innerHTML = `<div class="xp-label"><span>${rank} — max rank!</span><b>${total.toLocaleString()} XP</b></div>
      <div class="xp-bar-track"><div class="xp-bar-fill" style="width:100%"></div></div>`;
    return;
  }
  const base = tiers[idx][1]; const span = next[1] - base; const pct = Math.min(100, Math.round((total - base) / span * 100));
  wrap.innerHTML = `<div class="xp-label"><span>${rank}</span><b>${total.toLocaleString()} / ${next[1].toLocaleString()} XP → ${next[0]}</b></div>
    <div class="xp-bar-track"><div class="xp-bar-fill" style="width:${pct}%"></div></div>`;
}
function movingAverage(vals, win) {
  return vals.map((_, i) => { const s = Math.max(0, i - win + 1); const slice = vals.slice(s, i + 1); return round1(slice.reduce((a, b) => a + b, 0) / slice.length); });
}
async function renderBodyweightChart() {
  const stats = await apiGet(`${API}/body-stats?limit=90`);
  const pts = stats.slice().reverse(); // oldest first
  const change = $("#bw-change");
  killChart("bw");
  if (!pts.length) { change.textContent = ""; $("#bw-wrap").innerHTML = `<div class="empty-note">Log your bodyweight to see the trend.</div>`; return; }
  $("#bw-wrap").innerHTML = `<canvas id="bw-chart"></canvas>`;
  const weights = pts.map(p => p.weight_kg);
  const diff = round1(weights[weights.length - 1] - weights[0]);
  const firstDate = new Date(pts[0].date + "T00:00:00").toLocaleDateString(undefined, { month:"short", day:"numeric" });
  change.textContent = `${diff >= 0 ? "+" : ""}${diff}kg since ${firstDate}`;
  change.style.color = diff <= 0 ? "var(--gym-green)" : "var(--gym-amber)";
  const ma = movingAverage(weights, 7);
  CHARTS.bw = new Chart($("#bw-chart"), {
    type: "line",
    data: { labels: pts.map(p => new Date(p.date + "T00:00:00").toLocaleDateString(undefined, { month:"short", day:"numeric" })),
      datasets: [
        { label: "Bodyweight", data: weights, borderColor: CYAN, backgroundColor: "rgba(0,217,255,.1)", fill: true, tension: .3, pointRadius: 2 },
        { label: "7-day avg", data: ma, borderColor: GOLD, borderDash: [5,4], fill: false, tension: .3, pointRadius: 0 },
      ] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: "#8aa" } } }, scales: gridScales() },
  });
}
async function renderRankingsOverview() {
  const wrap = $("#rankings-overview");
  const [ranks, prs] = await Promise.all([apiGet(`${API}/ranks`), apiGet(`${API}/prs`)]);
  const best = bestLiftByMuscle(prs);
  const rankMap = {}; ranks.forEach(r => rankMap[r.muscle_group] = r);
  const groups = Array.from(new Set([...ranks.map(r => r.muscle_group), ...Object.keys(best)]));
  if (!groups.length) { wrap.innerHTML = `<div class="empty-note">No rankings yet.</div>`; return; }
  groups.sort((a, b) => (RANK_ORDER.indexOf((rankMap[b]||{}).current_rank) - RANK_ORDER.indexOf((rankMap[a]||{}).current_rank)));
  wrap.innerHTML = "";
  groups.forEach(g => {
    const rk = rankMap[g]; const rank = rk ? rk.current_rank : "Bronze"; const ranked = !!rk;
    const color = ranked ? RANK_COLORS[rank] : "#3a4a5a";
    const pct = ((RANK_ORDER.indexOf(rank) + 1) / RANK_ORDER.length) * 100;
    const lift = best[g] ? `${esc(best[g].exercise_name)} ${fmtKg(best[g].weight_kg)}kg` : "no lift yet";
    const row = el("div", "ro-row");
    row.innerHTML = `<div class="ro-top"><span class="ro-name">${esc(g)}</span>
        <span class="rank-badge rank-${(ranked?rank:"unranked").toLowerCase()}">${ranked ? rank : "Unranked"}</span></div>
      <div class="rl-bar"><span style="width:${ranked?pct:6}%;background:${color}"></span></div>
      <div class="ro-lift">${g} — ${ranked ? rank : "Unranked"} via ${lift}</div>`;
    wrap.appendChild(row);
  });
}
async function setupExerciseProgress() {
  const sel = $("#prog-ex-select");
  if (!sel.children.length) {
    // group by muscle
    const byMuscle = {};
    EXERCISES.forEach(ex => { (byMuscle[ex.muscle_group] = byMuscle[ex.muscle_group] || []).push(ex); });
    Object.keys(byMuscle).sort().forEach(m => {
      const og = el("optgroup"); og.label = m;
      byMuscle[m].forEach(ex => { const o = el("option", null, esc(ex.name)); o.value = ex.id; og.appendChild(o); });
      sel.appendChild(og);
    });
    sel.addEventListener("change", () => renderExerciseProgress(+sel.value));
  }
  if (sel.value) renderExerciseProgress(+sel.value);
}
async function renderExerciseProgress(exId) {
  const hist = await apiGet(`${API}/history/${exId}?limit=40`);
  const pr = PR_BY_EX[exId] || null;
  const pts = hist.slice().reverse();
  const statsWrap = $("#prog-ex-stats");
  const totalVol = pts.reduce((a, p) => a + (p.weight_kg || 0) * (p.reps || 0), 0);
  statsWrap.innerHTML = `
    <div class="ps"><b>${pr ? fmtKg(pr.weight_kg)+"kg" : "—"}</b><small>PR</small></div>
    <div class="ps"><b>${pr ? fmtKg(pr.one_rep_max)+"kg" : "—"}</b><small>est 1RM</small></div>
    <div class="ps"><b>${pts.length}</b><small>sessions</small></div>
    <div class="ps"><b>${Math.round(totalVol).toLocaleString()}</b><small>kg total</small></div>`;
  killChart("progEx");
  if (!pts.length) { $("#prog-wrap").innerHTML = `<div class="empty-note">No history for this exercise yet.</div>`; return; }
  $("#prog-wrap").innerHTML = `<canvas id="prog-ex-chart"></canvas>`;
  CHARTS.progEx = new Chart($("#prog-ex-chart"), {
    type: "line",
    data: { labels: pts.map(p => new Date(p.date + "T00:00:00").toLocaleDateString(undefined, { month:"short", day:"numeric" })),
      datasets: [
        { label: "Best set (kg)", data: pts.map(p => p.weight_kg), borderColor: CYAN, backgroundColor: "rgba(0,217,255,.12)", fill: true, tension: .3, pointRadius: 3 },
        { label: "est 1RM", data: pts.map(p => p.one_rep_max), borderColor: GOLD, borderDash: [5,4], fill: false, tension: .3, pointRadius: 0 },
      ] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: "#8aa" } } }, scales: gridScales() },
  });
}

/* bodyweight log form */
$("#bw-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const v = parseFloat($("#bw-input").value);
  if (isNaN(v) || v < 20 || v > 300) { toast("Enter a valid weight"); return; }
  try { await apiPost(`${API}/body-stats`, { weight_kg: v }); $("#bw-input").value = ""; toast("Logged"); renderBodyweightChart(); }
  catch (e2) { toast("Could not log weight"); }
});

/* ── Chart grid helper ── */
function gridScales(noXgrid) {
  return {
    x: { grid: { color: "rgba(140,170,200,.06)" }, ticks: { color: "#9fb0ba", font: { size: 12 } } },
    y: { grid: { color: noXgrid ? "rgba(140,170,200,.06)" : "rgba(140,170,200,.06)" }, ticks: { color: "#9fb0ba", font: { size: 12 } }, beginAtZero: false },
  };
}

/* ── Modals ── */
function openModal(id) { const m = $("#" + id); m.hidden = false; }
function closeModal(id) { const m = $("#" + id); m.hidden = true; if (id === "video-modal") $("#video-modal-body").innerHTML = ""; killChart("mini"); }
$$("[data-close-modal]").forEach(b => b.addEventListener("click", () => closeModal(b.dataset.closeModal)));
$$(".modal-overlay").forEach(ov => ov.addEventListener("click", (e) => { if (e.target === ov) closeModal(ov.id); }));

/* ══ 8. ADD-EXERCISE PICKER (session-only) ═════════════════════════════════ */
let addexFilter = "All", addexQuery = "";
function openAddExercise() {
  if (!S) { toast("Start a session first"); return; }
  const fwrap = $("#addex-filters");
  if (!fwrap.children.length) {
    FILTERS.forEach(f => {
      const p = el("button", "filter-pill" + (f === addexFilter ? " active" : ""), f); p.dataset.f = f;
      p.addEventListener("click", () => { addexFilter = f; $$("#addex-filters .filter-pill").forEach(x => x.classList.toggle("active", x.dataset.f === f)); renderAddexList(); });
      fwrap.appendChild(p);
    });
    $("#addex-search").addEventListener("input", (e) => { addexQuery = e.target.value.toLowerCase(); renderAddexList(); });
  }
  renderAddexList();
  openModal("addex-modal");
}
function renderAddexList() {
  const wrap = $("#addex-list"); wrap.innerHTML = "";
  const inSession = new Set((S ? S.exercises : []).map(e => e.exerciseId));
  const list = EXERCISES.filter(ex => {
    const okF = addexFilter === "All" || ex.muscle_group.toLowerCase() === addexFilter.toLowerCase();
    const okQ = !addexQuery || ex.name.toLowerCase().includes(addexQuery) || ex.muscle_group.toLowerCase().includes(addexQuery);
    return okF && okQ;
  });
  if (!list.length) { wrap.innerHTML = `<div class="empty-note">No exercises match.</div>`; return; }
  list.forEach(ex => {
    const already = inSession.has(ex.id);
    const b = el("button", "qs-btn" + (already ? " disabled" : ""));
    b.innerHTML = `<span>${esc(ex.name)}<br><span class="qs-meta">${esc(ex.muscle_group)} · ${esc(ex.equipment||ex.exercise_type||"")}</span></span>
      <span class="qs-meta">${already ? "✓ added" : "Add +"}</span>`;
    if (!already) b.addEventListener("click", () => { addExerciseToSession(ex); closeModal("addex-modal"); });
    wrap.appendChild(b);
  });
}
(function wireAddExercise() {
  const btn = $("#add-exercise-btn");
  if (btn) btn.addEventListener("click", openAddExercise);
})();

/* ══ 9. AI TRAINER + SETTINGS ══════════════════════════════════════════════ */
function applyAiVisibility() {
  const panel = $("#trainer-panel");
  if (!panel) return;
  panel.hidden = !aiEnabled();
}
function buildTrainerContext(message) {
  const ctx = { profile: "17yo, ~6 months training, 79kg, goal = body recomposition" };
  if (S) ctx.routine = S.routineName;
  const ml = (message || "").toLowerCase();
  // Prefer an exercise explicitly named in the question, else the current one.
  let ex = EXERCISES.find(e => ml.includes(e.name.toLowerCase()));
  if (!ex && CURRENT_EX_ID) ex = EX_BY_ID[CURRENT_EX_ID];
  if (!ex && S && S.exercises.length) ex = EX_BY_ID[S.exercises[0].exerciseId];
  if (ex) {
    ctx.exercise = ex.name + (ex.muscle_group ? ` (${ex.muscle_group})` : "");
    const pr = PR_BY_EX[ex.id];
    if (pr) ctx.pr = `${fmtKg(pr.weight_kg)}kg × ${pr.reps} (est 1RM ${fmtKg(pr.one_rep_max)}kg)`;
  }
  return ctx;
}
function trainerAppend(role, text) {
  const log = $("#trainer-log");
  const msg = el("div", "trainer-msg " + role, role === "you" ? esc(text) : esc(text));
  log.appendChild(msg);
  log.scrollTop = log.scrollHeight;
  return msg;
}
async function submitTrainer(e) {
  e.preventDefault();
  if (!aiEnabled()) return;   // never call the API when disabled
  const input = $("#trainer-input");
  const message = input.value.trim();
  if (!message) return;
  input.value = "";
  trainerAppend("you", message);
  const thinking = trainerAppend("coach", "…");
  try {
    // Raw fetch (not apiPost) so we can read the 429 cooldown body. The global
    // _csrf patch still adds the CSRF header to this fetch.
    const r = await fetch(`${API}/trainer`, {
      method: "POST", credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, context: buildTrainerContext(message) }),
    });
    const data = await r.json().catch(() => ({}));
    if (r.status === 429 && data.cooling_down) {
      thinking.remove();
      toast(`Trainer is cooling down . Try again in ${data.retry_in}s`);
    } else if (!r.ok) {
      thinking.textContent = "Trainer unavailable right now.";
    } else {
      thinking.textContent = data.reply || "No reply.";
    }
  } catch (err) {
    thinking.textContent = "Trainer unavailable right now.";
  }
  $("#trainer-log").scrollTop = $("#trainer-log").scrollHeight;
}
function initSettings() {
  const chk = $("#setting-ai-trainer");
  if (chk) {
    chk.checked = aiEnabled();
    chk.addEventListener("change", () => {
      localStorage.setItem(LS_AI, chk.checked ? "1" : "0");
      applyAiVisibility();
      toast(chk.checked ? "AI Trainer on" : "AI Trainer off");
    });
  }
  const openBtn = $("#gym-settings-btn");
  if (openBtn) openBtn.addEventListener("click", () => { if (chk) chk.checked = aiEnabled(); openModal("settings-modal"); });
}
function initTrainer() {
  applyAiVisibility();
  const form = $("#trainer-form");
  if (form) form.addEventListener("submit", submitTrainer);
  const collapse = $("#trainer-collapse"), head = $("#trainer-head");
  const toggleCollapse = () => {
    const panel = $("#trainer-panel");
    panel.classList.toggle("collapsed");
    if (collapse) collapse.textContent = panel.classList.contains("collapsed") ? "▴" : "▾";
  };
  if (collapse) collapse.addEventListener("click", (e) => { e.stopPropagation(); toggleCollapse(); });
  if (head) head.addEventListener("click", toggleCollapse);
}

/* ── Loaders registry ── */
/* ══ CARDIO — standalone tracking, never counts as a gym day ═══════════════
   Cardio lives in its own table/endpoints. It never creates a gym_session, so
   it can't advance the Push/Pull rotation or touch the workout streak. */
const CARDIO_API = `${API}/cardio`;

async function loadCardio() {
  const d = new Date();
  const dateEl = $("#cardio-date");
  if (dateEl && !dateEl.value) {
    dateEl.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const timeEl = $("#cardio-time");
  if (timeEl && !timeEl.value) {
    timeEl.value = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  const wrap = $("#cardio-list"); if (!wrap) return;
  try {
    renderCardioList(await apiGet(`${CARDIO_API}?limit=30`));
  } catch (e) { wrap.innerHTML = `<div class="empty-note">Could not load cardio.</div>`; }
}

function renderCardioList(list) {
  const wrap = $("#cardio-list"); wrap.innerHTML = "";
  if (!list.length) { wrap.innerHTML = `<div class="empty-note">No cardio logged yet.</div>`; return; }
  list.forEach(c => wrap.appendChild(cardioRow(c)));
}

function cardioRow(c) {
  const row = el("div", "cardio-row");
  const d = new Date(c.date + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
  // Distance/elevation on one line, speeds on the next — each omitted entirely
  // when unset, so older sessions logged before these fields render unchanged.
  const dist = [];
  if (c.distance_miles != null) dist.push(`${round1(c.distance_miles)} mi`);
  if (c.duration_minutes != null) dist.push(`${Math.round(c.duration_minutes)} min`);
  if (c.elevation_gain != null) dist.push(`${Math.round(c.elevation_gain)} ft gain`);
  const speed = [];
  if (c.avg_speed != null) speed.push(`avg ${round1(c.avg_speed)} mph`);
  if (c.max_speed != null) speed.push(`max ${round1(c.max_speed)} mph`);

  row.innerHTML = `<div class="cardio-main">
      <div class="cardio-head">
        <span class="cardio-date">${d}${c.start_time ? " " + esc(c.start_time) : ""}</span>
        <span class="cardio-type">${esc(CARDIO_TYPE_LABELS[c.type] || c.type)}</span>
        ${c.perceived_effort != null ? `<span class="cardio-effort">RPE ${c.perceived_effort}/10</span>` : ""}
      </div>
      ${dist.length ? `<span class="cardio-meta">${esc(dist.join(" · "))}</span>` : ""}
      ${speed.length ? `<span class="cardio-meta">${esc(speed.join(" · "))}</span>` : ""}
      ${c.steps_equivalent ? `<span class="cardio-steps">≈ ${Number(c.steps_equivalent).toLocaleString()} steps</span>` : ""}
      ${c.notes ? `<span class="cardio-note-line">${esc(c.notes)}</span>` : ""}
    </div>
    <button class="cardio-del" title="Delete" aria-label="Delete cardio session">✕</button>`;
  row.querySelector(".cardio-del").addEventListener("click", async () => {
    if (!confirm("Delete this cardio session?")) return;
    try {
      await apiDel(`${CARDIO_API}/${c.id}`);
      row.remove(); toast("Cardio deleted");
      if (!$("#cardio-list").children.length) loadCardio();
    } catch (e) { toast("Could not delete"); }
  });
  return row;
}

function initCardio() {
  initCardioForm("cardio", { onDone: loadCardio });
}

/* ── Quick cardio log — shared by the dashboard "Mark as Cardio" button and the
   Quick Start cycling cards. Logs straight to the cardio table (no gym session),
   so it never advances the push/pull rotation or the workout streak. ── */
const STEPS_PER_MILE = 1400;  // 1400 steps/mile: realistic for cycling speed

/* Both cardio forms (the Cardio tab's "cardio-*" and the modal's "qc-*") are
   rendered from one Jinja macro, so a single prefix-driven implementation
   serves both — the field suffixes below are the contract between them. */
const CARDIO_CLEARED = ["distance", "duration", "elevation", "avg-speed",
                        "max-speed", "effort", "steps", "notes"];

function cardioPayload(p) {
  const val = (suffix) => {
    const elm = $(`#${p}-${suffix}`);
    return elm && elm.value !== "" ? elm.value : null;
  };
  return {
    date: val("date") || undefined,
    time: val("time"),
    type: val("type") || "other",
    distance_miles: val("distance"),
    duration_minutes: val("duration"),
    elevation_gain: val("elevation"),
    avg_speed: val("avg-speed"),
    max_speed: val("max-speed"),
    perceived_effort: val("effort"),
    steps_equivalent: val("steps"),
    notes: (val("notes") || "").trim(),
  };
}

/* Steps equivalent tracks distance until the user types their own number; from
   that point the field is theirs and distance edits stop overwriting it. */
function initCardioStepsCalc(p) {
  const dist = $(`#${p}-distance`), steps = $(`#${p}-steps`);
  if (!dist || !steps) return;
  steps.addEventListener("input", () => { steps.dataset.overridden = "1"; });
  dist.addEventListener("input", () => {
    if (steps.dataset.overridden === "1") return;
    const miles = parseFloat(dist.value);
    steps.value = isNaN(miles) || miles < 0 ? "" : Math.round(miles * STEPS_PER_MILE);
  });
}

function initCardioForm(p, { onDone } = {}) {
  const form = $(`#${p}-form`); if (!form) return;
  initCardioStepsCalc(p);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiPost(CARDIO_API, cardioPayload(p));
      toast("Cardio logged");
      CARDIO_CLEARED.forEach(s => { const elm = $(`#${p}-${s}`); if (elm) elm.value = ""; });
      const steps = $(`#${p}-steps`); if (steps) delete steps.dataset.overridden;
      if (onDone) onDone();
    } catch (err) { toast("Could not log cardio"); }
  });
}

function openQuickCardio(type = "cycling") {
  const d = new Date();
  const dateEl = $("#qc-date");
  if (dateEl) {
    dateEl.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const timeEl = $("#qc-time");
  if (timeEl) timeEl.value = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const typeEl = $("#qc-type"); if (typeEl) typeEl.value = type;
  openModal("quick-cardio-modal");
}

function initQuickCardio() {
  initCardioForm("qc", {
    onDone: () => {
      closeModal("quick-cardio-modal");
      loadDashboard();     // re-render Quick Start + hide the rest-day prompt (today now logged)
      loadCardio();        // keep the Cardio tab list in sync (no-ops if not mounted)
    },
  });
}

const LOADERS = {
  dashboard: loadDashboard, workout: loadWorkout, history: loadHistory,
  exercises: loadExercises, progress: loadProgress, cardio: loadCardio,
};

/* Download the gym log as CSV. Same-origin GET carries the session cookie, and
   Content-Disposition: attachment triggers the browser download in-place. */
function initExport() {
  const btn = document.getElementById("export-gym-csv");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const start = (document.getElementById("export-start") || {}).value || "";
    const end = (document.getElementById("export-end") || {}).value || "";
    const qs = new URLSearchParams();
    if (start) qs.set("start_date", start);
    if (end) qs.set("end_date", end);
    const url = `${API}/export/csv` + (qs.toString() ? `?${qs}` : "");
    const a = document.createElement("a");
    a.href = url; a.download = "";
    document.body.appendChild(a); a.click(); a.remove();
  });
}

/* ══ ASFA Steps ═══════════════════════════════════════════════════════════
   Walking + cardio→step-equivalents at the bottom of the dashboard. The total
   is the SUM of ASFA's own rows only. Live previews mirror services/steps.py
   CLIENT-SIDE (convenience only — the server re-validates and wins on log). */
const STEPS_API = "/api/steps";
let STEPS_TAB = "manual";
let STEPS_TERRAIN = "flat";
const stepsToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const fmtInt = (n) => (Math.max(0, Math.round(+n || 0))).toLocaleString();

/* Client mirrors of the server formulas. Return null when inputs are missing or
   out of range so no preview shows (the server is the source of truth). */
function clientTreadmillSteps(minutes, kph, incline) {
  minutes = +minutes; kph = +kph; incline = +incline || 0;
  if (!(minutes >= 1 && minutes <= 300) || !(kph >= 1 && kph <= 20)) return null;
  incline = Math.max(0, Math.min(15, incline));
  const stride = 0.35 + 0.05 * kph;
  const distance = kph * 1000 / 60 * minutes;
  const steps = (distance / stride) * (1 + 0.05 * incline);
  return Math.max(10, Math.round(steps / 10) * 10);
}
function clientBikeSteps(km, kph, terrain) {
  km = +km; kph = +kph;
  if (!(km >= 0.1 && km <= 300) || !(kph >= 5 && kph <= 60)) return null;
  const mult = terrain === "hilly" ? 1.3 : 1.0;
  const steps = km * (1000 + (kph - 15) * 20) * mult;
  return Math.max(10, Math.round(steps / 10) * 10);
}

function entryMeta(e) {
  const d = e.detail || {};
  if (e.source === "treadmill") {
    const parts = [];
    if (d.minutes != null) parts.push(`${round1(d.minutes)} min`);
    if (d.kph != null) parts.push(`${round1(d.kph)} km/h`);
    if (d.incline_pct) parts.push(`${round1(d.incline_pct)}%`);
    return parts.join(" · ");
  }
  if (e.source === "bike") {
    const parts = [];
    if (d.distance_km != null) parts.push(`${round1(d.distance_km)} km`);
    if (d.kph != null) parts.push(`${round1(d.kph)} km/h`);
    if (d.terrain) parts.push(esc(d.terrain));
    parts.push("effort-equivalent");
    return parts.join(" · ");
  }
  return "walking";
}

function renderStepsDay(day) {
  const total = day.total || 0, goal = day.goal || 10000;
  const totalEl = $("#gs-total"); if (totalEl) totalEl.textContent = fmtInt(total);
  const bar = $("#gs-bar"); if (bar) bar.style.width = Math.min(100, goal ? (total / goal) * 100 : 0) + "%";
  const gt = $("#gs-goaltext"); if (gt) gt.textContent = `${fmtInt(total)} / ${fmtInt(goal)}`;
  // Bike double-counting disclosure — a disclosure, not a calculation.
  const hasBike = (day.entries || []).some(e => e.source === "bike");
  const disc = $("#gs-disclosure"); if (disc) disc.hidden = !hasBike;

  // Entries list
  const list = $("#gs-entries");
  if (list) {
    list.innerHTML = "";
    const entries = day.entries || [];
    if (!entries.length) { list.appendChild(el("div", "gs-empty", "No steps logged today.")); }
    else {
      entries.forEach(e => {
        const row = el("div", "gs-entry");
        row.appendChild(el("span", "gs-e-src", esc(e.source)));
        row.appendChild(el("span", "gs-e-steps", fmtInt(e.steps)));
        row.appendChild(el("span", "gs-e-meta", entryMeta(e)));
        const del = el("button", "gs-e-del", "🗑");
        del.setAttribute("aria-label", "Delete entry");
        del.addEventListener("click", () => deleteStep(e.id));
        row.appendChild(del);
        list.appendChild(row);
      });
    }
  }
}

function renderStepsWeek(week) {
  const wrap = $("#gs-week"); if (!wrap) return;
  wrap.innerHTML = "";
  const days = week.days || [];
  const goal = week.goal || 10000;
  const today = stepsToday();
  days.forEach(d => {
    const col = el("div", "gs-wcol");
    if (d.date === today) col.classList.add("today");
    const bar = el("div", "gs-wbar");
    const fill = el("i");
    // Bar height is the day's steps as a fraction of the goal (10k = full
    // height), capped at 100% so an over-goal day maxes out instead of
    // overflowing or rescaling the rest of the week.
    const pct = Math.min(100, ((d.total || 0) / goal) * 100);
    fill.style.height = pct + "%";
    bar.appendChild(fill);
    col.appendChild(bar);
    const dow = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][new Date(d.date + "T00:00:00").getDay()];
    col.appendChild(el("div", "gs-wday", dow));
    col.title = `${d.date}: ${fmtInt(d.total || 0)} steps — tap to edit`;
    // Click (or keyboard) a day to edit that day's step count.
    const total = d.total || 0;
    col.setAttribute("role", "button");
    col.setAttribute("tabindex", "0");
    col.setAttribute("aria-label", `Edit steps for ${d.date}, currently ${fmtInt(total)}`);
    col.addEventListener("click", () => openStepEditor(d.date, total));
    col.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openStepEditor(d.date, total); }
    });
    wrap.appendChild(col);
  });
}

/* Click-to-edit a day on the 7-day strip. "Edit" means SET the day's total.
   /api/steps/log is additive and a day can hold several rows (manual/treadmill/
   bike), so a save adds the new manual total first — nothing is lost if a later
   delete fails — then removes the day's previous rows. */
let STEP_EDIT_DATE = null;

function openStepEditor(date, currentTotal) {
  STEP_EDIT_DATE = date;
  const d = new Date(date + "T00:00:00");
  const wd = d.toLocaleDateString(undefined, { weekday: "long" });
  const md = d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const title = $("#step-edit-title");
  if (title) title.textContent = `Edit steps for ${wd}, ${md}`;
  const input = $("#step-edit-input");
  // Prefill the current total for a non-empty day so it can be tweaked. For an
  // empty day leave it BLANK (the "steps" placeholder shows) rather than seeding
  // "0": seeding relied on input.select() replacing the "0" on the next keypress,
  // which is unreliable on some mobile browsers (type=number focus/select), so a
  // typed value could fail to land and the day would save as 0. Blank means a
  // missed keystroke yields "" → NaN → a visible "enter a value" toast, never a
  // silent 0-save.
  if (input) input.value = currentTotal > 0 ? Math.round(currentTotal) : "";
  openModal("step-edit-modal");
  if (input) { input.focus(); input.select(); }
}

async function saveStepEdit() {
  const date = STEP_EDIT_DATE;
  if (!date) return;
  const input = $("#step-edit-input");
  console.log("[step-edit] raw input value:", input && input.value);
  const count = parseInt(input && input.value, 10);
  console.log("Saving steps:", count);
  if (!(count >= 0 && count <= 100000)) { toast("Enter 0–100,000 steps"); return; }
  const saveBtn = $("#step-edit-save");
  if (saveBtn) saveBtn.disabled = true;
  try {
    const day = await apiGet(`${STEPS_API}/date/${date}`);
    const oldIds = (day.entries || []).map(e => e.id);
    if (count >= 1) {
      console.log("POST /api/steps/log", { date, source: "manual", steps: count });
      const response = await apiPost(`${STEPS_API}/log`, { date, source: "manual", steps: count });
      console.log("Response:", response);
    } else {
      console.log("[stepedit] count < 1, skipping POST /log (day will be cleared to 0)");
    }
    for (const id of oldIds) {
      await apiPost(`${STEPS_API}/delete`, { entry_id: id });
    }
    closeModal("step-edit-modal");
    STEP_EDIT_DATE = null;
    await refreshSteps();
    toast("Steps updated");
  } catch (e) {
    toast("Failed to update steps");
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

async function refreshSteps() {
  const date = stepsToday();
  const dateEl = $("#gs-date"); if (dateEl) dateEl.textContent = date;
  try {
    const [day, week] = await Promise.all([
      apiGet(`${STEPS_API}/date/${date}`),
      apiGet(`${STEPS_API}/week?end=${date}`),
    ]);
    renderStepsDay(day);
    renderStepsWeek(week);
  } catch (e) {
    console.error("steps refresh failed", e);
    // Leave whatever is on screen — never blank the section on a transient error.
  }
}

async function deleteStep(id) {
  try {
    await apiPost(`${STEPS_API}/delete`, { entry_id: id });
    toast("Entry removed");
    await refreshSteps();
  } catch (e) { toast("Could not delete entry"); }
}

function updateStepsPreview() {
  if (STEPS_TAB === "treadmill") {
    const s = clientTreadmillSteps($("#gs-tread-min").value, $("#gs-tread-kph").value, $("#gs-tread-incline").value);
    $("#gs-tread-preview").innerHTML = s == null ? "" : `≈ ${fmtInt(s)} steps`;
  } else if (STEPS_TAB === "bike") {
    const s = clientBikeSteps($("#gs-bike-km").value, $("#gs-bike-kph").value, STEPS_TERRAIN);
    $("#gs-bike-preview").innerHTML = s == null ? "" : `≈ ${fmtInt(s)} steps <span class="gs-eff">· effort-equivalent</span>`;
  }
}

async function logManualSteps() {
  const steps = parseInt($("#gs-manual-steps").value, 10);
  if (!(steps >= 1 && steps <= 100000)) { toast("Enter 1–100,000 steps"); return; }
  try {
    await apiPost(`${STEPS_API}/log`, { date: stepsToday(), source: "manual", steps });
    $("#gs-manual-steps").value = "";
    toast("Steps logged");
    await refreshSteps();
  } catch (e) { toast("Could not log steps"); }
}

async function logTreadmill() {
  const minutes = $("#gs-tread-min").value, kph = $("#gs-tread-kph").value;
  const incline_pct = $("#gs-tread-incline").value || 0;
  if (clientTreadmillSteps(minutes, kph, incline_pct) == null) { toast("Enter minutes (1–300) and speed (1–20 km/h)"); return; }
  try {
    await apiPost(`${STEPS_API}/log`, { date: stepsToday(), source: "treadmill", minutes, kph, incline_pct });
    $("#gs-tread-min").value = ""; $("#gs-tread-kph").value = ""; $("#gs-tread-incline").value = "";
    $("#gs-tread-preview").innerHTML = "";
    toast("Treadmill logged");
    await refreshSteps();
  } catch (e) { toast("Could not log — check the values"); }
}

async function logBike() {
  const distance_km = $("#gs-bike-km").value, kph = $("#gs-bike-kph").value;
  if (clientBikeSteps(distance_km, kph, STEPS_TERRAIN) == null) { toast("Enter distance (0.1–300 km) and speed (5–60 km/h)"); return; }
  try {
    await apiPost(`${STEPS_API}/log`, { date: stepsToday(), source: "bike", distance_km, kph, terrain: STEPS_TERRAIN });
    $("#gs-bike-km").value = ""; $("#gs-bike-kph").value = "";
    $("#gs-bike-preview").innerHTML = "";
    toast("Bike ride logged");
    await refreshSteps();
  } catch (e) { toast("Could not log — check the values"); }
}

function wireSteps() {
  const section = $("#gym-steps"); if (!section) return;
  // Tab switching — local state only, no network.
  $$(".gs-tab", section).forEach(tab => tab.addEventListener("click", () => {
    STEPS_TAB = tab.dataset.gstab;
    $$(".gs-tab", section).forEach(t => t.classList.toggle("active", t === tab));
    $$(".gs-form", section).forEach(f => { f.hidden = f.dataset.gsform !== STEPS_TAB; });
    updateStepsPreview();
  }));
  // Terrain toggle (bike)
  $$(".gs-terr", section).forEach(btn => btn.addEventListener("click", () => {
    STEPS_TERRAIN = btn.dataset.terrain;
    $$(".gs-terr", section).forEach(b => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
    updateStepsPreview();
  }));
  // Debounced live preview (150ms; pure client-side math, no fetch).
  let previewTimer = null;
  const debouncedPreview = () => { clearTimeout(previewTimer); previewTimer = setTimeout(updateStepsPreview, 150); };
  ["gs-tread-min", "gs-tread-kph", "gs-tread-incline", "gs-bike-km", "gs-bike-kph"]
    .forEach(id => { const inp = $("#" + id); if (inp) inp.addEventListener("input", debouncedPreview); });
  // Log buttons
  const bind = (id, fn) => { const b = $("#" + id); if (b) b.addEventListener("click", fn); };
  bind("gs-manual-log", logManualSteps);
  bind("gs-tread-log", logTreadmill);
  bind("gs-bike-log", logBike);
  // Step-count editor modal (opened by clicking a day on the 7-day strip).
  bind("step-edit-save", saveStepEdit);
  const stepEditInput = $("#step-edit-input");
  if (stepEditInput) stepEditInput.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") { ev.preventDefault(); saveStepEdit(); }
    else if (ev.key === "Escape") { closeModal("step-edit-modal"); }
  });
}

function initSteps() { wireSteps(); refreshSteps(); }

/* ── Boot ── */
async function boot() {
  try {
    [EXERCISES, ROUTINES] = await Promise.all([apiGet(`${API}/exercises`), apiGet(`${API}/routines`)]);
    EX_BY_ID = {}; EXERCISES.forEach(ex => EX_BY_ID[ex.id] = ex);
    await loadPRs();
  } catch (e) { console.error("boot failed", e); toast("Could not load gym data — reload the page"); }
  initSettings();
  initTrainer();
  initExport();
  initSteps();
  initDiscover();
  initCardio();
  initQuickCardio();
  wirePreWorkout();
  // restore in-memory session from localStorage if present
  const saved = localStorage.getItem(LS_KEY);
  if (saved) { try { S = JSON.parse(saved); } catch (e) { S = null; } }
  const initial = (location.hash || "").replace("#", "");
  const tab = ["dashboard","workout","cardio","history","exercises","progress"].includes(initial) ? initial : "dashboard";
  switchTab(S ? "workout" : tab);
  drainPendingAdds();  // drain any legacy queued adds (pre inline-discovery)
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

})();
