// Decoration catalog: every unboxable item and its SVG renderer.
// Renderers draw around a local origin:
//   hanging items  -> centre of the ornament
//   toppers        -> tip of the tree
//   presents       -> bottom centre (floor contact)
//   garlands       -> absolute points supplied by the caller

export const MULTI = 'multi';
export const RAINBOW = ['#ff4d5e', '#ffc93c', '#3ddc84', '#4da3ff', '#c77dff', '#ff8c42'];

export const COLORS = [
  { name: 'Red', hex: '#d62839' },
  { name: 'Cranberry', hex: '#8f1d2c' },
  { name: 'Orange', hex: '#f08a24' },
  { name: 'Gold', hex: '#e8b931' },
  { name: 'Green', hex: '#2e9e55' },
  { name: 'Teal', hex: '#1a9c9c' },
  { name: 'Ice', hex: '#8fd6f5' },
  { name: 'Blue', hex: '#2f6fdc' },
  { name: 'Navy', hex: '#24407a' },
  { name: 'Purple', hex: '#8e4bc4' },
  { name: 'Pink', hex: '#ff6fa8' },
  { name: 'White', hex: '#f4f6fa' },
  { name: 'Silver', hex: '#b8c2cc' },
  { name: 'Copper', hex: '#c06a35' },
];

// scenes: rooms whose tray shows it; layer: draw layer (defaults to id);
// kind 'garland' | 'runner': drawn along a path / down the steps in world coordinates;
// slot: one per scene at a fixed spot, swapped by tapping a tile (with `slotVerb` for the toast);
// previewArt: drawn behind the category's tray previews; iconView: tab icon crop (defaults to `view`).
export const CATEGORIES = [
  { id: 'ornaments', scenes: ['tree'], name: 'Ornaments', short: 'Baubles', icon: 'ball', view: '-26 -32 52 60', tape: '#d62839' },
  { id: 'decor', scenes: ['tree'], layer: 'ornaments', name: 'Decorations', short: 'Decor', icon: 'candycane', view: '-26 -30 52 56', tape: '#2e9e55' },
  { id: 'birds', scenes: ['tree'], layer: 'ornaments', name: 'Birds & Owls', short: 'Birds', icon: 'cardinal', view: '-26 -30 52 56', tape: '#c06a35' },
  { id: 'garlands', scenes: ['tree'], kind: 'garland', name: 'Garlands', short: 'Garlands', icon: 'lights', view: '-32 -20 64 40', tape: '#e8b931' },
  { id: 'toppers', scenes: ['tree'], slot: true, slotVerb: 'crowns the tree!', scale: 1.25, name: 'Toppers', short: 'Toppers', icon: 'top-star', view: '-42 -76 84 84', tape: '#2f6fdc' },
  { id: 'stockings', scenes: ['mantel'], name: 'Stockings', short: 'Stockings', icon: 'stocking', view: '-22 -12 66 82', tape: '#d62839' },
  { id: 'runners', scenes: ['stairs'], kind: 'runner', slot: true, slotVerb: 'rolls down the stairs!', name: 'Stair Runners', short: 'Runners', icon: 'runner', view: '-32 -30 64 60', tape: '#8f1d2c' },
  { id: 'newel', scenes: ['stairs'], slot: true, slotVerb: 'tops the newel post!', name: 'Newel Toppers', short: 'Newel', icon: 'newelbow', view: '-32 -48 64 92', tape: '#c06a35' },
  { id: 'figures', scenes: ['mantel', 'stairs', 'kitchen', 'dining', 'photo', 'powder', 'landing', 'bedroom', 'closet', 'booknook', 'kidsroom', 'craftroom', 'study', 'catroom', 'kidsbath', 'attic'], name: 'Figurines', short: 'Figures', icon: 'nutcracker', view: '-36 -82 72 88', tape: '#24407a' },
  { id: 'wreaths', scenes: ['mantel'], name: 'Wreaths', short: 'Wreaths', icon: 'wreath', view: '-62 -68 124 130', tape: '#2e9e55' },
  { id: 'mgarlands', scenes: ['mantel', 'stairs', 'kitchen', 'powder', 'closet'], kind: 'garland', name: 'Swag Garlands', short: 'Garlands', icon: 'pine', view: '-32 -20 64 40', tape: '#e8b931' },
  { id: 'accents', scenes: ['mantel', 'stairs', 'kitchen', 'dining', 'photo', 'powder', 'landing', 'bedroom', 'closet', 'booknook', 'kidsroom', 'craftroom', 'study', 'catroom', 'kidsbath', 'attic'], name: 'Accents', short: 'Accents', icon: 'poinsettia', view: '-30 -30 60 60', tape: '#8e4bc4' },
  { id: 'presents', scenes: ['tree', 'mantel', 'stairs', 'photo', 'landing', 'kidsroom', 'craftroom', 'catroom', 'attic'], name: 'Presents', short: 'Presents', icon: 'cube', view: '-50 -90 100 96', tape: '#8e4bc4' },
];

/** Scale a #rrggbb colour's channels by k (below 1 darker, above 1 lighter); unlike `shade`, wood stays warm as it lightens. */
export function tone(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s) => Math.min(255, Math.round(((n >> s) & 255) * k));
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}

/** Mix a #rrggbb colour toward white (amt > 0) or black (amt < 0). */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const target = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  const ch = (s) => Math.round(((n >> s) & 255) + (target - ((n >> s) & 255)) * p);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}

const r1 = (n) => Math.round(n * 10) / 10;
export const pathOf = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
const every = (pts, step) => pts.filter((_, i) => i % step === 0);

export function starPoints(R, r, n = 5) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 ? r : R;
    const a = (-90 + (i * 180) / n) * (Math.PI / 180);
    pts.push(`${r1(Math.cos(a) * rad)},${r1(Math.sin(a) * rad)}`);
  }
  return pts.join(' ');
}

export const GOLD = '#d8b74a';
const HOOK = (y) =>
  `<path d="M0 ${y}v-5" stroke="${GOLD}" stroke-width="1.2"/><circle cy="${y - 7.5}" r="2.5" fill="none" stroke="${GOLD}" stroke-width="1.2"/>`;
const CAP = (y, w) =>
  `<rect x="${-w / 2}" y="${y}" width="${w}" height="5" rx="1.2" fill="${GOLD}"/><rect x="${-w / 2}" y="${y + 1}" width="${w}" height="1.2" fill="#f6e3a1"/>`;
const gloss = (tag, attrs) => `<${tag} ${attrs} fill="url(#shade)"/><${tag} ${attrs} fill="url(#shine)"/>`;

const HIT_HANG = '<ellipse rx="20" ry="25" fill="transparent"/>';
const HIT_TOP = '<ellipse cy="-30" rx="34" ry="42" fill="transparent"/>';
export const standHit = (w, h) => `<rect x="${-w / 2 - 6}" y="${-h - 20}" width="${w + 12}" height="${h + 26}" fill="transparent"/>`;
const HIT_STOCKING = '<rect x="-18" y="-10" width="62" height="78" fill="transparent"/>';
const HIT_WREATH = '<circle r="56" fill="transparent"/>';
const HIT_ACCENT = '<circle r="24" fill="transparent"/>';

// ---------- shared shapes ----------

export function bowShape(c) {
  const edge = shade(c, -0.35);
  return `<g fill="${c}" stroke="${edge}" stroke-width="0.8" stroke-linejoin="round">
<path d="M-1 1 L-8 16 L-4.5 14 L-2.5 17.5 L2 2Z"/>
<path d="M1 1 L8 16 L4.5 14 L2.5 17.5 L-2 2Z"/>
<path d="M0 0 C-5 -10 -17 -11 -15 -2 C-14 4 -6 3 0 0Z"/>
<path d="M0 0 C5 -10 17 -11 15 -2 C14 4 6 3 0 0Z"/>
</g><path d="M-12 -3 C-10 -6 -6 -5 -3.5 -2 M12 -3 C10 -6 6 -5 3.5 -2" stroke="${shade(c, 0.45)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<circle r="3.6" fill="${shade(c, -0.12)}" stroke="${edge}" stroke-width="0.8"/>`;
}

export function caneShape(c) {
  const d = 'M4 16 V-4 a6 6 0 0 0 -12 0';
  return `<path d="${d}" fill="none" stroke="${shade(c, -0.35)}" stroke-width="6.6" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="3 3.2"/>`;
}

const CONE_SCALES = '<path d="M-5 -8 Q0 -5 5 -8"/><path d="M-7 -2 Q-3.5 1 0 -2 Q3.5 1 7 -2"/><path d="M-7 4 Q-3.5 7 0 4 Q3.5 7 7 4"/><path d="M-5 10 Q0 13 5 10"/>';

export function coneShape(c) {
  return `<path d="${PINECONE}" fill="#7a4a25" stroke="#4e2d14" stroke-width="0.8"/>
<g fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round">${CONE_SCALES}</g>`;
}

const bellShape = (c) =>
  `<circle cy="14.5" r="3" fill="${GOLD}"/><path d="${BELL}" fill="${c}"/>${gloss('path', `d="${BELL}"`)}
<rect x="-14.5" y="10" width="29" height="3" rx="1.5" fill="${shade(c, -0.3)}"/>`;

// Perched birds face left and clip onto the branch below them.
const BIRD_CLIP = `<rect x="-2" y="8.5" width="9" height="3" rx="1" fill="${GOLD}"/><rect x="-2" y="8.5" width="9" height="1" fill="#f6e3a1"/>`;
const SONGBIRD = 'M-11 -1 C-11 -8 -4 -10 2 -8 C8 -6 10 -2 10 2 C10 6 4 8 -2 8 C-7 8 -11 5 -11 -1Z';
const ONION = 'M0 -16 C3 -10 13 -6 13 4 C13 11 7 15 0 15 C-7 15 -13 11 -13 4 C-13 -6 -3 -10 0 -16Z';
const MOTTLE = [[-5, -6, 3, 1.6, 30], [6, -3, 2.4, 1.4, -20], [-2, 7, 3.4, 1.8, 10], [7, 7, 2, 1.2, 40], [-8, 3, 1.6, 1, 0], [2, -10, 2.2, 1.1, -10]];
const OWL_SPECKS = [[-5, 4], [-2, 7], [2, 5], [5, 8], [-6, 9], [0, 10], [6, 2], [-3, 1]];

export function bulbs(pts, c, step) {
  return every(pts, step)
    .map(([x, y], i) => {
      const col = c === MULTI ? RAINBOW[i % RAINBOW.length] : c;
      const delay = `animation-delay:-${((i * 0.53) % 1.8).toFixed(2)}s`;
      return `<g transform="translate(${r1(x)} ${r1(y)})"><circle cy="5.5" r="7.5" fill="${col}" class="glow" style="${delay}"/>
<rect x="-1.6" y="-1" width="3.2" height="3" fill="#2b3a2e"/><ellipse cy="5.5" rx="2.6" ry="4" fill="${col}" class="bulb" style="${delay}"/></g>`;
    })
    .join('');
}

export function snowflakeShape(c, sw = 2) {
  let arms = '';
  for (let i = 0; i < 6; i++) {
    arms += `<path transform="rotate(${i * 60})" d="M0 0V-14M0 -8L-4 -12M0 -8L4 -12M0 -3.5L-3 -6.5M0 -3.5L3 -6.5"/>`;
  }
  return `<g stroke="${shade(c, -0.4)}" stroke-width="${sw + 1.6}" stroke-linecap="round" fill="none">${arms}</g>
<g stroke="${c}" stroke-width="${sw}" stroke-linecap="round" fill="none">${arms}</g><circle r="2.6" fill="${c}"/>`;
}

const GLITTER = [
  [-6, -5, 1.3], [4, -8, 1], [7, 2, 1.4], [-2, 6, 1.1], [-8, 4, 0.9], [2, -1, 0.8],
  [9, -4, 0.8], [-4, -10, 0.7], [5, 9, 0.9], [-9, -2, 0.7], [0, 11, 0.7], [10, 6, 0.6],
];
const HEART = 'M0 12 C-15 2 -14 -12 -6.5 -12 C-2.5 -12 0 -9 0 -7 C0 -9 2.5 -12 6.5 -12 C14 -12 15 2 0 12Z';
const DROP = 'M0 -16 C9 -8 12 4 0 20 C-12 4 -9 -8 0 -16Z';
const ICICLE = 'M-5 -16 C-2 -18 2 -18 5 -16 L0.8 26 L-0.8 26Z';
const BELL = 'M0 -14 C7 -14 9 -8 9 -1 C9 5 10 8 14 11 H-14 C-10 8 -9 5 -9 -1 C-9 -8 -7 -14 0 -14Z';
const PINECONE = 'M0 -14 C9 -10 11 4 0 17 C-11 4 -9 -10 0 -14Z';
const HOLLY_LEAF = 'M0 0 Q-5 -7 -18 -6 L-16 -3 L-19 -1 L-16 1 L-18 4 Q-7 5 0 0Z';
const HEARTBOX = 'M0 0 C-34 -20 -32 -54 -15 -54 C-6 -54 0 -47 0 -41 C0 -47 6 -54 15 -54 C32 -54 34 -20 0 0Z';
const STOCKING = 'M-13 10 V42 C-13 56 -4 64 8 64 H22 C30 64 34 58 34 52 C34 45 28 41 21 41 H12 V10Z';
const ELF_BOOT = 'M-13 10 V44 C-13 58 -3 64 10 63 C22 62 30 56 35 47 C37 43 41 42 42 46 C43 40 37 37 33 41 C28 46 20 48 12 47 V10Z';
const HEEL = 'M-13 44 C-13 57 -4 64 8 64 V54 C1 54 -6 51 -13 44Z';
const TOE = 'M26 41.6 C31 43.5 34 47 34 52 C34 58 30 64 22 64 H20 C26 60 28 50 26 41.6Z';
const PETAL = 'M0 0 C5 -6 5 -16 0 -22 C-5 -16 -5 -6 0 0Z';
const SKIN = '#f3c9a3';
const GREENS = ['#2e8b4a', '#3aa25c', '#1f6e3a'];
const FINIAL =
  'M0 -70 C2 -58 4 -50 5 -44 C9 -42 10 -36 6 -33 C10 -30 14 -24 13 -16 C12 -8 6 -4 3 -2 L3 4 H-3 L-3 -2 C-6 -4 -12 -8 -13 -16 C-14 -24 -10 -30 -6 -33 C-10 -36 -9 -42 -5 -44 C-4 -50 -2 -58 0 -70Z';

// ---------- presents ----------

function box(w, h, c, a, { pattern = '', cross = false, shadow = true, bow = true } = {}) {
  const x = -w / 2;
  const y = -h;
  const lid = Math.min(13, h * 0.32);
  const bandY = (y + lid - 3) / 2 - 4;
  return `${shadow ? `<ellipse rx="${w / 2 + 6}" ry="5" fill="#000" opacity=".28"/>` : ''}
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${pattern}
${cross ? `<rect x="${x}" y="${r1(bandY)}" width="${w}" height="8" fill="${a}"/>` : ''}
<rect x="-5" y="${y}" width="10" height="${h}" fill="${a}"/>
<rect x="${r1(x + w * 0.6)}" y="${y}" width="${r1(w * 0.4)}" height="${h}" fill="#000" opacity=".13"/>
<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${r1(lid)}" rx="2" fill="${shade(c, 0.12)}"/>
<rect x="${x - 3}" y="${r1(y - 5 + lid)}" width="${w + 6}" height="2" fill="#000" opacity=".15"/>
<rect x="-5" y="${y - 3}" width="10" height="${r1(lid)}" fill="${shade(a, 0.1)}"/>
${bow ? `<g transform="translate(0 ${y - 4})">${bowShape(a)}</g>` : ''}`;
}

const miniStar = (x, y, s, fill) => `<polygon transform="translate(${x} ${y})" points="${starPoints(s, s * 0.45)}" fill="${fill}"/>`;

// ---------- mantel helpers ----------

/** Deterministic noise in [0, 1) so greenery looks hand-made but never reshuffles between renders. */
function rnd(i, s = 0) {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/** Pine needle tufts radiating from each point, split over three greens. */
function tufts(points) {
  const paths = ['', '', ''];
  points.forEach(([x, y], i) => {
    for (let k = 0; k < 3; k++) {
      const a = rnd(i, k) * Math.PI * 2;
      const len = 5 + rnd(i, k + 5) * 4;
      paths[(i + k) % 3] += `M${r1(x)} ${r1(y)}l${r1(Math.cos(a) * len)} ${r1(Math.sin(a) * len)}`;
    }
  });
  return `<g fill="none" stroke-width="2.2" stroke-linecap="round">${paths.map((d, j) => `<path d="${d}" stroke="${GREENS[j]}"/>`).join('')}</g>`;
}

export const pineRope = (pts) => `<path d="${pathOf(pts)}" fill="none" stroke="#174d2b" stroke-width="11" stroke-linecap="round"/>${tufts(every(pts, 2))}`;

export const berryCluster = (x, y, c, r = 3) =>
  [[-r * 0.85, r * 0.5], [r * 0.85, r * 0.5], [0, -r * 0.8]]
    .map(([dx, dy]) => `<circle cx="${r1(x + dx)}" cy="${r1(y + dy)}" r="${r}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.5"/><circle cx="${r1(x + dx - r * 0.3)}" cy="${r1(y + dy - r * 0.35)}" r="${r1(r * 0.3)}" fill="#fff" opacity=".7"/>`)
    .join('');

const ring = (n, r, jitter = 0, phase = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = phase + (i / n) * Math.PI * 2 + (rnd(i, 1) - 0.5) * jitter * 0.3;
    const rr = r + (rnd(i, 2) - 0.5) * jitter * 10;
    return [Math.cos(a) * rr, Math.sin(a) * rr, a];
  });

const NAIL = '<path d="M0 -46 V-63" stroke="#c9a227" stroke-width="1.5"/><circle cy="-64" r="2" fill="#8a7a5a"/>';

export function wreathBase(frost = false) {
  const pts = ring(90, 40, 2);
  const frostD = frost
    ? pts.filter((_, i) => i % 2).map(([x, y], i) => `M${r1(x)} ${r1(y)}l${r1((rnd(i, 4) - 0.5) * 7)} ${r1((rnd(i, 6) - 0.5) * 7)}`).join('')
    : '';
  return `<circle r="40" fill="none" stroke="#174d2b" stroke-width="22"/>${tufts(pts)}${
    frost ? `<path d="${frostD}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>` : ''
  }`;
}

const cuffFur = (a) => `<rect x="-16" y="0" width="31" height="13" rx="4" fill="${a}"/>${Array.from(
  { length: 7 },
  (_, i) => `<circle cx="${-13.5 + i * 4.4}" cy="13" r="2.6" fill="${a}"/>`,
).join('')}<rect x="-16" y="0" width="31" height="13" rx="4" fill="none" stroke="${shade(a, -0.25)}" stroke-width="0.6"/>`;

const HOOK_BRASS = '<path d="M-1 1 V-5 Q-1 -8 2.5 -8" stroke="#c9a227" stroke-width="1.8" fill="none" stroke-linecap="round"/>';

function stocking(c, a, inner = '', { heelToe = false, cuff = cuffFur(a) } = {}) {
  return `${HOOK_BRASS}<path d="${STOCKING}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.9"/>
<g clip-path="url(#clip-stocking)">${inner}${heelToe ? `<path d="${HEEL}" fill="${a}"/><path d="${TOE}" fill="${a}"/>` : ''}</g>
<path d="${STOCKING}" fill="url(#cloth)"/>${cuff}`;
}

export function candleFlame(x, y, i = 0) {
  const delay = `animation-delay:-${(i * 0.37).toFixed(2)}s`;
  return `<circle cx="${x}" cy="${y - 5}" r="9" fill="#ffcf7a" class="halo" style="${delay}"/>
<path class="flame" style="${delay}" d="M${x} ${y}c-3 -2 -3 -6 0 -11c3 5 3 9 0 11Z" fill="#ffb02e"/>
<path class="flame" style="${delay}" d="M${x} ${y}c-1.4 -1 -1.4 -3 0 -6c1.4 3 1.4 5 0 6Z" fill="#fff3b0"/>`;
}

function lanternShape(c) {
  const edge = shade(c, -0.35);
  return `<ellipse rx="16" ry="3" fill="#000" opacity=".3"/>
<rect x="-10" y="-38" width="20" height="32" fill="#ffe7a3" opacity=".6"/>
<circle cy="-20" r="13" fill="#ffcf7a" class="halo"/>
<rect x="-3.5" y="-20" width="7" height="14" fill="#f4f6fa"/>${candleFlame(0, -21, 1)}
<g fill="${c}" stroke="${edge}" stroke-width="0.6">
<rect x="-13" y="-6" width="26" height="6" rx="1.5"/>
<rect x="-11.5" y="-38" width="3" height="32"/><rect x="8.5" y="-38" width="3" height="32"/>
<rect x="-11.5" y="-40" width="23" height="3"/>
<path d="M-14 -40 H14 L8 -48 H-8Z"/><rect x="-4" y="-52" width="8" height="4"/></g>
<circle cy="-56" r="4.5" fill="none" stroke="${c}" stroke-width="2"/>
<path d="M-6 -36 V-8" stroke="#fff" stroke-width="1.2" opacity=".5"/>`;
}

/** A runner laid over each step: `piece(x, top, width, height, i)` draws one riser's worth; brass rods hold it at each tread. */
function runner(steps, piece) {
  return steps
    .map((s, i) => {
      const rw = s.w * 0.5;
      const x = s.cx - rw / 2;
      return `${piece(r1(x), s.top, r1(rw), s.h, i)}<rect x="${r1(x - 2)}" y="${s.top + s.h - 2.5}" width="${r1(rw + 4)}" height="2.5" rx="1.2" fill="${GOLD}"/>
<rect x="${r1(x)}" y="${s.top - 1}" width="${r1(rw)}" height="3" fill="#000" opacity=".18"/>`;
    })
    .join('');
}

const runnerHit = (steps) =>
  `<path d="${steps.map((s) => `M${r1(s.cx - s.w / 4)} ${s.top - 4}h${r1(s.w / 2)}v${s.h + 4}h${r1(-s.w / 2)}Z`).join('')}" fill="transparent"/>`;

const PINEAPPLE = 'M0 -4 C-9 -5 -10 -18 -8 -24 C-6 -30 6 -30 8 -24 C10 -18 9 -5 0 -4Z';

function candle(x, w, h, c, i) {
  const top = -h;
  return `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${h}" rx="1.5" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="0.6"/>
<rect x="${r1(x + w * 0.1)}" y="${top}" width="${r1(w * 0.4)}" height="${h}" fill="#000" opacity=".1"/>
<ellipse cx="${x}" cy="${top}" rx="${w / 2}" ry="1.6" fill="${shade(c, 0.3)}"/>
<path d="M${x - w / 2} ${top}q1.5 6 3 0" fill="${shade(c, 0.2)}"/>
<path d="M${x} ${top}v-3" stroke="#333" stroke-width="0.8"/>${candleFlame(x, top - 3, i)}`;
}

function dots(w, h, c) {
  let out = '';
  for (let row = 0, y = -h + 18; y < -4; row++, y += 10) {
    for (let x = -w / 2 + (row % 2 ? 10 : 5); x < w / 2 - 3; x += 10) {
      out += `<circle cx="${x}" cy="${y}" r="2.4" fill="${shade(c, 0.45)}"/>`;
    }
  }
  return out;
}

function stripes(w, h, c) {
  let out = '';
  for (let x = -w / 2 + 3; x < w / 2 - 3; x += 12) {
    out += `<rect x="${x}" y="${-h}" width="5" height="${h}" fill="${shade(c, 0.3)}"/>`;
  }
  return out;
}

// ---------- catalog ----------

const items = [
  // Ornaments
  {
    id: 'ball', cat: 'ornaments', name: 'Classic Bauble', color: '#d62839', hit: HIT_HANG,
    draw: (c) => `${HOOK(-18)}${CAP(-18, 8)}<circle r="13" fill="${c}"/>${gloss('circle', 'r="13"')}`,
  },
  {
    id: 'striped', cat: 'ornaments', name: 'Striped Bauble', color: '#2f6fdc', hit: HIT_HANG,
    draw: (c) => `${HOOK(-18)}${CAP(-18, 8)}<circle r="13" fill="${c}"/>
<g clip-path="url(#clip-r13)" fill="${shade(c, 0.7)}"><path d="M-14 -5 L14 -9 V-4 L-14 0Z M-14 6 L14 2 V7 L-14 11Z"/></g>
<g clip-path="url(#clip-r13)" fill="${shade(c, -0.25)}"><path d="M-14 0.5 L14 -3.5 V1.5 L-14 5.5Z"/></g>${gloss('circle', 'r="13"')}`,
  },
  {
    id: 'glitter', cat: 'ornaments', name: 'Glitter Bauble', color: '#e8b931', hit: HIT_HANG,
    draw: (c) => `${HOOK(-18)}${CAP(-18, 8)}<circle r="13" fill="${c}"/>${GLITTER.map(
      ([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 ? '#fff' : shade(c, -0.35)}" opacity=".8"/>`,
    ).join('')}${gloss('circle', 'r="13"')}`,
  },
  {
    id: 'heart', cat: 'ornaments', name: 'Heart', color: '#ff6fa8', hit: HIT_HANG,
    draw: (c) => `${HOOK(-7)}<path d="${HEART}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.8"/>${gloss('path', `d="${HEART}"`)}`,
  },
  {
    id: 'teardrop', cat: 'ornaments', name: 'Teardrop', color: '#8e4bc4', hit: HIT_HANG,
    draw: (c) => `${HOOK(-19)}${CAP(-19, 6)}<path d="${DROP}" fill="${c}"/><ellipse cy="2" rx="9.6" ry="2" fill="${shade(c, 0.6)}"/>${gloss('path', `d="${DROP}"`)}`,
  },
  {
    id: 'icicle', cat: 'ornaments', name: 'Icicle', color: '#8fd6f5', hit: HIT_HANG,
    draw: (c) => `${HOOK(-20)}${CAP(-20, 6)}<path d="${ICICLE}" fill="${c}" opacity=".92"/>
<path d="M-4 -10 L3.4 -6 M-3 -2 L2.6 1 M-2 6 L1.8 9 M-1.3 14 L1.2 16" stroke="${shade(c, 0.6)}" stroke-width="1.2"/>${gloss('path', `d="${ICICLE}"`)}`,
  },
  {
    id: 'bell', cat: 'ornaments', name: 'Jingle Bell', color: '#e8b931', hit: HIT_HANG,
    draw: (c) => `${HOOK(-16)}${bellShape(c)}<circle cy="-15" r="2.4" fill="${GOLD}"/>`,
  },
  {
    id: 'glassball', cat: 'ornaments', name: 'Clear Glass Bauble', color: '#8fd6f5', hit: HIT_HANG,
    draw: (c) => `${HOOK(-18)}${CAP(-18, 8)}<circle r="13" fill="${c}" opacity=".22"/><circle r="13" fill="none" stroke="${c}" stroke-width="1.4" opacity=".9"/>
<path d="M-6 5 C-9 -3 3 -8 6 -2 C8 3 1 6 -2 2 C-4 -1 0 -3 2 -1" fill="none" stroke="${GOLD}" stroke-width="1.3" stroke-linecap="round"/>
<path d="M-9.5 -5 A11 11 0 0 1 -3 -10.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
<circle cx="-6.5" cy="-1.5" r="1.1" fill="#fff" opacity=".8"/>
<path d="M4 10.2 A11 11 0 0 0 10.2 4" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>`,
  },
  {
    id: 'mercury', cat: 'ornaments', name: 'Mercury Glass', color: '#b8c2cc', hit: HIT_HANG,
    draw: (c) => `${HOOK(-18)}${CAP(-18, 8)}<circle r="13" fill="${c}"/>
<g clip-path="url(#clip-r13)" fill="${shade(c, -0.45)}" opacity=".35">${MOTTLE.map(([x, y, rx, ry, a]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>
<path d="M-13 1l3.25 -3 3.25 3 3.25 -3 3.25 3 3.25 -3 3.25 3 3.25 -3 3.25 3" fill="none" stroke="#fff" stroke-width="1" opacity=".75"/>
<g fill="#fff" opacity=".6">${[-9, -5, -1, 3, 7].map((x) => `<circle cx="${x}" cy="5" r=".7"/>`).join('')}</g>${gloss('circle', 'r="13"')}`,
  },
  {
    id: 'reflector', cat: 'ornaments', name: 'Reflector Bauble', color: '#1a9c9c', hit: HIT_HANG,
    draw: (c) => {
      const pt = (i) => `${r1(Math.cos((i * Math.PI) / 4) * 8)},${r1(Math.sin((i * Math.PI) / 4) * 8)}`;
      const facets = Array.from({ length: 8 }, (_, i) => `<polygon points="0,0 ${pt(i)} ${pt(i + 1)}" fill="${i % 2 ? shade(c, 0.45) : shade(c, -0.25)}"/>`).join('');
      return `${HOOK(-18)}${CAP(-18, 8)}<circle r="13" fill="${c}"/>${facets}<circle r="8" fill="none" stroke="${shade(c, -0.35)}" stroke-width="0.8"/>
${miniStar(0, 0, 2.6, '#fff')}${gloss('circle', 'r="13"')}`;
    },
  },
  {
    id: 'onion', cat: 'ornaments', name: 'Onion Dome', color: '#2e9e55', accent: '#e8b931', accentName: 'Pattern', hit: HIT_HANG,
    draw: (c, a) => `${HOOK(-19)}${CAP(-19, 5)}<path d="${ONION}" fill="${c}"/>
<path d="M0 -16 C-5 -8 -8 4 0 15 M0 -16 C5 -8 8 4 0 15 M0 -16 V15" fill="none" stroke="${a}" stroke-width="1" opacity=".9"/>
<path d="M-13 4 Q0 9 13 4" fill="none" stroke="${a}" stroke-width="1.6"/>${gloss('path', `d="${ONION}"`)}
<path d="M-2 14.5 L0 22 L2 14.5Z" fill="${GOLD}"/>`,
  },
  {
    id: 'sleighbell', cat: 'ornaments', name: 'Sleigh Bell', color: '#b8c2cc', hit: HIT_HANG,
    draw: (c) => `${HOOK(-17)}<rect x="-3" y="-16" width="6" height="5" rx="1.5" fill="${shade(c, -0.2)}"/>
<circle r="12" fill="${c}"/><path d="M-12 0 H12" stroke="${shade(c, -0.35)}" stroke-width="0.8"/>
<path d="M-6.5 5 Q0 8.5 6.5 5" stroke="#1d1d1f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="-7" cy="4.5" r="1.8" fill="#1d1d1f"/><circle cx="7" cy="4.5" r="1.8" fill="#1d1d1f"/>${gloss('circle', 'r="12"')}`,
  },
  {
    id: 'twinbells', cat: 'ornaments', name: 'Twin Bells', color: '#e8b931', accent: '#d62839', accentName: 'Bow', hit: HIT_HANG,
    draw: (c, a) => `${HOOK(-18)}<g transform="translate(-5 2) rotate(18) scale(.62)">${bellShape(c)}</g>
<g transform="translate(5 2) rotate(-18) scale(.62)">${bellShape(c)}</g>
<g transform="translate(0 -10) scale(.7)">${bowShape(a)}</g>`,
  },

  // Decorations
  { id: 'candycane', cat: 'decor', name: 'Candy Cane', color: '#d62839', hit: HIT_HANG, draw: (c) => caneShape(c) },
  { id: 'bow', cat: 'decor', name: 'Velvet Bow', color: '#d62839', hit: HIT_HANG, draw: (c) => bowShape(c) },
  {
    id: 'snowflake', cat: 'decor', name: 'Snowflake', color: '#f4f6fa', hit: HIT_HANG,
    draw: (c) => `${HOOK(-14)}${snowflakeShape(c)}`,
  },
  {
    id: 'gingerbread', cat: 'decor', name: 'Gingerbread', color: '#f4f6fa', hit: HIT_HANG,
    draw: (c) => `${HOOK(-17)}<g fill="#b8733d" stroke="#7a4520" stroke-width="0.8">
<rect x="-7" y="3" width="5.5" height="13" rx="2.7" transform="rotate(14 -4 3)"/>
<rect x="1.5" y="3" width="5.5" height="13" rx="2.7" transform="rotate(-14 4 3)"/>
<rect x="-14" y="-5" width="28" height="6.5" rx="3.2"/>
<rect x="-6.5" y="-6" width="13" height="15" rx="5"/>
<circle cy="-10.5" r="6.5"/></g>
<path d="M-12.5 -3l1.5 -1.5 1.5 1.5 1.5 -1.5M12.5 -3l-1.5 -1.5 -1.5 1.5 -1.5 -1.5" stroke="${c}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<circle cx="-2.3" cy="-11.5" r="1" fill="#3a2214"/><circle cx="2.3" cy="-11.5" r="1" fill="#3a2214"/>
<path d="M-2.5 -8.5 Q0 -6.5 2.5 -8.5" stroke="${c}" stroke-width="1" fill="none" stroke-linecap="round"/>
<circle cy="-1" r="1.6" fill="${c}"/><circle cy="3.5" r="1.6" fill="${c}"/>`,
  },
  {
    id: 'star', cat: 'decor', name: 'Star', color: '#e8b931', hit: HIT_HANG,
    draw: (c) => `${HOOK(-14)}<polygon points="${starPoints(15, 6.5)}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="1" stroke-linejoin="round"/>
<polygon points="${starPoints(15, 6.5)}" fill="url(#shine)"/>`,
  },
  {
    id: 'pinecone', cat: 'decor', name: 'Frosted Pinecone', color: '#f4f6fa', hit: HIT_HANG,
    draw: (c) => `${HOOK(-14)}${coneShape(c)}`,
  },
  {
    id: 'holly', cat: 'decor', name: 'Holly Sprig', color: '#d62839', hit: HIT_HANG,
    draw: (c) => `<g fill="#2a7d3e" stroke="#1b5a2b" stroke-width="0.8">
<path d="${HOLLY_LEAF}" transform="rotate(-18)"/><path d="${HOLLY_LEAF}" transform="scale(-1 1) rotate(-18)"/></g>
${[[-3.4, 1.5], [3.4, 1.5], [0, -3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.7" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.6"/><circle cx="${x - 1.1}" cy="${y - 1.1}" r="1" fill="#fff" opacity=".7"/>`).join('')}`,
  },
  {
    id: 'gildcone', cat: 'decor', name: 'Gilded Pinecone', color: '#e8b931', hit: HIT_HANG,
    draw: (c) => `${HOOK(-14)}<path d="${PINECONE}" fill="${c}" stroke="${shade(c, -0.4)}" stroke-width="0.8"/>
<g fill="none" stroke="${shade(c, -0.35)}" stroke-width="1.3" stroke-linecap="round">${CONE_SCALES}</g>
<g fill="none" stroke="${shade(c, 0.5)}" stroke-width="0.7" stroke-linecap="round" transform="translate(0 -1.2)">${CONE_SCALES}</g>
<path d="${PINECONE}" fill="url(#shine)"/>`,
  },
  {
    id: 'conetrio', cat: 'decor', name: 'Pinecone Trio', color: '#d62839', hit: HIT_HANG,
    draw: (c) => `<path d="M0 -12 L-7 -1 M0 -12 L7 -3 M0 -12 L0 3" stroke="${c}" stroke-width="1.2" fill="none"/>
<g transform="translate(-7 6) scale(.5)">${coneShape('#f4f6fa')}</g><g transform="translate(7 4) scale(.5)">${coneShape('#f4f6fa')}</g>
<g transform="translate(0 11) scale(.55)">${coneShape('#f4f6fa')}</g><g transform="translate(0 -13) scale(.75)">${bowShape(c)}</g>`,
  },
  {
    id: 'crystalflake', cat: 'decor', name: 'Crystal Snowflake', color: '#f4f6fa', hit: HIT_HANG,
    draw: (c) => {
      const arms = Array.from(
        { length: 6 },
        (_, i) => `<g transform="rotate(${i * 60})"><polygon points="0,-2 2.6,-8 0,-16 -2.6,-8"/><polygon points="0,-9 4.5,-11.5 2,-13"/><polygon points="0,-9 -4.5,-11.5 -2,-13"/></g>`,
      ).join('');
      return `${HOOK(-16)}<g fill="${c}" fill-opacity=".8" stroke="${shade(c, -0.45)}" stroke-width="0.6" stroke-linejoin="round">${arms}<polygon points="${starPoints(3.4, 3.4, 3)}"/></g>
<g fill="url(#shine)">${arms}</g>`;
    },
  },
  {
    id: 'froststar', cat: 'decor', name: 'Frost Star', color: '#b8c2cc', hit: HIT_HANG,
    draw: (c) => {
      let arms = '';
      for (let i = 0; i < 6; i++) arms += `<path transform="rotate(${i * 60})" d="M0 -3V-14M0 -6L-5 -10M0 -6L5 -10M0 -10.5L-3 -13.5M0 -10.5L3 -13.5"/>`;
      const tips = Array.from({ length: 6 }, (_, i) => `<circle cx="${r1(Math.sin((i * Math.PI) / 3) * 15)}" cy="${r1(-Math.cos((i * Math.PI) / 3) * 15)}" r="1.6"/>`).join('');
      return `${HOOK(-17)}<g stroke="${shade(c, -0.45)}" stroke-width="3" stroke-linecap="round" fill="none">${arms}</g>
<g stroke="${c}" stroke-width="1.6" stroke-linecap="round" fill="none">${arms}</g>
<g fill="${c}" stroke="${shade(c, -0.45)}" stroke-width="0.6">${tips}<polygon points="${starPoints(5, 2.2, 6)}"/></g>`;
    },
  },
  {
    id: 'glitterflake', cat: 'decor', name: 'Glitter Snowflake', color: '#8fd6f5', hit: HIT_HANG,
    draw: (c) => `${HOOK(-15)}<polygon points="${starPoints(15, 6.5, 6)}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.8" stroke-linejoin="round"/>
<g fill="#fff" opacity=".85">${GLITTER.map(([x, y, r]) => `<circle cx="${r1(x * 0.8)}" cy="${r1(y * 0.8)}" r="${r1(r * 0.7)}"/>`).join('')}</g>
<polygon points="${starPoints(6, 3, 6)}" fill="#fff" opacity=".5"/><polygon points="${starPoints(15, 6.5, 6)}" fill="url(#shine)"/>`,
  },

  // Birds & owls (origin: centre; birds clip onto the branch)
  {
    id: 'cardinal', cat: 'birds', name: 'Cardinal', color: '#d62839', hit: HIT_HANG,
    draw: (c) => `<path d="M7 1 L20 -4 L19.5 1.5 L8 6Z" fill="${shade(c, -0.25)}"/>
<path d="M-10 -2 C-10 -9 -4 -12 1 -10 C6 -8 10 -4 10 2 C10 7 4 10 -2 10 C-7 10 -10 5 -10 -2Z" fill="${c}"/>
<path d="M-7.5 -10.5 L-4.5 -18 L-1.5 -10.5Z" fill="${c}"/><circle cx="-5" cy="-7" r="5.6" fill="${c}"/>
<path d="M-10.8 -8.6 L-7 -9.6 L-4.8 -6.2 L-8.2 -4.2Z" fill="#1d1d1f"/>
<path d="M-10.4 -8.4 L-14.5 -6.6 L-10.2 -4.8Z" fill="#f08a24"/>
<circle cx="-6.6" cy="-8.2" r="1" fill="#fff"/><circle cx="-6.8" cy="-8.1" r=".5" fill="#1d1d1f"/>
<path d="M-2 -3 C3 -6 8 -2 9 3 C5 5 0 4 -2 -3Z" fill="${shade(c, -0.2)}"/>
<ellipse cx="-3" cy="-6" rx="3" ry="1.4" fill="#fff" opacity=".25"/>${BIRD_CLIP}`,
  },
  {
    id: 'robin', cat: 'birds', name: 'Robin', color: '#f08a24', hit: HIT_HANG,
    draw: (c) => `<path d="M7 0 L17 -5 L17.5 0 L8 5Z" fill="#4e3423"/>
<ellipse cy="1" rx="11" ry="9.5" fill="#6b4a33"/><ellipse cx="-4.5" cy="2.5" rx="6.5" ry="6.5" fill="${c}"/>
<circle cx="-6" cy="-6" r="5.5" fill="#6b4a33"/>
<path d="M-11 -7 L-15 -5.5 L-11 -4.2Z" fill="#e8b931"/>
<circle cx="-7.4" cy="-7" r="1.3" fill="#fff"/><circle cx="-7.5" cy="-7" r=".8" fill="#1d1d1f"/>
<path d="M0 -3 C4 -6 9 -3 10 2 C6 4 2 3 0 -3Z" fill="#4e3423"/>
<ellipse cx="-6" cy="0" rx="2.5" ry="1.3" fill="#fff" opacity=".25"/>${BIRD_CLIP}`,
  },
  {
    id: 'songbird', cat: 'birds', name: 'Glass Songbird', color: '#2f6fdc', accent: '#e8b931', accentName: 'Wing', hit: HIT_HANG,
    draw: (c, a) => `<g stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".9">${[-22, -12, -2, 8, 18]
      .map((d) => `<path d="M8 1l${r1(Math.cos((d * Math.PI) / 180) * 16)} ${r1(Math.sin((d * Math.PI) / 180) * 16)}"/>`)
      .join('')}</g>
<path d="${SONGBIRD}" fill="${c}"/><circle cx="-6" cy="-5" r="5" fill="${c}"/>
<path d="M-10.6 -6 L-15 -4.5 L-10.6 -3Z" fill="${GOLD}"/><circle cx="-7.4" cy="-6" r="1" fill="#1d1d1f"/>
<path d="M-2 -2 C2 -6 8 -3 9 1 C5 3 1 3 -2 -2Z" fill="${a}"/>
<g fill="#fff" opacity=".8"><circle cx="2" cy="-2" r=".6"/><circle cx="5" cy="-1" r=".5"/><circle cx="3.5" cy="1" r=".5"/></g>
<path d="${SONGBIRD}" fill="url(#shine)"/>${BIRD_CLIP}`,
  },
  {
    id: 'dove', cat: 'birds', name: 'Peace Dove', color: '#f4f6fa', hit: HIT_HANG,
    draw: (c) => {
      const edge = shade(c, -0.25);
      return `<path d="M2 -2 C4 -12 12 -17 18 -16 C14 -12 12 -6 8 -2Z" fill="${shade(c, -0.08)}" stroke="${edge}" stroke-width=".6"/>
<path d="M6 2 L17 -1 L16 5Z" fill="${c}" stroke="${edge}" stroke-width=".6"/>
<path d="M-12 -2 C-10 -7 -2 -7 4 -3 C9 0 10 4 6 6 C0 8 -8 6 -12 -2Z" fill="${c}" stroke="${edge}" stroke-width=".6"/>
<circle cx="-9" cy="-4" r="4" fill="${c}"/>
<path d="M-15 -3.5 Q-18 0 -20 3" stroke="#5f8a35" stroke-width=".9" fill="none"/>
<ellipse cx="-17.4" cy="0" rx="1" ry="2.2" transform="rotate(-40 -17.4 0)" fill="#7fae5a"/><ellipse cx="-19" cy="2.6" rx="1" ry="2.2" transform="rotate(30 -19 2.6)" fill="#7fae5a"/>
<path d="M-12.6 -4.6 L-15.6 -3.6 L-12.6 -2.6Z" fill="#f08a24"/><circle cx="-9.8" cy="-5" r=".8" fill="#222"/>
<path d="M-2 -2 C0 -14 8 -20 14 -19 C10 -14 8 -8 4 -2Z" fill="${c}" stroke="${edge}" stroke-width=".6"/>`;
    },
  },
  {
    id: 'owl', cat: 'birds', name: 'Woodland Owl', color: '#c06a35', accent: '#f4f6fa', accentName: 'Belly', hit: HIT_HANG,
    draw: (c, a) => {
      const edge = shade(c, -0.35);
      return `${HOOK(-16)}<g fill="${c}"><polygon points="-10,-8 -9,-17 -3,-11"/><polygon points="10,-8 9,-17 3,-11"/></g>
<ellipse rx="11" ry="13" fill="${c}" stroke="${edge}" stroke-width=".7"/>
<ellipse cx="-9.5" cy="3" rx="3.6" ry="8" fill="${shade(c, -0.22)}" transform="rotate(10 -9.5 3)"/>
<ellipse cx="9.5" cy="3" rx="3.6" ry="8" fill="${shade(c, -0.22)}" transform="rotate(-10 9.5 3)"/>
<ellipse cy="5" rx="6.5" ry="7" fill="${a}"/>
<path d="M-3.5 2l1.5 1.5 1.5 -1.5M0.5 2l1.5 1.5 1.5 -1.5M-2 6l1.5 1.5 1.5 -1.5M-5 6l1.5 1.5M2.5 6l1.5 1.5" stroke="${shade(a, -0.3)}" stroke-width=".8" fill="none"/>
<circle cx="-4.3" cy="-5" r="4.3" fill="#fff" stroke="${edge}" stroke-width=".7"/><circle cx="4.3" cy="-5" r="4.3" fill="#fff" stroke="${edge}" stroke-width=".7"/>
<circle cx="-4" cy="-4.6" r="2.1" fill="#222"/><circle cx="4" cy="-4.6" r="2.1" fill="#222"/>
<circle cx="-3.3" cy="-5.4" r=".7" fill="#fff"/><circle cx="4.7" cy="-5.4" r=".7" fill="#fff"/>
<polygon points="-1.6,-2 1.6,-2 0,1.4" fill="#f0a830"/>
<path d="M-4 12.5v2.5M-2.5 12.5v2.5M2.5 12.5v2.5M4 12.5v2.5" stroke="#f0a830" stroke-width="1.1" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'snowyowl', cat: 'birds', name: 'Snowy Owl', color: '#d62839', hit: HIT_HANG,
    draw: (c) => `${HOOK(-14)}<ellipse rx="11" ry="12.5" fill="#f4f6fa" stroke="#aab4bf" stroke-width=".7"/>
<ellipse cx="-9.5" cy="3" rx="3.4" ry="7.5" fill="#e3e8ee" transform="rotate(10 -9.5 3)"/><ellipse cx="9.5" cy="3" rx="3.4" ry="7.5" fill="#e3e8ee" transform="rotate(-10 9.5 3)"/>
<g stroke="#6b7a88" stroke-width=".6" fill="none">${OWL_SPECKS.map(([x, y]) => `<path d="M${x - 1} ${y}l1 .8 1 -.8"/>`).join('')}</g>
<circle cx="-4.2" cy="-4.5" r="3.6" fill="#ffcf3a" stroke="#c9a227" stroke-width=".5"/><circle cx="4.2" cy="-4.5" r="3.6" fill="#ffcf3a" stroke="#c9a227" stroke-width=".5"/>
<circle cx="-4.2" cy="-4.5" r="1.8" fill="#1d1d1f"/><circle cx="4.2" cy="-4.5" r="1.8" fill="#1d1d1f"/>
<circle cx="-3.6" cy="-5.2" r=".6" fill="#fff"/><circle cx="4.8" cy="-5.2" r=".6" fill="#fff"/>
<polygon points="-1.3,-1.5 1.3,-1.5 0,1" fill="#4a4f55"/>
<path d="M-10 2 Q0 6 10 2 L10 5.5 Q0 9.5 -10 5.5Z" fill="${c}"/><path d="M4 6 L7 14 L10 13 L7 5.5Z" fill="${shade(c, -0.15)}"/>`,
  },

  // Garlands
  {
    id: 'tinsel', cat: 'garlands', name: 'Tinsel', color: '#e8b931',
    draw: (c, _a, pts) => {
      const d = pathOf(pts);
      return `<path d="${d}" fill="none" stroke="${shade(c, -0.35)}" stroke-width="10" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 1.5"/>
<path d="${d}" fill="none" stroke="${shade(c, 0.55)}" stroke-width="6" stroke-dasharray="0.8 4"/>`;
    },
  },
  {
    id: 'beads', cat: 'garlands', name: 'Bead Strand', color: '#b8c2cc',
    draw: (c, _a, pts) => `<path d="${pathOf(pts)}" fill="none" stroke="${shade(c, -0.4)}" stroke-width="0.8"/>${every(pts, 4)
      .map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="3.5" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.6"/><circle cx="${r1(x - 1)}" cy="${r1(y - 1.1)}" r="1.1" fill="#fff" opacity=".75"/>`)
      .join('')}`,
  },
  {
    id: 'lights', cat: 'garlands', name: 'String Lights', color: MULTI, multi: true,
    draw: (c, _a, pts) => `<path d="${pathOf(pts)}" fill="none" stroke="#1d3524" stroke-width="1.3"/>${bulbs(pts, c, 9)}`,
  },
  {
    id: 'popcorn', cat: 'garlands', name: 'Cranberry Chain', color: '#d62839',
    draw: (c, _a, pts) => `<path d="${pathOf(pts)}" fill="none" stroke="#cbbf9f" stroke-width="0.8"/>${every(pts, 4)
      .map(([x, y], i) =>
        i % 2
          ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.8" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.5"/><circle cx="${r1(x - 0.8)}" cy="${r1(y - 0.9)}" r="0.8" fill="#fff" opacity=".7"/>`
          : `<circle cx="${r1(x)}" cy="${r1(y)}" r="3.2" fill="#fff6dc" stroke="#e1cf9f" stroke-width="0.6"/><circle cx="${r1(x + 1.5)}" cy="${r1(y - 1.4)}" r="1.8" fill="#fffaf0"/>`,
      )
      .join('')}`,
  },
  {
    id: 'ribbon', cat: 'garlands', name: 'Satin Ribbon', color: '#d62839',
    draw: (c, _a, pts) => {
      const d = pathOf(pts);
      return `<path d="${d}" fill="none" stroke="${shade(c, -0.35)}" stroke-width="11" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${c}" stroke-width="8.5" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${shade(c, 0.4)}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    },
  },

  // Toppers
  {
    id: 'top-star', cat: 'toppers', name: 'Shining Star', color: '#e8b931', hit: HIT_TOP,
    draw: (c) => `<circle cy="-26" r="36" fill="${c}" class="halo"/><rect x="-4" y="-6" width="8" height="10" rx="2" fill="${GOLD}"/>
<g transform="translate(0 -26)"><polygon points="${starPoints(27, 11.5)}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="${starPoints(14, 6)}" fill="${shade(c, 0.4)}" opacity=".7"/><polygon points="${starPoints(27, 11.5)}" fill="url(#shine)"/></g>`,
  },
  {
    id: 'angel', cat: 'toppers', name: 'Angel', color: '#f4f6fa', hit: HIT_TOP,
    draw: (c) => `<circle cy="-28" r="34" fill="#ffd76a" class="halo"/>
<g fill="#fdfcf7" stroke="#cfc8b4" stroke-width="0.8"><path d="M-3 -36 C-24 -50 -32 -24 -16 -14 C-10 -20 -6 -28 -3 -30Z"/><path d="M3 -36 C24 -50 32 -24 16 -14 C10 -20 6 -28 3 -30Z"/></g>
<path d="M0 -34 C6 -30 8 -18 16 2 Q0 7 -16 2 C-8 -18 -6 -30 0 -34Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.9"/>
<path d="M-16 2 Q0 7 16 2" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
<path d="M-5 -26 Q0 -18 5 -26" stroke="${shade(c, -0.2)}" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cy="-40" r="6.5" fill="#f6d2b0"/><path d="M-6.8 -40 C-7 -49 7 -49 6.8 -40 C5 -45 -5 -45 -6.8 -40Z" fill="#e7b84a"/>
<ellipse cy="-50" rx="7.5" ry="2.4" fill="none" stroke="#f3d36b" stroke-width="2"/>`,
  },
  {
    id: 'top-bow', cat: 'toppers', name: 'Grand Bow', color: '#d62839', hit: HIT_TOP,
    draw: (c) => `<g transform="translate(0 -16) scale(2)">${bowShape(c)}</g>`,
  },
  {
    id: 'top-snow', cat: 'toppers', name: 'Snow Crystal', color: '#8fd6f5', hit: HIT_TOP,
    draw: (c) => `<circle cy="-27" r="34" fill="${c}" class="halo"/><g transform="translate(0 -27) scale(1.9)">${snowflakeShape(c, 1.8)}</g>`,
  },
  {
    id: 'finial', cat: 'toppers', name: 'Glass Spire', color: '#b8c2cc', hit: HIT_TOP,
    draw: (c) => `<g transform="scale(.9)"><path d="${FINIAL}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="1"/>
<ellipse cy="-16" rx="12.6" ry="2.4" fill="${shade(c, 0.5)}" opacity=".8"/><ellipse cy="-38.5" rx="6.5" ry="1.4" fill="${shade(c, 0.5)}" opacity=".8"/>
${gloss('path', `d="${FINIAL}"`)}</g>`,
  },

  // Presents
  {
    id: 'cube', cat: 'presents', name: 'Classic Box', color: '#d62839', accent: '#e8b931', hit: standHit(54, 44),
    draw: (c, a) => box(54, 44, c, a),
  },
  {
    id: 'tall', cat: 'presents', name: 'Polka Tower', color: '#2e9e55', accent: '#f4f6fa', hit: standHit(38, 66),
    draw: (c, a) => box(38, 66, c, a, { pattern: dots(38, 66, c) }),
  },
  {
    id: 'flat', cat: 'presents', name: 'Striped Parcel', color: '#2f6fdc', accent: '#b8c2cc', hit: standHit(82, 28),
    draw: (c, a) => box(82, 28, c, a, { pattern: stripes(82, 28, c), cross: true }),
  },
  {
    id: 'hatbox', cat: 'presents', name: 'Hatbox', color: '#ff6fa8', accent: '#f4f6fa', hit: standHit(64, 48),
    draw: (c, a) => `<ellipse rx="36" ry="7" fill="#000" opacity=".28"/>
<path d="M-30 -40 V-2 A30 7 0 0 0 30 -2 V-40Z" fill="${c}"/>
<path d="M10 -40 V-0.5 A30 7 0 0 0 30 -2 V-40Z" fill="#000" opacity=".13"/>
<rect x="-30" y="-24" width="60" height="7" fill="${a}"/>
<path d="M-32 -48 V-40 A32 8 0 0 0 32 -40 V-48Z" fill="${shade(c, 0.1)}"/>
<ellipse cy="-48" rx="32" ry="8" fill="${shade(c, 0.3)}"/>
<g transform="translate(0 -50)">${bowShape(a)}</g>`,
  },
  {
    id: 'bag', cat: 'presents', name: 'Gift Bag', color: '#8e4bc4', accent: '#e8b931', hit: standHit(56, 64),
    draw: (c, a) => `<ellipse rx="32" ry="5" fill="#000" opacity=".28"/>
<path d="M-16 -50 L-10 -66 L-4 -52 L2 -70 L8 -52 L14 -64 L18 -50Z" fill="#fff" stroke="#e2dccd" stroke-width="0.8"/>
<g fill="none" stroke="${a}" stroke-width="2.4"><path d="M-13 -48 C-13 -62 -3 -62 -3 -48"/><path d="M3 -48 C3 -62 13 -62 13 -48"/></g>
<path d="M-24 -50 L24 -50 L28 0 L-28 0Z" fill="${c}"/>
<path d="M8 -50 L24 -50 L28 0 L10 0Z" fill="#000" opacity=".13"/>
<rect x="-24.4" y="-46" width="48.8" height="5" fill="${a}"/>
<path d="M-8 -34 h12 l4 4.5 -4 4.5 h-12Z" fill="${shade(a, 0.4)}" stroke="${shade(a, -0.3)}" stroke-width="0.6"/>`,
  },
  {
    id: 'sack', cat: 'presents', name: 'Drawstring Sack', color: '#8f1d2c', accent: '#e8b931', hit: standHit(64, 66),
    draw: (c, a) => `<ellipse rx="34" ry="5" fill="#000" opacity=".28"/>
<path d="M-8 -50 C-30 -46 -34 -20 -30 -6 C-28 0 28 0 30 -6 C34 -20 30 -46 8 -50Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.9"/>
<path d="M8 -50 C30 -46 34 -20 30 -6 C28 -2 18 -1 12 -1 C20 -16 18 -38 8 -50Z" fill="#000" opacity=".13"/>
<path d="M-14 -42 Q-19 -24 -12 -6 M2 -46 Q5 -26 0 -4" stroke="${shade(c, -0.3)}" stroke-width="1.2" fill="none" opacity=".6"/>
<path d="M-8 -52 L-14 -64 Q-8 -60 -4 -66 Q0 -60 4 -66 Q8 -60 14 -64 L8 -52Z" fill="${shade(c, 0.12)}" stroke="${shade(c, -0.35)}" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M-3 -51 Q-9 -43 -13 -38 M3 -51 Q9 -44 13 -40" stroke="${a}" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="-13" cy="-37" r="2.4" fill="${a}"/><circle cx="13" cy="-39" r="2.4" fill="${a}"/>
<rect x="-10" y="-55" width="20" height="5" rx="2.5" fill="${a}" stroke="${shade(a, -0.35)}" stroke-width="0.6"/>`,
  },
  {
    id: 'bottlebag', cat: 'presents', name: 'Bottle Bag', color: '#24407a', accent: '#b8c2cc', hit: standHit(34, 84),
    draw: (c, a) => `<ellipse rx="21" ry="4.5" fill="#000" opacity=".28"/>
<path d="M-15 0 V-44 C-15 -54 -7 -56 -7 -62 V-66 H7 V-62 C7 -56 15 -54 15 -44 V0Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.9"/>
<path d="M5 0 V-48 C10 -52 15 -50 15 -44 V0Z" fill="#000" opacity=".13"/>
${miniStar(-6, -34, 3.4, shade(c, 0.45))}${miniStar(6, -22, 3, shade(c, 0.45))}${miniStar(-5, -11, 2.8, shade(c, 0.45))}${miniStar(7, -40, 2.4, shade(c, 0.45))}
<path d="M-7 -66 L-11 -80 Q-4 -76 0 -82 Q4 -76 11 -80 L7 -66Z" fill="${shade(c, 0.15)}" stroke="${shade(c, -0.35)}" stroke-width="0.9" stroke-linejoin="round"/>
<g transform="translate(0 -64) scale(.75)">${bowShape(a)}</g>`,
  },
  {
    id: 'cracker', cat: 'presents', name: 'Christmas Cracker', color: '#e8b931', accent: '#d62839', hit: standHit(80, 22),
    draw: (c, a) => {
      const end = `<path d="M-26 -14 L-38 -22 L-36 -18 L-40 -15 L-37 -11 L-40 -7 L-36 -4 L-38 0 L-26 -8Z" fill="${shade(c, 0.1)}" stroke="${shade(c, -0.35)}" stroke-width="0.8" stroke-linejoin="round"/>`;
      return `<ellipse rx="42" ry="4.5" fill="#000" opacity=".28"/>${end}<g transform="scale(-1 1)">${end}</g>
<rect x="-24" y="-22" width="48" height="20" rx="4" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.8"/>
<rect x="-8" y="-22" width="16" height="20" fill="${a}"/>
${miniStar(0, -12, 4.5, shade(c, 0.35))}
<path d="M-24 -18 H24 M-24 -6 H24" stroke="${shade(c, 0.45)}" stroke-width="1" stroke-dasharray="2 2"/>
<rect x="-24" y="-9" width="48" height="7" rx="3" fill="#000" opacity=".13"/>
<rect x="-28" y="-16" width="5" height="10" rx="1.5" fill="${a}"/><rect x="23" y="-16" width="5" height="10" rx="1.5" fill="${a}"/>`;
    },
  },
  {
    id: 'heartbox', cat: 'presents', name: 'Heart Box', color: '#d62839', accent: '#f4f6fa', hit: standHit(66, 56),
    draw: (c, a) => `<ellipse rx="22" ry="4" fill="#000" opacity=".28"/>
<path d="${HEARTBOX}" transform="translate(5 -5)" fill="${shade(c, -0.3)}"/>
<path d="${HEARTBOX}" fill="${c}"/>
<g clip-path="url(#clip-heart)"><rect x="-40" y="-60" width="80" height="18" fill="${shade(c, 0.15)}"/>
<rect x="-40" y="-43" width="80" height="2" fill="#000" opacity=".18"/><rect x="-4.5" y="-60" width="9" height="60" fill="${a}"/></g>
<path d="${HEARTBOX}" fill="url(#shine)" opacity=".5"/>
<path d="${HEARTBOX}" fill="none" stroke="${shade(c, -0.35)}" stroke-width="0.9"/>
<g transform="translate(0 -44) scale(.9)">${bowShape(a)}</g>`,
  },
  {
    id: 'stack', cat: 'presents', name: 'Gift Stack', color: '#1a9c9c', accent: '#f4f6fa', accentName: 'Second color', hit: standHit(60, 74),
    draw: (c, a) => `${box(56, 28, c, a, { bow: false })}
<g transform="translate(2 -31) rotate(-4)">${box(42, 22, a, c, { shadow: false, bow: false })}</g>
<g transform="translate(-3 -56) rotate(5)">${box(28, 16, c, a, { shadow: false })}</g>`,
  },

  // Stockings (origin: hook at the mantel edge)
  {
    id: 'stocking', cat: 'stockings', name: 'Classic Stocking', color: '#d62839', accent: '#f4f6fa', accentName: 'Cuff', hit: HIT_STOCKING,
    draw: (c, a) => stocking(c, a),
  },
  {
    id: 'candystocking', cat: 'stockings', name: 'Candy Stripe', color: '#d62839', accent: '#f4f6fa', accentName: 'Stripes', hit: HIT_STOCKING,
    draw: (c, a) => stocking(c, a, Array.from({ length: 12 }, (_, i) => `<path d="M${-100 + i * 13} 0 L${-20 + i * 13} 80 h6 L${-94 + i * 13} 0Z" fill="${a}"/>`).join(''), {
      cuff: `<rect x="-16" y="0" width="31" height="13" rx="4" fill="${a}" stroke="${shade(a, -0.25)}" stroke-width="0.6"/><rect x="-16" y="5" width="31" height="3" fill="${c}"/>`,
    }),
  },
  {
    id: 'knitstocking', cat: 'stockings', name: 'Nordic Knit', color: '#2e9e55', accent: '#f4f6fa', accentName: 'Pattern', hit: HIT_STOCKING,
    draw: (c, a) => stocking(
      c, a,
      `<path d="M-14 22 l4 -4 4 4 4 -4 4 4 4 -4 4 4 4 -4" stroke="${a}" stroke-width="2" fill="none"/>
${[-10, -5, 0, 5, 10].map((x) => `<circle cx="${x}" cy="28" r="1.1" fill="${a}"/>`).join('')}
<g transform="translate(-0.5 36) scale(.36)">${snowflakeShape(a, 2.4)}</g>`,
      {
        heelToe: true,
        cuff: `<rect x="-16" y="0" width="31" height="13" rx="3" fill="${a}" stroke="${shade(a, -0.25)}" stroke-width="0.6"/>
<path d="M-12 1.5v10M-8 1.5v10M-4 1.5v10M0 1.5v10M4 1.5v10M8 1.5v10M12 1.5v10" stroke="${shade(a, -0.15)}" stroke-width="1"/>`,
      },
    ),
  },
  {
    id: 'dotstocking', cat: 'stockings', name: 'Polka Dot', color: '#8e4bc4', accent: '#f4f6fa', accentName: 'Dots', hit: HIT_STOCKING,
    draw: (c, a) => stocking(
      c, a,
      Array.from({ length: 6 }, (_, row) => Array.from({ length: 5 }, (_, col) => `<circle cx="${-9 + col * 10 + (row % 2) * 5}" cy="${18 + row * 9}" r="2.2" fill="${a}"/>`).join('')).join(''),
      { heelToe: true },
    ),
  },
  {
    id: 'elfstocking', cat: 'stockings', name: 'Elf Boot', color: '#2e9e55', accent: '#d62839', accentName: 'Cuff', hit: HIT_STOCKING,
    draw: (c, a) => `${HOOK_BRASS}<path d="${ELF_BOOT}" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.9"/>
<path d="${ELF_BOOT}" fill="url(#cloth)"/>
<path d="M-13 30 H12" stroke="${a}" stroke-width="3"/><path d="M-13 34 H12" stroke="${shade(c, 0.35)}" stroke-width="1" stroke-dasharray="2 2"/>
<circle cx="42.5" cy="46.5" r="3.2" fill="${GOLD}" stroke="#9a7a1a" stroke-width="0.6"/><path d="M41 47.5h3" stroke="#6b5310" stroke-width="0.8"/>
<path d="M-16 0 H15 V7 L11 14 L7 7 L3 14 L-1 7 L-5 14 L-9 7 L-13 14 L-16 7Z" fill="${a}" stroke="${shade(a, -0.35)}" stroke-width="0.7" stroke-linejoin="round"/>`,
  },
  {
    id: 'snowstocking', cat: 'stockings', name: 'Snowflake Sock', color: '#24407a', accent: '#f4f6fa', accentName: 'Snowflakes', hit: HIT_STOCKING,
    draw: (c, a) => stocking(
      c, a,
      [[-3, 26, 0.42], [5, 45, 0.32], [24, 53, 0.3], [-8, 52, 0.22]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${snowflakeShape(a, 2.4)}</g>`).join(''),
    ),
  },

  // Mantel pieces (origin: bottom centre, standing on the shelf)
  {
    id: 'nutcracker', cat: 'figures', name: 'Nutcracker', color: '#d62839', accent: '#24407a', accentName: 'Hat', hit: standHit(30, 84),
    draw: (c, a) => `<ellipse rx="14" ry="3" fill="#000" opacity=".3"/>
<rect x="-11" y="-5" width="22" height="5" rx="1.5" fill="#3a2a1e"/>
<rect x="-7" y="-13" width="6" height="8" rx="1" fill="#1d1d1f"/><rect x="1" y="-13" width="6" height="8" rx="1" fill="#1d1d1f"/>
<rect x="-7" y="-25" width="6" height="13" fill="#f4f6fa"/><rect x="1" y="-25" width="6" height="13" fill="#f4f6fa"/>
<rect x="-14" y="-45" width="5" height="16" rx="2.5" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.7"/>
<rect x="9" y="-45" width="5" height="16" rx="2.5" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.7"/>
<circle cx="-11.5" cy="-28" r="2.2" fill="${SKIN}"/><circle cx="11.5" cy="-28" r="2.2" fill="${SKIN}"/>
<path d="M-9 -46 H9 L10.5 -24 H-10.5Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.7"/>
<rect x="-10.5" y="-29" width="21" height="3" fill="#1d1d1f"/><rect x="-2" y="-29.5" width="4" height="4" fill="none" stroke="${GOLD}" stroke-width="1"/>
<g fill="${GOLD}"><circle cy="-41" r="1"/><circle cy="-37" r="1"/><circle cy="-33" r="1"/>
<ellipse cx="-10" cy="-45" rx="4" ry="2"/><ellipse cx="10" cy="-45" rx="4" ry="2"/></g>
<rect x="-6.5" y="-57" width="13" height="12" rx="3" fill="${SKIN}"/>
<circle cx="-2.5" cy="-53" r="0.9" fill="#222"/><circle cx="2.5" cy="-53" r="0.9" fill="#222"/>
<circle cx="-4" cy="-50.5" r="1.3" fill="#f08a8a" opacity=".7"/><circle cx="4" cy="-50.5" r="1.3" fill="#f08a8a" opacity=".7"/>
<rect x="-1.6" y="-48.5" width="3.2" height="2" fill="#7a2a2a"/>
<path d="M-6.5 -49 Q-6 -42 0 -41 Q6 -42 6.5 -49 Q3 -45.5 0 -46.5 Q-3 -45.5 -6.5 -49Z" fill="#fff"/>
<path d="M-4 -49.5 Q-2 -51 0 -49.5 Q2 -51 4 -49.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-7.5 -56 L-7 -72 Q0 -75 7 -72 L7.5 -56Z" fill="${a}" stroke="${shade(a, -0.35)}" stroke-width="0.7"/>
<rect x="-7.5" y="-59" width="15" height="3" fill="${GOLD}"/>${miniStar(0, -66, 3, GOLD)}
<path d="M0 -73 C-4 -80 2 -84 3 -78 C4 -76 2 -74 0 -73Z" fill="#f4f6fa"/>`,
  },
  {
    id: 'candles', cat: 'figures', name: 'Pillar Candles', color: '#d62839', hit: standHit(48, 56),
    draw: (c) => `<ellipse rx="25" ry="4" fill="#000" opacity=".3"/><ellipse cy="-1" rx="22" ry="3.6" fill="${GOLD}"/>
${candle(0, 11, 40, c, 0)}${candle(-12, 10, 28, c, 1)}${candle(12, 10, 22, c, 2)}
<g fill="#2a7d3e" stroke="#1b5a2b" stroke-width="0.8"><path d="${HOLLY_LEAF}" transform="translate(-6 -2) rotate(-8) scale(.6)"/><path d="${HOLLY_LEAF}" transform="translate(6 -2) scale(-.6 .6) rotate(-8)"/></g>
${berryCluster(0, -3, '#d62839', 2)}`,
  },
  { id: 'lantern', cat: 'figures', name: 'Lantern', color: '#24407a', hit: standHit(30, 60), draw: (c) => lanternShape(c) },
  {
    id: 'snowglobe', cat: 'figures', name: 'Snow Globe', color: '#e8b931', hit: standHit(38, 48),
    draw: (c) => `<ellipse rx="17" ry="3" fill="#000" opacity=".3"/>
<circle cy="-28" r="17" fill="#dff3ff" opacity=".4"/>
<ellipse cy="-15" rx="13" ry="4" fill="#fff"/>
<polygon points="0,-38 -7,-17 7,-17" fill="#2e9e55"/><polygon points="0,-38 -5,-27 5,-27" fill="#3aa25c"/>${miniStar(0, -38, 2.4, GOLD)}
<g fill="#fff">${[[-9, -34], [8, -36], [-5, -42], [10, -26], [-11, -24], [4, -44], [-1, -31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>
<circle cy="-28" r="17" fill="url(#shine)"/><circle cy="-28" r="17" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/>
<path d="M-16 0 L-13 -12 H13 L16 0Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.8"/>
<rect x="-14.5" y="-8" width="29" height="2" fill="${shade(c, 0.45)}"/>`,
  },
  {
    id: 'reindeer', cat: 'figures', name: 'Reindeer', color: '#c06a35', accent: '#d62839', accentName: 'Scarf', hit: standHit(52, 58),
    draw: (c, a) => {
      const leg = shade(c, -0.18);
      return `<ellipse rx="20" ry="3" fill="#000" opacity=".3"/>
<g fill="${leg}">${[-12, -7, 6, 11].map((x) => `<rect x="${x - 1.5}" y="-17" width="3" height="16" rx="1"/>`).join('')}</g>
<g fill="#3a2a1e">${[-12, -7, 6, 11].map((x) => `<rect x="${x - 1.7}" y="-2" width="3.4" height="2"/>`).join('')}</g>
<ellipse cy="-20" rx="16" ry="8" fill="${c}"/><ellipse cy="-16" rx="10" ry="3" fill="${shade(c, 0.35)}" opacity=".7"/>
<circle cx="15" cy="-24" r="3" fill="#f4f6fa"/>
<path d="M-10 -24 L-16 -38 L-9 -40 L-4 -24Z" fill="${c}"/>
<path d="M-14 -44 L-12 -54 M-12.6 -50 L-8 -54 M-13.4 -52 L-16 -57 M-17 -44 L-20 -53 M-19.4 -50 L-24 -52" stroke="#7a4a25" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="-16" cy="-40" rx="6.5" ry="4.5" fill="${c}" transform="rotate(-15 -16 -40)"/>
<ellipse cx="-22" cy="-38" rx="3.8" ry="3" fill="${c}"/><circle cx="-25.2" cy="-38.6" r="2" fill="#d62839"/>
<path d="M-12 -43 l4 -3 -1 4Z" fill="${shade(c, -0.25)}"/><circle cx="-16.5" cy="-41.5" r="0.9" fill="#222"/>
<path d="M-15 -31 Q-9 -27 -4 -30 L-4 -26 Q-9 -23 -15 -27Z" fill="${a}"/>
<path d="M-8 -27 L-6 -18 L-3 -19 L-5 -27Z" fill="${shade(a, -0.15)}"/>`;
    },
  },
  {
    id: 'minitree', cat: 'figures', name: 'Bottle-Brush Tree', color: '#2e9e55', accent: '#d62839', accentName: 'Baubles', hit: standHit(38, 58),
    draw: (c, a) => `<ellipse rx="17" ry="3" fill="#000" opacity=".3"/>
<rect x="-7" y="-7" width="14" height="7" rx="1.5" fill="#8a5a36"/><rect x="-7" y="-5" width="14" height="1.5" fill="${a}"/>
<g fill="${c}" stroke="${shade(c, -0.15)}" stroke-width="3" stroke-dasharray="1 1.6" stroke-linejoin="round">
<polygon points="0,-34 -18,-7 18,-7"/><polygon points="0,-44 -15,-18 15,-18"/><polygon points="0,-53 -11,-30 11,-30"/></g>
${[[-8, -12], [7, -15], [-3, -22], [8, -25], [-6, -33], [3, -40], [0, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9" fill="${a}"/>`).join('')}
${miniStar(0, -54, 4, GOLD)}`,
  },

  // Wreaths (origin: centre, hung on the chimney breast)
  {
    id: 'wreath', cat: 'wreaths', name: 'Classic Wreath', color: '#d62839', hit: HIT_WREATH,
    draw: (c) => `${NAIL}${wreathBase()}${[[-30, -22], [30, -24], [-4, -42], [36, 12], [-38, 8]].map(([x, y]) => berryCluster(x, y, '#d62839')).join('')}
<g transform="translate(0 36) scale(1.5)">${bowShape(c)}</g>`,
  },
  {
    id: 'berrywreath', cat: 'wreaths', name: 'Berry Wreath', color: '#d62839', hit: HIT_WREATH,
    draw: (c) => `${NAIL}${wreathBase()}${ring(16, 40, 1.4).map(([x, y]) => berryCluster(x, y, c, 3.2)).join('')}`,
  },
  {
    id: 'baublewreath', cat: 'wreaths', name: 'Bauble Wreath', color: '#e8b931', accent: '#d62839', accentName: 'Second color', hit: HIT_WREATH,
    draw: (c, a) => `${NAIL}${wreathBase()}${ring(14, 40, 1.6)
      .map(([x, y], i) => {
        const attrs = `cx="${r1(x)}" cy="${r1(y)}" r="${i % 3 ? 5.5 : 6.5}"`;
        return `<circle ${attrs} fill="${i % 2 ? a : c}"/>${gloss('circle', attrs)}`;
      })
      .join('')}`,
  },
  {
    id: 'conewreath', cat: 'wreaths', name: 'Pinecone Wreath', color: '#e8b931', hit: HIT_WREATH,
    draw: (c) => `${NAIL}${wreathBase()}${ring(7, 40, 0.8, 0.5)
      .map(([x, y, ang]) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1((ang * 180) / Math.PI + 90)}) scale(.62)">${coneShape('#f4f6fa')}</g>`)
      .join('')}<g transform="translate(0 -40) scale(1.4)">${bowShape(c)}</g>`,
  },
  {
    id: 'frostwreath', cat: 'wreaths', name: 'Frosted Wreath', color: '#2f6fdc', hit: HIT_WREATH,
    draw: (c) => `${NAIL}${wreathBase(true)}${ring(8, 40, 0, 0.3)
      .map(([x, y, ang]) => `<rect x="-3.5" y="-15" width="7" height="30" rx="2" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.6" transform="translate(${r1(x)} ${r1(y)}) rotate(${r1((ang * 180) / Math.PI + 40)})"/>`)
      .join('')}<g transform="translate(0 38) scale(1.4)">${bowShape(c)}</g>`,
  },

  // Mantel garlands (absolute points along the mantel or chimney)
  {
    id: 'pine', cat: 'mgarlands', name: 'Pine Garland', color: '#d62839',
    draw: (c, _a, pts) => `${pineRope(pts)}${every(pts, 40).slice(1).map(([x, y]) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(.75)">${bowShape(c)}</g>`).join('')}`,
  },
  {
    id: 'litpine', cat: 'mgarlands', name: 'Lit Pine Garland', color: MULTI, multi: true,
    draw: (c, _a, pts) => `${pineRope(pts)}${bulbs(pts, c, 11)}`,
  },
  {
    id: 'berrypine', cat: 'mgarlands', name: 'Berry & Pine', color: '#d62839',
    draw: (c, _a, pts) => `${pineRope(pts)}${every(pts, 30)
      .map(([x, y], i) => `<g transform="translate(${r1(x)} ${r1(y + 3)}) rotate(${i % 2 ? 20 : -20}) scale(.5)">${coneShape('#f4f6fa')}</g>`)
      .join('')}${every(pts, 10).map(([x, y], i) => (i % 3 ? berryCluster(x + 2, y - 2, c, 2.6) : '')).join('')}`,
  },
  {
    id: 'bunting', cat: 'mgarlands', name: 'Bunting', color: '#d62839', accent: '#f4f6fa', accentName: 'Second color',
    draw: (c, a, pts) => `<path d="${pathOf(pts)}" fill="none" stroke="#e9dcc6" stroke-width="1.2"/>${every(pts, 11)
      .map(([x, y], i) => {
        const col = i % 2 ? a : c;
        return `<path d="M${r1(x - 7)} ${r1(y)} L${r1(x + 7)} ${r1(y)} L${r1(x)} ${r1(y + 16)}Z" fill="${col}" stroke="${shade(col, -0.3)}" stroke-width="0.6"/>`;
      })
      .join('')}`,
  },
  {
    id: 'ribbonpine', cat: 'mgarlands', name: 'Ribbon-Wrapped Pine', color: '#d62839',
    draw: (c, _a, pts) => `${pineRope(pts)}${pts
      .map((p, i) => {
        if (i % 9 || i === 0 || i === pts.length - 1) return '';
        const [px, py] = pts[i - 1];
        const [nx, ny] = pts[i + 1];
        const ang = (Math.atan2(ny - py, nx - px) * 180) / Math.PI + 55;
        return `<rect x="-2.6" y="-8" width="5.2" height="16" rx="1" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.5" transform="translate(${r1(p[0])} ${r1(p[1])}) rotate(${r1(ang)})"/>`;
      })
      .join('')}`,
  },
  {
    id: 'pearlswag', cat: 'mgarlands', name: 'Pearl Swag', color: '#f4f6fa',
    draw: (c, _a, pts) => `${every(pts, 3)
      .map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.3" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="0.4"/><circle cx="${r1(x - 0.7)}" cy="${r1(y - 0.8)}" r=".8" fill="#fff" opacity=".9"/>`)
      .join('')}${every(pts, 36)
      .slice(1)
      .map(([x, y]) => `<path d="M${r1(x)} ${r1(y + 2)}c-3 4 -3 8 0 11c3 -3 3 -7 0 -11Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="0.5"/>`)
      .join('')}`,
  },
  {
    id: 'paperchain', cat: 'mgarlands', name: 'Paper Chain', color: '#d62839', accent: '#2e9e55', accentName: 'Second color',
    draw: (c, a, pts) => `<g fill="none" stroke-width="2.6">${every(pts, 4)
      .map(([x, y], i) => (i % 2 ? `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="2" ry="4.4" stroke="${a}"/>` : `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="6" ry="3.4" stroke="${c}"/>`))
      .join('')}</g>`,
  },

  // Accents (origin: centre, anywhere in the mantel scene)
  {
    id: 'hollycluster', cat: 'accents', name: 'Holly Cluster', color: '#d62839', hit: HIT_ACCENT,
    draw: (c) => `<g fill="#2a7d3e" stroke="#1b5a2b" stroke-width="0.7">${[15, 165, 90]
      .map((d) => `<path d="${HOLLY_LEAF}" transform="rotate(${d}) scale(1.25)"/>`)
      .join('')}</g>${berryCluster(0, 2, c, 3.6)}${berryCluster(-6, 8, c, 3)}`,
  },
  {
    id: 'mistletoe', cat: 'accents', name: 'Mistletoe', color: '#d62839', hit: HIT_ACCENT,
    draw: (c) => `<path d="M0 -10 Q-2 2 -8 12 M0 -10 Q2 2 8 12 M0 -10 V14" stroke="#6b8f3a" stroke-width="1.6" fill="none"/>
${[[-8, 4, -40], [8, 4, 40], [-4, 14, -20], [5, 15, 25], [-12, 12, -60], [12, 12, 60]]
  .map(([x, y, d]) => `<ellipse cx="${x}" cy="${y}" rx="3.2" ry="8" transform="rotate(${d} ${x} ${y})" fill="#8dbb5e" stroke="#5f8a35" stroke-width="0.7"/>`)
  .join('')}
${[[-2, 6], [2, 7], [0, 3], [-6, 10], [6, 11], [0, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#f7f4e8" stroke="#d9d2b8" stroke-width="0.5"/>`).join('')}
<g transform="translate(0 -13) scale(.85)">${bowShape(c)}</g>`,
  },
  {
    id: 'poinsettia', cat: 'accents', name: 'Poinsettia', color: '#d62839', hit: HIT_ACCENT,
    draw: (c) => {
      const edge = shade(c, -0.35);
      const petals = (n, off, scale, fill, stroke) =>
        Array.from({ length: n }, (_, i) => `<path d="${PETAL}" transform="rotate(${i * (360 / n) + off}) scale(${scale})" fill="${fill}" stroke="${stroke}" stroke-width="0.7"/>`).join('');
      return `${petals(5, 36, 1.08, '#2a7d3e', '#1b5a2b')}${petals(5, 0, 1, c, edge)}
${Array.from({ length: 5 }, (_, i) => `<path d="M0 -3V-17" transform="rotate(${i * 72})" stroke="${shade(c, -0.25)}" stroke-width="0.7"/>`).join('')}
${petals(5, 36, 0.62, shade(c, 0.1), edge)}
${[[0, 0], [-2, -1.5], [2, -1.5], [-1.5, 2], [2, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#e8b931" stroke="#9a7a1a" stroke-width="0.4"/>`).join('')}`;
    },
  },
  { id: 'bigbow', cat: 'accents', name: 'Big Velvet Bow', color: '#d62839', hit: HIT_ACCENT, draw: (c) => `<g transform="scale(1.6)">${bowShape(c)}</g>` },
  {
    id: 'conepair', cat: 'accents', name: 'Pinecone Pair', color: '#f4f6fa', hit: HIT_ACCENT,
    draw: (c) => `<path d="${HOLLY_LEAF}" transform="translate(0 -6) rotate(100) scale(1.1)" fill="#2a7d3e" stroke="#1b5a2b" stroke-width="0.8"/>
${[[-6, 2, -22], [7, 3, 20]].map(([x, y, d]) => `<g transform="translate(${x} ${y}) rotate(${d}) scale(.85)">${coneShape(c)}</g>`).join('')}`,
  },
  {
    id: 'canepair', cat: 'accents', name: 'Candy Cane Pair', color: '#d62839', accent: '#2e9e55', accentName: 'Bow', hit: HIT_ACCENT,
    draw: (c, a) => `<g transform="translate(-4 2) rotate(-18)">${caneShape(c)}</g><g transform="translate(4 2) scale(-1 1) rotate(-18)">${caneShape(c)}</g>
<g transform="translate(0 1) scale(.8)">${bowShape(a)}</g>`,
  },
];

const runnerItems = [
  {
    id: 'runner', name: 'Classic Runner', color: '#8f1d2c', accent: '#e8b931', accentName: 'Border',
    piece: (c, a) => (x, top, w, h) => `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>
<rect x="${r1(x + 2)}" y="${top}" width="2" height="${h}" fill="${a}"/><rect x="${r1(x + w - 4)}" y="${top}" width="2" height="${h}" fill="${a}"/>`,
  },
  {
    id: 'striperunner', name: 'Striped Runner', color: '#24407a', accent: '#f4f6fa', accentName: 'Stripes',
    piece: (c, a) => (x, top, w, h) => `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>${[0.12, 0.3, 0.5, 0.7, 0.88]
      .map((f, k) => `<rect x="${r1(x + w * f - (k === 2 ? 3 : 1.5))}" y="${top}" width="${k === 2 ? 6 : 3}" height="${h}" fill="${a}"/>`)
      .join('')}`,
  },
  {
    id: 'tartanrunner', name: 'Tartan Runner', color: '#2e9e55', accent: '#d62839', accentName: 'Check',
    piece: (c, a) => (x, top, w, h) => `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>
${[0.2, 0.5, 0.8].map((f) => `<rect x="${r1(x + w * f - 3)}" y="${top}" width="6" height="${h}" fill="${a}" opacity=".55"/>`).join('')}
<rect x="${x}" y="${top + h / 2 - 3}" width="${w}" height="6" fill="${a}" opacity=".55"/>
${[0.35, 0.65].map((f) => `<rect x="${r1(x + w * f)}" y="${top}" width="1" height="${h}" fill="${shade(c, -0.45)}"/>`).join('')}
<rect x="${x}" y="${top + h * 0.2}" width="${w}" height="1" fill="#e8b931" opacity=".8"/>`,
  },
  {
    id: 'diamondrunner', name: 'Diamond Runner', color: '#1a9c9c', accent: '#e8b931', accentName: 'Diamonds',
    piece: (c, a) => (x, top, w, h) => {
      const mx = r1(x + w / 2);
      const dw = r1(w * 0.22);
      return `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>
<polygon points="${mx},${top + 3} ${r1(mx + dw)},${top + h / 2} ${mx},${top + h - 4} ${r1(mx - dw)},${top + h / 2}" fill="${a}"/>
<polygon points="${mx},${top + 8} ${r1(mx + dw / 2.4)},${top + h / 2} ${mx},${top + h - 9} ${r1(mx - dw / 2.4)},${top + h / 2}" fill="${c}"/>
<rect x="${r1(x + 2.5)}" y="${top}" width="1.5" height="${h}" fill="${a}"/><rect x="${r1(x + w - 4)}" y="${top}" width="1.5" height="${h}" fill="${a}"/>`;
    },
  },
  {
    id: 'zigzagrunner', name: 'Nordic Runner', color: '#f4f6fa', accent: '#d62839', accentName: 'Pattern',
    piece: (c, a) => (x, top, w, h) => {
      const n = 6;
      const zig = Array.from({ length: n + 1 }, (_, k) => `${r1(x + (w * k) / n)},${top + (k % 2 ? 7 : 15)}`).join(' ');
      return `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}"/>
<polyline points="${zig}" fill="none" stroke="${a}" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="${x}" y="${top + 2}" width="${w}" height="1.5" fill="${a}"/><rect x="${x}" y="${top + h - 5}" width="${w}" height="1.5" fill="${a}"/>`;
    },
  },
];
for (const r of runnerItems) {
  items.push({
    id: r.id, cat: 'runners', name: r.name, color: r.color, accent: r.accent, accentName: r.accentName,
    draw: (c, a, steps) => runner(steps, r.piece(c, a)),
    hit: runnerHit,
  });
}

// Newel toppers (origin: top of the newel post cap)
items.push(
  {
    id: 'newelbow', cat: 'newel', name: 'Cascade Bow', color: '#d62839', hit: '<ellipse cy="6" rx="26" ry="30" fill="transparent"/>',
    draw: (c) => `<path d="M-3 0 C-12 12 0 22 -8 42 L-3 40 C3 22 -6 12 1 0Z" fill="${shade(c, -0.12)}" stroke="${shade(c, -0.35)}" stroke-width="0.7"/>
<path d="M3 0 C10 14 2 26 9 38 L4 38 C-2 26 5 14 -1 0Z" fill="${c}" stroke="${shade(c, -0.35)}" stroke-width="0.7"/>
<g transform="translate(0 -4) scale(1.5)">${bowShape(c)}</g>`,
  },
  {
    id: 'newelwreath', cat: 'newel', name: 'Mini Wreath', color: '#d62839', hit: '<ellipse cy="14" rx="24" ry="26" fill="transparent"/>',
    draw: (c) => `<path d="M0 -2 V6" stroke="${c}" stroke-width="3"/>
<g transform="translate(0 24) scale(.42)">${wreathBase()}${[[-30, -22], [30, -24], [-36, 14]].map(([x, y]) => berryCluster(x, y, '#d62839')).join('')}</g>
<g transform="translate(0 -1) scale(.75)">${bowShape(c)}</g>`,
  },
  {
    id: 'pineapple', cat: 'newel', name: 'Gold Pineapple', color: '#e8b931', hit: '<ellipse cy="-20" rx="18" ry="26" fill="transparent"/>',
    draw: (c) => `<rect x="-5" y="-3" width="10" height="4" rx="1" fill="${shade(c, -0.25)}"/>
<g fill="#2e8b4a" stroke="#1b5a2b" stroke-width="0.6">${[-50, -25, 0, 25, 50]
      .map((d) => `<path d="M0 -26 C-3 -32 -2 -40 0 -46 C2 -40 3 -32 0 -26Z" transform="rotate(${d} 0 -26)"/>`)
      .join('')}</g>
<path d="${PINEAPPLE}" fill="${c}" stroke="${shade(c, -0.4)}" stroke-width="0.7"/>
<g stroke="${shade(c, -0.35)}" stroke-width="0.8" fill="none" clip-path="url(#clip-pineapple)">${[-8, -4, 0, 4, 8]
      .map((o) => `<path d="M${o - 6} -26 L${o + 6} -6"/><path d="M${o + 6} -26 L${o - 6} -6"/>`)
      .join('')}</g>
<path d="${PINEAPPLE}" fill="none" stroke="${shade(c, -0.4)}" stroke-width="1.6"/>
<path d="${PINEAPPLE}" fill="url(#shine)"/>`,
  },
  {
    id: 'newellantern', cat: 'newel', name: 'Post Lantern', color: '#c06a35', hit: '<ellipse cy="-28" rx="18" ry="32" fill="transparent"/>',
    draw: (c) => lanternShape(c),
  },
);

/** SVG defs the item renderers reference (in each item's local coordinates). */
export const ITEM_DEFS = `<clipPath id="clip-r13"><circle r="13"/></clipPath><clipPath id="clip-heart"><path d="${HEARTBOX}"/></clipPath>
<clipPath id="clip-stocking"><path d="${STOCKING}"/></clipPath><clipPath id="clip-pineapple"><path d="${PINEAPPLE}"/></clipPath>
<linearGradient id="cloth" x2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>`;

export const ITEMS = Object.fromEntries(items.map((it) => [it.id, it]));
