// Room styling: wallpaper, floor, rugs, curtains, window decorations and chandeliers, and how each is drawn;
// out front, the house's siding and its front door.
import { COLORS, GOLD, MULTI, bowShape, bulbs, candleFlame, shade, snowflakeShape, starPoints, wreathBase } from './items.js';
import { CHANDELIERS, CHANDELIER_ARMS, PORCH, RUG_SPOTS, SCENES, VIEW_W, WINDOWS, resample } from './scene.js';

const INDOOR = SCENES.filter((s) => !s.outdoor).map((s) => s.id);
const OUTDOOR = SCENES.filter((s) => s.outdoor).map((s) => s.id);
const W = Math.max(...SCENES.filter((s) => !s.outdoor).map((s) => s.x)) + VIEW_W; // the walls and floors end with the house
const WALL_H = 470;
const FLOOR_Y = 470;
const FLOOR_H = 150;
const r1 = (n) => Math.round(n * 10) / 10;
/** Window decorations accept the multicolor swatch; shapes that need one solid color fall back. */
const solid = (c, fallback) => (c === MULTI ? fallback : c);

export const WALL_COLORS = [
  { name: 'Spruce', hex: '#1f4442' },
  { name: 'Forest', hex: '#2f5a35' },
  { name: 'Sage', hex: '#6f8f73' },
  { name: 'Navy', hex: '#1f2f52' },
  { name: 'Plum', hex: '#43284a' },
  { name: 'Burgundy', hex: '#5c1f2c' },
  { name: 'Brick', hex: '#a33a2f' },
  { name: 'Blush', hex: '#d9a7a3' },
  { name: 'Gold', hex: '#c9a14a' },
  { name: 'Cream', hex: '#e8dcc4' },
  { name: 'Snow', hex: '#f2efe8' },
  { name: 'Charcoal', hex: '#2c3034' },
];

export const FLOOR_COLORS = [
  { name: 'Walnut', hex: '#7a5136' },
  { name: 'Oak', hex: '#a0703f' },
  { name: 'Cherry', hex: '#8a3f2a' },
  { name: 'Maple', hex: '#d1ab72' },
  { name: 'Ash', hex: '#9c958a' },
  { name: 'Whitewash', hex: '#d8cfbf' },
  { name: 'Slate', hex: '#4b525b' },
  { name: 'Ebony', hex: '#2b2522' },
  { name: 'Burgundy', hex: '#6b2230' },
  { name: 'Moss', hex: '#4f6b3a' },
  { name: 'Navy', hex: '#22314f' },
  { name: 'Cream', hex: '#e3d6bd' },
];

export const DOOR_COLORS = [
  { name: 'Holly', hex: '#1f5a3a' },
  { name: 'Red', hex: '#b3202e' },
  { name: 'Cranberry', hex: '#7a1c28' },
  { name: 'Navy', hex: '#1f2f52' },
  { name: 'Teal', hex: '#1a6f73' },
  { name: 'Sage', hex: '#7d9a7e' },
  { name: 'Plum', hex: '#4a2a4c' },
  { name: 'Mustard', hex: '#d8a531' },
  { name: 'Walnut', hex: '#6b4226' },
  { name: 'Black', hex: '#24262b' },
  { name: 'White', hex: '#f2efe8' },
  { name: 'Brass', hex: '#d8b74a' },
  { name: 'Silver', hex: '#b8c2cc' },
];

export const SIDING_COLORS = [
  { name: 'Brick', hex: '#9c3b32' },
  { name: 'Barn Red', hex: '#6e2620' },
  { name: 'Cedar', hex: '#a0673f' },
  { name: 'Butter', hex: '#e9d18e' },
  { name: 'Cream', hex: '#e8dcc4' },
  { name: 'Snow', hex: '#f2efe8' },
  { name: 'Sage', hex: '#8fa58a' },
  { name: 'Forest', hex: '#2f4f3a' },
  { name: 'Slate Blue', hex: '#5b7189' },
  { name: 'Navy', hex: '#26354f' },
  { name: 'Taupe', hex: '#a39382' },
  { name: 'Charcoal', hex: '#3d4248' },
];

// ---------- surfaces (walls and floors) ----------

const patternDef = (id, p, x, y) =>
  `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${x}" y="${y}" width="${p.w}" height="${p.h}">${p.body}</pattern>`;

/** A filled rectangle with an optional repeating pattern and extra artwork. */
export function surface(opt, c, a, id, x, y, w, h) {
  const p = opt.pattern?.(c, a);
  return `${p ? `<defs>${patternDef(id, p, x, y)}</defs>` : ''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>${
    p ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>` : ''
  }${opt.extra?.(c, a, x, y, w, h) ?? ''}`;
}

const flakeMark = (x, y, r) =>
  [0, 60, 120]
    .map((d) => {
      const dx = Math.cos((d * Math.PI) / 180) * r;
      const dy = Math.sin((d * Math.PI) / 180) * r;
      return `<path d="M${r1(x - dx)} ${r1(y - dy)}L${r1(x + dx)} ${r1(y + dy)}"/>`;
    })
    .join('');

const DAMASK = `<path d="M0 -14 C6 -8 10 -2 0 10 C-10 -2 -6 -8 0 -14Z M0 10 C3 14 6 16 0 22 C-6 16 -3 14 0 10Z"/><path d="M-6 -1 C-14 -6 -16 6 -8 4 M6 -1 C14 -6 16 6 8 4" fill="none" stroke-width="1.6"/>`;

const WALLPAPERS = [
  { id: 'stripes', name: 'Stripes', pattern: (c, a) => ({ w: 40, h: 40, body: `<rect width="20" height="40" fill="${a}" opacity=".07"/>` }) },
  { id: 'plain', name: 'Painted', accent: false },
  {
    id: 'damask', name: 'Damask',
    pattern: (c, a) => ({
      w: 60, h: 80,
      body: `<g fill="${a}" stroke="${a}" opacity=".2">${[[30, 22], [0, 62], [60, 62]].map(([x, y]) => `<g transform="translate(${x} ${y})">${DAMASK}</g>`).join('')}</g>`,
    }),
  },
  {
    id: 'snowflakes', name: 'Snowflakes',
    pattern: (c, a) => ({ w: 70, h: 70, body: `<g stroke="${a}" stroke-width="1.4" stroke-linecap="round" opacity=".35">${flakeMark(18, 18, 7)}${flakeMark(52, 52, 5)}</g>` }),
  },
  {
    id: 'plaid', name: 'Plaid',
    pattern: (c, a) => ({
      w: 48, h: 48,
      body: `<rect width="48" height="12" fill="${a}" opacity=".14"/><rect width="12" height="48" fill="${a}" opacity=".14"/>
<rect y="30" width="48" height="2" fill="${a}" opacity=".3"/><rect x="30" width="2" height="48" fill="${a}" opacity=".3"/>`,
    }),
  },
  {
    id: 'wainscot', name: 'Wainscoting', accentName: 'Panels',
    extra: (c, a, x, y, w, h) => {
      const rail = y + h * 0.64;
      const ph = y + h - rail;
      let panels = '';
      for (let px = x + 14; px < x + w; px += 64) panels += `<rect x="${px}" y="${r1(rail + ph * 0.12)}" width="46" height="${r1(ph * 0.72)}" rx="2" fill="${shade(a, 0.05)}" stroke="${shade(a, -0.2)}" stroke-width="2"/>`;
      return `<rect x="${x}" y="${r1(rail)}" width="${w}" height="${r1(ph)}" fill="${a}"/>${panels}
<rect x="${x}" y="${r1(rail - 4)}" width="${w}" height="6" fill="${shade(a, -0.12)}"/><rect x="${x}" y="${r1(rail - 4)}" width="${w}" height="1.5" fill="${shade(a, 0.3)}"/>`;
    },
  },
];

const FLOORS = [
  {
    id: 'planks', name: 'Planks', accent: false,
    pattern: (c) => ({ w: 180, h: 80, body: `<g stroke="${shade(c, -0.42)}" stroke-width="2"><path d="M0 1H180M0 41H180M60 0V40M150 40V80"/></g>` }),
  },
  {
    id: 'parquet', name: 'Parquet', accent: false,
    pattern: (c) => ({
      w: 32, h: 32,
      body: `<g fill="${shade(c, 0.08)}" stroke="${shade(c, -0.35)}" stroke-width="1"><rect width="16" height="8"/><rect y="8" width="16" height="8"/><rect x="16" y="16" width="16" height="8"/><rect x="16" y="24" width="16" height="8"/></g>
<g fill="none" stroke="${shade(c, -0.35)}" stroke-width="1"><rect x="16" width="8" height="16"/><rect x="24" width="8" height="16"/><rect y="16" width="8" height="16"/><rect x="8" y="16" width="8" height="16"/></g>`,
    }),
  },
  { id: 'checker', name: 'Checkerboard', pattern: (c, a) => ({ w: 40, h: 40, body: `<rect width="20" height="20" fill="${a}"/><rect x="20" y="20" width="20" height="20" fill="${a}"/>` }) },
  {
    id: 'stone', name: 'Stone Tiles', accentName: 'Grout',
    pattern: (c, a) => ({
      w: 60, h: 34,
      body: `<rect x="4" y="3" width="20" height="10" rx="4" fill="${shade(c, 0.08)}" opacity=".6"/><rect x="36" y="20" width="16" height="9" rx="4" fill="${shade(c, -0.1)}" opacity=".5"/>
<path d="M0 1H60M0 18H60M1 1V18M31 18V34" stroke="${a}" stroke-width="2"/>`,
    }),
  },
  {
    id: 'rustic', name: 'Rustic Boards', accent: false,
    pattern: (c) => ({
      w: 220, h: 50,
      body: `<g stroke="${shade(c, -0.45)}" stroke-width="2.4"><path d="M0 1H220M0 26H220M140 0V25M60 25V50"/></g>
<g fill="${shade(c, -0.3)}"><ellipse cx="40" cy="13" rx="4" ry="2"/><ellipse cx="180" cy="38" rx="3" ry="1.6"/></g>
<path d="M10 9H90M100 34H200" stroke="${shade(c, -0.15)}" stroke-width="1"/>`,
    }),
  },
  {
    id: 'carpet', name: 'Carpet', accent: false,
    pattern: (c) => ({ w: 6, h: 6, body: `<circle cx="1.5" cy="1.5" r=".9" fill="${shade(c, -0.18)}" opacity=".6"/><circle cx="4.5" cy="4.5" r=".9" fill="${shade(c, 0.15)}" opacity=".5"/>` }),
  },
];

// ---------- rugs (drawn around a centre point) ----------

function fluffyEllipse(rx, ry, bumps, amp) {
  const pts = Array.from({ length: 72 }, (_, i) => {
    const t = (i / 72) * Math.PI * 2;
    const k = 1 + amp * Math.sin(t * bumps);
    return `${r1(Math.cos(t) * rx * k)} ${r1(Math.sin(t) * ry * k)}`;
  });
  return `M${pts.join('L')}Z`;
}

const RUGS = [
  { id: 'none', name: 'None', accent: false, draw: () => '' },
  {
    id: 'oval', name: 'Oval',
    draw: (c, a) => `<ellipse rx="150" ry="34" fill="${c}"/><ellipse rx="138" ry="27" fill="none" stroke="${a}" stroke-width="2.5" stroke-dasharray="6 4"/>`,
  },
  {
    id: 'round', name: 'Round',
    draw: (c, a) => `<ellipse rx="120" ry="30" fill="${c}"/><ellipse rx="100" ry="24" fill="none" stroke="${a}" stroke-width="3"/>
<ellipse rx="70" ry="17" fill="${shade(c, 0.15)}"/><ellipse rx="30" ry="8" fill="${a}" opacity=".85"/>`,
  },
  {
    id: 'persian', name: 'Persian',
    draw: (c, a) => `<path d="M-136 30 L136 30 L114 -28 L-114 -28Z" fill="${c}"/>
<path d="M-122 24 L122 24 L104 -22 L-104 -22Z" fill="none" stroke="${a}" stroke-width="3"/>
<path d="M-108 18 L108 18 L94 -16 L-94 -16Z" fill="${shade(c, -0.18)}"/>
<path d="M0 -12 L34 1 L0 14 L-34 1Z" fill="${a}"/><path d="M0 -6 L16 1 L0 8 L-16 1Z" fill="${c}"/>
${[-70, 70].map((x) => `<path d="M${x} -6 L${x + 10} 1 L${x} 8 L${x - 10} 1Z" fill="${a}" opacity=".8"/>`).join('')}
<path d="${Array.from({ length: 28 }, (_, i) => `M${-130 + i * 9.6} 30v5`).join('')}" stroke="#f4efe2" stroke-width="1.4"/>`,
  },
  {
    id: 'braided', name: 'Braided',
    draw: (c, a) => `<ellipse rx="140" ry="32" fill="${shade(c, -0.2)}"/>${[0, 1, 2, 3, 4, 5]
      .map((k) => `<ellipse rx="${134 - k * 22}" ry="${r1(29 - k * 4.8)}" fill="none" stroke="${[c, a, shade(c, -0.25)][k % 3]}" stroke-width="7" stroke-dasharray="5 2"/>`)
      .join('')}`,
  },
  {
    id: 'fur', name: 'Sheepskin',
    draw: (c) => `<path d="${fluffyEllipse(96, 26, 11, 0.07)}" fill="${c}" stroke="${shade(c, -0.15)}" stroke-width="1"/>
<path d="${fluffyEllipse(78, 19, 9, 0.06)}" fill="${shade(c, -0.06)}"/>`,
  },
];

// ---------- out front: siding (the accent color trims the windows, door and eave) ----------

const SIDINGS = [
  {
    id: 'brick', name: 'Brick',
    pattern: (c) => ({
      w: 48, h: 20,
      body: `<rect x="24" width="24" height="10" fill="${shade(c, -0.08)}"/><rect y="10" width="12" height="10" fill="${shade(c, 0.06)}"/>
<path d="M0 .6H48M0 10.6H48M12 0V10M36 0V10M0 10V20M24 10V20" stroke="${shade(c, 0.4)}" stroke-width="1.6"/>`,
    }),
  },
  { id: 'clapboard', name: 'Clapboard', pattern: (c) => ({ w: 40, h: 14, body: `<rect width="40" height="1.6" fill="${shade(c, 0.16)}"/><rect y="11.6" width="40" height="2.4" fill="${shade(c, -0.28)}"/>` }) },
  {
    id: 'shingle', name: 'Cedar Shakes',
    pattern: (c) => ({
      w: 24, h: 18,
      body: `<rect y="7" width="24" height="2" fill="${shade(c, -0.3)}"/><rect y="16" width="24" height="2" fill="${shade(c, -0.3)}"/>
<path d="M7 0V7M19 0V7M1 9V16M13 9V16" stroke="${shade(c, -0.22)}" stroke-width="1.2"/><rect x="8" width="11" height="7" fill="${shade(c, 0.06)}"/>`,
    }),
  },
  { id: 'batten', name: 'Board & Batten', pattern: (c) => ({ w: 30, h: 10, body: `<rect width="6" height="10" fill="${shade(c, 0.1)}"/><rect x="6" width="1.6" height="10" fill="${shade(c, -0.3)}"/>` }) },
  {
    id: 'stone', name: 'Fieldstone',
    pattern: (c) => ({
      w: 64, h: 40,
      body: `<rect width="64" height="40" fill="${shade(c, 0.35)}"/><g stroke="${shade(c, -0.25)}" stroke-width=".8">
<rect x="2" y="2" width="26" height="15" rx="6" fill="${c}"/><rect x="31" y="2" width="31" height="13" rx="5" fill="${shade(c, -0.08)}"/>
<rect x="2" y="20" width="16" height="18" rx="6" fill="${shade(c, 0.07)}"/><rect x="21" y="19" width="22" height="19" rx="7" fill="${shade(c, -0.12)}"/><rect x="46" y="18" width="16" height="20" rx="6" fill="${c}"/></g>`,
    }),
  },
  { id: 'stucco', name: 'Stucco', pattern: (c) => ({ w: 12, h: 12, body: `<circle cx="3" cy="3" r=".8" fill="${shade(c, -0.15)}"/><circle cx="9" cy="8" r=".7" fill="${shade(c, 0.18)}"/>` }) },
];

// ---------- out front: front doors (the leaf's top centre is the origin; the accent is the hardware) ----------

const DOOR_W = PORCH.door.x1 - PORCH.door.x0;
const DOOR_H = PORCH.door.bottom - PORCH.door.top;
const HW = DOOR_W / 2;
const GLASS = '#ffd98a';
const raised = (c, x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${shade(c, -0.14)}" stroke="${shade(c, -0.32)}" stroke-width="1"/>
<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="1" fill="${shade(c, 0.07)}"/>`;
const pane = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GLASS}"/><path d="M${x + 3} ${y + h - 4}L${x + w * 0.55} ${y + 3}" stroke="#fff" stroke-width="2" opacity=".35"/>`;
const knob = (a, y = 128) => `<rect x="${HW - 13}" y="${y - 12}" width="7" height="26" rx="3.5" fill="${shade(a, -0.15)}"/><circle cx="${HW - 9.5}" cy="${y}" r="4.6" fill="${a}" stroke="${shade(a, -0.35)}" stroke-width=".8"/>
<circle cx="${HW - 11}" cy="${y - 1.5}" r="1.4" fill="#fff" opacity=".6"/><path d="M${HW - 9.5} ${y + 7}v3" stroke="#222" stroke-width="1.4"/>`;
const leaf = (c, d = `M${-HW} 0H${HW}V${DOOR_H}H${-HW}Z`) => `<path d="${d}" fill="${c}"/><path d="${d}" fill="none" stroke="${shade(c, -0.35)}" stroke-width="1.4"/>`;

const DOOR_STYLES = [
  {
    id: 'panel', name: 'Six Panel',
    draw: (c, a) => `${leaf(c)}${[[12, 52], [76, 66], [154, 70]].map(([y, h]) => raised(c, -HW + 8, y, HW - 12, h) + raised(c, 4, y, HW - 12, h)).join('')}
${knob(a)}<rect x="${-HW + 2}" y="${DOOR_H - 16}" width="${DOOR_W - 4}" height="13" rx="1" fill="${a}" opacity=".9"/>`,
  },
  {
    id: 'craftsman', name: 'Craftsman',
    draw: (c, a) => `${leaf(c)}<rect x="${-HW + 8}" y="10" width="${DOOR_W - 16}" height="66" fill="${shade(c, -0.3)}"/>
${[0, 1, 2].map((i) => pane(-HW + 11 + i * 23.4, 13, 20.4, 60)).join('')}
<rect x="${-HW + 4}" y="82" width="${DOOR_W - 8}" height="8" fill="${shade(c, 0.12)}"/><rect x="${-HW + 4}" y="90" width="${DOOR_W - 8}" height="3" fill="#000" opacity=".2"/>
${raised(c, -HW + 8, 100, HW - 12, 126)}${raised(c, 4, 100, HW - 12, 126)}${knob(a, 136)}`,
  },
  {
    id: 'arched', name: 'Arched',
    draw: (c, a) => {
      const top = 44;
      const fan = `M${-HW + 8} ${top}A${HW - 8} ${top - 8} 0 0 1 ${HW - 8} ${top}Z`;
      const rays = [-60, -30, 0, 30, 60].map((d) => { const t = (d * Math.PI) / 180; return `M0 ${top}L${r1(Math.sin(t) * (HW - 8))} ${r1(top - Math.cos(t) * (top - 8))}`; }).join('');
      return `${leaf(c, `M${-HW} ${DOOR_H}V${top}A${HW} ${top} 0 0 1 ${HW} ${top}V${DOOR_H}Z`)}<path d="${fan}" fill="${GLASS}"/><path d="${rays}" stroke="${c}" stroke-width="2.6"/>
<path d="${fan}" fill="none" stroke="${shade(c, -0.3)}" stroke-width="2"/>${raised(c, -HW + 8, 56, HW - 12, 168)}${raised(c, 4, 56, HW - 12, 168)}${knob(a)}`;
    },
  },
  {
    id: 'cottage', name: 'Cottage',
    draw: (c, a) => {
      const planks = Array.from({ length: 5 }, (_, i) => `M${r1(-HW + ((i + 1) * DOOR_W) / 6)} 0V${DOOR_H}`).join('');
      const hinge = (y) => `<path d="M${-HW} ${y}H${-HW + 40}l6 3.5 -6 3.5H${-HW}Z" fill="${a}" stroke="${shade(a, -0.4)}" stroke-width=".8"/><circle cx="${-HW + 8}" cy="${y + 3.5}" r="1.2" fill="${shade(a, -0.5)}"/><circle cx="${-HW + 30}" cy="${y + 3.5}" r="1.2" fill="${shade(a, -0.5)}"/>`;
      return `${leaf(c)}<path d="${planks}" stroke="${shade(c, -0.3)}" stroke-width="1.4"/><rect x="-22" y="24" width="44" height="44" fill="${shade(c, -0.3)}"/>
${pane(-19, 27, 17.5, 17.5)}${pane(1.5, 27, 17.5, 17.5)}${pane(-19, 47.5, 17.5, 17.5)}${pane(1.5, 47.5, 17.5, 17.5)}
${hinge(40)}${hinge(DOOR_H - 48)}<path d="M${HW - 12} 116v24" stroke="${a}" stroke-width="3" stroke-linecap="round"/><circle cx="${HW - 12}" cy="114" r="3.4" fill="${a}"/>`;
    },
  },
  {
    id: 'dutch', name: 'Dutch',
    draw: (c, a) => `${leaf(c)}${raised(c, -HW + 8, 10, DOOR_W - 16, 96)}<rect x="${-HW - 2}" y="112" width="${DOOR_W + 4}" height="7" rx="1" fill="${shade(c, 0.15)}"/><rect x="${-HW}" y="119" width="${DOOR_W}" height="3" fill="#000" opacity=".25"/>
${raised(c, -HW + 8, 128, HW - 12, 100)}${raised(c, 4, 128, HW - 12, 100)}${knob(a, 146)}${knob(a, 92)}`,
  },
];

/** The front of the house: siding, windows, the door in its casing, porch lights and the doorstep. */
export function porchMarkup(door, siding) {
  const sid = optionOf(ROOM_PART.siding, siding);
  const trim = siding.accent;
  const dc = door.color;
  const { ground, landing: l, step: s } = PORCH;
  const shutter = (x, y, h) => `<rect x="${x}" y="${y}" width="14" height="${h}" fill="${dc}" stroke="${shade(dc, -0.35)}" stroke-width="1"/>
<path d="${Array.from({ length: Math.floor((h - 8) / 6) }, (_, i) => `M${x + 3} ${y + 6 + i * 6}h8`).join('')}" stroke="${shade(dc, -0.3)}" stroke-width="1.4"/>`;
  const win = (x, y, w, h, tree = false) => `${shutter(x - 22, y - 6, h + 12)}${shutter(x + w + 8, y - 6, h + 12)}
<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" fill="${trim}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f3b45c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#porch-pane-g)"/>
${tree ? `<path d="M${x + 22} ${y + h}l12 -44l12 44Z" fill="#1f5a33"/>${[[0, 14], [-6, 28], [6, 24], [-2, 38], [8, 38]].map(([dx, dy], i) => `<circle cx="${x + 34 + dx}" cy="${y + h - 46 + dy}" r="1.6" fill="${['#ff4d5e', '#ffc93c', '#4da3ff', '#3ddc84', '#ff8c42'][i]}"/>`).join('')}` : ''}
<path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${trim}" stroke-width="4"/><rect x="${x - 10}" y="${y + h + 5}" width="${w + 20}" height="7" rx="1" fill="${trim}"/><rect x="${x - 8}" y="${y + h + 12}" width="${w + 16}" height="3" fill="#000" opacity=".18"/>`;
  const lamp = (x) => `<circle cx="${x}" cy="262" r="34" fill="#ffcf7a" class="halo"/><rect x="${x - 5}" y="258" width="10" height="30" rx="2" fill="#26302f"/>
<path d="M${x - 9} 246H${x + 9}L${x + 7} 278H${x - 7}Z" fill="#ffe7a3" stroke="#26302f" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x} 250V274" stroke="#26302f" stroke-width="1.2"/>
<path d="M${x - 13} 247H${x + 13}L${x} 234Z" fill="#26302f"/><rect x="${x - 8}" y="277" width="16" height="4" rx="1" fill="#26302f"/>`;
  // A slab drawn as its top surface (back edge to the wider front edge) over its riser.
  const slab = (p, fill) => `<path d="M${p.x0} ${p.back}H${p.x1}L${p.x1 + p.flare} ${p.front}H${p.x0 - p.flare}Z" fill="${shade(fill, 0.14)}"/>
<rect x="${p.x0 - p.flare}" y="${p.front}" width="${p.x1 - p.x0 + 2 * p.flare}" height="${p.foot - p.front}" fill="${fill}"/><rect x="${p.x0 - p.flare}" y="${p.front}" width="${p.x1 - p.x0 + 2 * p.flare}" height="2" fill="#fff" opacity=".35"/>`;
  return `<defs><radialGradient id="porch-pane-g" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#fff2c0"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>
<g transform="translate(${PORCH.x} 0)">
${surface(sid, siding.color, trim, 'porch-siding', 0, 56, VIEW_W, ground - 56)}<rect y="56" width="${VIEW_W}" height="${ground - 56}" fill="url(#wall-shade)" opacity=".5"/>
<rect y="46" width="${VIEW_W}" height="11" fill="${trim}"/><rect y="56" width="${VIEW_W}" height="6" fill="#9aa5ae"/><rect y="62" width="${VIEW_W}" height="4" fill="#000" opacity=".22"/>
${win(64, 90, 56, 70)}${win(172, 90, 56, 70)}${win(280, 90, 56, 70)}${win(26, 228, 64, 108, true)}${win(310, 228, 64, 108)}
<rect y="444" width="${VIEW_W}" height="${ground - 444}" fill="#8f8a84"/><rect y="442" width="${VIEW_W}" height="4" fill="#a7a29b"/><path d="M0 457H400${Array.from({ length: 10 }, (_, i) => `M${i * 40 + 20} 446V457M${i * 40} 457V470`).join('')}" stroke="#77726c" stroke-width="1.2"/>
<path d="M128 216H272L200 174Z" fill="${trim}"/><path d="M144 211H256L200 182Z" fill="${shade(trim, -0.1)}"/><rect x="128" y="212" width="144" height="6" fill="${shade(trim, -0.18)}"/>
<rect x="142" y="218" width="116" height="${ground - 218}" fill="${trim}"/><rect x="152" y="222" width="96" height="${ground - 222}" fill="#2a2420"/>
<g transform="translate(${(PORCH.door.x0 + PORCH.door.x1) / 2} ${PORCH.door.top})">${optionOf(ROOM_PART.door, door).draw(dc, door.accent)}</g>
${lamp(126)}${lamp(274)}
${slab(s, '#b3ada3')}${slab(l, '#bdb6aa')}<rect x="${s.x0 - s.flare}" y="${s.foot}" width="${s.x1 - s.x0 + 2 * s.flare}" height="4" fill="#000" opacity=".12"/>
<path d="M${s.x0 - s.flare} ${s.front}q8 -5 18 -2q6 -4 12 0q-8 6 -30 2Z M${s.x1 + s.flare} ${s.front}q-8 -5 -18 -2q-6 -4 -12 0q8 6 30 2Z" fill="#f4f8fc"/>
</g>`;
}

// ---------- windows ----------

/** Points around the outside of a window frame (sides and top; the arch follows its curve). */
function framePath(w) {
  const pad = 5;
  const l = w.x0 - pad;
  const r = w.x1 + pad;
  if (!w.arch) return resample([[l, w.bottom], [l, w.top - pad], [r, w.top - pad], [r, w.bottom]], 2);
  const cx = (w.x0 + w.x1) / 2;
  const rad = (w.x1 - w.x0) / 2 + pad;
  const springY = w.top + (w.x1 - w.x0) / 2;
  const arc = Array.from({ length: 25 }, (_, i) => {
    const t = Math.PI + (i / 24) * Math.PI;
    return [cx + Math.cos(t) * rad, springY + Math.sin(t) * rad];
  });
  return resample([[l, w.bottom], ...arc, [r, w.bottom]], 2);
}

const rod = (w) => `<rect x="${w.x0 - 24}" y="${w.top - 15}" width="${w.x1 - w.x0 + 48}" height="4" rx="2" fill="${GOLD}"/>
<circle cx="${w.x0 - 25}" cy="${w.top - 13}" r="3.6" fill="${GOLD}"/><circle cx="${w.x1 + 25}" cy="${w.top - 13}" r="3.6" fill="${GOLD}"/>`;

/** Draw the left panel; the right one is its mirror across the window's centre. */
const mirrored = (w, left) => `${left}<g transform="matrix(-1 0 0 1 ${w.x0 + w.x1} 0)">${left}</g>`;

const CURTAINS = [
  { id: 'none', name: 'None', accent: false, draw: () => '' },
  {
    id: 'drapes', name: 'Drapes', accentName: 'Tie-backs',
    draw: (w, c, a) => {
      const top = w.top - 12;
      const tieY = r1(w.top + (w.bottom - w.top) * 0.66);
      const fold = shade(c, -0.28);
      const left = `<path d="M${w.x0 - 22} ${top} H${w.x0 + 16} Q${w.x0 + 14} ${tieY - 30} ${w.x0 - 2} ${tieY} Q${w.x0 + 6} ${tieY + 40} ${w.x0 + 12} ${w.floor} H${w.x0 - 22}Z" fill="${c}"/>
<path d="M${w.x0 - 13} ${top} Q${w.x0 - 9} ${tieY} ${w.x0 - 12} ${w.floor} M${w.x0 - 3} ${top} Q${w.x0 - 1} ${tieY} ${w.x0 + 1} ${w.floor}" fill="none" stroke="${fold}" stroke-width="1.4" opacity=".7"/>
<ellipse cx="${w.x0 - 7}" cy="${tieY}" rx="14" ry="3.6" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width=".6"/>`;
      return `${mirrored(w, left)}${rod(w)}`;
    },
  },
  {
    id: 'valance', name: 'Swag Valance', accentName: 'Trim',
    draw: (w, c, a) => {
      const xs = w.x0 - 20;
      const span = w.x1 - w.x0 + 40;
      const sw = span / 3;
      const top = w.top - 12;
      const swags = [0, 1, 2]
        .map((i) => {
          const x = xs + i * sw;
          return `<path d="M${r1(x)} ${top} Q${r1(x + sw / 2)} ${top + 46} ${r1(x + sw)} ${top}Z" fill="${c}"/><path d="M${r1(x)} ${top} Q${r1(x + sw / 2)} ${top + 46} ${r1(x + sw)} ${top}" fill="none" stroke="${a}" stroke-width="2.4"/>
<path d="M${r1(x + 6)} ${top + 3} Q${r1(x + sw / 2)} ${top + 30} ${r1(x + sw - 6)} ${top + 3}" fill="none" stroke="${shade(c, -0.28)}" stroke-width="1.2"/>`;
        })
        .join('');
      const tail = `<path d="M${xs - 4} ${top} h16 l-4 72 l-12 -10Z" fill="${shade(c, -0.1)}" stroke="${a}" stroke-width="1.6"/>`;
      const rosettes = [1, 2].map((i) => `<circle cx="${r1(xs + i * sw)}" cy="${top + 2}" r="4.4" fill="${a}"/>`).join('');
      return `${mirrored(w, tail)}${swags}${rosettes}${rod(w)}`;
    },
  },
  {
    id: 'cafe', name: 'Café', accentName: 'Trim',
    draw: (w, c, a) => {
      const mid = r1(w.top + (w.bottom - w.top) * 0.52);
      const cx = (w.x0 + w.x1) / 2;
      const panel = (x0, x1) =>
        `<rect x="${x0}" y="${mid}" width="${x1 - x0}" height="${w.bottom - mid + 2}" fill="${c}"/>${Array.from(
          { length: Math.floor((x1 - x0) / 6) },
          (_, i) => `<path d="M${x0 + 3 + i * 6} ${mid}V${w.bottom + 2}" stroke="${shade(c, -0.2)}" stroke-width="1" opacity=".55"/>`,
        ).join('')}<rect x="${x0}" y="${w.bottom - 2}" width="${x1 - x0}" height="4" fill="${a}"/>`;
      return `${panel(w.x0 - 3, cx - 1)}${panel(cx + 1, w.x1 + 3)}<rect x="${w.x0 - 6}" y="${mid - 2}" width="${w.x1 - w.x0 + 12}" height="3" rx="1.5" fill="${GOLD}"/>`;
    },
  },
  {
    id: 'sheer', name: 'Sheers', accent: false,
    draw: (w, c) => {
      const top = w.top - 12;
      const left = `<path d="M${w.x0 - 22} ${top} H${w.x0 + 34} Q${w.x0 + 18} ${(top + w.floor) / 2} ${w.x0 + 4} ${w.floor} H${w.x0 - 22}Z" fill="${c}" opacity=".42"/>
<path d="M${w.x0 - 10} ${top} V${w.floor} M${w.x0 + 4} ${top} Q${w.x0 + 2} ${(top + w.floor) / 2} ${w.x0 - 4} ${w.floor} M${w.x0 + 18} ${top} Q${w.x0 + 10} ${(top + w.floor) / 2} ${w.x0} ${w.floor}" stroke="#fff" stroke-width="1" opacity=".35" fill="none"/>`;
      return `${mirrored(w, left)}${rod(w)}`;
    },
  },
];

const DECOR = [
  { id: 'none', name: 'None', accent: false, draw: () => '' },
  {
    id: 'candle', name: 'Candle', accent: false,
    draw: (w, c) => {
      const cx = (w.x0 + w.x1) / 2;
      const body = solid(c, '#f4f6fa');
      return `<ellipse cx="${cx}" cy="${w.bottom}" rx="9" ry="2.6" fill="${GOLD}"/><rect x="${cx - 3.5}" y="${w.bottom - 24}" width="7" height="23" rx="1.5" fill="${body}" stroke="${shade(body, -0.25)}" stroke-width=".6"/>
${candleFlame(cx, w.bottom - 25)}`;
    },
  },
  {
    id: 'wreath', name: 'Wreath', accent: false,
    draw: (w, c) => {
      const cx = (w.x0 + w.x1) / 2;
      const cy = r1(w.top + (w.bottom - w.top) * 0.42);
      const bow = solid(c, '#d62839');
      return `<path d="M${cx} ${w.top} V${cy - 16}" stroke="${bow}" stroke-width="3"/>
<g transform="translate(${cx} ${cy}) scale(.42)">${wreathBase()}<g transform="translate(0 36) scale(1.5)">${bowShape(bow)}</g></g>`;
    },
  },
  { id: 'lights', name: 'Fairy Lights', accent: false, draw: (w, c) => `<path d="M${framePath(w).map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}" fill="none" stroke="#1d3524" stroke-width="1.2"/>${bulbs(framePath(w), c, 8)}` },
  {
    id: 'decals', name: 'Snowflake Decals', accent: false,
    draw: (w, c) => {
      const col = solid(c, '#f4f6fa');
      const dw = w.x1 - w.x0;
      const dh = w.bottom - w.top;
      return [[0.28, 0.3, 0.55], [0.72, 0.45, 0.42], [0.35, 0.72, 0.38], [0.7, 0.82, 0.3]]
        .map(([fx, fy, s]) => `<g transform="translate(${r1(w.x0 + dw * fx)} ${r1(w.top + dh * fy)}) scale(${s})" opacity=".85">${snowflakeShape(col, 1.6)}</g>`)
        .join('');
    },
  },
  {
    id: 'star', name: 'Paper Star', accent: false,
    draw: (w, c) => {
      const cx = (w.x0 + w.x1) / 2;
      const cy = r1(w.top + (w.bottom - w.top) * 0.42);
      const col = solid(c, '#e8b931');
      return `<path d="M${cx} ${w.top} V${cy - 14}" stroke="#e9dcc6" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="22" fill="#ffcf7a" class="halo"/>
<polygon transform="translate(${cx} ${cy})" points="${starPoints(15, 6.5)}" fill="${col}" stroke="${shade(col, -0.35)}" stroke-width=".8"/>
<polygon transform="translate(${cx} ${cy})" points="${starPoints(7, 3)}" fill="#fff6c8" opacity=".75"/>`;
    },
  },
];

// ---------- chandeliers (drawn around the centre candle cup, hanging `drop` below the ceiling) ----------

export const CHANDELIER_COLORS = [
  { name: 'Brass', hex: '#c9a227' },
  { name: 'Gold', hex: '#e8b931' },
  { name: 'Silver', hex: '#b8c2cc' },
  { name: 'Bronze', hex: '#8a5a2b' },
  { name: 'Copper', hex: '#c06a35' },
  { name: 'Iron', hex: '#2b2522' },
  { name: 'Ivory', hex: '#f4efe2' },
  { name: 'Ice', hex: '#dff3ff' },
  { name: 'Blush', hex: '#f2b8c6' },
  { name: 'Amber', hex: '#f0a830' },
  { name: 'Red', hex: '#b3202e' },
  { name: 'Green', hex: '#2e7d46' },
];

const candleOn = (x, y, wax, metal, i) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="1.6" fill="${metal}"/><rect x="${x - 1.6}" y="${y - 9}" width="3.2" height="9" fill="${wax}" stroke="${shade(wax, -0.2)}" stroke-width=".3"/>
<circle cx="${x}" cy="${y - 12}" r="9" fill="#ffcf7a" class="halo" style="animation-delay:-${((i * 0.37) % 1.8).toFixed(2)}s"/><ellipse cx="${x}" cy="${y - 11.5}" rx="2.2" ry="3.2" fill="#fff3b0"/>`;
const candles = (wax, metal) => CHANDELIER_ARMS.map(([x, y], i) => candleOn(x, y, wax, metal, i)).join('');
const chain = (drop, metal, to = -52) => `<rect x="-10" y="${-drop}" width="20" height="5" rx="2" fill="${metal}"/><path d="M0 ${-drop}V${to}" stroke="${metal}" stroke-width="2"/>`;
const stem = (metal) => `<rect x="-3" y="-54" width="6" height="46" rx="2" fill="${metal}"/><ellipse cy="-8" rx="11" ry="5" fill="${metal}"/><ellipse cy="-9" rx="7" ry="2" fill="${shade(metal, 0.25)}"/>
<path d="M0 -2c-2 3 -2 6 0 8c2 -2 2 -5 0 -8Z" fill="${shade(metal, 0.35)}"/>`;
const curvedArms = (metal, w = 2.4) =>
  CHANDELIER_ARMS.map(([x, y]) => `<path d="M0 -10C${x * 0.5} 16 ${x} 12 ${x} ${y}" fill="none" stroke="${metal}" stroke-width="${w}"/>`).join('');

const CHANDELIER_STYLES = [
  {
    id: 'brass', name: 'Classic Candles', accentName: 'Candles',
    draw: (c, a, drop) => `${chain(drop, c)}${curvedArms(c)}${stem(c)}
${CHANDELIER_ARMS.map(([x, y]) => `<path d="M${x} ${y + 6}c-1.6 2.4 -1.6 4.4 0 6c1.6 -1.6 1.6 -3.6 0 -6Z" fill="#fff" opacity=".8"/>`).join('')}${candles(a, c)}`,
  },
  {
    id: 'crystal', name: 'Crystal Drops', accentName: 'Crystals',
    draw: (c, a, drop) => {
      const beads = CHANDELIER_ARMS.slice(1)
        .map(([x, y], i) => {
          const [px, py] = CHANDELIER_ARMS[i];
          return `<path d="M${px} ${py + 2}Q${(px + x) / 2} ${(py + y) / 2 + 16} ${x} ${y + 2}" stroke="${a}" stroke-width="2.4" stroke-dasharray=".1 3.4" stroke-linecap="round" fill="none"/>`;
        })
        .join('');
      const prism = (x, y, len) => `<path d="M${x} ${y}L${x + 2.4} ${y + len * 0.4}L${x} ${y + len}L${x - 2.4} ${y + len * 0.4}Z" fill="${a}" opacity=".9" stroke="${shade(a, -0.3)}" stroke-width=".4"/><path d="M${x - 0.8} ${y + 2}V${y + len * 0.5}" stroke="#fff" stroke-width=".7" opacity=".8"/>`;
      return `${chain(drop, c)}${curvedArms(c, 1.8)}${stem(c)}${beads}
${CHANDELIER_ARMS.map(([x, y]) => prism(x, y + 3, 12)).join('')}${prism(0, 6, 26)}${prism(-6, 2, 14)}${prism(6, 2, 14)}${candles('#f4efe2', c)}`;
    },
  },
  {
    id: 'iron', name: 'Wrought Iron Ring', accentName: 'Candles',
    draw: (c, a, drop) => `${chain(drop, c, -46)}<circle cy="-46" r="3" fill="none" stroke="${c}" stroke-width="1.6"/>
<path d="M-50 -6A50 6 0 0 1 50 -6" stroke="${c}" stroke-width="2" fill="none" opacity=".7"/>
<path d="M0 -44L-50 -6M0 -44L50 -6M0 -44L0 -12" stroke="${c}" stroke-width="1.2"/>
<path d="M-50 -6A50 6 0 0 0 50 -6" stroke="${c}" stroke-width="3.2" fill="none"/>
${[-37, 12].map((x) => `<path d="M${x} 0q-3 6 2 9q4 1 3 -3M${x + 25} 0q3 6 -2 9q-4 1 -3 -3" stroke="${c}" stroke-width="1.4" fill="none"/>`).join('')}
${candles(a, c)}`,
  },
  {
    id: 'globes', name: 'Glass Globes', accentName: 'Glass',
    draw: (c, a, drop) => `${chain(drop, c)}${curvedArms(c)}${stem(c)}
${CHANDELIER_ARMS.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="1.6" fill="${c}"/><circle cx="${x}" cy="${y - 8}" r="13" fill="#ffe9b0" class="halo" style="animation-delay:-${((i * 0.37) % 1.8).toFixed(2)}s"/>
<circle cx="${x}" cy="${y - 8}" r="7.5" fill="${a}" opacity=".92" stroke="${shade(a, -0.2)}" stroke-width=".6"/><circle cx="${x}" cy="${y - 8}" r="3" fill="#fff6c8" opacity=".9"/><circle cx="${x - 2.6}" cy="${y - 11}" r="1.6" fill="#fff" opacity=".8"/>`).join('')}`,
  },
  {
    id: 'antler', name: 'Antler Lodge', accentName: 'Candles',
    draw: (c, a, drop) => {
      const arms = CHANDELIER_ARMS.map(([x, y]) => {
        if (!x) return `M0 -14V${y}`;
        const s = Math.sign(x);
        const tx = r1(x * 0.45);
        const ty = r1(y + 7);
        return `M0 -14Q${r1(x * 0.6)} ${y + 14} ${x} ${y}M${tx} ${ty}q${s * 5} -7 ${s * 3} -15M${r1(x * 0.75)} ${r1(y + 5)}q${s * 2} -6 ${s * 7} -9`;
      }).join('');
      return `${chain(drop, '#2b2522', -20)}<path d="${arms}" stroke="${shade(c, -0.3)}" stroke-width="4.6" fill="none" stroke-linecap="round"/>
<path d="${arms}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cy="-16" r="6" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="1"/>${candles(a, shade(c, -0.15))}`;
    },
  },
];

// ---------- catalog ----------

const WINDOWED = WINDOWS.map((w) => w.scene);
const PREVIEW_WINDOW = { x0: 62, x1: 98, top: 28, bottom: 92, floor: 126, arch: false };

/**
 * perScene: each scene keeps its own choice; scenes: limits which scenes offer the part.
 * Values are { style, color, accent }.
 */
export const ROOM_PARTS = [
  { id: 'wall', name: 'Walls', scenes: INDOOR, palette: WALL_COLORS, accentName: 'Pattern', view: '0 0 160 128', options: WALLPAPERS, initial: { style: 'stripes', color: '#1f4442', accent: '#f2efe8' } },
  {
    id: 'floor', name: 'Floor', perScene: true, scenes: INDOOR, palette: FLOOR_COLORS, accentName: 'Second color', view: '0 0 160 128', options: FLOORS,
    initial: { style: 'planks', color: '#7a5136', accent: '#e3d6bd' },
    initialFor: { kitchen: { style: 'checker', color: '#4b525b' }, dining: { style: 'parquet', color: '#a0703f' }, powder: { style: 'checker', color: '#2b2522' }, bedroom: { style: 'carpet', color: '#d8cfbf' } },
  },
  {
    id: 'rug', name: 'Rug', perScene: true, scenes: INDOOR, palette: COLORS, accentName: 'Border', view: '-160 -118 320 236', options: RUGS,
    initial: { style: 'none', color: '#8f1d2c', accent: '#e8b931' }, initialFor: { mantel: { style: 'oval' }, powder: { style: 'fur', color: '#f4f6fa' } },
  },
  { id: 'curtains', name: 'Curtains', perScene: true, scenes: WINDOWED, palette: COLORS, accentName: 'Trim', view: '0 0 160 128', options: CURTAINS, initial: { style: 'none', color: '#8f1d2c', accent: '#e8b931' } },
  { id: 'windowDecor', name: 'Window', perScene: true, scenes: WINDOWED, palette: COLORS, multi: true, view: '0 0 160 128', options: DECOR, initial: { style: 'none', color: MULTI, accent: '#e8b931' } },
  {
    id: 'chandelier', name: 'Chandelier', perScene: true, scenes: Object.keys(CHANDELIERS), palette: CHANDELIER_COLORS, view: '0 0 160 128', options: CHANDELIER_STYLES,
    initial: { style: 'brass', color: '#c9a227', accent: '#f4efe2' },
  },
  { id: 'door', name: 'Door', scenes: OUTDOOR, palette: DOOR_COLORS, accentName: 'Hardware', view: '0 0 160 128', options: DOOR_STYLES, initial: { style: 'panel', color: '#1f5a3a', accent: '#d8b74a' } },
  { id: 'siding', name: 'Siding', scenes: OUTDOOR, palette: SIDING_COLORS, accentName: 'Trim', view: '0 0 160 128', options: SIDINGS, initial: { style: 'brick', color: '#9c3b32', accent: '#f2efe8' } },
];
export const ROOM_PART = Object.fromEntries(ROOM_PARTS.map((p) => [p.id, p]));

const valid = (part, v) => (v && part.options.some((o) => o.id === v.style) ? { ...part.initial, ...v } : null);

/**
 * Room styling from a save (or the starting look), with unknown styles reset. A per-scene part saved
 * when it was still shared (one value for the whole house) carries that value into every scene.
 */
export function normalizeRoom(saved = {}) {
  const room = {};
  for (const part of ROOM_PARTS) {
    const shared = valid(part, saved[part.id]);
    if (!part.perScene) {
      room[part.id] = shared ?? { ...part.initial };
      continue;
    }
    room[part.id] = {};
    for (const s of part.scenes ?? SCENES.map((sc) => sc.id)) {
      room[part.id][s] = valid(part, saved[part.id]?.[s]) ?? (shared && { ...shared }) ?? { ...part.initial, ...part.initialFor?.[s] };
    }
  }
  return room;
}

export const optionOf = (part, v) => part.options.find((o) => o.id === v.style);

export function wallMarkup(v) {
  const opt = optionOf(ROOM_PART.wall, v);
  return `${surface(opt, v.color, v.accent, 'room-wp', 0, 0, W, WALL_H)}<rect width="${W}" height="${WALL_H}" fill="url(#wall-shade)"/>`;
}

/** Each room's floor in its own segment, with a threshold line where two rooms meet. */
export function floorMarkup(floors) {
  const segments = SCENES.filter((sc) => floors[sc.id]).map((sc) => {
    const v = floors[sc.id];
    const seam = sc.x > 0 ? `<rect x="${sc.x - 1.5}" y="${FLOOR_Y}" width="3" height="${FLOOR_H}" fill="#000" opacity=".2"/>` : '';
    return surface(optionOf(ROOM_PART.floor, v), v.color, v.accent, `room-fl-${sc.id}`, sc.x, FLOOR_Y, VIEW_W, FLOOR_H) + seam;
  }).join('');
  return `${segments}<rect y="${FLOOR_Y}" width="${W}" height="${FLOOR_H}" fill="url(#floor-shade)"/>
<rect y="460" width="${W}" height="12" fill="#e8dcc8"/><rect y="470" width="${W}" height="2" fill="#000" opacity=".2"/>`;
}

export function rugsMarkup(rugs) {
  return Object.entries(rugs)
    .map(([scene, v]) => {
      const { x, y, s } = RUG_SPOTS[scene];
      const art = optionOf(ROOM_PART.rug, v).draw(v.color, v.accent);
      return art && `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
    })
    .join('');
}

export function chandeliersMarkup(chandeliers) {
  return Object.entries(chandeliers)
    .map(([scene, v]) => {
      const p = CHANDELIERS[scene];
      return `<g transform="translate(${p.x} ${p.y})">${optionOf(ROOM_PART.chandelier, v).draw(v.color, v.accent, p.y)}</g>`;
    })
    .join('');
}

export function windowsMarkup(curtains, decor) {
  return WINDOWS.map((w) => {
    const d = decor[w.scene];
    const c = curtains[w.scene];
    return optionOf(ROOM_PART.windowDecor, d).draw(w, d.color, d.accent) + optionOf(ROOM_PART.curtains, c).draw(w, c.color, c.accent);
  }).join('');
}

/** Tray preview of one style in the given colors. */
export function optionPreview(part, opt, v) {
  switch (part.id) {
    case 'wall':
      return `${surface(opt, v.color, v.accent, `pv-wall-${opt.id}`, 0, 0, 160, 128)}<rect width="160" height="128" fill="url(#wall-shade)"/>`;
    case 'floor':
      return `${surface(opt, v.color, v.accent, `pv-floor-${opt.id}`, 0, 0, 160, 128)}<rect width="160" height="128" fill="url(#floor-shade)"/>`;
    case 'chandelier':
      return `<rect width="160" height="128" fill="#43284a"/><g transform="translate(80 72) scale(1.35)">${opt.draw(v.color, v.accent, 54)}</g>`;
    case 'door':
      return `<rect width="160" height="128" fill="#9c3b32"/><rect x="50" y="4" width="60" height="124" fill="#f2efe8"/><rect x="55" y="7" width="50" height="121" fill="#2a2420"/>
<g transform="translate(80 9) scale(.5)">${opt.draw(v.color, v.accent)}</g>`;
    case 'siding':
      return `${surface(opt, v.color, v.accent, `pv-siding-${opt.id}`, 0, 0, 160, 128)}<rect x="46" y="26" width="68" height="76" fill="${v.accent}"/><rect x="52" y="32" width="56" height="64" fill="#f3b45c"/>
<path d="M80 32V96M52 64H108" stroke="${v.accent}" stroke-width="4"/><rect x="40" y="102" width="80" height="7" fill="${v.accent}"/>`;
    case 'rug':
      // Rugs lie flat in perspective; stretch them so the tile shows the pattern.
      return `<rect x="-160" y="-118" width="320" height="236" fill="#7a5136"/>${
        opt.id === 'none'
          ? '<path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke="#e9dcc6" stroke-width="12" stroke-linecap="round" opacity=".6"/>'
          : `<g transform="scale(1 2.4)">${opt.draw(v.color, v.accent)}</g>`
      }`;
    default: {
      const w = PREVIEW_WINDOW;
      const glass = `<rect width="160" height="128" fill="#2a5250"/><rect x="${w.x0}" y="${w.top}" width="${w.x1 - w.x0}" height="${w.bottom - w.top}" fill="url(#sky-g)"/>
<rect x="${w.x0}" y="${w.top}" width="${w.x1 - w.x0}" height="${w.bottom - w.top}" fill="none" stroke="#efe3cc" stroke-width="4"/><rect x="${w.x0 - 5}" y="${w.bottom}" width="${w.x1 - w.x0 + 10}" height="5" fill="#e6d7bd"/>`;
      return glass + opt.draw(w, v.color, v.accent);
    }
  }
}
