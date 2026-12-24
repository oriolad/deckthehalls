// Dining room decorations: tablecloths, place settings, centerpieces, the feast and chandelier decor.
// Standing items' origin is where they touch the surface (bottom centre); tablecloths are drawn over the
// table outline; chandelier decor hangs from the chandelier's centre.
import { GOLD, berryCluster, bowShape, candleFlame, coneShape, shade, standHit, starPoints } from './items.js';
import { CHANDELIER_ARMS as ARMS } from './scene.js';

export const DINING_CATEGORIES = [
  { id: 'tablecloths', scenes: ['dining'], kind: 'table', layer: 'runners', slot: true, slotVerb: 'dresses the table!', name: 'Tablecloths', short: 'Cloth', icon: 'tartancloth', view: '-56 -26 112 58', tape: '#8f1d2c' },
  { id: 'settings', scenes: ['dining'], name: 'Place Settings', short: 'Settings', icon: 'placesetting', view: '-30 -30 60 36', tape: '#e8b931' },
  { id: 'centerpieces', scenes: ['dining'], name: 'Centerpieces', short: 'Center', icon: 'candelabra', view: '-30 -66 60 70', tape: '#2e9e55' },
  { id: 'feast', scenes: ['dining'], name: 'Feast', short: 'Feast', icon: 'turkey', view: '-30 -38 60 42', tape: '#c06a35' },
  { id: 'chandelier', scenes: ['mantel', 'stairs', 'dining'], slot: true, slotVerb: 'hangs from the chandelier!', name: 'Chandelier Decor', short: 'Ceiling', icon: 'chornaments', view: '-62 -16 124 96', tape: '#24407a' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.4" fill="#000" opacity=".22"/>`;
const edgeOf = (c) => shade(c, -0.35);
const GLASS = '#e8f2f6';
const ROSE = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<path d="M${x - r * 0.5} ${y} a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.5} ${r * 0.45}" fill="none" stroke="${edgeOf(c)}" stroke-width=".7"/>`;
const LEAF = (x, y, rot, fill = '#2e8b4a') => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="5.5" transform="rotate(${rot} ${x} ${y})" fill="${fill}" stroke="#1f6e3a" stroke-width=".4"/>`;
const HOLLY_SPRIG = (x, y, berry = '#b3202e') =>
  `${LEAF(x - 4, y, -60, '#2a7d3e')}${LEAF(x + 4, y, 60, '#2a7d3e')}${berryCluster(x, y - 1, berry, 1.5)}`;
const PLATTER = (c, rx = 22, ry = 6) => `${SHADOW(rx + 2)}<ellipse cy="-2" rx="${rx}" ry="${ry}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-2.5" rx="${rx - 5}" ry="${ry - 1.8}" fill="${shade(c, -0.06)}"/>`;

// ---------- tablecloths ----------

function clothPaths(T) {
  const l = T.frontL - 10;
  const w = T.frontR + 10 - l;
  let hem = '';
  for (let i = 0; i < 6; i++) {
    const x0 = l + (w * i) / 6;
    hem += ` Q${r1(x0 + w / 12)} ${T.drop + 5} ${r1(x0 + w / 6)} ${T.drop}`;
  }
  return {
    top: `M${T.backL - 4} ${T.backY - 2} L${T.backR + 4} ${T.backY - 2} L${T.frontR + 6} ${T.frontY} L${T.frontL - 6} ${T.frontY}Z`,
    skirt: `M${T.frontL - 6} ${T.frontY} L${l} ${T.drop}${hem} L${T.frontR + 6} ${T.frontY}Z`,
    hem: `M${l} ${T.drop}${hem}`,
    folds: [0.15, 0.32, 0.5, 0.68, 0.85]
      .map((f) => {
        const x = T.frontL + (T.frontR - T.frontL) * f;
        return `M${r1(x)} ${T.frontY + 2}L${r1(x + (f - 0.5) * 10)} ${T.drop}`;
      })
      .join(''),
  };
}

/** A tablecloth over the table outline; `style` keeps pattern ids unique per style and per table. */
function tablecloth(T, style, c, a, { pattern, topExtra = '', skirtExtra = '', hem = true } = {}) {
  const p = clothPaths(T);
  const pid = `tc-${T.id}-${style}`;
  const pat = pattern?.(c, a);
  const overlay = (d) => (pat ? `<path d="${d}" fill="url(#${pid})"/>` : '');
  return `${pat ? `<defs><pattern id="${pid}" patternUnits="userSpaceOnUse" width="${pat.w}" height="${pat.h}">${pat.body}</pattern></defs>` : ''}
<path d="${p.skirt}" fill="${shade(c, -0.08)}"/>${overlay(p.skirt)}<path d="${p.skirt}" fill="#000" opacity=".08"/>
<path d="${p.folds}" stroke="${shade(c, -0.3)}" stroke-width="1" opacity=".5"/>${skirtExtra}
${hem ? `<path d="${p.hem}" fill="none" stroke="${a}" stroke-width="2.4"/>` : ''}
<path d="${p.top}" fill="${c}"/>${overlay(p.top)}${topExtra}
<path d="M${T.frontL - 6} ${T.frontY}H${T.frontR + 6}" stroke="${shade(c, -0.25)}" stroke-width="1.2"/>`;
}

const clothHit = (T) => {
  const p = clothPaths(T);
  return `<path d="${p.top}${p.skirt}" fill="transparent"/>`;
};

const DAMASK = `<path d="M0 -12 C5 -7 8 -2 0 8 C-8 -2 -5 -7 0 -12Z M0 8 C2.5 11 5 13 0 18 C-5 13 -2.5 11 0 8Z"/>`;

const CLOTHS = [
  { id: 'linencloth', name: 'Classic Linen', color: '#f4f6fa', accent: '#e8b931', accentName: 'Hem', opts: () => ({}) },
  {
    id: 'tartancloth', name: 'Tartan', color: '#8f1d2c', accent: '#2e9e55', accentName: 'Check',
    opts: () => ({
      pattern: (c, a) => ({
        w: 36, h: 36,
        body: `<rect width="36" height="10" fill="${a}" opacity=".5"/><rect width="10" height="36" fill="${a}" opacity=".5"/>
<rect y="22" width="36" height="2" fill="${shade(c, -0.45)}" opacity=".6"/><rect x="22" width="2" height="36" fill="${shade(c, -0.45)}" opacity=".6"/>
<rect y="5" width="36" height="1" fill="#e8b931" opacity=".7"/><rect x="5" width="1" height="36" fill="#e8b931" opacity=".7"/>`,
      }),
    }),
  },
  {
    id: 'ginghamcloth', name: 'Gingham', color: '#f4f6fa', accent: '#d62839', accentName: 'Check',
    opts: () => ({ pattern: (c, a) => ({ w: 16, h: 16, body: `<rect width="8" height="16" fill="${a}" opacity=".45"/><rect width="16" height="8" fill="${a}" opacity=".45"/>` }) }),
  },
  {
    id: 'damaskcloth', name: 'Damask', color: '#24407a', accent: '#e8b931', accentName: 'Pattern',
    opts: () => ({
      pattern: (c, a) => ({ w: 40, h: 52, body: `<g fill="${a}" opacity=".28">${[[20, 14], [0, 40], [40, 40]].map(([x, y]) => `<g transform="translate(${x} ${y})">${DAMASK}</g>`).join('')}</g>` }),
    }),
  },
  {
    id: 'lacecloth', name: 'Lace Edge', color: '#d62839', accent: '#f4f6fa', accentName: 'Lace',
    opts: (T, c, a) => {
      const l = T.frontL - 10;
      const w = T.frontR + 10 - l;
      const n = Math.round(w / 9);
      const scallops = Array.from({ length: n }, (_, i) => {
        const x = r1(l + (w * (i + 0.5)) / n);
        return `<circle cx="${x}" cy="${T.drop}" r="${r1(w / n / 2 + 0.6)}" fill="${a}"/><circle cx="${x}" cy="${T.drop + 1}" r="1.1" fill="${shade(c, -0.08)}"/>`;
      }).join('');
      return {
        hem: false,
        skirtExtra: `<path d="M${l} ${T.drop - 7}H${T.frontR + 10}" stroke="${a}" stroke-width="3" stroke-dasharray="1.6 1.6"/>${scallops}`,
      };
    },
  },
  {
    id: 'runnercloth', name: 'Linen & Runner', color: '#f4f6fa', accent: '#d62839', accentName: 'Runner',
    opts: (T, c, a) => {
      const cx = (T.backL + T.backR) / 2;
      const bw = (T.backR - T.backL) * 0.1;
      const fw = (T.frontR - T.frontL) * 0.1;
      return {
        topExtra: `<path d="M${r1(cx - bw)} ${T.backY - 2} H${r1(cx + bw)} L${r1(cx + fw)} ${T.frontY} H${r1(cx - fw)}Z" fill="${a}"/>
<path d="M${r1(cx - bw + 2)} ${T.backY - 2} L${r1(cx - fw + 2)} ${T.frontY} M${r1(cx + bw - 2)} ${T.backY - 2} L${r1(cx + fw - 2)} ${T.frontY}" stroke="${GOLD}" stroke-width="1"/>`,
        skirtExtra: `<path d="M${r1(cx - fw)} ${T.frontY} H${r1(cx + fw)} V${T.drop - 2} L${cx} ${T.drop + 8} L${r1(cx - fw)} ${T.drop - 2}Z" fill="${shade(a, -0.08)}"/>
<path d="M${r1(cx - fw + 2)} ${T.frontY} V${T.drop - 3} M${r1(cx + fw - 2)} ${T.frontY} V${T.drop - 3}" stroke="${GOLD}" stroke-width="1"/>
<path d="M${cx} ${T.drop + 8} v6" stroke="${GOLD}" stroke-width="1.6"/><circle cx="${cx}" cy="${T.drop + 16}" r="2.4" fill="${GOLD}"/>`,
      };
    },
  },
];

// ---------- chandelier decor ----------

// Every chandelier style keeps its candle cups at ARMS (relative to its centre), so decor fits them all.
const CH_HIT = '<ellipse cy="26" rx="62" ry="46" fill="transparent"/>';

function swag(a, b, sag) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2 + sag * 2;
  return `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`;
}

// ---------- catalog ----------

export const DINING_ITEMS = [
  ...CLOTHS.map((cl) => ({
    id: cl.id, cat: 'tablecloths', name: cl.name, color: cl.color, accent: cl.accent, accentName: cl.accentName,
    draw: (c, a, T) => tablecloth(T, cl.id, c, a, cl.opts(T, c, a)),
    hit: clothHit,
  })),

  // Place settings
  {
    id: 'placesetting', cat: 'settings', name: 'Place Setting', color: '#d62839', accent: '#e8b931', accentName: 'Charger', hit: standHit(46, 14),
    draw: (c, a) => `<ellipse cy="-2" rx="17" ry="4.8" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>
<ellipse cy="-2.4" rx="12.5" ry="3.5" fill="#fbfaf6" stroke="#d9d4c8" stroke-width=".6"/><ellipse cy="-2.4" rx="8.5" ry="2.3" fill="#f1eee6"/>
<path d="M-6 -2.5 L0 -12 L6 -2.5Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/><path d="M0 -12 V-2.5" stroke="${shade(c, -0.2)}" stroke-width=".6"/>
<path d="M-22 -6V1M-24 -6V-3.5M-20 -6V-3.5" stroke="#b8c2cc" stroke-width=".9" stroke-linecap="round"/><path d="M22 -6V1" stroke="#b8c2cc" stroke-width="1.7" stroke-linecap="round"/>`,
  },
  {
    id: 'wineglasses', cat: 'settings', name: 'Wine Glasses', color: '#8f1d2c', hit: standHit(26, 24),
    draw: (c) => {
      const glass = (x) => `<g transform="translate(${x} 0)"><ellipse cy="-.6" rx="4.5" ry="1.2" fill="${GLASS}" opacity=".8" stroke="#c9d6dc" stroke-width=".4"/>
<path d="M0 -1V-10" stroke="#dfe9ee" stroke-width="1.2"/><path d="M-5 -22C-5 -14 -3 -11 0 -10C3 -11 5 -14 5 -22Z" fill="${GLASS}" opacity=".45" stroke="#c9d6dc" stroke-width=".5"/>
<path d="M-4.6 -17C-4.4 -13 -2.6 -11 0 -10.6C2.6 -11 4.4 -13 4.6 -17Z" fill="${c}"/><path d="M-3.5 -21V-15" stroke="#fff" stroke-width=".8" opacity=".7"/></g>`;
      return `${SHADOW(11)}${glass(-6)}${glass(6)}`;
    },
  },
  {
    id: 'napkinring', cat: 'settings', name: 'Napkin & Ring', color: '#2e9e55', accent: '#e8b931', accentName: 'Ring', hit: standHit(36, 14),
    draw: (c, a) => `${SHADOW(15)}<path d="M-14 -3 L-19 -10 L-15 -11 L-11 -5Z M14 -3 L19 -10 L15 -11 L11 -5Z" fill="${shade(c, 0.1)}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<rect x="-14" y="-9" width="28" height="8" rx="4" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="-14" y="-8" width="28" height="2" rx="1" fill="#fff" opacity=".25"/>
<rect x="-3.5" y="-10" width="7" height="10" rx="2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><rect x="-2.5" y="-9" width="1.4" height="8" fill="#fff" opacity=".45"/>`,
  },
  {
    id: 'placecard', cat: 'settings', name: 'Place Card', color: '#d62839', hit: standHit(22, 18),
    draw: (c) => `${SHADOW(10)}<path d="M-9 0 L-6.5 -12 H6.5 L9 0Z" fill="#fbfaf6" stroke="#d9d4c8" stroke-width=".6"/>
<path d="M-6 -10.5 H6" stroke="${GOLD}" stroke-width=".8"/><path d="M-3.5 -6 H3.5 M-2.5 -3.5 H2.5" stroke="#8a7462" stroke-width=".9" stroke-linecap="round"/>
<g transform="translate(5 -12)">${HOLLY_SPRIG(0, 0, c)}</g>`,
  },
  {
    id: 'silverbundle', cat: 'settings', name: 'Silver Bundle', color: '#d62839', hit: standHit(36, 12),
    draw: (c) => `${SHADOW(16)}<g stroke="#b8c2cc" stroke-linecap="round"><path d="M-15 -6H12" stroke-width="1.6"/><path d="M-15 -3H11" stroke-width="1.2"/><path d="M-15 -9H9" stroke-width="1.2"/></g>
<ellipse cx="13" cy="-9" rx="3" ry="1.6" fill="#b8c2cc"/><path d="M12 -3l3 -1.2M12 -3l3 1.2M12 -3h3.4" stroke="#b8c2cc" stroke-width=".8"/>
<rect x="-2" y="-11" width="4" height="10" fill="${c}"/><g transform="translate(0 -11) scale(.4)">${bowShape(c)}</g>`,
  },

  // Centerpieces
  {
    id: 'candelabra', cat: 'centerpieces', name: 'Candelabra', color: '#d62839', hit: standHit(40, 64),
    draw: (c) => {
      const cups = [[-16, -30], [0, -36], [16, -30]];
      return `${SHADOW(12)}<ellipse cy="-1.5" rx="9" ry="2.4" fill="${GOLD}"/><path d="M-3 -2 L-1.5 -20 H1.5 L3 -2Z" fill="${GOLD}"/>
<path d="M0 -18C-14 -18 -16 -24 -16 -30M0 -18C14 -18 16 -24 16 -30" fill="none" stroke="${GOLD}" stroke-width="2.4"/><rect x="-1.2" y="-36" width="2.4" height="18" fill="${GOLD}"/>
${cups
  .map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="1.4" fill="${GOLD}"/><rect x="${x - 1.8}" y="${y - 22}" width="3.6" height="22" rx="1" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".4"/>${candleFlame(x, y - 23, i)}`)
  .join('')}`;
    },
  },
  {
    id: 'rosebowl', cat: 'centerpieces', name: 'Rose Centerpiece', color: '#b8c2cc', accent: '#d62839', accentName: 'Roses', hit: standHit(48, 24),
    draw: (c, a) => `${SHADOW(18)}${[[-18, -9, -70], [18, -9, 70], [-12, -14, -40], [12, -14, 40], [-6, -16, -15], [7, -16, 15]].map(([x, y, r]) => LEAF(x, y, r)).join('')}
${ROSE(-8, -11, 4.4, a)}${ROSE(6, -12, 4.8, a)}${ROSE(-1, -16, 4, a)}${ROSE(12, -8, 3.4, a)}${ROSE(-14, -8, 3.4, a)}
${[[-4, -7], [2, -6], [9, -14], [-10, -15]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff"/>`).join('')}
<path d="M-15 -6 Q-14 0 0 0 Q14 0 15 -6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-6" rx="15" ry="2.2" fill="${shade(c, 0.15)}"/>`,
  },
  {
    id: 'hurricane', cat: 'centerpieces', name: 'Hurricane Candle', color: '#f4f6fa', accent: '#d62839', accentName: 'Berries', hit: standHit(40, 46),
    draw: (c, a) => `${SHADOW(16)}<rect x="-6" y="-20" width="12" height="18" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>${candleFlame(0, -21)}
<path d="M-10 -1 C-12 -14 -12 -30 -8 -40 H8 C12 -30 12 -14 10 -1Z" fill="${GLASS}" opacity=".35" stroke="#c9d6dc" stroke-width=".7"/>
<path d="M-7 -36 C-9 -26 -9 -14 -7.5 -6" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>
${[-16, -10, -4, 4, 10, 16].map((x, i) => LEAF(x, -2 - (i % 2), [-70, -40, -10, 10, 40, 70][i])).join('')}
${berryCluster(-9, -3, a, 1.8)}${berryCluster(9, -3, a, 1.8)}${berryCluster(0, -1, a, 1.6)}`,
  },
  {
    id: 'conebowl', cat: 'centerpieces', name: 'Pinecone Bowl', color: '#c06a35', accent: '#e8b931', accentName: 'Baubles', hit: standHit(44, 30),
    draw: (c, a) => `${SHADOW(17)}${[[-8, -12, -25], [6, -13, 20], [-1, -17, 0]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.45)">${coneShape('#f4f6fa')}</g>`).join('')}
${[[-13, -9], [13, -9], [3, -9]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cx="${x - 1.2}" cy="${y - 1.2}" r="1.1" fill="#fff" opacity=".7"/>`).join('')}
<path d="M-17 -7 Q-15 0 0 0 Q15 0 17 -7Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-7" rx="17" ry="2.4" fill="${shade(c, 0.2)}"/>
<path d="M-12 -4 Q0 -1 12 -4" stroke="${shade(c, -0.25)}" stroke-width=".8" fill="none"/>`,
  },
  {
    id: 'yulelog', cat: 'centerpieces', name: 'Yule Log', color: '#d62839', accentName: 'Berries', hit: standHit(46, 22),
    draw: (c) => `${SHADOW(20)}<ellipse cy="-2" rx="21" ry="4" fill="#c08a56" stroke="#8a5a36" stroke-width=".6"/>
<rect x="-17" y="-16" width="32" height="12" rx="6" fill="#5a3420"/>
<path d="M-14 -13 Q-4 -15 6 -12 M-12 -9 Q0 -11 10 -8" stroke="#3e2314" stroke-width="1" fill="none"/>
<ellipse cx="15" cy="-10" rx="4.6" ry="6" fill="#e9d7b8" stroke="#5a3420" stroke-width="1.2"/><path d="M15 -12 a2 2 0 1 1 -1.6 2.6" stroke="#8a5a36" stroke-width=".8" fill="none"/>
<rect x="-6" y="-21" width="5" height="6" rx="2" fill="#5a3420"/>
<g fill="#fff" opacity=".85">${[[-12, -15], [-6, -14], [2, -15], [8, -13], [-2, -11], [4, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".7"/>`).join('')}</g>
<g transform="translate(-14 -3)"><ellipse cy="-2.4" rx="3.4" ry="2" fill="#f4efe2"/><rect x="-1" y="-2" width="2" height="2.6" fill="#f4efe2"/></g>
${HOLLY_SPRIG(-2, -17, c)}`,
  },
  {
    id: 'fruitbowl', cat: 'centerpieces', name: 'Fruit Bowl', color: '#f4f6fa', hit: standHit(42, 30),
    draw: (c) => `${SHADOW(12)}<path d="M-4 0 L-3 -5 H3 L4 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
${[[-8, -15], [5, -16], [-1, -21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.4" fill="#f08a24" stroke="#c96a12" stroke-width=".5"/><circle cx="${x - 1.6}" cy="${y - 1.6}" r="1.2" fill="#fff" opacity=".45"/>`).join('')}
<path d="M10 -24 C14 -24 15 -18 14 -14 C13 -11 9 -11 8 -14 C7 -17 8 -21 10 -24Z" fill="#a6c24a" stroke="#7d9530" stroke-width=".5"/><path d="M10 -24l1 -3" stroke="#6b4226" stroke-width="1"/>
<g fill="#6b2d6b" stroke="#4a1d4a" stroke-width=".4">${[[-14, -12], [-12, -9], [-15, -8], [-13, -5.5], [-16, -11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>
${LEAF(2, -26, 30)}
<path d="M-17 -10 Q-16 -4 0 -4 Q16 -4 17 -10Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-10" rx="17" ry="2.2" fill="${shade(c, 0.1)}" opacity=".6"/>`,
  },

  // Feast
  {
    id: 'turkey', cat: 'feast', name: 'Roast Turkey', color: '#f4f6fa', hit: standHit(50, 32),
    draw: (c) => `${PLATTER(c, 24, 6)}${[[-18, -5, -60], [18, -5, 60], [-14, -8, -30], [14, -8, 30]].map(([x, y, r]) => LEAF(x, y, r, '#5f8a35')).join('')}
${[[-17, -4], [17, -4], [-12, -5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#b3202e"/>`).join('')}
<path d="M-12 -8 C-24 -12 -24 -22 -16 -22 C-12 -22 -10 -18 -9 -14Z M12 -8 C24 -12 24 -22 16 -22 C12 -22 10 -18 9 -14Z" fill="#b8682a" stroke="#8a4a1c" stroke-width=".6"/>
<path d="M-16 -22 l-3 -3 M-17 -21 l-4 -1 M16 -22 l3 -3 M17 -21 l4 -1" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cy="-14" rx="15" ry="10" fill="#c87a34" stroke="#8a4a1c" stroke-width=".7"/>
<path d="M-8 -20 Q0 -24 8 -20" stroke="#e8a35a" stroke-width="1.6" fill="none"/>${`<ellipse cx="-5" cy="-17" rx="5" ry="3" fill="#fff" opacity=".2"/>`}`,
  },
  {
    id: 'ham', cat: 'feast', name: 'Glazed Ham', color: '#f4f6fa', hit: standHit(48, 30),
    draw: (c) => `${PLATTER(c, 23, 6)}
${[[-15, -5], [15, -5]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.2" fill="#f2c94c" stroke="#c9a227" stroke-width=".5"/><ellipse cx="${x}" cy="${y}" rx="1.8" ry=".9" fill="#c0392b"/>`).join('')}
<path d="M-14 -5 C-16 -18 -6 -25 4 -24 C14 -23 17 -14 14 -5Z" fill="#c8604a" stroke="#8f3a2a" stroke-width=".7"/>
<path d="M-10 -10 L2 -22 M-4 -6 L10 -20 M-12 -16 L4 -8 M-6 -22 L12 -10" stroke="#e08a6a" stroke-width=".8" fill="none"/>
<g fill="#4a2416">${[[-6, -16], [0, -12], [5, -17], [-2, -20], [8, -11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>
<ellipse cx="-4" cy="-18" rx="5" ry="2.6" fill="#fff" opacity=".22"/><path d="M14 -6 l6 -3 l1 2 l-6 3Z" fill="#f4efe2"/>`,
  },
  {
    id: 'pudding', cat: 'feast', name: 'Christmas Pudding', color: '#f4f6fa', hit: standHit(36, 32),
    draw: (c) => `${PLATTER(c, 16, 4.5)}<path d="M-12 -3 C-13 -14 -7 -20 0 -20 C7 -20 13 -14 12 -3Z" fill="#4a2416" stroke="#2e150b" stroke-width=".6"/>
<g fill="#7a3a22">${[[-6, -8], [4, -6], [-2, -12], [7, -11], [-8, -13]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>
<path d="M-9 -16 C-6 -21 6 -21 9 -16 C9 -13 7 -14 6 -12 C5 -10 3 -13 1 -12 C-1 -10 -3 -13 -5 -12 C-7 -11 -9 -13 -9 -16Z" fill="#f6ead0" stroke="#e2cfa6" stroke-width=".5"/>
${HOLLY_SPRIG(0, -21)}`,
  },
  {
    id: 'pie', cat: 'feast', name: 'Lattice Pie', color: '#d62839', accentName: 'Filling', hit: standHit(40, 18),
    draw: (c) => `${SHADOW(18)}<path d="M-17 -6 L-14 0 H14 L17 -6Z" fill="#f4efe2" stroke="#d9d4c8" stroke-width=".6"/>
<ellipse cy="-6" rx="17" ry="4.6" fill="#d99a52" stroke="#a5652c" stroke-width=".6"/><ellipse cy="-6.4" rx="14" ry="3.4" fill="${c}"/>
<g stroke="#e8b06a" stroke-width="1.6" stroke-linecap="round">${[-9, -3, 3, 9].map((x) => `<path d="M${x - 1.5} -9.4 L${x + 1.5} -3.4"/>`).join('')}<path d="M-12 -7.6H12M-11 -5.2H11"/></g>
<path d="M-17 -6 ${'q2.13 -2 4.25 0 '.repeat(8)}" fill="none" stroke="#c98a4b" stroke-width="1.2"/>`,
  },
  {
    id: 'breadbasket', cat: 'feast', name: 'Bread Basket', color: '#d62839', accentName: 'Napkin', hit: standHit(40, 24),
    draw: (c) => `${SHADOW(17)}<path d="M-14 -11 L-20 -16 L-12 -15 Z M14 -11 L20 -17 L12 -15Z" fill="${c}"/>
${[[-7, -13], [3, -14], [10, -11], [-1, -10]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4.2" fill="#d99a52" stroke="#a5652c" stroke-width=".5"/><path d="M${x - 3} ${y - 1} q3 -2 6 0" stroke="#f1d39a" stroke-width="1" fill="none"/>`).join('')}
<path d="M-16 -10 L-13 0 H13 L16 -10Z" fill="#b07a4c" stroke="#7a4a25" stroke-width=".6"/>
<path d="M-15 -7H15M-14 -4H14M-10 -10V0M-4 -10V0M2 -10V0M8 -10V0" stroke="#8a5a36" stroke-width=".7"/>`,
  },
  {
    id: 'gravyboat', cat: 'feast', name: 'Gravy Boat', color: '#f4f6fa', hit: standHit(36, 22),
    draw: (c) => `${SHADOW(16)}<ellipse cy="-1.6" rx="15" ry="3.2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-11 -8 C-16 -14 -18 -6 -12 -5" fill="none" stroke="${c}" stroke-width="2.2"/>
<path d="M-10 -12 C-10 -5 -6 -3 0 -3 C8 -3 12 -6 16 -12 C10 -11 4 -12 -10 -12Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<ellipse cx="2" cy="-12" rx="11" ry="2" fill="#7a4a25"/><path d="M15 -11.5 q1 3 0 5" stroke="#7a4a25" stroke-width="1.4" fill="none"/>
<path d="M-6 -9 Q0 -6 8 -8" stroke="#fff" stroke-width="1" opacity=".5" fill="none"/>`,
  },

  // Chandelier decor (origin: chandelier centre)
  {
    id: 'chgreens', cat: 'chandelier', name: 'Greenery & Ribbons', color: '#d62839', hit: CH_HIT,
    draw: (c) => {
      const swags = ARMS.slice(1).map((b, i) => swag(ARMS[i], b, 6)).join(' ');
      return `<path d="${swags}" fill="none" stroke="#1f5a33" stroke-width="7" stroke-linecap="round"/>
<path d="${swags}" fill="none" stroke="#3aa25c" stroke-width="3" stroke-dasharray="1.5 3" stroke-linecap="round"/>
<path d="M-3 2 C-8 20 4 30 -4 52 M3 2 C10 18 -2 32 6 48" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
${ARMS.map(([x, y]) => `<g transform="translate(${x} ${y + 2}) scale(.45)">${bowShape(c)}</g>`).join('')}`;
    },
  },
  {
    id: 'chornaments', cat: 'chandelier', name: 'Bauble Cluster', color: '#e8b931', accent: '#d62839', accentName: 'Second color', hit: CH_HIT,
    draw: (c, a) =>
      [[-50, 20], [-37, 34], [-25, 26], [-12, 44], [0, 32], [12, 48], [25, 24], [37, 38], [50, 22]]
        .map(([x, len], i) => {
          const top = ARMS.find(([ax]) => ax === x)?.[1] ?? 0;
          const col = i % 2 ? a : c;
          const r = i % 3 ? 5.5 : 6.5;
          return `<path d="M${x} ${top}V${len - r}" stroke="${GOLD}" stroke-width=".7"/><rect x="${x - 1.8}" y="${len - r - 2}" width="3.6" height="2.4" fill="${GOLD}"/>
<circle cx="${x}" cy="${len}" r="${r}" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".5"/><circle cx="${x - r * 0.35}" cy="${len - r * 0.35}" r="${r1(r * 0.3)}" fill="#fff" opacity=".7"/>`;
        })
        .join(''),
  },
  {
    id: 'chkissing', cat: 'chandelier', name: 'Kissing Ball', color: '#d62839', hit: CH_HIT,
    draw: (c) => `<path d="M0 0V30" stroke="${c}" stroke-width="2"/>
<circle cy="42" r="12" fill="#2e7d46"/>${Array.from({ length: 18 }, (_, i) => {
      const t = (i / 18) * Math.PI * 2;
      return LEAF(r1(Math.cos(t) * 10), r1(42 + Math.sin(t) * 10), r1((t * 180) / Math.PI + 90), i % 2 ? '#3aa25c' : '#2e8b4a');
    }).join('')}
${[[-4, 38], [3, 44], [-2, 47], [5, 36], [0, 41]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#f7f4e8"/>`).join('')}
<g transform="translate(0 30) scale(.65)">${bowShape(c)}</g><path d="M-2 54 C-6 62 -2 68 -5 74 M2 54 C5 61 2 68 4 72" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`,
  },
  {
    id: 'chstars', cat: 'chandelier', name: 'Hanging Stars', color: '#e8b931', hit: CH_HIT,
    draw: (c) =>
      [[-50, 26], [-25, 40], [0, 54], [25, 36], [50, 24], [-37, 50], [37, 48]]
        .map(([x, len], i) => {
          const top = ARMS.find(([ax]) => ax === x)?.[1] ?? 0;
          const s = i < 5 ? 7 : 5;
          return `<path d="M${x} ${top}V${len - s}" stroke="#e9dcc6" stroke-width=".7"/><circle cx="${x}" cy="${len}" r="${s + 6}" fill="#ffcf7a" class="halo"/>
<polygon transform="translate(${x} ${len})" points="${starPoints(s, s * 0.45)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>`;
        })
        .join(''),
  },
];
