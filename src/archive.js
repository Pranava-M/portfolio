import { PROJECTS, PAGE_SIZE, GITHUB_USER, GITHUB_SKIP } from './data.js';
import { esc, reveal, navMenu, visual, withGitHub } from './shared.js';

/* ------------------------------------------------------------------
   The archive is built to stay usable at a hundred projects:
   search matches name, tagline and tech; filters are the technologies
   that appear most often; results are paged. State lives in the URL,
   so a filtered view can be linked to and the back button works.
   ------------------------------------------------------------------ */

const $ = s => document.querySelector(s);
const q = $('#q'), results = $('#results'), count = $('#count'),
      pager = $('#pager'), filters = $('#filters'), empty = $('#empty');

$('#year').textContent = new Date().getFullYear();
navMenu();

/* newest first, featured work breaking ties */
const order = list => [...list].sort((a, b) =>
  (b.year || '').localeCompare(a.year || '') || (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
let all = order(PROJECTS);

/* the filter chips are whichever technologies are used most */
function drawFilters() {
  const tally = {};
  all.forEach(p => p.tech.forEach(t => { tally[t] = (tally[t] || 0) + 1; }));
  const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([t]) => t);
  filters.innerHTML = ['All', ...top].map(t =>
    `<button type="button" data-tech="${esc(t)}">${esc(t)}</button>`).join('');
}
drawFilters();

const state = { q: '', tech: 'All', page: 1 };

function readURL() {
  const p = new URLSearchParams(location.search);
  state.q = p.get('q') || '';
  state.tech = p.get('tech') || 'All';
  state.page = Math.max(1, parseInt(p.get('page') || '1', 10));
  q.value = state.q;
}
function writeURL() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.tech !== 'All') p.set('tech', state.tech);
  if (state.page > 1) p.set('page', state.page);
  const s = p.toString();
  history.replaceState(null, '', s ? '?' + s : location.pathname);
}

function matches(p) {
  if (state.tech !== 'All' && !p.tech.includes(state.tech)) return false;
  if (!state.q) return true;
  const hay = `${p.name} ${p.tagline} ${p.body || ''} ${p.tech.join(' ')}`.toLowerCase();
  return state.q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
}

/* wrap matched words so the eye lands on why a result matched */
function mark(text) {
  const safe = esc(text);
  if (!state.q) return safe;
  const words = state.q.split(/\s+/).filter(w => w.length > 1)
    .map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return words.length ? safe.replace(new RegExp(`(${words.join('|')})`, 'gi'), '<mark>$1</mark>') : safe;
}

function card(p) {
  const link = p.study || p.repo;
  const ext = p.study ? '' : ' target="_blank" rel="noopener"';
  return `
    <li class="card card--archive">
      <a class="card__shotlink" href="${esc(link)}"${ext} tabindex="-1" aria-hidden="true">${visual(p)}</a>
      <div class="card__body">
        <div class="card__top">
          <h3><a href="${esc(link)}"${ext}>${mark(p.name)}</a></h3>
          <span class="card__year">${p.live ? 'New \u00b7 ' : ''}${esc(p.year)}</span>
        </div>
        <p class="card__tag">${mark(p.tagline)}</p>
        <ul class="chips">${p.tech.map(t =>
          `<li${t === state.tech ? ' class="is-on"' : ''}>${mark(t)}</li>`).join('')}</ul>
        <div class="card__links">
          <a href="${esc(p.repo)}" target="_blank" rel="noopener">View code</a>
          ${p.study ? `<a href="${esc(p.study)}">Case study</a>` : ''}
        </div>
      </div>
    </li>`;
}

function render() {
  const hits = all.filter(matches);
  const pages = Math.max(1, Math.ceil(hits.length / PAGE_SIZE));
  state.page = Math.min(state.page, pages);
  const slice = hits.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);

  results.innerHTML = slice.map(card).join('');
  empty.hidden = hits.length > 0;

  const from = hits.length ? (state.page - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(state.page * PAGE_SIZE, hits.length);
  count.textContent = hits.length === all.length && !state.q
    ? `${all.length} projects`
    : `${hits.length} of ${all.length} projects` +
      (hits.length > PAGE_SIZE ? ` \u00b7 showing ${from}\u2013${to}` : '');

  [...filters.children].forEach(b =>
    b.setAttribute('aria-pressed', String(b.dataset.tech === state.tech)));

  pager.innerHTML = pages < 2 ? '' : [
    `<button type="button" data-page="${state.page - 1}" ${state.page === 1 ? 'disabled' : ''}
             aria-label="Previous page">&larr;</button>`,
    ...Array.from({ length: pages }, (_, i) =>
      `<button type="button" data-page="${i + 1}"
               ${i + 1 === state.page ? 'aria-current="page"' : ''}>${i + 1}</button>`),
    `<button type="button" data-page="${state.page + 1}" ${state.page === pages ? 'disabled' : ''}
             aria-label="Next page">&rarr;</button>`
  ].join('');

  /* stagger the new cards in rather than popping them all at once */
  [...results.children].forEach((el, i) => {
    el.style.animationDelay = `${Math.min(i, 8) * 45}ms`;
    el.classList.add('pop');
  });
  writeURL();
}

let t;
q.addEventListener('input', () => {
  clearTimeout(t);
  t = setTimeout(() => { state.q = q.value.trim(); state.page = 1; render(); }, 120);
});
filters.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.tech = b.dataset.tech; state.page = 1; render();
});
pager.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  state.page = +b.dataset.page; render();
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#clear').addEventListener('click', () => {
  state.q = ''; state.tech = 'All'; state.page = 1; q.value = ''; render(); q.focus();
});
addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); }
  if (e.key === 'Escape' && document.activeElement === q) { q.value = ''; state.q = ''; render(); }
});

readURL();
render();
reveal();

/* repositories published since the site was last edited arrive from GitHub */
withGitHub(PROJECTS, GITHUB_USER, GITHUB_SKIP).then(list => {
  if (list.length === all.length) return;
  all = order(list);
  drawFilters();
  render();
});
