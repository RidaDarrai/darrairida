/* The four drawings in "How I build my projects".
   The whiteboard sketch is drawn with rough.js; the rest is plain SVG. */
import rough from 'roughjs';

const bar = (x, y, w, c = 'm', h = 10, n = 0) => `<rect class="${c}" style="--n:${n}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>`;
const handle = (x, y) => `<rect class="sel" x="${x - 5}" y="${y - 5}" width="10" height="10"/>`;

const art = [
  // whiteboard: filled in by startProcess
  '<g class="sketch"></g>',
  // design
  `<rect class="m" x="29" y="31" width="80" height="58" rx="8"/>${bar(128, 36, 64)}${bar(128, 58, 45)}${bar(29, 110, 164, 'm', 9)}${bar(29, 130, 102, 'm', 9)}
   <g class="pop">${bar(29, 151, 73, 'g', 21)}</g>
   <g class="pop"><rect x="20" y="22" width="97" height="76" fill="none" stroke="var(--green)" stroke-width="2"/>${handle(20, 22)}${handle(117, 22)}${handle(20, 98)}${handle(117, 98)}</g>
   <g class="cur"><path d="M119 99l30 14-14 4-7 13z" class="w" stroke="var(--card)" stroke-width="2.500" stroke-linejoin="round"/></g>`,
  // development
  `<g class="type">${[[28, 32, 42, 'g'], [77, 32, 75, 'm'], [44, 55, 60, 'm'], [111, 55, 41, 'w'], [44, 78, 33, 'g'], [83, 78, 91, 'm'], [60, 101, 78, 'm'], [44, 123, 49, 'w'], [28, 146, 25, 'g']].map((b, i) => bar(...b, 10, i)).join('')}
   <rect class="g" style="--n:10" x="28" y="170" width="164" height="4" rx="2"/></g><rect class="w caret" x="59" y="143" width="4" height="16"/>`,
  // shipped
  `<path d="M1 34H219" stroke="var(--line)" stroke-width="2"/>${[21, 36, 51].map(x => `<circle class="m" cx="${x}" cy="18" r="4"/>`).join('')}
   <rect x="28" y="49" width="80" height="54" rx="8" fill="color-mix(in srgb,var(--green) 28%,var(--card))"/><path class="g" d="M36 96 57 69l13 16 10-10 20 21z"/>
   ${bar(127, 53, 65, 'w')}${bar(127, 75, 45, 'w')}${bar(28, 118, 164, 'm', 9)}${bar(28, 137, 102, 'm', 9)}${bar(28, 156, 73, 'g', 21)}
   <g class="pop"><circle class="g" cx="196" cy="174" r="24" stroke="var(--bg)" stroke-width="5"/><path d="m185 174 8 9 14-17" fill="none" stroke="var(--bg)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`
];

export const processHtml = labels => `<ol class="steps">${labels.map((l, i) => `<li style="--i:${i}"><svg viewBox="0 0 220 190" aria-hidden="true"><rect class="frame" x="1" y="1" width="218" height="188" rx="14"/>${art[i] || ''}</svg><div class="rail"></div>${l}</li>`).join('')}</ol>`;

export const startProcess = root => {
  const steps = root.querySelector('.steps');
  if (!steps) return;
  const g = steps.querySelector('.sketch'), r = rough.svg(g.ownerSVGElement);
  const o = { stroke: 'var(--soft)', strokeWidth: 2, roughness: 1.3, bowing: 1.5, seed: 7 };
  [r.rectangle(28, 31, 80, 57, o), r.line(28, 31, 108, 88, o), r.line(108, 31, 28, 88, o), r.line(128, 40, 192, 38, o), r.line(128, 62, 172, 60, o),
    r.line(29, 115, 191, 113, o), r.line(29, 136, 128, 137, o), r.rectangle(29, 153, 73, 18, o)].forEach(n => g.append(n));
  g.querySelectorAll('path').forEach(p => p.setAttribute('pathLength', 1));
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { steps.classList.add('in'); io.disconnect(); } }), { threshold: .35 }).observe(steps);
};
