/* Helpers shared by the homepage, the archive and the case studies. */

export const esc = (v = '') => String(v).replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* One short rise as each block arrives. Anything already on screen when
   the page loads is revealed straight away rather than waiting. */
export function reveal(root = document) {
  const els = [...root.querySelectorAll('.reveal:not(.is-in)')];
  if (REDUCED || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      obs.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  els.forEach(el => io.observe(el));
}

/* Mobile menu + the shadow that appears once the header is stuck. */
export function navMenu() {
  themeSwitch();
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  if (!nav) return;
  addEventListener('scroll', () =>
    nav.classList.toggle('is-stuck', scrollY > 8), { passive: true });
  burger?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  nav.querySelector('nav')?.addEventListener('click', e => {
    if (!e.target.closest('a')) return;
    nav.classList.remove('is-open');
    burger?.setAttribute('aria-expanded', 'false');
  });
}

/* A project without a real screenshot gets a designed tile instead of
   borrowed artwork: its initials, its main technology, and a colour taken
   from its name so every tile is distinct but stable between visits. */
const HUES = [18, 200, 152, 262, 32, 340, 188, 96];
export function visual(p, cls = 'card__shot') {
  if (p.img) {
    return `<div class="${cls}"><img src="public/img/${esc(p.img)}" alt="" loading="lazy"></div>`;
  }
  const words = p.name.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const mono = (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();
  let sum = 0; for (const ch of p.name) sum += ch.charCodeAt(0);
  const hue = HUES[sum % HUES.length];
  return `<div class="${cls} tile" style="--h:${hue}" aria-hidden="true">
            <span class="tile__mono">${esc(mono)}</span>
            <span class="tile__tech">${esc(p.tech[0] || '')}</span>
          </div>`;
}

/* ------------------------------------------------------------------
   Light / dark. The page's <head> sets the saved theme before paint;
   this adds the switch to the header of every page.
   ------------------------------------------------------------------ */
export function themeSwitch() {
  const nav = document.getElementById('nav');
  if (!nav || nav.querySelector('.nav__theme')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav__theme';
  btn.setAttribute('aria-label', 'Switch between light and dark');
  btn.innerHTML = `<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>
    <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;
  const anchor = nav.querySelector('.nav__gh') || nav.querySelector('.nav__cta') || nav.querySelector('.nav__burger');
  nav.insertBefore(btn, anchor);
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-anim');
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* kept for this visit */ }
    setTimeout(() => root.classList.remove('theme-anim'), 400);
  });
}

/* ------------------------------------------------------------------
   Live from GitHub. Every public repository that isn't already
   described in data.js is added automatically, so a new repo shows
   up here without editing the site. Cached for an hour per visit.
   ------------------------------------------------------------------ */
const pretty = n => n.replace(/[-_]+/g, ' ').trim().replace(/\b\w/g, c => c.toUpperCase());
const norm = u => (u || '').toLowerCase().replace(/\/+$/, '');

export async function withGitHub(projects, user, skip = []) {
  const key = 'gh-repos:' + user;
  let repos = null;
  try {
    const c = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (c && Date.now() - c.t < 36e5) repos = c.r;
  } catch { /* no cache */ }
  if (!repos) {
    try {
      const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=created`,
        { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) return projects;
      repos = (await res.json()).map(r => ({ n: r.name, u: r.html_url, d: r.description, l: r.language,
        t: r.topics || [], c: r.created_at, f: r.fork, a: r.archived }));
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), r: repos })); } catch { /* fine */ }
    } catch { return projects; }
  }
  const known = new Set(projects.map(p => norm(p.repo)));
  const skipped = new Set(skip.map(s => s.toLowerCase()));
  const extra = repos
    .filter(r => !r.f && !r.a && !skipped.has(r.n.toLowerCase()) && !known.has(norm(r.u)))
    .map(r => ({
      name: pretty(r.n),
      tagline: r.d || 'Newly published on GitHub. Open the repository for details.',
      tech: [r.l, ...r.t].filter(Boolean).slice(0, 5),
      year: (r.c || '').slice(0, 4),
      img: '', repo: r.u, live: true
    }));
  return [...projects, ...extra];
}
