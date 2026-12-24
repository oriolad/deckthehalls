// Bedroom closet decorations. Fancy clothes and wraps dress the dressmaker's form (origin: the base of its
// neck); hats sit on its neck cap (origin: the top of the cap); hanging clothes hook onto the wardrobe rod
// (origin: the rod); accessories and closet decor stand on a surface (origin: bottom centre).
import { GOLD, MULTI, RAINBOW, berryCluster, bowShape, candleFlame, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { DRESS_FORM_ART, FORM_BUST_ART, HAT_RISE, resample } from './scene.js';

const HAT_VIEW = [-40, -64, 80, 100];
const ROD_ART = '<rect x="-38" y="-2" width="76" height="4" rx="2" fill="#c9a227"/><rect x="-38" y="-1.6" width="76" height="1.2" rx=".6" fill="#ecd27a"/>';

export const CLOSET_CATEGORIES = [
  { id: 'outfits', scenes: ['closet'], slot: true, slotVerb: 'goes on the dress form!', name: 'Fancy Clothes', short: 'Outfits', icon: 'velvetgown', iconView: '-84 24 168 238', view: '-84 -32 168 318', previewArt: DRESS_FORM_ART, tape: '#8f1d2c' },
  { id: 'wraps', scenes: ['closet'], slot: true, slotVerb: 'finishes the look!', name: 'Wraps & Jewels', short: 'Jewels', icon: 'pearls', iconView: '-22 -8 44 44', view: '-54 -30 108 190', previewArt: FORM_BUST_ART, tape: '#ff6fa8' },
  {
    id: 'hats', scenes: ['closet'], slot: true, slotVerb: 'tops off the look!', name: 'Hats & Tiaras', short: 'Hats', icon: 'tophat', iconView: '-28 -52 56 60', view: HAT_VIEW.join(' '), tape: '#24407a',
    previewArt: `<clipPath id="closet-pv-bust"><rect x="${HAT_VIEW[0]}" y="${HAT_VIEW[1]}" width="${HAT_VIEW[2]}" height="${HAT_VIEW[3]}"/></clipPath><g clip-path="url(#closet-pv-bust)"><g transform="translate(0 ${HAT_RISE})">${FORM_BUST_ART}</g></g>`,
  },
  { id: 'wardrobe', scenes: ['closet'], name: 'Hanging Clothes', short: 'Hangers', icon: 'reddress', view: '-38 -12 76 148', previewArt: ROD_ART, tape: '#2e9e55' },
  { id: 'accessories', scenes: ['closet'], name: 'Accessories', short: 'Accessories', icon: 'handbag', view: '-28 -46 56 50', tape: '#e8b931' },
  { id: 'closetdecor', scenes: ['closet'], name: 'Closet Decor', short: 'Decor', icon: 'tabletree', view: '-32 -60 64 64', tape: '#1a9c9c' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const colAt = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.4" fill="#000" opacity=".22"/>`;
const SHIRT = '#fbfaf6';

/** A repeating pattern whose id carries its colors, so previews and the room never share an id with different content. */
function pattern(name, cols, w, h, body) {
  const id = `closet-${name}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}">${body}</pattern>` };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/><path d="${d}" fill="url(#${pat.id})"/>`;

/** Points along a quadratic curve. */
const quad = ([x0, y0], [x1, y1], [x2, y2], n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2];
  });

/** Fur or fluff: overlapping tufts every `step` along a polyline. */
const fluff = (pts, c, r = 4, step = r * 0.7) =>
  resample(pts, step)
    .map(([x, y], i) => `<circle cx="${r1(x + ((i * 7) % 5) * 0.3 - 0.6)}" cy="${r1(y + ((i * 3) % 4) * 0.3 - 0.4)}" r="${r1(r * (0.85 + ((i * 5) % 4) * 0.08))}" fill="${i % 3 ? c : shade(c, -0.07)}"/>`)
    .join('');

/** Feathers: little tilted plumes in three tones around every point of a polyline. */
const feathers = (pts, c) =>
  resample(pts, 3.2)
    .map(([x, y], i) =>
      [0, 1, 2]
        .map((k) => {
          const a = (i * 47 + k * 71) % 180;
          const dx = r1(Math.cos(a) * 3);
          const dy = r1(Math.sin(a) * 3);
          return `<ellipse cx="${r1(x + dx)}" cy="${r1(y + dy)}" rx="5.4" ry="2" transform="rotate(${a} ${r1(x + dx)} ${r1(y + dy)})" fill="${[shade(c, 0.25), c, shade(c, -0.14)][(i + k) % 3]}"/>`;
        })
        .join(''),
    )
    .join('');

const sparkle = (x, y, s, c) =>
  `<path d="M${x} ${r1(y - s)}Q${x} ${y} ${r1(x + s)} ${y}Q${x} ${y} ${x} ${r1(y + s)}Q${x} ${y} ${r1(x - s)} ${y}Q${x} ${y} ${x} ${r1(y - s)}Z" fill="${c}"/>`;

const pearl = (x, y, c, r = 2.1) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}" stroke="${shade(c, -0.25)}" stroke-width=".4"/><circle cx="${r1(x - r * 0.3)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.35)}" fill="#fff" opacity=".9"/>`;

const HOLLY = 'M0 0Q-5 -7 -18 -6L-16 -3L-19 -1L-16 1L-18 4Q-7 5 0 0Z';
const holly = (x, y, s, rot) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="${HOLLY}" fill="#2e7d46" stroke="#1f5a33" stroke-width=".6"/>`;

// ---------- fancy clothes (origin: base of the form's neck; waist at y 88, the podium top at y 254) ----------

// Bodices that follow the form.
const STRAPLESS = 'M-34 36Q-24 26 -12 30Q-4 32 0 38Q4 32 12 30Q24 26 34 36L34 44Q32 70 22 88Q0 92 -22 88Q-32 70 -34 44Z';
const SCOOP = 'M-14 0Q-30 0 -37 8Q-41 14 -36 26Q-35 36 -34 44Q-32 70 -22 88Q0 92 22 88Q32 70 34 44Q35 36 36 26Q41 14 37 8Q30 0 14 0Q0 24 -14 0Z';
const SLEEVELESS = 'M-14 0Q-24 0 -28 6Q-30 16 -32 30Q-34 38 -34 44Q-32 70 -22 88Q0 92 22 88Q32 70 34 44Q34 38 32 30Q30 16 28 6Q24 0 14 0Q0 14 -14 0Z';
const OUTFIT_HIT = '<path d="M-42 -4H42L86 258H-86Z" fill="transparent"/>';

/** `n` hem waves along y, from x0 to x1. */
function hem(x0, x1, y, n, wave) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const xa = x0 + ((x1 - x0) * i) / n;
    const xb = x0 + ((x1 - x0) * (i + 1)) / n;
    d += `Q${r1((xa + xb) / 2)} ${r1(y + wave)} ${r1(xb)} ${y}`;
  }
  return d;
}

/** A skirt from the waist (half-width w0 at y0) to a wavy hem (half-width w1 at y1); `bell` rounds it out. */
function skirt(w0, y0, w1, y1, { n = 7, wave = 4, bell = 0.6 } = {}) {
  const bx = r1(w0 + (w1 - w0) * bell);
  const by = r1(y0 + (y1 - y0) * 0.45);
  return `M${w0} ${y0}Q${bx} ${by} ${w1} ${y1}${hem(w1, -w1, y1, n, wave)}Q${-bx} ${by} ${-w0} ${y0}Z`;
}

/** Fold lines down a skirt. */
const folds = (w0, y0, w1, y1, n, c) =>
  `<path d="${Array.from({ length: n - 1 }, (_, i) => {
    const t = (i + 1) / n;
    const x0 = r1(-w0 + 2 * w0 * t);
    const x1 = r1(-w1 + 2 * w1 * t);
    return `M${x0} ${y0 + 4}Q${r1(x0 + (x1 - x0) * 0.3)} ${r1((y0 + y1) / 2)} ${x1} ${y1 - 2}`;
  }).join('')}" stroke="${shade(c, -0.25)}" stroke-width="1.4" fill="none" opacity=".55"/>`;

const SKIRT_SPARKS = [[-40, 142], [-12, 122], [22, 134], [46, 172], [-52, 198], [-8, 178], [30, 214], [-30, 232], [58, 238], [8, 246], [-62, 244], [40, 112]];

const OUTFITS = [
  {
    id: 'velvetgown', name: 'Velvet Ball Gown', color: '#8f1d2c', accent: '#e8b931', accentName: 'Sash',
    draw: (c, a) => `<path d="${skirt(22, 86, 80, 254, { n: 8, wave: 5, bell: 0.85 })}" fill="${shade(c, -0.05)}"/>${folds(22, 86, 80, 254, 8, c)}
<path d="M-62 246Q-44 160 -14 94" stroke="#fff" stroke-opacity=".12" stroke-width="12" fill="none" stroke-linecap="round"/>
${SKIRT_SPARKS.map(([x, y], i) => sparkle(x, y, i % 3 ? 2.2 : 3.2, a)).join('')}
<path d="${STRAPLESS}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><path d="M-20 38Q-12 60 -7 86M20 38Q12 60 7 86" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none"/>
<path d="M-26 40Q-28 60 -22 80" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/>
<path d="M-23 82Q0 88 23 82L23 92Q0 98 -23 92Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><g transform="translate(-14 90) scale(.6)">${bowShape(a)}</g>`,
  },
  {
    id: 'sequindress', name: 'Sequin Party Dress', color: '#e8b931', accent: '#f4f6fa', accentName: 'Sparkle',
    draw: (c, a) => {
      const body = 'M-30 30Q0 24 30 30L34 44Q32 70 23 88Q21 96 25 106Q34 122 35 140L37 172Q0 178 -37 172L-35 140Q-34 122 -25 106Q-21 96 -23 88Q-32 70 -34 44Z';
      const pat = pattern('sequin', [c, a], 6, 6, `<circle cx="1.5" cy="1.5" r="1.3" fill="${a}" opacity=".55"/><circle cx="4.5" cy="4.5" r="1.3" fill="${shade(c, 0.35)}" opacity=".85"/><circle cx="4.5" cy="1.5" r=".9" fill="${shade(c, -0.25)}" opacity=".5"/>`);
      const fringe = Array.from({ length: 25 }, (_, i) => {
        const x = -36 + i * 3;
        return `M${x} 172l${r1(x * 0.06)} 22`;
      }).join('');
      return `<defs>${pat.def}</defs><path d="M-17 1L-26 31M17 1L26 31" stroke="${shade(c, -0.2)}" stroke-width="1.6"/>
<path d="${fringe}" stroke="${c}" stroke-width="1.8"/><path d="${fringe}" stroke="${a}" stroke-width=".6" stroke-dasharray="1 3" opacity=".8"/>
${withPattern(body, c, pat)}<path d="${body}" fill="none" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-22 40Q-28 100 -28 166" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none"/>${[[-14, 60], [18, 110], [-6, 150]].map(([x, y]) => sparkle(x, y, 4, '#fff')).join('')}`;
    },
  },
  {
    id: 'mrsclaus', name: 'Mrs. Claus Dress', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur',
    draw: (c, a) => `<path d="${skirt(22, 86, 62, 212, { n: 6, wave: 3, bell: 0.6 })}" fill="${shade(c, -0.05)}"/>${folds(22, 86, 62, 212, 6, c)}
${fluff(quad([-63, 212], [0, 220], [63, 212], 20), a, 5)}
<path d="${SCOOP}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
${[-1, 1].map((s) => `<ellipse cx="${s * 38}" cy="16" rx="9" ry="12" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><path d="M${s * 34} 8Q${s * 40} 16 ${s * 35} 26" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none"/>${fluff([[s * 31, 27], [s * 45, 27]], a, 3.2)}`).join('')}
${fluff(quad([-15, 0], [0, 24], [15, 0], 10), a, 3.4, 3)}
${[38, 52, 66].map((y) => `<circle cy="${y}" r="2.2" fill="${a}" stroke="${shade(a, -0.25)}" stroke-width=".5"/>`).join('')}
<path d="M-23 82Q0 88 23 82V91Q0 97 -23 91Z" fill="#2b2522"/><rect x="-6" y="82" width="12" height="11" rx="1.5" fill="none" stroke="${GOLD}" stroke-width="2"/>`,
  },
  {
    id: 'tuxedo', name: 'Velvet Tuxedo', color: '#24407a', accent: '#d62839', accentName: 'Bow tie',
    draw: (c, a) => {
      const jacket = 'M-10 0Q-30 0 -38 8Q-42 14 -37 26Q-36 36 -35 44Q-33 70 -24 88Q-22 96 -26 106Q-36 124 -35 140L-33 160L-3 162L0 100L3 162L33 160L35 140Q36 124 26 106Q22 96 24 88Q33 70 35 44Q36 36 37 26Q42 14 38 8Q30 0 10 0Z';
      const lapel = (s) => `<path d="M${s * 10} 0Q${s * 22} 30 ${s * 1} 76L${s * 4} 80Q${s * 30} 40 ${s * 15} 0Z" fill="${shade(c, -0.28)}"/><path d="M${s * 14} 6Q${s * 21} 30 ${s * 8} 60" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" fill="none"/>`;
      return `<path d="${jacket}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".9"/><path d="M-10 0L0 76L10 0Z" fill="${SHIRT}"/><path d="M0 14V72" stroke="#d9d4c8" stroke-width=".8"/>
${[28, 42, 56].map((y) => `<circle cy="${y}" r="1.2" fill="#2b2522"/>`).join('')}${lapel(-1)}${lapel(1)}
<path d="M0 8L-10 2.5V13.5Z M0 8L10 2.5V13.5Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cy="8" r="2.2" fill="${shade(a, -0.15)}"/>
<circle cy="88" r="2.2" fill="${shade(c, -0.45)}"/><circle cy="98" r="2.2" fill="${shade(c, -0.45)}"/>
<path d="M-31 62H-17" stroke="${shade(c, -0.3)}" stroke-width="1.2"/><path d="M-29 62L-27 55L-24 59L-21 54L-19 62Z" fill="${a}"/>
<path d="M-31 120H-13M13 120H31" stroke="${shade(c, -0.3)}" stroke-width="1.6"/><path d="M-30 30Q-32 90 -26 150" stroke="#fff" stroke-opacity=".14" stroke-width="5" fill="none"/>`;
    },
  },
  {
    id: 'tartandress', name: 'Tartan Party Dress', color: '#b3202e', accent: '#2e7d46', accentName: 'Check',
    draw: (c, a) => {
      const pat = pattern('tartan', [c, a], 24, 24, `<rect width="24" height="7" fill="${a}" opacity=".45"/><rect width="7" height="24" fill="${a}" opacity=".45"/>
<rect y="15" width="24" height="1.4" fill="#e8b931" opacity=".7"/><rect x="15" width="1.4" height="24" fill="#e8b931" opacity=".7"/><rect y="3" width="24" height="1" fill="#000" opacity=".25"/><rect x="3" width="1" height="24" fill="#000" opacity=".25"/>`);
      const sk = skirt(22, 86, 64, 198, { n: 6, wave: 4, bell: 0.75 });
      return `<defs>${pat.def}</defs><path d="${skirt(22, 86, 66, 204, { n: 14, wave: 3, bell: 0.75 })}" fill="${SHIRT}" stroke="#d9d4c8" stroke-width=".6"/>
${withPattern(sk, c, pat)}<path d="${sk}" fill="none" stroke="${edgeOf(c)}" stroke-width=".8"/>${folds(22, 86, 64, 198, 6, c)}
${withPattern(SLEEVELESS, c, pat)}<path d="${SLEEVELESS}" fill="none" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-1 3Q-6 15 -17 10Q-19 4 -14 0Z M1 3Q6 15 17 10Q19 4 14 0Z" fill="${SHIRT}" stroke="#d9d4c8" stroke-width=".6"/>
<path d="M-23 82Q0 88 23 82V89Q0 95 -23 89Z" fill="#2b2522"/><g transform="translate(0 86) scale(.55)">${bowShape('#2b2522')}</g>`;
    },
  },
  {
    id: 'snowqueen', name: 'Snow Queen Gown', color: '#8fd6f5', accent: '#f4f6fa', accentName: 'Snowflakes',
    draw: (c, a) => {
      const gown = `M-34 36Q-24 26 -12 30Q-4 32 0 38Q4 32 12 30Q24 26 34 36L34 44Q32 70 22 88Q20 96 24 106Q33 124 32 146Q30 180 36 206Q52 236 68 254${hem(68, -68, 254, 7, 4)}Q-52 236 -36 206Q-30 180 -32 146Q-33 124 -24 106Q-20 96 -22 88Q-32 70 -34 44Z`;
      const cape = `M-30 2Q-52 100 -84 254${hem(-84, 84, 254, 9, 4)}Q52 100 30 2Q0 -6 -30 2Z`;
      return `<path d="${cape}" fill="${a}" opacity=".3"/><path d="${cape}" fill="none" stroke="${a}" stroke-width="1" opacity=".7"/>
<path d="${gown}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><path d="M-22 40Q-30 120 -24 200Q-34 226 -50 246" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/>
${[[-14, 60, 0.3], [16, 128, 0.36], [-12, 176, 0.3], [24, 224, 0.42], [-38, 234, 0.36], [-68, 196, 0.32], [66, 170, 0.3], [8, 96, 0.24]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${snowflakeShape(a, 1.6)}</g>`).join('')}
${[[-4, 140], [10, 190], [-22, 214], [46, 244], [-50, 120], [58, 120]].map(([x, y]) => sparkle(x, y, 2.6, '#fff')).join('')}
<path d="M-34 36Q-24 26 -12 30Q-4 32 0 38Q4 32 12 30Q24 26 34 36" stroke="${a}" stroke-width="2" fill="none" stroke-dasharray=".1 3.4" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'furcoat', name: 'Faux Fur Coat', color: '#f4f6fa', accent: '#8f1d2c', accentName: 'Belt',
    draw: (c, a) => {
      const coat = 'M-12 0Q-30 0 -38 8Q-44 16 -40 30Q-38 60 -36 88Q-40 140 -52 226Q0 234 52 226Q40 140 36 88Q38 60 40 30Q44 16 38 8Q30 0 12 0Z';
      const tufts = [[-26, 50], [-18, 130], [-30, 180], [-14, 196], [22, 60], [28, 140], [16, 170], [30, 206], [-24, 112], [20, 116]]
        .map(([x, y]) => `M${x} ${y}q2 -3 4 0`)
        .join('');
      return `<path d="${coat}" fill="${c}" stroke="${shade(c, -0.2)}" stroke-width="1"/><path d="M-4 24L-6 230H6L4 24Z" fill="${shade(a, -0.1)}"/>
<path d="${tufts}" stroke="${shade(c, -0.18)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
${fluff([[-5, 30], [-7, 228]], c, 4.4)}${fluff([[5, 30], [7, 228]], c, 4.4)}${fluff(quad([-53, 226], [0, 236], [53, 226], 20), c, 5)}
<path d="M-37 92Q0 98 37 92V100Q0 106 -37 100Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><g transform="translate(0 96) scale(.6)">${bowShape(a)}</g>
${fluff(quad([-32, 6], [0, 44], [32, 6], 14), c, 7, 5)}${fluff(quad([-14, 0], [0, -6], [14, 0], 6), c, 6, 5)}`;
    },
  },
  {
    id: 'tutu', name: 'Sugar Plum Tutu', color: '#ff6fa8', accent: '#e8b931', accentName: 'Sparkle',
    draw: (c, a) => {
      const layer = (rx, ry, cy, col) =>
        `<path d="M${Array.from({ length: 48 }, (_, i) => {
          const t = (i / 48) * Math.PI * 2;
          const k = i % 2 ? 0.84 : 1;
          return `${r1(Math.cos(t) * rx * k)} ${r1(cy + Math.sin(t) * ry * k)}`;
        }).join('L')}Z" fill="${col}" opacity=".92"/>`;
      return `<path d="${STRAPLESS}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><path d="M-22 88Q-20 96 -24 106Q-34 124 -33 138L-30 148Q0 154 30 148L33 138Q34 124 24 106Q20 96 22 88Z" fill="${shade(c, -0.1)}"/>
<path d="M-20 38Q-12 60 -7 86M20 38Q12 60 7 86" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none"/>
${layer(82, 22, 122, shade(c, 0.45))}${layer(76, 18, 114, shade(c, 0.25))}${layer(66, 14, 106, c)}
<path d="M-60 108Q0 126 60 108" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>
${Array.from({ length: 9 }, (_, i) => pearl(-24 + i * 6, 34 - Math.abs(i - 4) * 1.4 + (i === 4 ? 4 : 0), a, 1.6)).join('')}
${[[-48, 110], [-20, 118], [10, 112], [38, 120], [60, 106], [-6, 60], [14, 74]].map(([x, y], i) => sparkle(x, y, i % 2 ? 2.4 : 3.4, a)).join('')}
<polygon transform="translate(0 70)" points="${starPoints(5, 2.2)}" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/>`;
    },
  },
];

// ---------- wraps & jewels (origin: base of the form's neck) ----------

const WRAPS = [
  {
    id: 'pearls', name: 'Pearl Necklace', color: '#f4f6fa', hit: '<path d="M-16 -4Q0 64 16 -4" fill="none" stroke="transparent" stroke-width="16"/>',
    draw: (c) => `${quad([-10, -3], [0, 28], [10, -3], 13).map(([x, y]) => pearl(x, y, c)).join('')}${quad([-13, -1], [0, 52], [13, -1], 19).map(([x, y]) => pearl(x, y, c)).join('')}
<path d="M0 26.5Q4 31 0 37Q-4 31 0 26.5Z" fill="${c}" stroke="${shade(c, -0.25)}" stroke-width=".4"/><circle cx="-1" cy="31" r=".9" fill="#fff"/>`,
  },
  {
    id: 'boa', name: 'Feather Boa', color: '#ff6fa8', hit: '<path d="M-28 150Q-34 30 -6 -2H6Q30 20 24 118" fill="none" stroke="transparent" stroke-width="22"/>',
    draw: (c) => feathers(quad([-28, 150], [-34, 30], [-6, -2], 20), c) + feathers([[-6, -2], [0, -4], [6, -2]], c) + feathers(quad([6, -2], [30, 20], [24, 118], 16), c),
  },
  {
    id: 'furstole', name: 'Fur Stole', color: '#f4f6fa', accent: '#d62839', accentName: 'Brooch',
    hit: '<path d="M-48 -6H48V50H-48Z" fill="transparent"/>',
    draw: (c, a) => {
      const stole = 'M-6 -3Q-30 -3 -42 10Q-48 24 -44 40Q-30 48 -16 38Q-6 30 0 32Q6 30 16 38Q30 48 44 40Q48 24 42 10Q30 -3 6 -3Z';
      return `<path d="${stole}" fill="${c}" stroke="${shade(c, -0.18)}" stroke-width="1"/>${fluff([[-44, 40], [-30, 45], [-16, 38], [0, 32], [16, 38], [30, 45], [44, 40]], c, 4.4)}
${fluff([[-43, 12], [-30, 0], [-8, -3]], c, 4)}${fluff([[8, -3], [30, 0], [43, 12]], c, 4)}
<path d="M-34 14q2 -3 4 0M-24 26q2 -3 4 0M22 20q2 -3 4 0M32 30q2 -3 4 0" stroke="${shade(c, -0.18)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<circle cy="31" r="5" fill="${GOLD}"/><circle cy="31" r="3.4" fill="${a}"/><circle cx="-1" cy="30" r="1" fill="#fff" opacity=".8"/>`;
    },
  },
  {
    id: 'scarf', name: 'Cashmere Scarf', color: '#d62839', accent: '#f4f6fa', accentName: 'Stripes',
    hit: '<path d="M-24 -8H32V122H-24Z" fill="transparent"/>',
    draw: (c, a) => {
      const pat = pattern('scarf', [a], 12, 12, `<rect y="2" width="12" height="3" fill="${a}"/>`);
      const left = 'M-12 6L-21 116H-5L3 10Z';
      const right = 'M3 9L14 92H29L14 3Z';
      const fringe = (x0, x1, y) => `<path d="${Array.from({ length: 6 }, (_, i) => `M${r1(x0 + ((x1 - x0) * i) / 5)} ${y}v7`).join('')}" stroke="${c}" stroke-width="1.4"/>`;
      return `<defs>${pat.def}</defs>${fringe(14.5, 28.5, 92)}${withPattern(right, shade(c, -0.08), pat)}${fringe(-20.5, -5.5, 116)}${withPattern(left, c, pat)}
<path d="M-15 -4Q0 6 15 -4L17 7Q0 19 -17 7Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cx="-3" cy="12" rx="8" ry="6" fill="${shade(c, -0.06)}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="M-10 14Q-4 8 4 14" stroke="${edgeOf(c)}" stroke-width=".8" fill="none"/>`;
    },
  },
  {
    id: 'bibnecklace', name: 'Jeweled Bib Necklace', color: '#8fd6f5', accent: '#e8b931', accentName: 'Setting',
    hit: '<path d="M-24 -6H24V50H-24Z" fill="transparent"/>',
    draw: (c, a) => {
      const gem = (x, y, r, drop) => `${drop ? `<path d="M${r1(x)} ${r1(y + r)}q${r1(r * 1.1)} ${r1(r * 1.6)} 0 ${r1(r * 2.8)}q${r1(-r * 1.1)} ${r1(-r * 1.2)} 0 ${r1(-r * 2.8)}Z" fill="${c}" stroke="${a}" stroke-width=".6"/>` : ''}
<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r + 0.8)}" fill="${a}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${c}"/><circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.3)}" fill="#fff" opacity=".85"/>`;
      return `<path d="M-10 -2Q0 5 10 -2" stroke="${a}" stroke-width="2.4" fill="none"/>
${quad([-13, 1], [0, 30], [13, 1], 8).map(([x, y], i) => gem(x, y, 1.8, i % 2)).join('')}${quad([-18, 4], [0, 52], [18, 4], 10).slice(1, -1).map(([x, y], i) => gem(x, y, 2.2, !(i % 2))).join('')}
<path d="M0 22L6 29L0 38L-6 29Z" fill="${c}" stroke="${a}" stroke-width="1.6"/><path d="M0 24L3 29L0 34Z" fill="#fff" opacity=".5"/>`;
    },
  },
  {
    id: 'sash', name: 'Holiday Sash', color: '#e8b931', accent: '#d62839', accentName: 'Rosette',
    hit: '<path d="M30 0L-26 126" fill="none" stroke="transparent" stroke-width="24"/>',
    draw: (c, a) => `<path d="M24 -1L35 9L-20 130L-32 121Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><path d="M28 2L-27 124" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
<text transform="translate(2 64) rotate(-65.2)" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="8" fill="${a}">Merry</text>
<path d="M-30 124L-36 150L-31 147L-28 152L-25 126Z M-22 124L-16 150L-21 147L-24 152L-27 126Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>
${Array.from({ length: 10 }, (_, i) => { const t = (i / 10) * Math.PI * 2; return `<circle cx="${r1(-26 + Math.cos(t) * 7)}" cy="${r1(122 + Math.sin(t) * 7)}" r="3.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/>`; }).join('')}
<circle cx="-26" cy="122" r="5" fill="${c}"/><polygon transform="translate(-26 122)" points="${starPoints(3.6, 1.6)}" fill="${a}"/>`,
  },
  {
    id: 'corsage', name: 'Holly Corsage', color: '#d62839', accent: '#e8b931', accentName: 'Ribbon', hit: '<circle cx="-20" cy="30" r="17" fill="transparent"/>',
    draw: (c, a) => `<g transform="translate(-20 30)">${holly(0, 0, 0.8, 30)}${holly(0, 0, 0.8, 150)}${holly(0, 0, 0.7, 270)}
<g transform="translate(0 6) scale(.42)">${bowShape(a)}</g>${berryCluster(0, -1, c, 2.6)}</g>`,
  },
];

// ---------- hats & tiaras (origin: top of the neck cap) ----------

const HAT_HIT = '<rect x="-28" y="-56" width="56" height="62" fill="transparent"/>';

const HATS = [
  {
    id: 'tophat', name: 'Top Hat', color: '#2b2522', accent: '#d62839', accentName: 'Band',
    draw: (c, a) => `<ellipse cy="-2" rx="22" ry="5" fill="${shade(c, -0.1)}"/><path d="M-14 -3L-15.5 -42Q0 -46 15.5 -42L14 -3Q0 0 -14 -3Z" fill="${c}" stroke="${shade(c, 0.15)}" stroke-width=".6"/>
<ellipse cy="-42" rx="15.5" ry="3.4" fill="${shade(c, 0.18)}"/><path d="M-14.2 -11Q0 -8 14.2 -11L14.6 -18Q0 -15 -14.6 -18Z" fill="${a}"/>
<path d="M-22 -2Q0 7 22 -2Q0 3 -22 -2Z" fill="${shade(c, 0.12)}"/><path d="M-9 -38V-8" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>
${holly(9, -14, 0.5, -20)}${holly(9, -14, 0.5, 200)}${berryCluster(9, -15, '#d62839', 1.6)}`,
  },
  {
    id: 'tiara', name: 'Sparkling Tiara', color: '#b8c2cc', accent: '#8fd6f5', accentName: 'Jewels',
    draw: (c, a) => {
      const crown = 'M-15 0L-13 -9L-9 -4L-5 -15L-1.6 -6L0 -24L1.6 -6L5 -15L9 -4L13 -9L15 0Q0 -5 -15 0Z';
      return `<path d="${crown}" fill="${c}" opacity=".35"/><path d="${crown}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-15 0Q0 -5 15 0" stroke="${shade(c, -0.25)}" stroke-width="2.4" fill="none"/>
${[[-13, -9, 1.6], [-5, -15, 2], [0, -24, 2.8], [5, -15, 2], [13, -9, 1.6], [-8, -2, 1.3], [8, -2, 1.3]].map(([x, y, r]) => pearl(x, y, a, r)).join('')}
${sparkle(-10, -20, 3, '#fff')}${sparkle(11, -22, 2.4, '#fff')}`;
    },
  },
  {
    id: 'velvetsanta', name: 'Velvet Santa Hat', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur',
    draw: (c, a) => `<path d="M-17 -8Q-14 -36 4 -44Q22 -50 30 -34Q34 -24 30 -15Q26 -26 18 -30Q16 -20 17 -8Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-8 -14Q-4 -32 8 -38" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none"/>
${fluff([[-19, -5], [19, -5]], a, 5.4, 4)}<circle cx="30" cy="-13" r="6.4" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".6"/>`,
  },
  {
    id: 'fascinator', name: 'Feather Fascinator', color: '#8e4bc4', accent: '#e8b931', accentName: 'Feathers',
    draw: (c, a) => {
      const plume = (rot) => `<g transform="rotate(${rot} 4 -8)"><path d="M4 -8Q18 -28 8 -52Q2 -28 4 -8Z" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width=".5"/><path d="M4 -8Q12 -30 8 -50" stroke="${shade(a, -0.3)}" stroke-width=".6" fill="none"/></g>`;
      return `${plume(-18)}${plume(10)}${plume(32)}<g transform="rotate(-14 -2 -5)"><ellipse cx="-2" cy="-5" rx="16" ry="5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cx="-2" cy="-7" rx="10" ry="3.4" fill="${shade(c, 0.15)}"/></g>
<path d="M-18 -4Q-22 8 -14 16M-12 -6Q-14 8 -6 16M-18 2Q-10 4 -4 2M-18 9Q-11 11 -6 10" stroke="#2b2522" stroke-width=".5" fill="none" opacity=".55"/>
<circle cx="3" cy="-9" r="3" fill="${GOLD}"/><circle cx="2.2" cy="-9.8" r="1" fill="#fff" opacity=".7"/>`;
    },
  },
  {
    id: 'antlerband', name: 'Reindeer Antlers', color: '#a0703f', accent: '#e8b931', accentName: 'Bells',
    draw: (c, a) => {
      const side = (s) => `<path d="M${s * 8} -9Q${s * 14} -22 ${s * 10} -36M${s * 11} -20Q${s * 18} -22 ${s * 22} -29M${s * 11} -29Q${s * 6} -33 ${s * 5} -39" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<ellipse cx="${s * 16}" cy="-4" rx="6" ry="2.8" transform="rotate(${s * -25} ${s * 16} -4)" fill="#8a5a36"/><ellipse cx="${s * 16}" cy="-4" rx="3.6" ry="1.4" transform="rotate(${s * -25} ${s * 16} -4)" fill="#f3b6b0"/>
<circle cx="${s * 7}" cy="-6" r="3" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M${s * 7 - 1.4} -5H${s * 7 + 1.4}" stroke="${edgeOf(a)}" stroke-width=".6"/>`;
      return `<path d="M-13 2Q-13 -12 0 -12Q13 -12 13 2" stroke="#2b2522" stroke-width="2.4" fill="none"/>${side(-1)}${side(1)}${holly(0, -12, 0.45, -60)}${holly(0, -12, 0.45, 240)}${berryCluster(0, -13, '#d62839', 1.6)}`;
    },
  },
  {
    id: 'beanie', name: 'Pom-Pom Beanie', color: '#f4f6fa', accent: '#d62839', accentName: 'Pattern',
    draw: (c, a) => `<path d="M-16 0Q-17 -30 0 -31Q17 -30 16 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="M-14 -16l4 -4l4 4l4 -4l4 4l4 -4l4 4l4 -4" stroke="${a}" stroke-width="1.8" fill="none"/>${[-8, -2, 4, 10].map((x) => `<circle cx="${x - 1}" cy="-24" r="1.1" fill="${a}"/>`).join('')}
<rect x="-17" y="-8" width="34" height="9" rx="2" fill="${shade(c, -0.08)}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="${Array.from({ length: 11 }, (_, i) => `M${-15 + i * 3} -7v7`).join('')}" stroke="${shade(c, -0.22)}" stroke-width=".7"/>
${fluff(quad([-6, -34], [0, -44], [6, -34], 8), a, 3.6, 2)}<circle cy="-36" r="5" fill="${a}"/>`,
  },
];

// ---------- hanging clothes (origin: the closet rod) ----------

const HANGER = `<path d="M0 9V3Q0 -4 -4.5 -4Q-9 -4 -9 .5" stroke="#b8c2cc" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M0 9L-24 19H24Z" stroke="#c9a06a" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`;
const CLIP_HANGER = `<path d="M0 9V3Q0 -4 -4.5 -4Q-9 -4 -9 .5" stroke="#b8c2cc" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M0 9V14M-22 14H22" stroke="#b8c2cc" stroke-width="2" stroke-linecap="round"/>
<rect x="-20" y="13" width="5" height="9" rx="1" fill="#8a939d"/><rect x="15" y="13" width="5" height="9" rx="1" fill="#8a939d"/>`;
const HANGING_HIT = '<rect x="-36" y="-8" width="72" height="146" fill="transparent"/>';
const sleeves = (c, y1) => [-1, 1].map((s) => `<path d="M${s * 22} 17L${s * 30} 22L${s * 33} ${y1}L${s * 25} ${y1 + 2}L${s * 22} 40Z" fill="${shade(c, -0.08)}" stroke="${edgeOf(c)}" stroke-width=".7"/>`).join('');

const WARDROBE = [
  {
    id: 'reddress', name: 'Little Red Dress', color: '#d62839', accent: '#e8b931', accentName: 'Belt',
    draw: (c, a) => {
      const d = 'M-12 15L-20 18L-22 30Q-24 48 -18 62Q-20 74 -30 120Q0 128 30 120Q20 74 18 62Q24 48 22 30L20 18L12 15Q0 26 -12 15Z';
      return `${HANGER}<path d="${d}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><path d="M-10 68Q-14 96 -16 122M6 68Q8 96 10 124" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none"/>
<path d="M-19 58Q0 63 19 58V64Q0 69 -19 64Z" fill="${a}"/><rect x="-3" y="57" width="6" height="8" rx="1" fill="none" stroke="${shade(a, -0.3)}" stroke-width="1"/>`;
    },
  },
  {
    id: 'blazer', name: 'Velvet Blazer', color: '#8f1d2c', accent: '#e8b931', accentName: 'Buttons',
    draw: (c, a) => `${HANGER}${sleeves(c, 98)}<path d="M-14 14L-23 18L-24 104H-1L0 44L1 104H24L23 18L14 14Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-14 14L-8 46L-1 52L0 44L-6 30Z M14 14L8 46L1 52L0 44L6 30Z" fill="${shade(c, -0.25)}"/>
${[66, 80].map((y) => `<circle cx="-5" cy="${y}" r="1.8" fill="${a}"/>`).join('')}<path d="M-20 42H-11" stroke="${shade(c, -0.3)}" stroke-width="1"/><path d="M-19 42L-17 37L-15 40L-13 36L-12 42Z" fill="${a}"/>
<path d="M-20 86H-8M8 86H20" stroke="${shade(c, -0.3)}" stroke-width="1.3"/>`,
  },
  {
    id: 'peacoat', name: 'Wool Peacoat', color: '#24407a', accent: '#e8b931', accentName: 'Buttons',
    draw: (c, a) => `${HANGER}${sleeves(c, 112)}<path d="M-14 14L-24 18L-27 132H27L24 18L14 14Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-14 14L-22 20L-14 40L-4 36Z M14 14L22 20L14 40L4 36Z" fill="${shade(c, -0.15)}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M4 36V132" stroke="${edgeOf(c)}" stroke-width="1"/>
${[48, 64, 80].map((y) => `<circle cx="-4" cy="${y}" r="2" fill="${a}"/><circle cx="12" cy="${y}" r="2" fill="${a}"/>`).join('')}
<path d="M-24 92Q0 96 24 92V99Q0 103 -24 99Z" fill="${shade(c, -0.1)}"/><rect x="-3" y="91" width="6" height="9" rx="1" fill="none" stroke="${a}" stroke-width="1.2"/>`,
  },
  {
    id: 'cardigan', name: 'Snowflake Cardigan', color: '#2e9e55', accent: '#f4f6fa', accentName: 'Snowflakes',
    draw: (c, a) => `${HANGER}${sleeves(c, 96)}<rect x="-33" y="93" width="8" height="5" fill="${shade(c, -0.18)}"/><rect x="25" y="93" width="8" height="5" fill="${shade(c, -0.18)}"/>
<path d="M-14 14L-23 18L-23 100H-1L-1 36Z M14 14L23 18L23 100H1L1 36Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-22 52H-2M2 52H22" stroke="${a}" stroke-width="2.4" stroke-dasharray="2 2"/><path d="M-22 92H-2M2 92H22" stroke="${shade(c, -0.2)}" stroke-width="6"/>
${[[-12, 72], [12, 72]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.4)">${snowflakeShape(a, 1.6)}</g>`).join('')}
${[44, 60, 76].map((y) => `<circle cx="3" cy="${y}" r="1.4" fill="${a}"/>`).join('')}`,
  },
  {
    id: 'garmentbag', name: 'Garment Bag', color: '#8e4bc4', accent: '#e8b931', accentName: 'Tag',
    draw: (c, a) => `${HANGER}<path d="M-4 10H4L26 20Q28 22 28 26V136Q0 140 -28 136V26Q-28 22 -26 20Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<rect x="-17" y="34" width="34" height="64" rx="4" fill="#e8f2f6" opacity=".75"/><path d="M-6 38L-10 50L-16 94H16L10 50L6 38Z" fill="#d62839" opacity=".7"/>
${[[-6, 70], [6, 84], [2, 58], [-10, 88]].map(([x, y]) => sparkle(x, y, 2.4, '#fff')).join('')}<path d="M0 104V134" stroke="${shade(c, -0.3)}" stroke-width="1.2" stroke-dasharray="1.6 1"/>
<path d="M0 10Q-8 16 -12 22" stroke="#e9dcc6" stroke-width=".8" fill="none"/><g transform="translate(-14 22) rotate(18)"><rect x="-6" y="0" width="12" height="16" rx="2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cy="3" r="1.2" fill="#fff"/>
<polygon transform="translate(0 10)" points="${starPoints(3.4, 1.4)}" fill="#fff"/></g>`,
  },
  {
    id: 'sequinskirt', name: 'Sequin Skirt', color: '#b8c2cc', accent: '#ff6fa8', accentName: 'Shimmer',
    draw: (c, a) => {
      const sk = 'M-20 20H20L32 96Q0 102 -32 96Z';
      const pat = pattern('skirt', [c, a], 5, 5, `<circle cx="1.25" cy="1.25" r="1.1" fill="${shade(c, 0.4)}"/><circle cx="3.75" cy="3.75" r="1.1" fill="${a}" opacity=".55"/>`);
      return `${CLIP_HANGER}<defs>${pat.def}</defs>${withPattern(sk, c, pat)}<path d="${sk}" fill="none" stroke="${edgeOf(c)}" stroke-width=".8"/>
<rect x="-20" y="18" width="40" height="7" fill="${shade(c, -0.15)}"/><path d="M-12 30Q-16 64 -20 96" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none"/>
${[[-8, 50], [12, 70], [20, 88], [-18, 82]].map(([x, y]) => sparkle(x, y, 2.8, '#fff')).join('')}`;
    },
  },
  {
    id: 'blouse', name: 'Silk Bow Blouse', color: '#f4f6fa', accent: '#d62839', accentName: 'Bow',
    draw: (c, a) => `${HANGER}${sleeves(c, 94)}<path d="M-14 14L-23 18L-22 88Q0 94 22 88L23 18L14 14Q0 24 -14 14Z" fill="${c}" stroke="${shade(c, -0.25)}" stroke-width=".8"/>
<path d="M0 30V88" stroke="${shade(c, -0.2)}" stroke-width=".8"/>${[44, 58, 72].map((y) => `<circle cx="2" cy="${y}" r="1.1" fill="${shade(c, -0.3)}"/>`).join('')}
<path d="M-4 40Q-10 52 -8 60L-4 58Q-6 50 -1 41Z M4 40Q10 54 12 62L8 62Q6 52 1 41Z" fill="${a}"/><g transform="translate(0 26) scale(.55)">${bowShape(a)}</g>
<path d="M-12 20Q-18 50 -16 84" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>`,
  },
];

// ---------- accessories ----------

const ACCESSORIES = [
  {
    id: 'handbag', name: 'Quilted Handbag', color: '#2b2522', accent: '#e8b931', accentName: 'Chain', hit: standHit(30, 38),
    draw: (c, a) => `${SHADOW(16)}<path d="M-9 -20Q-11 -38 0 -38Q11 -38 9 -20" stroke="${a}" stroke-width="1.8" fill="none" stroke-dasharray="2.2 1"/>
<path d="M-15 0L-13 -20H13L15 0Z" fill="${c}" stroke="${shade(c, 0.2)}" stroke-width=".6"/>
<path d="M-13 -16L3 0M-6 -20L13 -1M3 -20L14 -9M-14 -7L-7 0M13 -16L-3 0M6 -20L-13 -1M-3 -20L-14 -9M14 -7L7 0" stroke="${shade(c, 0.22)}" stroke-width=".6"/>
<path d="M-13 -20H13L12 -11Q0 -7 -12 -11Z" fill="${shade(c, 0.08)}"/><rect x="-3" y="-12" width="6" height="4" rx="1" fill="${a}"/>`,
  },
  {
    id: 'clutch', name: 'Beaded Clutch', color: '#8e4bc4', accent: '#e8b931', accentName: 'Clasp', hit: standHit(28, 20),
    draw: (c, a) => `${SHADOW(14)}<path d="M-13 0Q-14 -8 -12 -14H12Q14 -8 13 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
${[-11, -8, -5, -2].map((y, j) => Array.from({ length: 8 }, (_, i) => `<circle cx="${r1(-10.5 + i * 3 + (j % 2) * 1.5)}" cy="${y}" r=".9" fill="${(i + j) % 3 ? shade(c, 0.35) : '#fff'}"/>`).join('')).join('')}
<path d="M-12 -14Q0 -18 12 -14" stroke="${a}" stroke-width="2" fill="none"/><circle cx="-2" cy="-17.4" r="1.7" fill="${a}"/><circle cx="2" cy="-17.4" r="1.7" fill="${a}"/>`,
  },
  {
    id: 'heels', name: 'Glitter Heels', color: '#d62839', accent: '#e8b931', accentName: 'Bows', hit: standHit(34, 20),
    draw: (c, a) => {
      const shoe = (x, dy) => `<g transform="translate(${x} ${dy})"><path d="M-9.6 -8L-8.8 0H-7.4L-6.4 -8Z" fill="${shade(c, -0.35)}"/>
<path d="M-10 -15Q-5 -9 2 -9Q9 -8 12 -2Q12.4 0 10 0H1Q-4 -2 -6.6 -8L-10 -9Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
${[[-7, -11], [-2, -8], [4, -6], [8, -3], [-5, -6]].map(([px, py]) => `<circle cx="${px}" cy="${py}" r=".6" fill="#fff" opacity=".8"/>`).join('')}<g transform="translate(4 -8) scale(.22)">${bowShape(a)}</g></g>`;
      return `${SHADOW(16)}${shoe(-5, -1)}${shoe(5, 1)}`;
    },
  },
  {
    id: 'boots', name: 'Velvet Boots', color: '#8f1d2c', accent: '#f4f6fa', accentName: 'Fur cuffs', hit: standHit(34, 44),
    draw: (c, a) => {
      const boot = (x, dy) => `<g transform="translate(${x} ${dy})"><path d="M-6 -38H5V-10Q8 -7 12 -5Q15 -3 14 0H-7V-3Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-7 0V-5H-2V0Z" fill="${shade(c, -0.35)}"/><path d="M-3 -34V-8" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>${fluff([[-7, -39], [6, -39]], a, 3.4, 2.6)}</g>`;
      return `${SHADOW(16)}${boot(-6, -1)}${boot(6, 1)}`;
    },
  },
  {
    id: 'hatboxes', name: 'Hat Boxes', color: '#f4f6fa', accent: '#d62839', accentName: 'Ribbon', hit: standHit(32, 44),
    draw: (c, a) => {
      const drum = (y, rx, h, col, ribbon) => `<path d="M${-rx} ${y - h}V${y}Q0 ${y + rx * 0.3} ${rx} ${y}V${y - h}Z" fill="${col}"/>
<path d="${Array.from({ length: Math.floor(rx / 3) }, (_, i) => `M${r1(-rx + 3 + i * 6)} ${y - h}V${r1(y + 1)}`).join('')}" stroke="${shade(col, -0.12)}" stroke-width="2.4"/>
<path d="M${-rx - 1} ${y - h - 2}V${y - h + 3}Q0 ${r1(y - h + 3 + rx * 0.3)} ${rx + 1} ${y - h + 3}V${y - h - 2}Z" fill="${shade(col, 0.06)}" stroke="${shade(col, -0.2)}" stroke-width=".5"/>
<ellipse cy="${y - h - 2}" rx="${rx + 1}" ry="${r1(rx * 0.28)}" fill="${shade(col, 0.1)}" stroke="${shade(col, -0.2)}" stroke-width=".5"/><rect x="-1.6" y="${y - h - 2}" width="3.2" height="${h + 4}" fill="${ribbon}"/>`;
      return `${SHADOW(16)}${drum(0, 15, 14, c, a)}${drum(-18, 10, 11, a, c)}<g transform="translate(0 -34) scale(.45)">${bowShape(c)}</g>`;
    },
  },
  {
    id: 'jewelrybox', name: 'Jewelry Box', color: '#24407a', accent: '#e8b931', accentName: 'Trim', hit: standHit(30, 30),
    draw: (c, a) => `${SHADOW(15)}<path d="M-13 -12L-11 -30H11L13 -12Z" fill="${shade(c, -0.15)}" stroke="${a}" stroke-width=".8"/><path d="M-10 -14L-8.6 -27H8.6L10 -14Z" fill="#cfe0e6"/>
<path d="M-6 -24L-2 -18M3 -25L6 -21" stroke="#fff" stroke-width="1" opacity=".7"/>
<rect x="-14" y="-13" width="28" height="13" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M-14 -9H14M-14 -3H14" stroke="${a}" stroke-width=".8"/><circle cy="-6" r="1.4" fill="${a}"/>
${quad([-11, -13], [-6, 4], [2, -13], 9).map(([x, y]) => pearl(x, y, '#f4f6fa', 1.2)).join('')}<circle cx="8" cy="-15" r="2.6" fill="none" stroke="${GOLD}" stroke-width="1"/><circle cx="8" cy="-17.6" r="1.4" fill="#d62839"/>`,
  },
  {
    id: 'perfumetrio', name: 'Perfume Bottles', color: '#ff6fa8', accent: '#e8b931', accentName: 'Caps', hit: standHit(36, 34),
    draw: (c, a) => `${SHADOW(17)}<circle cx="-10" cy="-14" r="8" fill="${c}" opacity=".55" stroke="${shade(c, -0.25)}" stroke-width=".6"/><circle cx="-10" cy="-12" r="6" fill="${shade(c, -0.1)}" opacity=".6"/>
<rect x="-12" y="-25" width="4" height="4" fill="${a}"/><path d="M-10 -25Q-10 -30 -16 -30" stroke="${a}" stroke-width=".8" fill="none"/><ellipse cx="-18" cy="-29" rx="3" ry="3.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<path d="M-18 -26V-20" stroke="${a}" stroke-width=".8"/><path d="M-19.2 -20L-18 -14L-16.8 -20Z" fill="${a}"/><path d="M-14 -18A6 6 0 0 1 -12 -20" stroke="#fff" stroke-width="1.2" fill="none"/>
<path d="M2 0L0 -18H12L10 0Z" fill="${c}" opacity=".55" stroke="${shade(c, -0.25)}" stroke-width=".6"/><path d="M2 -1L1 -12H11L10 -1Z" fill="${shade(c, -0.1)}" opacity=".6"/>
<path d="M4 -18V-22H8V-18Z" fill="${a}"/><path d="M2.6 -24L6 -30L9.4 -24Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/><path d="M3 -15V-3" stroke="#fff" stroke-width="1.2" opacity=".7"/>
<path d="M16 0C10 -4 11 -10 14 -10C15.4 -10 16 -9 16 -8C16 -9 16.6 -10 18 -10C21 -10 22 -4 16 0Z" fill="${c}" opacity=".6" stroke="${shade(c, -0.25)}" stroke-width=".5"/><circle cx="16" cy="-11.6" r="1.6" fill="${a}"/>`,
  },
  {
    id: 'gloves', name: 'Opera Gloves', color: '#f4f6fa', hit: standHit(40, 12),
    draw: (c) => {
      const glove = (dy, rot) => `<g transform="translate(0 ${dy}) rotate(${rot})"><path d="M-20 -6Q-6 -7 8 -5L14 -7L19 -6L14 -4.6L20 -4L14 -3L19 -1.6L13 -1Q6 0 -20 0Z" fill="${c}" stroke="${shade(c, -0.25)}" stroke-width=".6"/>
<path d="M-16 -3.4H6" stroke="#fff" stroke-opacity=".6" stroke-width="1"/></g>`;
      return `${SHADOW(20)}${glove(0, 0)}${glove(-5, -6)}`;
    },
  },
  {
    id: 'earmuffs', name: 'Fluffy Earmuffs', color: '#f4f6fa', accent: '#d62839', accentName: 'Band', hit: standHit(34, 32),
    draw: (c, a) => `${SHADOW(16)}<path d="M-12 -10Q-13 -32 0 -32Q13 -32 12 -10" stroke="${a}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
${[-1, 1].map((s) => `<circle cx="${s * 11}" cy="-8" r="6.4" fill="${c}"/>${fluff(Array.from({ length: 13 }, (_, i) => [s * 11 + Math.cos((i / 12) * Math.PI * 2) * 6, -8 + Math.sin((i / 12) * Math.PI * 2) * 6]), c, 2.6, 2.4)}<circle cx="${s * 11}" cy="-8" r="3" fill="${shade(c, -0.08)}"/>`).join('')}`,
  },
  {
    id: 'compact', name: 'Compact & Lipstick', color: '#d62839', accent: '#e8b931', accentName: 'Case', hit: standHit(34, 26),
    draw: (c, a) => `${SHADOW(16)}<ellipse cx="-5" cy="-11" rx="10" ry="10" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><ellipse cx="-5" cy="-11" rx="7.6" ry="7.6" fill="#cfe0e6"/><path d="M-9 -14L-4 -9M-6 -16L-2 -12" stroke="#fff" stroke-width="1" opacity=".8"/>
<ellipse cx="-5" cy="-1.5" rx="10" ry="2.6" fill="${shade(a, -0.1)}" stroke="${edgeOf(a)}" stroke-width=".5"/><ellipse cx="-5" cy="-2" rx="7" ry="1.6" fill="#f0c8b0"/>
<rect x="7" y="-12" width="7" height="12" rx="1" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><rect x="7.6" y="-16" width="5.8" height="4" fill="${shade(a, 0.3)}"/><path d="M8.2 -16V-21L12.8 -24V-16Z" fill="${c}"/>`,
  },
];

// ---------- closet decor ----------

const CLOSET_DECOR = [
  {
    id: 'tabletree', name: 'Tabletop Tree', color: MULTI, multi: true, hit: standHit(34, 54),
    draw: (c) => `${SHADOW(12)}<path d="M-8 0L-10 -10H10L8 0Z" fill="${GOLD}" stroke="#a8841c" stroke-width=".6"/><rect x="-11" y="-12" width="22" height="3" rx="1" fill="#e8cc6a"/>
<path d="M0 -50L10 -34H5L14 -22H8L16 -12H-16L-8 -22H-14L-5 -34H-10Z" fill="#23783f" stroke="#165530" stroke-width=".8" stroke-linejoin="round"/>
${[[-4, -38], [5, -30], [-8, -24], [3, -20], [10, -15], [-11, -14], [-2, -15]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.9" fill="${colAt(c, i)}"/>`).join('')}
<path d="M-7 -36Q2 -31 8 -34M-11 -22Q0 -17 12 -22" stroke="${GOLD}" stroke-width=".7" fill="none"/><polygon transform="translate(0 -51)" points="${starPoints(4.4, 1.9)}" fill="${GOLD}"/>`,
  },
  {
    id: 'ornamentbowl', name: 'Ornament Bowl', color: MULTI, multi: true, hit: standHit(34, 30),
    draw: (c) => `${SHADOW(11)}<path d="M-8 0Q-8 -3 -2 -4V-9H2V-4Q8 -3 8 0Z" fill="#cfe0e6" stroke="#9fb2ba" stroke-width=".5"/>
${[[-9, -18, 5], [0, -21, 6], [9, -18, 5], [-4, -26, 4.4], [5, -27, 4.6]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colAt(c, i + 1)}"/><circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.35)}" fill="#fff" opacity=".6"/><rect x="${x - 1.4}" y="${y - r - 1.6}" width="2.8" height="2" fill="${GOLD}"/>`).join('')}
<path d="M-16 -20Q-16 -8 0 -8Q16 -8 16 -20Z" fill="#e8f2f6" opacity=".55" stroke="#9fb2ba" stroke-width=".6"/><ellipse cy="-20" rx="16" ry="2.6" fill="none" stroke="#9fb2ba" stroke-width=".6"/><path d="M-12 -17Q-10 -11 -4 -10" stroke="#fff" stroke-width="1" fill="none"/>`,
  },
  {
    id: 'pillarcandles', name: 'Pillar Candles', color: '#f4f6fa', accent: '#d62839', accentName: 'Ribbon', hit: standHit(36, 38),
    draw: (c, a) => `${SHADOW(18)}<rect x="-18" y="-3" width="36" height="3" rx="1.5" fill="${GOLD}"/>${[[-10, 26, 5.4], [1, 20, 5], [11, 13, 4.4]].map(([x, h, w], i) => `<rect x="${r1(x - w)}" y="${-3 - h}" width="${r1(w * 2)}" height="${h}" rx="1.4" fill="${c}" stroke="${shade(c, -0.2)}" stroke-width=".5"/>
<rect x="${r1(x - w)}" y="${r1(-3 - h * 0.45)}" width="${r1(w * 2)}" height="2.6" fill="${a}"/><ellipse cx="${x}" cy="${-3 - h}" rx="${w}" ry="1.2" fill="${shade(c, -0.08)}"/><path d="M${x} ${-3 - h}v-2" stroke="#2b2522" stroke-width=".7"/>${candleFlame(x, -5 - h, i)}`).join('')}`,
  },
  {
    id: 'formglobe', name: 'Dress Form Snow Globe', color: '#d62839', accent: '#e8b931', accentName: 'Base', hit: standHit(32, 42),
    draw: (c, a) => `${SHADOW(13)}<path d="M-13 0L-11 -9H11L13 0Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><rect x="-12" y="-10" width="24" height="2.4" fill="${shade(a, 0.25)}"/>
<circle cy="-24" r="15" fill="#d7eef7" opacity=".5"/><ellipse cy="-12" rx="12" ry="2.6" fill="#fff"/>
<path d="M0 -12V-16" stroke="${GOLD}" stroke-width="1"/><path d="M-4 -30Q-6 -26 -4 -24L-7 -16H7L4 -24Q6 -26 4 -30Q0 -31 -4 -30Z" fill="${c}"/><circle cy="-31.6" r="1.2" fill="#6b4226"/>
${[[-8, -30], [7, -34], [-3, -36], [9, -22], [-10, -20], [4, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#fff"/>`).join('')}<circle cy="-24" r="15" fill="none" stroke="#fff" stroke-width=".8" opacity=".8"/><path d="M-9 -33A12 12 0 0 1 -2 -37" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`,
  },
  {
    id: 'pottedpoinsettia', name: 'Potted Poinsettia', color: '#d62839', accent: '#e8b931', accentName: 'Pot', hit: standHit(36, 36),
    draw: (c, a) => {
      const bract = (rot, len, col) => `<path transform="rotate(${rot})" d="M0 0C3 -3 3 ${-len + 3} 0 ${-len}C-3 ${-len + 3} -3 -3 0 0Z" fill="${col}"/>`;
      return `${SHADOW(10)}<path d="M-9 0L-11 -14H11L9 0Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><rect x="-12" y="-16" width="24" height="4" rx="1" fill="${shade(a, 0.15)}"/>
<g transform="translate(0 -24)">${[20, 92, 164, 236, 308].map((r) => bract(r, 14, '#2e7d46')).join('')}${[0, 72, 144, 216, 288].map((r) => bract(r, 12, c)).join('')}${[36, 108, 180, 252, 324].map((r) => bract(r, 8, shade(c, -0.12))).join('')}
${[[-1.4, -1], [1.4, -0.6], [0, 1.4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="${GOLD}"/>`).join('')}</g>`;
    },
  },
  {
    id: 'giftboxes', name: 'Boutique Gift Boxes', color: '#f4f6fa', accent: '#d62839', accentName: 'Ribbon', hit: standHit(34, 40),
    draw: (c, a) => `${SHADOW(17)}${[[0, 16, 13], [-14, 12, 11], [-25, 9, 8]].map(([y, w, h]) => `<rect x="${-w}" y="${y - h}" width="${w * 2}" height="${h}" fill="${c}" stroke="${shade(c, -0.2)}" stroke-width=".5"/><rect x="${-w - 1}" y="${y - h - 1}" width="${w * 2 + 2}" height="3" rx="1" fill="${shade(c, 0.06)}" stroke="${shade(c, -0.2)}" stroke-width=".4"/>
<rect x="-1.6" y="${y - h - 1}" width="3.2" height="${h + 1}" fill="${a}"/><rect x="${r1(w * 0.5)}" y="${y - h}" width="${r1(w * 0.5)}" height="${h}" fill="#000" opacity=".08"/>`).join('')}<g transform="translate(0 -35) scale(.5)">${bowShape(a)}</g>`,
  },
  {
    id: 'shoppingbags', name: 'Shopping Bags', color: '#ff6fa8', accent: '#24407a', accentName: 'Second bag', hit: standHit(38, 40),
    draw: (c, a) => {
      const bag = (x, w, h, col) => `<path d="M${x - w * 0.5} ${-h}Q${x - w * 0.5} ${-h - 12} ${x} ${-h - 12}Q${x + w * 0.5} ${-h - 12} ${x + w * 0.5} ${-h}" stroke="${shade(col, -0.35)}" stroke-width="1.2" fill="none"/>
<path d="M${x - w + 3} ${-h}L${x - w + 6} ${-h - 7}L${x - 2} ${-h - 3}L${x + 2} ${-h - 9}L${x + w - 4} ${-h - 2}Z" fill="#fff" stroke="#d9d4c8" stroke-width=".4"/>
<rect x="${x - w}" y="${-h}" width="${w * 2}" height="${h}" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".5"/><rect x="${x + w * 0.4}" y="${-h}" width="${w * 0.6}" height="${h}" fill="#000" opacity=".1"/>
<polygon transform="translate(${x} ${r1(-h * 0.5)})" points="${starPoints(3.4, 1.4)}" fill="${GOLD}"/>`;
      return `${SHADOW(18)}${bag(-6, 10, 26, a)}${bag(6, 11, 20, c)}`;
    },
  },
  {
    id: 'sparkletrees', name: 'Sparkle Trees', color: '#b8c2cc', accent: '#e8b931', accentName: 'Stars', hit: standHit(38, 46),
    draw: (c, a) => `${SHADOW(18)}${[[-10, 40, 8], [8, 30, 7], [-1, 20, 5]].map(([x, h, w], i) => `<path d="M${x} ${-h}L${x + w} -2Q${x} 0 ${x - w} -2Z" fill="${i === 1 ? shade(c, -0.12) : c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
${[0.3, 0.55, 0.8].map((t, k) => `<circle cx="${r1(x + (k - 1) * w * t * 0.5)}" cy="${r1(-h + h * t)}" r=".8" fill="#fff"/>`).join('')}<path d="M${x} ${-h + 4}L${x - w * 0.4} ${r1(-h * 0.4)}" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>
<polygon transform="translate(${x} ${-h - 2})" points="${starPoints(3.6, 1.5)}" fill="${a}"/>`).join('')}`,
  },
];

// ---------- catalog ----------

export const CLOSET_ITEMS = [
  ...OUTFITS.map((it) => ({ ...it, cat: 'outfits', hit: OUTFIT_HIT })),
  ...WRAPS.map((it) => ({ ...it, cat: 'wraps' })),
  ...HATS.map((it) => ({ ...it, cat: 'hats', hit: HAT_HIT })),
  ...WARDROBE.map((it) => ({ ...it, cat: 'wardrobe', hit: HANGING_HIT })),
  ...ACCESSORIES.map((it) => ({ ...it, cat: 'accessories' })),
  ...CLOSET_DECOR.map((it) => ({ ...it, cat: 'closetdecor' })),
];
