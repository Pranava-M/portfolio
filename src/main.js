import { ME, STATS, PROJECTS, SKILLS, EXPERIENCE, CERTS, EDUCATION, STUDIES, WEB3FORMS_KEY, GITHUB_USER, GITHUB_SKIP }
  from './data.js';

import { visual, themeSwitch, withGitHub } from './shared.js';
themeSwitch();
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (v = '') => String(v).replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ==================================================================
   1. CONTENT
   ================================================================== */
/* The headline arrives word by word, once, as the page opens. */
{
  const words = ME.headline.split(' ');
  $('#headline').innerHTML = words.map((w, i) =>
    `<span class="w${i >= words.length - 1 ? ' hl' : ''}" style="animation-delay:${120 + i * 70}ms">${esc(w)}</span>`).join(' ');
}
$('#heroSub').textContent = ME.sub;
$('#year').textContent = new Date().getFullYear();

function drawStats(count) {
  $('#stats').innerHTML = STATS
    .map(s => `<li><b>${esc(s.n === 'PROJECTS' ? count : s.n)}</b><span>${esc(s.label)}</span></li>`).join('');
  const total = $('#projectTotal');
  if (total) total.textContent = count;
}
drawStats(PROJECTS.length);
withGitHub(PROJECTS, GITHUB_USER, GITHUB_SKIP).then(all => drawStats(all.length));

const SECTIONS = [
  ['about', 'About'], ['work', 'Work'], ['studies', 'Case studies'],
  ['skills', 'Skills'], ['experience', 'Experience'], ['contact', 'Contact']
];
$('#navList').innerHTML = SECTIONS
  .map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('');

/* ---------------------------------------------------- featured work */
$('#featured').innerHTML = PROJECTS.filter(p => p.featured).map(p => `
  <article class="card reveal">
    ${visual(p)}
    <div class="card__body">
      <div class="card__top">
        <h3>${esc(p.name)}</h3>
        <span class="card__year">${esc(p.year)}</span>
      </div>
      <p class="card__tag">${esc(p.tagline)}</p>
      <p>${esc(p.body)}</p>
      <ul class="chips">${p.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="card__links">
        <a href="${esc(p.repo)}" target="_blank" rel="noopener">View code</a>
        ${p.study ? `<a href="${esc(p.study)}">Read the case study</a>` : ''}
      </div>
    </div>
  </article>`).join('');

/* ---------------------------------------------------- archive door */

/* ---------------------------------------------------- case studies */
$('#studyList').innerHTML = STUDIES.map((s, i) => `
  <li class="reveal" style="--d:${i * 80}ms">
    <a class="study-card" href="${esc(s.href)}">
      <span class="study-card__num">0${i + 1}</span>
      <span class="study-card__hook">${esc(s.hook)}</span>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.body)}</p>
      <span class="study-card__foot">
        <span>${s.meta.map(esc).join(' \u00b7 ')}</span>
        <span>${esc(s.read)} read</span>
      </span>
      <span class="study-card__go" aria-hidden="true">&rarr;</span>
    </a>
  </li>`).join('');

/* ---------------------------------------------------- education, certs */
$('#edu').innerHTML = `
  <b>${esc(EDUCATION.school)}</b>
  <span>${esc(EDUCATION.degree)}</span>
  <span>${esc(EDUCATION.when)}${EDUCATION.detail ? ' &middot; ' + esc(EDUCATION.detail) : ''}</span>
  <ul>${EDUCATION.courses.map(c => `<li>${esc(c)}</li>`).join('')}</ul>`;

$('#certs').innerHTML = CERTS.map(c => `
  <li><a href="public/img/${esc(c.img)}" target="_blank" rel="noopener">
    <img src="public/img/${esc(c.img)}" alt="" loading="lazy">
    <span><b>${esc(c.name)}</b><span>${esc(c.org)} &middot; ${esc(c.when)}</span></span>
  </a></li>`).join('');

/* ---------------------------------------------------- skills, experience */
$('#skillGrid').innerHTML = SKILLS.map(s => `
  <div class="reveal">
    <h3>${esc(s.group)}</h3>
    <ul>${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
  </div>`).join('');

$('#timeline').innerHTML = EXPERIENCE.map(e => `
  <li class="reveal">
    <div class="timeline__top">
      <div>
        <h3>${esc(e.role)}</h3>
        <span class="timeline__org">${esc(e.org)}</span>
      </div>
      <span class="timeline__when">${esc(e.when)}</span>
    </div>
    <ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    ${e.proof ? `<a class="timeline__proof" href="${esc(e.proof)}" target="_blank" rel="noopener">See the post</a>` : ''}
  </li>`).join('');

$('#contactLinks').innerHTML = [
  ['Email', ME.email, 'mailto:' + ME.email],
  ['GitHub', 'github.com/Pranava-M', ME.github],
  ['LinkedIn', 'pranav-machireddy', ME.linkedin],
  ['Resume', 'Download the PDF', ME.resume]
].map(([k, v, href]) => `
  <li><a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>
    <small>${k}</small><span>${esc(v)}</span></a></li>`).join('');

/* ==================================================================
   2. MOTION — one short rise as each block arrives, nothing more.
   ================================================================== */
if (REDUCED) {
  $$('.reveal').forEach(el => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((e, i) => {
      if (!e.isIntersecting) return;
      setTimeout(() => e.target.classList.add('is-in'), i * 70);
      obs.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal').forEach(el => io.observe(el));
}

/* ==================================================================
   3. NAV — shadow once stuck, current section highlighted, mobile menu
   ================================================================== */
const nav = $('#nav');
const links = $$('#navList a');

addEventListener('scroll', () => {
  nav.classList.toggle('is-stuck', scrollY > 8);
}, { passive: true });

const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a =>
      a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
SECTIONS.forEach(([id]) => { const el = $('#' + id); if (el) spy.observe(el); });

const burger = $('#burger');
burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
$('#navList').addEventListener('click', () => {
  nav.classList.remove('is-open');
  burger?.setAttribute('aria-expanded', 'false');
});

/* ==================================================================
   4. CONTACT FORM — posts to Web3Forms when a key is set, otherwise
      hands the message to the visitor's mail app. It never reports a
      success it cannot back up.
   ================================================================== */
(function contact() {
  const form = $('#contactForm');
  if (!form) return;
  const status = $('#status');
  const send = $('#send');
  const say = (msg, kind) => {
    status.textContent = msg;
    status.className = 'form__status' + (kind ? ' is-' + kind : '');
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (d.botcheck) return;

    const name = (d.name || '').trim();
    const email = (d.email || '').trim();
    const message = (d.message || '').trim();
    if (!name || !email || !message) return say('Please fill in all three fields.', 'bad');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      return say('That email address doesn\u2019t look right.', 'bad');

    if (!WEB3FORMS_KEY) {
      location.href = `mailto:${ME.email}?subject=${
        encodeURIComponent('Portfolio message from ' + name)}&body=${
        encodeURIComponent(`${message}\n\n\u2014 ${name} (${email})`)}`;
      return say('Opening your mail app\u2026', 'ok');
    }

    send.disabled = true;
    say('Sending\u2026');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY, name, email, message,
          subject: `Portfolio message from ${name}`, from_name: 'Portfolio'
        })
      });
      const out = await res.json();
      if (out.success) { form.reset(); say(`Sent. I\u2019ll reply to ${email}.`, 'ok'); }
      else say(`That didn\u2019t send. Please email ${ME.email} directly.`, 'bad');
    } catch {
      say(`No connection. Please email ${ME.email} directly.`, 'bad');
    } finally {
      send.disabled = false;
    }
  });
})();
