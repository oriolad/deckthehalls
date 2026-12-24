// The house map: a cutaway dollhouse of the ground floor, seen from above and to one side.
// Walls and furniture fronts reuse the live scene artwork (through <use>), so the map always shows the
// current colors and decorations. Rooms are laid out in scene units: x along the back wall, y from the
// back wall towards the viewer, z up.
import { MULTI, bulbs, caneShape, shade, wreathBase } from './items.js';
import { ROOM_PART, optionOf, surface } from './room.js';
import { SCENES, VIEW_W } from './scene.js';

const EX = [0.94, 0.2];
const EY = [-0.13, 0.72];
const EZ = 0.76;
const WALL = 410; // wall height: the scenes' top 60 units are cut away
const WALL_FOOT = 470; // scene y where walls meet the floor
const DEPTH = 710; // row pitch; each row's back wall hides the front of the floor behind it
const FRONT_DEPTH = 330; // the front row has nothing before it
const SEEN = DEPTH - Math.round((WALL * EZ) / EY[1]); // depth of floor left visible
const ROWS = 4;
const BASE = 40;
const CAP = '#f3ead8';

// Rooms wrap around the house in the order the camera pans through them; the front yard fills the last cell.
// Upstairs rooms float one storey up over the back of the house, clear of the ground floor's walls; the
// bedroom's closet juts out past the house's right side. The attic floats another storey up, over the landing.
const CELLS = { tree: [0, 3], mantel: [0, 2], stairs: [0, 1], kitchen: [0, 0], dining: [1, 0], photo: [1, 1], powder: [1, 2], landing: [0, 0], bedroom: [1, 0], closet: [2, 0], attic: [0, 0] };
const COLS = Math.max(...Object.values(CELLS).map(([col]) => col)) + 1;
const YARD = [1, 3];
const STOREY = 760; // height of a floor above the one below, in the exploded view
const SLAB = 24; // thickness of an upstairs floor
const BEDROOM_FOOT = 574; // scene y where the bed's legs meet the floor
const FORM_FOOT = 536; // scene y where the closet's dress form podium meets the floor
const FORM_DEPTH = 150; // how far the dress form stands in front of the closet's back wall

const r1 = (n) => Math.round(n * 10) / 10;
const project = (x, y, z = 0) => [r1(x * EX[0] + y * EY[0]), r1(x * EX[1] + y * EY[1] - z * EZ)];
const originOf = ([col, row], level = 0) => project(col * VIEW_W, row * DEPTH, level * STOREY);

const TOTAL_DEPTH = (ROWS - 1) * DEPTH + FRONT_DEPTH;
const TOP_LEVEL = Math.max(...SCENES.map((s) => s.floor ?? 0));
const VIEW = {
  x: project(0, TOTAL_DEPTH)[0] - 40,
  y: project(0, 0, TOP_LEVEL * STOREY + WALL)[1] - 40,
};
VIEW.w = Math.ceil(project(COLS * VIEW_W, 0)[0] + 40 - VIEW.x);
VIEW.h = Math.ceil(project(2 * VIEW_W, TOTAL_DEPTH, -BASE)[1] + 30 - VIEW.y);

// ---------- primitives (all in a room's own coordinates) ----------

const poly = (pts, fill, extra = '') => `<path d="M${pts.map((p) => project(...p).join(' ')).join('L')}Z" fill="${fill}"${extra}/>`;

/** A solid block: top, front and right faces are the ones in view. */
function block(x, y, z, w, d, h, c, { top = shade(c, 0.12), side = shade(c, -0.22) } = {}) {
  const [X, Y, Z] = [x + w, y + d, z + h];
  return `${poly([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], top)}${poly([[X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z]], side)}${poly([[x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]], c)}`;
}

/** Scene artwork standing upright `y` in front of the back wall; `foot` is the scene y that touches the floor. */
function upright(y, inner, foot = WALL_FOOT) {
  const [px, py] = project(0, y);
  return `<g transform="matrix(${EX[0]} ${EX[1]} 0 ${EZ} ${px} ${py}) translate(0 ${-foot})">${inner}</g>`;
}

/** Artwork lying flat on the floor. */
const flat = (inner) => `<g transform="matrix(${EX[0]} ${EX[1]} ${EY[0]} ${EY[1]} 0 0)">${inner}</g>`;

/** Artwork facing the viewer, standing on its origin. */
function standing(x, y, z, inner, scale = 0.9) {
  return `<g transform="translate(${project(x, y, z).join(' ')}) scale(${scale})">${inner}</g>`;
}

const use = (id) => `<use href="#${id}"/>`;

/** The part [x0, y0, x1, y1] of a scene's live artwork. `world` ids are drawn in house coordinates, `local` ones in the scene's own. */
function cutout(scene, name, [x0, y0, x1, y1], world, local = []) {
  const id = `map-clip-${scene.id}-${name}`;
  return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath>
<g clip-path="url(#${id})">${local.map(use).join('')}<g transform="translate(${-scene.x} 0)">${world.map(use).join('')}</g></g>`;
}

// ---------- furniture ----------

function diningTable(cloth) {
  const wood = '#7a4a2c';
  const leg = (x, y) => block(x, y, 0, 12, 12, 76, '#5a3620');
  const chair = (x) => `${block(x - 24, 92, 0, 48, 8, 118, '#5a3620')}${block(x - 24, 100, 0, 48, 28, 48, '#6b4226')}`;
  const legs = `${leg(76, 136)}${leg(312, 136)}${leg(76, 226)}${leg(312, 226)}`;
  const board = block(68, 130, 76, 264, 112, 10, wood);
  if (!cloth) return `${chair(130)}${chair(270)}${legs}${board}`;
  const { color: c, accent: a } = cloth;
  const hem = [[64, 246, 40], [336, 246, 40], [336, 126, 40]].map((p) => project(...p).join(' ')).join('L');
  return `${chair(130)}${chair(270)}${legs}${block(64, 126, 40, 272, 120, 48, shade(c, -0.08), { top: c, side: shade(c, -0.25) })}
<path d="M${hem}" fill="none" stroke="${a ?? shade(c, 0.4)}" stroke-width="6"/>`;
}

/** What each room holds between its back wall and the things standing on its floor. */
const FURNITURE = {
  tree: () => standing(200, 140, 0, `<g transform="translate(-200 -492)">${['art-tree', 'l-garlands', 'l-ornaments', 'l-toppers'].map(use).join('')}</g>`),
  mantel: (s, room) => {
    const c = room.wall.color;
    return `${block(78, 0, 0, 244, 50, WALL, c)}${block(64, 0, 0, 272, 50, 166, '#e6d8c0')}${block(44, 0, 164, 312, 50, 18, '#7a4a2c')}
${upright(50, cutout(s, 'chimney', [78, 60, 322, 470], ['room-wall']))}
${upright(50, cutout(s, 'hearth', [0, 60, 400, 480], ['art-mantel', 'l-wreaths', 'l-figures', 'l-stockings', 'l-mgarlands', 'l-accents']))}`;
  },
  stairs: (s) => upright(50, cutout(s, 'flight', [0, 40, 400, 470], ['art-stairs', 'l-runners', 'l-mgarlands', 'l-newel', 'l-accents'])),
  kitchen: (s) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 300], ['art-kitchen', 'l-mgarlands', 'l-accents']))}
${block(0, 0, 0, 400, 60, 166, '#9bb39a', { top: '#c99566' })}${upright(60, cutout(s, 'counter', [0, 294, 400, 460], ['art-kitchen', 'l-accents']), 460)}`,
  dining: (s, room, items) => `${upright(0, cutout(s, 'mirror', [0, 60, 280, 336], ['l-accents'], ['art-dining-wall']))}
${block(18, 0, 0, 100, 40, 134, '#6b4226')}${block(290, 0, 0, 96, 40, 330, '#6b4226')}
${upright(40, cutout(s, 'sideboard', [12, 336, 124, 462], [], ['art-dining-wall']))}${upright(40, cutout(s, 'hutch', [284, 138, 392, 462], [], ['art-dining-wall']))}
${diningTable(items.find((it) => it.cat === 'tablecloths'))}`,
  photo: (s) => upright(60, cutout(s, 'set', [0, 50, 400, 570], ['art-photo', 'l-backdrops', 'l-studiolights', 'l-accents']), 482),
  // The stairwell is an opening in the floor; the door, hall table and balustrade stand along the back wall.
  landing: (s) => `${flat(`<rect width="150" height="${SEEN}" fill="#2a1d15"/>`)}${upright(30, cutout(s, 'hall', [0, 60, 400, 472], ['room-art', 'art-landing', 'l-accents']))}`,
  bedroom: (s) => upright(40, cutout(s, 'room', [0, 60, 400, 576], ['art-bedroom', 'l-bedding', 'l-headboard', 'l-pajamas', 'l-accents']), BEDROOM_FOOT),
  attic: (s) => upright(20, cutout(s, 'gable', [0, 60, 400, 472], ['art-attic', 'l-accents'])),
  closet: (s) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 470], ['l-mgarlands', 'l-wardrobe', 'l-accents'], ['art-closet-wall']))}
${block(24, 0, 0, 104, 30, 120, '#f3ece0')}${upright(30, cutout(s, 'dresser', [18, 348, 134, 472], [], ['art-closet-dresser']))}
${upright(FORM_DEPTH, cutout(s, 'form', [110, 150, 290, 546], ['l-outfits', 'l-wraps', 'l-hats'], ['art-closet-form']), FORM_FOOT)}`,
  powder: (s) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 462], ['l-mgarlands', 'l-accents'], ['art-powder-wall']))}${upright(0, cutout(s, 'trims', [118, 60, 400, 440], ['l-fixtures']))}
${upright(60, cutout(s, 'toilet', [18, 322, 112, 500], ['l-fixtures'], ['art-powder-front']), 492)}
${block(126, 0, 20, 168, 50, 106, '#4a6a7c')}${block(118, 0, 126, 184, 50, 14, '#f4f1ec')}${upright(50, cutout(s, 'vanity', [116, 270, 304, 486], [], ['art-powder-front']), 480)}`,
};

/** Where something standing in a scene sits in its room: [depth, height]. */
function restingPlace(scene, x, y) {
  if (scene.id === 'dining' && y >= 440 && y <= 490) return [138 + ((y - 448) / 36) * 92, 88]; // table top
  if (scene.id === 'bedroom' && y < 540) return [44, BEDROOM_FOOT - y]; // bed and nightstands, on the room's cutout
  if (y >= 484) return [Math.min(SEEN, 130 + ((y - 484) / 124) * (SEEN - 130)), 0]; // floor
  const z = WALL_FOOT - y;
  switch (scene.id) {
    case 'stairs': return [52, z];
    case 'landing': return [30, z];
    case 'kitchen': return y > 250 ? [36, 166] : [10, z];
    case 'dining': return [28, z];
    case 'powder':
      if (y === 328) return [60, 164]; // toilet tank
      return y === 340 ? [38, 140] : [10, z];
    case 'closet': return y === 350 ? [15, 120] : [10, z]; // dresser top, or a wardrobe shelf
    case 'attic': return [20, z]; // trunk lid or the top box
    default: return [60, z];
  }
}

/** Decorations standing in the room, back to front; photo booth props float at the height they are held. */
function standingItems(scene, items, artOf) {
  return items
    .filter((it) => it.layer === 'floor' || it.layer === 'booth')
    .map((it) => ({ it, at: it.layer === 'booth' ? [110, Math.max(0, WALL_FOOT - it.y)] : restingPlace(scene, it.x - scene.x, it.y) }))
    .sort((a, b) => a.at[0] - b.at[0])
    .map(({ it, at }) => standing(it.x - scene.x, ...at, artOf(it)))
    .join('');
}

// ---------- rooms ----------

function roomArt(scene, room, items, artOf, current) {
  const cell = CELLS[scene.id];
  const [col, row] = cell;
  const level = scene.floor ?? 0;
  // Nothing stands in front of an upstairs room, so its floor ends where a ground floor room's is hidden.
  const depth = level ? SEEN : row === ROWS - 1 ? FRONT_DEPTH : DEPTH;
  const wall = room.wall.color;
  const floor = room.floor[scene.id];
  const rug = room.rug[scene.id];
  const outer = col === 0 ? block(-14, -14, 0, 14, depth + 14, WALL, CAP, { top: CAP, side: shade(wall, -0.3) }) : '';
  const divider = col === 0 ? '' : block(-6, 0, 0, 12, depth, 30, shade(CAP, -0.12), { top: CAP });
  const seen = Math.min(depth, SEEN);
  const outline = [[0, 0], [VIEW_W, 0], [VIEW_W, seen], [0, seen]];
  const slab = level ? block(-14, -14, -SLAB, VIEW_W + 14, depth + 14, SLAB, '#d9e4ee', { top: CAP }) : '';
  return `<g transform="translate(${originOf(cell, level).join(' ')})"><g class="map-art">
${slab}${outer}${flat(surface(optionOf(ROOM_PART.floor, floor), floor.color, floor.accent, `map-floor-${scene.id}`, 0, 0, VIEW_W, depth))}
${flat(`<g transform="translate(200 ${SEEN * 0.66}) scale(.95 2.2)">${optionOf(ROOM_PART.rug, rug).draw(rug.color, rug.accent)}</g>`)}
${block(0, -14, 0, VIEW_W, 14, WALL, wall, { top: CAP, side: CAP })}${upright(0, cutout(scene, 'back', [0, 60, 400, 470], ['room-wall', 'art-windows', 'room-floor', 'room-windows']))}${divider}
${current ? poly(outline, 'none', ' stroke="#ffd766" stroke-width="10" stroke-linejoin="round"') : ''}
${FURNITURE[scene.id](scene, room, items)}${standingItems(scene, items, artOf)}</g>
<path class="map-hit" data-room="${scene.id}" d="M${[[0, 0, WALL], [VIEW_W, 0, WALL], [VIEW_W, 0], [VIEW_W, seen], [0, seen], [0, 0]].map((p) => project(...p).join(' ')).join('L')}Z"/></g>`;
}

/** The front of the house: the garden with the front door behind it. */
function frontYard() {
  const window = (x) => `<rect x="${x}" y="236" width="76" height="108" fill="#ffdf95"/><path d="M${x + 38} 236V344M${x} 290H${x + 76}" stroke="#fff" stroke-width="5"/><rect x="${x}" y="236" width="76" height="108" fill="none" stroke="#fff" stroke-width="8"/><rect x="${x - 8}" y="344" width="92" height="10" fill="#fff"/>`;
  const pine = (h) => `<rect x="-6" y="-18" width="12" height="18" fill="#5a3a24"/>${[[0, 0.34], [0.24, 0.27], [0.48, 0.2]]
    .map(([up, half]) => `<path d="M0 ${r1(-h * (up + 0.52))}L${r1(h * half)} ${r1(-14 - h * up)}H${r1(-h * half)}Z" fill="#23683d"/><path d="M0 ${r1(-h * (up + 0.52))}L${r1(h * half * 0.45)} ${r1(-h * (up + 0.3))}Q0 ${r1(-h * (up + 0.36))} ${r1(-h * half * 0.45)} ${r1(-h * (up + 0.3))}Z" fill="#fff"/>`)
    .join('')}`;
  const eaves = Array.from({ length: 41 }, (_, i) => [i * 10, 72 + Math.abs(Math.sin((i * Math.PI) / 8)) * 16]);
  const lamp = `<rect x="-4" y="-150" width="8" height="150" fill="#26302f"/><circle cy="-166" r="44" fill="#ffcf7a" class="halo"/><rect x="-13" y="-184" width="26" height="34" rx="4" fill="#ffe7a3" stroke="#26302f" stroke-width="5"/><path d="M-18 -184H18L0 -202Z" fill="#26302f"/>`;
  const snowman = `<circle cy="-30" r="32" fill="#fff" stroke="#c4d4e2" stroke-width="2"/><circle cy="-78" r="24" fill="#fff" stroke="#c4d4e2" stroke-width="2"/><circle cy="-114" r="18" fill="#fff" stroke="#c4d4e2" stroke-width="2"/>
<path d="M-19 -98Q0 -90 19 -98V-90Q0 -82 -19 -90Z" fill="#d62839"/><path d="M8 -92L20 -90L18 -62L8 -64Z" fill="#d62839"/><circle cx="-6" cy="-118" r="2.6" fill="#26262a"/><circle cx="7" cy="-118" r="2.6" fill="#26262a"/><path d="M0 -113L16 -109L0 -107Z" fill="#f08a24"/>
<rect x="-22" y="-134" width="44" height="6" rx="2" fill="#26262a"/><rect x="-14" y="-156" width="28" height="24" fill="#26262a"/><path d="M-22 -80L-48 -100M22 -80L48 -96" stroke="#6b4226" stroke-width="4" stroke-linecap="round"/>`;
  return `<g class="map-art" transform="translate(${originOf(YARD).join(' ')})">
${poly([[0, 0], [VIEW_W, 0], [VIEW_W, FRONT_DEPTH], [0, FRONT_DEPTH]], '#eef4fb')}${poly([[158, 0], [242, 0], [262, FRONT_DEPTH], [138, FRONT_DEPTH]], '#c8cfd6')}
${block(0, -14, 0, VIEW_W, 14, WALL, '#9c3b32', { top: CAP, side: CAP })}
${upright(0, `<path d="${Array.from({ length: 18 }, (_, i) => `M0 ${82 + i * 22}H400`).join('')}" stroke="#7d2b25" stroke-width="2.4"/><path d="M0 60H400V76Q380 90 360 78T300 82T240 77T170 84T100 78T40 84T0 78Z" fill="#fff"/>
${window(34)}${window(290)}<rect x="146" y="218" width="108" height="252" fill="#fff"/><rect x="156" y="228" width="88" height="242" fill="#1f5a3a"/><path d="M168 350H232V456H168Z M168 240H232V338H168Z" fill="none" stroke="#17442c" stroke-width="4"/><circle cx="232" cy="362" r="5" fill="#d8b74a"/>
<g transform="translate(200 292) scale(.6)">${wreathBase()}<circle cy="38" r="9" fill="#d62839"/></g>${bulbs(eaves, MULTI, 2)}`)}
${block(140, 0, 0, 120, 44, 20, '#b9b2a6')}
${standing(48, 90, 0, pine(190))}${standing(356, 120, 0, pine(160))}${standing(316, 235, 0, snowman)}${standing(110, 215, 0, lamp)}
${[130, 278].map((x) => standing(x, 80, 26, `<g transform="scale(2)">${caneShape('#d62839')}</g>`)).join('')}</g>`;
}

// ---------- the map ----------

/**
 * The whole map as an SVG document fragment. `items` are the placed decorations with their `scene`, `cat`
 * and draw `layer`; `artOf` draws one around its own origin.
 */
export function mapMarkup(room, items, artOf, currentId) {
  const rooms = SCENES.map((s) => ({ cell: CELLS[s.id], level: s.floor ?? 0, art: () => roomArt(s, room, items.filter((it) => it.scene === s.id), artOf, s.id === currentId) }));
  const parts = [...rooms, { cell: YARD, level: 0, art: frontYard }].sort((a, b) => a.level - b.level || a.cell[1] - b.cell[1] || a.cell[0] - b.cell[0]);
  return `<svg viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" aria-hidden="true">
${block(-14, -14, -BASE, 2 * VIEW_W + 14, TOTAL_DEPTH + 14, BASE, '#d9e4ee', { top: '#eef4fb' })}${parts.map((p) => p.art()).join('')}</svg>`;
}

/** Where a room's label goes, as percentages of the map: over the front of its visible floor. */
export function labelSpot(sceneId) {
  const [ox, oy] = originOf(CELLS[sceneId], SCENES.find((s) => s.id === sceneId).floor ?? 0);
  const [x, y] = project(VIEW_W / 2, SEEN);
  return { left: r1(((ox + x - VIEW.x) / VIEW.w) * 100), top: r1(((oy + y - VIEW.y) / VIEW.h) * 100) };
}

export const MAP_ASPECT = VIEW.w / VIEW.h;
