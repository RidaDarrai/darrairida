import './style.css';
import { annotate } from 'rough-notation';
import { SITE } from './site.js';
import { SETS, paint, lightUp } from './doodles.js';
import { processHtml, startProcess } from './process.js';

const $ = s => document.querySelector(s), S = SITE, app = $('#app'), list = $('#list'), page = $('#page');
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const P = {
  home: '<path fill="currentColor" d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
  about: '<circle cx="12" cy="7.5" r="4"/><path d="M5 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/>',
  portfolio: '<path fill="currentColor" d="M3 12h18v8H3z"/><path d="M5 8h14M7 4h10"/>',
  outdoors: '<path d="M2 20 9 7l4 7 2.500-4L22 20zM17 5.500v.1"/>',
  out: '<path d="M7 17 17 7M8 7h9v9"/>',
  open: '<path d="M10 5H4v15h15v-6M14 3h7v7M21 3l-9 9"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.600-2.200-.6-1.800.4-2.800 2-2.800H18a3 3 0 0 0 3-3C21 7 17 3 12 3zM7.500 11.500v.1M10 7.500v.1M14.500 7.500v.1M17 11v.1"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  github: '<path d="M9 19c-4 1.400-4-2.500-6-3m12 6v-3.900a3.400 3.400 0 0 0-1-2.600c3.200-.4 6.500-1.600 6.500-7A5.400 5.400 0 0 0 19 4.800 5 5 0 0 0 18.900 1S17.700.7 15 2.500a13.400 13.400 0 0 0-7 0C5.300.7 4.100 1 4.100 1A5 5 0 0 0 4 4.800a5.400 5.400 0 0 0-1.500 3.700c0 5.400 3.300 6.600 6.500 7a3.400 3.400 0 0 0-1 2.600V22"/>',
  linkedin: '<path d="M4 9v11M4 4v.1M10 20V9M10 14a4 4 0 0 1 9 0v6"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500v.1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.out}</svg>`;
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';
const pic = (o, label = 'Your photo') => o.image ? `<img class="pic" src="${esc(o.image)}" alt="${esc(o.name || '')}">`
  : `<div class="pic" style="background:linear-gradient(150deg,color-mix(in srgb,${o.color} 78%,#fff),${o.color} 55%,color-mix(in srgb,${o.color} 65%,#000))">${esc(label)}</div>`;
const tile = (o, n) => `<span class="ico" style="width:${n}px;height:${n}px;font-size:${n * .42}px;background:${o.color}">${esc(o.name.trim().split(/\s+/).pop()[0])}</span>`;
const live = o => o.live ? '<i class="live" title="Live"></i>' : '';
const photos = l => `<div class="photos">${l.map(p => pic(p)).join('')}</div>`;
const sec = ([a, b], html) => `<section><div class="sec"><h2><span class="mark">${esc(a)}</span></h2><p>${esc(b)}</p></div>${html}</section>`;
// a body item is a paragraph, a "## heading", or a captioned picture
const shot = s => `<figure><img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy"><figcaption><b>${esc(s.title)}.</b> ${esc(s.caption)}</figcaption></figure>`;
const text = b => b.map(t => t.image ? shot(t) : t.startsWith('## ') ? `<h2>${esc(t.slice(3))}</h2>` : `<p>${esc(t).replace(/==(.+?)==/g, '<span class="mark">$1</span>')}</p>`).join('');
const socials = S.social.map(s => !s.url ? `<span class="off" role="img" title="Coming soon" aria-label="${esc(s.label)}, coming soon">${ic(s.icon)}</span>` : `<a href="${esc(s.url)}"${ext(s.url)} aria-label="${esc(s.label)}">${ic(s.icon)}</a>`).join('');
const foot = `<footer><div>${socials}</div>${esc(S.footer)}</footer>`;
const main = [['home', 'Home'], ['about', 'About'], ['portfolio', 'Portfolio'], ...(S.photos.length ? [['outdoors', 'Outdoors']] : [])];
const avatar = S.avatar ? `<img class="avatar" src="${esc(S.avatar)}" alt="">` : `<span class="avatar">${esc(S.name[0])}</span>`;

$('#side').innerHTML = `<a class="brand" href="#home">${avatar}${esc(S.name)}</a><nav aria-label="Sidebar">
  ${main.map(([k, l]) => `<a href="#${k}" data-k="${k}">${ic(k)}${l}</a>`).join('')}
  <h4>Projects</h4>${S.personal.filter(p => p.sidebar).map(p => `<a href="${esc(p.url || '#p-' + p.id)}"${ext(p.url)}>${tile(p, 18)}${esc(p.name)}${ic('out')}</a>`).join('')}
  <h4>Online</h4>${S.social.map(s => !s.url ? `<span class="off" title="Coming soon">${ic(s.icon)}${esc(s.label)}</span>` : `<a href="${esc(s.url)}"${ext(s.url)}>${ic(s.icon)}${esc(s.label)}${ic('out')}</a>`).join('')}
  </nav><div class="tools"><button class="theme" aria-label="Switch light or dark" title="Light or dark">${ic('sun')}</button><button popovertarget="bgs" aria-label="Choose a background" title="Background">${ic('palette')}</button></div>`;
$('#tabs').innerHTML = main.map(([k, l]) => `<a href="#${k}" data-k="${k}" aria-label="${l}">${ic(k)}</a>`).join('') + `<button class="theme2" aria-label="Switch light or dark">${ic('sun')}</button><button popovertarget="bgs" aria-label="Choose a background">${ic('palette')}</button>`;

const root = document.documentElement;
try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch {}
const flip = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};
$('.theme').onclick = $('.theme2').onclick = flip;

const home = () => `<div class="wrap"><div class="hero"><h1>Hi, I'm <b class="mark">${esc(S.firstName)}!</b></h1><h2>${esc(S.tagline)}</h2><p class="soft">${esc(S.note)}</p></div>
  ${S.now.length ? `<div class="now"><p>Currently</p>${S.now.map(n => `<div style="--c:${n.color}"><i></i><span>${esc(n.before)}<a href="${esc(n.url)}"${ext(n.url)}>${esc(n.link)}</a>${esc(n.after)}</span></div>`).join('')}</div>` : ''}
  ${S.personal.length ? sec(S.personalIntro, `<div class="cards">${S.personal.map(p => `<a class="card" href="#p-${p.id}"><div class="top">${tile(p, 42)}${ic('open')}</div><h3>${esc(p.name)}${live(p)}</h3><p>${esc(p.short)}</p><div class="chips">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div></a>`).join('')}</div>`) : ''}
  ${S.process.length ? sec(S.processIntro, processHtml(S.process)) : ''}
  ${S.skills.length ? `<section class="skills"><h2><span class="mark">${esc(S.skillsTitle)}</span></h2>${S.skills.map((r, i) => `<div class="belt"><div class="${i % 2 ? 'rev' : ''}">${[0, 1].map(k => r.map(([f, l]) => `<span title="${esc(l)}"${k ? ' aria-hidden="true"' : ''}><img src="./icons/${f}.svg" alt="${k ? '' : esc(l)}"></span>`).join('')).join('')}</div></div>`).join('')}</section>` : ''}
  ${S.client.length ? sec(S.clientIntro, `<div class="work">${S.client.slice(0, 4).map(p => `<a href="#p-${p.id}">${pic(p, p.name)}<div class="t"><h3>${esc(p.name)}</h3><time>${esc(p.year)}</time></div><p>${esc(p.short)}</p></a>`).join('')}</div><a class="btn" href="#portfolio">See more</a>`) : ''}
  ${S.photos.length ? sec(S.photosIntro, photos(S.photos.slice(0, 4)) + '<a class="btn" href="#outdoors">See more</a>') : ''}</div>${foot}`;
const outdoors = () => `<div class="wrap outdoors">${sec(S.photosIntro, photos(S.photos))}</div>${foot}`;
const about = () => `<div class="trio">${S.about.photos.map(p => pic(p)).join('')}</div><article class="prose"><h1>${esc(S.about.title)}</h1>${text(S.about.body)}${S.about.button ? `<a class="btn" href="${esc(S.about.button.url)}"${ext(S.about.button.url)}>${esc(S.about.button.label)}</a>` : ''}</article>${foot}`;

const projects = [...S.personal, ...S.client];
const cat = p => p.category === 'ai' ? 'ai' : 'fullstack';
let tab = 'ai';
const listHead = (t, open) => `<header>${open ? `<a href="#${t.toLowerCase()}" aria-label="Back to ${t}">${ic('back')}</a>` : ''}${t}</header>`;
const portfolioList = id => {
  list.innerHTML = listHead('Portfolio', id) + `<div class="tabs">${[['ai', 'AI'], ['fullstack', 'Full Stack']].map(([k, l]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}" aria-pressed="${k === tab}">${l}</button>`).join('')}</div>` +
    projects.filter(p => cat(p) === tab).map(p => `<a class="row ${p.id === id ? 'on' : ''}" href="#p-${p.id}">${tile(p, 44)}<span><b>${esc(p.name)}</b>${live(p)}<span class="soft">${esc(p.short)}</span></span></a>`).join('');
  list.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; portfolioList(id); });
};
// Hand-drawn underlines (rough-notation, built on rough.js), drawn as they scroll into view
let marks = [], seen;
const underline = async () => {
  marks.forEach(a => a.remove()); marks = []; seen?.disconnect();
  await document.fonts.ready;
  const notes = new Map();
  seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { notes.get(e.target).show(); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  page.querySelectorAll('.mark').forEach(el => {
    const a = annotate(el, { type: 'underline', color: 'var(--green)', strokeWidth: 2.5, padding: 2, iterations: 2, multiline: true, animationDuration: 700 });
    marks.push(a); notes.set(el, a); seen.observe(el);
  });
};
const show = () => {
  let h = location.hash.slice(1) || 'home', key = h, title = '', open = null;
  const proj = h.startsWith('p-') && projects.find(p => 'p-' + p.id === h);
  if (proj) { key = 'portfolio'; open = proj.id; title = proj.name; tab = cat(proj); }
  else if (!main.some(m => m[0] === h)) key = 'home';
  const browse = key === 'portfolio';
  app.className = (browse ? 'browse ' : '') + (open ? 'open' : '');
  list.hidden = !browse;
  document.body.dataset.view = key === 'about' || open ? 'read' : 'browse';
  if (key === 'portfolio') portfolioList(open);
  const back = `<a class="back" href="#${key}">${ic('back')}Back</a>`;
  page.innerHTML = key === 'home' ? home() : key === 'about' ? about() : key === 'outdoors' ? outdoors()
    : proj ? `<article class="prose">${back}${pic(proj, proj.name)}<h1 style="margin-bottom:12px">${esc(proj.name)}</h1><p class="soft">${esc(proj.short)}</p><div class="chips">${proj.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>${text(proj.body)}${proj.url ? `<a class="btn" href="${esc(proj.url)}"${ext(proj.url)}>Visit project</a>` : ''}</article>`
    : '<div class="dots"></div>';
  document.querySelectorAll('[data-k]').forEach(a => { a.classList.toggle('on', a.dataset.k === key); a.dataset.k === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.title = (title || (key === 'home' ? '' : main.find(m => m[0] === key)[1])) ? `${title || main.find(m => m[0] === key)[1]} - ${S.name}` : S.name;
  scrollTo(0, 0);
  startProcess(page);
  underline();
};
// Background picker. The choice is remembered on this device.
const bgs = $('#bgs');
let bg = S.background;
try { bg = localStorage.getItem('background') || bg; } catch {}
if (!Object.hasOwn(SETS, bg)) bg = 'world';
paint($('#bg'), bg);
lightUp($('#bg'), $('#lit'));
bgs.innerHTML = `<header><h2 id="bgs-title">Background</h2><button popovertarget="bgs" popovertargetaction="hide" aria-label="Close">${ic('x')}</button></header><div class="swatches">${Object.entries(SETS).map(([k, v]) => `<button data-bg="${k}" aria-pressed="${k === bg}"><span class="swatch"><i></i></span>${esc(v.label)}</button>`).join('')}</div>`;
bgs.addEventListener('beforetoggle', () => bgs.querySelectorAll('[data-bg]').forEach(b => paint(b.querySelector('i'), b.dataset.bg, .36)), { once: true });
bgs.addEventListener('click', e => {
  const b = e.target.closest('.swatches [data-bg]');
  if (!b) return;
  bg = b.closest('button').dataset.bg;
  paint($('#bg'), bg);
  bgs.querySelectorAll('button[data-bg]').forEach(x => x.setAttribute('aria-pressed', x.dataset.bg === bg));
  try { localStorage.setItem('background', bg); } catch {}
});
addEventListener('hashchange', show);
show();
