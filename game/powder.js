// Powder room decorations: mirror trims, hand towels and lid covers sit at fixed spots (origin: the centre of
// the mirror, towel bar or toilet lid); vanity things and cozy extras stand on a surface (origin: bottom centre).
import { GOLD, MULTI, berryCluster, bowShape, bulbs, candleFlame, pathOf, pineRope, shade, snowflakeShape, standHit, starPoints, wreathBase } from './items.js';
import { LID, LID_ART, MIRROR, MIRROR_ART, TOWEL_BAR_ART, resample } from './scene.js';

export const POWDER_CATEGORIES = [
  { id: 'mirrortrims', scenes: ['powder'], layer: 'fixtures', slot: true, slotVerb: 'dresses up the mirror!', name: 'Mirror Trims', short: 'Mirror', icon: 'mirrorhat', iconView: '-60 -128 92 72', view: '-90 -128 180 222', previewArt: MIRROR_ART, tape: '#c9a227' },
  { id: 'towels', scenes: ['powder'], layer: 'fixtures', slot: true, slotVerb: 'hangs on the towel bar!', name: 'Hand Towels', short: 'Towels', icon: 'belttowel', view: '-46 -12 92 112', previewArt: TOWEL_BAR_ART, tape: '#d62839' },
  { id: 'lidcovers', scenes: ['powder'], layer: 'fixtures', slot: true, slotVerb: 'cozies up the lid!', name: 'Lid Covers', short: 'Lids', icon: 'santalid', view: '-42 -32 84 64', previewArt: LID_ART, tape: '#2e9e55' },
  { id: 'vanity', scenes: ['powder'], name: 'Vanity Things', short: 'Vanity', icon: 'santaduck', view: '-30 -50 60 54', tape: '#1a9c9c' },
  { id: 'bathextras', scenes: ['powder'], name: 'Cozy Extras', short: 'Extras', icon: 'rollsnowman', view: '-42 -82 84 88', tape: '#8e4bc4' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.6" fill="#000" opacity=".22"/>`;
const GLASS = '#e8f2f6';
const COAL = '#26262a';
const SKIN = '#f3c9a3';

// ---------- mirror trims ----------

/** Points 2 apart along the mirror frame between two angles (degrees clockwise from the right). */
function framePts(from, to, grow = 0) {
  const n = 60;
  return resample(
    Array.from({ length: n + 1 }, (_, i) => {
      const t = ((from + ((to - from) * i) / n) * Math.PI) / 180;
      return [Math.cos(t) * (MIRROR.rx + grow), Math.sin(t) * (MIRROR.ry + grow)];
    }),
    2,
  );
}
const MIRROR_HIT = `<ellipse rx="${MIRROR.rx + 12}" ry="${MIRROR.ry + 12}" fill="transparent"/>`;
const FRAME = `rx="${MIRROR.rx}" ry="${MIRROR.ry}" fill="none"`;

const MIRROR_TRIMS = [
  {
    id: 'mirrorhat', name: 'Santa Hat', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur',
    draw: (c, a) => `<g transform="translate(-16 -78) rotate(-14)"><path d="M-30 0C-26 -26 -6 -42 14 -38C32 -35 42 -20 43 -2C36 -14 28 -19 21 -17C27 -10 29 -5 30 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".9"/>
<path d="M-14 -8C-10 -22 0 -31 12 -32M21 -17C16 -20 10 -20 6 -16" stroke="${shade(c, -0.25)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<rect x="-35" y="-6" width="70" height="14" rx="7" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".8"/><circle cx="43" cy="2" r="7.5" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".8"/></g>`,
  },
  {
    id: 'pinecrown', name: 'Pine Crown', color: '#d62839', accent: '#d62839', accentName: 'Berries',
    draw: (c, a) => {
      const pts = framePts(190, 350, 2);
      return `${pineRope(pts)}${[0.12, 0.3, 0.7, 0.88].map((f) => pts[Math.round((pts.length - 1) * f)]).map(([x, y]) => berryCluster(x, y, a, 3)).join('')}
<g transform="translate(0 ${-MIRROR.ry - 2}) scale(1.5)">${bowShape(c)}</g>`;
    },
  },
  {
    id: 'mirrorlights', name: 'Fairy Light Frame', color: MULTI, multi: true,
    draw: (c) => {
      const pts = framePts(-90, 270);
      return `<path d="${pathOf(pts)}Z" fill="none" stroke="#1d3524" stroke-width="1.4"/>${bulbs(pts.slice(0, -4), c, 10)}`;
    },
  },
  {
    id: 'candyframe', name: 'Candy Cane Frame', color: '#d62839', accent: '#2e9e55', accentName: 'Bow',
    draw: (c, a) => `<ellipse ${FRAME} stroke="${edgeOf(c)}" stroke-width="12"/><ellipse ${FRAME} stroke="#fff" stroke-width="10"/><ellipse ${FRAME} stroke="${c}" stroke-width="10" stroke-dasharray="9 9"/>
<g transform="translate(0 ${MIRROR.ry - 2}) scale(1.35)">${bowShape(a)}</g>`,
  },
  {
    id: 'eucalyptus', name: 'Eucalyptus Swag', color: '#2e9e55', accent: '#f4f6fa', accentName: 'Berries',
    draw: (c, a) => {
      const leaf = shade(c, 0.35);
      const pts = framePts(125, 300, 1);
      const leaves = pts
        .filter((_, i) => i % 4 === 0)
        .map(([x, y], i) => {
          const s = i % 2 ? 1 : -1;
          const out = Math.atan2(y, x);
          const lx = r1(x + Math.cos(out) * 6 * s);
          const ly = r1(y + Math.sin(out) * 6 * s);
          return `<ellipse cx="${lx}" cy="${ly}" rx="7" ry="4.4" transform="rotate(${r1((out * 180) / Math.PI + 35)} ${lx} ${ly})" fill="${i % 3 ? leaf : shade(c, 0.15)}" stroke="${edgeOf(c)}" stroke-width=".5"/>`;
        })
        .join('');
      return `<path d="${pathOf(pts)}" fill="none" stroke="#5a4a32" stroke-width="2"/>${leaves}
${[0.2, 0.5, 0.8].map((f) => pts[Math.round((pts.length - 1) * f)]).map(([x, y]) => berryCluster(x, y, a, 2.8)).join('')}`;
    },
  },
  {
    id: 'frostmirror', name: 'Frosted Flakes', color: '#f4f6fa',
    draw: (c) => `<path d="M-47 32C-34 24 -28 40 -14 36C0 32 8 46 22 38C32 32 38 34 47 32C38 60 20 74 0 74C-20 74 -38 60 -47 32Z" fill="${c}" opacity=".6"/>
${[[-22, -34, 0.95], [20, -14, 0.75], [-14, 10, 0.55], [14, -50, 0.5], [24, 22, 0.5], [-4, 52, 0.8]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${snowflakeShape(c)}</g>`).join('')}`,
  },
].map((it) => ({ ...it, cat: 'mirrortrims', hit: MIRROR_HIT }));

// ---------- hand towels ----------

/** A towel folded over the bar: 52 wide, hanging to y 90. */
const towel = (c, body) => `<path d="M-23 0V95H27V0Z" fill="${shade(c, -0.22)}"/>
<path d="M-26 -3Q-26 -5 -24 -5H24Q26 -5 26 -3V90H-26Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>${body}
<path d="M-13 4V88M9 4V88" stroke="#000" stroke-width="1.4" opacity=".09"/><rect x="-26" y="-1" width="52" height="4" fill="#000" opacity=".1"/>`;
const TOWEL_HIT = '<rect x="-34" y="-10" width="68" height="112" fill="transparent"/>';

const TOWELS = [
  {
    id: 'belttowel', name: 'Santa Suit Towel', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur',
    draw: (c, a) => towel(c, `<rect x="-4.5" y="-5" width="9" height="84" fill="${a}"/><rect x="-26" y="78" width="52" height="12" fill="${a}"/>
<rect x="-26" y="38" width="52" height="12" fill="${COAL}"/><rect x="-9" y="35.5" width="18" height="17" rx="2" fill="none" stroke="${GOLD}" stroke-width="3.4"/><path d="M0 44H8" stroke="${GOLD}" stroke-width="2.4"/>`),
  },
  {
    id: 'treetowel', name: 'Tree Towel', color: '#f4f6fa', accent: '#2e9e55', accentName: 'Tree',
    draw: (c, a) => towel(c, `<rect x="-2.5" y="66" width="5" height="7" fill="#6b4226"/><path d="M0 24L10 40H5L14 53H8L17 67H-17L-8 53H-14L-5 40H-10Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".7"/>
<polygon transform="translate(0 23)" points="${starPoints(5, 2.2)}" fill="#e8b931"/>${[[-3, 40, '#d62839'], [4, 48, '#e8b931'], [-7, 58, '#4da3ff'], [6, 62, '#d62839']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="2" fill="${f}"/>`).join('')}
<path d="M-26 80H26" stroke="${a}" stroke-width="2.4"/>`),
  },
  {
    id: 'stripetowel', name: 'Striped Towel', color: '#f4f6fa', accent: '#8f1d2c', accentName: 'Stripes',
    draw: (c, a) => towel(c, `<g fill="${a}"><rect x="-26" y="52" width="52" height="3"/><rect x="-26" y="58" width="52" height="12"/><rect x="-26" y="73" width="52" height="3"/></g>
<path d="${Array.from({ length: 13 }, (_, i) => `M${-24 + i * 4} 90v6`).join('')}" stroke="${shade(c, -0.12)}" stroke-width="1.8" stroke-linecap="round"/>`),
  },
  {
    id: 'ginghamtowel', name: 'Gingham Towel', color: '#f4f6fa', accent: '#d62839', accentName: 'Check',
    draw: (c, a) => towel(c, `<g fill="${a}" opacity=".42">${[-22, -6, 10].map((x) => `<rect x="${x}" y="-5" width="8" height="95"/>`).join('')}${[3, 19, 35, 51, 67, 83].map((y) => `<rect x="-26" y="${y}" width="52" height="${Math.min(8, 90 - y)}"/>`).join('')}</g>`),
  },
  {
    id: 'flaketowel', name: 'Snowflake Towel', color: '#24407a', accent: '#f4f6fa', accentName: 'Snowflakes',
    draw: (c, a) => towel(c, `<g transform="translate(0 52)">${snowflakeShape(a)}</g><g transform="translate(-14 26) scale(.5)">${snowflakeShape(a)}</g><g transform="translate(15 24) scale(.4)">${snowflakeShape(a)}</g>
<path d="M-26 76H26M-26 80H26" stroke="${a}" stroke-width="1.6"/>`),
  },
].map((it) => ({ ...it, cat: 'towels', hit: TOWEL_HIT }));

// ---------- lid covers ----------

/** Artwork inside a circle of radius `LID.rx`, laid flat on the lid, with a fluffy edge in the trim color. */
const cover = (c, trim, body) => `<g transform="scale(1 ${(LID.ry / LID.rx).toFixed(2)})"><circle r="${LID.rx + 1}" fill="${c}"/>${body}
<circle r="${LID.rx + 1}" fill="none" stroke="${shade(trim, -0.15)}" stroke-width="5.4" stroke-dasharray=".1 5.6" stroke-linecap="round"/><circle r="${LID.rx + 1}" fill="none" stroke="${trim}" stroke-width="4.4" stroke-dasharray=".1 5.6" stroke-linecap="round"/></g>`;
const eyes = (y, dx = 8) => `<circle cx="${-dx}" cy="${y}" r="2.6" fill="${COAL}"/><circle cx="${dx}" cy="${y}" r="2.6" fill="${COAL}"/><circle cx="${-dx - 0.8}" cy="${y - 1}" r=".9" fill="#fff"/><circle cx="${dx - 0.8}" cy="${y - 1}" r=".9" fill="#fff"/>`;
const LID_HIT = `<ellipse rx="${LID.rx + 6}" ry="${LID.ry + 6}" fill="transparent"/>`;

const LID_COVERS = [
  {
    id: 'santalid', name: 'Santa Lid Cover', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur',
    draw: (c, a) => cover(c, a, `<circle cy="4" r="20" fill="${SKIN}"/><path d="M-21 2C-26 24 -10 32 0 32C10 32 26 24 21 2C16 14 8 10 0 13C-8 10 -16 14 -21 2Z" fill="#fff" stroke="#d9d4ca" stroke-width=".8"/>
<path d="M0 13C-4 9 -11 10 -13 15C-8 18 -3 17 0 13C3 17 8 18 13 15C11 10 4 9 0 13Z" fill="#fff" stroke="#d9d4ca" stroke-width=".8"/>
<rect x="-24" y="-16" width="48" height="10" rx="5" fill="${a}" stroke="${shade(a, -0.15)}" stroke-width=".7"/>${eyes(0)}<circle cy="7" r="3.4" fill="#e88a78"/><circle cx="14" cy="-24" r="5" fill="${a}"/>`),
  },
  {
    id: 'reindeerlid', name: 'Reindeer Lid Cover', color: '#c06a35', accent: '#d62839', accentName: 'Nose',
    draw: (c, a) => cover(shade(c, 0.55), '#f4f6fa', `<path d="M-9 -8C-12 -18 -20 -18 -23 -24M-14 -16L-10 -26M9 -8C12 -18 20 -18 23 -24M14 -16L10 -26" stroke="#5a3a24" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<ellipse cx="-19" cy="-4" rx="7" ry="4" transform="rotate(20 -19 -4)" fill="${c}"/><ellipse cx="19" cy="-4" rx="7" ry="4" transform="rotate(-20 19 -4)" fill="${c}"/>
<path d="M0 -12C15 -12 17 2 14 12C12 24 6 27 0 27C-6 27 -12 24 -14 12C-17 2 -15 -12 0 -12Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cy="18" rx="10.5" ry="8" fill="${shade(c, 0.4)}"/>${eyes(0, 7)}
<circle cy="14" r="5.4" fill="${a}"/><circle cx="-1.8" cy="12" r="1.6" fill="#fff" opacity=".7"/>`),
  },
  {
    id: 'snowmanlid', name: 'Snowman Lid Cover', color: '#8fd6f5', accent: '#d62839', accentName: 'Hat band',
    draw: (c, a) => cover(c, '#f4f6fa', `<circle cy="7" r="21" fill="#fff" stroke="#cfdbe2" stroke-width=".8"/><path d="M-20 -10H20V-14H12V-28H-12V-14H-20Z" fill="${COAL}"/><rect x="-12" y="-19" width="24" height="5" fill="${a}"/>
${eyes(2)}<path d="M-1 6L17 10L-1 12Z" fill="#f08a24"/>${[[-10, 15], [-5, 19], [1, 20.5], [7, 19]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${COAL}"/>`).join('')}`),
  },
  {
    id: 'mintlid', name: 'Peppermint Lid Cover', color: '#d62839',
    draw: (c) => cover('#fdfaf4', '#f4f6fa', Array.from({ length: 6 }, (_, i) => `<path transform="rotate(${i * 60})" d="M0 0C8 -8 8 -22 0 -33A33 33 0 0 1 16.5 -28.6C20 -18 12 -7 0 0Z" fill="${c}"/>`).join('')),
  },
  {
    id: 'wreathlid', name: 'Wreath Lid Cover', color: '#f4f6fa', accent: '#d62839', accentName: 'Bow',
    draw: (c, a) => cover(c, c, `<g transform="scale(.5)">${wreathBase()}</g>${[[-19, -6], [-10, -17], [10, -17], [19, -6]].map(([x, y]) => berryCluster(x, y, a, 1.8)).join('')}<g transform="translate(0 18) scale(.8)">${bowShape(a)}</g>`),
  },
].map((it) => ({ ...it, cat: 'lidcovers', hit: LID_HIT }));

// ---------- vanity things ----------

const HOLLY = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-4" rx="4.6" ry="2.3" transform="rotate(20 -4 0)" fill="#2a7d3e"/><ellipse cx="4" rx="4.6" ry="2.3" transform="rotate(-20 4 0)" fill="#2a7d3e"/>${berryCluster(0, 0.5, '#d62839', 1.6)}</g>`;

const VANITY = [
  {
    id: 'santaduck', name: 'Santa Duck', color: '#e8b931', accent: '#d62839', accentName: 'Hat', hit: standHit(38, 40),
    draw: (c, a) => `${SHADOW(16)}<path d="M-17 -13C-20 -17 -21 -20 -20 -22C-13 -18 -7 -17 0 -17C10 -18 17 -14 16 -8C15 -2 8 0 -1 0C-11 0 -17 -5 -17 -13Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="M-10 -11C-6 -5 3 -5 6 -11C1 -13 -5 -13 -10 -11Z" fill="${shade(c, -0.12)}"/><path d="M15 -23C21 -25 24 -22 23 -20C21 -18 17 -18 14 -19Z" fill="#f08a24"/>
<circle cx="8" cy="-23" r="8.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><circle cx="11" cy="-24" r="1.5" fill="${COAL}"/><circle cx="10.6" cy="-24.6" r=".5" fill="#fff"/>
<path d="M0 -29C1 -39 8 -42 13 -39C6 -38 14 -34 15 -30Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><rect x="-2" y="-31.5" width="19" height="4.4" rx="2.2" fill="#fff" stroke="#d9d4ca" stroke-width=".5"/><circle cx="14" cy="-39" r="2.6" fill="#fff" stroke="#d9d4ca" stroke-width=".5"/>`,
  },
  {
    id: 'soappump', name: 'Holly Soap Pump', color: '#2e9e55', accent: '#e8b931', accentName: 'Pump', hit: standHit(26, 44),
    draw: (c, a) => `${SHADOW(12)}<path d="M0 -30V-40M0 -40H-11V-36.5" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-4.5" y="-32" width="9" height="5" rx="1.2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>
<path d="M-11 0V-19C-11 -25 -6 -25 -5 -28H5C6 -25 11 -25 11 -19V0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><rect x="-8.5" y="-17" width="17" height="12" rx="2" fill="#fff8ec"/>${HOLLY(0, -11)}<rect x="-9" y="-22" width="2" height="19" rx="1" fill="#fff" opacity=".35"/>`,
  },
  {
    id: 'soapdish', name: 'Christmas Soaps', color: '#f4f6fa', accent: '#2e9e55', accentName: 'Tree soap', hit: standHit(42, 20),
    draw: (c, a) => `${SHADOW(19)}<path d="M-8 -4L0 -20L8 -4Z" transform="translate(-9 0)" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".7"/><path d="M-13 -9L-7 -10" stroke="#fff" stroke-width="1.4" opacity=".6"/>
<polygon transform="translate(8 -11)" points="${starPoints(8.5, 4)}" fill="#e8b931" stroke="#a8841c" stroke-width=".7"/><circle cx="0" cy="-7" r="4.4" fill="#f2b8c6" stroke="#c98a9a" stroke-width=".6"/>
<path d="M-20 -6H20C19 -1 14 0 9 0H-9C-14 0 -19 -1 -20 -6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>`,
  },
  {
    id: 'scentcandle', name: 'Scented Candle', color: '#8f1d2c', accent: '#f4f6fa', accentName: 'Label', hit: standHit(28, 34),
    draw: (c, a) => `${SHADOW(13)}<rect x="-12" y="-25" width="24" height="25" rx="3" fill="${GLASS}" opacity=".6" stroke="#c9d6dc" stroke-width=".7"/><rect x="-10.5" y="-19" width="21" height="17.5" rx="2" fill="${c}"/><ellipse cy="-19" rx="10.5" ry="2" fill="${shade(c, 0.25)}"/>
<path d="M0 -19V-23" stroke="#333" stroke-width="1"/>${candleFlame(0, -22, 2)}<rect x="-7.5" y="-14.5" width="15" height="9.5" rx="1" fill="${a}"/><polygon transform="translate(0 -9.7)" points="${starPoints(3.6, 1.6)}" fill="${GOLD}"/>`,
  },
  {
    id: 'diffuser', name: 'Reed Diffuser', color: '#c06a35', accent: '#d62839', accentName: 'Ribbon', hit: standHit(30, 46),
    draw: (c, a) => `${SHADOW(12)}<path d="M-1 -18L-11 -45M0 -18L-4 -48M1 -18L4 -47M2 -18L12 -44" stroke="#b08a5a" stroke-width="1.5" stroke-linecap="round"/>
<path d="M-12 0V-12C-12 -18 -5 -18 -4.5 -21V-25H4.5V-21C5 -18 12 -18 12 -12V0Z" fill="${GLASS}" opacity=".65" stroke="#c9d6dc" stroke-width=".8"/><path d="M-10.8 -1.2V-10H10.8V-1.2Z" fill="${c}" opacity=".75"/>
<path d="M-4.6 -21.5H4.6" stroke="${a}" stroke-width="2.2"/><g transform="translate(0 -20) scale(.5)">${bowShape(a)}</g>`,
  },
  {
    id: 'perfume', name: 'Perfume Atomizer', color: '#ff6fa8', accent: '#e8b931', accentName: 'Trim', hit: standHit(38, 32),
    draw: (c, a) => `${SHADOW(13)}<path d="M4 -28C12 -34 16 -26 18 -22" stroke="${a}" stroke-width="1.8" fill="none"/><ellipse cx="19" cy="-17" rx="4.6" ry="6" fill="${shade(c, -0.15)}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M19 -11v5M17.5 -11l-1 5M20.5 -11l1 5" stroke="${a}" stroke-width="1"/>
<path d="M0 0H-7L-13 -9L-7 -20H7L13 -9L7 0Z" fill="${c}" opacity=".85" stroke="${edgeOf(c)}" stroke-width=".7"/><path d="M-7 -20L0 -9L7 -20M-13 -9H13M-7 0L0 -9L7 0" stroke="#fff" stroke-width=".8" opacity=".6" fill="none"/>
<rect x="-4" y="-25" width="8" height="5" fill="${a}"/><rect x="-6" y="-31" width="11" height="6" rx="2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>`,
  },
  {
    id: 'cottonjar', name: 'Snowball Jar', color: '#8fd6f5', accent: '#d62839', accentName: 'Ribbon', hit: standHit(30, 42),
    draw: (c, a) => `${SHADOW(14)}${[[-6, -6], [4, -5], [-1, -12], [8, -12], [-8, -14], [2, -19], [-6, -21], [8, -20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#d5dfe4" stroke-width=".5"/>`).join('')}
<rect x="-14" y="-28" width="28" height="28" rx="4" fill="${GLASS}" opacity=".35"/><rect x="-14" y="-28" width="28" height="28" rx="4" fill="none" stroke="#c9d6dc" stroke-width=".9"/><rect x="-11" y="-24" width="2.4" height="20" rx="1" fill="#fff" opacity=".7"/>
<path d="M-14 -25H14" stroke="${a}" stroke-width="2.4"/><g transform="translate(0 -24) scale(.42)">${bowShape(a)}</g><path d="M-14 -29C-12 -36 12 -36 14 -29Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><circle cy="-37" r="3" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>`,
  },
  {
    id: 'tissuebox', name: 'Sweater Tissue Box', color: '#24407a', accent: '#f4f6fa', accentName: 'Knit', hit: standHit(40, 38),
    draw: (c, a) => `${SHADOW(19)}<path d="M-9 -23C-12 -31 -5 -31 -4 -39C1 -34 5 -39 8 -36C7 -31 12 -29 9 -23Z" fill="#fff" stroke="#d5dfe4" stroke-width=".7"/><rect x="-18" y="-24" width="36" height="24" rx="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/><ellipse cy="-23" rx="11" ry="1.8" fill="${shade(c, -0.4)}"/>
<path d="M-17 -17${'l3 -3l3 3'.repeat(5)}l3 -3M-17 -3${'l3 -3l3 3'.repeat(5)}l3 -3" stroke="${a}" stroke-width="1.4" fill="none"/>${[-11, 0, 11].map((x) => `<path d="M${x} -14v6M${x - 3} -11h6M${x - 2} -13l4 4M${x + 2} -13l-4 4" stroke="${a}" stroke-width="1"/>`).join('')}`,
  },
].map((it) => ({ ...it, cat: 'vanity' }));

// ---------- cozy extras ----------

/** An upright paper roll, bottom centre at (x, y). */
const roll = (x, y, w = 26, h = 20) => `<g transform="translate(${x} ${y})"><path d="M${-w / 2} ${-h}V-2Q0 4 ${w / 2} -2V${-h}Z" fill="#fbf8f1" stroke="#cfc8b8" stroke-width=".7"/><ellipse cy="${-h}" rx="${w / 2}" ry="3.6" fill="#fff" stroke="#cfc8b8" stroke-width=".7"/><ellipse cy="${-h}" rx="${r1(w * 0.18)}" ry="1.4" fill="#b59a74"/></g>`;

const EXTRAS = [
  {
    id: 'rollsnowman', name: 'Paper Roll Snowman', color: '#d62839', accent: '#24407a', accentName: 'Hat', hit: standHit(38, 76),
    draw: (c, a) => `${SHADOW(19)}${roll(0, 0, 36, 22)}${roll(0, -21, 31, 19)}${roll(0, -40, 26, 17)}
${[-12, -28].map((y) => `<circle cy="${y}" r="1.9" fill="${COAL}"/>`).join('')}<path d="M-15 -42Q0 -36 15 -42V-37Q0 -31 -15 -37Z" fill="${c}"/><path d="M6 -37L13 -38L14 -22L7 -21Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<circle cx="-5" cy="-50" r="1.6" fill="${COAL}"/><circle cx="5" cy="-50" r="1.6" fill="${COAL}"/><path d="M0 -48.5L11 -46L0 -45Z" fill="#f08a24"/>
<ellipse cy="-57" rx="17" ry="3.6" fill="${a}"/><path d="M-10 -57V-73Q0 -76 10 -73V-57Q0 -54 -10 -57Z" fill="${a}"/><path d="M-10 -61Q0 -58 10 -61V-57.5Q0 -54.5 -10 -57.5Z" fill="${c}"/>`,
  },
  {
    id: 'giftrolls', name: 'Ribboned Rolls', color: '#d62839', hit: standHit(62, 44),
    draw: (c) => {
      const tied = (x, y) => `${roll(x, y, 28, 20)}<path d="M${x - 14} ${y - 13}Q${x} ${y - 7} ${x + 14} ${y - 13}V${y - 8}Q${x} ${y - 2} ${x - 14} ${y - 8}Z" fill="${c}"/><g transform="translate(${x} ${y - 8}) scale(.6)">${bowShape(c)}</g>`;
      return `${SHADOW(31)}${tied(-15, 0)}${tied(15, 0)}${tied(0, -20)}${HOLLY(0, -42, 1.4)}`;
    },
  },
  {
    id: 'towelbasket', name: 'Towel Basket', color: '#d62839', accent: '#f4f6fa', accentName: 'Second towel', hit: standHit(66, 48),
    draw: (c, a) => {
      const rolled = (x, y, col) => `<circle cx="${x}" cy="${y}" r="10" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".8"/><path d="M${x} ${y}a2.5 2.5 0 0 1 4 2a5 5 0 0 1 -9 0a7 7 0 0 1 12 -4" fill="none" stroke="${edgeOf(col)}" stroke-width="1"/>`;
      return `${SHADOW(32)}${rolled(-10, -40, c)}${rolled(10, -40, a)}${rolled(-20, -29, a)}${rolled(0, -29, c)}${rolled(20, -29, a)}
<path d="M-32 -26H32L27 0H-27Z" fill="#b98a54" stroke="#7a5130" stroke-width=".9"/><path d="M-30 -19H30M-29 -12H29M-28 -5H28" stroke="#8a5f36" stroke-width="2.4" stroke-dasharray="6 3"/>
<rect x="-34" y="-29" width="68" height="6" rx="3" fill="#cfa06a" stroke="#7a5130" stroke-width=".8"/><g transform="translate(0 -20) scale(.8)">${bowShape(c)}</g>`;
    },
  },
  {
    id: 'tuftstool', name: 'Velvet Stool', color: '#8f1d2c', accent: '#e8b931', accentName: 'Legs', hit: standHit(62, 44),
    draw: (c, a) => `${SHADOW(28)}<path d="M-22 -20L-25 0M22 -20L25 0M-8 -20L-9 -2M8 -20L9 -2" stroke="${a}" stroke-width="3.2" stroke-linecap="round"/>
<path d="M-29 -20V-34C-29 -44 29 -44 29 -34V-20C20 -15 -20 -15 -29 -20Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><ellipse cy="-36" rx="28" ry="6.4" fill="${shade(c, 0.14)}"/>
${[-14, 0, 14].map((x) => `<circle cx="${x}" cy="-36" r="1.4" fill="${edgeOf(c)}"/>`).join('')}<path d="M-19 -29V-18M-7 -28V-17M7 -28V-17M19 -29V-18" stroke="${shade(c, -0.25)}" stroke-width="1.2"/>
<path d="M-29 -21C-20 -16 20 -16 29 -21" stroke="${a}" stroke-width="2.4" fill="none" stroke-dasharray="1.5 2"/>`,
  },
  {
    id: 'pottedfir', name: 'Little Potted Fir', color: '#f4f6fa', accent: '#d62839', accentName: 'Baubles', hit: standHit(48, 76),
    draw: (c, a) => `${SHADOW(16)}<rect x="-2.5" y="-24" width="5" height="10" fill="#6b4226"/>
${[[-24, 24, 24], [-38, 19, 22], [-52, 14, 22]].map(([y, w, h], i) => `<path d="M0 ${y - h}L${w} ${y}Q${r1(w / 2)} ${y + 5} 0 ${y}Q${r1(-w / 2)} ${y + 5} ${-w} ${y}Z" fill="${['#1f6e3a', '#278146', '#2e8b4a'][i]}"/>`).join('')}
${[[-12, -28], [2, -30], [14, -27], [-7, -42], [8, -43], [0, -56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${a}"/><circle cx="${x - 0.9}" cy="${y - 0.9}" r=".9" fill="#fff" opacity=".7"/>`).join('')}
<polygon transform="translate(0 -74)" points="${starPoints(6, 2.6)}" fill="#e8b931" stroke="#a8841c" stroke-width=".5"/>
<path d="M-13 0L-15 -15H15L13 0Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8"/><rect x="-17" y="-18" width="34" height="6" rx="2" fill="${shade(c, 0.1)}" stroke="${shade(c, -0.3)}" stroke-width=".8"/>`,
  },
].map((it) => ({ ...it, cat: 'bathextras' }));

export const POWDER_ITEMS = [...MIRROR_TRIMS, ...TOWELS, ...LID_COVERS, ...VANITY, ...EXTRAS];
