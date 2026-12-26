// How the cat looks: its name, coat, fur and marking colors and outfit (all groomed at the cat room's mirror), and
// its artwork in every pose. Poses face right with the origin on the floor between the paws; outfits are drawn
// around the middle of the head, so they follow it as it nuzzles and munches.
import { COLORS, GOLD, shade, tone } from './items.js';

export const DEFAULT_NAME = 'Kitty';
export const NAME_MAX = 6;
const NAMES = ['Mochi', 'Tiger', 'Luna', 'Ziggy', 'Pepper', 'Holly', 'Jingle', 'Noel', 'Comet', 'Cupid', 'Frosty', 'Ginger', 'Cocoa', 'Sugar', 'Sprout', 'Nutmeg', 'Clove', 'Olive', 'Pixel', 'Mango', 'Bean', 'Tofu', 'Waffle', 'Socks', 'Peanut', 'Snowy', 'Velvet', 'Misty', 'Ember', 'Star', 'Muffin', 'Button'];

export const FUR_COLORS = [
  { name: 'Ginger', hex: '#f2a65a' },
  { name: 'Caramel', hex: '#c98a4a' },
  { name: 'Cream', hex: '#f1dcb4' },
  { name: 'Snow', hex: '#f7f4ef' },
  { name: 'Silver', hex: '#b9c0c8' },
  { name: 'Smoke', hex: '#7d8590' },
  { name: 'Midnight', hex: '#3f3a3d' },
  { name: 'Cocoa', hex: '#8a5a36' },
  { name: 'Bubblegum', hex: '#f6a8c8' },
  { name: 'Lavender', hex: '#bba6e6' },
  { name: 'Mint', hex: '#9ad9c0' },
  { name: 'Sky', hex: '#9cc8f0' },
];

export const MARK_COLORS = [
  { name: 'Orange', hex: '#d47f36' },
  { name: 'Cocoa', hex: '#6b4226' },
  { name: 'Black', hex: '#2f2a2c' },
  { name: 'Slate', hex: '#6f7780' },
  { name: 'White', hex: '#fbfaf6' },
  { name: 'Cream', hex: '#efd9b0' },
  { name: 'Rose', hex: '#e8608f' },
  { name: 'Grape', hex: '#8e4bc4' },
  { name: 'Ocean', hex: '#2f6fdc' },
  { name: 'Teal', hex: '#1a9c9c' },
  { name: 'Gold', hex: '#e8b931' },
];

/** Coat patterns; `marks: false` ones don't use the marking color. */
export const COATS = [
  { id: 'tabby', name: 'Tabby' },
  { id: 'solid', name: 'Solid', marks: false },
  { id: 'tuxedo', name: 'Tuxedo', marks: false },
  { id: 'patches', name: 'Patches' },
  { id: 'points', name: 'Points' },
];

export const OUTFIT_COLORS = COLORS;

const CREAM = '#fff3e2';
const WHITE = '#fbfaf6';
const PINK = '#f4a3b4';
const INK = '#2d2620';
const FLUFF = '#fbfcfe';
const FLUFF_EDGE = '#d9dee4';

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);

/** A collar hugging the bottom of the chin. */
const collar = (c, w = 3.2) => `<path d="M-11.5 9Q0 16.5 11.5 9" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const bell = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/><path d="M${x - r * 0.45} ${y + r * 0.25}h${r * 0.9}" stroke="#6b5310" stroke-width=".6"/>`;
const PEARLS = Array.from({ length: 9 }, (_, i) => {
  const t = (i + 0.5) / 9;
  const x = (1 - t) ** 2 * -11 + t ** 2 * 11;
  const y = (1 - t) ** 2 * 9 + 2 * (1 - t) * t * 16.5 + t ** 2 * 9;
  return `<circle cx="${r1(x)}" cy="${r1(y)}" r="1.5" fill="#fbf7f0" stroke="#d9cfc0" stroke-width=".4"/>`;
}).join('');

/** Outfits, each drawn in its color `c` around the middle of the head (the head is 30 wide, 26 tall). */
export const OUTFITS = [
  { id: 'none', name: 'None', art: () => '' },
  {
    id: 'santa', name: 'Santa Hat', color: '#d62839',
    art: (c) => `<path d="M-11 -10Q-8 -28 6 -32Q17 -34 22 -22Q18 -25 13 -24Q8 -22 11 -10Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M-4 -24Q2 -30 10 -30" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-13 -9Q0 -16 13 -9L12.4 -4.6Q0 -11 -12.4 -4.6Z" fill="${FLUFF}" stroke="${FLUFF_EDGE}" stroke-width=".6"/><circle cx="22" cy="-22" r="4" fill="${FLUFF}" stroke="${FLUFF_EDGE}" stroke-width=".6"/>`,
  },
  {
    id: 'reindeer', name: 'Reindeer', color: '#d62839',
    art: (c) => {
      const antler = 'M-5 -11Q-8 -20 -13 -27M-9.4 -19Q-14 -20 -17 -17M-11.6 -24Q-11 -29 -8 -31';
      return `${[1, -1].map((s) => `<g transform="scale(${s} 1)"><path d="${antler}" stroke="#7a5136" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${antler}" stroke="#b58a5a" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`).join('')}
<circle cy="3" r="2.8" fill="#e8282f" stroke="#a51d22" stroke-width=".5"/><circle cx="-.9" cy="2.1" r=".8" fill="#fff" opacity=".8"/>${collar(c)}${bell(0, 15.4)}`;
    },
  },
  {
    id: 'elf', name: 'Elf', color: '#2e9e55',
    art: (c) => `<path d="M-11 -10Q-6 -24 4 -34Q9 -40 17 -37Q12 -35.6 11 -31Q9 -21 11 -10Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>${bell(17.4, -37, 2.4)}
<path d="M-13 -9Q0 -15 13 -9L12.4 -5Q0 -11 -12.4 -5Z" fill="#d62839" stroke="#8f1d2c" stroke-width=".5"/>
<path d="M-12 9L-9 15.5L-6 11.6L-3 16.6L0 12.6L3 16.6L6 11.6L9 15.5L12 9Q0 14.6 -12 9Z" fill="#d62839" stroke="#8f1d2c" stroke-width=".5" stroke-linejoin="round"/>${bell(-3, 17.4, 1.5)}${bell(3, 17.4, 1.5)}`,
  },
  {
    id: 'snowday', name: 'Snow Day', color: '#2f6fdc',
    art: (c) => {
      const e = edgeOf(c);
      return `<path d="M-12 -8Q-13 -25 0 -25Q13 -25 12 -8Z" fill="${c}" stroke="${e}" stroke-width=".7"/><path d="M-9 -17l3 -3 3 3 3 -3 3 3 3 -3 3 3" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>
<rect x="-13.4" y="-11" width="26.8" height="5.4" rx="2.6" fill="${shade(c, -0.12)}" stroke="${e}" stroke-width=".6"/><path d="M-10 -11v5.4M-6 -11v5.4M-2 -11v5.4M2 -11v5.4M6 -11v5.4M10 -11v5.4" stroke="${e}" stroke-width=".5"/>
<circle cy="-27" r="4.4" fill="${FLUFF}" stroke="${FLUFF_EDGE}" stroke-width=".6"/>
<path d="M-12.5 8Q0 15 12.5 8L13 12.8Q0 20 -13 12.8Z" fill="${c}" stroke="${e}" stroke-width=".6"/><path d="M-6 10.6v4M0 11.6v4.6M6 10.6v4" stroke="#fff" stroke-width="1.2" opacity=".75"/>
<path d="M5 13.4L7.4 26L12 25L10 12.6Z" fill="${shade(c, -0.1)}" stroke="${e}" stroke-width=".6"/><path d="M7 26l-.3 2.2M9 25.7l-.1 2.2M11 25.3l.1 2.2" stroke="${c}" stroke-width="1"/>`;
    },
  },
  {
    id: 'dapper', name: 'Dapper', color: '#d62839',
    art: (c) => `<g transform="rotate(-12 0 -12)"><ellipse cy="-11.5" rx="12.5" ry="2.8" fill="#2b2522"/><rect x="-8" y="-30" width="16" height="19" rx="1.6" fill="#2b2522"/>
<rect x="-8" y="-15.6" width="16" height="3.6" fill="${c}"/><rect x="-6.4" y="-29" width="2.2" height="13" fill="#fff" opacity=".12"/><ellipse cy="-30" rx="8" ry="1.6" fill="#3b3432"/></g>
<path d="M0 13L-7.5 9.4V16.6ZM0 13L7.5 9.4V16.6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6" stroke-linejoin="round"/><circle cy="13" r="2" fill="${shade(c, -0.15)}"/>`,
  },
  {
    id: 'princess', name: 'Princess', color: '#ff6fa8',
    art: (c) => `<path d="M-10 -9.6L-9 -17L-4.6 -12.6L0 -21L4.6 -12.6L9 -17L10 -9.6Q0 -13.6 -10 -9.6Z" fill="${GOLD}" stroke="#a8841c" stroke-width=".7" stroke-linejoin="round"/>
<circle cy="-14.4" r="2.2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".4"/><circle cx="-6.6" cy="-12.4" r="1.3" fill="${c}"/><circle cx="6.6" cy="-12.4" r="1.3" fill="${c}"/>
<circle cy="-21" r="1.3" fill="#fff8d0"/><circle cx="-9" cy="-17" r="1" fill="#fff8d0"/><circle cx="9" cy="-17" r="1" fill="#fff8d0"/>${PEARLS}
<path d="M0 14.6L1.8 16.8L0 19L-1.8 16.8Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".4"/>`,
  },
  {
    id: 'giftbow', name: 'Gift Bow', color: '#d62839',
    art: (c) => {
      const e = edgeOf(c);
      const bow = `<path d="M0 0L-9 -6Q-12 0 -9 6ZM0 0L9 -6Q12 0 9 6Z" fill="${c}" stroke="${e}" stroke-width=".7" stroke-linejoin="round"/><circle r="2.4" fill="${shade(c, -0.12)}" stroke="${e}" stroke-width=".6"/>`;
      return `<g transform="translate(8 -15) rotate(18)"><path d="M-1 1L-5 9M1 1L5 9" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>${bow}</g>
${collar(c, 2.6)}<g transform="translate(0 13.4) scale(.6)">${bow}</g>`;
    },
  },
  {
    id: 'angel', name: 'Angel Halo', color: '#e8b931',
    art: (c) => `<ellipse cy="-27" rx="14" ry="5" fill="${c}" class="halo"/><ellipse cy="-27" rx="11" ry="3.2" fill="none" stroke="${c}" stroke-width="2.4"/>
<ellipse cy="-27.6" rx="10" ry="2.4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".8"/>`,
  },
];
const OUTFIT = Object.fromEntries(OUTFITS.map((o) => [o.id, o]));
const COAT = Object.fromEntries(COATS.map((o) => [o.id, o]));

export const coatOf = (id) => COAT[id];
export const outfitOf = (id) => OUTFIT[id];

// ---------- saved state ----------

const HEX = /^#[0-9a-f]{6}$/i;
const START = { name: DEFAULT_NAME, fur: '#f2a65a', marks: '#d47f36', coat: 'tabby', outfit: 'none', outfitColor: OUTFIT.santa.color };

/** A name as typed, cut to NAME_MAX characters. */
export const cleanName = (s) => [...s.replace(/\s/g, ' ')].slice(0, NAME_MAX).join('');
/** The name the cat answers to (its default when left blank). */
export const nameOf = (cat) => cat.name.trim() || DEFAULT_NAME;

/** The cat's state from a save (hearts, last dinner, looks and whether it is asleep), with anything missing or unusable at its start. */
export function normalizeCat(saved) {
  const s = saved && typeof saved === 'object' ? saved : {};
  return {
    hearts: s.hearts ?? 0,
    fedAt: s.fedAt ?? 0,
    name: typeof s.name === 'string' ? cleanName(s.name.trim()).trim() : START.name,
    fur: HEX.test(s.fur) ? s.fur : START.fur,
    marks: HEX.test(s.marks) ? s.marks : START.marks,
    coat: COAT[s.coat] ? s.coat : START.coat,
    outfit: OUTFIT[s.outfit] ? s.outfit : START.outfit,
    outfitColor: HEX.test(s.outfitColor) ? s.outfitColor : START.outfitColor,
    asleep: s.asleep === true,
  };
}

/** A cute name of at most NAME_MAX letters, other than `current`. */
export function randomCatName(current) {
  const pool = NAMES.filter((n) => n !== current);
  return pool[Math.floor(Math.random() * pool.length)];
}

// ---------- artwork ----------

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

/** Every color one look is drawn in. */
function paletteOf(look) {
  const { fur, marks, coat } = look;
  const dark = luminance(fur) < 0.32;
  const points = coat === 'points';
  const limb = points ? marks : fur;
  const cream = coat === 'tuxedo' ? WHITE : CREAM;
  const outfit = OUTFIT[look.outfit];
  return {
    coat, fur, marks, cream,
    edge: tone(fur, dark ? 0.62 : 0.74),
    far: tone(fur, 0.88),
    limb,
    limbEdge: tone(limb, dark && !points ? 0.62 : 0.74),
    farLimb: tone(limb, 0.88),
    paw: points ? tone(marks, 1.15) : cream,
    farPaw: points ? marks : tone(cream, 0.92),
    ink: dark ? '#efe6da' : INK,
    iris: dark ? '#d6e05e' : null,
    whisker: luminance(fur) > 0.86 ? '#c9bfb2' : '#fff',
    outfit: outfit.art(look.outfitColor),
  };
}

/** The head; `face` is 'open', 'happy' (eyes squeezed shut, cheeks pink) or 'asleep' (eyes closed). */
function head(x, y, face, P) {
  const { fur, edge, marks, coat, ink } = P;
  const eyes = face === 'happy'
    ? `<path d="M-8.5 0Q-6 -3.6 -3.5 0M3.5 0Q6 -3.6 8.5 0" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="-9.6" cy="4.6" rx="2.8" ry="1.6" fill="${PINK}" opacity=".85"/><ellipse cx="9.6" cy="4.6" rx="2.8" ry="1.6" fill="${PINK}" opacity=".85"/>`
    : face === 'asleep'
    ? `<path d="M-8.5 -1Q-6 1.8 -3.5 -1M3.5 -1Q6 1.8 8.5 -1" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="-9.6" cy="4.6" rx="2.8" ry="1.6" fill="${PINK}" opacity=".5"/><ellipse cx="9.6" cy="4.6" rx="2.8" ry="1.6" fill="${PINK}" opacity=".5"/>`
    : `<g class="cat-eyes">${[-6, 6]
        .map((ex) => (P.iris ? `<ellipse cx="${ex}" cy="-1" rx="2.7" ry="3.4" fill="${P.iris}"/><ellipse cx="${ex}" cy="-1" rx="1.1" ry="2.8" fill="${INK}"/>` : `<ellipse cx="${ex}" cy="-1" rx="2.5" ry="3.3" fill="${INK}"/>`))
        .join('')}<circle cx="-5.1" cy="-2.3" r=".95" fill="#fff"/><circle cx="6.9" cy="-2.3" r=".95" fill="#fff"/></g>`;
  const ear = (s, c) => `<path d="M${s * 13.5} -4L${s * 12} -21L${s * 1.5} -11.5Z" fill="${c}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"/><path d="M${s * 10.8} -8L${s * 10.2} -17L${s * 4.6} -12Z" fill="${PINK}"/>`;
  const marking = {
    tabby: `<path d="M-3 -12.2L-2 -7.5M0 -12.8V-7.5M3 -12.2L2 -7.5" stroke="${marks}" stroke-width="1.6" stroke-linecap="round"/>`,
    tuxedo: `<path d="M0 -12.6Q-2.6 -6 -3.4 1H3.4Q2.6 -6 0 -12.6Z" fill="${WHITE}"/>`,
    patches: `<ellipse cx="-6.5" cy="-5" rx="6.6" ry="6" fill="${marks}"/>`,
    points: `<ellipse cy="2.6" rx="10" ry="8.6" fill="${marks}"/>`,
  }[coat] ?? '';
  const muzzle = coat === 'points' ? `<ellipse cy="5.6" rx="5.6" ry="3.8" fill="${tone(marks, 1.25)}"/>` : `<ellipse cy="5.2" rx="8" ry="5.6" fill="${P.cream}"/>`;
  return `<g transform="translate(${x} ${y})"><g class="cat-head">
${ear(-1, coat === 'points' || coat === 'patches' ? marks : fur)}${ear(1, coat === 'points' ? marks : fur)}
<ellipse rx="15" ry="13" fill="${fur}" stroke="${edge}" stroke-width="1.2"/>${marking}${muzzle}${eyes}
<path d="M-1.9 2.2H1.9L0 4.3Z" fill="${PINK}"/><path d="M0 4.3Q-1.5 6.8 -3.4 5.7M0 4.3Q1.5 6.8 3.4 5.7" fill="none" stroke="${ink}" stroke-width=".9" stroke-linecap="round"/>
<path d="M-8 4.4H-18.5M-8 6.4L-17.5 9M8 4.4H18.5M8 6.4L17.5 9" stroke="${P.whisker}" stroke-width=".8" opacity=".85"/>${P.outfit}
</g></g>`;
}

const tail = (x, y, d, P) => `<g transform="translate(${x} ${y})"><g class="cat-tail">
<path d="${d}" fill="none" stroke="${P.limbEdge}" stroke-width="7.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${P.limb}" stroke-width="5" stroke-linecap="round"/></g></g>`;

/** A leg hanging from its hip; `cls` picks its stride phase and whether it is a fore or hind leg. */
const leg = (x, top, len, cls, fill, paw, edge) => `<g transform="translate(${x} ${top})"><g class="cat-leg ${cls}">
<rect x="-3.2" width="6.4" height="${len}" rx="3.2" fill="${fill}" stroke="${edge}" stroke-width="1"/><ellipse cx="1" cy="${len - 1.8}" rx="3.8" ry="2" fill="${paw}"/></g></g>`;

/** On all fours; `low` crouches it down, ready to pounce. */
function standing(P, eating, low = 0) {
  const { fur, edge, marks, coat } = P;
  const legs = (near) => {
    const [fill, paw] = near ? [P.limb, P.paw] : [P.farLimb, P.farPaw];
    const top = (near ? -18 : -17) + low;
    const len = (near ? 18 : 17) - low;
    return near
      ? `${leg(-19, top, len, 'leg-a hind', fill, paw, P.limbEdge)}${leg(11, top, len, 'leg-b fore', fill, paw, P.limbEdge)}`
      : `${leg(-13, top, len, 'leg-b hind', fill, paw, P.limbEdge)}${leg(17, top, len, 'leg-a fore', fill, paw, P.limbEdge)}`;
  };
  const marking = {
    tabby: `<path d="M-14 ${-35 + low}Q-12 ${-30 + low} -14 ${-25 + low}M-6 ${-36.4 + low}Q-4 ${-31 + low} -6 ${-26 + low}M2 ${-36.4 + low}Q4 ${-31 + low} 2 ${-26 + low}" fill="none" stroke="${marks}" stroke-width="2.2" stroke-linecap="round"/>`,
    patches: `<ellipse cx="-10" cy="${-28 + low}" rx="8" ry="5.4" fill="${marks}"/><ellipse cx="9" cy="${-23 + low}" rx="5.6" ry="4" fill="${marks}"/>`,
  }[coat] ?? '';
  const belly = coat === 'tuxedo' ? `<ellipse cx="5" cy="${-17.5 + low}" rx="16" ry="4.6" fill="${P.cream}"/>` : `<ellipse cx="5" cy="${-17.5 + low}" rx="13" ry="3.6" fill="${P.cream}"/>`;
  const tailPath = low ? 'M0 0C-8 -6 -12 -16 -8 -27' : 'M0 0C-10 -2 -17 -12 -13 -27';
  return `<ellipse rx="28" ry="3.6" fill="#000" opacity=".22"/>
${tail(-21, -27 + low, tailPath, P)}${legs(false)}
<g class="cat-body"><ellipse cy="${-25 + low}" rx="24" ry="11.5" fill="${fur}" stroke="${edge}" stroke-width="1.2"/>${marking}${belly}</g>
${legs(true)}${eating ? head(28, -17, 'happy', P) : head(24, -38 + low, 'open', P)}`;
}

function sitting(P, happy) {
  const { fur, edge, marks, coat } = P;
  const stripes = coat === 'tabby' ? `<path d="M-15 -15Q-11 -12.5 -10 -7.5M-10 -20Q-6 -17 -5 -12" fill="none" stroke="${marks}" stroke-width="2.2" stroke-linecap="round"/>` : '';
  const chest = coat === 'tuxedo' ? 'M1 -35Q12 -30 10.5 -16Q9 -6 7 -2Q-3 -12 1 -35Z' : 'M3 -34Q10 -30 9 -18Q8 -10 6 -4Q1 -14 3 -34Z';
  return `<ellipse rx="23" ry="3.6" fill="#000" opacity=".22"/>
${tail(-14, -4, 'M0 0C-12 1 -20 -6 -18 -18', P)}
<g class="cat-body"><ellipse cx="-7" cy="-11" rx="14" ry="11" fill="${fur}" stroke="${edge}" stroke-width="1.2"/>${coat === 'patches' ? `<ellipse cx="-12" cy="-13" rx="6.4" ry="5.4" fill="${marks}"/>` : ''}
<path d="M-12 -7Q-16 -27 -2 -38Q12 -40 13 -24Q14 -10 10 0H-6Z" fill="${fur}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"/>${coat === 'patches' ? `<ellipse cx="-4" cy="-24" rx="4.6" ry="4.2" fill="${marks}"/>` : ''}
${stripes}<path d="${chest}" fill="${P.cream}"/></g>
<ellipse cx="-16" cy="-2.4" rx="7" ry="2.8" fill="${fur}" stroke="${edge}" stroke-width="1"/>
${leg(2, -17, 17, '', P.limb, P.paw, P.limbEdge)}${leg(9.5, -17, 17, '', P.limb, P.paw, P.limbEdge)}
${head(3, -44, happy ? 'happy' : 'open', P)}`;
}

/** Curled up asleep: head resting on its front paws, tail wrapped round the front. */
function sleeping(P) {
  const { fur, edge, marks, coat } = P;
  const marking = {
    tabby: `<path d="M-16 -20Q-13 -15 -15 -10M-8 -21.6Q-5 -16 -7 -11M0 -21.4Q3 -16 1 -11" fill="none" stroke="${marks}" stroke-width="2.2" stroke-linecap="round"/>`,
    patches: `<ellipse cx="-11" cy="-15" rx="7.4" ry="5" fill="${marks}"/>`,
    tuxedo: `<ellipse cx="4" cy="-3.6" rx="14" ry="3.4" fill="${P.cream}"/>`,
  }[coat] ?? '';
  return `<ellipse rx="28" ry="3.6" fill="#000" opacity=".22"/>
<g class="cat-body"><ellipse cx="-3" cy="-11" rx="23" ry="11" fill="${fur}" stroke="${edge}" stroke-width="1.2"/>${marking}</g>
${tail(-24, -5, 'M0 0C-2 6 8 8 20 7C30 6 36 5 40 2', P)}
<ellipse cx="18" cy="-2.4" rx="7" ry="2.8" fill="${P.paw}" stroke="${P.limbEdge}" stroke-width="1"/>
<g transform="rotate(-8 16 -12)">${head(16, -12, 'asleep', P)}</g>`;
}

/** The artwork for every pose of one look (`leap` and `crouch` are animated from their own CSS classes). */
export function catPoses(look) {
  const P = paletteOf(look);
  const stand = standing(P, false);
  return { sit: sitting(P, false), pet: sitting(P, true), walk: stand, run: stand, leap: stand, eat: standing(P, true), crouch: standing(P, false, 8), sleep: sleeping(P) };
}

/** The cat sitting, happy or not, for previews. */
export const catSitting = (look, happy = false) => sitting(paletteOf(look), happy);

/** Just the head, for outfit previews. */
export const catHead = (look) => head(0, 0, 'open', paletteOf(look));
