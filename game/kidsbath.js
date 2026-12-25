// Kids' bath decorations: bubble baths (origin: middle of the tub's rim, see TUB in scene.js; each piles the
// tub's foam in its own colors and tops it off), bath toys (origin: bottom centre, standing on the tub or sink rim,
// the mirror shelf, the window sill or the floor) and hooded towels (origin: the middle peg of the towel rail, see TOWEL_PEG;
// the hood hangs over the peg with the towel draped below it to y 150).
import { GOLD, RAINBOW, caneShape, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { PEG_RAIL_ART, TUB_ART, foamArt } from './scene.js';

export const KIDSBATH_CATEGORIES = [
  {
    id: 'bubblebath', scenes: ['kidsbath'], slot: true, slotVerb: 'bubbles up in the tub!', name: 'Bubble Baths', short: 'Bubbles',
    icon: 'snowsuds', iconView: '-62 -130 124 96', view: '-128 -134 256 242', previewArt: TUB_ART, tape: '#6fc3d8',
  },
  { id: 'bathtoys', scenes: ['kidsbath'], name: 'Bath Toys', short: 'Toys', icon: 'reindeerduck', iconView: '-24 -46 50 50', view: '-46 -68 92 74', tape: '#e8b931' },
  {
    id: 'bathtowels', scenes: ['kidsbath'], slot: true, slotVerb: 'hangs on the peg!', name: 'Hooded Towels', short: 'Towels',
    icon: 'reindeertowel', iconView: '-46 -34 92 92', view: '-62 -36 124 192', previewArt: PEG_RAIL_ART, tape: '#d62839',
  },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.2" fill="#000" opacity=".25"/>`;
const INK = '#2b2522';
const SNOW = '#fbfdff';
const SKIN = '#f3c9a3';

/** Mix a #rrggbb color toward white (amt > 0) or black (amt < 0), as #rrggbb so the foam can shade it again. */
function mix(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const target = amt < 0 ? 0 : 255;
  const ch = (s) => Math.round(((n >> s) & 255) + (target - ((n >> s) & 255)) * Math.abs(amt));
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}

/** A button eye with a glint. */
const eye = (x, y, r = 1.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.4)}" fill="#fff"/>`;
const cheeks = (x, y, r = 1.8) => `<circle cx="${-x}" cy="${y}" r="${r}" fill="#ff6f8a" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ff6f8a" opacity=".35"/>`;

// ---------- bubble baths (origin: middle of the tub's rim) ----------

const BUBBLE_HIT = '<rect x="-126" y="-134" width="252" height="146" fill="transparent"/>';

/** A round foam ball in `c` (snowmen, beards), outlined like the foam's bubbles. */
const suds = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r + 1}" fill="${shade(c, -0.2)}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${r1(x - r * 0.38)}" cy="${r1(y - r * 0.4)}" r="${r1(r * 0.2)}" fill="#fff" opacity=".85"/>`;

/** A soap bubble floating over the foam, tinted `c`. */
const bigBubble = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="1.4"/>
<path d="M${r1(x - r * 0.6)} ${r1(y - r * 0.1)}A${r1(r * 0.6)} ${r1(r * 0.6)} 0 0 1 ${r1(x - r * 0.05)} ${r1(y - r * 0.6)}" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="${r1(x + r * 0.4)}" cy="${r1(y + r * 0.35)}" r="${r1(r * 0.12)}" fill="#fff"/>`;

/** A peppermint candy: three `c` wedges on white. */
const peppermint = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${edgeOf(c)}" stroke-width=".6"/>
${[0, 120, 240].map((a) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0V${-r}A${r} ${r} 0 0 1 ${r1(r * 0.87)} ${r1(-r * 0.5)}Z" fill="${c}"/>`).join('')}<circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.4)}" r="${r1(r * 0.22)}" fill="#fff" opacity=".7"/>`;

/** A candy cane stuck in the foam at (x, y), leaning `deg`. */
const cane = (x, y, deg, c, s = 1.7) => `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">${caneShape(c)}</g>`;

const BUBBLE_BATHS = [
  {
    id: 'snowsuds', name: 'Snowman Suds', color: '#f4f6fa', accent: '#d62839', accentName: 'Scarf',
    draw: (c, a) => {
      const arm = 'M-12 -86L-26 -96M-21 -92.6L-23 -99M-21 -92.6L-27.6 -91';
      return `${foamArt(c)}${[1, -1].map((s) => `<path d="${arm}" transform="scale(${s} 1)" stroke="#6b4226" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}
${suds(0, -84, 14, c)}${suds(0, -104, 10, c)}${[-90, -82].map((y) => `<circle cy="${y}" r="1.6" fill="${INK}"/>`).join('')}
${eye(-3.6, -106, 1.4)}${eye(3.6, -106, 1.4)}<path d="M0 -103.4L10 -101.8L0 -100.2Z" fill="#f08a24" stroke="#b8621a" stroke-width=".4"/>
${[-3.6, -1.8, 0, 1.8, 3.6].map((x, i) => `<circle cx="${x}" cy="${r1(-98.4 + Math.abs(i - 2) * -0.6)}" r=".6" fill="${INK}"/>`).join('')}
<path d="M-10 -96Q0 -91 10 -96L10.6 -92Q0 -87 -10.6 -92Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M5 -93L8 -80L12.6 -81.4L9.6 -94Z" fill="${shade(a, -0.1)}" stroke="${edgeOf(a)}" stroke-width=".5"/>
<ellipse cy="-113.2" rx="11" ry="2.2" fill="${INK}"/><rect x="-7" y="-126" width="14" height="13" rx="1.2" fill="${INK}"/><rect x="-7" y="-117.6" width="14" height="2.6" fill="${a}"/>`;
    },
  },
  {
    id: 'rainbowsuds', name: 'Rainbow Bubbles', color: '#f4f6fa',
    draw: (c) => {
      const pastels = RAINBOW.map((r) => mix(r, 0.7));
      const fills = pastels.flatMap((p) => [c, p]);
      const big = [[-86, -44, 9], [-54, -80, 12], [-12, -104, 10], [30, -90, 13], [70, -66, 10], [100, -34, 7], [62, -110, 6], [-92, -84, 6]];
      return `${foamArt(fills)}${big.map(([x, y, r], i) => bigBubble(x, y, r, RAINBOW[i % RAINBOW.length])).join('')}`;
    },
  },
  {
    id: 'peppermintsuds', name: 'Peppermint Swirl', color: '#d62839',
    draw: (c) => `${foamArt([SNOW, mix(c, 0.35), SNOW, SNOW, mix(c, 0.7)])}${cane(84, -40, 14, c)}
${peppermint(-60, -62, 9, c)}${peppermint(-6, -88, 10, c)}${peppermint(40, -74, 8, c)}${peppermint(-98, -26, 6.4, c)}`,
  },
  {
    id: 'sugarplumsuds', name: 'Sugar Plum Fizz', color: '#ff6fa8', accent: '#e8b931', accentName: 'Sparkles',
    draw: (c, a) => {
      const plum = (x, y) => `<circle cx="${x}" cy="${y}" r="7.4" fill="#8e4bc4" stroke="#5c2a86" stroke-width=".6"/>${[[-3, -2], [2, -4], [3, 2], [-2, 3], [0, -0.4]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r=".7" fill="#fff" opacity=".9"/>`).join('')}
<path d="M${x} ${y - 7}q1 -4 5 -5q-1 4 -5 5Z" fill="#2e9e55"/>`;
      const sparkle = (x, y, s, i) => `<polygon transform="translate(${x} ${y}) scale(${s})" points="${starPoints(6, 1.6, 4)}" fill="${a}" class="glow" style="animation-delay:-${(i * 0.5).toFixed(1)}s"/><polygon transform="translate(${x} ${y}) scale(${s})" points="${starPoints(4.6, 1.2, 4)}" fill="${a}"/>`;
      return `${foamArt([mix(c, 0.6), mix(c, 0.4), mix('#c77dff', 0.6), mix(c, 0.72)])}${plum(-46, -70)}${plum(12, -88)}${plum(58, -58)}
${[[-82, -52, 1.5], [-20, -104, 1.8], [36, -102, 1.2], [88, -40, 1.5], [-4, -70, 1.1], [76, -86, 1.4], [-66, -92, 1.2]].map(([x, y, s], i) => sparkle(x, y, s, i)).join('')}`;
    },
  },
  {
    id: 'santasuds', name: 'Bubble Beard Santa', color: '#d62839',
    draw: (c) => {
      const beard = [[-20, -86, 5], [20, -86, 5], [-13, -79, 7], [13, -79, 7], [-6, -73, 6.4], [6, -73, 6.4], [0, -78, 8]];
      return `<circle cy="-94" r="16" fill="${SKIN}" stroke="#c99a74" stroke-width=".7"/>${foamArt(SNOW)}${beard.map(([x, y, r]) => suds(x, y, r, SNOW)).join('')}
${eye(-5.6, -96, 1.6)}${eye(5.6, -96, 1.6)}${cheeks(9, -90, 2.4)}<path d="M0 -89Q-6 -92 -12 -87Q-6 -84 0 -87Q6 -84 12 -87Q6 -92 0 -89Z" fill="#fff" stroke="#d9dee4" stroke-width=".5"/><circle cy="-90.6" r="2.6" fill="#e88a78"/>
<path d="M-15 -104Q-10 -124 8 -128Q22 -130 30 -116L25 -112Q19 -120 10 -112Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><path d="M-8 -116Q-2 -124 8 -125" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none"/>
<rect x="-18" y="-109" width="36" height="8" rx="4" fill="#fff" stroke="#d9dee4" stroke-width=".6"/><circle cx="29.6" cy="-113" r="5" fill="#fff" stroke="#d9dee4" stroke-width=".6"/>`;
    },
  },
  {
    id: 'frostsuds', name: 'Snowflake Foam', color: '#8fd6f5', accent: '#f4f6fa', accentName: 'Snowflakes',
    draw: (c, a) => `${foamArt([c, mix(c, 0.35), mix(c, -0.12)])}
${[[-70, -58, 0.75], [-18, -94, 0.9], [36, -80, 0.7], [80, -46, 0.8], [4, -56, 0.55], [-100, -28, 0.55], [64, -108, 0.5]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${snowflakeShape(a)}</g>`).join('')}`,
  },
  {
    id: 'cocoasuds', name: 'Hot Cocoa Bubbles', color: '#c06a35', accent: '#f4f6fa', accentName: 'Marshmallows',
    draw: (c, a) => {
      const mallow = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg})"><rect x="-7" y="-6" width="14" height="12" rx="3.4" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".7"/><rect x="-5.4" y="-4.6" width="6" height="2.4" rx="1.2" fill="#fff" opacity=".8"/></g>`;
      return `${foamArt([mix(c, 0.5), mix(c, 0.35), mix(c, 0.65)])}${cane(-86, -36, -16, '#d62839')}
${[[-52, -66, -12], [-8, -92, 8], [30, -80, -6], [70, -56, 16], [6, -66, 2], [-28, -78, 20], [96, -26, -8]].map(([x, y, d]) => mallow(x, y, d)).join('')}`;
    },
  },
].map((it) => ({ ...it, cat: 'bubblebath', hit: BUBBLE_HIT }));

// ---------- bath toys (standing; bottom centre) ----------

const DUCK_BODY = 'M-17 -13C-20 -17 -21 -20 -20 -22C-13 -18 -7 -17 0 -17C10 -18 17 -14 16 -8C15 -2 8 0 -1 0C-11 0 -17 -5 -17 -13Z';

/** A rubber duck facing right in `c`, with `hat` drawn on its head (centre (8, -23)). */
function duck(c, hat = '') {
  const e = edgeOf(c);
  return `<path d="${DUCK_BODY}" fill="${c}" stroke="${e}" stroke-width=".7"/><path d="M-10 -11C-6 -5 3 -5 6 -11C1 -13 -5 -13 -10 -11Z" fill="${shade(c, -0.12)}"/>
<circle cx="8" cy="-23" r="8.6" fill="${c}" stroke="${e}" stroke-width=".7"/><path d="M15 -23C21 -25 24 -22 23 -20C21 -18 17 -18 14 -19Z" fill="#f08a24" stroke="#c0661a" stroke-width=".5"/>
${eye(11, -24.6, 1.5)}<circle cx="11.6" cy="-20.4" r="1.7" fill="#ff6f8a" opacity=".35"/>${hat}`;
}
const santaHat = (c) => `<path d="M0 -29C1 -39 8 -42 13 -39C6 -38 14 -34 15 -30Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="-2" y="-31.5" width="19" height="4.4" rx="2.2" fill="#fff" stroke="#d9d4ca" stroke-width=".5"/><circle cx="14" cy="-39" r="2.6" fill="#fff" stroke="#d9d4ca" stroke-width=".5"/>`;
const elfHat = (c) => `<path d="M-.5 -29Q1 -40 -7 -45Q4 -44 10 -37Q14 -33 16.5 -29Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="-1.4" y="-31" width="19" height="3.6" rx="1.8" fill="#d62839"/><circle cx="-7" cy="-45" r="2" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/>`;

const BATH_TOYS = [
  {
    id: 'reindeerduck', name: 'Reindeer Duck', color: '#e8b931', accent: '#d62839', accentName: 'Nose & collar', hit: standHit(46, 44),
    draw: (c, a) => `${SHADOW(17)}<path d="M4 -30Q1 -38 -4 -41M1.6 -35.6Q-2 -35 -4.4 -32.6M12 -30Q15 -38 20 -40M14.6 -35.4Q18 -35 20.4 -32" stroke="#8a5a36" stroke-width="2.2" fill="none" stroke-linecap="round"/>
${duck(c)}<circle cx="23" cy="-21.4" r="4.4" fill="${a}" class="halo"/><circle cx="23" cy="-21.4" r="2.4" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cx="22.2" cy="-22.2" r=".8" fill="#fff" opacity=".8"/>
<path d="M1 -15.6Q8 -12.4 15 -16.4" stroke="${a}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="8" cy="-12.6" r="2" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/>`,
  },
  {
    id: 'duckparade', name: 'Duckling Parade', color: '#e8b931', accent: '#2e9e55', accentName: 'Elf hats', hit: standHit(86, 46),
    draw: (c, a) => `${SHADOW(42)}<g transform="translate(-32 0) scale(.5)">${duck(c, elfHat(a))}</g><g transform="translate(-12 0) scale(.62)">${duck(c, elfHat(a))}</g>
<g transform="translate(18 0)">${duck(c, santaHat('#d62839'))}</g>`,
  },
  {
    id: 'sailboat', name: 'Toy Sailboat', color: '#d62839', accent: '#f4f6fa', accentName: 'Sails', hit: standHit(54, 64),
    draw: (c, a) => `${SHADOW(22)}<path d="M0 -14V-62" stroke="#8a5a36" stroke-width="2.4" stroke-linecap="round"/><path d="M0 -62L10 -59L0 -56Z" fill="#2e9e55"/>
<path d="M2 -59Q22 -38 24 -18H2Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".7"/><path d="M-2 -54Q-16 -34 -18 -18H-2Z" fill="${shade(a, -0.08)}" stroke="${edgeOf(a)}" stroke-width=".7"/>
<polygon transform="translate(12 -30)" points="${starPoints(5, 2.2)}" fill="${GOLD}"/>
<path d="M-26 -16H26Q22 -2 14 0H-14Q-22 -2 -26 -16Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><path d="M-25 -12.4H25" stroke="#fff" stroke-width="2" opacity=".8"/>
${[-12, 0, 12].map((x) => `<circle cx="${x}" cy="-6" r="2.2" fill="#fff" stroke="${edgeOf(c)}" stroke-width=".6"/>`).join('')}`,
  },
  {
    id: 'windpenguin', name: 'Wind-Up Penguin', color: '#24407a', accent: '#d62839', accentName: 'Earmuffs', hit: standHit(44, 44),
    draw: (c, a) => {
      const e = edgeOf(c);
      const flipper = 'M-13 -22Q-20 -14 -17 -6Q-13 -10 -11.6 -16Z';
      return `${SHADOW(14)}${[-1, 1].map((s) => `<ellipse cx="${s * 5}" cy="-1.6" rx="4.4" ry="2" fill="#f2a33a" stroke="#c07a20" stroke-width=".5"/>`).join('')}
<rect x="12" y="-19.2" width="8" height="2.4" fill="${GOLD}"/><path d="M20 -18Q21 -28 26 -25Q28 -21 20 -18Q21 -8 26 -11Q28 -15 20 -18Z" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".6"/>
${[1, -1].map((s) => `<path d="${flipper}" transform="scale(${s} 1)" fill="${c}" stroke="${e}" stroke-width=".6"/>`).join('')}
<ellipse cy="-17" rx="13" ry="16" fill="${c}" stroke="${e}" stroke-width=".7"/><ellipse cy="-14" rx="8.6" ry="11.6" fill="#f7f4ec"/>
${eye(-4, -22, 1.5)}${eye(4, -22, 1.5)}${cheeks(6.6, -18)}<path d="M-3 -19H3L0 -15.6Z" fill="#f2a33a" stroke="#c07a20" stroke-width=".4"/>
<path d="M-12 -25Q0 -40 12 -25" stroke="${shade(a, -0.3)}" stroke-width="2" fill="none"/><circle cx="-12.4" cy="-24.4" r="4.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cx="12.4" cy="-24.4" r="4.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>
<circle cx="-13.6" cy="-25.8" r="1.4" fill="#fff" opacity=".5"/><circle cx="11.2" cy="-25.8" r="1.4" fill="#fff" opacity=".5"/>`;
    },
  },
  {
    id: 'elfshampoo', name: 'Elf Shampoo', color: '#2e9e55', accent: '#d62839', accentName: 'Hat',
    hit: standHit(38, 60),
    draw: (c, a) => {
      const e = edgeOf(c);
      return `${SHADOW(11)}${[-1, 1].map((s) => `<path d="M${s * 10} -26L${s * 18} -33L${s * 11} -19Z" fill="${SKIN}" stroke="#c99a74" stroke-width=".5"/>`).join('')}
<path d="M-11 -4V-30Q-11 -36 -5 -36H5Q11 -36 11 -30V-4Q11 0 7 0H-7Q-11 0 -11 -4Z" fill="${c}" stroke="${e}" stroke-width=".7"/><rect x="-8.6" y="-32" width="2.4" height="28" rx="1.2" fill="#fff" opacity=".3"/>
<rect x="-8" y="-29" width="16" height="13" rx="3" fill="${SKIN}"/>${eye(-3.2, -24, 1.2)}${eye(3.2, -24, 1.2)}${cheeks(5, -20.6, 1.4)}<path d="M-2.4 -20Q0 -18 2.4 -20" stroke="${INK}" stroke-width=".6" fill="none"/>
<path d="M-11 -14${'l2.75 3l2.75 -3'.repeat(4)}V-9H-11Z" fill="${a}"/><circle cy="-6" r="1.2" fill="${GOLD}"/>
<path d="M-9 -35Q-4 -48 4 -54Q12 -56 16 -48Q8 -50 7 -44Q6 -38 9 -35Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><rect x="-10" y="-37" width="20" height="4" rx="2" fill="#fff" stroke="#d9dee4" stroke-width=".5"/>
<circle cx="16" cy="-48" r="2.4" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/>`;
    },
  },
  {
    id: 'crayoncup', name: 'Bath Crayons', color: '#2f6fdc', hit: standHit(30, 48),
    draw: (c) => {
      const crayons = [[-8, 14, 0], [-3.4, 20, 1], [1.2, 16, 2], [5.8, 22, 3], [9.6, 12, 4]]
        .map(([x, h, i]) => {
          const col = RAINBOW[i];
          const y = -24 - h;
          return `<rect x="${x - 2.2}" y="${y}" width="4.4" height="${h + 4}" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".4"/><path d="M${x - 2.2} ${y}L${x} ${y - 5}L${x + 2.2} ${y}Z" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".4"/><rect x="${x - 2.2}" y="${y + 4}" width="4.4" height="1.4" fill="#fff" opacity=".6"/>`;
        })
        .join('');
      return `${SHADOW(12)}${crayons}<path d="M-12 -24H12L10 0H-10Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><rect x="-13" y="-26" width="26" height="4" rx="1.4" fill="${shade(c, 0.25)}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<polygon transform="translate(0 -12)" points="${starPoints(6, 2.6)}" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/><rect x="-8.6" y="-20" width="2" height="17" rx="1" fill="#fff" opacity=".3"/>`;
    },
  },
  {
    id: 'squirtwhale', name: 'Squirt Whale', color: '#1a9c9c', accent: '#d62839', accentName: 'Hat', hit: standHit(58, 50),
    draw: (c, a) => {
      const e = edgeOf(c);
      return `${SHADOW(22)}<path d="M-4 -30V-38M-4 -38Q-10 -46 -15 -41M-4 -38Q2 -46 7 -42" stroke="#8fd6f5" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<circle cx="-16" cy="-37" r="1.4" fill="#8fd6f5"/><circle cx="8" cy="-38.4" r="1.2" fill="#8fd6f5"/>
<path d="M-20 -10Q-28 -12 -31 -24Q-26 -21 -23.6 -23Q-22.6 -16 -18 -15Z" fill="${c}" stroke="${e}" stroke-width=".7" stroke-linejoin="round"/>
<path d="M-22 -8Q-24 -30 2 -30Q22 -30 24 -14Q25 -2 14 0H-14Q-22 0 -22 -8Z" fill="${c}" stroke="${e}" stroke-width=".7"/><path d="M-16 -1Q0 -11 22 -7Q20 -1 14 0H-14Z" fill="${shade(c, 0.5)}"/>
<path d="M-6 -4Q4 -6 14 -4" stroke="${shade(c, 0.2)}" stroke-width=".8" fill="none"/><path d="M-12 -24Q-6 -28 0 -28" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>
${eye(14, -16, 1.6)}<circle cx="17.4" cy="-11.4" r="2" fill="#ff6f8a" opacity=".4"/><path d="M15 -8.6q4 1.8 7.4 -1.4" stroke="${INK}" stroke-width=".7" fill="none" stroke-linecap="round"/>
<path d="M8 -27C9 -37 16 -40 21 -37C14 -36 22 -32 23 -28Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><rect x="6" y="-29.6" width="19" height="4.4" rx="2.2" fill="#fff" stroke="#d9d4ca" stroke-width=".5"/><circle cx="22" cy="-37" r="2.6" fill="#fff" stroke="#d9d4ca" stroke-width=".5"/>`;
    },
  },
].map((it) => ({ ...it, cat: 'bathtoys' }));

// ---------- hooded towels (origin: the middle peg) ----------

const TOWEL_BODY = 'M-30 24Q-35 84 -40 146Q-30 151 -20 148Q-10 152 0 148Q10 152 20 148Q30 151 40 146Q35 84 30 24Z';
const HOOD = 'M0 -6Q-28 -6 -32 20Q-34 42 -24 52Q0 60 24 52Q34 42 32 20Q28 -6 0 -6Z';
const TOWEL_HIT = '<rect x="-48" y="-34" width="96" height="190" fill="transparent"/>';

/**
 * A hooded towel in `c` hung by its hood: `back` is drawn behind the hood (ears, antlers, hood tips), `body` over
 * the towel below it and `face` over the hood (whose middle is about (0, 24)).
 */
function hoodedTowel(c, { back = '', body = '', face = '' }) {
  const e = edgeOf(c);
  return `<path d="${TOWEL_BODY}" transform="translate(3 3)" fill="#000" opacity=".14"/><path d="${TOWEL_BODY}" fill="${c}" stroke="${e}" stroke-width=".8"/>
<path d="M-16 30V146M0 34V148M16 30V146" stroke="#000" stroke-width="1.4" opacity=".07"/>${body}${back}
<path d="${HOOD}" fill="${c}" stroke="${e}" stroke-width=".8"/><path d="M-24 46Q0 54 24 46" stroke="${e}" stroke-width="1" fill="none" opacity=".5"/>${face}`;
}

const TOWELS = [
  {
    id: 'reindeertowel', name: 'Reindeer Towel', color: '#a0703f', accent: '#d62839', accentName: 'Nose & hem',
    draw: (c, a) => {
      const antler = 'M-12 0Q-18 -14 -26 -22M-17 -11Q-24 -12 -30 -8M-21.6 -17Q-22 -25 -18 -30';
      return hoodedTowel(c, {
        back: `${[1, -1].map((s) => `<g transform="scale(${s} 1)"><path d="${antler}" stroke="#a88a5c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${antler}" stroke="#ecdcb4" stroke-width="3.2" fill="none" stroke-linecap="round"/>
<ellipse cx="-33" cy="10" rx="9" ry="4.4" transform="rotate(-24 -33 10)" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cx="-33" cy="10" rx="5" ry="2" transform="rotate(-24 -33 10)" fill="${shade(c, 0.45)}"/></g>`).join('')}`,
        body: `<path d="M-39 134Q0 142 39 134" stroke="${a}" stroke-width="5" fill="none"/>`,
        face: `<ellipse cy="36" rx="15" ry="11" fill="${shade(c, 0.45)}"/>${eye(-10, 20, 2.4)}${eye(10, 20, 2.4)}
<circle cy="30" r="8" fill="${a}" class="halo"/><circle cy="30" r="5" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><circle cx="-1.6" cy="28.4" r="1.6" fill="#fff" opacity=".8"/><path d="M-5 40Q0 44 5 40" stroke="${INK}" stroke-width="1" fill="none" stroke-linecap="round"/>`,
      });
    },
  },
  {
    id: 'santatowel', name: 'Santa Towel', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur & beard',
    draw: (c, a) => hoodedTowel(c, {
      body: `<path d="M-35.6 84H35.6L36.4 96H-36.4Z" fill="${INK}"/><rect x="-8" y="83" width="16" height="14" rx="2" fill="none" stroke="${GOLD}" stroke-width="3"/><path d="M-38.6 138Q0 146 38.6 138" stroke="${a}" stroke-width="10" fill="none"/>`,
      face: `<ellipse cy="24" rx="14" ry="12" fill="${SKIN}"/><rect x="-23" y="5" width="46" height="9" rx="4.5" fill="${a}" stroke="${shade(a, -0.15)}" stroke-width=".6"/>
${eye(-6, 21, 1.8)}${eye(6, 21, 1.8)}<path d="M-16 25Q-17 46 0 50Q17 46 16 25Q8 33 0 31Q-8 33 -16 25Z" fill="${a}" stroke="${shade(a, -0.15)}" stroke-width=".6"/>
<path d="M0 30Q-6 26 -12 31Q-6 34 0 32Q6 34 12 31Q6 26 0 30Z" fill="${a}" stroke="${shade(a, -0.15)}" stroke-width=".6"/><circle cy="27.6" r="3" fill="#e88a78"/>
<path d="M6 -4Q24 -16 36 0L30 6Q24 -2 12 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><circle cx="35" cy="3" r="6" fill="${a}" stroke="${shade(a, -0.15)}" stroke-width=".6"/>`,
    }),
  },
  {
    id: 'penguintowel', name: 'Penguin Towel', color: '#24407a', accent: '#f08a24', accentName: 'Beak & feet',
    draw: (c, a) => hoodedTowel(c, {
      body: `<ellipse cy="98" rx="22" ry="38" fill="#f7f4ec"/>${[-14, 14].map((x) => `<ellipse cx="${x}" cy="147" rx="9" ry="4" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>`).join('')}`,
      face: `<path d="M0 14C-6 4 -22 6 -22 24C-22 40 -10 48 0 48C10 48 22 40 22 24C22 6 6 4 0 14Z" fill="#f7f4ec"/>${eye(-8, 24, 2.6)}${eye(8, 24, 2.6)}${cheeks(12, 32, 2.4)}
<path d="M-5 30H5L0 37Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>`,
    }),
  },
  {
    id: 'elftowel', name: 'Elf Towel', color: '#2e9e55', accent: '#d62839', accentName: 'Stripes & hem',
    draw: (c, a) => {
      const hem = Array.from({ length: 8 }, (_, i) => `M${-38 + i * 10} 136l5 9l5 -9Z`).join('');
      return hoodedTowel(c, {
        back: `<path d="M-14 0Q4 -40 36 -34Q20 -24 14 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><path d="M-2 -18Q10 -26 18 -28M6 -28Q14 -32 24 -33" stroke="${a}" stroke-width="3" fill="none"/>
<circle cx="36" cy="-34" r="3.6" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".6"/>${[1, -1].map((s) => `<path d="M${s * 30} 14L${s * 46} 2L${s * 33} 30Z" fill="${shade(c, 0.15)}" stroke="${edgeOf(c)}" stroke-width=".7"/>`).join('')}`,
        body: `<path d="${hem}" fill="${a}"/><path d="M-30 58${'l5 8l5 -8'.repeat(6)}" stroke="${a}" stroke-width="2.4" fill="none"/>`,
        face: `${eye(-9, 22, 2.4)}${eye(9, 22, 2.4)}${cheeks(13, 30, 2.6)}<path d="M-7 32Q0 38 7 32" stroke="${INK}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
      });
    },
  },
  {
    id: 'snowmantowel', name: 'Snowman Towel', color: '#f4f6fa', accent: '#d62839', accentName: 'Scarf',
    draw: (c, a) => hoodedTowel(c, {
      body: `${[72, 96, 120].map((y) => `<circle cy="${y}" r="3.4" fill="${INK}"/>`).join('')}<path d="M8 52L16 98L27 95L21 50Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>
<path d="M12 72L24 70M14 84L25 82" stroke="#fff" stroke-width="2.4" opacity=".85"/><path d="M-28 46Q0 60 28 46L29 54Q0 68 -29 54Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>`,
      face: `${eye(-8, 20, 2.6)}${eye(8, 20, 2.6)}<path d="M0 25L17 29L0 32Z" fill="#f08a24" stroke="#b8621a" stroke-width=".5"/>
${[-8, -4, 0, 4, 8].map((x, i) => `<circle cx="${x}" cy="${38 + Math.abs(i - 2) * -1.4}" r="1.3" fill="${INK}"/>`).join('')}
<ellipse cy="-4" rx="24" ry="4" fill="${INK}"/><rect x="-14" y="-28" width="28" height="24" rx="2" fill="${INK}"/><rect x="-14" y="-12" width="28" height="5" fill="${a}"/><rect x="-11" y="-26" width="3" height="20" fill="#fff" opacity=".12"/>`,
    }),
  },
].map((it) => ({ ...it, cat: 'bathtowels', hit: TOWEL_HIT }));

// ---------- catalog ----------

export const KIDSBATH_ITEMS = [...BUBBLE_BATHS, ...BATH_TOYS, ...TOWELS];
