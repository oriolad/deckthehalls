// Bedroom decorations: duvets (origin: centre of the bed's turned-down sheet), pajamas on hangers (origin:
// the peg the hanger hooks onto), pillows and bedtime things (origin: bottom centre, standing on a surface)
// and headboard decor (origin: top of the headboard's arch).
import { GOLD, MULTI, RAINBOW, berryCluster, bowShape, bulbs, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { SHEET } from './scene.js';

export const BEDROOM_CATEGORIES = [
  { id: 'bedding', scenes: ['bedroom'], slot: true, slotVerb: 'makes the bed!', name: 'Bedding', short: 'Bedding', icon: 'plaidduvet', view: '-100 -14 200 108', tape: '#8f1d2c' },
  { id: 'pajamas', scenes: ['bedroom'], name: 'Christmas Pajamas', short: 'Pajamas', icon: 'plaidpjs', view: '-36 -14 72 126', tape: '#d62839' },
  { id: 'pillows', scenes: ['bedroom'], name: 'Pillows', short: 'Pillows', icon: 'treepillow', view: '-24 -34 48 40', tape: '#2e9e55' },
  { id: 'bedtime', scenes: ['bedroom'], name: 'Bedtime', short: 'Bedtime', icon: 'milkcookies', view: '-24 -38 48 42', tape: '#24407a' },
  { id: 'headboard', scenes: ['bedroom'], slot: true, slotVerb: 'dresses the headboard!', name: 'Headboard Decor', short: 'Headboard', icon: 'hbgarland', view: '-100 -20 200 110', tape: '#e8b931' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const colAt = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.4" fill="#000" opacity=".22"/>`;

/** A repeating pattern whose id carries its colors, so previews and the room never share an id with different content. */
function pattern(style, cols, w, h, body, rotate = 0) {
  const id = `bed-${style}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return {
    id,
    def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}"${rotate ? ` patternTransform="rotate(${rotate})"` : ''}>${body}</pattern>`,
  };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/>${pat ? `<path d="${d}" fill="url(#${pat.id})"/>` : ''}`;

// Fabric prints shared by duvets and pajamas (`s` scales the motifs: pajamas are smaller than a duvet).
const PRINTS = {
  plaid: (c, a, s = 1) =>
    pattern('plaid', [c, a, String(s)], 36 * s, 36 * s, `<rect width="${36 * s}" height="${10 * s}" fill="${a}" opacity=".5"/><rect width="${10 * s}" height="${36 * s}" fill="${a}" opacity=".5"/>
<rect y="${22 * s}" width="${36 * s}" height="${2 * s}" fill="${shade(c, -0.45)}" opacity=".6"/><rect x="${22 * s}" width="${2 * s}" height="${36 * s}" fill="${shade(c, -0.45)}" opacity=".6"/>
<rect y="${5 * s}" width="${36 * s}" height="${s}" fill="#e8b931" opacity=".7"/><rect x="${5 * s}" width="${s}" height="${36 * s}" fill="#e8b931" opacity=".7"/>`),
  stripes: (c, a, s = 1) => pattern('stripes', [a, String(s)], 24 * s, 24 * s, `<rect width="${12 * s}" height="${24 * s}" fill="${a}"/>`),
  flakes: (c, a, s = 1) =>
    pattern('flakes', [a, String(s)], 44 * s, 44 * s, `<g transform="translate(${11 * s} ${11 * s}) scale(${0.42 * s})">${snowflakeShape(a, 1.6)}</g><g transform="translate(${33 * s} ${33 * s}) scale(${0.32 * s})">${snowflakeShape(a, 1.6)}</g>
<circle cx="${33 * s}" cy="${9 * s}" r="${1.4 * s}" fill="${a}"/><circle cx="${9 * s}" cy="${34 * s}" r="${1.4 * s}" fill="${a}"/>`),
  fairisle: (c, a, s = 1) =>
    pattern('fairisle', [a, String(s)], 20 * s, 40 * s, `<path d="M0 ${10 * s}l${5 * s} ${-5 * s}l${5 * s} ${5 * s}l${5 * s} ${-5 * s}l${5 * s} ${5 * s}" stroke="${a}" stroke-width="${2 * s}" fill="none"/>
<circle cx="${5 * s}" cy="${21 * s}" r="${1.5 * s}" fill="${a}"/><circle cx="${15 * s}" cy="${21 * s}" r="${1.5 * s}" fill="${a}"/>
<rect y="${30 * s}" width="${20 * s}" height="${3 * s}" fill="${a}"/><path d="M${10 * s} ${34 * s}l${2.5 * s} ${3 * s}l${-2.5 * s} ${3 * s}l${-2.5 * s} ${-3 * s}Z" fill="${a}"/>`),
  trees: (c, a, s = 1) =>
    pattern('trees', [a, String(s)], 40 * s, 44 * s, [[10, 18], [30, 40]]
      .map(([x, y]) => `<path d="M${x * s} ${(y - 14) * s}l${7 * s} ${12 * s}h${-14 * s}Z" fill="${a}"/><rect x="${(x - 1.2) * s}" y="${(y - 2) * s}" width="${2.4 * s}" height="${3 * s}" fill="#6b4226"/><circle cx="${x * s}" cy="${(y - 15) * s}" r="${1.2 * s}" fill="${GOLD}"/>`)
      .join('')),
  gingerbread: (c, a, s = 1) =>
    pattern('ginger', [a, String(s)], 30 * s, 34 * s, [[8, 9], [23, 26]]
      .map(([x, y]) => `<g transform="translate(${x * s} ${y * s}) scale(${s})"><circle cy="-5" r="2.6" fill="${a}"/><path d="M-2.2 -2.6H2.2L5 -1.6V0.4L2.4 0V3L3.6 6.4H1.2L0 3.8L-1.2 6.4H-3.6L-2.4 3V0L-5 0.4V-1.6Z" fill="${a}"/><path d="M-1.5 0.6h3" stroke="#fff" stroke-width=".6"/></g>`)
      .join('')),
};

// ---------- bedding ----------

// The duvet covers the bed from the turned-down sheet (y 0) to the front edge (y 46) and drapes to y 88.
const DUVET_TOP = 'M-73 0H73L89 46H-89Z';
const HEM = (() => {
  let d = '';
  for (let i = 0; i < 7; i++) {
    const x0 = 93 - (186 * i) / 7;
    d += ` Q${r1(x0 - 186 / 14)} 93 ${r1(x0 - 186 / 7)} 88`;
  }
  return d;
})();
const DUVET_FRONT = `M-89 46H89L93 88${HEM}Z`;
const DUVET_HIT = `<path d="M-75 -8H75L89 46L93 92H-93L-89 46Z" fill="transparent"/>`;

function duvet(c, a, pat, extra = '') {
  return `${pat ? `<defs>${pat.def}</defs>` : ''}${withPattern(DUVET_FRONT, shade(c, -0.08), pat)}<path d="${DUVET_FRONT}" fill="#000" opacity=".1"/>
<path d="M-60 48Q-62 70 -66 90M-20 48Q-21 70 -22 92M20 48Q21 70 22 92M60 48Q62 70 66 90" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>
${withPattern(DUVET_TOP, c, pat)}<path d="M-40 6Q-10 14 30 8Q50 5 70 12" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none"/>${extra}
<path d="M-89 46H89" stroke="${shade(c, -0.3)}" stroke-width="1.4"/>
<path d="M-75 -7H75L73 4Q0 8 -73 4Z" fill="${SHEET}" stroke="#d9d4c8" stroke-width=".8"/><path d="M-73 1Q0 5 73 1" stroke="${a}" stroke-width="1.4" fill="none" opacity=".8"/>`;
}

const DUVETS = [
  { id: 'plaidduvet', name: 'Tartan Plaid', color: '#8f1d2c', accent: '#2e7d46', accentName: 'Check', print: 'plaid' },
  { id: 'snowduvet', name: 'Snowflake Fleece', color: '#24407a', accent: '#f4f6fa', accentName: 'Snowflakes', print: 'flakes' },
  { id: 'fairisleduvet', name: 'Fair Isle Knit', color: '#b3202e', accent: '#f4f6fa', accentName: 'Knit', print: 'fairisle' },
  { id: 'stripeduvet', name: 'Candy Stripe', color: '#f4f6fa', accent: '#d62839', accentName: 'Stripes', print: 'stripes' },
  { id: 'treeduvet', name: 'Christmas Trees', color: '#f2ead8', accent: '#2e7d46', accentName: 'Trees', print: 'trees' },
  {
    id: 'quiltduvet', name: 'Patchwork Quilt', color: '#d62839', accent: '#2e7d46', accentName: 'Patches',
    pat: (c, a) =>
      pattern('quilt', [c, a], 40, 40, `<rect width="20" height="20" fill="${c}"/><rect x="20" width="20" height="20" fill="${a}"/><rect y="20" width="20" height="20" fill="${shade(a, 0.35)}"/><rect x="20" y="20" width="20" height="20" fill="${shade(c, 0.35)}"/>
<path d="M2 2H18V18H2Z M22 2H38V18H22Z M2 22H18V38H2Z M22 22H38V38H22Z" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="2 2" opacity=".7"/>`),
  },
];

// ---------- pajamas (hung on a hanger from a peg) ----------

const HANGER = `<path d="M0 -10q4.5 0 4.5 4.5q0 4 -4.5 4V5" stroke="#b8c2cc" stroke-width="1.4" fill="none"/><path d="M0 5L-23 15H23Z" stroke="#c9a06a" stroke-width="2.2" fill="none" stroke-linejoin="round"/>`;
const SHIRT = 'M-14 12L-24 16L-31 50L-22 53L-18 30L-17 60H17L18 30L22 53L31 50L24 16L14 12Q0 21 -14 12Z';
const PANTS = 'M-15 56H15L14 108H3L0 72L-3 108H-14Z';
const PJ_HIT = '<rect x="-34" y="-12" width="68" height="124" fill="transparent"/>';

function pajamaSet(c, a, pat) {
  return `${pat ? `<defs>${pat.def}</defs>` : ''}${HANGER}${withPattern(PANTS, shade(c, -0.06), pat)}
<path d="M-14 104H-3V108H-14Z M3 104H14V108H3Z" fill="${a}"/><path d="M0 72V60" stroke="${shade(c, -0.3)}" stroke-width=".8"/>
${withPattern(SHIRT, c, pat)}<path d="${SHIRT}" fill="none" stroke="${shade(c, -0.3)}" stroke-width=".7"/>
<path d="M-31 50L-22 53L-21.4 49L-30.2 46Z M31 50L22 53L21.4 49L30.2 46Z" fill="${a}"/>
<path d="M-14 12Q0 21 14 12" stroke="${a}" stroke-width="2.4" fill="none"/><path d="M0 18V60" stroke="${a}" stroke-width="1.6"/>
${[26, 36, 46, 55].map((y) => `<circle cx="2.6" cy="${y}" r="1.3" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width=".3"/>`).join('')}
<path d="M-12 40h7v6h-7Z" fill="none" stroke="${a}" stroke-width=".9"/>`;
}

function onesie(c, a, hood) {
  const body = 'M-13 12L-22 16L-29 50L-21 53L-17 32L-16 64L-15 102H-2L0 72L2 102H15L16 64L17 32L21 53L29 50L22 16L13 12Q0 18 -13 12Z';
  return `${HANGER}<ellipse cy="13" rx="12" ry="8" fill="${shade(c, -0.2)}"/>${hood}
<path d="${body}" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8"/>
<path d="M-9 22Q0 26 9 22L8 58Q0 62 -8 58Z" fill="${a}" opacity=".9"/><path d="M0 16V62" stroke="${shade(c, -0.3)}" stroke-width=".8" stroke-dasharray="1.5 1.5"/>
<path d="M-16 98Q-18 106 -10 107Q-2 107 -2 100Z M16 98Q18 106 10 107Q2 107 2 100Z" fill="${shade(c, -0.25)}"/>
<path d="M-29 50L-21 53L-20.4 49.5L-28.4 46.5Z M29 50L21 53L20.4 49.5L28.4 46.5Z" fill="${shade(c, -0.25)}"/>`;
}

const PAJAMAS = [
  { id: 'plaidpjs', name: 'Plaid Flannel PJs', color: '#b3202e', accent: '#1f4d2e', accentName: 'Piping', draw: (c, a) => pajamaSet(c, a, PRINTS.plaid(c, a, 0.45)) },
  { id: 'stripepjs', name: 'Candy Stripe PJs', color: '#f4f6fa', accent: '#d62839', accentName: 'Stripes', draw: (c, a) => pajamaSet(c, a, PRINTS.stripes(c, a, 0.4)) },
  { id: 'fairislepjs', name: 'Fair Isle PJs', color: '#1f4d2e', accent: '#f4f6fa', accentName: 'Knit', draw: (c, a) => pajamaSet(c, a, PRINTS.fairisle(c, a, 0.5)) },
  { id: 'snowpjs', name: 'Snowflake PJs', color: '#2f6fdc', accent: '#f4f6fa', accentName: 'Snowflakes', draw: (c, a) => pajamaSet(c, a, PRINTS.flakes(c, a, 0.5)) },
  { id: 'gingerpjs', name: 'Gingerbread PJs', color: '#f2ead8', accent: '#a0632e', accentName: 'Print', draw: (c, a) => pajamaSet(c, a, PRINTS.gingerbread(c, a, 0.7)) },
  {
    id: 'reindeeronesie', name: 'Reindeer Onesie', color: '#8a5a36', accent: '#f2ead8', accentName: 'Belly',
    draw: (c, a) =>
      onesie(c, a, `<path d="M-7 8Q-14 -2 -12 -10M-12 -4Q-17 -5 -19 -9M7 8Q14 -2 12 -10M12 -4Q17 -5 19 -9" stroke="#6b4226" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<ellipse cx="-12" cy="9" rx="4" ry="2.4" fill="${shade(c, -0.1)}"/><ellipse cx="12" cy="9" rx="4" ry="2.4" fill="${shade(c, -0.1)}"/>`) + '<circle cx="0" cy="17" r="2.4" fill="#d62839"/>',
  },
  {
    id: 'elfonesie', name: 'Elf Onesie', color: '#2e9e55', accent: '#d62839', accentName: 'Trim',
    draw: (c, a) =>
      onesie(c, shade(c, 0.12), `<path d="M-8 9Q-4 -6 8 -12Q6 0 9 9Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".6"/><circle cx="8" cy="-12" r="2.6" fill="${GOLD}"/>`) +
      `<path d="M-13 12L-9 19L-5 13L0 20L5 13L9 19L13 12Q0 18 -13 12Z" fill="${a}"/><rect x="-16" y="56" width="32" height="5" fill="#2b2522"/><rect x="-3" y="55" width="6" height="7" fill="none" stroke="${GOLD}" stroke-width="1.4"/>
${[28, 38, 48].map((y) => `<circle cy="${y}" r="1.6" fill="${GOLD}"/>`).join('')}`,
  },
];

// ---------- pillows ----------

const PILLOW = 'M-15 -2Q-17 -14 -15 -27Q0 -30 15 -27Q17 -14 15 -2Q0 1 -15 -2Z';
const pillow = (c, art = '', pat = null) =>
  `${SHADOW(15)}${pat ? `<defs>${pat.def}</defs>` : ''}${withPattern(PILLOW, c, pat)}<path d="${PILLOW}" fill="none" stroke="${shade(c, -0.3)}" stroke-width=".8"/>${art}
<path d="M-12 -24Q0 -26 12 -24" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>
<circle cx="-15" cy="-27" r="1.6" fill="${shade(c, -0.15)}"/><circle cx="15" cy="-27" r="1.6" fill="${shade(c, -0.15)}"/><circle cx="-15" cy="-2" r="1.6" fill="${shade(c, -0.15)}"/><circle cx="15" cy="-2" r="1.6" fill="${shade(c, -0.15)}"/>`;

const PILLOWS = [
  {
    id: 'treepillow', name: 'Tree Pillow', color: '#f2ead8', accent: '#2e7d46', accentName: 'Tree', hit: standHit(32, 30),
    draw: (c, a) => pillow(c, `<path d="M0 -24L7 -13H3L9 -6H-9L-3 -13H-7Z" fill="${a}"/><rect x="-1.3" y="-6" width="2.6" height="2.6" fill="#6b4226"/><polygon transform="translate(0 -24)" points="${starPoints(2.6, 1.1)}" fill="${GOLD}"/>
${[[-3, -12], [3, -9], [-4, -7.5], [2, -15]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r=".9" fill="${RAINBOW[i]}"/>`).join('')}`),
  },
  {
    id: 'snowpillow', name: 'Snowflake Pillow', color: '#24407a', accent: '#f4f6fa', accentName: 'Snowflake', hit: standHit(32, 30),
    draw: (c, a) => pillow(c, `<g transform="translate(0 -14.5) scale(.6)">${snowflakeShape(a, 1.8)}</g>`),
  },
  {
    id: 'merrypillow', name: 'Merry Pillow', color: '#f4f6fa', accent: '#d62839', accentName: 'Letters', hit: standHit(32, 30),
    draw: (c, a) => pillow(c, `<text y="-11.5" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="9" fill="${a}">Merry</text>
<g transform="translate(0 -6) scale(.3)">${bowShape('#2e7d46')}</g>`),
  },
  {
    id: 'reindeerpillow', name: 'Reindeer Pillow', color: '#b3202e', accent: '#f4f6fa', accentName: 'Reindeer', hit: standHit(32, 30),
    draw: (c, a) => pillow(c, `<path d="M-3 -18Q-7 -24 -5 -27M-5 -22Q-8 -23 -9 -25M3 -18Q7 -24 5 -27M5 -22Q8 -23 9 -25" stroke="${a}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<path d="M-4 -18Q-6 -12 -3 -7Q0 -5 3 -7Q6 -12 4 -18Q0 -20 -4 -18Z" fill="${a}"/><ellipse cx="-6" cy="-17" rx="2.2" ry="1.1" fill="${a}"/><ellipse cx="6" cy="-17" rx="2.2" ry="1.1" fill="${a}"/>
<circle cy="-7.2" r="1.5" fill="#d62839" stroke="${a}" stroke-width=".5"/>`),
  },
  {
    id: 'plaidbolster', name: 'Plaid Bolster', color: '#8f1d2c', accent: '#2e7d46', accentName: 'Check', hit: standHit(40, 18),
    draw: (c, a) => {
      const pat = PRINTS.plaid(c, a, 0.35);
      return `${SHADOW(19)}<defs>${pat.def}</defs>${withPattern('M-17 -15H17V-1H-17Z', c, pat)}
<rect x="-17" y="-15" width="34" height="3" fill="#fff" opacity=".18"/><rect x="-17" y="-4" width="34" height="3" fill="#000" opacity=".15"/>
<ellipse cx="-17" cy="-8" rx="3" ry="7" fill="${shade(c, -0.15)}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cx="17" cy="-8" rx="3" ry="7" fill="${shade(c, -0.15)}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-21 -8h-2l-1 -3M-21 -8h-2l-1 3M21 -8h2l1 -3M21 -8h2l1 3" stroke="${GOLD}" stroke-width="1.2" fill="none"/>`;
    },
  },
  {
    id: 'starpillow', name: 'Star Cushion', color: '#e8b931', hit: standHit(32, 30),
    draw: (c) => `${SHADOW(13)}<polygon transform="translate(0 -14)" points="${starPoints(15, 7)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width="1" stroke-linejoin="round"/>
<polygon transform="translate(0 -14)" points="${starPoints(11, 5)}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1" stroke-dasharray="1.5 1.5"/>
<circle cx="-3" cy="-17" r="1" fill="#2b2522"/><circle cx="3" cy="-17" r="1" fill="#2b2522"/><path d="M-2.5 -12.5Q0 -10.5 2.5 -12.5" stroke="#2b2522" stroke-width=".8" fill="none"/>
<circle cx="-6" cy="-13" r="1.6" fill="#ff6fa8" opacity=".5"/><circle cx="6" cy="-13" r="1.6" fill="#ff6fa8" opacity=".5"/>`,
  },
];

// ---------- bedtime ----------

const BEDTIME = [
  {
    id: 'slippers', name: 'Fluffy Slippers', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur', hit: standHit(34, 14),
    draw: (c, a) => `${SHADOW(16)}${[[-8, -1], [8, 1]].map(([x, dy]) => `<g transform="translate(${x} ${dy})"><path d="M-8 -1Q-9 -9 -2 -10Q6 -10 8 -4Q9 -1 6 0H-6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="M-8 -5Q-8 -11 -2 -11Q2 -11 3 -8Q-1 -6 -8 -5Z" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".5"/><circle cx="5" cy="-6" r="2.4" fill="${a}"/></g>`).join('')}`,
  },
  {
    id: 'milkcookies', name: 'Milk & Cookies', color: '#f4f6fa', hit: standHit(36, 26),
    draw: (c) => `${SHADOW(17)}<ellipse cx="-3" cy="-2" rx="13" ry="3.4" fill="${c}" stroke="${shade(c, -0.2)}" stroke-width=".6"/>
${[[-8, -6], [1, -6], [-4, -10]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5.4" ry="2.6" fill="#c98a4b" stroke="#8a5a2b" stroke-width=".5"/><circle cx="${x - 2}" cy="${y - 0.5}" r=".7" fill="#4a2416"/><circle cx="${x + 1.5}" cy="${y + 0.3}" r=".7" fill="#4a2416"/>`).join('')}
<path d="M9 -24H19L18 -1H10Z" fill="#e8f2f6" opacity=".55" stroke="#c9d6dc" stroke-width=".6"/><path d="M9.6 -18H18.4L18 -1.4H10Z" fill="#fbfcfe"/><path d="M11 -22V-4" stroke="#fff" stroke-width=".8" opacity=".8"/>`,
  },
  {
    id: 'storybook', name: 'Bedtime Storybook', color: '#b3202e', accent: '#e8b931', accentName: 'Title', hit: standHit(24, 32),
    draw: (c, a) => `${SHADOW(11)}<rect x="-8" y="-29" width="18" height="28" rx="1.5" fill="#f4efe2" stroke="#d9d4c8" stroke-width=".5"/>
<rect x="-10" y="-30" width="18" height="29" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><rect x="-10" y="-30" width="3" height="29" fill="${shade(c, -0.2)}"/>
<path d="M-5 -24H5M-4 -21H4" stroke="${a}" stroke-width="1.2"/><polygon transform="translate(0 -13)" points="${starPoints(4.5, 1.9)}" fill="${a}"/><path d="M-5 -5H5" stroke="${a}" stroke-width=".8"/>`,
  },
  {
    id: 'plushreindeer', name: 'Plush Reindeer', color: '#a0703f', accent: '#d62839', accentName: 'Nose', hit: standHit(30, 38),
    draw: (c, a) => `${SHADOW(13)}<path d="M-6 -30Q-10 -38 -8 -42M-8 -36Q-12 -37 -13 -40M6 -30Q10 -38 8 -42M8 -36Q12 -37 13 -40" stroke="#6b4226" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<ellipse cy="-11" rx="10" ry="10" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cy="-9" rx="5.5" ry="6" fill="${shade(c, 0.35)}"/>
<ellipse cx="-7" cy="-2" rx="4.5" ry="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cx="7" cy="-2" rx="4.5" ry="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<ellipse cx="-9" cy="-29" rx="4" ry="2" transform="rotate(-25 -9 -29)" fill="${c}"/><ellipse cx="9" cy="-29" rx="4" ry="2" transform="rotate(25 9 -29)" fill="${c}"/>
<circle cy="-26" r="8" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cy="-22.5" rx="4.5" ry="3.4" fill="${shade(c, 0.35)}"/>
<circle cx="-3" cy="-28" r="1.2" fill="#2b2522"/><circle cx="3" cy="-28" r="1.2" fill="#2b2522"/><circle cy="-23" r="2.2" fill="${a}"/><circle cx="-.6" cy="-23.6" r=".6" fill="#fff" opacity=".7"/>
<path d="M-6 -17Q0 -14 6 -17" stroke="#2e7d46" stroke-width="2.4" fill="none"/>`,
  },
  {
    id: 'starnightlight', name: 'Star Night Light', color: '#e8b931', hit: standHit(26, 30),
    draw: (c) => `${SHADOW(8)}<circle cy="-17" r="16" fill="#ffe9a8" class="halo"/><rect x="-6" y="-5" width="12" height="5" rx="1.5" fill="#f4efe2" stroke="#c9c2b4" stroke-width=".5"/>
<polygon transform="translate(0 -17)" points="${starPoints(11, 5)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><polygon transform="translate(0 -17)" points="${starPoints(6, 2.6)}" fill="#fff8d0" opacity=".85"/>`,
  },
  {
    id: 'alarmclock', name: 'Alarm Clock', color: '#d62839', hit: standHit(28, 32),
    draw: (c) => `${SHADOW(11)}<path d="M-6 -4L-9 0M6 -4L9 0" stroke="#2b2522" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-11 -25A6 6 0 0 1 -3 -30Z M11 -25A6 6 0 0 0 3 -30Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M0 -27V-30M-2 -30H2" stroke="#2b2522" stroke-width="1.2"/>
<circle cy="-15" r="11" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><circle cy="-15" r="8.4" fill="#fbfaf6"/>
${Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return `<circle cx="${r1(Math.sin(t) * 6.8)}" cy="${r1(-15 - Math.cos(t) * 6.8)}" r="${i % 3 ? 0.4 : 0.7}" fill="#2b2522"/>`; }).join('')}
<path d="M0 -15V-20.5M0 -15L3.6 -13" stroke="#2b2522" stroke-width="1" stroke-linecap="round"/><circle cy="-15" r=".9" fill="${c}"/>`,
  },
  {
    id: 'santaletter', name: 'Letter to Santa', color: '#d62839', hit: standHit(32, 26),
    draw: (c) => `${SHADOW(15)}<path d="M-14 -1L-12 -16H8L10 -1Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M-12 -16L-2 -8L8 -16" stroke="${edgeOf(c)}" stroke-width=".7" fill="none"/>
<g transform="rotate(8 4 -12)"><rect x="-2" y="-27" width="17" height="22" fill="#fbfaf6" stroke="#d9d4c8" stroke-width=".5"/>
<text x="6.5" y="-21.5" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="4.2" fill="${c}">Dear Santa</text>
<path d="M1 -18H12M1 -15H11M1 -12H12M1 -9H8" stroke="#8a8f99" stroke-width=".6"/></g><circle cx="-2" cy="-8" r="2" fill="${GOLD}"/>`,
  },
  {
    id: 'nightcap', name: 'Nightcap', color: '#2f6fdc', accent: '#f4f6fa', accentName: 'Trim', hit: standHit(36, 16),
    draw: (c, a) => `${SHADOW(16)}<path d="M-14 -1Q-14 -12 -6 -13Q6 -13 14 -7Q8 -6 4 -3Q0 0 -6 -1Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
${[[-7, -10], [-1, -7], [5, -9], [-9, -4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="${a}" opacity=".8"/>`).join('')}
<rect x="-17" y="-12" width="6" height="12" rx="3" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".5"/><circle cx="15.5" cy="-7" r="3.4" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".5"/>`,
  },
];

// ---------- headboard decor (origin: top of the arch; the arch meets the posts at x ±82, y 27) ----------

/** Points along the headboard's arch, from the left post to the right. */
const archPts = (lift = 0, n = 120) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [-82 + 164 * t, 27 * (1 - 2 * t) ** 2 - lift];
  });
const pts2d = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
const HB_HIT = '<path d="M-96 44Q0 -46 96 44V64H-96Z" fill="transparent"/>';

const HEADBOARD = [
  {
    id: 'hbfairy', name: 'Fairy Lights', color: MULTI, multi: true,
    draw: (c) => {
      const arch = archPts(3);
      const left = Array.from({ length: 41 }, (_, i) => [-86, 24 + i * 2]);
      const right = Array.from({ length: 41 }, (_, i) => [86, 24 + i * 2]);
      return [left, arch, right].map((p) => `<path d="${pts2d(p)}" stroke="#2b3a2e" stroke-width="1.1" fill="none" opacity=".8"/>${bulbs(p, c, p === arch ? 9 : 8)}`).join('');
    },
  },
  {
    id: 'hbgarland', name: 'Pine Garland', color: '#d62839',
    draw: (c) => {
      const d = pts2d(archPts(2));
      return `<path d="${d}" stroke="#1f5a33" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#2e8b4a" stroke-width="6" fill="none" stroke-dasharray="2 3" stroke-linecap="round"/>
<path d="${d}" stroke="#3aa25c" stroke-width="3" fill="none" stroke-dasharray="1 5" stroke-linecap="round"/>
${archPts(2, 6).slice(1, 6).map(([x, y], i) => (i % 2 ? berryCluster(r1(x), r1(y + 2), '#b3202e', 1.8) : '')).join('')}
${[[-82, 25], [0, -2], [82, 25]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.5)">${bowShape(c)}</g>`).join('')}
<path d="M-84 30q-3 14 1 26M84 30q3 14 -1 26" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'hbbunting', name: 'Merry Bunting', color: '#d62839', accent: '#2e7d46', accentName: 'Second color',
    draw: (c, a) => {
      const n = 9;
      const sag = (t) => 18 + 22 * Math.sin(Math.PI * t);
      const string = Array.from({ length: 41 }, (_, i) => [-86 + (172 * i) / 40, sag(i / 40)]);
      return `<path d="${pts2d(string)}" stroke="#e9dcc6" stroke-width="1" fill="none"/>${Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n;
        const x = r1(-86 + 172 * t);
        const y = r1(sag(t));
        const col = i % 2 ? a : c;
        return `<path d="M${x - 8} ${y}H${x + 8}L${x} ${y + 15}Z" fill="${col}" stroke="${shade(col, -0.3)}" stroke-width=".5"/>${'MERRYXMAS'[i] ? `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="700" font-size="7" fill="#fff">${'MERRYXMAS'[i]}</text>` : ''}`;
      }).join('')}`;
    },
  },
  {
    id: 'hbstars', name: 'Hanging Stars', color: '#e8b931',
    draw: (c) =>
      archPts(0, 8)
        .slice(1, 8)
        .map(([x, y], i) => {
          const len = [30, 46, 24, 40, 24, 46, 30][i];
          const s = i % 2 ? 5.5 : 7;
          return `<path d="M${r1(x)} ${r1(y)}V${r1(y + len - s)}" stroke="#e9dcc6" stroke-width=".7"/><circle cx="${r1(x)}" cy="${r1(y + len)}" r="${s + 5}" fill="#ffcf7a" class="halo"/>
<polygon transform="translate(${r1(x)} ${r1(y + len)})" points="${starPoints(s, s * 0.45)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>`;
        })
        .join(''),
  },
];

// ---------- catalog ----------

export const BEDROOM_ITEMS = [
  ...DUVETS.map(({ print, pat, ...it }) => ({
    ...it, cat: 'bedding', hit: DUVET_HIT,
    draw: (c, a) => duvet(c, a, pat ? pat(c, a) : PRINTS[print](c, a)),
  })),
  ...PAJAMAS.map((it) => ({ ...it, cat: 'pajamas', hit: PJ_HIT })),
  ...PILLOWS.map((it) => ({ ...it, cat: 'pillows' })),
  ...BEDTIME.map((it) => ({ ...it, cat: 'bedtime' })),
  ...HEADBOARD.map((it) => ({ ...it, cat: 'headboard', hit: HB_HIT })),
];
