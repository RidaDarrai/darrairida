import { useEffect, useRef } from 'react';

import study1 from '../../assets/study1.jpg';
import study2 from '../../assets/study2.jpg';
import study3 from '../../assets/study3.jpg';
import './SlicePortrait.css';

// Three aligned studies: baked onto the same 5x6 grid so any cell of any
// study drops into any other and the face still reads as one.
const PAINTINGS = [
  { src: study1, num: '1' },
  { src: study2, num: '2' },
  { src: study3, num: '3' }
];
const NP = PAINTINGS.length;
const COLS = 5;
const ROWS = 6;
const VOID = -1;
const BLUE = 10;
const GESSO = 11;
const PHOTO_ZOOM = 1.1; // portfolio images scaled 10% inside the mosaic
const FLIP_DUR = 0.36;

// '.' void, 'g' gesso, 'b' cobalt, 'B' base study, '1'/'2' = base + n (aligned cell)
const LAYOUTS = [
  ['..BBg', '.BBBB', 'b1BB.', '.BB2B', '.BBBB', 'g.BBb'],
  ['.gBB.', '.BBBb', '.B1BB', 'bBBB.', '.2BBB', '..BBg'],
  ['..BB.', 'gBBBB', '.BB1B', '.B2Bb', 'bBBB.', '.gBBB']
];

function hash(n) {
  let x = Math.imul((n | 0) ^ 0x2c1b3c6d, 0x297a2d39);
  x ^= x >>> 15;
  x = Math.imul(x, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function valueNoise(size, cell, seed) {
  const g = Math.ceil(size / cell);
  const pts = new Float32Array(g * g);
  for (let i = 0; i < pts.length; i++) pts[i] = hash(seed * 7919 + i) * 2 - 1;
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const fy = y / cell;
    const iy = Math.floor(fy);
    const ty = fy - iy;
    const sy = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < size; x++) {
      const fx = x / cell;
      const ix = Math.floor(fx);
      const tx = fx - ix;
      const sx = tx * tx * (3 - 2 * tx);
      const a = pts[(iy % g) * g + (ix % g)];
      const b = pts[(iy % g) * g + ((ix + 1) % g)];
      const c = pts[((iy + 1) % g) * g + (ix % g)];
      const d = pts[((iy + 1) % g) * g + ((ix + 1) % g)];
      out[y * size + x] = a + (b - a) * sx + (c + (d - c) * sx - (a + (b - a) * sx)) * sy;
    }
  }
  return out;
}

function materialCanvas(size, base, fine, mottle, seed, weave, mid = 0) {
  const cv = document.createElement('canvas');
  cv.width = size;
  cv.height = size;
  const g = cv.getContext('2d');
  const id = g.createImageData(size, size);
  const m1 = valueNoise(size, 64, seed);
  const m2 = valueNoise(size, 16, seed + 1);
  const m3 = mid ? valueNoise(size, 4, seed + 2) : null;
  let s = ((seed * 2654435761) >>> 0);
  for (let i = 0, p = 0; i < size * size; i++, p += 4) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const u1 = s / 4294967296;
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const u2 = s / 4294967296;
    let n = (u1 + u2 - 1) * 2 * fine + m1[i] * mottle + m2[i] * mottle * 0.45 + (m3 ? m3[i] * mid : 0);
    if (weave) {
      const x = i % size;
      const y = (i / size) | 0;
      n += (Math.sin(x * 1.21) * Math.sin(y * 1.21) * 0.5 + Math.sin(x * 0.61 + y * 0.07) * 0.5) * weave;
    }
    if (u1 > 0.9985) n += fine * 2.4;
    id.data[p] = clamp(base[0] + n, 0, 255);
    id.data[p + 1] = clamp(base[1] + n, 0, 255);
    id.data[p + 2] = clamp(base[2] + n * 1.02, 0, 255);
    id.data[p + 3] = 255;
  }
  g.putImageData(id, 0, 0);
  return cv;
}

function easeOutCubic(p) {
  return 1 - Math.pow(1 - p, 3);
}

export default function SlicePortrait({ className = '', respectReducedMotion = true }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const reduceRef = useRef(respectReducedMotion);
  reduceRef.current = respectReducedMotion;

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let W = 0;
    let H = 0;
    let DPR = 1;
    let loaded = 0;
    let grainPattern = null;
    let frameGrain = null;
    const accentTex = {};

    const imgs = PAINTINGS.map(p => {
      const im = new Image();
      im.onload = () => {
        loaded++;
      };
      im.onerror = () => {
        loaded++;
      };
      im.src = p.src;
      return im;
    });

    Promise.all([
      '700 16px "Inter"',
      '900 96px "Inter"',
      '400 90px "Cormorant Garamond"',
      '500 12px "JetBrains Mono"',
      '600 12px "JetBrains Mono"'
    ].map(f => document.fonts.load(f).catch(() => null)));

    function buildMaterials() {
      frameGrain = ctx.createPattern(materialCanvas(512, [240, 236, 227], 4.5, 3.0, 11, 0, 2.5), 'repeat');
      frameGrain.setTransform(new DOMMatrix().scaleSelf(1 / DPR, 1 / DPR));
      grainPattern = ctx.createPattern(materialCanvas(512, [20, 19, 20], 6.0, 3.0, 17, 0, 5.0), 'repeat');
      grainPattern.setTransform(new DOMMatrix().scaleSelf(1 / DPR, 1 / DPR));
      accentTex[BLUE] = materialCanvas(720, [33, 70, 138], 5.5, 4.5, 23, 0);
      accentTex[GESSO] = materialCanvas(720, [205, 188, 168], 5.0, 4.0, 37, 1.6);
    }

    // ---------- Tile state ----------
    const tiles = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        tiles.push({ r, c, idx: r * COLS + c, cur: VOID, flip: null, busy: -1e9, n: 0 });
      }
    }
    let base = 0;
    let simT = 0;
    let autoAcc = 0;
    let lastCell = -1;
    let label = { from: 0, to: 0, t0: -1e9 };
    let cascadeT = -1e9;

    function layoutCell(b, r, c) {
      const ch = LAYOUTS[b % LAYOUTS.length][r][c];
      if (ch === '.') return VOID;
      if (ch === 'g') return GESSO;
      if (ch === 'b') return BLUE;
      if (ch === 'B') return b;
      return (b + Number(ch)) % NP;
    }

    function resetSim() {
      base = 0;
      simT = 0;
      autoAcc = 0;
      lastCell = -1;
      label = { from: 0, to: 0, t0: -1e9 };
      cascadeT = -1e9;
      for (const t of tiles) {
        t.cur = layoutCell(0, t.r, t.c);
        t.flip = null;
        t.busy = -1e9;
        t.n = 0;
      }
    }

    const isEdge = t => t.r === 0 || t.r === ROWS - 1 || t.c === 0 || t.c === COLS - 1;
    const shown = t => (t.flip ? t.flip.to : t.cur);

    function scheduleFlip(t, to, t0, axis, dir) {
      const from = shown(t);
      if (t.flip && t0 < t.flip.t0 + FLIP_DUR) t0 = t.flip.t0 + FLIP_DUR * 0.92;
      if (t.flip) t.cur = t.flip.to;
      t.flip = { from, to, t0, axis, dir };
      t.busy = t0 + FLIP_DUR * 0.85;
      t.n++;
    }

    // mean luminance of every cell of every study (measured once from the decoded images)
    let cellLuma = null;
    function measureCells() {
      const cw = 10;
      const cv = document.createElement('canvas');
      cv.width = COLS * cw;
      cv.height = ROWS * cw;
      const g = cv.getContext('2d', { willReadFrequently: true });
      cellLuma = imgs.map(im => {
        g.drawImage(im, 0, 0, cv.width, cv.height);
        const d = g.getImageData(0, 0, cv.width, cv.height).data;
        const out = new Float32Array(COLS * ROWS);
        for (let y = 0; y < cv.height; y++) {
          for (let x = 0; x < cv.width; x++) {
            const i = (y * cv.width + x) * 4;
            out[Math.floor(y / cw) * COLS + Math.floor(x / cw)] +=
              (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255 / (cw * cw);
          }
        }
        return out;
      });
    }

    function pickNext(t, salt) {
      const cur = shown(t);
      const h = hash(t.idx * 131 + t.n * 977 + salt);
      if (cur !== base && cur !== VOID && h < 0.2) return base;
      if (isEdge(t) && h > 0.88) return cur === BLUE ? GESSO : BLUE;
      if (!cellLuma) measureCells();
      const floor = Math.max(0.15, 0.62 * cellLuma[base][t.idx]);
      const cands = [];
      for (let k = 1; k < NP; k++) {
        const p = (base + k) % NP;
        if (p !== cur && cellLuma[p][t.idx] >= floor) cands.push(p);
      }
      if (!cands.length) {
        for (let k = 1; k < NP; k++) {
          const p = (base + k) % NP;
          if (p !== cur) cands.push(p);
        }
      }
      return cands[Math.floor(hash(t.idx * 17 + t.n * 29 + salt * 3) * cands.length)];
    }

    function flipAxisFor(t, salt) {
      const h = hash(t.idx * 59 + t.n * 13 + salt);
      return { axis: h < 0.5 ? 'x' : 'y', dir: hash(t.idx * 3 + t.n * 71 + salt) < 0.5 ? -1 : 1 };
    }

    function hoverFlip(t, salt) {
      const a = flipAxisFor(t, salt);
      scheduleFlip(t, pickNext(t, salt), simT, a.axis, a.dir);
    }

    // Click: the whole mosaic flips to the next study in a ripple from the clicked cell.
    function cascade(cr, cc) {
      base = (base + 1) % NP;
      label = { from: label.to, to: base, t0: simT + 0.06 };
      cascadeT = simT;
      for (const t of tiles) {
        const dr = t.r - cr;
        const dc = t.c - cc;
        const d = Math.hypot(dr, dc);
        const to = layoutCell(base, t.r, t.c);
        if (to === VOID && shown(t) === VOID) continue;
        const delay = d * 0.052 + hash(t.idx * 7 + base * 101) * 0.02;
        const horiz = Math.abs(dc) >= Math.abs(dr);
        const axis = horiz ? 'x' : 'y';
        const dir = (horiz ? Math.sign(dc) : Math.sign(dr)) || 1;
        scheduleFlip(t, to, simT + delay, axis, dir);
        t.busy = simT + delay + FLIP_DUR;
      }
      lastCell = -1;
    }

    function step(dt, cur) {
      simT += dt;
      for (const t of tiles) {
        if (t.flip && simT >= t.flip.t0 + FLIP_DUR) {
          t.cur = t.flip.to;
          t.flip = null;
        }
      }
      const L = getLayout();
      let cell = -1;
      if (cur && cur.active) {
        const col = Math.floor((cur.x - L.gx) / L.cell);
        const row = Math.floor((cur.y - L.gy) / L.cell);
        if (col >= 0 && col < COLS && row >= 0 && row < ROWS) cell = row * COLS + col;
      }
      if (cell >= 0 && cell !== lastCell) {
        const t = tiles[cell];
        if (simT >= t.busy) {
          hoverFlip(t, Math.round(simT * 60));
          const hn = hash(cell * 41 + t.n * 7);
          if (hn < 0.34) {
            const nb = tiles[t.r * COLS + clamp(t.c + (hn < 0.17 ? -1 : 1), 0, COLS - 1)];
            if (nb !== t && simT >= nb.busy && shown(nb) !== VOID) {
              const a = flipAxisFor(nb, cell);
              scheduleFlip(nb, pickNext(nb, cell * 5 + 1), simT + 0.07, a.axis, a.dir);
            }
          }
        }
        lastCell = cell;
      } else if (cell < 0) {
        lastCell = -1;
      }
      // slow idle shimmer (disabled when reduced motion is respected)
      if (reduceRef.current) return;
      autoAcc += dt;
      if (autoAcc >= 0.7) {
        autoAcc -= 0.7;
        if (simT < cascadeT + 0.9) return;
        const k = Math.round(simT * 10);
        for (let tries = 0; tries < 6; tries++) {
          const t = tiles[(1 + Math.floor(hash(k * 13 + tries) * 4)) * COLS + 1 + Math.floor(hash(k * 29 + tries) * 3)];
          if (t.idx !== cell && simT >= t.busy && !t.flip) {
            hoverFlip(t, k * 3 + tries);
            break;
          }
        }
      }
    }

    // ---------- Layout (vertical composition: title band, mosaic, footer band) ----------
    function snap(v) {
      return Math.round(v * DPR) / DPR;
    }

    function getLayout() {
      const margin = Math.round(Math.min(W, H) * 0.026);
      const toothR = Math.max(3.6, Math.min(W, H) * 0.0054);
      const border = Math.round(toothR * 2.1);
      const ix = margin + border;
      const iy = margin + border;
      const iw = W - (margin + border) * 2;
      const ih = H - (margin + border) * 2;
      const padY = Math.round(ih * 0.052);
      const small = Math.round(Math.max(12, W * 0.024));
      const mono = Math.round(Math.max(10, W * 0.014));
      const bigSz = Math.round(Math.min(W * 0.09, 96));
      const topBand = padY * 2 + Math.round(small * 1.6) + Math.round(bigSz * 1.06) + Math.round(small * 1.5);
      const botBand = padY + Math.round(ih * 0.046) + Math.round(mono * 3.6);
      const free = Math.max(80, ih - topBand - botBand);
      const cell = Math.min(free / ROWS, iw / COLS);
      const gw = cell * COLS;
      const gh = cell * ROWS;
      const gx = ix + (iw - gw) / 2;
      const gy = iy + topBand + (free - gh) / 2;
      return { margin, toothR, border, ix, iy, iw, ih, padY, small, mono, bigSz, cell, gx, gy, gw, gh };
    }

    // ---------- Drawing ----------
    function drawBackdrop(L) {
      ctx.clearRect(0, 0, W, H);
      const x0 = L.margin;
      const y0 = L.margin;
      const sw = W - L.margin * 2;
      const sh = H - L.margin * 2;
      // cream paper frame
      ctx.fillStyle = '#F2EFE8';
      ctx.fillRect(x0, y0, sw, sh);
      // punch the stamp perforations and the inner window so the hero shows through
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      const step = L.toothR * 3.05;
      ctx.beginPath();
      const nx = Math.max(16, Math.round(sw / step));
      const dx = sw / nx;
      for (let i = 0; i <= nx; i++) {
        const px = x0 + i * dx;
        ctx.moveTo(px + L.toothR, y0);
        ctx.arc(px, y0, L.toothR, 0, Math.PI * 2);
        ctx.moveTo(px + L.toothR, y0 + sh);
        ctx.arc(px, y0 + sh, L.toothR, 0, Math.PI * 2);
      }
      const ny = Math.max(10, Math.round(sh / step));
      const dy = sh / ny;
      for (let j = 0; j <= ny; j++) {
        const py = y0 + j * dy;
        ctx.moveTo(x0 + L.toothR, py);
        ctx.arc(x0, py, L.toothR, 0, Math.PI * 2);
        ctx.moveTo(x0 + sw + L.toothR, py);
        ctx.arc(x0 + sw, py, L.toothR, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.fillRect(L.ix, L.iy, L.iw, L.ih);
      ctx.restore();
      // paper texture, frame only
      if (frameGrain) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = frameGrain;
        ctx.fillRect(0, 0, W, H);
        ctx.restore();
      }
      // translucent dark field: keeps tiles readable, lets the beam glow through
      ctx.fillStyle = 'rgba(8, 8, 10, 0.55)';
      ctx.fillRect(L.ix, L.iy, L.iw, L.ih);
      if (grainPattern) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(L.ix, L.iy, L.iw, L.ih);
        ctx.clip();
        ctx.globalAlpha = 0.18;
        ctx.fillStyle = grainPattern;
        ctx.fillRect(L.ix, L.iy, L.iw, L.ih);
        ctx.restore();
      }
    }

    function sourceFor(content, r, c, cellDev) {
      if (content === BLUE || content === GESSO) {
        const tex = accentTex[content];
        const s = Math.min(tex.width, Math.max(32, Math.round(cellDev)));
        const room = tex.width - s;
        return {
          img: tex,
          sx: Math.floor(hash(r * 7 + c * 13 + content) * room),
          sy: Math.floor(hash(r * 17 + c * 5 + content) * room),
          sw: s,
          sh: s
        };
      }
      const im = imgs[content];
      if (!im || !im.naturalWidth) return null;
      // Portfolio photos scaled 10% (PHOTO_ZOOM): sample the study through a
      // zoom about the image centre. Because it is one global transform shared
      // by all three studies, neighbouring tiles still line up edge-to-edge
      // and the face stays continuous across cells and across studies.
      const cw = im.naturalWidth / COLS;
      const ch = im.naturalHeight / ROWS;
      const sw = cw / PHOTO_ZOOM;
      const sh = ch / PHOTO_ZOOM;
      const sx = im.naturalWidth / 2 + (c * cw - im.naturalWidth / 2) / PHOTO_ZOOM;
      const sy = im.naturalHeight / 2 + (r * ch - im.naturalHeight / 2) / PHOTO_ZOOM;
      return { img: im, sx, sy, sw, sh };
    }

    // One tile, possibly mid-flip. phi = rotation away from flat (radians).
    function drawTile(content, r, c, x, y, w, h, phi, axis, dir) {
      if (content === VOID) return;
      const src = sourceFor(content, r, c, w * DPR);
      if (!src) return;
      if (Math.abs(phi) < 0.004) {
        ctx.drawImage(src.img, src.sx, src.sy, src.sw, src.sh, x, y, w, h);
        return;
      }
      const N = 16;
      const len = axis === 'x' ? w : h;
      const other = axis === 'x' ? h : w;
      const f = len * 3.0;
      const sn = Math.sin(phi) * dir;
      const cs = Math.cos(phi);
      const cx = x + w / 2;
      const cy = y + h / 2;
      const proj = u => {
        const k = f / (f + u * sn);
        return [u * cs * k, k];
      };
      for (let i = 0; i < N; i++) {
        const u0 = -len / 2 + (i * len) / N;
        const u1 = u0 + len / N;
        const [p0, k0] = proj(u0);
        const [p1, k1] = proj(u1);
        const k = (k0 + k1) / 2;
        const ext = other * k;
        const a = Math.min(p0, p1);
        const span = Math.abs(p1 - p0) + 0.35;
        if (axis === 'x') {
          ctx.drawImage(src.img, src.sx + (i * src.sw) / N, src.sy, src.sw / N, src.sh, cx + a, cy - ext / 2, span, ext);
        } else {
          ctx.drawImage(src.img, src.sx, src.sy + (i * src.sh) / N, src.sw, src.sh / N, cx - ext / 2, cy + a, ext, span);
        }
      }
      // the card darkens as it turns away from the light
      const shade = Math.min(0.62, Math.abs(Math.sin(phi)) * 0.62);
      const [e0, ka] = proj(-len / 2);
      const [e1, kb] = proj(len / 2);
      ctx.fillStyle = `rgba(6,6,8,${shade.toFixed(3)})`;
      ctx.beginPath();
      if (axis === 'x') {
        ctx.moveTo(cx + e0, cy - (h * ka) / 2);
        ctx.lineTo(cx + e1, cy - (h * kb) / 2);
        ctx.lineTo(cx + e1, cy + (h * kb) / 2);
        ctx.lineTo(cx + e0, cy + (h * ka) / 2);
      } else {
        ctx.moveTo(cx - (w * ka) / 2, cy + e0);
        ctx.lineTo(cx - (w * kb) / 2, cy + e1);
        ctx.lineTo(cx + (w * kb) / 2, cy + e1);
        ctx.lineTo(cx + (w * ka) / 2, cy + e0);
      }
      ctx.closePath();
      ctx.fill();
    }

    // snappy turn with a few degrees of settle (soft back-ease)
    function flipAngle(p) {
      const c1 = 0.55;
      const c3 = c1 + 1;
      const q = p - 1;
      return Math.PI * (1 + c3 * q * q * q + c1 * q * q);
    }

    function drawMosaic(L) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(L.ix, L.iy, L.iw, L.ih);
      ctx.clip();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const xs = [];
      const ys = [];
      for (let c = 0; c <= COLS; c++) xs.push(snap(L.gx + c * L.cell));
      for (let r = 0; r <= ROWS; r++) ys.push(snap(L.gy + r * L.cell));
      const turning = [];
      for (const t of tiles) {
        const x = xs[t.c];
        const y = ys[t.r];
        const w = xs[t.c + 1] - x;
        const h = ys[t.r + 1] - y;
        const f = t.flip;
        if (!f || simT < f.t0) {
          drawTile(f ? f.from : t.cur, t.r, t.c, x, y, w, h, 0);
          continue;
        }
        const p = clamp((simT - f.t0) / FLIP_DUR, 0, 1);
        if (p >= 1) {
          drawTile(f.to, t.r, t.c, x, y, w, h, 0);
          continue;
        }
        turning.push([t, x, y, w, h, p]);
      }
      for (const [t, x, y, w, h, p] of turning) {
        const f = t.flip;
        const th = flipAngle(p);
        if (th < Math.PI / 2) drawTile(f.from, t.r, t.c, x, y, w, h, th, f.axis, f.dir);
        else drawTile(f.to, t.r, t.c, x, y, w, h, Math.PI - th, f.axis, -f.dir);
      }
      ctx.restore();
    }

    function fitFont(text, weight, family, size, maxWidth) {
      let s = Math.max(10, size);
      ctx.font = `${weight} ${s}px ${family}`;
      const w = ctx.measureText(text).width;
      if (w > maxWidth && w > 0) {
        s = Math.max(10, Math.floor((s * maxWidth) / w));
        ctx.font = `${weight} ${s}px ${family}`;
      }
      return s;
    }

    function drawText(L) {
      const padX = L.ix + Math.round(L.iw * 0.036);
      const padY = L.iy + Math.round(L.ih * 0.052);
      const footY = L.iy + L.ih - Math.round(L.ih * 0.046);
      const right = L.ix + L.iw - Math.round(L.iw * 0.036);
      const { small, mono, bigSz } = L;
      const numSz = Math.round(Math.min(W * 0.11, 90));

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      // brand
      ctx.fillStyle = 'rgba(246, 244, 238, 0.88)';
      ctx.font = `700 ${small}px "Inter", sans-serif`;
      ctx.fillText('DARRAI RIDA.', padX, padY);

      // big title, fitted to the space left of the number
      const titleY = padY + Math.round(small * 1.6);
      const titleSz = fitFont('PORTRAIT', 900, '"Inter", sans-serif', bigSz, Math.max(140, L.gx - padX - numSz * 1.4));
      ctx.fillStyle = '#F7F5F0';
      ctx.fillText('PORTRAIT', padX - 3, titleY);

      ctx.fillStyle = 'rgba(246, 244, 238, 0.88)';
      ctx.font = `700 ${small}px "Inter", sans-serif`;
      ctx.fillText('IN SLICES.', padX, titleY + Math.round(titleSz * 1.06));

      // footers
      ctx.font = `600 ${Math.round(Math.max(11, W * 0.013))}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(246, 244, 238, 0.86)';
      ctx.fillText('THREE STUDIES, ONE FACE.', padX, footY - Math.round(mono * 1.9));
      ctx.font = `500 ${mono}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(246, 244, 238, 0.46)';
      ctx.fillText('HOVER A TILE · CLICK TO TURN THE PAGE', padX, footY);

      // study number (rolls on change), top right
      const p = clamp((simT - label.t0) / 0.42, 0, 1);
      const e = easeOutCubic(p);
      const ny = padY - 8;
      ctx.save();
      ctx.beginPath();
      ctx.rect(right - numSz * 1.3, ny - 4, numSz * 1.3 + 4, numSz * 1.04 + 8);
      ctx.clip();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.font = `400 ${numSz}px "Cormorant Garamond", Georgia, serif`;
      if (p < 1) {
        ctx.fillStyle = `rgba(247, 245, 240, ${Math.pow(1 - e, 3).toFixed(3)})`;
        ctx.fillText(PAINTINGS[label.from].num, right, ny - e * numSz * 0.9);
      }
      ctx.fillStyle = `rgba(247, 245, 240, ${e.toFixed(3)})`;
      ctx.fillText(PAINTINGS[label.to].num, right, ny + (1 - e) * numSz * 0.9);
      ctx.restore();

      // label under the number
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.font = `500 ${mono}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(246, 244, 238, 0.56)';
      ctx.fillText('PORTRAITS', right, ny + numSz * 0.98);

      // rolling caption, bottom right
      const capH = mono * 1.6;
      const capBase = footY;
      ctx.save();
      ctx.beginPath();
      ctx.rect(right - 170, capBase - capH - 4, 174, capH * 2 + 8);
      ctx.clip();
      const drawCap = (i, dy, a) => {
        ctx.fillStyle = `rgba(246, 244, 238, ${(0.9 * a).toFixed(3)})`;
        ctx.font = `600 ${mono}px "JetBrains Mono", monospace`;
        ctx.fillText(`STUDY NO. ${PAINTINGS[i].num}`, right, capBase + dy);
      };
      if (p < 1) drawCap(label.from, -e * capH, Math.pow(1 - e, 3));
      drawCap(label.to, (1 - e) * capH, e);
      ctx.restore();
      ctx.textAlign = 'left';
    }

    function render() {
      const L = getLayout();
      drawBackdrop(L);
      drawMosaic(L);
      drawText(L);
    }

    // ---------- Sizing ----------
    function resize() {
      const w = Math.max(1, root.clientWidth);
      const h = Math.max(1, root.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const first = !frameGrain;
      const dprChanged = dpr !== DPR;
      W = w;
      H = h;
      DPR = dpr;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (first || dprChanged) buildMaterials();
      render();
    }

    // ---------- Interaction ----------
    let mouse = null;
    const onPointerMove = e => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouse = { x, y, active: true };
      const L = getLayout();
      const over = x >= L.gx && x < L.gx + L.gw && y >= L.gy && y < L.gy + L.gh;
      root.classList.toggle('over', over);
    };
    const onPointerOut = () => {
      mouse = null;
      root.classList.remove('over');
    };
    const onClick = e => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const L = getLayout();
      if (x < L.gx || x >= L.gx + L.gw || y < L.gy || y >= L.gy + L.gh) return;
      const r = clamp(Math.floor((y - L.gy) / L.cell), 0, ROWS - 1);
      const c = clamp(Math.floor((x - L.gx) / L.cell), 0, COLS - 1);
      cascade(r, c);
    };

    // ---------- Loop ----------
    let raf = 0;
    let last = 0;
    let visible = true;

    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden || loaded < NP) {
        last = 0;
        return;
      }
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      step(dt, mouse);
      render();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const intersection = new IntersectionObserver(
      entries => {
        visible = entries.some(entry => entry.isIntersecting);
        if (visible) last = 0;
      },
      { rootMargin: '80px' }
    );
    intersection.observe(root);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerOut);
    canvas.addEventListener('click', onClick);

    resetSim();
    resize();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerOut);
      canvas.removeEventListener('click', onClick);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, []);

  return (
    <div ref={rootRef} className={`slice-portrait${className ? ` ${className}` : ''}`}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive portrait mosaic — hover a tile to flip it, click to turn the page"
      />
    </div>
  );
}



