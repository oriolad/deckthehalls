// Cat room decorations: cat furniture (origin: bottom centre, standing on the floor) and cat toys (origin: bottom
// centre, on the cat tree, the window sill, the vanity or the floor).
import { GOLD, RAINBOW, bowShape, shade, standHit } from './items.js';

export const CATROOM_CATEGORIES = [
  { id: 'catfurniture', scenes: ['catroom'], name: 'Cat Furniture', short: 'Furniture', icon: 'donutbed', iconView: '-44 -44 88 50', view: '-56 -96 112 104', tape: '#8e4bc4' },
  { id: 'cattoys', scenes: ['catroom'], name: 'Cat Toys', short: 'Toys', icon: 'yarnball', iconView: '-16 -27 40 32', view: '-36 -66 72 72', tape: '#ff6fa8' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.6" fill="#000" opacity=".25"/>`;
const DARK = '#2e2233';

// ---------- cat furniture (standing on the floor; bottom centre) ----------

const FURNITURE = [
  {
    id: 'donutbed', name: 'Donut Bed', color: '#c77dff', accent: '#fff3e2', accentName: 'Cushion', hit: standHit(84, 34),
    draw: (c, a) => `${SHADOW(42)}<ellipse cy="-15" rx="40" ry="15" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<ellipse cy="-19" rx="27" ry="8" fill="${shade(c, -0.22)}"/><ellipse cy="-17.6" rx="25" ry="6.6" fill="${a}" stroke="${shade(a, -0.12)}" stroke-width=".5"/>
<path d="M-36 -9Q0 4 36 -9" stroke="#fff" stroke-opacity=".3" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-31 -25Q0 -32 31 -25" stroke="#fff" stroke-opacity=".25" stroke-width="1.6" fill="none"/>
<g transform="translate(0 -17.6) scale(.42 .26)" fill="${shade(a, -0.12)}"><ellipse cy="3" rx="5" ry="4.2"/><circle cx="-5.4" cy="-3" r="2"/><circle cx="-1.9" cy="-5.8" r="2"/><circle cx="1.9" cy="-5.8" r="2"/><circle cx="5.4" cy="-3" r="2"/></g>`,
  },
  {
    id: 'catigloo', name: 'Snow Igloo', color: '#f4f6fa', accent: '#8fd6f5', accentName: 'Ice', hit: standHit(70, 48),
    draw: (c, a) => {
      const e = shade(c, -0.22);
      return `${SHADOW(36)}<path d="M-34 0Q-36 -46 0 -48Q36 -46 34 0Z" fill="${c}" stroke="${e}" stroke-width=".8"/>
<path d="M-32 -14H32M-28 -28H28M-18 -40H18" stroke="${a}" stroke-width="1.2" opacity=".8" fill="none"/>
<path d="M-24 0V-14M12 0V-14M-14 -14V-28M20 -14V-28M-4 -28V-40M8 -28V-40" stroke="${a}" stroke-width="1" opacity=".7"/>
<path d="M-13 0V-14Q-13 -25 0 -25Q13 -25 13 -14V0Z" fill="${DARK}" stroke="${e}" stroke-width="2.4"/><ellipse cy="-2" rx="10" ry="2.6" fill="#e8495a"/>
<path d="M-26 -36Q-14 -46 0 -46" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'scratchpost', name: 'Scratching Post', color: '#2f6fdc', accent: '#e8b931', accentName: 'Toy', hit: standHit(56, 86),
    draw: (c, a) => {
      const wraps = Array.from({ length: 13 }, (_, i) => `M-6 ${-14 - i * 5}l12 -3`).join('');
      return `${SHADOW(30)}<path d="M-28 -2L-24 -10H24L28 -2Z" fill="${shade(c, -0.2)}"/><rect x="-28" y="-6" width="56" height="6" rx="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="-6" y="-78" width="12" height="70" fill="#d9bf8c"/><path d="${wraps}" stroke="#b39760" stroke-width="1"/><rect x="2" y="-78" width="4" height="70" fill="#000" opacity=".12"/>
<rect x="-20" y="-84" width="40" height="8" rx="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M-16 -81.6H16" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round"/>
<path d="M15 -76V-54" stroke="#f4efe6" stroke-width="1"/><circle cx="15" cy="-50" r="4.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><circle cx="13.6" cy="-51.4" r="1.3" fill="#fff" opacity=".6"/>`;
    },
  },
  {
    id: 'cattunnel', name: 'Crinkle Tunnel', color: '#2e9e55', accent: '#d62839', accentName: 'Stripes', hit: standHit(96, 34),
    draw: (c, a) => {
      const ribs = Array.from({ length: 9 }, (_, i) => {
        const x = -34 + i * 9;
        return `<path d="M${x} -29Q${x + 4} -14 ${x} 0" stroke="${i % 3 === 1 ? a : shade(c, -0.25)}" stroke-width="${i % 3 === 1 ? 3 : 1}" fill="none"/>`;
      }).join('');
      return `${SHADOW(48)}<path d="M-40 -29H38Q46 -14 38 0H-40Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>${ribs}
<path d="M-36 -25H36" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="-40" cy="-14.5" rx="9" ry="14.5" fill="${shade(c, 0.1)}" stroke="${edgeOf(c)}" stroke-width=".8"/><ellipse cx="-39" cy="-14.5" rx="6.6" ry="11.6" fill="${DARK}"/>`;
    },
  },
  {
    id: 'catcube', name: 'Present Condo', color: '#d62839', accent: '#e8b931', accentName: 'Ribbon', hit: standHit(60, 70),
    draw: (c, a) => `${SHADOW(30)}<rect x="-26" y="-48" width="52" height="48" rx="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><rect x="16" y="-48" width="10" height="48" fill="#000" opacity=".1"/>
<rect x="-4" y="-48" width="8" height="48" fill="${a}"/><rect x="-28" y="-54" width="56" height="9" rx="2" fill="${shade(c, 0.08)}" stroke="${edgeOf(c)}" stroke-width=".8"/><rect x="-4" y="-54" width="8" height="9" fill="${a}"/>
<circle cy="-21" r="12" fill="${DARK}" stroke="${shade(c, -0.15)}" stroke-width="2.4"/><ellipse cy="-11" rx="8" ry="2" fill="#f4a3b4" opacity=".8"/>
<g transform="translate(0 -56) scale(.62)">${bowShape(a)}</g>`,
  },
  {
    id: 'sleighbed', name: 'Sleigh Bed', color: '#b3202e', accent: '#f4f6fa', accentName: 'Cushion', hit: standHit(88, 46),
    draw: (c, a) => `${SHADOW(42)}<path d="M-38 -2H30Q42 -2 42 -12Q42 -20 35 -20" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M-30 -2V-9M20 -2V-9" stroke="${GOLD}" stroke-width="2.2"/>
<path d="M-38 -10Q-40 -36 -30 -40Q-22 -42 -24 -30L-22 -22H24Q30 -24 32 -32Q36 -38 38 -30Q38 -14 28 -10Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M-34 -16H26" stroke="${GOLD}" stroke-width="1.4" stroke-dasharray="3 2"/>
<path d="M-24 -22Q0 -30 24 -22Q0 -18 -24 -22Z" fill="${a}" stroke="${shade(a, -0.15)}" stroke-width=".5"/>
<g transform="translate(-14 -27) rotate(-10)"><ellipse rx="8" ry="5" fill="#fff"/><path d="M-7 -1.6L7 1.6M-6 2.6L6 -2.6" stroke="#d62839" stroke-width="1.6"/></g>
<circle cx="-30" cy="-38" r="2.2" fill="${GOLD}"/>`,
  },
];

// ---------- cat toys (standing; bottom centre) ----------

const TOYS = [
  {
    id: 'yarnball', name: 'Yarn Ball', color: '#ff6fa8', accent: '#e8b931', accentName: 'Needles', hit: standHit(30, 26),
    draw: (c, a) => `${SHADOW(12)}<path d="M-6 -20L10 -30M6 -20L-8 -31" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/><circle cx="10.4" cy="-30.2" r="1.4" fill="${a}"/><circle cx="-8.4" cy="-31.4" r="1.4" fill="${a}"/>
<circle cy="-11" r="11" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="M-8.6 -17Q0 -7 8.6 -18M-10.4 -9Q0 -2 10.4 -10M-5 -21Q2 -12 4 -.4M4 -21.4Q-4 -12 -5.6 -1" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/>
<path d="M10 -4Q18 0 24 -1" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`,
  },
  {
    id: 'toymouse', name: 'Toy Mouse', color: '#9aa3ad', accent: '#f4a3b4', accentName: 'Ears & tail', hit: standHit(38, 22),
    draw: (c, a) => `${SHADOW(14)}<path d="M12 -2Q22 -9 25 -2T34 -4" fill="none" stroke="${a}" stroke-width="1.4" stroke-linecap="round"/>
<path d="M-16 0Q-17 -12 -4 -14Q10 -15 13 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<circle cx="-6" cy="-13" r="4.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><circle cx="-6" cy="-13" r="2.6" fill="${a}"/>
<circle cx="-11" cy="-7.4" r="1.2" fill="#2b2522"/><circle cx="-16.4" cy="-2.6" r="1.6" fill="${a}"/><path d="M-15 -3.4L-21 -6M-15 -2.4L-21 -1.4" stroke="#fff" stroke-width=".5"/>
<path d="M-2 -10Q6 -12 10 -5" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none"/>`,
  },
  {
    id: 'featherwand', name: 'Feather Wand', color: '#8e4bc4', accent: '#2f6fdc', accentName: 'Feather', hit: standHit(40, 64),
    draw: (c, a) => {
      const feather = (deg, fill) => `<ellipse cx="0" cy="7" rx="3" ry="8" fill="${fill}" transform="rotate(${deg})"/>`;
      return `${SHADOW(10)}<path d="M-8 0L-6 -12H6L8 0Z" fill="#d9c29a" stroke="#a8875a" stroke-width=".6"/>
<path d="M0 -12L6 -60" stroke="#c9a46a" stroke-width="2.2" stroke-linecap="round"/><circle cx="6" cy="-60" r="1.6" fill="${GOLD}"/>
<path d="M6 -60Q20 -58 22 -40" fill="none" stroke="#f4efe6" stroke-width=".9"/>
<g transform="translate(22 -40)">${feather(-24, c)}${feather(16, a)}${feather(-4, shade(c, 0.35))}<circle r="2" fill="${GOLD}"/></g>`;
    },
  },
  {
    id: 'jingleball', name: 'Jingle Balls', color: '#e8b931', accent: '#d62839', accentName: 'Second ball', hit: standHit(34, 18),
    draw: (c, a) => {
      const ball = (x, r, fill) => `<circle cx="${x}" cy="${-r}" r="${r}" fill="${fill}" stroke="${edgeOf(fill)}" stroke-width=".6"/>
${[[-0.4, -0.4], [0.4, -0.4], [0, 0.1], [-0.45, 0.35], [0.45, 0.35]].map(([dx, dy]) => `<circle cx="${r1(x + dx * r)}" cy="${r1(-r + dy * r)}" r="${r1(r * 0.17)}" fill="#fff8e0"/>`).join('')}
<circle cx="${r1(x - r * 0.4)}" cy="${r1(-r * 1.45)}" r="${r1(r * 0.18)}" fill="#fff" opacity=".7"/>`;
      return `${SHADOW(16)}${ball(-6, 8, c)}${ball(9, 6.4, a)}`;
    },
  },
  {
    id: 'catnipcane', name: 'Catnip Cane', color: '#d62839', accent: '#f4f6fa', accentName: 'Candy', hit: standHit(48, 30),
    draw: (c, a) => {
      const d = 'M-20 -5H8Q20 -5 20 -15Q20 -24 11 -24';
      return `${SHADOW(22)}<path d="${d}" stroke="${shade(a, -0.15)}" stroke-width="9.4" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${a}" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="${d}" stroke="${c}" stroke-width="8" fill="none" stroke-dasharray="4 4"/>
<path d="M-17 -9Q-21 -16 -15 -19Q-12 -14 -17 -9ZM-14 -9Q-10 -17 -5 -15Q-7 -10 -14 -9Z" fill="#3a9a4c"/>`;
    },
  },
  {
    id: 'kickerfish', name: 'Kicker Fish', color: '#2f6fdc', accent: '#ff8c42', accentName: 'Stripes', hit: standHit(48, 24),
    draw: (c, a) => `${SHADOW(22)}<path d="M-22 -9Q-8 -22 12 -11L22 -19V0L12 -7Q-8 3 -22 -9Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7" stroke-linejoin="round"/>
<path d="M-6 -16Q-3 -9 -6 -2M1 -16Q4 -9 1 -3M8 -13Q10 -9 8 -5" stroke="${a}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="-15" cy="-11" r="2" fill="#fff"/><circle cx="-15.4" cy="-11" r="1.1" fill="#2b2522"/><path d="M-21 -7Q-19 -6 -18 -7" stroke="#2b2522" stroke-width=".6" fill="none"/>`,
  },
  {
    id: 'treatjar', name: 'Treat Jar', color: '#e8495a', accent: '#e7a24e', accentName: 'Treats', hit: standHit(28, 40),
    draw: (c, a) => {
      const fish = (x, y, deg) => `<path d="M-4 0Q-1 -2.6 2 0L4 -1.6V1.6L2 0Q-1 2.6 -4 0Z" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width=".4" transform="translate(${x} ${y}) rotate(${deg})"/>`;
      return `${SHADOW(13)}<rect x="-11" y="-30" width="22" height="30" rx="5" fill="#dff1f7" opacity=".85" stroke="#a8c4cc" stroke-width=".8"/>
${fish(-4, -5, 10)}${fish(4, -6, -20)}${fish(0, -10, 30)}${fish(-5, -13, -10)}${fish(5, -14, 15)}${fish(0, -18, -5)}
<path d="M-8 -27V-4" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>
<rect x="-12.4" y="-36" width="24.8" height="7" rx="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><circle cy="-37.4" r="2.4" fill="${shade(c, -0.1)}"/>
<rect x="-7" y="-25" width="14" height="7" rx="1.4" fill="#fff8ec"/><path d="M-3.6 -21.4Q-1 -23.4 1.6 -21.4L3.4 -22.8V-20L1.6 -21.4Q-1 -19.4 -3.6 -21.4Z" fill="${c}"/>`;
    },
  },
  {
    id: 'rainbowsprings', name: 'Rainbow Springs', color: '#4da3ff', accent: '#ffc93c', accentName: 'Second spring', hit: standHit(40, 20),
    draw: (c, a) => {
      const spring = (x0, fill, n) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x0 + i * 3}" cy="-7" rx="2.6" ry="6.4" fill="none" stroke="${fill}" stroke-width="1.8"/>`).join('');
      return `${SHADOW(18)}${spring(-16, c, 5)}<g transform="rotate(-8 6 -6)">${spring(4, a, 5)}</g><circle cx="-14" cy="-12" r="1" fill="${RAINBOW[0]}"/>`;
    },
  },
];

// ---------- catalog ----------

export const CATROOM_ITEMS = [...FURNITURE.map((it) => ({ ...it, cat: 'catfurniture' })), ...TOYS.map((it) => ({ ...it, cat: 'cattoys' }))];
