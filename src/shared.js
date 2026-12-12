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
