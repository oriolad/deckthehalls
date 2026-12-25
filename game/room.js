// Room styling: wallpaper, floor, furniture, rugs, curtains, window decorations, wall art and chandeliers, and how each
// is drawn; out front, the house's siding and its front door; out back, the snowman yard's fence.
import { COLORS, GOLD, MULTI, bowShape, bulbs, candleFlame, shade, snowflakeShape, starPoints, wreathBase } from './items.js';
import { ART_SPOTS, BACKYARD, CHANDELIERS, CHANDELIER_ARMS, FURNITURE_ART, PORCH, RUG_SPOTS, SCENES, VIEW_W, WINDOWS, resample } from './scene.js';

const INDOOR = SCENES.filter((s) => !s.outdoor).map((s) => s.id);
// The walls and floors run along each unbroken stretch of indoor rooms [x0, x1]; outdoor scenes and the gaps kept
// around them stay clear.
const SPANS = SCENES.reduce((spans, s) => {
  if (s.outdoor) return spans;
  const last = spans.at(-1);
  if (last?.[1] === s.x) last[1] += s.w;
  else spans.push([s.x, s.x + s.w]);
  return spans;
}, []);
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

// Woods first, then paints; each room's starting color is among them.
export const FURNITURE_COLORS = [
  { name: 'Walnut', hex: '#6b4226' },
  { name: 'Chestnut', hex: '#7a4a2c' },
  { name: 'Pecan', hex: '#8a5a36' },
  { name: 'Oak', hex: '#a0703f' },
  { name: 'Maple', hex: '#d1ab72' },
  { name: 'Ebony', hex: '#2b2522' },
  { name: 'Snow', hex: '#f3ece0' },
  { name: 'Cream', hex: '#e6d8c0' },
  { name: 'Sage', hex: '#9bb39a' },
  { name: 'Mint', hex: '#8fd1b8' },
  { name: 'Harbor', hex: '#4a6a7c' },
  { name: 'Navy', hex: '#22314f' },
  { name: 'Lilac', hex: '#a98bc6' },
  { name: 'Pink', hex: '#e79bb0' },
  { name: 'Red', hex: '#b3202e' },
  { name: 'Sunny', hex: '#e8c65a' },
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

export const FENCE_COLORS = [
  { name: 'White', hex: '#f2efe8' },
  { name: 'Cream', hex: '#e8dcc4' },
  { name: 'Butter', hex: '#e9d18e' },
  { name: 'Cedar', hex: '#a0673f' },
  { name: 'Walnut', hex: '#6b4226' },
  { name: 'Weathered', hex: '#9c958a' },
  { name: 'Charcoal', hex: '#3d4248' },
  { name: 'Red', hex: '#b3202e' },
  { name: 'Forest', hex: '#2f4f3a' },
  { name: 'Sage', hex: '#8fa58a' },
  { name: 'Slate Blue', hex: '#5b7189' },
  { name: 'Navy', hex: '#26354f' },
  { name: 'Brass', hex: '#d8b74a' },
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
${surface(sid, siding.color, trim, 'porch-siding', -VIEW_W, 56, 3 * VIEW_W, ground - 56)}<rect x="${-VIEW_W}" y="56" width="${3 * VIEW_W}" height="${ground - 56}" fill="url(#wall-shade)" opacity=".5"/>
<rect x="${-VIEW_W}" y="46" width="${3 * VIEW_W}" height="11" fill="${trim}"/><rect x="${-VIEW_W}" y="56" width="${3 * VIEW_W}" height="6" fill="#9aa5ae"/><rect x="${-VIEW_W}" y="62" width="${3 * VIEW_W}" height="4" fill="#000" opacity=".22"/>
${win(64, 90, 56, 70)}${win(172, 90, 56, 70)}${win(280, 90, 56, 70)}${win(26, 228, 64, 108, true)}${win(310, 228, 64, 108)}
<rect x="${-VIEW_W}" y="444" width="${3 * VIEW_W}" height="${ground - 444}" fill="#8f8a84"/><rect x="${-VIEW_W}" y="442" width="${3 * VIEW_W}" height="4" fill="#a7a29b"/><path d="M${-VIEW_W} 457H${2 * VIEW_W}${Array.from({ length: 30 }, (_, i) => `M${i * 40 - 380} 446V457M${i * 40 - 400} 457V470`).join('')}" stroke="#77726c" stroke-width="1.2"/>
<path d="M128 216H272L200 174Z" fill="${trim}"/><path d="M144 211H256L200 182Z" fill="${shade(trim, -0.1)}"/><rect x="128" y="212" width="144" height="6" fill="${shade(trim, -0.18)}"/>
<rect x="142" y="218" width="116" height="${ground - 218}" fill="${trim}"/><rect x="152" y="222" width="96" height="${ground - 222}" fill="#2a2420"/>
<g transform="translate(${(PORCH.door.x0 + PORCH.door.x1) / 2} ${PORCH.door.top})">${optionOf(ROOM_PART.door, door).draw(dc, door.accent)}</g>
${lamp(126)}${lamp(274)}
${slab(s, '#b3ada3')}${slab(l, '#bdb6aa')}<rect x="${s.x0 - s.flare}" y="${s.foot}" width="${s.x1 - s.x0 + 2 * s.flare}" height="4" fill="#000" opacity=".12"/>
<path d="M${s.x0 - s.flare} ${s.front}q8 -5 18 -2q6 -4 12 0q-8 6 -30 2Z M${s.x1 + s.flare} ${s.front}q-8 -5 -18 -2q-6 -4 -12 0q8 6 30 2Z" fill="#f4f8fc"/>
</g>`;
}

// ---------- out back: the snowman yard's fence (along the lawn's back edge, the ground at y 0; the accent caps it) ----------

const FENCE_POSTS = [50, 150, 250, 350];
const FENCE_SNOW = '#f4f8fc';

/** Snow lying in lumps from x0 to x1 along height y, up to `t` deep. */
function snowAlong(x0, x1, y, t) {
  const n = Math.max(1, Math.round((x1 - x0) / 22));
  const w = (x1 - x0) / n;
  let d = `M${x0} ${y + 1}`;
  for (let i = 0; i < n; i++) d += `Q${r1(x0 + w * (i + 0.5))} ${r1(y - t - (i % 2) * 1.4)} ${r1(x0 + w * (i + 1))} ${y + 1}`;
  return `<path d="${d}Z" fill="${FENCE_SNOW}"/>`;
}

/** A square post from the ground up to `top`, with a pointed cap in the accent. */
const fencePost = (x, top, c, a) => `<rect x="${x - 6}" y="${top}" width="12" height="${-top + 2}" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.32)}" stroke-width="1"/><rect x="${x + 1}" y="${top}" width="5" height="${-top + 2}" fill="#000" opacity=".08"/>
<path d="M${x - 8} ${top}H${x + 8}L${x} ${top - 9}Z" fill="${a}" stroke="${shade(a, -0.32)}" stroke-width=".8" stroke-linejoin="round"/><path d="M${x - 4} ${top - 4.6}L${x} ${top - 9}L${x + 4} ${top - 4.6}Q${x} ${top - 6.4} ${x - 4} ${top - 4.6}Z" fill="${FENCE_SNOW}"/>`;
const FENCE_DRIFT = snowAlong(0, 400, 3, 9);

const FENCE_STYLES = [
  {
    id: 'picket', name: 'Picket',
    draw: (c, a) => {
      const edge = shade(c, -0.3);
      const pickets = Array.from({ length: 25 }, (_, i) => {
        const x = 3 + i * 16;
        return `<path d="M${x} 2V-56L${x + 5} -64L${x + 10} -56V2Z" fill="${c}" stroke="${edge}" stroke-width="1" stroke-linejoin="round"/><path d="M${x + 1.6} -58.4L${x + 5} -63L${x + 8.4} -58.4Q${x + 5} -60.4 ${x + 1.6} -58.4Z" fill="${FENCE_SNOW}"/>`;
      }).join('');
      return `<rect y="-48" width="400" height="7" fill="${shade(c, -0.14)}"/><rect y="-20" width="400" height="7" fill="${shade(c, -0.14)}"/>${pickets}${FENCE_POSTS.map((x) => fencePost(x, -70, c, a)).join('')}${FENCE_DRIFT}`;
    },
  },
  {
    id: 'rail', name: 'Split Rail',
    draw: (c, a) => {
      const edge = shade(c, -0.32);
      const rail = (y) => `<rect x="-6" y="${y}" width="412" height="9" rx="4.5" fill="${shade(c, -0.04)}" stroke="${edge}" stroke-width="1"/><path d="M0 ${y + 4.6}H400" stroke="${edge}" stroke-width=".8" stroke-dasharray="26 8 14 12" opacity=".6"/>${snowAlong(0, 400, y, 3.4)}`;
      return `${rail(-58)}${rail(-30)}${FENCE_POSTS.map((x) => fencePost(x, -72, c, a)).join('')}${FENCE_DRIFT}`;
    },
  },
  {
    id: 'board', name: 'Board',
    draw: (c, a) => {
      const boards = Array.from({ length: 20 }, (_, i) => `<rect x="${i * 20}" y="-78" width="20" height="80" fill="${i % 2 ? shade(c, -0.05) : c}" stroke="${shade(c, -0.25)}" stroke-width=".8"/>`).join('');
      return `${boards}<path d="M0 -40H400" stroke="#000" stroke-opacity=".08" stroke-width="3"/><rect y="-84" width="400" height="8" fill="${a}" stroke="${shade(a, -0.32)}" stroke-width="1"/>${snowAlong(0, 400, -84, 4)}${FENCE_DRIFT}`;
    },
  },
];

/** The snowman yard's fence, along the back of its lawn. */
export function backyardMarkup(fence) {
  return `<g transform="translate(${BACKYARD.x} ${BACKYARD.ground})">${optionOf(ROOM_PART.fence, fence).draw(fence.color, fence.accent)}</g>`;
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

// ---------- wall art (drawn around its centre) ----------

export const FRAME_COLORS = [
  { name: 'Walnut', hex: '#8a5a36' },
  { name: 'Dark Wood', hex: '#4e2d17' },
  { name: 'Gold', hex: '#c9a227' },
  { name: 'Silver', hex: '#b8c2cc' },
  { name: 'Black', hex: '#2b2522' },
  { name: 'White', hex: '#f4efe6' },
  { name: 'Cream', hex: '#e8dcc4' },
  { name: 'Cranberry', hex: '#8f1d2c' },
  { name: 'Pine', hex: '#1f5a3a' },
  { name: 'Navy', hex: '#24407a' },
  { name: 'Sage', hex: '#a9bfa3' },
  { name: 'Blush', hex: '#f2c4cf' },
];

const pine = (x, base, h, c = '#2a6a4a') => `<path d="M${r1(x - h * 0.36)} ${r1(base)}L${r1(x)} ${r1(base - h)}L${r1(x + h * 0.36)} ${r1(base)}Z" fill="${c}"/>`;
const dots = (w, h, pts) => pts.map(([fx, fy], i) => `<circle cx="${r1(w * fx)}" cy="${r1(h * fy)}" r="${i % 2 ? 0.6 : 0.9}" fill="#fff" opacity=".8"/>`).join('');

/** Someone from the shoulders up, standing on the bottom edge `base`; `s` scales an adult (about 34 units tall). */
function person(x, base, s, { skin, hair, top, hat = false }) {
  const y = base - 21 * s; // head centre
  const r = 6.5 * s;
  return `<path d="M${r1(x - 11 * s)} ${r1(base)}Q${r1(x - 11 * s)} ${r1(base - 13 * s)} ${r1(x)} ${r1(base - 13 * s)}Q${r1(x + 11 * s)} ${r1(base - 13 * s)} ${r1(x + 11 * s)} ${r1(base)}Z" fill="${top}"/>
<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="${skin}"/><path d="M${r1(x - r)} ${r1(y)}A${r1(r)} ${r1(r)} 0 0 1 ${r1(x + r)} ${r1(y)}Q${r1(x)} ${r1(y - r * 0.4)} ${r1(x - r)} ${r1(y)}Z" fill="${hair}"/>${
    hat
      ? `<path d="M${r1(x - r)} ${r1(y - r * 0.5)}Q${r1(x)} ${r1(y - r * 2.6)} ${r1(x + r * 1.5)} ${r1(y - r * 1.2)}L${r1(x + r)} ${r1(y - r * 0.5)}Z" fill="#d62839"/><rect x="${r1(x - r * 1.05)}" y="${r1(y - r * 0.75)}" width="${r1(r * 2.1)}" height="${r1(r * 0.45)}" rx="${r1(r * 0.2)}" fill="#fff"/><circle cx="${r1(x + r * 1.5)}" cy="${r1(y - r * 1.2)}" r="${r1(r * 0.3)}" fill="#fff"/>`
      : ''
  }`;
}
const DAD = { skin: '#e8b896', hair: '#5a3620', top: '#8f1d2c' };
const MOM = { skin: '#c68e6a', hair: '#2b1a12', top: '#2e7d46' };
const KID = { skin: '#f0c8a8', hair: '#c98b3a', top: '#24407a', hat: true };
const GRAN = { skin: '#e8c0a4', hair: '#e6e2da', top: '#7a4a9c' };

/** Picture contents filling [0, w] × [0, h]. */
const PICTURES = {
  winter: (w, h) => `<rect width="${w}" height="${h}" fill="#1b3160"/>${dots(w, h, [[0.12, 0.18], [0.34, 0.1], [0.52, 0.26], [0.9, 0.42], [0.2, 0.4]])}
<circle cx="${r1(w * 0.76)}" cy="${r1(h * 0.24)}" r="${r1(h * 0.09)}" fill="#fdf3c8"/>
<path d="M0 ${r1(h * 0.72)}Q${r1(w * 0.25)} ${r1(h * 0.54)} ${r1(w * 0.5)} ${r1(h * 0.68)}T${w} ${r1(h * 0.62)}V${h}H0Z" fill="#eef4fb"/>${pine(w * 0.22, h * 0.76, h * 0.3)}${pine(w * 0.34, h * 0.8, h * 0.22)}${pine(w * 0.7, h * 0.7, h * 0.24, '#1f4f3a')}`,
  tree: (w, h) => {
    const cx = w / 2;
    const tier = (top, bottom, hw) => `<path d="M${r1(cx)} ${r1(top)}L${r1(cx + hw)} ${r1(bottom)}H${r1(cx - hw)}Z" fill="#2e7d46"/>`;
    return `<rect width="${w}" height="${h}" fill="#5a1620"/><rect y="${r1(h * 0.84)}" width="${w}" height="${r1(h * 0.16)}" fill="#3a0e14"/>
${tier(h * 0.46, h * 0.86, h * 0.3)}${tier(h * 0.3, h * 0.66, h * 0.23)}${tier(h * 0.16, h * 0.46, h * 0.16)}
${[[-0.12, 0.74, '#e8b931'], [0.14, 0.78, '#8fd6f5'], [0.04, 0.56, '#f2b8c6'], [-0.06, 0.4, '#e8b931']].map(([dx, fy, c]) => `<circle cx="${r1(cx + dx * h)}" cy="${r1(h * fy)}" r="${r1(h * 0.035)}" fill="${c}"/>`).join('')}
<polygon points="${starPoints(h * 0.08, h * 0.035)}" transform="translate(${r1(cx)} ${r1(h * 0.16)})" fill="#e8b931"/>`;
  },
  snowman: (w, h) => {
    const cx = w / 2;
    return `<rect width="${w}" height="${h}" fill="#a9d3ef"/>${dots(w, h, [[0.15, 0.2], [0.8, 0.14], [0.3, 0.5], [0.86, 0.46]])}
<path d="M0 ${r1(h * 0.76)}Q${r1(cx)} ${r1(h * 0.64)} ${w} ${r1(h * 0.76)}V${h}H0Z" fill="#fbfcfd"/>
<circle cx="${r1(cx)}" cy="${r1(h * 0.74)}" r="${r1(h * 0.16)}" fill="#fff" stroke="#cfe0ea" stroke-width=".6"/><circle cx="${r1(cx)}" cy="${r1(h * 0.5)}" r="${r1(h * 0.11)}" fill="#fff" stroke="#cfe0ea" stroke-width=".6"/>
<circle cx="${r1(cx)}" cy="${r1(h * 0.32)}" r="${r1(h * 0.08)}" fill="#fff" stroke="#cfe0ea" stroke-width=".6"/>
<rect x="${r1(cx - h * 0.07)}" y="${r1(h * 0.1)}" width="${r1(h * 0.14)}" height="${r1(h * 0.12)}" fill="#2b2522"/><rect x="${r1(cx - h * 0.11)}" y="${r1(h * 0.21)}" width="${r1(h * 0.22)}" height="${r1(h * 0.03)}" fill="#2b2522"/>
<path d="M${r1(cx)} ${r1(h * 0.33)}l${r1(h * 0.09)} ${r1(h * 0.015)}l${r1(-h * 0.09)} ${r1(h * 0.02)}Z" fill="#f08a24"/>
<path d="M${r1(cx - h * 0.1)} ${r1(h * 0.4)}H${r1(cx + h * 0.1)}V${r1(h * 0.44)}H${r1(cx - h * 0.1)}Z M${r1(cx + h * 0.04)} ${r1(h * 0.42)}v${r1(h * 0.12)}h${r1(h * 0.05)}v${r1(-h * 0.12)}Z" fill="#d62839"/>`;
  },
  poinsettia: (w, h) => {
    const cx = w / 2;
    const cy = h * 0.46;
    const L = h * 0.3;
    const leaf = (deg, len, c) => `<ellipse cx="0" cy="${r1(-len / 2)}" rx="${r1(len * 0.2)}" ry="${r1(len / 2)}" fill="${c}" transform="translate(${r1(cx)} ${r1(cy)}) rotate(${deg})"/>`;
    return `<rect width="${w}" height="${h}" fill="#2b2522"/><path d="M${r1(cx - h * 0.16)} ${r1(h * 0.7)}H${r1(cx + h * 0.16)}L${r1(cx + h * 0.12)} ${h}H${r1(cx - h * 0.12)}Z" fill="#c9a227"/>
${[30, 100, 170, 250, 320].map((d) => leaf(d, L * 1.1, '#2e7d46')).join('')}${[0, 72, 144, 216, 288].map((d) => leaf(d, L, '#d62839')).join('')}
${[36, 108, 180, 252, 324].map((d) => leaf(d, L * 0.7, '#b3202e')).join('')}<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(h * 0.05)}" fill="#e8b931"/>`;
  },
  wreath: (w, h) => {
    const m = Math.min(w, h);
    return `<rect width="${w}" height="${h}" fill="#efe6d6"/><g transform="translate(${r1(w / 2)} ${r1(h / 2)}) scale(${r1(m / 120)})">${wreathBase()}${[[-30, 24], [-14, 34], [30, 22], [36, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#d62839"/>`).join('')}<g transform="translate(0 36) scale(1.6)">${bowShape('#d62839')}</g></g>`;
  },
  ornament: (w, h) => {
    const r = Math.min(w, h) * 0.26;
    const cy = h * 0.58;
    return `<rect width="${w}" height="${h}" fill="#24407a"/><path d="M${r1(w / 2)} 0V${r1(cy - r)}" stroke="#e8b931" stroke-width=".8"/>
<rect x="${r1(w / 2 - r * 0.3)}" y="${r1(cy - r - r * 0.25)}" width="${r1(r * 0.6)}" height="${r1(r * 0.3)}" fill="#e8b931"/><circle cx="${r1(w / 2)}" cy="${r1(cy)}" r="${r1(r)}" fill="#d62839"/>
<path d="M${r1(w / 2 - r)} ${r1(cy)}H${r1(w / 2 + r)}" stroke="#e8b931" stroke-width="${r1(r * 0.25)}"/><circle cx="${r1(w / 2 - r * 0.35)}" cy="${r1(cy - r * 0.4)}" r="${r1(r * 0.2)}" fill="#fff" opacity=".6"/>`;
  },
  snowflake: (w, h) => `<rect width="${w}" height="${h}" fill="#7fa7c9"/>${dots(w, h, [[0.12, 0.2], [0.86, 0.26], [0.2, 0.8], [0.82, 0.78]])}<g transform="translate(${r1(w / 2)} ${r1(h / 2)}) scale(${r1(Math.min(w, h) / 34)})">${snowflakeShape('#fff', 1.6)}</g>`,
  family: (w, h) => {
    const s = h / 40;
    return `<rect width="${w}" height="${h}" fill="#cfe3e8"/><rect y="${r1(h * 0.78)}" width="${w}" height="${r1(h * 0.22)}" fill="#e9f2f5"/>
${pine(w * 0.12, h * 0.8, h * 0.5, '#7fae8f')}${pine(w * 0.9, h * 0.8, h * 0.42, '#7fae8f')}
${person(w * 0.3, h, s, DAD)}${person(w * 0.7, h, s * 0.95, MOM)}${person(w * 0.5, h, s * 0.75, KID)}${person(w * 0.86, h, s * 0.6, { ...KID, skin: '#c68e6a', hair: '#2b1a12', top: '#d62839' })}`;
  },
  portrait: (w, h) => `<rect width="${w}" height="${h}" fill="#f0d9de"/>${person(w / 2, h, h / 32, GRAN)}`,
  couple: (w, h) => `<rect width="${w}" height="${h}" fill="#e3ecd9"/>${person(w * 0.36, h, h / 32, { ...DAD, hat: true })}${person(w * 0.64, h, h / 33, { ...MOM, hat: true })}`,
  child: (w, h) => `<rect width="${w}" height="${h}" fill="#dbe4f3"/>${person(w / 2, h, h / 30, KID)}`,
  dog: (w, h) => {
    const cx = w / 2;
    const cy = h * 0.52;
    const r = h * 0.24;
    return `<rect width="${w}" height="${h}" fill="#f3e3c3"/>
<ellipse cx="${r1(cx - r * 0.9)}" cy="${r1(cy + r * 0.1)}" rx="${r1(r * 0.4)}" ry="${r1(r * 0.85)}" fill="#6b4226" transform="rotate(14 ${r1(cx - r * 0.9)} ${r1(cy)})"/><ellipse cx="${r1(cx + r * 0.9)}" cy="${r1(cy + r * 0.1)}" rx="${r1(r * 0.4)}" ry="${r1(r * 0.85)}" fill="#6b4226" transform="rotate(-14 ${r1(cx + r * 0.9)} ${r1(cy)})"/>
<path d="M${r1(cx - r * 1.1)} ${h}Q${r1(cx)} ${r1(cy + r * 0.6)} ${r1(cx + r * 1.1)} ${h}Z" fill="#c08a56"/><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="#c08a56"/>
<rect x="${r1(cx - r * 0.85)}" y="${r1(cy + r * 0.9)}" width="${r1(r * 1.7)}" height="${r1(r * 0.25)}" rx="${r1(r * 0.12)}" fill="#d62839"/><circle cx="${r1(cx)}" cy="${r1(cy + r * 1.2)}" r="${r1(r * 0.14)}" fill="#e8b931"/>
<ellipse cx="${r1(cx)}" cy="${r1(cy + r * 0.45)}" rx="${r1(r * 0.45)}" ry="${r1(r * 0.32)}" fill="#e6c49a"/><ellipse cx="${r1(cx)}" cy="${r1(cy + r * 0.3)}" rx="${r1(r * 0.16)}" ry="${r1(r * 0.11)}" fill="#2b2522"/>
<circle cx="${r1(cx - r * 0.38)}" cy="${r1(cy - r * 0.15)}" r="${r1(r * 0.11)}" fill="#2b2522"/><circle cx="${r1(cx + r * 0.38)}" cy="${r1(cy - r * 0.15)}" r="${r1(r * 0.11)}" fill="#2b2522"/>`;
  },
};

/** A framed picture with its top-left corner at (x, y): frame in `c`, mat in `a`. */
function framed(x, y, w, h, c, a, picture, border, mat) {
  const inset = border + mat;
  const pw = w - 2 * inset;
  const ph = h - 2 * inset;
  return `<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" fill="#000" opacity=".22"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${shade(c, -0.3)}"/>
<rect x="${x + 0.8}" y="${y + 0.8}" width="${w - 1.6}" height="${h - 1.6}" fill="${c}"/><rect x="${x + 0.8}" y="${y + 0.8}" width="${w - 1.6}" height="1.2" fill="#fff" opacity=".25"/>
<rect x="${x + border}" y="${y + border}" width="${w - 2 * border}" height="${h - 2 * border}" fill="${a}"/>
<g transform="translate(${x + inset} ${y + inset})">${picture(pw, ph)}</g><rect x="${x + inset}" y="${y + inset}" width="${pw}" height="${ph}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".8"/>`;
}

/** A group of frames laid out as [picture, x, y, w, h] around the centre. */
const arrangement = (frames) => (c, a) => frames.map(([pic, x, y, w, h]) => framed(x, y, w, h, c, a, PICTURES[pic], 3, 2.5)).join('');
const painting = (pic) => (c, a) => framed(-40, -32, 80, 64, c, a, PICTURES[pic], 5, 4);

const ARTWORK = [
  { id: 'winter', name: 'Winter Night', accentName: 'Mat', box: [80, 64], draw: painting('winter') },
  { id: 'tree', name: 'Christmas Tree', accentName: 'Mat', box: [80, 64], draw: painting('tree') },
  { id: 'snowman', name: 'Snowman', accentName: 'Mat', box: [80, 64], draw: painting('snowman') },
  { id: 'poinsettia', name: 'Poinsettia', accentName: 'Mat', box: [80, 64], draw: painting('poinsettia') },
  {
    id: 'gallery', name: 'Gallery Wall', accentName: 'Mats', box: [100, 140],
    draw: arrangement([['winter', -50, -70, 56, 42], ['wreath', 12, -70, 38, 38], ['tree', -50, -22, 36, 48], ['snowman', -8, -26, 58, 42], ['ornament', -50, 32, 38, 38], ['snowflake', -6, 22, 56, 40]]),
  },
  {
    id: 'family', name: 'Family Photos', accentName: 'Mats', box: [100, 140],
    draw: arrangement([['family', -46, -70, 92, 54], ['portrait', -50, -10, 38, 44], ['couple', -6, -10, 56, 36], ['child', -46, 40, 32, 30], ['dog', 0, 32, 50, 38]]),
  },
];

// ---------- catalog ----------

const WINDOWED = WINDOWS.map((w) => w.scene);
const FURNISHED = Object.keys(FURNITURE_ART);
// Furniture has a single finish; only its color changes.
const FURNITURE_FINISHES = [{ id: 'paint', name: 'Paint', accent: false }];
const PREVIEW_WINDOW = { x0: 62, x1: 98, top: 28, bottom: 92, floor: 126, arch: false };

/**
 * perScene: each scene keeps its own choice; scenes: limits which scenes offer the part.
 * Values are { style, color, accent }.
 */
export const ROOM_PARTS = [
  { id: 'wall', name: 'Walls', perScene: true, scenes: INDOOR, palette: WALL_COLORS, accentName: 'Pattern', view: '0 0 160 128', options: WALLPAPERS, initial: { style: 'stripes', color: '#1f4442', accent: '#f2efe8' } },
  {
    id: 'floor', name: 'Floor', perScene: true, scenes: INDOOR, palette: FLOOR_COLORS, accentName: 'Second color', view: '0 0 160 128', options: FLOORS,
    initial: { style: 'planks', color: '#7a5136', accent: '#e3d6bd' },
    initialFor: { kitchen: { style: 'checker', color: '#4b525b' }, dining: { style: 'parquet', color: '#a0703f' }, powder: { style: 'checker', color: '#2b2522' }, bedroom: { style: 'carpet', color: '#d8cfbf' }, closet: { style: 'parquet', color: '#d1ab72' }, kidsroom: { style: 'carpet', color: '#e3d6bd' }, craftroom: { style: 'planks', color: '#d1ab72' }, study: { style: 'parquet', color: '#7a5136' }, catroom: { style: 'carpet', color: '#d8cfbf' }, kidsbath: { style: 'checker', color: '#22314f', accent: '#e3d6bd' }, attic: { style: 'rustic', color: '#8a6a4a' } },
  },
  {
    id: 'furniture', name: 'Furniture', perScene: true, scenes: FURNISHED, palette: FURNITURE_COLORS, options: FURNITURE_FINISHES,
    initial: { style: 'paint', color: '#6b4226' },
    initialFor: {
      mantel: { color: '#e6d8c0' }, kitchen: { color: '#9bb39a' }, powder: { color: '#4a6a7c' }, landing: { color: '#8a5a36' }, bedroom: { color: '#7a4a2c' }, closet: { color: '#f3ece0' }, catroom: { color: '#a98bc6' },
    },
  },
  {
    id: 'rug', name: 'Rug', perScene: true, scenes: INDOOR, palette: COLORS, accentName: 'Border', view: '-160 -118 320 236', options: RUGS,
    initial: { style: 'none', color: '#8f1d2c', accent: '#e8b931' }, initialFor: { mantel: { style: 'oval' }, powder: { style: 'fur', color: '#f4f6fa' }, closet: { style: 'round' }, kidsroom: { style: 'round', color: '#2f6fdc', accent: '#f4f6fa' }, study: { style: 'persian' }, catroom: { style: 'fur', color: '#ff6fa8' }, kidsbath: { style: 'oval', color: '#8fd6f5', accent: '#f4f6fa' } },
  },
  { id: 'curtains', name: 'Curtains', perScene: true, scenes: WINDOWED, palette: COLORS, accentName: 'Trim', view: '0 0 160 128', options: CURTAINS, initial: { style: 'none', color: '#8f1d2c', accent: '#e8b931' } },
  { id: 'windowDecor', name: 'Window', perScene: true, scenes: WINDOWED, palette: COLORS, multi: true, view: '0 0 160 128', options: DECOR, initial: { style: 'none', color: MULTI, accent: '#e8b931' } },
  {
    id: 'art', name: 'Wall Art', perScene: true, scenes: Object.keys(ART_SPOTS), palette: FRAME_COLORS, view: '0 0 160 128', options: ARTWORK,
    initial: { style: 'winter', color: '#8a5a36', accent: '#f4efe6' },
  },
  {
    id: 'chandelier', name: 'Chandelier', perScene: true, scenes: Object.keys(CHANDELIERS), palette: CHANDELIER_COLORS, view: '0 0 160 128', options: CHANDELIER_STYLES,
    initial: { style: 'brass', color: '#c9a227', accent: '#f4efe2' }, initialFor: { closet: { style: 'crystal' } },
  },
  { id: 'door', name: 'Door', scenes: ['porch'], palette: DOOR_COLORS, accentName: 'Hardware', view: '0 0 160 128', options: DOOR_STYLES, initial: { style: 'panel', color: '#1f5a3a', accent: '#d8b74a' } },
  { id: 'siding', name: 'Siding', scenes: ['porch'], palette: SIDING_COLORS, accentName: 'Trim', view: '0 0 160 128', options: SIDINGS, initial: { style: 'brick', color: '#9c3b32', accent: '#f2efe8' } },
  { id: 'fence', name: 'Fence', scenes: ['backyard'], palette: FENCE_COLORS, accentName: 'Caps', view: '0 0 160 128', options: FENCE_STYLES, initial: { style: 'picket', color: '#f2efe8', accent: '#b3202e' } },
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

/** Each room's wallpaper in its own segment, shaded along each unbroken stretch of rooms. */
export function wallMarkup(walls) {
  const segments = SCENES.filter((sc) => walls[sc.id]).map((sc) => {
    const v = walls[sc.id];
    return surface(optionOf(ROOM_PART.wall, v), v.color, v.accent, `room-wp-${sc.id}`, sc.x, 0, sc.w, WALL_H);
  }).join('');
  return `${segments}${SPANS.map(([x0, x1]) => `<rect x="${x0}" width="${x1 - x0}" height="${WALL_H}" fill="url(#wall-shade)"/>`).join('')}`;
}

/** Each room's floor in its own segment, with a threshold line where two rooms meet. */
export function floorMarkup(floors) {
  const segments = SCENES.filter((sc) => floors[sc.id]).map((sc) => {
    const v = floors[sc.id];
    const seam = sc.x > 0 ? `<rect x="${sc.x - 1.5}" y="${FLOOR_Y}" width="3" height="${FLOOR_H}" fill="#000" opacity=".2"/>` : '';
    return surface(optionOf(ROOM_PART.floor, v), v.color, v.accent, `room-fl-${sc.id}`, sc.x, FLOOR_Y, sc.w, FLOOR_H) + seam;
  }).join('');
  return `${segments}${SPANS.map(([x0, x1]) => `<rect x="${x0}" y="${FLOOR_Y}" width="${x1 - x0}" height="${FLOOR_H}" fill="url(#floor-shade)"/>
<rect x="${x0}" y="460" width="${x1 - x0}" height="12" fill="#e8dcc8"/><rect x="${x0}" y="470" width="${x1 - x0}" height="2" fill="#000" opacity=".2"/>`).join('')}`;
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

// ---------- tab pictures (in the current colors, viewBox 0 0 32 32) ----------

const outline = 'stroke="#000" stroke-opacity=".22" stroke-width=".8"';
const PART_ICONS = {
  wall: (c, a) => `<rect x="3" y="3" width="26" height="26" rx="5" fill="${c}"/><path d="M10 3.4V28.6M16 3.4V28.6M22 3.4V28.6" stroke="${a}" stroke-width="2.2" opacity=".6"/>
<rect x="3" y="3" width="26" height="26" rx="5" fill="none" ${outline}/>`,
  floor: (c) => `<path d="M2 27L8 9H24L30 27Z" fill="${c}" ${outline}/><path d="M6 15H26M4 21H28" stroke="${shade(c, -0.35)}" stroke-width="1.2"/>
<path d="M13 9L12 15M20 15L21 21M11 21L10 27" stroke="${shade(c, -0.35)}" stroke-width="1.2"/>`,
  furniture: (c) => `<path d="M7 17V8.5Q7 4.5 11 4.5H21Q25 4.5 25 8.5V17Z" fill="${c}" ${outline}/>
<rect x="8" y="16" width="16" height="7.5" rx="2" fill="${shade(c, 0.12)}" ${outline}/>
<rect x="3" y="12.5" width="6" height="12.5" rx="3" fill="${shade(c, -0.12)}" ${outline}/><rect x="23" y="12.5" width="6" height="12.5" rx="3" fill="${shade(c, -0.12)}" ${outline}/>
<path d="M6 25.5V28.5M26 25.5V28.5" stroke="${shade(c, -0.45)}" stroke-width="2.6" stroke-linecap="round"/>`,
  rug: (c, a) => `<ellipse cx="16" cy="17" rx="14.5" ry="9.5" fill="${a}" ${outline}/><ellipse cx="16" cy="17" rx="11.5" ry="7" fill="${c}"/>`,
  curtains: (c, a) => `<rect x="9" y="6" width="14" height="21" fill="#2a4478"/><rect x="4" y="3.5" width="24" height="2.6" rx="1.3" fill="${GOLD}"/>
<path d="M5 6H13.5Q11 16 13.5 28H5Z" fill="${c}" ${outline}/><path d="M27 6H18.5Q21 16 18.5 28H27Z" fill="${c}" ${outline}/>
<path d="M5 17H12M27 17H20" stroke="${a}" stroke-width="2.2"/>`,
  windowDecor: (c, a) => `<rect x="5" y="4" width="22" height="24" rx="1" fill="#2a4478" stroke="#efe3cc" stroke-width="2.4"/><path d="M16 4V28M5 16H27" stroke="#efe3cc" stroke-width="1.4"/>
<circle cx="16" cy="16" r="6.2" fill="none" stroke="${solid(c, '#2e9e55')}" stroke-width="3.4"/><circle cx="16" cy="22.4" r="2" fill="${a}"/>`,
  art: (c, a) => `<rect x="4" y="6" width="24" height="20" rx="1.5" fill="${c}" ${outline}/><rect x="7.5" y="9.5" width="17" height="13" fill="${a}"/>
<path d="M7.5 22.5L13 15L17 20L19.5 17L24.5 22.5Z" fill="#6f8f73"/><circle cx="20" cy="13" r="1.8" fill="#e8b931"/>`,
  door: (c, a) => `<rect x="8" y="3" width="16" height="26" rx="1.5" fill="${c}" ${outline}/><rect x="10.5" y="6" width="11" height="9" rx="1" fill="none" stroke="${shade(c, -0.3)}" stroke-width="1.2"/>
<rect x="10.5" y="17" width="11" height="9" rx="1" fill="none" stroke="${shade(c, -0.3)}" stroke-width="1.2"/><circle cx="21.2" cy="16" r="1.7" fill="${a}"/>`,
  siding: (c, a) => `<rect x="3" y="3" width="26" height="26" rx="4" fill="${c}" ${outline}/><path d="M3 9.5H29M3 16H29M3 22.5H29" stroke="${shade(c, -0.25)}" stroke-width="1.4"/>
<path d="M5 3.4V28.6M27 3.4V28.6" stroke="${a}" stroke-width="3.4"/>`,
  fence: (c, a) => `<rect x="2" y="13" width="28" height="3.4" fill="${shade(c, -0.14)}"/><rect x="2" y="21" width="28" height="3.4" fill="${shade(c, -0.14)}"/>
${[4, 11, 18, 25].map((x) => `<path d="M${x} 29V9L${x + 1.8} 6L${x + 3.6} 9V29Z" fill="${c}" ${outline}/>`).join('')}<path d="M2 29H30" stroke="#dbe6f1" stroke-width="2.4" stroke-linecap="round"/>
<path d="M11 6.6H17.6L14.3 2Z" fill="${a}" ${outline}/>`,
  chandelier: (c, a) => `<path d="M16 1V11" stroke="${shade(c, -0.3)}" stroke-width="1.6"/><path d="M4.5 16Q4.5 23 16 23Q27.5 23 27.5 16M16 10V23" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
${[4.5, 16, 27.5].map((x) => `<rect x="${x - 1.6}" y="${x === 16 ? 6 : 11}" width="3.2" height="5" fill="${a}"/><circle cx="${x}" cy="${x === 16 ? 4 : 9}" r="1.8" fill="#ffcf7a"/>`).join('')}`,
};

/** The picture on a room styling tab, in the colors it currently has. */
export const partIcon = (part, v) => PART_ICONS[part.id](v.color, v.accent);

/** One scene's furniture artwork in its chosen color. */
export const furnitureMarkup = (scene, v) => FURNITURE_ART[scene](v.color);

export function chandeliersMarkup(chandeliers) {
  return Object.entries(chandeliers)
    .map(([scene, v]) => {
      const p = CHANDELIERS[scene];
      return `<g transform="translate(${p.x} ${p.y})">${optionOf(ROOM_PART.chandelier, v).draw(v.color, v.accent, p.y)}</g>`;
    })
    .join('');
}

export function artMarkup(art) {
  return Object.entries(art)
    .map(([scene, v]) => {
      const p = ART_SPOTS[scene];
      return `<g transform="translate(${p.x} ${p.y})">${optionOf(ROOM_PART.art, v).draw(v.color, v.accent)}</g>`;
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
    case 'fence':
      return `<rect width="160" height="128" fill="url(#sky-g)"/><rect y="104" width="160" height="24" fill="#eef4fb"/><g transform="translate(-20 106) scale(1.15)">${opt.draw(v.color, v.accent)}</g>`;
    case 'siding':
      return `${surface(opt, v.color, v.accent, `pv-siding-${opt.id}`, 0, 0, 160, 128)}<rect x="46" y="26" width="68" height="76" fill="${v.accent}"/><rect x="52" y="32" width="56" height="64" fill="#f3b45c"/>
<path d="M80 32V96M52 64H108" stroke="${v.accent}" stroke-width="4"/><rect x="40" y="102" width="80" height="7" fill="${v.accent}"/>`;
    case 'art': {
      const s = r1(Math.min(144 / opt.box[0], 116 / opt.box[1]));
      return `<rect width="160" height="128" fill="#2a5250"/><g transform="translate(80 64) scale(${s})">${opt.draw(v.color, v.accent)}</g>`;
    }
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
