// Front door decorations: roof lights hang from the gutter (origin: the middle of the eave, spanning the
// whole house front), door decor from the wreath hook (origin: high on the door), doormats lie on the doorstep
// (origin: the middle of the landing), and bushes and lawn decorations stand on the lawn or the doorstep
// (origin: bottom centre).
import { GOLD, MULTI, RAINBOW, berryCluster, bowShape, coneShape, pathOf, pineRope, shade, standHit, starPoints, wreathBase } from './items.js';
import { PORCH, resample } from './scene.js';

// What lies behind the slot previews: the eave against the night sky, the door, the doorstep.
const EAVE_ART = '<rect x="-200" y="-40" width="400" height="24" fill="#1b3160"/><rect x="-200" y="-18" width="400" height="12" fill="#f2efe8"/><rect x="-200" y="-6" width="400" height="6" fill="#9aa5ae"/><rect x="-200" width="400" height="90" fill="#9c3b32"/>';
const DOOR_TOP = PORCH.door.top - PORCH.wreath.y; // the door leaf's top edge, relative to the wreath hook
const HW = (PORCH.door.x1 - PORCH.door.x0) / 2;
const DOOR_ART = `<rect x="${-HW - 12}" y="${DOOR_TOP - 6}" width="${2 * HW + 24}" height="300" fill="#f2efe8"/><rect x="${-HW}" y="${DOOR_TOP}" width="${2 * HW}" height="300" fill="#1f5a3a"/>
<rect x="${-HW + 8}" y="${DOOR_TOP + 12}" width="${HW - 12}" height="52" fill="#1a4c31"/><rect x="4" y="${DOOR_TOP + 12}" width="${HW - 12}" height="52" fill="#1a4c31"/>
<rect x="${-HW + 8}" y="${DOOR_TOP + 76}" width="${HW - 12}" height="66" fill="#1a4c31"/><rect x="4" y="${DOOR_TOP + 76}" width="${HW - 12}" height="66" fill="#1a4c31"/>`;
const STEP_ART = '<path d="M-64 -9H64L70 7H-70Z" fill="#d0cabf"/><rect x="-70" y="7" width="140" height="14" fill="#bdb6aa"/>';

export const PORCH_CATEGORIES = [
  { id: 'roofline', scenes: ['porch'], layer: 'outdoor', slot: true, slotVerb: 'lights up the roof!', name: 'Roof Lights', short: 'Roof', icon: 'c9lights', iconView: '-58 -4 76 36', view: '-90 -30 180 80', previewArt: EAVE_ART, tape: '#e8b931' },
  { id: 'doordecor', scenes: ['porch'], layer: 'outdoor', slot: true, slotVerb: 'dresses the front door!', name: 'Door Decor', short: 'Door', icon: 'doorwreath', iconView: '-44 -48 88 96', view: '-66 -82 132 160', previewArt: DOOR_ART, tape: '#2e9e55' },
  { id: 'doormats', scenes: ['porch'], layer: 'outdoor', slot: true, slotVerb: 'rolls out on the doorstep!', name: 'Doormats', short: 'Mats', icon: 'welcomemat', iconView: '-44 -10 88 20', view: '-56 -22 112 46', previewArt: STEP_ART, tape: '#c06a35' },
  { id: 'bushes', scenes: ['porch'], name: 'Bushes', short: 'Bushes', icon: 'boxwood', iconView: '-44 -66 88 70', view: '-70 -122 140 128', tape: '#1f6e3a' },
  { id: 'yard', scenes: ['porch'], name: 'Lawn Decor', short: 'Lawn', icon: 'bigsnowman', iconView: '-40 -126 80 130', view: '-70 -164 140 170', tape: '#d62839' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const colAt = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="${r1(rx * 0.14 + 2)}" fill="#3d5470" opacity=".28"/>`;
const SNOW = '#f7fafd';

/** Deterministic noise in [0, 1), so foliage looks hand-made but never reshuffles between renders. */
function rnd(i, s = 0) {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const LEAVES = ['#1f5a33', '#2a7240', '#3a8a4e'];

/** A slim evergreen bough along points 2 apart: a dark core bristling with needles. */
function bough(pts, w = 6) {
  const paths = ['', '', ''];
  pts.forEach(([x, y], i) => {
    if (i % 2) return;
    for (let k = 0; k < 3; k++) {
      const a = rnd(i, k) * Math.PI * 2;
      const len = 3 + rnd(i, k + 5) * 3;
      paths[(i + k) % 3] += `M${r1(x)} ${r1(y)}l${r1(Math.cos(a) * len)} ${r1(Math.sin(a) * len)}`;
    }
  });
  return `<path d="${pathOf(pts)}" fill="none" stroke="#174d2b" stroke-width="${w}" stroke-linecap="round"/><g fill="none" stroke-width="1.8" stroke-linecap="round">${paths.map((d, j) => `<path d="${d}" stroke="${LEAVES[j]}"/>`).join('')}</g>`;
}

/** A twinkling light: glow, socket and bulb. */
const twinkle = (x, y, col, i, r = 2.4) => {
  const delay = `animation-delay:-${((i * 0.53) % 1.8).toFixed(2)}s`;
  return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r * 2.6}" fill="${col}" class="glow" style="${delay}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${col}" class="bulb" style="${delay}"/>`;
};

// ---------- roof lights (x -200..200 along the gutter, y 0 at its bottom edge) ----------

const CLIP = 40; // a light clip every 40 along the gutter
/** The light strand, sagging `sag` between clips; points 2 apart. */
const strand = (sag, y0 = 2) =>
  Array.from({ length: 201 }, (_, i) => {
    const x = -200 + i * 2;
    const t = ((x + 200) % CLIP) / CLIP;
    return [x, y0 + sag * 4 * t * (1 - t)];
  });
const wire = (pts, c = '#1d3524') => `<path d="M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}" fill="none" stroke="${c}" stroke-width="1.3"/>`;
const C9 = 'M0 1C-4.2 3 -5.4 8 -3.6 12.6C-2.2 16 2.2 16 3.6 12.6C5.4 8 4.2 3 0 1Z';
/** Big old-fashioned bulbs, every `step` points along the strand. */
const c9s = (pts, colorOf, step = 12) =>
  pts
    .filter((_, i) => i % step === step / 2)
    .map(([x, y], i) => {
      const col = colorOf(i);
      const delay = `animation-delay:-${((i * 0.53) % 1.8).toFixed(2)}s`;
      return `<g transform="translate(${r1(x)} ${r1(y)})"><circle cy="9" r="13" fill="${col}" class="glow" style="${delay}"/><rect x="-2.4" y="-2" width="4.8" height="4" rx="1" fill="#2b3a2e"/>
<path d="${C9}" fill="${col}" stroke="${shade(col, -0.3)}" stroke-width=".6" class="bulb" style="${delay}"/><path d="M-1.6 5Q-2.6 8 -1.8 11" stroke="#fff" stroke-width="1.2" opacity=".55" fill="none"/></g>`;
    })
    .join('');
const ROOF_HIT = '<rect x="-200" y="-10" width="400" height="50" fill="transparent"/>';

const ROOFLINE = [
  {
    id: 'c9lights', name: 'Classic C9 Bulbs', color: MULTI, multi: true,
    draw: (c) => {
      const pts = strand(9);
      return `${wire(pts)}${c9s(pts, (i) => colAt(c, i))}`;
    },
  },
  {
    id: 'twinklelights', name: 'Twinkle Lights', color: '#f4f6fa', multi: true,
    draw: (c) => {
      const hi = strand(6);
      const lo = strand(14, 4);
      const lights = (pts, k) => pts.filter((_, i) => i % 5 === k).map(([x, y], i) => twinkle(x, y + 1, colAt(c, i + k), i + k, 1.8)).join('');
      return `${wire(hi)}${wire(lo)}${lights(hi, 0)}${lights(lo, 2)}`;
    },
  },
  {
    id: 'icicles', name: 'Icicle Lights', color: '#f4f6fa', multi: true,
    draw: (c) => {
      const lens = [12, 26, 18, 34, 14, 28, 20, 10, 30, 16];
      const drops = Array.from({ length: 50 }, (_, i) => [-197 + i * 8, lens[i % lens.length]]);
      return `${wire([[-200, 2], [200, 2]], '#e9edf2')}<path d="${drops.map(([x, len]) => `M${x} 2V${2 + len}`).join('')}" stroke="#e9edf2" stroke-width=".9"/>
${drops.flatMap(([x, len], i) => Array.from({ length: Math.floor(len / 8) }, (_, k) => twinkle(x, 10 + k * 8, colAt(c, i), i * 3 + k, 1.5))).join('')}`;
    },
  },
  {
    id: 'peppermint', name: 'Peppermint Bulbs', color: '#d62839',
    draw: (c) => {
      const pts = strand(10);
      return `${wire(pts)}${c9s(pts, (i) => (i % 2 ? '#f4f6fa' : c), 10)}`;
    },
  },
  {
    id: 'eavegarland', name: 'Pine Garland', color: '#d62839',
    draw: (c) => {
      const pts = resample(strand(12, 4), 2);
      return `${pineRope(pts)}${pts.filter((_, i) => i % 40 === 20).map(([x, y]) => `<g transform="translate(${r1(x)} ${r1(y)}) scale(.9)">${bowShape(c)}</g>`).join('')}
${pts.filter((_, i) => i % 40 === 0).map(([x, y]) => berryCluster(x, y + 2, '#b3202e', 2.6)).join('')}`;
    },
  },
  {
    id: 'starstrand', name: 'Star Strand', color: '#e8b931',
    draw: (c) => {
      const pts = strand(5);
      return `${wire(pts)}${pts
        .filter((_, i) => i % 12 === 6)
        .map(([x, y], i) => {
          const drop = y + (i % 2 ? 12 : 22);
          return `<path d="M${r1(x)} ${r1(y)}V${r1(drop - 6)}" stroke="#e9edf2" stroke-width=".8"/><circle cx="${r1(x)}" cy="${r1(drop)}" r="13" fill="#ffcf7a" class="halo"/>
<polygon transform="translate(${r1(x)} ${r1(drop)})" points="${starPoints(7, 3)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><polygon transform="translate(${r1(x)} ${r1(drop)})" points="${starPoints(3.4, 1.5)}" fill="#fff8d0" opacity=".8"/>`;
        })
        .join('')}`;
    },
  },
];

// ---------- door decor (origin: the hook, high on the door) ----------

const WREATH_HIT = `<rect x="${-HW - 6}" y="${DOOR_TOP}" width="${2 * HW + 12}" height="${-DOOR_TOP + 64}" fill="transparent"/>`;
/** The ribbon a wreath hangs from, over the top of the door. */
const hanger = (c, to = -26) => `<path d="M-3 ${DOOR_TOP}V${to}M3 ${DOOR_TOP}V${to}" stroke="${c}" stroke-width="3.4"/><path d="M0 ${DOOR_TOP}V${to}" stroke="${shade(c, -0.25)}" stroke-width="1"/>`;
/** `n` points evenly around a circle of radius `r`. */
const circlePts = (r, n) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r]);
const smallWreath = (frost = false) => `<g transform="scale(.66)">${wreathBase(frost)}</g>`;
const gloss = (x, y, r) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#shade)"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="url(#shine)"/>`;
const SLEIGH_BELL = (x, y) => `<circle cx="${x}" cy="${y}" r="6.4" fill="${GOLD}" stroke="#9a7a1a" stroke-width=".8"/>${gloss(x, y, 6.4)}<path d="M${x - 4} ${y + 1.5}H${x + 4}" stroke="#5a4510" stroke-width="1.4" stroke-linecap="round"/><circle cx="${x}" cy="${y + 3.6}" r="1.2" fill="#5a4510"/>`;

const DOOR_DECOR = [
  {
    id: 'doorwreath', name: 'Classic Wreath', color: '#d62839',
    draw: (c) => `${hanger(c)}${smallWreath()}${[[-20, -16], [20, -17], [-3, -28], [24, 8], [-25, 6]].map(([x, y]) => berryCluster(x, y, '#d62839', 2.6)).join('')}
<path d="M-4 28L-12 54L-6 51L-3 56L2 30Z M4 28L12 54L6 51L3 56L-2 30Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><g transform="translate(0 25) scale(1.25)">${bowShape(c)}</g>
<g transform="translate(0 ${DOOR_TOP + 6}) scale(.7)">${bowShape(c)}</g>`,
  },
  {
    id: 'litwreath', name: 'Lit Wreath', color: MULTI, multi: true,
    draw: (c) => `${hanger('#d62839')}${smallWreath()}${circlePts(26, 14).map(([x, y], i) => twinkle(x, y, colAt(c, i), i, 2.4)).join('')}
<g transform="translate(0 ${DOOR_TOP + 6}) scale(.7)">${bowShape('#d62839')}</g><g transform="translate(0 25)">${bowShape('#d62839')}</g>`,
  },
  {
    id: 'ornamentwreath', name: 'Ornament Wreath', color: '#e8b931', accent: '#d62839', accentName: 'Second color',
    draw: (c, a) => `${hanger(a)}<circle r="26" fill="none" stroke="#174d2b" stroke-width="12"/>${circlePts(26, 16)
      .map(([x, y], i) => {
        const r = i % 3 ? 5.4 : 6.6;
        const col = i % 2 ? a : c;
        return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${col}"/>${gloss(x, y, r)}`;
      })
      .join('')}${circlePts(18, 12).map(([x, y], i) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${i % 2 ? 3 : 3.8}" fill="${i % 2 ? c : a}"/>${gloss(x, y, i % 2 ? 3 : 3.8)}`).join('')}
<g transform="translate(0 -30)">${bowShape(a)}</g>`,
  },
  {
    id: 'magnoliawreath', name: 'Magnolia Wreath', color: '#c9a227',
    draw: (c) => `${hanger(c)}${circlePts(25, 18)
      .map(([x, y], i) => {
        const ang = r1((Math.atan2(y, x) * 180) / Math.PI + 90 + (i % 2 ? 24 : -24));
        const top = i % 3 !== 1;
        return `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="5.4" ry="12" transform="rotate(${ang} ${r1(x)} ${r1(y)})" fill="${top ? '#2f5a35' : '#9a6a3a'}" stroke="${top ? '#1e3e24' : '#6b4526'}" stroke-width=".7"/>`;
      })
      .join('')}${circlePts(25, 18).filter((_, i) => i % 3 === 0).map(([x, y]) => `<path d="M${r1(x * 0.8)} ${r1(y * 0.8)}L${r1(x * 1.15)} ${r1(y * 1.15)}" stroke="#4f7a4a" stroke-width=".7"/>`).join('')}
<path d="M-4 30L-10 54L-5 51L-2 56L2 31Z M4 30L10 54L5 51L2 56L-2 31Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><g transform="translate(0 27) scale(1.15)">${bowShape(c)}</g>`,
  },
  {
    id: 'doorswag', name: 'Evergreen Swag', color: '#d62839',
    draw: (c) => {
      const sprays = [[-20, 46], [-10, 58], [0, 64], [10, 58], [20, 46], [-6, 40], [6, 40]].map(([x, y]) => bough(resample([[0, -10], [x * 0.5, y * 0.45], [x, y]], 2), 9)).join('');
      return `${hanger(c, -14)}${sprays}${[[-8, 30, -18], [8, 34, 16], [0, 48, 0]].map(([x, y, d]) => `<g transform="translate(${x} ${y}) rotate(${d}) scale(.6)">${coneShape('#f4f6fa')}</g>`).join('')}
${berryCluster(-12, 14, '#b3202e', 2.4)}${berryCluster(12, 18, '#b3202e', 2.4)}<g transform="translate(0 -12) scale(1.35)">${bowShape(c)}</g>`;
    },
  },
  {
    id: 'giftdoor', name: 'Gift-Wrapped Door', color: '#d62839',
    hit: `<rect x="${-HW - 4}" y="${DOOR_TOP}" width="${2 * HW + 8}" height="${PORCH.door.bottom - PORCH.door.top}" fill="transparent"/>`,
    draw: (c) => {
      const h = PORCH.door.bottom - PORCH.door.top;
      return `<rect x="-6" y="${DOOR_TOP}" width="12" height="${h}" fill="${c}"/><rect x="${-HW}" y="-6" width="${2 * HW}" height="12" fill="${c}"/>
<path d="M-6 ${DOOR_TOP}V${DOOR_TOP + h}M6 ${DOOR_TOP}V${DOOR_TOP + h}M${-HW} -6H${HW}M${-HW} 6H${HW}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-2 4L-14 40L-8 37L-5 43L3 6Z M2 4L14 40L8 37L5 43L-3 6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><g transform="scale(2.1)">${bowShape(c)}</g>
<g transform="translate(22 22) rotate(12)"><path d="M0 -6H18V6H0L-5 0Z" fill="#f7f1e1" stroke="#c9bfa6" stroke-width=".6"/><circle cx="-1.5" r="1.2" fill="#c9bfa6"/>
<text x="8.5" y="2" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="5.6" fill="${c}">To: All</text></g>`;
    },
  },
  {
    id: 'sleighbells', name: 'Sleigh Bell Strap', color: '#8f1d2c',
    draw: (c) => `<rect x="-6" y="${DOOR_TOP + 4}" width="12" height="${60 - DOOR_TOP}" rx="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-6 63l6 8l6 -8Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
${[-48, -26, -4, 18, 40].map((y) => SLEIGH_BELL(0, y)).join('')}<g transform="translate(0 ${DOOR_TOP + 8}) scale(1.1)">${bowShape('#2e7d46')}</g>
<path d="M-8 ${DOOR_TOP + 12}l-6 16 4 -1 2 3 4 -14Z M8 ${DOOR_TOP + 12}l6 16 -4 -1 -2 3 -4 -14Z" fill="#2e7d46" stroke="#1b5a2b" stroke-width=".6"/>`,
  },
];

// ---------- doormats (origin: the middle of the landing; the mat's top surface recedes from y 5 to y -5) ----------

const MAT_HIT = '<path d="M-44 -10H44L48 10H-48Z" fill="transparent"/>';
/** A point on the mat: u across (-1..1), v back to front (0..1). */
const matPt = (u, v) => [r1(u * (36 + 4 * v)), r1(-5 + 10 * v)];
const quad = (u0, u1, v0, v1, fill) => `<path d="M${[matPt(u0, v0), matPt(u1, v0), matPt(u1, v1), matPt(u0, v1)].map((p) => p.join(' ')).join('L')}Z" fill="${fill}"/>`;
const mat = (c, inner = '') => `<path d="M-40 5H40V6.8H-40Z" fill="${shade(c, -0.4)}"/>${quad(-1, 1, 0, 1, c)}${inner}`;
const border = (col, inset = 0.08) => `<path d="M${[matPt(-1 + inset, 0.18), matPt(1 - inset, 0.18), matPt(1 - inset, 0.86), matPt(-1 + inset, 0.86)].map((p) => p.join(' ')).join('L')}Z" fill="none" stroke="${col}" stroke-width=".9"/>`;
const matText = (txt, col, size = 6.4, font = "'Trebuchet MS', Arial, sans-serif", extra = 'font-weight="700"') =>
  `<text y="${r1(2.6 / 0.62)}" transform="scale(1 .62)" text-anchor="middle" font-family="${font}" ${extra} font-size="${size}" letter-spacing=".6" fill="${col}">${txt}</text>`;

const DOORMATS = [
  { id: 'welcomemat', name: 'Welcome Mat', color: '#c9955a', accent: '#3b2a1e', accentName: 'Letters', draw: (c, a) => mat(c, `${border(a)}${matText('WELCOME', a)}`) },
  {
    id: 'plaidmat', name: 'Buffalo Check Mat', color: '#b3202e',
    draw: (c) => mat(c, Array.from({ length: 12 }, (_, i) => [0, 1].map((j) => ((i + j) % 2 ? quad(-1 + i / 6, -1 + (i + 1) / 6, j / 2, (j + 1) / 2, '#26262a') : '')).join('')).join('')),
  },
  { id: 'hohomat', name: 'Ho Ho Ho Mat', color: '#d62839', accent: '#f4f6fa', accentName: 'Letters', draw: (c, a) => mat(c, `${border(a)}${matText('HO HO HO', a, 6.8)}`) },
  {
    id: 'snowmat', name: 'Let It Snow Mat', color: '#24407a', accent: '#f4f6fa', accentName: 'Letters',
    draw: (c, a) => mat(c, `${matText('LET IT SNOW', a, 5.6)}${[[-32, -1], [-28, 3], [30, -1], [26, 3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="${a}"/>`).join('')}`),
  },
  {
    id: 'merrymat', name: 'Merry Christmas Mat', color: '#2e7d46', accent: '#e8b931', accentName: 'Letters',
    draw: (c, a) => mat(c, `${border(a, 0.05)}${matText('Merry Christmas', a, 6.6, 'Georgia, serif', 'font-style="italic"')}${berryCluster(-31, 0, '#d62839', 1.1)}${berryCluster(31, 0, '#d62839', 1.1)}`),
  },
];

// ---------- bushes (origin: bottom centre) ----------

/** A snowy leafy mound, `rx` wide and `h` tall: a dark body with clumps of lighter leaves on top. */
function shrub(rx, h, seed = 0, shadow = true) {
  const ry = h / 2;
  const clumps = Array.from({ length: Math.round(rx * 0.7) }, (_, i) => {
    const a = rnd(i, seed) * Math.PI * 2;
    const d = Math.sqrt(rnd(i, seed + 1)) * 0.8;
    const x = Math.cos(a) * rx * d;
    const y = -ry + Math.sin(a) * ry * d - 2;
    return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(5 + rnd(i, seed + 2) * 5)}" fill="${LEAVES[1 + (y < -ry ? 1 : 0)]}"/>`;
  }).join('');
  const snow = `<path d="M${r1(-rx * 0.72)} ${r1(-ry * 1.62)}Q${r1(-rx * 0.4)} ${r1(-h - 3)} 0 ${r1(-h - 2)}Q${r1(rx * 0.4)} ${r1(-h - 3)} ${r1(rx * 0.72)} ${r1(-ry * 1.62)}Q${r1(rx * 0.4)} ${r1(-ry * 1.5)} ${r1(rx * 0.2)} ${r1(-ry * 1.66)}Q0 ${r1(-ry * 1.48)} ${r1(-rx * 0.3)} ${r1(-ry * 1.62)}Q${r1(-rx * 0.5)} ${r1(-ry * 1.5)} ${r1(-rx * 0.72)} ${r1(-ry * 1.62)}Z" fill="${SNOW}"/>`;
  return `${shadow ? SHADOW(rx + 4) : ''}<ellipse cy="${r1(-ry)}" rx="${rx}" ry="${r1(ry)}" fill="${LEAVES[0]}"/>${clumps}${snow}`;
}

/** Points scattered over a shrub's face, for lights. */
const shrubDots = (rx, h, n, seed) =>
  Array.from({ length: n }, (_, i) => {
    const a = rnd(i, seed) * Math.PI * 2;
    const d = 0.25 + Math.sqrt(rnd(i, seed + 1)) * 0.65;
    return [Math.cos(a) * rx * d, -h / 2 + Math.sin(a) * (h / 2) * d];
  });

/** A snowy evergreen cone, `h` tall and `w` wide, standing on `base`. */
function cone(w, h, base = 0) {
  const tiers = [[0, 0.5], [0.3, 0.38], [0.56, 0.26]];
  return tiers
    .map(([up, half]) => {
      const bottom = base - h * up;
      const top = base - h * (up + 0.46);
      return `<path d="M0 ${r1(top)}L${r1(w * half)} ${r1(bottom)}Q0 ${r1(bottom + 5)} ${r1(-w * half)} ${r1(bottom)}Z" fill="${LEAVES[up ? 1 : 0]}" stroke="#174d2b" stroke-width=".8"/>
<path d="M0 ${r1(top)}L${r1(w * half * 0.5)} ${r1(top + (bottom - top) * 0.45)}Q0 ${r1(top + (bottom - top) * 0.36)} ${r1(-w * half * 0.5)} ${r1(top + (bottom - top) * 0.45)}Z" fill="${SNOW}"/>`;
    })
    .join('');
}

const pot = (c, w, h) => `<path d="M${-w / 2} ${-h}H${w / 2}L${r1(w * 0.38)} 0H${r1(-w * 0.38)}Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><rect x="${-w / 2 - 2}" y="${-h - 4}" width="${w + 4}" height="6" rx="1.5" fill="${shade(c, 0.1)}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<rect x="${r1(w * 0.12)}" y="${-h + 2}" width="${r1(w * 0.22)}" height="${h - 3}" fill="#000" opacity=".12"/>`;

const BUSHES = [
  {
    id: 'boxwood', name: 'Round Boxwood', color: '#d62839', hit: standHit(70, 56),
    draw: (c) => `${shrub(34, 54, 1)}<g transform="translate(0 -34) scale(1.1)">${bowShape(c)}</g>`,
  },
  {
    id: 'netshrub', name: 'Net-Lit Shrub', color: MULTI, multi: true, hit: standHit(76, 60),
    draw: (c) => {
      const net = [];
      for (let y = -54; y <= -8; y += 9) for (let x = -32 + ((y / 9) % 2 ? 0 : 4.5); x <= 32; x += 9) if ((x / 36) ** 2 + ((y + 30) / 30) ** 2 < 0.9) net.push([x, y]);
      return `${shrub(38, 58, 3)}<path d="${net.map(([x, y]) => `M${x - 4.5} ${y}l4.5 4.5 4.5 -4.5`).join('')}" stroke="#2b3a2e" stroke-width=".6" fill="none" opacity=".7"/>${net.map(([x, y], i) => twinkle(x, y, colAt(c, i), i, 2)).join('')}`;
    },
  },
  {
    id: 'juniper', name: 'Snowy Juniper', color: '#d62839', hit: standHit(56, 104),
    draw: (c) => `${SHADOW(26)}<rect x="-4" y="-10" width="8" height="10" fill="#5a3a24"/>${cone(56, 100, -6)}
${[[-10, -24], [12, -36], [-6, -52], [8, -66], [-2, -80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c}"/>${gloss(x, y, 3.4)}`).join('')}`,
  },
  {
    id: 'hollybush', name: 'Holly Bush', color: '#d62839', hit: standHit(76, 60),
    draw: (c) => {
      const leaf = 'M0 0Q-4 -5 -13 -4L-11 -2L-14 0L-11 2L-13 4Q-4 5 0 0Z';
      return `${shrub(38, 58, 5)}${shrubDots(36, 56, 18, 7).map(([x, y], i) => `<path d="${leaf}" transform="translate(${r1(x)} ${r1(y)}) rotate(${Math.round(rnd(i, 9) * 360)})" fill="#1b5a2b" stroke="#0f3a1a" stroke-width=".6"/>`).join('')}
${shrubDots(32, 56, 9, 11).map(([x, y]) => berryCluster(x, y, c, 2.4)).join('')}`;
    },
  },
  {
    id: 'spiraltopiary', name: 'Spiral Topiary', color: MULTI, multi: true, accent: '#b3202e', accentName: 'Pot', hit: standHit(44, 112),
    draw: (c, a) => {
      const tiers = Array.from({ length: 6 }, (_, i) => {
        const w = 20 - i * 2.6;
        return `<ellipse cx="${i % 2 ? 2 : -2}" cy="${-40 - i * 13}" rx="${r1(w)}" ry="7.4" fill="${LEAVES[1 + (i % 2)]}" stroke="#174d2b" stroke-width=".8"/>`;
      }).join('');
      const spiral = Array.from({ length: 13 }, (_, i) => [Math.sin(i * 1.4) * (18 - i * 1.2), -38 - i * 6.2]);
      return `${SHADOW(18)}<rect x="-2" y="-40" width="4" height="12" fill="#5a3a24"/>${pot(a, 30, 28)}${tiers}<path d="M0 -122L0 -110" stroke="#174d2b" stroke-width="2"/>
${spiral.map(([x, y], i) => twinkle(x, y, colAt(c, i), i, 2)).join('')}`;
    },
  },
  {
    id: 'balltopiary', name: 'Ball Topiary Urn', color: '#d62839', hit: standHit(50, 112),
    draw: (c) => `${SHADOW(18)}<path d="M-12 0H12L9 -8H-9Z" fill="#3a3f45"/><path d="M-18 -30H18Q16 -12 6 -10V-8H-6V-10Q-16 -12 -18 -30Z" fill="#454b52" stroke="#2a2e33" stroke-width=".8"/><rect x="-20" y="-34" width="40" height="5" rx="2" fill="#565d65"/>
<rect x="-2" y="-92" width="4" height="60" fill="#5a3a24"/><g transform="translate(0 -32)">${shrub(18, 34, 9, false)}</g><g transform="translate(0 -86)">${shrub(13, 26, 13, false)}</g>
<g transform="translate(0 -72) scale(.8)">${bowShape(c)}</g>`,
  },
  {
    id: 'lithedge', name: 'Lit Hedge', color: MULTI, multi: true, hit: standHit(124, 50),
    draw: (c) => {
      const lights = Array.from({ length: 21 }, (_, i) => [-56 + i * 5.6, -42 + Math.sin(i * 0.9) * 3 + (i % 2) * 14]);
      return `${SHADOW(60)}<rect x="-60" y="-46" width="120" height="46" rx="12" fill="${LEAVES[0]}"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${r1(-54 + rnd(i, 21) * 108)}" cy="${r1(-40 + rnd(i, 22) * 34)}" r="${r1(5 + rnd(i, 23) * 4)}" fill="${LEAVES[1 + (i % 2)]}"/>`).join('')}
<path d="M-60 -38Q-58 -50 -44 -50H44Q58 -50 60 -38Q50 -44 38 -40Q26 -46 12 -41Q-2 -46 -16 -41Q-30 -46 -42 -40Q-52 -44 -60 -38Z" fill="${SNOW}"/>
<path d="M${lights.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}" stroke="#2b3a2e" stroke-width=".8" fill="none"/>${lights.map(([x, y], i) => twinkle(x, y, colAt(c, i), i, 2.2)).join('')}`;
    },
  },
];

// ---------- lawn decorations (origin: bottom centre) ----------

const caneStake = (x, h, c, i) => {
  const d = `M${x} 0V${-h}a9 9 0 0 0 -18 0`;
  return `<path d="${d}" fill="none" stroke="${edgeOf(c)}" stroke-width="8.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="6.6" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${c}" stroke-width="6.6" stroke-dasharray="5 5" stroke-dashoffset="${i * 3}"/><circle cx="${x}" cy="${-h + 8}" r="8" fill="${c}" class="glow"/>`;
};

const DEER = `M-20 -46Q-34 -48 -32 -60Q-30 -70 -14 -68H20Q34 -68 34 -56Q34 -46 22 -46Z
M-24 -48L-28 -22L-26 0M-14 -46L-12 -22L-14 0M16 -46L20 -22L18 0M26 -48L30 -22L32 0M34 -60L41 -65
M-26 -64L-34 -86M-18 -68L-28 -90M-34 -86Q-46 -84 -54 -88Q-56 -94 -48 -96Q-40 -98 -28 -90
M-34 -96L-32 -112L-26 -120M-32 -110L-40 -118M-30 -96L-22 -106L-14 -110M-22 -106L-20 -116M-28 -92L-22 -98`;

const YARD = [
  {
    id: 'bigsnowman', name: 'Snowman', color: '#d62839', accent: '#26262a', accentName: 'Hat', hit: standHit(64, 122),
    draw: (c, a) => `${SHADOW(30)}<path d="M-26 -78L-48 -100M-44 -96l-6 -2M-44 -96l-1 -7M26 -78L50 -94M46 -91l6 -1M46 -91l1 -6" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/>
${[[-26, 26], [-64, 19], [-92, 14]].map(([cy, r]) => `<circle cy="${cy}" r="${r}" fill="${SNOW}" stroke="#c4d4e2" stroke-width="1.4"/><circle cx="${r1(r * 0.3)}" cy="${r1(cy + r * 0.25)}" r="${r1(r * 0.7)}" fill="#dfe8f2" opacity=".55"/>`).join('')}
${[-56, -66, -36, -22].map((y) => `<circle cy="${y}" r="2.4" fill="#26262a"/>`).join('')}<circle cx="-5" cy="-96" r="2.2" fill="#26262a"/><circle cx="5" cy="-96" r="2.2" fill="#26262a"/><path d="M0 -92L15 -89L0 -87Z" fill="#f08a24"/>
${[-4, -1.5, 1.5, 4].map((x) => `<circle cx="${x * 2}" cy="${r1(-85 - Math.abs(x) * 0.6)}" r="1.1" fill="#26262a"/>`).join('')}
<path d="M-15 -82Q0 -74 15 -82V-75Q0 -67 -15 -75Z" fill="${c}"/><path d="M6 -76L16 -74L15 -52L7 -54Z" fill="${c}"/><path d="M8 -58H15M8 -63H15" stroke="${shade(c, 0.4)}" stroke-width="1.2"/>
<rect x="-18" y="-108" width="36" height="5" rx="2" fill="${a}"/><rect x="-12" y="-126" width="24" height="19" fill="${a}"/><rect x="-12" y="-112" width="24" height="4" fill="${c}"/>`,
  },
  {
    id: 'lightdeer', name: 'Light-Up Reindeer', color: '#f4f6fa', accent: '#d62839', accentName: 'Nose', hit: standHit(92, 118),
    draw: (c, a) => `${SHADOW(34)}<path d="${DEER}" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" class="glow"/>
<path d="${DEER}" fill="none" stroke="#5f6d7a" stroke-width="1.6" stroke-linejoin="round"/><path d="${DEER}" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-dasharray=".1 6" class="bulb"/>
<circle cx="-55" cy="-90" r="7" fill="${a}" class="glow"/><circle cx="-55" cy="-90" r="3.2" fill="${a}"/>`,
  },
  {
    id: 'canestakes', name: 'Candy Cane Stakes', color: '#d62839', hit: standHit(70, 84),
    draw: (c) => `${SHADOW(34)}${caneStake(-22, 58, c, 0)}${caneStake(5, 74, c, 1)}${caneStake(30, 50, c, 2)}
<path d="M-46 0Q-38 -6 -28 -2Q-16 -7 -4 -2Q8 -7 20 -2Q30 -6 36 0Z" fill="${SNOW}"/>`,
  },
  {
    id: 'luminarias', name: 'Luminarias', color: '#d9b98c', hit: standHit(84, 30),
    draw: (c) => `${SHADOW(40)}${[-28, 0, 28]
      .map((x, i) => `<circle cx="${x}" cy="-12" r="16" fill="#ffcf7a" class="halo" style="animation-delay:-${i * 0.7}s"/><path d="M${x - 9} 0L${x - 8} -22H${x + 8}L${x + 9} 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="M${x - 8} -22l2 -3H${x + 6}l2 3Z" fill="${shade(c, 0.12)}" stroke="${edgeOf(c)}" stroke-width=".6"/><polygon transform="translate(${x} -12)" points="${starPoints(4.6, 2)}" fill="#ffe08a"/>
<path d="M${x + 3} -22V0" stroke="${shade(c, -0.15)}" stroke-width="1"/>`)
      .join('')}`,
  },
  {
    id: 'yardsled', name: 'Sled of Gifts', color: '#d62839', accent: '#e8b931', accentName: 'Gifts', hit: standHit(96, 62),
    draw: (c, a) => `${SHADOW(46)}<path d="M-44 -4H36Q50 -4 50 -18" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-30 -4V-12M20 -4V-12" stroke="${c}" stroke-width="3"/>
<rect x="-44" y="-17" width="86" height="6" rx="2" fill="#a0673f" stroke="#6b4226" stroke-width=".8"/><path d="M-36 -17V-11M-18 -17V-11M0 -17V-11M18 -17V-11M36 -17V-11" stroke="#6b4226" stroke-width=".8"/>
<rect x="-34" y="-45" width="28" height="28" fill="${a}"/><rect x="-22" y="-45" width="4" height="28" fill="#f4f6fa"/><g transform="translate(-20 -46) scale(.7)">${bowShape('#f4f6fa')}</g>
<rect x="-4" y="-37" width="36" height="20" fill="#2e7d46"/><rect x="12" y="-37" width="4" height="20" fill="${a}"/><rect x="-4" y="-29" width="36" height="4" fill="${a}"/><g transform="translate(14 -38) scale(.7)">${bowShape(a)}</g>
<rect x="-10" y="-58" width="18" height="14" fill="#f4f6fa"/><rect x="-3" y="-58" width="4" height="14" fill="${c}"/>`,
  },
  {
    id: 'yardnutcracker', name: 'Giant Nutcracker', color: '#d62839', accent: '#24407a', accentName: 'Trousers', hit: standHit(46, 132),
    draw: (c, a) => `${SHADOW(22)}<rect x="-18" y="-6" width="36" height="6" rx="1.5" fill="#26262a"/><rect x="-12" y="-30" width="10" height="24" fill="#26262a"/><rect x="2" y="-30" width="10" height="24" fill="#26262a"/>
<rect x="-12" y="-50" width="24" height="22" fill="${a}"/><rect x="-1" y="-50" width="2" height="20" fill="${shade(a, -0.3)}"/>
<rect x="-14" y="-86" width="28" height="38" rx="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><rect x="-14" y="-56" width="28" height="5" fill="#26262a"/><rect x="-3" y="-57" width="6" height="7" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
<path d="M-6 -84V-60M6 -84V-60" stroke="${GOLD}" stroke-width="1.4"/>${[-78, -72, -66].map((y) => `<circle cx="-6" cy="${y}" r="1.2" fill="${GOLD}"/><circle cx="6" cy="${y}" r="1.2" fill="${GOLD}"/>`).join('')}
<rect x="-22" y="-86" width="8" height="30" rx="4" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><rect x="14" y="-86" width="8" height="30" rx="4" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><circle cx="-18" cy="-55" r="4" fill="#f4f6fa"/><circle cx="18" cy="-55" r="4" fill="#f4f6fa"/>
<rect x="-17" y="-90" width="10" height="5" rx="2.5" fill="${GOLD}"/><rect x="7" y="-90" width="10" height="5" rx="2.5" fill="${GOLD}"/>
<rect x="-11" y="-108" width="22" height="22" rx="3" fill="#f3c9a3"/><path d="M-11 -94Q0 -82 11 -94V-86H-11Z" fill="#f4f6fa"/><rect x="-5" y="-94" width="10" height="3" fill="#26262a"/>
<circle cx="-5" cy="-100" r="1.6" fill="#26262a"/><circle cx="5" cy="-100" r="1.6" fill="#26262a"/><circle cx="-7" cy="-96" r="2" fill="#ff6fa8" opacity=".5"/><circle cx="7" cy="-96" r="2" fill="#ff6fa8" opacity=".5"/><path d="M0 -100v5" stroke="#d9a27a" stroke-width="2.4" stroke-linecap="round"/>
<rect x="-12" y="-132" width="24" height="26" rx="3" fill="#26262a"/><rect x="-12" y="-112" width="24" height="4" fill="${GOLD}"/><path d="M0 -132q-6 -8 0 -16q6 8 0 16Z" fill="${c}"/>`,
  },
  {
    id: 'penguins', name: 'Penguin Pair', color: '#2f6fdc', hit: standHit(66, 54),
    draw: (c) => {
      const penguin = (x, s, flip) => `<g transform="translate(${x} 0) scale(${flip ? -s : s} ${s})"><ellipse cx="-6" cy="-1.5" rx="5" ry="2" fill="#f08a24"/><ellipse cx="6" cy="-1.5" rx="5" ry="2" fill="#f08a24"/>
<path d="M-15 -4Q-20 -30 -10 -44Q0 -54 10 -44Q20 -30 15 -4Q0 2 -15 -4Z" fill="#26262a"/><path d="M-9 -6Q-13 -26 -6 -34Q0 -40 6 -34Q13 -26 9 -6Q0 -2 -9 -6Z" fill="#f4f6fa"/>
<path d="M-15 -30Q-22 -20 -18 -12" stroke="#26262a" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M15 -30Q22 -20 18 -12" stroke="#26262a" stroke-width="5" stroke-linecap="round" fill="none"/>
<circle cx="-4" cy="-44" r="1.6" fill="#fff"/><circle cx="4" cy="-44" r="1.6" fill="#fff"/><path d="M-3 -40H3L0 -36Z" fill="#f08a24"/>
<path d="M-11 -34Q0 -28 11 -34V-30Q0 -24 -11 -30Z" fill="${c}"/><path d="M4 -30L11 -29L9 -18L4 -20Z" fill="${c}"/></g>`;
      return `${SHADOW(30)}${penguin(-14, 1, false)}${penguin(17, 0.78, true)}`;
    },
  },
  {
    id: 'lamppost', name: 'Garland Lamppost', color: '#d62839', hit: standHit(40, 146),
    draw: (c) => {
      const twist = resample(Array.from({ length: 31 }, (_, i) => [Math.sin(i * 0.7) * 4, -8 - i * 3.6]), 2);
      return `${SHADOW(16)}<rect x="-9" y="-8" width="18" height="8" rx="1.5" fill="#26302f"/><rect x="-3.5" y="-120" width="7" height="114" fill="#26302f"/>${bough(twist)}
<circle cy="-132" r="30" fill="#ffcf7a" class="halo"/><rect x="-10" y="-123" width="20" height="4" rx="1" fill="#26302f"/><path d="M-9 -144H9L7 -122H-7Z" fill="#ffe7a3" stroke="#26302f" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M0 -144V-122" stroke="#26302f" stroke-width="1.2"/><path d="M-14 -144H14L0 -156Z" fill="#26302f"/><circle cy="-158" r="2.4" fill="#26302f"/>
<g transform="translate(0 -116) scale(1.1)">${bowShape(c)}</g><path d="M-3 -114L-9 -96L-5 -98L-3 -94L1 -112Z M3 -114L9 -96L5 -98L3 -94L-1 -112Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>`;
    },
  },
];

// ---------- catalog ----------

export const PORCH_ITEMS = [
  ...ROOFLINE.map((it) => ({ ...it, cat: 'roofline', hit: ROOF_HIT })),
  ...DOOR_DECOR.map((it) => ({ hit: WREATH_HIT, ...it, cat: 'doordecor' })),
  ...DOORMATS.map((it) => ({ ...it, cat: 'doormats', hit: MAT_HIT })),
  ...BUSHES.map((it) => ({ ...it, cat: 'bushes' })),
  ...YARD.map((it) => ({ ...it, cat: 'yard' })),
];
