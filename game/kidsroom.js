// Kids' room decorations: plush toys (origin: bottom centre, standing on a bunk, the window sill, the toy
// shelf or the floor), quilt sets for the bunk bed (origin: middle of the top bunk's mattress top, see BUNKS
// in scene.js; each set dresses both bunks) and toy trains (origin: centre of the oval track on the floor,
// see TRACK; each train lays its own track and runs round its front arc).
import { GOLD, RAINBOW, berryCluster, bowShape, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { BUNK_ART, BUNKS, TRACK } from './scene.js';

export const KIDSROOM_CATEGORIES = [
  { id: 'plushies', scenes: ['kidsroom'], name: 'Plush Toys', short: 'Toys', icon: 'santabear', view: '-30 -60 60 64', tape: '#d62839' },
  {
    id: 'bunkbedding', scenes: ['kidsroom'], slot: true, slotVerb: 'tucks in the bunk beds!', name: 'Bunk Quilts', short: 'Quilts',
    icon: 'candyquilt', iconView: '-72 -22 106 70', view: '-118 -130 236 346', previewArt: BUNK_ART, tape: '#5fb3a1',
  },
  {
    id: 'toytrains', scenes: ['kidsroom'], slot: true, slotVerb: 'chugs round the track!', name: 'Toy Trains', short: 'Trains',
    icon: 'steamtrain', iconView: '6 -34 68 64', view: '-92 -36 184 76', tape: '#e8b931',
  },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.2" fill="#000" opacity=".25"/>`;
const INK = '#2b2522';
const FONT = `font-family="'Trebuchet MS', Arial, sans-serif" font-weight="700"`;

/** Like `shade`, but returns #rrggbb so the result can be shaded again or used in pattern ids. */
function tint(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const target = amt < 0 ? 0 : 255;
  const ch = (s) => Math.round(((n >> s) & 255) + (target - ((n >> s) & 255)) * Math.abs(amt));
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}

/** A repeating pattern whose id carries its colors, so previews and the room never share an id with different content. */
function pattern(style, cols, w, h, body, y = 0) {
  const id = `kids-${style}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}"${y ? ` y="${y}"` : ''}>${body}</pattern>` };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/>${pat ? `<path d="${d}" fill="url(#${pat.id})"/>` : ''}`;

/** A button eye with a glint. */
const eye = (x, y, r = 1.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.4)}" fill="#fff"/>`;
const cheeks = (x, y) => `<circle cx="${-x}" cy="${y}" r="1.8" fill="#ff6f8a" opacity=".35"/><circle cx="${x}" cy="${y}" r="1.8" fill="#ff6f8a" opacity=".35"/>`;

// ---------- plush toys (standing; bottom centre) ----------

const PLUSHIES = [
  {
    id: 'santabear', name: 'Santa Teddy', color: '#b07a4a', accent: '#d62839', accentName: 'Hat', hit: standHit(36, 54),
    draw: (c, a) => {
      const e = edgeOf(c);
      const pale = shade(c, 0.45);
      const fur = `stroke="${e}" stroke-width=".6"`;
      return `${SHADOW(17)}<ellipse cy="-15" rx="12.5" ry="12" fill="${c}" ${fur}/><ellipse cy="-13" rx="7" ry="6.6" fill="${pale}"/>
<path d="M-5 -19q-1 2 0 4M3 -12q1 2 0 4" stroke="${shade(c, -0.15)}" stroke-width=".7" fill="none"/>
${[-1, 1].map((s) => `<ellipse cx="${s * 12}" cy="-17" rx="4.2" ry="7.4" transform="rotate(${s * -28} ${s * 12} -17)" fill="${c}" ${fur}/>`).join('')}
${[-1, 1].map((s) => `<ellipse cx="${s * 8.5}" cy="-4.6" rx="6.6" ry="4.8" fill="${c}" ${fur}/><ellipse cx="${s * 9.6}" cy="-4.4" rx="3.4" ry="3" fill="${pale}"/>`).join('')}
<ellipse cx="-10" cy="-42.5" rx="4.2" ry="4" fill="${c}" ${fur}/><ellipse cx="-10" cy="-42.3" rx="2.2" ry="2" fill="${pale}"/>
<circle cy="-34" r="11" fill="${c}" ${fur}/><ellipse cy="-30.4" rx="5.4" ry="4" fill="${pale}"/><ellipse cy="-32.2" rx="2.1" ry="1.5" fill="${INK}"/>
<path d="M0 -30.8v1.4M-1.8 -28.6q1.8 1.4 3.6 0" stroke="${INK}" stroke-width=".7" fill="none" stroke-linecap="round"/>${eye(-4.4, -36.4)}${eye(4.4, -36.4)}${cheeks(7, -31)}
<path d="M-10.5 -42Q-8 -51 1 -52Q11 -52 17.5 -45L15 -43.4Q12 -46.6 8 -43.4Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M-6 -46Q-2 -50 4 -50" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" fill="none"/>
<rect x="-12.4" y="-46.6" width="24.8" height="5.4" rx="2.7" fill="#fbfcfe" stroke="#d9dee4" stroke-width=".5"/><circle cx="17.2" cy="-44.2" r="3.2" fill="#fbfcfe" stroke="#d9dee4" stroke-width=".5"/>
<g transform="translate(0 -23.5) scale(.34)">${bowShape(a)}</g>`;
    },
  },
  {
    id: 'kidsreindeer', name: 'Plush Reindeer', color: '#8a5a36', accent: '#d62839', accentName: 'Nose & collar', hit: standHit(34, 54),
    draw: (c, a) => {
      const e = edgeOf(c);
      const pale = shade(c, 0.5);
      const fur = `stroke="${e}" stroke-width=".6"`;
      const antler = 'M-3.5 -40.5Q-6 -46 -10.5 -49M-6.4 -45Q-10 -45.4 -13 -43M-8.4 -47.2Q-8.6 -51 -6.6 -53';
      return `${SHADOW(16)}${[-1, 1].map((s) => `<ellipse cx="${s * 10.5}" cy="-5" rx="6" ry="4.4" fill="${c}" ${fur}/>`).join('')}
<ellipse cy="-15" rx="11" ry="12" fill="${c}" ${fur}/><ellipse cy="-13" rx="6" ry="8" fill="${pale}"/>
${[-1, 1].map((s) => `<path d="M${s * 3.4} -12V-1.4" stroke="${e}" stroke-width="5.4" stroke-linecap="round"/><path d="M${s * 3.4} -12V-1.4" stroke="${c}" stroke-width="4.2" stroke-linecap="round"/><rect x="${r1(s * 3.4 - 2.6)}" y="-2.4" width="5.2" height="2.4" rx="1" fill="${INK}"/>`).join('')}
${[1, -1].map((s) => `<g transform="scale(${s} 1)"><path d="${antler}" stroke="#a88a5c" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${antler}" stroke="#ecdcb4" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="-10.4" cy="-36.6" rx="4.6" ry="2" transform="rotate(-24 -10.4 -36.6)" fill="${c}" ${fur}/><ellipse cx="-10.6" cy="-36.6" rx="2.6" ry="1" transform="rotate(-24 -10.6 -36.6)" fill="${pale}"/></g>`).join('')}
<ellipse cy="-33.4" rx="9" ry="8.4" fill="${c}" ${fur}/><ellipse cy="-28.6" rx="6" ry="4.4" fill="${pale}"/>${eye(-3.6, -35.6)}${eye(3.6, -35.6)}
<circle cy="-30.4" r="4.4" fill="${a}" class="halo"/><circle cy="-30.4" r="2.7" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cx="-.9" cy="-31.3" r=".9" fill="#fff" opacity=".8"/>
<path d="M-1.6 -26.6q1.6 1.2 3.2 0" stroke="${INK}" stroke-width=".6" fill="none"/>
<path d="M-7.4 -25.4Q0 -21.4 7.4 -25.4" stroke="${a}" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cy="-22.2" r="2" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/><path d="M-.9 -21.6h1.8" stroke="#6b5310" stroke-width=".5"/>`;
    },
  },
  {
    id: 'scarfpenguin', name: 'Cozy Penguin', color: '#24407a', accent: '#d62839', accentName: 'Scarf & hat', hit: standHit(34, 52),
    draw: (c, a) => {
      const e = edgeOf(c);
      const flipper = 'M-13.6 -26Q-21 -17 -18.4 -8Q-14 -13 -12.6 -20Z';
      return `${SHADOW(15)}${[-1, 1].map((s) => `<ellipse cx="${s * 6}" cy="-1.4" rx="4.8" ry="2" fill="#f2a33a" stroke="#c07a20" stroke-width=".5"/>`).join('')}
${[1, -1].map((s) => `<path d="${flipper}" transform="scale(${s} 1)" fill="${c}" stroke="${e}" stroke-width=".6"/>`).join('')}
<path d="M0 -42C-11 -42 -15 -31 -15 -18C-15 -6 -10 0 0 0C10 0 15 -6 15 -18C15 -31 11 -42 0 -42Z" fill="${c}" stroke="${e}" stroke-width=".6"/>
<path d="M0 -35C-7.6 -35 -10 -26 -10 -16C-10 -6 -6 -2 0 -2C6 -2 10 -6 10 -16C10 -26 7.6 -35 0 -35Z" fill="#f7f4ec" stroke="#ddd6c6" stroke-width=".5"/><path d="M-6 -14Q-5 -6 0 -4" stroke="#e2dccd" stroke-width="1.2" fill="none"/>
<path d="M-8 -39Q-12 -32 -12 -24" stroke="#fff" stroke-opacity=".25" stroke-width="1.6" fill="none" stroke-linecap="round"/>
${eye(-3.8, -28.6, 1.4)}${eye(3.8, -28.6, 1.4)}${cheeks(6.4, -25)}<path d="M-3 -26.4H3L0 -23Z" fill="#f2a33a" stroke="#c07a20" stroke-width=".4"/>
<path d="M4 -21L6.6 -8.6L11 -9.6L8.6 -21Z" fill="${shade(a, -0.1)}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M6.6 -8.6l-.4 2M8.2 -9l-.2 2M9.8 -9.4l0 2" stroke="${a}" stroke-width=".9"/>
<path d="M-11.4 -23.4Q0 -18.6 11.4 -23.4L11.6 -19.4Q0 -14.6 -11.6 -19.4Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M-10 -21.2Q0 -17 10 -21.2" stroke="#fff" stroke-width=".8" stroke-dasharray="2 2" fill="none" opacity=".8"/>
<path d="M-10.4 -37Q-10.4 -48 0 -48Q10.4 -48 10.4 -37Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M-5 -45Q-2 -47 2 -46.6" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" fill="none"/>
<rect x="-11.4" y="-39.4" width="22.8" height="4.4" rx="2" fill="${shade(a, -0.15)}"/><path d="M-9 -39v4M-6 -39v4M-3 -39v4M0 -39v4M3 -39v4M6 -39v4M9 -39v4" stroke="${edgeOf(a)}" stroke-width=".5"/>
<circle cy="-49" r="3.2" fill="#fbfcfe" stroke="#d9dee4" stroke-width=".5"/>`;
    },
  },
  {
    id: 'snowmanplush', name: 'Snowman Plush', color: '#f4f6fa', accent: '#2e9e55', accentName: 'Scarf', hit: standHit(40, 54),
    draw: (c, a) => {
      const e = shade(c, -0.22);
      const arm = 'M-10 -21L-20 -27M-17 -25.4L-19 -30M-17 -25.4L-21.6 -24';
      return `${SHADOW(15)}${[1, -1].map((s) => `<path d="${arm}" transform="scale(${s} 1)" stroke="#6b4226" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('')}
<circle cy="-13" r="13" fill="${c}" stroke="${e}" stroke-width=".7"/><path d="M-8 -20Q-11 -13 -7 -5" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M4 -1Q11 -4 12 -12" stroke="#000" stroke-opacity=".06" stroke-width="3" fill="none"/>
${[-15, -9.6, -4.2].map((y) => `<circle cy="${y}" r="1.5" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/>`).join('')}
<circle cy="-32" r="9.6" fill="${c}" stroke="${e}" stroke-width=".7"/>${eye(-3.4, -34, 1.3)}${eye(3.4, -34, 1.3)}${cheeks(5.6, -30)}
<path d="M0 -31.6L8.4 -30.4L0 -29.2Z" fill="#f08a24" stroke="#b8621a" stroke-width=".4"/>${[-3.4, -1.7, 0, 1.7, 3.4].map((x, i) => `<circle cx="${x}" cy="${r1(-26.6 + Math.abs(i - 2) * -0.6)}" r=".6" fill="${INK}"/>`).join('')}
<path d="M4.6 -22.6L7.4 -12L11.6 -13.2L8.8 -23Z" fill="${shade(a, -0.1)}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M5.6 -18h4M6.4 -15h4" stroke="#fff" stroke-width=".9" opacity=".8"/>
<path d="M-9.6 -25Q0 -20.6 9.6 -25L10 -21Q0 -16.6 -10 -21Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M-5 -22.6v3.4M0 -21.6v3.4M5 -22.6v3.4" stroke="#fff" stroke-width=".9" opacity=".8"/>
<ellipse cy="-40.6" rx="10.6" ry="2.2" fill="${INK}"/><rect x="-7" y="-53.4" width="14" height="13" rx="1.2" fill="${INK}"/><rect x="-7" y="-44.8" width="14" height="2.6" fill="${a}"/>
<rect x="-5.6" y="-52.6" width="2" height="11" fill="#fff" opacity=".12"/>${berryCluster(4.4, -44.2, '#d62839', 1.2)}`;
    },
  },
  {
    id: 'toysoldier', name: 'Toy Soldier', color: '#d62839', accent: '#24407a', accentName: 'Trousers', hit: standHit(26, 54),
    draw: (c, a) => {
      const skin = '#f2d0b0';
      return `${SHADOW(12)}<rect x="-10" y="-3.4" width="20" height="3.4" rx="1.2" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/>
${[-1, 1].map((s) => `<rect x="${s > 0 ? 0.6 : -5.6}" y="-18" width="5" height="15" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M${s > 0 ? 3.1 : -3.1} -18V-8" stroke="#fbfcfe" stroke-width="1"/><rect x="${s > 0 ? 0.4 : -5.8}" y="-8" width="5.4" height="4.8" rx="1" fill="${INK}"/>`).join('')}
${[-1, 1].map((s) => `<rect x="${s > 0 ? 8.2 : -11.8}" y="-31" width="3.6" height="13" rx="1.8" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/><circle cx="${s * 10}" cy="-17" r="2" fill="#fbfcfe"/>`).join('')}
<path d="M-8 -32H8V-17L6 -15H-6L-8 -17Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/><path d="M-7 -31L7 -20M7 -31L-7 -20" stroke="#fbfcfe" stroke-width="1.6"/>
<rect x="-8" y="-21" width="16" height="2.2" fill="#fbfcfe"/><rect x="-1.4" y="-21.2" width="2.8" height="2.6" fill="${GOLD}"/>
${[-28, -24].map((y) => `<circle cx="-4.6" cy="${y}" r=".7" fill="${GOLD}"/><circle cx="4.6" cy="${y}" r=".7" fill="${GOLD}"/>`).join('')}
<ellipse cx="-9.6" cy="-31.4" rx="3.4" ry="1.6" fill="${GOLD}"/><ellipse cx="9.6" cy="-31.4" rx="3.4" ry="1.6" fill="${GOLD}"/>
<circle cy="-37" r="5.6" fill="${skin}" stroke="#d1a985" stroke-width=".5"/>${cheeks(3.4, -35.4)}<circle cx="-2" cy="-37.6" r=".8" fill="${INK}"/><circle cx="2" cy="-37.6" r=".8" fill="${INK}"/>
<path d="M-2.6 -35Q0 -33.6 2.6 -35" stroke="#6b4226" stroke-width="1" fill="none" stroke-linecap="round"/>
<rect x="-6.4" y="-53.6" width="12.8" height="14" rx="4" fill="${INK}"/><rect x="-4.6" y="-52.4" width="2" height="11" fill="#fff" opacity=".12"/>
<path d="M-5.6 -40Q0 -32.4 5.6 -40" stroke="${GOLD}" stroke-width=".8" fill="none"/><polygon transform="translate(0 -45)" points="${starPoints(2.4, 1)}" fill="${GOLD}"/>
<path d="M5 -50Q9 -56 7 -47" fill="${c}"/>`;
    },
  },
  {
    id: 'jackbox', name: 'Jack-in-the-Box', color: '#d62839', accent: '#2e9e55', accentName: 'Jester', hit: standHit(40, 54),
    draw: (c, a) => {
      const e = edgeOf(c);
      return `${SHADOW(18)}<rect x="-13" y="-27" width="26" height="3" rx="1" fill="${shade(c, -0.15)}" stroke="${e}" stroke-width=".5" transform="rotate(-112 -13 -24)"/>
<path d="M13 -24L17 -27V-3L13 0Z" fill="${shade(c, -0.25)}" stroke="${e}" stroke-width=".5"/><path d="M-13 -24L-9 -27H17L13 -24Z" fill="${INK}"/>
<path d="M0 -24l-3 -1.6 6 -1.6 -6 -1.6 6 -1.6 -6 -1.6 6 -1.6 -3 -1.4" stroke="#b8c2cc" stroke-width="1.3" fill="none" stroke-linejoin="round"/>
<rect x="-13" y="-24" width="26" height="24" rx="1" fill="${c}" stroke="${e}" stroke-width=".5"/><rect x="-10" y="-21" width="20" height="18" rx="1" fill="none" stroke="${GOLD}" stroke-width="1"/>
<polygon transform="translate(0 -12)" points="${starPoints(6, 2.6)}" fill="${GOLD}" stroke="${shade(GOLD, -0.3)}" stroke-width=".4"/><rect x="-13" y="-24" width="26" height="2" fill="#fff" opacity=".2"/>
<path d="M17 -14H21V-9" stroke="#9aa3ad" stroke-width="1.4" fill="none"/><circle cx="21" cy="-8" r="1.8" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/>
${[-6, -3, 0, 3, 6].map((x) => `<circle cx="${x}" cy="${r1(-34.6 + Math.abs(x) * 0.12)}" r="2.4" fill="#fbfcfe" stroke="#d9dee4" stroke-width=".4"/>`).join('')}
<circle cy="-40" r="6.6" fill="#f6dcc4" stroke="#d1a985" stroke-width=".5"/><circle cy="-39" r="1.8" fill="#e8495a"/>${cheeks(3.8, -38)}
<circle cx="-2.6" cy="-41.6" r=".8" fill="${INK}"/><circle cx="2.6" cy="-41.6" r=".8" fill="${INK}"/><path d="M-3 -36.8Q0 -34.4 3 -36.8" stroke="${INK}" stroke-width=".7" fill="none"/>
<path d="M-6.6 -45Q-12 -46 -14.6 -51.6Q-8.6 -52.4 -3 -46.6Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M6.6 -45Q12 -46 14.6 -51.6Q8.6 -52.4 3 -46.6Z" fill="${c}" stroke="${e}" stroke-width=".5"/>
<path d="M-4 -46Q0 -55 4 -46Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><rect x="-7.2" y="-47" width="14.4" height="3" rx="1.2" fill="${GOLD}"/>
${[[-14.6, -51.6], [14.6, -51.6], [0, -52.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/>`).join('')}`;
    },
  },
  {
    id: 'abcblocks', name: 'Alphabet Blocks', color: '#d62839', accent: '#2e9e55', accentName: 'Second color', hit: standHit(46, 34),
    draw: (c, a) => {
      const s = 10;
      const block = (x, y, glyph, col, rot = 0) => `<g transform="translate(${r1(x)} ${y})${rot ? ` rotate(${rot} 5 10)` : ''}">
<path d="M0 0l3 -3h${s}l-3 3Z" fill="#fffaf0" stroke="${edgeOf(col)}" stroke-width=".5"/><path d="M${s} 0l3 -3v${s}l-3 3Z" fill="${shade(col, -0.12)}" stroke="${edgeOf(col)}" stroke-width=".5"/>
<rect width="${s}" height="${s}" fill="#f7efdc" stroke="${edgeOf(col)}" stroke-width=".5"/><rect x="1.2" y="1.2" width="${s - 2.4}" height="${s - 2.4}" fill="none" stroke="${col}" stroke-width=".9"/>${glyph(col)}</g>`;
      const letter = (ch) => (col) => `<text x="5" y="7.6" text-anchor="middle" ${FONT} font-size="6.4" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".3">${ch}</text>`;
      const star = (col) => `<polygon transform="translate(5 5)" points="${starPoints(3.4, 1.5)}" fill="${col}"/>`;
      const at = (row, i) => -21.8 + row * 5.3 + i * (s + 0.6);
      return `${SHADOW(22)}${[...'NOEL'].map((ch, i) => block(at(0, i), -10, letter(ch), i % 2 ? a : c)).join('')}
${[...'JOY'].map((ch, i) => block(at(1, i), -20, letter(ch), i % 2 ? c : a)).join('')}${block(at(2, 1) - 1, -30, star, GOLD, 8)}`;
    },
  },
  {
    id: 'kidsrocker', name: 'Rocking Horse', color: '#c06a35', accent: '#d62839', accentName: 'Saddle', hit: standHit(46, 48),
    draw: (c, a) => {
      const e = edgeOf(c);
      const dark = shade(c, -0.5);
      const legs = [[-11, -20, -16, -2], [-7, -20, -10, -1], [8, -20, 11, -1], [12, -20, 17, -2]];
      const rocker = 'M-22 -4.6Q0 5 22 -4.6';
      return `${SHADOW(21)}${legs.map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${e}" stroke-width="4" stroke-linecap="round"/><path d="M${x0} ${y0}L${x1} ${y1}" stroke="${c}" stroke-width="2.8" stroke-linecap="round"/>`).join('')}
<path d="${rocker}" stroke="#6b4226" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="${rocker}" stroke="#a8743f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M14 -24Q22 -24 21 -14Q20 -9 22 -6" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M15 -23Q20 -21 19 -14" stroke="${shade(c, -0.3)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<ellipse cy="-22" rx="15" ry="6.6" fill="${c}" stroke="${e}" stroke-width=".6"/>
<path d="M-8 -26Q-10 -36 -14 -41Q-17 -45 -21 -42.4L-25.6 -36.6Q-27 -33.6 -24 -33L-18.6 -34.6Q-16 -29 -14.6 -19Z" fill="${c}" stroke="${e}" stroke-width=".6"/>
<path d="M-17 -43.4L-16.4 -48L-13.6 -43.6Z" fill="${c}" stroke="${e}" stroke-width=".5"/>
<path d="M-14 -43Q-8 -40 -6 -34Q-4 -30 -6 -25" stroke="${dark}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M-12 -40l3 -1M-9 -36l3 -1M-7.4 -31l3 -.6" stroke="${dark}" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="-18.4" cy="-39" r="1" fill="${INK}"/><circle cx="-24.2" cy="-35" r=".6" fill="${INK}"/>
<path d="M-23.4 -37.4L-17 -36L-16 -41" stroke="${a}" stroke-width=".9" fill="none"/><circle cx="-17" cy="-36" r=".9" fill="${GOLD}"/>
<path d="M-6 -28Q0 -30.6 6 -28L6.4 -21Q0 -22.6 -6.4 -21Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M-4.6 -28.6Q-3 -32 0 -29.4Q3 -32 4.6 -28.6" fill="${shade(a, -0.25)}"/>
<path d="M-6.4 -21Q0 -22.6 6.4 -21" stroke="${GOLD}" stroke-width=".9" fill="none"/>
${[[-6, -18], [4, -17.6], [10, -21], [-11, -21.6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="#fff" opacity=".35"/>`).join('')}
<path d="M-12 -25Q-8 -18 -6 -26" stroke="${GOLD}" stroke-width="1.1" fill="none"/>${berryCluster(-9.4, -21.4, a, 1)}`;
    },
  },
];

// ---------- bunk quilts (both bunks; origin: middle of the top bunk's mattress top) ----------

// A quilt over the mattress (tucked under the pillow at the head end) that drapes over the front to a
// scalloped hem, and the case over the pillow at the left end. The lower bunk is the same shapes, BUNKS.lower down.
const QUILT = 'M-46 0Q-46 -2 -43 -2H69Q72 -2 72 1V25Q56 28 40 25Q24 28 8 25Q-8 28 -24 25Q-36 27.4 -46 25Z';
const HEM = 'M-46 25Q-36 27.4 -24 25Q-8 28 8 25Q24 28 40 25Q56 28 72 25';
const CUFF = 'M-46 0Q-46 -2 -43 -2H-32V25.7Q-40 26.7 -46 25Z';
const PILLOW = 'M-67 2Q-66 -12.4 -52 -14H-34Q-25 -13 -25 2Z';
const QUILT_HIT = `<rect x="-72" y="-18" width="146" height="${BUNKS.lower + 48}" fill="transparent"/>`;

/**
 * One bunk's quilt and pillowcase: `q` has the quilt's `base` fill and print `pat`, the turned-down `cuff`
 * fill (and optional `cuffPat`), the hem `binding`, the pillow's `pillow` fill, `pillowPat` and centred `pillowArt`.
 */
function bunkLayer(q) {
  return `${withPattern(QUILT, q.base, q.pat)}<path d="M-32 3.6Q20 5.4 72 3.6" stroke="#000" stroke-opacity=".14" stroke-width="1.6" fill="none"/>
<path d="M-32 -.4H70" stroke="#fff" stroke-opacity=".35" stroke-width="1.6"/><path d="M-6 4V25.6M20 4V25.6M46 4V25.6M-32 14.6Q20 16 72 14.6" stroke="#fff" stroke-opacity=".45" stroke-width=".7" stroke-dasharray="2 1.6" fill="none"/>
<path d="M-32 22Q20 25 72 22" stroke="#000" stroke-opacity=".1" stroke-width="4" fill="none"/>
${withPattern(CUFF, q.cuff, q.cuffPat)}<path d="M-32 -2V25.7" stroke="#000" stroke-opacity=".18" stroke-width="1.2"/><path d="M-44 0V24" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>
<path d="${HEM}" stroke="${q.binding}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M72 -1V25" stroke="${q.binding}" stroke-width="2" stroke-linecap="round"/>
${withPattern(PILLOW, q.pillow, q.pillowPat)}<path d="${PILLOW}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".8"/>
<path d="M-62 -2Q-61 -10 -52 -11.4" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M-30 -11Q-27 -6 -28 1" stroke="#000" stroke-opacity=".12" stroke-width="2" fill="none"/>
${q.pillowArt ? `<g transform="translate(-46 -6)">${q.pillowArt}</g>` : ''}`;
}

/** Both bunks dressed: the top bunk `top`, the bottom bunk `low` (see bunkLayer). */
function bunkSet(top, low) {
  const defs = [...new Set([top, low].flatMap((q) => [q.pat, q.cuffPat, q.pillowPat]).filter(Boolean).map((p) => p.def))].join('');
  return `<defs>${defs}</defs>${bunkLayer(top)}<g transform="translate(0 ${BUNKS.lower})">${bunkLayer(low)}</g>`;
}

const PRINTS = {
  candy: (base, stripe) => pattern('candy', [base, stripe], 12, 12, `<rect width="12" height="12" fill="${base}"/><path d="M-3 3L3 -3M-3 15L15 -3M9 15L15 9" stroke="${stripe}" stroke-width="3.4"/>`),
  stars: (base, star, dot) =>
    pattern('stars', [base, star, dot], 22, 22, `<rect width="22" height="22" fill="${base}"/><polygon transform="translate(5.5 6)" points="${starPoints(3.6, 1.5)}" fill="${star}"/>
<polygon transform="translate(16.5 17) rotate(18)" points="${starPoints(2.6, 1.1)}" fill="${star}"/><circle cx="17" cy="5" r=".8" fill="${dot}"/><circle cx="5" cy="17" r=".8" fill="${dot}"/>`, -2),
  knit: (base, ink) => {
    // A pixel reindeer, facing left, as knitted into a Fair Isle band.
    const deer = ['.#.#.......', '..#........', '.##........', '####.......', '..#######..', '..########.', '..#######..', '..#.#..#.#.', '..#.#..#.#.'];
    const px = deer.flatMap((row, y) => [...row].map((ch, x) => (ch === '#' ? `M${r1(5 + x * 1.1)} ${r1(10 + y * 1.1)}h1.1v1.1h-1.1Z` : ''))).join('');
    return pattern('knit', [base, ink], 22, 29, `<rect width="22" height="29" fill="${base}"/><path d="M0 7.6L5.5 4.6L11 7.6L16.5 4.6L22 7.6M0 22L5.5 25L11 22L16.5 25L22 22" stroke="${ink}" stroke-width="1.3" fill="none"/>
<path d="${px}" fill="${ink}"/>${[[5.5, 1.6], [16.5, 1.6], [5.5, 27.4], [16.5, 27.4], [19, 15]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="${ink}"/>`).join('')}`, -2);
  },
  rib: (base) => pattern('rib', [base], 3, 4, `<rect width="3" height="4" fill="${base}"/><path d="M.75 0V4" stroke="#000" stroke-opacity=".14" stroke-width="1"/><path d="M2.25 0V4" stroke="#fff" stroke-opacity=".14" stroke-width="1"/>`),
  ginger: (base, man, dot) =>
    pattern('ginger', [base, man, dot], 26, 29, `<rect width="26" height="29" fill="${base}"/>${[[7, 8], [20, 22]]
      .map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cy="-4.6" r="2.5" fill="${man}"/><path d="M-1.8 -2.6H1.8L4.6 -1.6Q5.2 -.4 4.2 .2L2 -.4L3.2 4Q3.2 5.2 2 5.2L0 2.6L-2 5.2Q-3.2 5.2 -3.2 4L-2 -.4L-4.2 .2Q-5.2 -.4 -4.6 -1.6Z" fill="${man}"/>
<circle cx="-.9" cy="-5" r=".4" fill="#fff"/><circle cx=".9" cy="-5" r=".4" fill="#fff"/><circle cy="-.6" r=".5" fill="${dot}"/><circle cy="1.4" r=".5" fill="${dot}"/><path d="M-4 -1.4h1M3 -1.4h1" stroke="#fff" stroke-width=".4"/></g>`)
      .join('')}<path d="M18 7.6c-1.4 -1.6 -2.6 0 0 1.8c2.6 -1.8 1.4 -3.4 0 -1.8Z M7 22.6c-1.4 -1.6 -2.6 0 0 1.8c2.6 -1.8 1.4 -3.4 0 -1.8Z" fill="${dot}"/>`, -2),
  gingham: (base, check) =>
    pattern('gingham', [base, check], 6, 6, `<rect width="6" height="6" fill="${base}"/><rect width="3" height="6" fill="${check}" opacity=".45"/><rect width="6" height="3" fill="${check}" opacity=".45"/>`),
  plaid: (base, line) =>
    pattern('plaid', [base, line], 24, 24, `<rect width="24" height="24" fill="${base}"/><rect width="24" height="7" fill="${line}" opacity=".55"/><rect width="7" height="24" fill="${line}" opacity=".55"/>
<rect y="15" width="24" height="1.6" fill="#1b1b1b" opacity=".4"/><rect x="15" width="1.6" height="24" fill="#1b1b1b" opacity=".4"/>
<rect y="3" width="24" height=".8" fill="#f4e7b0" opacity=".8"/><rect x="3" width=".8" height="24" fill="#f4e7b0" opacity=".8"/>`, -2),
};

const flake = (c, s = 0.3) => `<g transform="scale(${s})">${snowflakeShape(c, 1.3)}</g>`;
const SNOW = '#fbfcfe';
const CREAM = '#f7efdc';

const QUILTS = [
  {
    id: 'candyquilt', name: 'Candy Stripe', color: '#d62839', accent: '#f4f6fa', accentName: 'Stripes',
    draw: (c, a) =>
      bunkSet(
        { base: a, pat: PRINTS.candy(a, c), cuff: c, binding: c, pillow: a, pillowPat: PRINTS.gingham(a, c), pillowArt: `<circle r="5" fill="${SNOW}" stroke="${c}" stroke-width=".8"/><path d="M0 0L0 -5A5 5 0 0 1 4.3 -2.5ZM0 0L4.3 2.5A5 5 0 0 1 0 5ZM0 0L-4.3 2.5A5 5 0 0 1 -4.3 -2.5Z" fill="${c}"/>` },
        { base: c, pat: PRINTS.candy(c, a), cuff: a, binding: a, pillow: c, pillowPat: PRINTS.gingham(c, a), pillowArt: `<g transform="translate(0 -1) scale(.55)">${bowShape(a)}</g>` },
      ),
  },
  {
    id: 'starquilt', name: 'Starry Night', color: '#24407a', accent: '#e8b931', accentName: 'Stars',
    draw: (c, a) =>
      bunkSet(
        { base: c, pat: PRINTS.stars(c, a, SNOW), cuff: a, cuffPat: PRINTS.rib(a), binding: a, pillow: SNOW, pillowPat: PRINTS.stars(SNOW, a, c), pillowArt: `<path d="M2 -5.4A5.6 5.6 0 1 0 2 5.4A4.4 4.4 0 1 1 2 -5.4Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>` },
        { base: tint(c, 0.3), pat: PRINTS.stars(tint(c, 0.3), a, SNOW), cuff: a, cuffPat: PRINTS.rib(a), binding: a, pillow: tint(a, 0.75), pillowPat: PRINTS.stars(tint(a, 0.75), c, SNOW), pillowArt: `<polygon points="${starPoints(5.4, 2.4)}" fill="${c}" stroke="${SNOW}" stroke-width=".6"/>` },
      ),
  },
  {
    id: 'knitquilt', name: 'Reindeer Knit', color: '#8f1d2c', accent: '#f4f6fa', accentName: 'Knit',
    draw: (c, a) =>
      bunkSet(
        { base: c, pat: PRINTS.knit(c, a), cuff: a, cuffPat: PRINTS.rib(a), binding: a, pillow: a, pillowPat: PRINTS.rib(a), pillowArt: flake(c, 0.32) },
        { base: a, pat: PRINTS.knit(a, c), cuff: c, cuffPat: PRINTS.rib(c), binding: c, pillow: c, pillowPat: PRINTS.rib(c), pillowArt: flake(a, 0.32) },
      ),
  },
  {
    id: 'gingerquilt', name: 'Gingerbread Men', color: '#c06a35', accent: '#2e9e55', accentName: 'Gumdrops',
    draw: (c, a) => {
      const pale = tint(a, 0.8);
      const icing = `<path d="M-46 25Q-36 27.4 -24 25Q-8 28 8 25Q24 28 40 25Q56 28 72 25" stroke="${SNOW}" stroke-width=".9" stroke-dasharray="2.4 1.6" fill="none" transform="translate(0 -2.6)"/>`;
      const man = (col) => `<g transform="scale(1.3)"><circle cy="-2.6" r="2.4" fill="${col}"/><path d="M-1.8 -.8H1.8L4.4 0Q5 1 4 1.6L2 1.2L2.6 4.6H-2.6L-2 1.2L-4 1.6Q-5 1 -4.4 0Z" fill="${col}"/><circle cx="-.8" cy="-3" r=".35" fill="#fff"/><circle cx=".8" cy="-3" r=".35" fill="#fff"/><path d="M-.8 -1.8q.8 .6 1.6 0" stroke="#fff" stroke-width=".3" fill="none"/></g>`;
      return `${bunkSet(
        { base: CREAM, pat: PRINTS.ginger(CREAM, c, a), cuff: a, cuffPat: PRINTS.gingham(a, SNOW), binding: c, pillow: a, pillowPat: PRINTS.gingham(SNOW, a), pillowArt: man(c) },
        { base: pale, pat: PRINTS.ginger(pale, c, a), cuff: c, cuffPat: PRINTS.gingham(c, SNOW), binding: a, pillow: CREAM, pillowPat: PRINTS.gingham(CREAM, c), pillowArt: man(c) },
      )}${icing}<g transform="translate(0 ${BUNKS.lower})">${icing}</g>`;
    },
  },
  {
    id: 'plaidquilt', name: 'Cabin Plaid', color: '#d62839', accent: '#24407a', accentName: 'Check',
    draw: (c, a) => {
      const tree = (col) => `<path d="M0 -6L4.4 1H-4.4Z M0 -3L5.4 4H-5.4Z" fill="${col}"/><rect x="-1" y="4" width="2" height="2" fill="#6b4226"/><polygon transform="translate(0 -6.4)" points="${starPoints(1.8, .8)}" fill="${GOLD}"/>`;
      return bunkSet(
        { base: c, pat: PRINTS.plaid(c, a), cuff: SNOW, binding: a, pillow: a, pillowPat: PRINTS.rib(a), pillowArt: tree(SNOW) },
        { base: a, pat: PRINTS.plaid(a, c), cuff: SNOW, binding: c, pillow: c, pillowPat: PRINTS.rib(c), pillowArt: tree(SNOW) },
      );
    },
  },
];

// ---------- toy trains (origin: centre of the oval track) ----------

const { rx: RX, ry: RY } = TRACK;
const TRAIN_HIT = `<rect x="-122" y="-58" width="244" height="94" fill="transparent"/>`;

const arc = (rx, ry, front) => (front ? `M${rx} 0A${rx} ${ry} 0 0 1 ${-rx} 0` : `M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0`);

/** The oval track: sleepers and twin rails, the back half fainter and thinner for depth. */
const TRACK_ART = (() => {
  const ties = (front) =>
    Array.from({ length: 48 }, (_, i) => (i + 0.5) * ((Math.PI * 2) / 48))
      .filter((t) => Math.sin(t) > 0 === front)
      .map((t) => {
        const [x, y] = [Math.cos(t), Math.sin(t)];
        return `M${r1(x * (RX - 7))} ${r1(y * (RY - 4))}L${r1(x * (RX + 7))} ${r1(y * (RY + 4))}`;
      })
      .join('');
  const rails = (front) => [-4.4, 4.4].map((d) => arc(RX + d, RY + d * 0.55, front)).join('');
  return `<ellipse cy="2" rx="${RX}" ry="${RY}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="16"/>
<path d="${ties(false)}" stroke="#8a6a50" stroke-width="2.2" opacity=".75"/><path d="${rails(false)}" stroke="#aeb7c0" stroke-width="1.1" fill="none" opacity=".8"/>
<path d="${ties(true)}" stroke="#6b4226" stroke-width="3.2"/><path d="${ties(true)}" stroke="#8a5a36" stroke-width="1.4" transform="translate(0 -.6)"/>
<path d="${rails(true)}" stroke="#7d8790" stroke-width="2" fill="none"/><path d="${rails(true)}" stroke="#e3e8ec" stroke-width=".7" fill="none" transform="translate(0 -.6)"/>`;
})();

/**
 * Cars (`{ w, art }`, art drawn around the middle of the car's wheel base, facing right) coupled along the front
 * arc of the track, the first car (the engine) leading at the right.
 */
function train(cars, gap = 4) {
  const total = cars.reduce((s, car) => s + car.w, 0) + gap * (cars.length - 1);
  let x = total / 2;
  const placed = cars.map((car) => {
    const cx = x - car.w / 2;
    x -= car.w + gap;
    const cy = RY * Math.sqrt(1 - (cx / RX) ** 2);
    const deg = (Math.atan((-RY * RY * cx) / (RX * RX * cy)) * 180) / Math.PI;
    return `<g transform="translate(${r1(cx)} ${r1(cy + 2.4)}) rotate(${r1(deg)})"><ellipse cy="-.4" rx="${car.w / 2}" ry="1.8" fill="#000" opacity=".25"/>
<rect x="${-car.w / 2 - gap / 2 - 1}" y="-6.4" width="${gap + 2}" height="1.6" fill="#4a4f55"/>${car.art}</g>`;
  });
  return `${TRACK_ART}${placed.reverse().join('')}`;
}

/** A wheel resting on the rail. */
const wheel = (x, r, rim, hub = GOLD) => `<circle cx="${x}" cy="${-r}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${-r}" r="${r1(r - 1.2)}" fill="${rim}"/><circle cx="${x}" cy="${-r}" r="${r1(r * 0.32)}" fill="${hub}"/>`;
/** A peppermint wheel. */
const mint = (x, r, c) => `<circle cx="${x}" cy="${-r}" r="${r}" fill="${SNOW}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<path d="M${x} ${-r}L${x} ${r1(-2 * r)}A${r} ${r} 0 0 1 ${r1(x + r * 0.87)} ${r1(-r * 1.5)}ZM${x} ${-r}L${r1(x + r * 0.87)} ${r1(-r * 0.5)}A${r} ${r} 0 0 1 ${x} 0ZM${x} ${-r}L${r1(x - r * 0.87)} ${r1(-r * 0.5)}A${r} ${r} 0 0 1 ${r1(x - r * 0.87)} ${r1(-r * 1.5)}Z" fill="${c}"/><circle cx="${x}" cy="${-r}" r="1" fill="${SNOW}"/>`;
const chassis = (x0, x1, col = INK) => `<rect x="${x0}" y="-9.6" width="${x1 - x0}" height="2.6" rx=".6" fill="${col}"/>`;
const steam = `<circle cx="15" cy="-37" r="3" fill="#fff" opacity=".85"/><circle cx="10" cy="-42.4" r="4.4" fill="#fff" opacity=".65"/><circle cx="2.6" cy="-46" r="5.6" fill="#fff" opacity=".45"/><circle cx="-6.6" cy="-47.6" r="6.4" fill="#fff" opacity=".25"/>`;
const lamp = (x, y, glow = '#ffe7a3') => `<circle cx="${x + 3}" cy="${y}" r="7" fill="${glow}" class="halo"/><rect x="${r1(x - 1.4)}" y="${y - 2.4}" width="3.4" height="4.8" rx="1" fill="${GOLD}"/><circle cx="${x + 2}" cy="${y}" r="1.6" fill="#fff6c8"/>`;

/**
 * A steam engine facing right: `body` paints the boiler and cab, `trim` the bands and cowcatcher; `wheels`
 * draws its wheels; `stack` replaces the smokestack; `top` is drawn over everything (e.g. snow).
 */
function engine({ body, cab = body, trim, boiler = '', wheels, stack, top = '', puff = steam }) {
  const e = edgeOf(body);
  return `${puff}${chassis(-21, 21)}${wheels}
<path d="M20 -9.6L26 -1.6H20Z" fill="${trim}" stroke="${edgeOf(trim)}" stroke-width=".5"/><path d="M21.4 -8V-2.4M23.2 -5.6V-2.4" stroke="${edgeOf(trim)}" stroke-width=".6"/>
${stack ?? `<path d="M10 -21V-28.6H8.2V-32.4H15.4V-28.6H13.6V-21Z" fill="${INK}"/><rect x="8.2" y="-32.4" width="7.2" height="1.4" fill="${GOLD}"/>`}
<rect x="-5" y="-22" width="23" height="12.4" rx="2.4" fill="${body}" stroke="${e}" stroke-width=".6"/>${boiler}<rect x="-5" y="-21" width="23" height="2.6" rx="1.3" fill="#fff" opacity=".22"/>
<rect x="17" y="-23" width="4" height="14.4" rx="1.2" fill="${shade(body, -0.3)}"/>${lamp(19.6, -17)}
${[1.6, 9.6].map((x) => `<rect x="${x}" y="-22" width="1.6" height="12.4" fill="${trim}"/>`).join('')}<path d="M1.6 -22Q1.6 -27 5.4 -27Q9.2 -27 9.2 -22Z" fill="${GOLD}" stroke="${shade(GOLD, -0.3)}" stroke-width=".4"/>
<rect x="-21" y="-32" width="16" height="22.4" rx="1" fill="${cab}" stroke="${edgeOf(cab)}" stroke-width=".6"/><rect x="-23" y="-34.6" width="20" height="3.4" rx="1.2" fill="${shade(cab, -0.35)}"/>
<rect x="-17.6" y="-28.6" width="9" height="7.4" rx="1" fill="#ffe7a3" stroke="${shade(cab, -0.35)}" stroke-width=".6"/><path d="M-13.1 -28.6v7.4" stroke="${shade(cab, -0.35)}" stroke-width=".6"/>
<rect x="-21" y="-14" width="16" height="1.6" fill="${trim}"/>${top}`;
}
const engineWheels = (rim, hub = GOLD) => `${wheel(-15, 3.6, rim, hub)}${wheel(-8, 5.4, rim, hub)}${wheel(3, 5.4, rim, hub)}${wheel(15, 3.4, rim, hub)}<path d="M-8 -5.4H3" stroke="#c9d1d8" stroke-width="1.3" stroke-linecap="round"/>`;
const carWheels = (w, rim, hub) => `${wheel(-w / 2 + 6, 3.6, rim, hub)}${wheel(w / 2 - 6, 3.6, rim, hub)}`;

/** A boxy car body `w` wide from y -9.6 up to `top`. */
const carBody = (w, top, fill, stroke) => `<rect x="${-w / 2}" y="${top}" width="${w}" height="${r1(-9.6 - top)}" rx="1.2" fill="${fill}" stroke="${stroke}" stroke-width=".6"/>`;

/** A caboose `w` wide in `c`, with a cupola, lit windows and a tail lamp. */
function caboose(c, trim, w = 28, extra = '') {
  const e = edgeOf(c);
  return `${chassis(-w / 2, w / 2)}${carWheels(w, shade(c, -0.2), GOLD)}<rect x="-5" y="-33" width="10" height="7" fill="${c}" stroke="${e}" stroke-width=".6"/><rect x="-7" y="-35" width="14" height="2.4" rx="1" fill="${shade(c, -0.35)}"/>
<rect x="-3" y="-31.4" width="6" height="4" fill="#ffe7a3"/>${carBody(w - 4, -25, c, e)}<rect x="${-w / 2}" y="-27.6" width="${w}" height="2.8" rx="1" fill="${shade(c, -0.35)}"/>
${[-7, 3].map((x) => `<rect x="${x}" y="-21.6" width="5" height="5" rx=".8" fill="#ffe7a3" stroke="${e}" stroke-width=".5"/>`).join('')}<rect x="${-w / 2 + 2}" y="-14" width="${w - 4}" height="1.4" fill="${trim}"/>
<circle cx="${-w / 2 - 1}" cy="-20" r="4.6" fill="#ff5a4e" class="halo"/><rect x="${-w / 2 - 2.4}" y="-22" width="2.4" height="3.6" rx=".6" fill="#e8312a"/>${extra}`;
}

/** A boxy present `w` × `h` resting on (x, y), ribboned in `rib`. */
const present = (x, y, w, h, c, rib) => `<rect x="${r1(x - w / 2)}" y="${r1(y - h)}" width="${w}" height="${h}" rx=".6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".4"/>
<path d="M${x} ${r1(y - h)}v${h}M${r1(x - w / 2)} ${r1(y - h / 2)}h${w}" stroke="${rib}" stroke-width="1.1"/><path d="M${x} ${r1(y - h)}q-2.4 -2.6 -3 -.4Q${x} ${r1(y - h)} ${x} ${r1(y - h)}q2.4 -2.6 3 -.4Z" fill="none" stroke="${rib}" stroke-width=".9"/>`;

/** A gumdrop sitting on (x, y). */
const gumdrop = (x, y, c, r = 3) => `<path d="M${r1(x - r)} ${y}Q${r1(x - r)} ${r1(y - r * 1.5)} ${x} ${r1(y - r * 1.5)}Q${r1(x + r)} ${r1(y - r * 1.5)} ${r1(x + r)} ${y}Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".4"/>
<circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r)}" r="${r1(r * 0.22)}" fill="#fff" opacity=".7"/>${[-0.4, 0.3].map((d) => `<circle cx="${r1(x + d * r)}" cy="${r1(y - r * 0.4)}" r=".35" fill="#fff" opacity=".8"/>`).join('')}`;

/** White piped icing along a path. */
const icing = (d) => `<path d="${d}" stroke="${SNOW}" stroke-width="1" fill="none" stroke-linecap="round" stroke-dasharray="1.6 1"/>`;
const snowCap = (x0, x1, y) => {
  const [m, d] = [r1((x0 + x1) / 2), (k) => r1(y + k)];
  return `<path d="M${x0 - 1} ${y}Q${x0} ${d(-2.6)} ${m} ${d(-2.2)}Q${x1} ${d(-2.8)} ${x1 + 1} ${y}Q${x1 - 3} ${d(1.6)} ${x1 - 6} ${d(0.6)}Q${m} ${d(1.8)} ${x0 + 4} ${d(0.6)}Q${x0 + 1} ${d(1.4)} ${x0 - 1} ${y}Z" fill="${SNOW}"/>`;
};

const TRAINS = [
  {
    id: 'steamtrain', name: 'Classic Steam', color: '#2e9e55', accent: '#d62839', accentName: 'Trim & caboose',
    draw: (c, a) =>
      train([
        { w: 44, art: engine({ body: c, trim: a, wheels: engineWheels(a) }) },
        {
          w: 26,
          art: `${chassis(-13, 13)}${carWheels(26, a, GOLD)}${carBody(26, -21, c, edgeOf(c))}<path d="M-12 -21Q-7 -27 -1 -24.6Q5 -28 12 -21Z" fill="${INK}"/>
${[[-6, -23.6], [0, -24.6], [5, -23.4], [-2, -22.4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".6" fill="#8a8f99"/>`).join('')}<rect x="-13" y="-16.4" width="26" height="1.6" fill="${a}"/><rect x="-13" y="-21" width="26" height="1.4" fill="#fff" opacity=".2"/>
<text y="-11.6" text-anchor="middle" ${FONT} font-size="3.6" fill="${GOLD}">NP 25</text>`,
        },
        { w: 28, art: caboose(a, GOLD) },
      ]),
  },
  {
    id: 'candyexpress', name: 'Candy Cane Express', color: '#d62839', accent: '#f4f6fa', accentName: 'Stripes',
    draw: (c, a) => {
      const pat = pattern('cane', [c, a], 6, 6, `<rect width="6" height="6" fill="${a}"/><path d="M-1.5 1.5L1.5 -1.5M-1.5 7.5L7.5 -1.5M4.5 7.5L7.5 4.5" stroke="${c}" stroke-width="1.8"/>`);
      const stripes = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="url(#${pat.id})" stroke="${edgeOf(c)}" stroke-width=".5"/>`;
      const cane = (x, rot) => `<g transform="translate(${x} -21) rotate(${rot}) scale(.62)"><path d="M4 16 V-4 a6 6 0 0 0 -12 0" fill="none" stroke="${edgeOf(c)}" stroke-width="5.6" stroke-linecap="round"/><path d="M4 16 V-4 a6 6 0 0 0 -12 0" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round"/><path d="M4 16 V-4 a6 6 0 0 0 -12 0" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="2.4 2.4"/></g>`;
      const pop = (x, h, col) => `<path d="M${x} -16V${-16 - h}" stroke="${SNOW}" stroke-width="1.2"/><circle cx="${x}" cy="${-16 - h}" r="4.4" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".5"/>
<path d="M${x} ${-16 - h}m-2.6 0a2.6 2.6 0 1 1 2.6 2.6a1.6 1.6 0 1 1 -1.6 -1.6" stroke="${SNOW}" stroke-width=".9" fill="none"/>`;
      const wheels = `${mint(-15, 3.6, c)}${mint(-8, 5.4, c)}${mint(3, 5.4, c)}${mint(15, 3.4, c)}<path d="M-8 -5.4H3" stroke="#c9d1d8" stroke-width="1.3" stroke-linecap="round"/>`;
      return `<defs>${pat.def}</defs>${train([
        {
          w: 44,
          art: engine({
            body: c, cab: c, trim: SNOW, wheels,
            boiler: stripes(-5, -22, 23, 12.4),
            stack: `<rect x="9.4" y="-31" width="5" height="10" rx="1" fill="url(#${pat.id})" stroke="${edgeOf(c)}" stroke-width=".5"/><ellipse cx="11.9" cy="-31.4" rx="3.8" ry="1.6" fill="${c}"/>`,
          }),
        },
        { w: 30, art: `${chassis(-15, 15)}${mint(-9, 3.6, c)}${mint(9, 3.6, c)}${pop(-8, 9, '#3ddc84')}${pop(0, 13, c)}${pop(8, 8, '#ffc93c')}${stripes(-15, -18, 30, 8.4)}` },
        { w: 30, art: `${chassis(-15, 15)}${mint(-9, 3.6, c)}${mint(9, 3.6, c)}${cane(-7, -8)}${cane(0, 4)}${cane(7, 14)}${carBody(30, -19, c, edgeOf(c))}<rect x="-15" y="-15.4" width="30" height="2" fill="${a}"/><rect x="-15" y="-19" width="30" height="1.4" fill="#fff" opacity=".25"/>` },
        { w: 28, art: caboose(c, a, 28, stripes(-12, -25, 24, 5)) },
      ])}`;
    },
  },
  {
    id: 'polarexpress', name: 'Polar Night Express', color: '#24407a', accent: '#e8b931', accentName: 'Lights',
    draw: (c, a) => {
      const coach = (w) => `${chassis(-w / 2, w / 2)}${carWheels(w, shade(c, -0.3), a)}${carBody(w, -25, c, edgeOf(c))}<path d="M${-w / 2 - 1} -25Q0 -31 ${w / 2 + 1} -25Z" fill="${shade(c, -0.35)}"/>${snowCap(-w / 2, w / 2, -27.6)}
<rect x="${-w / 2}" y="-14" width="${w}" height="1.6" fill="${a}"/>${[-12.6, -4.2, 4.2].map((x) => `<rect x="${x - 1}" y="-23" width="10.4" height="7" rx="1" fill="${a}" class="halo"/><rect x="${x}" y="-22" width="8.4" height="5" rx=".8" fill="${tint(a, 0.55)}" stroke="${shade(a, -0.4)}" stroke-width=".4"/>`).join('')}
<circle cx="-7.6" cy="-18.6" r="1.4" fill="${shade(a, -0.55)}" opacity=".6"/><path d="M-9.6 -17Q-7.6 -19.6 -5.6 -17Z" fill="${shade(a, -0.55)}" opacity=".6"/>`;
      return train([
        {
          w: 44,
          art: `<path d="M22 -17L52 -26V-8Z" fill="#fff6c8" opacity=".25" class="halo"/>${engine({ body: c, trim: a, wheels: engineWheels(shade(c, -0.3), a), top: `${snowCap(-21, -5, -34.6)}${snowCap(-4, 17, -22)}` })}`,
        },
        { w: 36, art: coach(36) },
        { w: 36, art: coach(36) },
      ]);
    },
  },
  {
    id: 'gingertrain', name: 'Gingerbread Train', color: '#c06a35', accent: '#ff6fa8', accentName: 'Gumdrops',
    draw: (c, a) => {
      const drops = [a, '#3ddc84', '#ffc93c', '#4da3ff'];
      const hopper = (w, seed) => `${chassis(-w / 2, w / 2, shade(c, -0.4))}${mint(-w / 2 + 6, 3.6, a)}${mint(w / 2 - 6, 3.6, a)}
${[-9, -3, 3, 9, -6, 0, 6].map((x, i) => gumdrop(x, i < 4 ? -19 : -22.4, drops[(i + seed) % 4], 3)).join('')}
<path d="M${-w / 2} -19H${w / 2}L${w / 2 - 2} -9.6H${-w / 2 + 2}Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>${icing(`M${-w / 2 + 1} -17.6H${w / 2 - 1}M${-w / 2 + 2.6} -11.2H${w / 2 - 2.6}`)}
${[-8, 0, 8].map((x) => `<circle cx="${x}" cy="-14.4" r="1.3" fill="${drops[(x / 8 + 4 + seed) % 4]}"/>`).join('')}`;
      return train([
        {
          w: 44,
          art: engine({
            body: c, trim: a, wheels: `${mint(-15, 3.6, a)}${mint(-8, 5.4, a)}${mint(3, 5.4, a)}${mint(15, 3.4, a)}<path d="M-8 -5.4H3" stroke="${SNOW}" stroke-width="1.3" stroke-linecap="round"/>`,
            stack: `<path d="M10 -21V-28H13.6V-21Z" fill="${shade(c, -0.25)}"/>${gumdrop(11.8, -28, a, 3.4)}`,
            top: `${icing('M-4 -20.4Q6 -18.4 17 -20.4M-20 -31Q-13 -29 -6 -31M-20.4 -11.6H-5.6')}${[-19, -7].map((x) => `<circle cx="${x}" cy="-12.8" r="1.1" fill="${a}"/>`).join('')}<path d="M-23 -34.6Q-21 -32 -19 -34.6Q-17 -32 -15 -34.6Q-13 -32 -11 -34.6Q-9 -32 -7 -34.6Q-5 -32 -3 -34.6" stroke="${SNOW}" stroke-width="1.2" fill="none"/>`,
          }),
        },
        { w: 30, art: hopper(30, 0) },
        { w: 30, art: hopper(30, 2) },
      ]);
    },
  },
  {
    id: 'northfreight', name: 'North Pole Freight', color: '#2e9e55', accent: '#d62839', accentName: 'Trim & presents',
    draw: (c, a) => {
      const flat = (w, load) => `${chassis(-w / 2, w / 2)}${carWheels(w, shade(c, -0.2), GOLD)}<rect x="${-w / 2}" y="-13" width="${w}" height="3.6" rx=".8" fill="#8a5a36" stroke="#5c3a20" stroke-width=".5"/>${load}`;
      const tree = `<rect x="-2" y="-17" width="4" height="4" fill="#6b4226"/><path d="M0 -40L9 -26H5L11 -17H-11L-5 -26H-9Z" fill="#1f6a3a" stroke="#174d2b" stroke-width=".6"/>
<path d="M-6 -22Q0 -19 7 -23M-4 -30Q1 -28 5 -31" stroke="${GOLD}" stroke-width=".8" fill="none"/>${[[-5, -21.6, 0], [3, -20.6, 1], [-2, -27, 2], [4, -29.4, 3], [-7, -19, 4], [8, -19.6, 5]].map(([x, y, i]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="${RAINBOW[i]}" class="glow" style="animation-delay:-${(i * 0.4).toFixed(1)}s"/><circle cx="${x}" cy="${y}" r=".8" fill="${RAINBOW[i]}"/>`).join('')}
<circle cy="-40.6" r="5" fill="#ffcf7a" class="halo"/><polygon transform="translate(0 -40.6)" points="${starPoints(3.2, 1.4)}" fill="${GOLD}"/>`;
      const gondola = `${chassis(-15, 15)}${carWheels(30, shade(c, -0.2), GOLD)}${present(-8, -17, 9, 8, a, GOLD)}${present(1.6, -17, 9, 11, '#4da3ff', SNOW)}${present(10, -17, 7, 6, GOLD, a)}${present(-4, -25, 7, 5.6, SNOW, a)}
${carBody(30, -17.4, a, edgeOf(a))}${[-10, -5, 0, 5, 10].map((x) => `<path d="M${x} -17.4V-9.6" stroke="${edgeOf(a)}" stroke-width=".5"/>`).join('')}<rect x="-15" y="-17.4" width="30" height="1.4" fill="#fff" opacity=".25"/>`;
      const box = `${chassis(-16, 16)}${carWheels(32, shade(c, -0.2), GOLD)}${carBody(32, -28, c, edgeOf(c))}<rect x="-17" y="-30" width="34" height="2.6" rx="1" fill="${shade(c, -0.35)}"/>${snowCap(-16, 16, -30)}
<rect x="-6" y="-25" width="12" height="13" fill="${shade(c, -0.12)}" stroke="${edgeOf(c)}" stroke-width=".5"/><path d="M-6 -25L6 -12M6 -25L-6 -12" stroke="${edgeOf(c)}" stroke-width=".5"/>
<text x="-11" y="-17" text-anchor="middle" ${FONT} font-size="3.2" fill="${SNOW}">N</text><text x="11" y="-17" text-anchor="middle" ${FONT} font-size="3.2" fill="${SNOW}">P</text><rect x="-16" y="-12.6" width="32" height="1.4" fill="${a}"/>`;
      return train([
        { w: 44, art: engine({ body: c, trim: a, wheels: engineWheels(a) }) },
        { w: 32, art: box },
        { w: 30, art: gondola },
        { w: 28, art: flat(28, tree) },
      ], 3);
    },
  },
];

// ---------- catalog ----------

export const KIDSROOM_ITEMS = [
  ...PLUSHIES.map((it) => ({ ...it, cat: 'plushies' })),
  ...QUILTS.map((it) => ({ ...it, cat: 'bunkbedding', hit: QUILT_HIT })),
  ...TRAINS.map((it) => ({ ...it, cat: 'toytrains', hit: TRAIN_HIT })),
];
