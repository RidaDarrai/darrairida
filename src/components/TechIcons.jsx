import { useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ *
 * Tech registry: full-color logo art (Devicon originals) served from
 * public/icons. `size` = hero size in category views (62–102px),
 * `glow` = representative brand color used for the soft glow only.
 * ------------------------------------------------------------------ */
const TECHS = {
  java: { label: 'Java / Spring', img: './icons/java.svg', size: 102, glow: '#4A90D9' },
  dotnet: { label: 'C# / .NET', img: './icons/dotnet.svg', size: 80, glow: '#B07BE8' },
  symfony: { label: 'PHP / Symfony', img: './icons/symfony.svg', size: 72, glow: '#FFFFFF' },
  python: { label: 'Python', img: './icons/python.svg', size: 88, glow: '#5A9FD4' },
  api: { label: 'API REST / JWT', img: './icons/swagger.svg', size: 62, glow: '#85EA2D' },
  react: { label: 'React.js', img: './icons/react.svg', size: 102, glow: '#61DAFB' },
  typescript: { label: 'TypeScript', img: './icons/typescript.svg', size: 84, glow: '#4A9BE8' },
  angular: { label: 'Angular', img: './icons/angular.svg', size: 88, glow: '#EA3557' },
  tailwind: { label: 'Tailwind CSS', img: './icons/tailwind.svg', size: 78, glow: '#38BDF8' },
  pandas: { label: 'Pandas', img: './icons/pandas.svg', size: 82, glow: '#E70488' },
  numpy: { label: 'NumPy', img: './icons/numpy.svg', size: 76, glow: '#4DABCF' },
  matplotlib: { label: 'Matplotlib', img: './icons/matplotlib.svg', size: 72, glow: '#4DA0D8' },
  ml: { label: 'Machine Learning', img: './icons/sklearn.svg', size: 84, glow: '#F89939' },
  dl: { label: 'Deep Learning (CNN)', img: './icons/tensorflow.svg', size: 96, glow: '#FF6F00' },
  nlp: { label: 'NLP', img: './icons/huggingface.svg', size: 78, glow: '#FFD21E' },
  mysql: { label: 'MySQL', img: './icons/mysql.svg', size: 102, glow: '#43A8E0' },
  mssql: { label: 'SQL Server', img: './icons/mssql.svg', size: 84, glow: '#EE4A40' },
  mongodb: { label: 'MongoDB', img: './icons/mongodb.svg', size: 84, glow: '#5CBF50' },
  docker: { label: 'Docker', img: './icons/docker.svg', size: 102, glow: '#29B8F5' },
  git: { label: 'Git', img: './icons/git.svg', size: 82, glow: '#F34F29' },
  linux: { label: 'Linux', img: './icons/linux.svg', size: 86, glow: '#FFCC02' },
  jenkins: { label: 'Jenkins', img: './icons/jenkins.svg', size: 78, glow: '#EF4E45' },
  sonarqube: { label: 'SonarQube', img: './icons/sonarqube.svg', size: 70, glow: '#549DD0' },
  grafana: { label: 'Grafana', img: './icons/grafana.svg', size: 76, glow: '#F4712A' },
  prometheus: { label: 'Prometheus', img: './icons/prometheus.svg', size: 74, glow: '#E75225' },
};

/* ------------------------------------------------------------------ *
 * Curated, stable layouts — stage coordinates (1284 x 1988 artboard).
 * Entry = [id, centerX, centerY, size].
 *
 * Geometry around the hero:
 *   terminal  : x 150 → 1134, y 1106 → 1946 (tab bar bottom = y 1145)
 *   gutters   : left x 0 → 150, right x 1134 → 1284
 *   free band : y ~720 → 1106 across the full width
 *               (about text ends y 708 / x 163–588, portrait ends y 841)
 *   clip      : .hero clips anything below y 1946
 *
 * Straddle slots sit centered ON the terminal edge (50% overlap, the
 * cap is 75%) and always start below the tab bar, so no category tab
 * is ever covered. Gutter icons never touch the terminal; band icons
 * float above it. Sizes: category views 62–102px, All Stack 62–84px.
 * ------------------------------------------------------------------ */
const LAYOUTS = {
  backend: [
    ['java', 150, 1400, 102], // straddle left edge
    ['python', 75, 1170, 88], // left gutter
    ['dotnet', 1209, 1250, 80], // right gutter
    ['symfony', 75, 1750, 72], // left gutter
    ['api', 1209, 1570, 62], // right gutter
  ],
  frontend: [
    ['react', 1134, 1400, 102], // straddle right edge
    ['typescript', 75, 1260, 84],
    ['tailwind', 75, 1630, 78],
    ['angular', 1209, 1770, 88],
  ],
  data: [
    ['dl', 150, 1400, 96], // straddle left edge
    ['pandas', 75, 1180, 82],
    ['numpy', 75, 1710, 76],
    ['matplotlib', 430, 965, 72], // free band above the terminal
    ['ml', 1209, 1260, 84],
    ['nlp', 1209, 1630, 78],
  ],
  databases: [
    ['mysql', 1134, 1400, 102], // straddle right edge
    ['mssql', 75, 1310, 84],
    ['mongodb', 650, 975, 84], // free band above the terminal
  ],
  devops: [
    ['docker', 150, 1400, 102], // straddle left edge
    ['git', 75, 1180, 82],
    ['linux', 75, 1740, 86],
    ['jenkins', 1209, 1250, 78],
    ['sonarqube', 1209, 1460, 70],
    ['prometheus', 1209, 1660, 74],
    ['grafana', 900, 975, 76], // free band above the terminal
  ],
  all: [
    // straddle the terminal edges
    ['react', 150, 1350, 84],
    ['java', 1134, 1350, 84],
    // left gutter column
    ['git', 75, 830, 76],
    ['mysql', 75, 985, 80],
    ['python', 75, 1195, 84],
    ['docker', 75, 1540, 84],
    ['typescript', 75, 1710, 78],
    ['angular', 75, 1880, 78],
    // right gutter column
    ['ml', 1209, 985, 78],
    ['dotnet', 1209, 1195, 80],
    ['mongodb', 1209, 1540, 84],
    ['jenkins', 1209, 1710, 76],
    ['grafana', 1209, 1880, 76],
    // upper band row (above the terminal, below the portrait)
    ['dl', 255, 930, 76],
    ['pandas', 395, 930, 72],
    ['numpy', 530, 930, 68],
    ['matplotlib', 660, 930, 68],
    ['nlp', 790, 930, 72],
    ['prometheus', 925, 930, 68],
    ['sonarqube', 1055, 930, 66],
    // lower band row (just above the terminal top edge)
    ['symfony', 305, 1052, 72],
    ['api', 450, 1052, 62],
    ['mssql', 590, 1052, 74],
    ['tailwind', 730, 1052, 68],
    ['linux', 875, 1052, 76],
  ],
};

const FILE_TO_KEY = {
  'backend.toml': 'backend',
  'frontend.toml': 'frontend',
  'data-ai.toml': 'data',
  'databases.toml': 'databases',
  'devops.toml': 'devops',
  'all-stack.toml': 'all',
};

const STAGE_CENTER_X = 642;
const ENTER_STAGGER_STEP = 35; // ms per icon, capped below
const ENTER_STAGGER_CAP = 280;
const EXIT_MS = 420; // exit transition (300ms) + buffer before unmount

/* Fixed render order (All Stack layout order) shared by every category.
   React must never MOVE an icon node between categories: re-inserting a
   node cancels its CSS transitions in Chrome, which made exit fades snap
   straight to opacity 0 (only the one node React didn't have to move
   faded correctly). With a constant order, a category change only inserts
   or removes nodes, so enter/exit transitions always run. */
const ORDER_INDEX = Object.fromEntries(LAYOUTS.all.map(([id], i) => [id, i]));
const orderIndexOf = (id) => ORDER_INDEX[id] ?? 999;

const staggerFor = (idx) => Math.min(idx * ENTER_STAGGER_STEP, ENTER_STAGGER_CAP);

function layoutOf(category) {
  return LAYOUTS[category] || LAYOUTS.backend;
}

function slotOf(entry) {
  const [id, x, y, size] = entry;
  return { id, x, y, size };
}

function initialItems() {
  return layoutOf('backend').map((entry, idx) => ({
    ...slotOf(entry),
    phase: 'enter',
    stagger: staggerFor(idx),
  }));
}

/* Merge the target layout into the currently rendered items:
   - icons present in both categories keep their identity and move (phase 'in')
   - icons only in the new category are added as 'enter'
   - icons no longer present become 'exiting' (drift outward + fade)        */
function mergeItems(prev, category) {
  const target = layoutOf(category);
  const prevIds = new Set(prev.map((p) => p.id));

  const kept = prev.map((item) => {
    const idx = target.findIndex(([id]) => id === item.id);
    if (idx >= 0) {
      const slot = slotOf(target[idx]);
      return {
        ...item,
        ...slot,
        // an icon still waiting to make its first appearance stays 'enter'
        phase: item.phase === 'enter' ? 'enter' : 'in',
        stagger: staggerFor(idx),
      };
    }
    return item.phase === 'exiting' ? item : { ...item, phase: 'exiting' };
  });

  const entering = [];
  target.forEach((entry, idx) => {
    const slot = slotOf(entry);
    if (!prevIds.has(slot.id)) {
      entering.push({ ...slot, phase: 'enter', stagger: staggerFor(idx) });
    }
  });

  return [...kept, ...entering];
}

export default function TechIcons({ iframeRef }) {
  const [category, setCategory] = useState('backend');
  const [items, setItems] = useState(initialItems);

  const layerRef = useRef(null);
  const iconEls = useRef(new Map()); // id -> { btn, body }
  const posRef = useRef(new Map()); // id -> { x, y, size } (latest render)
  const pointerApi = useRef(null); // set by the proximity effect, used by the iframe bridge

  /* ---- read the active category from the same-origin terminal iframe ---- */
  useEffect(() => {
    const iframe = iframeRef?.current;
    if (!iframe) return undefined;

    let observer = null;
    let attachedDoc = null;

    const read = () => {
      const d = iframe.contentDocument;
      if (!d) return;
      const path = d.getElementById('statusPath')?.textContent || '';
      const match = path.match(/stack\/([a-z-]+\.toml)/);
      const key = match ? FILE_TO_KEY[match[1]] : null;
      if (key) setCategory(key);
    };

    /* Pointer events over the iframe never reach the parent document, so
       forward them (converted to icon-layer coordinates) to the proximity
       loop — icons keep leaning while the cursor travels across the
       terminal. The layer is measured rather than .hero__stage because the
       artboard can be scaled (--s) and offset from the stage origin. */
    const onDocMove = (e) => {
      const api = pointerApi.current;
      const layerEl = layerRef.current;
      if (!api || !layerEl) return;
      const k = layerEl.offsetWidth ? layerEl.getBoundingClientRect().width / layerEl.offsetWidth : 1;
      const ir = iframe.getBoundingClientRect();
      const lr = layerEl.getBoundingClientRect();
      api.move((ir.left - lr.left + e.clientX) / k, (ir.top - lr.top + e.clientY) / k);
    };

    /* Cursor left the terminal (or the window while over it): reset the lean
       unless it simply moved back onto the parent page, where the stage's own
       mousemove takes over again. */
    const onDocLeave = () => {
      pointerApi.current?.leave();
    };

    /* The iframe starts as an empty about:blank document (readyState
       already "complete"), so only attach once the real terminal document
       with #statusPath is in place — and re-attach after every load. */
    const attach = () => {
      const d = iframe.contentDocument;
      if (!d || !d.documentElement || !d.getElementById('statusPath')) return false;
      if (d === attachedDoc) return true;
      observer?.disconnect();
      attachedDoc?.removeEventListener('click', read, true);
      attachedDoc?.removeEventListener('mousemove', onDocMove, true);
      attachedDoc?.removeEventListener('mouseleave', onDocLeave, true);
      attachedDoc = d;
      read();
      observer = new MutationObserver(read);
      observer.observe(d.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['aria-selected', 'class'],
      });
      d.addEventListener('click', read, true);
      d.addEventListener('mousemove', onDocMove, true);
      d.addEventListener('mouseleave', onDocLeave, true);
      return true;
    };

    const onLoad = () => attach();
    iframe.addEventListener('load', onLoad);
    attach(); // handles the case where the terminal already finished loading

    return () => {
      iframe.removeEventListener('load', onLoad);
      observer?.disconnect();
      attachedDoc?.removeEventListener('click', read, true);
      attachedDoc?.removeEventListener('mousemove', onDocMove, true);
      attachedDoc?.removeEventListener('mouseleave', onDocLeave, true);
    };
  }, [iframeRef]);

  /* ---- category change: merge in/out, flip 'enter' -> 'in', prune exits ---- */
  useEffect(() => {
    setItems((prev) => mergeItems(prev, category));

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setItems((prev) =>
          prev.map((it) => (it.phase === 'enter' ? { ...it, phase: 'in' } : it))
        );
      });
    });

    const timer = setTimeout(() => {
      setItems((prev) => prev.filter((it) => it.phase !== 'exiting'));
    }, EXIT_MS);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(timer);
    };
  }, [category]);

  /* ---- stable global render order (never reorders between categories) ---- */
  const sorted = [...items].sort((a, b) => orderIndexOf(a.id) - orderIndexOf(b.id));
  posRef.current = new Map(sorted.map((it) => [it.id, { x: it.x, y: it.y, size: it.size }]));

  /* ---- cursor proximity: lean toward the pointer, capped + soft glow ---- */
  useEffect(() => {
    const layer = layerRef.current;
    const stage = layer?.closest('.hero__stage');
    if (!layer || !stage) return undefined;

    let raf = 0;
    let running = false;
    const pointer = { x: 0, y: 0, active: false }; // stage coordinates

    const tick = () => {
      iconEls.current.forEach(({ body }, id) => {
        const pos = posRef.current.get(id);
        if (!pos) return;

        let lx = 0;
        let ly = 0;
        let g = 0;

        if (pointer.active) {
          const dx = pointer.x - pos.x;
          const dy = pointer.y - pos.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const reach = 170;
          if (dist < reach) {
            const f = 1 - dist / reach;
            const lean = Math.min(pos.size * 0.05, 14) * f; // scales with icon size
            lx = (dx / dist) * lean;
            ly = (dy / dist) * lean;
            g = f;
          }
        }

        body.style.setProperty('--lx', `${lx.toFixed(2)}px`);
        body.style.setProperty('--ly', `${ly.toFixed(2)}px`);
        body.style.setProperty('--g', g.toFixed(3));
      });

      if (pointer.active) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false; // reset pass finished
      }
    };

    const move = (stageX, stageY) => {
      pointer.x = stageX;
      pointer.y = stageY;
      pointer.active = true;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const leave = () => {
      pointer.active = false; // next frame runs one reset pass, then stops
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e) => {
      const r = layer.getBoundingClientRect();
      // undo the artboard scale so layout coordinates match the icon slots
      const k = layer.offsetWidth ? r.width / layer.offsetWidth : 1;
      move((e.clientX - r.left) / k, (e.clientY - r.top) / k);
    };

    // the iframe bridge (pointer events inside the terminal) reuses these
    pointerApi.current = { move, leave };

    stage.addEventListener('mousemove', onMove);
    stage.addEventListener('mouseleave', leave);

    return () => {
      pointerApi.current = null;
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="tech-icons" ref={layerRef}>
      {sorted.map((item, i) => {
        const tech = TECHS[item.id];
        if (!tech) return null;
        const size = item.size;
        const floatDuration = (5.4 + (i % 5) * 0.65).toFixed(2);
        const floatDelay = -(i * 0.77).toFixed(2);

        return (
          <span
            key={item.id}
            className="tech-icon"
            role="img"
            aria-label={tech.label}
            tabIndex={0}
            data-phase={item.phase}
            // labels near the bottom flip above so they never get clipped
            data-tip={item.y + size / 2 > 1895 ? 'top' : 'bottom'}
            style={{
              '--x': `${item.x}px`,
              '--y': `${item.y}px`,
              '--size': `${size}px`,
              '--ox': `${item.x < STAGE_CENTER_X ? -1 : 1}${Math.max(
                16,
                Math.round(size * 0.12)
              )}px`,
              '--stagger': `${item.stagger}ms`,
              '--c': tech.glow,
              '--fa': `${(size * 0.03).toFixed(1)}px`,
            }}
            ref={(el) => {
              if (el) {
                iconEls.current.set(item.id, {
                  btn: el,
                  body: el.querySelector('.tech-icon__body'),
                });
              } else {
                iconEls.current.delete(item.id);
              }
            }}
          >
            <span
              className="tech-icon__float"
              style={{ '--dur': `${floatDuration}s`, '--fdel': `${floatDelay}s` }}
            >
              <span className="tech-icon__body">
                <img src={tech.img} alt="" draggable={false} />
                <span className="tech-icon__label" aria-hidden="true">
                  {tech.label}
                </span>
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}
