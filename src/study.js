import { STUDIES } from './data.js';
import { esc, reveal, navMenu, REDUCED } from './shared.js';

/* ------------------------------------------------------------------
   Enhances every case-study page:
   - a thin reading-progress bar at the top
   - a table of contents built from the section headings, which
     highlights the section you're currently reading
   - previous / next study at the bottom, so reading never dead-ends
   ------------------------------------------------------------------ */

document.getElementById('year').textContent = new Date().getFullYear();
navMenu();

/* reading progress */
const bar = document.querySelector('#progress span');
const article = document.getElementById('article');
function progress() {
  if (!bar || !article) return;
  const r = article.getBoundingClientRect();
  const total = r.height - innerHeight * 0.6;
  const done = Math.min(1, Math.max(0, -r.top / (total || 1)));
  bar.style.transform = `scaleX(${done})`;
}
addEventListener('scroll', progress, { passive: true });
addEventListener('resize', progress);
progress();

/* table of contents */
const toc = document.getElementById('toc');
const sections = [...document.querySelectorAll('#article section[id]')];
if (toc && sections.length) {
  toc.innerHTML = sections.map((s, i) => {
    const h = s.querySelector('h2');
    return `<li><a href="#${s.id}"><span>0${i + 1}</span>${h ? h.textContent : s.id}</a></li>`;
  }).join('');
  const links = [...toc.querySelectorAll('a')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => spy.observe(s));
}

/* previous / next */
const slug = document.body.dataset.study;
const i = STUDIES.findIndex(s => s.href === `case-${slug}.html`);
const nav = document.getElementById('studyNav');
if (nav && i >= 0) {
  const prev = STUDIES[(i - 1 + STUDIES.length) % STUDIES.length];
  const next = STUDIES[(i + 1) % STUDIES.length];
  nav.innerHTML = `
    <a class="study-next__link" href="${esc(prev.href)}">
      <small>&larr; Previous</small><b>${esc(prev.name)}</b><span>${esc(prev.hook)}</span>
    </a>
    <a class="study-next__link study-next__link--r" href="${esc(next.href)}">
      <small>Next &rarr;</small><b>${esc(next.name)}</b><span>${esc(next.hook)}</span>
    </a>`;
}

reveal();
if (REDUCED && bar) bar.parentElement.hidden = true;
