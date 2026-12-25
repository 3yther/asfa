// Shared by the Agents screen and Mission Control: fetching the crew, running a job, and writing a report out.
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ago = s => s == null ? 'not run yet' : s < 90 ? 'just now' : s < 5400 ? `${Math.round(s / 60)} min ago` : s < 129600 ? `${Math.round(s / 3600)} h ago` : `${Math.round(s / 86400)} days ago`;
export const every = h => h < 2 ? 'every hour' : h < 24 ? `every ${h} hours` : h === 24 ? 'once a day' : `every ${h / 24} days`;
const j = async (u, o) => { const r = await fetch(u, { credentials: 'include', ...o }); if (!r.ok) throw Error(r.status); return r.json(); };
export const load = () => j('/api/crew'), run = id => j(`/api/crew/${id}/run`, { method: 'POST' }), act = id => j(`/api/crew/${id}/act`, { method: 'POST' });
const safe = u => /^(\/|https:\/\/)/.test(u || '') ? u : '';
export const items = rep => (rep?.items || []).map(x => { const u = safe(x.page), out = u.startsWith('http'), t = `<b>${esc(x.t)}</b>${x.d ? `<span>${esc(x.d)}</span>` : ''}`; return `<li class="${esc(x.level)}">${u ? `<a href="${esc(u)}"${out ? ' target="_blank" rel="noopener"' : ''}>${t}</a>` : t}</li>`; }).join('');
export const word = { act: 'Needs you', note: 'Worth knowing', ok: 'All clear', fail: 'Couldn’t finish', wait: 'Not run yet' };
