// Kitchen decorations: tea things, pantry jars, sweet treats and plants.
// Every item stands on a surface; the origin is its bottom centre.
import { GOLD, berryCluster, bowShape, caneShape, shade, standHit, starPoints } from './items.js';

export const KITCHEN_CATEGORIES = [
  { id: 'teatime', scenes: ['kitchen'], name: 'Tea & Coffee', short: 'Tea', icon: 'teapot', view: '-32 -50 64 54', tape: '#1a9c9c' },
  { id: 'pantry', scenes: ['kitchen'], name: 'Pantry', short: 'Pantry', icon: 'spicerack', view: '-30 -56 60 60', tape: '#c06a35' },
  { id: 'treats', scenes: ['kitchen'], name: 'Sweet Treats', short: 'Treats', icon: 'gingerhouse', view: '-30 -48 60 52', tape: '#ff6fa8' },
  { id: 'plants', scenes: ['kitchen'], name: 'Plants', short: 'Plants', icon: 'herbpot', view: '-30 -48 60 52', tape: '#2e9e55' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.6" fill="#000" opacity=".22"/>`;
const edgeOf = (c) => shade(c, -0.35);
const SHEEN = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".22"/>`;
const GLASS = '#e8f2f6';
const STEAM = (x, y) =>
  `<path d="M${x - 3} ${y} q-2.5 -4 0 -7 q2.5 -3 0 -7 M${x + 3} ${y - 2} q-2.5 -4 0 -7 q2.5 -3 0 -6" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>`;
const SPICES = ['#c0392b', '#e0a82e', '#5f8a35', '#3a3a3a', '#8a4a24', '#f0ece4'];
const HEART = 'M0 -6.5 C-3 -9 -4.5 -11 -2.5 -12 C-1.2 -12.6 0 -11.6 0 -10.8 C0 -11.6 1.2 -12.6 2.5 -12 C4.5 -11 3 -9 0 -6.5Z';
const PETAL = 'M0 0 C3 -4 3 -10 0 -14 C-3 -10 -3 -4 0 0Z';

// ---------- shared shapes ----------

function teapot(c, a, deco) {
  const edge = edgeOf(c);
  return `${SHADOW(17)}<path d="M-14 -20 C-26 -22 -26 -6 -14 -8" fill="none" stroke="${c}" stroke-width="3.4"/>
<path d="M12 -13 C19 -15 21 -23 27 -28 L28.5 -25.5 C24 -20 22 -9 13 -6Z" fill="${c}" stroke="${edge}" stroke-width=".6"/>
<ellipse cy="-1.6" rx="9" ry="2" fill="${shade(c, -0.2)}"/>
<ellipse cy="-14" rx="16" ry="12.5" fill="${c}" stroke="${edge}" stroke-width=".6"/>${deco}
<ellipse cy="-25.5" rx="9" ry="3" fill="${shade(c, 0.12)}" stroke="${edge}" stroke-width=".6"/><circle cy="-29.5" r="2.6" fill="${a}"/>${SHEEN(-6, -18, 6, 4)}`;
}

function pot(c, w = 22, h = 16) {
  const edge = shade(c, -0.3);
  return `<path d="M${-w / 2 + 2} 0 L${-w / 2} ${-h + 4} H${w / 2} L${w / 2 - 2} 0Z" fill="${c}" stroke="${edge}" stroke-width=".6"/>
<rect x="${-w / 2 - 1.5}" y="${-h}" width="${w + 3}" height="5" rx="1.5" fill="${shade(c, 0.1)}" stroke="${edge}" stroke-width=".6"/>
<rect x="${-w / 2 + 2}" y="${-h + 6}" width="2.5" height="${h - 8}" fill="#fff" opacity=".18"/>`;
}

const mug = (x, y, col) => `<g transform="translate(${x} ${y})"><path d="M5 -10 C10 -10 10 -3 5 -3" fill="none" stroke="${col}" stroke-width="2"/>
<rect x="-6" y="-13" width="12" height="13" rx="2" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".6"/><rect x="-6" y="-11" width="12" height="2" fill="#fff" opacity=".35"/></g>`;

const cookie = (x, y, r = 5.5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#c98a4b" stroke="#a0683a" stroke-width=".5"/>${[[-2, -1.5], [2, 1], [-0.5, 2.2], [1.8, -2]]
    .map(([dx, dy]) => `<circle cx="${r1(x + dx)}" cy="${r1(y + dy)}" r=".9" fill="#4e2d14"/>`)
    .join('')}`;

const peppermint = (x, y, c) => `<g transform="translate(${x} ${y})"><circle r="4" fill="#fff" stroke="#e2dccd" stroke-width=".5"/>
<path d="M0 0L0 -4A4 4 0 0 1 3.5 -2Z M0 0L3.5 2A4 4 0 0 1 0 4Z M0 0L-3.5 2A4 4 0 0 1 -3.5 -2Z" fill="${c}"/></g>`;

function cupcake(c, a) {
  return `<path d="M-6 0 L-7.5 -9 H7.5 L6 0Z" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width=".5"/>
<path d="M-3 -9V-1M0 -9V-1M3 -9V-1" stroke="${shade(a, -0.2)}" stroke-width=".6"/>
<path d="M-8.5 -9 C-9 -14 -5 -16 -3 -15 C-2 -19 3 -19 4 -15 C7 -16 9 -13 8.5 -9Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<circle cy="-18" r="1.8" fill="#b3202e"/><path d="M-4 -12l1.4 -.6M2 -13l1 1M-1 -15l1.4 .4M4.5 -11l.4 1.3" stroke="#fff" stroke-width="1" stroke-linecap="round"/>`;
}

// ---------- catalog ----------

export const KITCHEN_ITEMS = [
  // Tea & coffee
  {
    id: 'teapot', cat: 'teatime', name: 'Round Teapot', color: '#1a9c9c', accent: '#e8b931', accentName: 'Trim', hit: standHit(56, 34),
    draw: (c, a) => teapot(c, a, `<path d="M-15.6 -16 Q0 -11.5 15.6 -16" fill="none" stroke="${a}" stroke-width="1.8"/>`),
  },
  {
    id: 'floralpot', cat: 'teatime', name: 'Floral Teapot', color: '#f4f6fa', accent: '#ff6fa8', accentName: 'Flowers', hit: standHit(56, 34),
    draw: (c, a) =>
      teapot(
        c,
        GOLD,
        `${[[-7, -12, 3], [5, -17, 2.6], [3, -7, 2.2], [-1, -20, 1.8]]
          .map(([x, y, r]) => `<ellipse cx="${x - r}" cy="${y + 1}" rx="${r * 0.9}" ry="${r * 0.45}" fill="#5f8a35" transform="rotate(-30 ${x - r} ${y + 1})"/>
<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><circle cx="${x}" cy="${y}" r="${r1(r * 0.42)}" fill="${shade(a, -0.3)}"/>`)
          .join('')}<path d="M-15.6 -24 Q0 -21 15.6 -24" fill="none" stroke="${GOLD}" stroke-width="1"/>`,
      ),
  },
  {
    id: 'coffeepot', cat: 'teatime', name: 'Enamel Coffee Pot', color: '#24407a', hit: standHit(40, 38),
    draw: (c) => `${SHADOW(14)}<path d="M-9 -27 C-20 -25 -20 -10 -10 -8" fill="none" stroke="#1d1d1f" stroke-width="3"/>
<path d="M9 -24 L20 -33 L21.5 -30.5 L11 -18Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-11 0 L-9 -30 Q0 -33 9 -30 L11 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<g fill="#fff" opacity=".75">${[[-5, -24], [3, -20], [-2, -13], [6, -9], [-6, -6], [1, -27], [5, -15], [-7, -17]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8"/>`).join('')}</g>
<ellipse cy="-31" rx="7" ry="2.2" fill="${shade(c, 0.1)}"/><circle cy="-34" r="2.4" fill="#1d1d1f"/>
<rect x="-11" y="-3" width="22" height="3" fill="${shade(c, -0.25)}"/>${SHEEN(-5, -18, 2.6, 8)}`,
  },
  {
    id: 'kettle', cat: 'teatime', name: 'Whistling Kettle', color: '#d62839', hit: standHit(48, 38),
    draw: (c) => `${SHADOW(18)}<path d="M-10 -24 Q0 -42 10 -24" fill="none" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/>
<path d="M12 -10 L24 -22 L26 -19 L15 -6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="22" y="-26" width="6" height="4" rx="1" transform="rotate(-45 25 -24)" fill="#1d1d1f"/>
<path d="M-17 0 C-17 -14 -10 -24 0 -24 C10 -24 17 -14 17 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="-18" y="-3" width="36" height="3" rx="1.5" fill="${shade(c, -0.25)}"/>
<ellipse cy="-24" rx="5" ry="1.8" fill="${shade(c, 0.15)}"/><circle cy="-26" r="2" fill="#1d1d1f"/>${SHEEN(-7, -13, 4, 6)}`,
  },
  {
    id: 'teacup', cat: 'teatime', name: 'Teacup & Saucer', color: '#8fd6f5', accent: '#e8b931', accentName: 'Trim', hit: standHit(34, 28),
    draw: (c, a) => `${SHADOW(15)}<ellipse cy="-1.6" rx="15" ry="3.2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-2.2" rx="8" ry="1.6" fill="${shade(c, -0.12)}"/>
<path d="M9 -12 C15 -12 15 -6 8.5 -6" fill="none" stroke="${c}" stroke-width="2.2"/>
<path d="M-10 -14 Q-9 -3 0 -3 Q9 -3 10 -14Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<ellipse cy="-14" rx="10" ry="2.4" fill="#7a4a25" stroke="${a}" stroke-width="1"/>
<path d="${HEART}" transform="translate(0 3)" fill="${a}"/>${STEAM(0, -17)}`,
  },
  {
    id: 'mugstack', cat: 'teatime', name: 'Mug Stack', color: '#d62839', accent: '#f4f6fa', accentName: 'Second mug', hit: standHit(36, 28),
    draw: (c, a) => `${SHADOW(16)}${mug(-7, 0, c)}${mug(8, 0, a)}${mug(0, -13, c)}`,
  },
  {
    id: 'cocoa', cat: 'teatime', name: 'Cocoa Mug', color: '#2e9e55', accent: '#f4f6fa', accentName: 'Stripe', hit: standHit(32, 36),
    draw: (c, a) => `${SHADOW(13)}<path d="M10 -18 C18 -18 18 -6 10 -6" fill="none" stroke="${c}" stroke-width="3"/>
<rect x="-11" y="-24" width="22" height="24" rx="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="-11" y="-16" width="22" height="4" fill="${a}"/><ellipse cy="-24" rx="11" ry="2.6" fill="#6b3f22"/>
<g fill="#fff" stroke="#e5ddd0" stroke-width=".5"><rect x="-7" y="-28" width="5" height="5" rx="1.5"/><rect x="-1" y="-29" width="5" height="5" rx="1.5" transform="rotate(15 1.5 -26.5)"/><rect x="4" y="-27" width="4.5" height="4.5" rx="1.5"/></g>
<g transform="translate(10 -28) scale(.45)">${caneShape('#d62839')}</g>${STEAM(-2, -31)}${SHEEN(-6, -12, 2.4, 7)}`,
  },

  // Pantry
  {
    id: 'spicerack', cat: 'pantry', name: 'Spice Rack', color: '#d62839', hit: standHit(42, 38),
    draw: (c) => {
      const jar = (x, y, fill) => `<g transform="translate(${x} ${y})"><rect x="-4.5" y="-12" width="9" height="12" rx="1.5" fill="${GLASS}" opacity=".55" stroke="#c9d6dc" stroke-width=".5"/>
<rect x="-3.6" y="-8" width="7.2" height="7.4" rx="1" fill="${fill}"/><rect x="-4.8" y="-15" width="9.6" height="3.4" rx="1" fill="${c}"/><rect x="-3" y="-6.5" width="6" height="3" fill="#fff" opacity=".85"/></g>`;
      return `${SHADOW(21)}<rect x="-20" y="-38" width="3" height="38" fill="#9a6a40"/><rect x="17" y="-38" width="3" height="38" fill="#9a6a40"/>
<rect x="-20" y="-3" width="40" height="3" fill="#7a5130"/><rect x="-20" y="-21" width="40" height="3" fill="#7a5130"/>
${[-11, 0, 11].map((x, i) => jar(x, -3, SPICES[i])).join('')}${[-11, 0, 11].map((x, i) => jar(x, -21, SPICES[i + 3])).join('')}
<path d="M-17 -10H17M-17 -28H17" stroke="#9a6a40" stroke-width="1.6"/>`;
    },
  },
  {
    id: 'spicejars', cat: 'pantry', name: 'Spice Jars', color: '#b8c2cc', hit: standHit(40, 34),
    draw: (c) => {
      const jar = (x, h, fill) => `<g transform="translate(${x} 0)"><rect x="-6" y="${-h}" width="12" height="${h}" rx="2.5" fill="${GLASS}" opacity=".5" stroke="#c9d6dc" stroke-width=".6"/>
<rect x="-5" y="${r1(-h * 0.7)}" width="10" height="${r1(h * 0.7 - 1)}" rx="2" fill="${fill}"/><rect x="-6.5" y="${-h - 4}" width="13" height="4.5" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<rect x="-4" y="${r1(-h * 0.52)}" width="8" height="5" rx="1" fill="#fff8ec"/><rect x="-4.5" y="${-h + 2}" width="2" height="${h - 6}" fill="#fff" opacity=".5"/></g>`;
      return `${SHADOW(22)}${jar(-13, 22, SPICES[0])}${jar(0, 28, SPICES[2])}${jar(13, 18, SPICES[1])}`;
    },
  },
  {
    id: 'canisters', cat: 'pantry', name: 'Canister Set', color: '#1a9c9c', accent: '#e8b931', accentName: 'Knobs', hit: standHit(44, 40),
    draw: (c, a) => {
      const edge = edgeOf(c);
      const can = (x, w, h) => `<g transform="translate(${x} 0)"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="${edge}" stroke-width=".6"/>
<rect x="${-w / 2 - 1}" y="${-h - 4}" width="${w + 2}" height="5" rx="2" fill="${shade(c, 0.12)}" stroke="${edge}" stroke-width=".6"/><circle cy="${-h - 6}" r="2.2" fill="${a}"/>
<rect x="${-w / 2 + 3}" y="${r1(-h * 0.62)}" width="${w - 6}" height="${r1(h * 0.28)}" rx="1.5" fill="#fff8ec"/><rect x="${-w / 2 + 4.5}" y="${r1(-h * 0.5)}" width="${w - 9}" height="1.3" fill="${a}"/>
<rect x="${-w / 2 + 2}" y="${-h + 2}" width="2.5" height="${h - 4}" fill="#fff" opacity=".25"/></g>`;
      return `${SHADOW(26)}${can(-14, 15, 32)}${can(2, 13, 25)}${can(16, 11, 19)}`;
    },
  },
  {
    id: 'honeypot', cat: 'pantry', name: 'Honey Pot', color: '#e8b931', hit: standHit(40, 40),
    draw: (c) => `${SHADOW(15)}<path d="M6 -24 L16 -36" stroke="#9a6a40" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="16.5" cy="-37" rx="3" ry="2.2" fill="#9a6a40" transform="rotate(-50 16.5 -37)"/>
<path d="M-14 0 C-16 -10 -12 -24 0 -26 C12 -24 16 -10 14 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
${[[-20, 11], [-14, 14], [-8, 15]].map(([y, w]) => `<path d="M${-w} ${y} Q0 ${y + 3} ${w} ${y}" fill="none" stroke="${shade(c, -0.3)}" stroke-width="1.2"/>`).join('')}
<path d="M-4 -1V-6A4 4 0 0 1 4 -6V-1Z" fill="#3a2214"/>
<g transform="translate(-13 -30)"><ellipse cx="-1" cy="-3.2" rx="2" ry="1.4" fill="#fff" opacity=".85"/><ellipse cx="1.2" cy="-3.4" rx="2" ry="1.4" fill="#fff" opacity=".85"/>
<ellipse rx="3.6" ry="2.6" fill="#f2c94c"/><path d="M-1.4 -2.4V2.4M1 -2.5V2.5" stroke="#1d1d1f" stroke-width="1"/></g>${SHEEN(-5, -15, 3.5, 5)}`,
  },
  {
    id: 'jamjars', cat: 'pantry', name: 'Jam Jars', color: '#d62839', accent: '#2f6fdc', accentName: 'Second lid', hit: standHit(36, 30),
    draw: (c, a) => {
      const jar = (x, h, jam, lid) => `<g transform="translate(${x} 0)"><rect x="-7" y="${-h}" width="14" height="${h}" rx="3" fill="${jam}" stroke="${shade(jam, -0.3)}" stroke-width=".6"/>
<rect x="-5" y="${r1(-h * 0.58)}" width="10" height="6" rx="1" fill="#fff8ec"/>
<path d="M-9 ${-h - 1} Q0 ${-h - 7} 9 ${-h - 1} L8 ${-h + 3} Q0 ${-h + 5} -8 ${-h + 3}Z" fill="${lid}"/>
<g fill="#fff" opacity=".55">${[-5, -1.5, 2, 5.5].map((dx, i) => `<rect x="${dx - 1}" y="${-h - 2 + (i % 2) * 2}" width="2" height="2"/>`).join('')}</g>
<path d="M-7.5 ${-h + 2} Q0 ${-h + 4} 7.5 ${-h + 2}" stroke="#e9dcc6" stroke-width="1" fill="none"/><rect x="-5.5" y="${-h + 4}" width="2" height="${h - 7}" fill="#fff" opacity=".3"/></g>`;
      return `${SHADOW(18)}${jar(-8, 20, '#b3202e', c)}${jar(9, 16, '#6b2d6b', a)}`;
    },
  },
  {
    id: 'crock', cat: 'pantry', name: 'Utensil Crock', color: '#24407a', accent: '#f4f6fa', accentName: 'Band', hit: standHit(30, 56),
    draw: (c, a) => `${SHADOW(13)}<path d="M-4 -22 L-10 -44" stroke="#b07a4c" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-11" cy="-46" rx="3.4" ry="5" fill="#b07a4c" transform="rotate(-20 -11 -46)"/>
<path d="M3 -22 L7 -38" stroke="#9aa5b1" stroke-width="1.6"/><path d="M7 -38 C2 -44 4 -53 9 -53 C14 -53 14 -44 7 -38 M7 -38 C5 -44 6 -51 9 -53 C11 -51 11 -44 7 -38" fill="none" stroke="#b8c2cc" stroke-width="1.1"/>
<path d="M0 -22 L1 -46" stroke="#1d1d1f" stroke-width="2"/><rect x="-3" y="-55" width="8" height="10" rx="1.5" fill="#1d1d1f" transform="rotate(3 1 -50)"/>
<path d="M-12 0 L-11 -22 H11 L12 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="-12" y="-24" width="24" height="4" rx="1.5" fill="${shade(c, 0.15)}"/>
<path d="M-11.5 -10H11.5" stroke="${a}" stroke-width="2"/>${SHEEN(-6, -14, 2.5, 5)}`,
  },
  {
    id: 'breadboard', cat: 'pantry', name: 'Bread Board', color: '#d62839', accent: '#f4f6fa', accentName: 'Stripes', hit: standHit(42, 50),
    draw: (c, a) => `${SHADOW(19)}<g transform="rotate(-8)"><rect x="-2.5" y="-50" width="5" height="11" rx="2" fill="#b07a4c"/><circle cy="-47" r="1.4" fill="#f1ede4"/>
<ellipse cy="-21" rx="16" ry="20" fill="#c08a56" stroke="#8a5a36" stroke-width=".8"/><path d="M-10 -27 Q0 -31 10 -25" stroke="#a87444" stroke-width=".8" fill="none"/></g>
<path d="M-18 0 C-18 -10 -8 -14 4 -14 C14 -14 20 -8 20 0Z" fill="#d99a52" stroke="#a5652c" stroke-width=".8"/>
<path d="M-8 -11l4 -2M0 -12l4 -2M8 -11l4 -2" stroke="#f1d39a" stroke-width="1.4" stroke-linecap="round"/>
<path d="M-21 -1 L-21 -9 L-10 -8 L-10 0Z" fill="${c}"/><path d="M-21 -6.5 L-10 -5.5 M-21 -3.5 L-10 -2.5" stroke="${a}" stroke-width="1"/>`,
  },

  // Sweet treats
  {
    id: 'gingerhouse', cat: 'treats', name: 'Gingerbread House', color: '#d62839', accent: '#f4f6fa', accentName: 'Icing', hit: standHit(46, 42),
    draw: (c, a) => `${SHADOW(22)}<rect x="9" y="-41" width="5" height="10" fill="#9a5a2c" stroke="#7a4520" stroke-width=".6"/>
<rect x="-16" y="-22" width="32" height="22" fill="#b8733d" stroke="#7a4520" stroke-width=".8"/>
<path d="M-21 -20 L0 -40 L21 -20Z" fill="#9a5a2c" stroke="#7a4520" stroke-width=".8"/>
<path d="M-21 -20 L0 -40 L21 -20" fill="none" stroke="${a}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-19 -21${'q2 3 4 0'.repeat(9)}" fill="none" stroke="${a}" stroke-width="1.4"/>
<path d="M-4.5 0V-8A4.5 4.5 0 0 1 4.5 -8V0Z" fill="#6b3f22" stroke="${a}" stroke-width="1"/>
<rect x="-13" y="-17" width="6" height="6" fill="#ffe7a3" stroke="${a}" stroke-width="1"/><rect x="7" y="-17" width="6" height="6" fill="#ffe7a3" stroke="${a}" stroke-width="1"/>
${[[-10, -26], [-4, -31], [4, -31], [10, -26], [0, -36]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.9" fill="${i % 2 ? '#2e9e55' : c}"/>`).join('')}
<path d="M-22 0 Q0 -3 22 0Z" fill="#fff"/>`,
  },
  {
    id: 'cakestand', cat: 'treats', name: 'Layer Cake', color: '#ff6fa8', accent: '#f4f6fa', accentName: 'Icing', hit: standHit(40, 40),
    draw: (c, a) => `${SHADOW(16)}<path d="M-5 0 L-3 -8 H3 L5 0Z" fill="#dfe8ec" stroke="#b8c2cc" stroke-width=".6"/><ellipse cy="-9" rx="19" ry="2.6" fill="#eef3f5" stroke="#b8c2cc" stroke-width=".6"/>
<rect x="-14" y="-32" width="28" height="22" rx="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="-14" y="-22" width="28" height="3" fill="${shade(c, 0.45)}"/>
<path d="M-14 -31h28v3${'q-2 4 -4 0'.repeat(7)}Z" fill="${a}"/>
${[[-6, -34], [0, -35], [6, -34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#b3202e"/><circle cx="${x - 0.7}" cy="${y - 0.8}" r=".7" fill="#fff" opacity=".7"/>`).join('')}
<ellipse cx="2" cy="-37" rx="2.2" ry="1" fill="#2e8b4a" transform="rotate(-20 2 -37)"/>`,
  },
  {
    id: 'cookiejar', cat: 'treats', name: 'Cookie Jar', color: '#d62839', accent: '#d62839', accentName: 'Ribbon', hit: standHit(32, 40),
    draw: (c, a) => `${SHADOW(15)}<path d="M-13 0 C-15 -8 -15 -24 -11 -28 H11 C15 -24 15 -8 13 0Z" fill="${GLASS}" opacity=".55" stroke="#c9d6dc" stroke-width=".8"/>
${cookie(-5, -6)}${cookie(5, -7)}${cookie(0, -14)}${cookie(-4, -21, 5)}${cookie(5, -20, 5)}
<rect x="-11" y="-25" width="2.5" height="22" fill="#fff" opacity=".45"/>
<path d="M-13 -24 Q0 -21 13 -24" stroke="${a}" stroke-width="2.4" fill="none"/><g transform="translate(7 -23) scale(.38)">${bowShape(a)}</g>
<ellipse cy="-29" rx="12" ry="3.4" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><circle cy="-34" r="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>`,
  },
  {
    id: 'cupcakes', cat: 'treats', name: 'Cupcake Tower', color: '#ff6fa8', accent: '#f4f6fa', accentName: 'Liners', hit: standHit(38, 48),
    draw: (c, a) => `${SHADOW(18)}<ellipse cy="-2" rx="18" ry="2.6" fill="#eef3f5" stroke="#b8c2cc" stroke-width=".6"/>
<rect x="-1.5" y="-28" width="3" height="26" fill="#b8c2cc"/>
<g transform="translate(-8 -3)">${cupcake(c, a)}</g><g transform="translate(8 -3)">${cupcake(c, a)}</g>
<ellipse cy="-28" rx="11" ry="2" fill="#eef3f5" stroke="#b8c2cc" stroke-width=".6"/>
<g transform="translate(0 -29) scale(.9)">${cupcake(c, a)}</g>`,
  },
  {
    id: 'cookieplate', cat: 'treats', name: 'Cookie Plate', color: '#f4f6fa', hit: standHit(40, 24),
    draw: (c) => `${SHADOW(18)}<ellipse cy="-2.5" rx="19" ry="3.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-3" rx="13" ry="2.2" fill="${shade(c, -0.06)}"/>
<polygon transform="translate(7 -10)" points="0,-9 7,4 -7,4" fill="#2e9e55" stroke="#1f6e3a" stroke-width=".6"/>
<g fill="#fff">${[[7, -14], [4, -8], [10, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>
<polygon transform="translate(-7 -9) rotate(-12)" points="${starPoints(7, 3.2)}" fill="#c98a4b" stroke="#a0683a" stroke-width=".6"/>
<polygon transform="translate(-7 -9) rotate(-12)" points="${starPoints(3.4, 1.5)}" fill="#fff"/>
${cookie(0, -6, 5)}`,
  },
  {
    id: 'candyjar', cat: 'treats', name: 'Peppermint Jar', color: '#d62839', hit: standHit(30, 40),
    draw: (c) => `${SHADOW(13)}<path d="M-6 0 L-5 -4 H5 L6 0Z" fill="#dfe8ec" stroke="#b8c2cc" stroke-width=".5"/>
<path d="M-12 -4 C-15 -12 -15 -26 -9 -30 H9 C15 -26 15 -12 12 -4Z" fill="${GLASS}" opacity=".5" stroke="#c9d6dc" stroke-width=".8"/>
${[[-5, -9], [5, -9], [0, -16], [-6, -18], [6, -19], [-1, -24], [6, -26]].map(([x, y]) => peppermint(x, y, c)).join('')}
<rect x="-11" y="-26" width="2.4" height="20" fill="#fff" opacity=".45"/>
<ellipse cy="-31" rx="10" ry="2.6" fill="#eef3f5" stroke="#b8c2cc" stroke-width=".6"/><circle cy="-35" r="3" fill="${c}"/>`,
  },
  {
    id: 'mixer', cat: 'treats', name: 'Stand Mixer', color: '#d62839', accent: '#b8c2cc', accentName: 'Chrome', hit: standHit(40, 40),
    draw: (c, a) => `${SHADOW(20)}<rect x="-19" y="-5" width="36" height="5" rx="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M5 -5V-28H15V-5Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-6 -28V-14" stroke="#9aa5b1" stroke-width="2"/>
<path d="M-17 -18H5C5 -10 1 -5 -6 -5C-13 -5 -17 -10 -17 -18Z" fill="#c9d1d9" stroke="#9aa5b1" stroke-width=".6"/><ellipse cx="-6" cy="-18" rx="11" ry="1.6" fill="#e3e8ec"/>
<path d="M-16 -30C-16 -36 -12 -39 -6 -39H12C16 -39 17 -35 17 -31V-27H-16Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-16 -28H17" stroke="${a}" stroke-width="1.4"/><circle cx="13" cy="-20" r="1.8" fill="${a}"/>${SHEEN(-6, -35, 6, 2)}`,
  },

  // Plants
  {
    id: 'herbpot', cat: 'plants', name: 'Basil Pot', color: '#c06a35', hit: standHit(30, 44),
    draw: (c) => `${SHADOW(13)}<path d="M0 -14V-38M0 -22L-8 -28M0 -24L8 -30" stroke="#3f7a42" stroke-width="1.2" fill="none"/>
${[[-8, -24, -30], [8, -26, 30], [0, -31, 0], [-5, -35, -20], [6, -36, 25], [0, -41, 0], [-10, -30, -50], [10, -31, 50]]
  .map(([x, y, d], i) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="6.5" transform="rotate(${d} ${x} ${y})" fill="${i % 2 ? '#4cae57' : '#3f9a4a'}" stroke="#2f7a3a" stroke-width=".5"/>`)
  .join('')}${pot(c)}`,
  },
  {
    id: 'poinsettiapot', cat: 'plants', name: 'Potted Poinsettia', color: '#e8b931', accent: '#d62839', accentName: 'Bloom', hit: standHit(40, 44),
    draw: (c, a) => {
      const ring = (n, off, s, fill, stroke) =>
        Array.from({ length: n }, (_, i) => `<path d="${PETAL}" transform="rotate(${i * (360 / n) + off}) scale(${s})" fill="${fill}" stroke="${stroke}" stroke-width=".6"/>`).join('');
      return `${SHADOW(14)}<g transform="translate(0 -26)">${ring(5, 36, 1.25, '#2a7d3e', '#1b5a2b')}${ring(5, 0, 1.15, a, edgeOf(a))}${ring(5, 36, 0.7, shade(a, 0.1), edgeOf(a))}
<circle r="2" fill="#e8b931"/></g>${pot(c, 24, 16)}<path d="M-10 -10 Q0 -6 10 -10" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none"/>`;
    },
  },
  {
    id: 'succulents', cat: 'plants', name: 'Succulent Trio', color: '#f4f6fa', hit: standHit(42, 24),
    draw: (c) => {
      const rosette = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 45, 90, 135, 180, 225, 270, 315]
        .map((d) => `<ellipse cy="-5" rx="2.6" ry="5.5" transform="rotate(${d})" fill="#7fae8a" stroke="#5d8a68" stroke-width=".4"/>`)
        .join('')}${[22, 112, 202, 292].map((d) => `<ellipse cy="-3" rx="2" ry="3.6" transform="rotate(${d})" fill="#9cc7a5"/>`).join('')}<circle r="1.6" fill="#e6a3b2"/></g>`;
      return `${SHADOW(22)}${[-13, 0, 13].map((x, i) => `<g transform="translate(${x} 0)">${rosette(0, -11, [0.9, 1.1, 0.8][i])}${pot(c, 11, 9)}</g>`).join('')}`;
    },
  },
  {
    id: 'xmascactus', cat: 'plants', name: 'Christmas Cactus', color: '#f4f6fa', accent: '#ff6fa8', accentName: 'Flowers', hit: standHit(48, 42),
    draw: (c, a) => {
      const seg = (pts) => pts.map(([x, y, r]) => `<rect x="${x - 2.6}" y="${y - 4}" width="5.2" height="8" rx="2.4" fill="#3f8a4a" stroke="#2f6a38" stroke-width=".4" transform="rotate(${r} ${x} ${y})"/>`).join('');
      const left = [[-4, -18, -20], [-9, -23, -45], [-15, -24, -80], [-20, -21, -110]];
      const flower = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C-2 -3 -5 -5 -6 -9M0 0C2 -3 5 -5 6 -9M0 0V-8" stroke="${a}" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cy="-1" r="1.6" fill="${shade(a, -0.25)}"/></g>`;
      return `${SHADOW(16)}${seg(left)}${seg(left.map(([x, y, r]) => [-x, y, -r]))}${seg([[0, -21, 0], [1, -28, 10], [3, -34, 20]])}
${flower(-23, -19, -100)}${flower(23, -19, 100)}${flower(4, -38, 15)}${pot(c)}`;
    },
  },
  {
    id: 'rosemarytree', cat: 'plants', name: 'Rosemary Tree', color: '#d62839', accent: '#e8b931', accentName: 'Ribbon', hit: standHit(30, 52),
    draw: (c, a) => `${SHADOW(12)}<path d="M0 -14V-18" stroke="#6b4226" stroke-width="2"/>
<path d="M0 -52 L11 -18 H-11Z" fill="#4e7a55" stroke="#3b5f41" stroke-width=".6"/>
<path d="${Array.from({ length: 22 }, (_, i) => {
      const y = -48 + (i % 11) * 3;
      const w = (y + 52) * 0.3;
      const x = (i < 11 ? -1 : 1) * w * 0.6;
      return `M${r1(x)} ${y}l${i < 11 ? -3 : 3} 2`;
    }).join('')}" stroke="#86b08b" stroke-width="1.2" stroke-linecap="round"/>
<g transform="translate(0 -20) scale(.55)">${bowShape(a)}</g>${berryCluster(-4, -36, '#d62839', 1.4)}${pot(c, 18, 14)}`,
  },
];
