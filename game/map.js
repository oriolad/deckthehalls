// The house map: a cutaway dollhouse of the ground floor, seen from above and to one side.
// Walls and furniture fronts reuse the live scene artwork (through <use>), so the map always shows the
// current colors and decorations. Rooms are laid out in scene units: x along the back wall, y from the
// back wall towards the viewer, z up.
import { shade, tone } from './items.js';
import { ROOM_PART, optionOf, surface } from './room.js';
import { BACKYARD, PORCH, SCENES, SNOWMAN, VIEW_W } from './scene.js';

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

// Rooms wrap around the house in the order the camera pans through them, ending out front in the yard before
// the front door. Upstairs rooms float one storey up over the back of the house, clear of the ground floor's
// walls; the bedroom's closet juts out past the house's right side and the book nook sits one row further
// back, behind the landing. The kids' room sits behind the closet, the study beside it, and the wrapping room
// behind the study, with the cat room in front of the study and the kids' bath on its far side. The attic floats
// another storey up, over the bedroom, clear of the book nook and kids' room.
// The snowman yard lies round the side of the house, beside the front yard.
const CELLS = {
  tree: [0, 3], mantel: [0, 2], stairs: [0, 1], kitchen: [0, 0], dining: [1, 0], photo: [1, 1], powder: [1, 2], porch: [1, 3], backyard: [2, 3],
  landing: [0, 0], bedroom: [1, 0], closet: [2, 0], booknook: [0, -1], kidsroom: [2, -1], craftroom: [3, -1], study: [3, 0], catroom: [3, 1], kidsbath: [4, 0], attic: [1, 0],
};
const STOREY = 760; // height of a floor above the one below, in the exploded view
const SLAB = 24; // thickness of an upstairs floor
const BEDROOM_FOOT = 574; // scene y where the bed's legs meet the floor
const NOOK_FOOT = 522; // scene y where the armchair and side table meet the floor
const NOOK_TABLE_Y = 444; // scene y of the book nook's side table top
const FORM_FOOT = 536; // scene y where the closet's dress form podium meets the floor
const FORM_DEPTH = 150; // how far the dress form stands in front of the closet's back wall
const BUNK_DEPTH = 60; // how far the kids' bunk bed stands in front of the back wall
const TRAIN_FOOT = 588; // scene y of the front of the kids' train track
const CRAFT_FOOT = 522; // scene y where the wrapping room's worktable meets the floor
const CRAFT_TABLE_DEPTH = 120;
const DESK_Y = 376; // scene y of the study desk's top
const CHAIR_FOOT = 542; // scene y where the study chair's casters meet the floor
const VANITY_Y = 372; // scene y of the cat room's grooming vanity top
const TUB_RIM = 396; // scene y of the kids' bath tub's rim
const TUB_FOOT = 500; // scene y where the tub's feet meet the floor
const TUB_DEPTH = 40; // how far the tub stands in front of the back wall
const STEP_H = PORCH.step.foot - PORCH.step.front; // the doorstep's step and landing each rise one riser
const STOOP_H = PORCH.landing.foot - PORCH.landing.front + STEP_H;
const LAWN_BACK = BACKYARD.ground + 20; // scene y of the front of the snowman yard's fence
const SNOW_FOOT = SNOWMAN.y + SNOWMAN.foot; // scene y where the snowman meets the snow

const r1 = (n) => Math.round(n * 10) / 10;
const project = (x, y, z = 0) => [r1(x * EX[0] + y * EY[0]), r1(x * EX[1] + y * EY[1] - z * EZ)];
const originOf = ([col, row], level = 0) => project(col * VIEW_W, row * DEPTH, level * STOREY);

const TOTAL_DEPTH = (ROWS - 1) * DEPTH + FRONT_DEPTH;
// Every room's back wall: its top left corner sets the top of the map, its foot on the right the right edge.
const BACKS = SCENES.map((s) => ({ col: CELLS[s.id][0], row: CELLS[s.id][1], level: s.floor ?? 0 }));
const VIEW = {
  x: project(0, TOTAL_DEPTH)[0] - 40,
  y: Math.min(...BACKS.map((b) => project(b.col * VIEW_W, b.row * DEPTH, b.level * STOREY + WALL)[1])) - 40,
};
VIEW.w = Math.ceil(Math.max(...BACKS.map((b) => project((b.col + 1) * VIEW_W, b.row * DEPTH)[0])) + 40 - VIEW.x);
// The ground floor's front right corner sets the bottom: the house's, or the snowman yard's beside it.
const GROUND_COLS = Math.max(...SCENES.filter((s) => !s.floor).map((s) => CELLS[s.id][0])) + 1;
VIEW.h = Math.ceil(project(GROUND_COLS * VIEW_W + 14, TOTAL_DEPTH, -BASE)[1] + 30 - VIEW.y);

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

function diningTable(cloth, wood) {
  const mid = tone(wood, 0.84);
  const leg = (x, y) => block(x, y, 0, 12, 12, 76, mid);
  const chair = (x) => `${block(x - 24, 92, 0, 48, 8, 118, mid)}${block(x - 24, 100, 0, 48, 28, 48, wood)}`;
  const legs = `${leg(76, 136)}${leg(312, 136)}${leg(76, 226)}${leg(312, 226)}`;
  const board = block(68, 130, 76, 264, 112, 10, tone(wood, 1.14));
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
    return `${block(78, 0, 0, 244, 50, WALL, c)}${block(64, 0, 0, 272, 50, 166, room.furniture.mantel.color)}${block(44, 0, 164, 312, 50, 18, '#7a4a2c')}
${upright(50, cutout(s, 'chimney', [78, 60, 322, 470], ['room-wall']))}
${upright(50, cutout(s, 'hearth', [0, 60, 400, 480], ['art-mantel', 'l-wreaths', 'l-figures', 'l-stockings', 'l-mgarlands', 'l-accents']))}`;
  },
  stairs: (s) => upright(50, cutout(s, 'flight', [0, 40, 400, 470], ['art-stairs', 'l-runners', 'l-mgarlands', 'l-newel', 'l-accents'])),
  kitchen: (s, room) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 300], ['art-kitchen', 'l-mgarlands', 'l-accents']))}
${block(0, 0, 0, 400, 60, 166, room.furniture.kitchen.color, { top: '#c99566' })}${upright(60, cutout(s, 'counter', [0, 294, 400, 460], ['art-kitchen', 'l-accents']), 460)}`,
  dining: (s, room, items) => {
    const wood = room.furniture.dining.color;
    return `${upright(0, cutout(s, 'mirror', [0, 60, 280, 336], ['l-accents'], ['art-dining-wall']))}
${block(18, 0, 0, 100, 40, 134, wood)}${block(290, 0, 0, 96, 40, 330, wood)}
${upright(40, cutout(s, 'sideboard', [12, 336, 124, 462], [], ['art-dining-wall']))}${upright(40, cutout(s, 'hutch', [284, 138, 392, 462], [], ['art-dining-wall']))}
${diningTable(items.find((it) => it.cat === 'tablecloths'), wood)}`;
  },
  photo: (s) => upright(60, cutout(s, 'set', [0, 50, 400, 570], ['art-photo', 'l-backdrops', 'l-studiolights', 'l-accents']), 482),
  // The stairwell is an opening in the floor; the door, hall table and balustrade stand along the back wall.
  landing: (s) => `${flat(`<rect width="150" height="${SEEN}" fill="#2a1d15"/>`)}${upright(30, cutout(s, 'hall', [0, 60, 400, 472], ['room-art', 'art-landing', 'l-accents']))}`,
  bedroom: (s) => upright(40, cutout(s, 'room', [0, 60, 400, 576], ['art-bedroom', 'l-bedding', 'l-headboard', 'l-pajamas', 'l-accents']), BEDROOM_FOOT),
  attic: (s) => upright(20, cutout(s, 'gable', [0, 60, 400, 472], ['art-attic', 'l-accents'])),
  // Bookcases stand against the back wall; the armchair and the lamp's side table stand out in the room.
  booknook: (s, room) => `${[10, 268].map((x) => block(x, 0, 0, 122, 26, WALL, room.furniture.booknook.color)).join('')}${upright(26, cutout(s, 'cases', [0, 60, 400, 472], ['l-shelftrims', 'l-accents'], ['art-booknook-cases']))}
${upright(80, cutout(s, 'chair', [108, 300, 372, 528], ['l-throws'], ['art-booknook-front']), NOOK_FOOT)}`,
  // Bunks stand out from the left wall, the toy shelf against the right; the train runs round the floor.
  kidsroom: (s) => `${upright(0, cutout(s, 'wall', [0, 40, 400, 340], ['l-accents'], ['art-kidsroom-wall']))}
${block(296, 0, 0, 90, 34, 130, '#f3ece0')}${upright(34, cutout(s, 'shelf', [290, 336, 392, 472], [], ['art-kidsroom-shelf']))}
${upright(BUNK_DEPTH, cutout(s, 'bunks', [0, 136, 212, 476], ['l-bunkbedding'], ['art-kidsroom-bunks']))}
${upright(SEEN - 60, cutout(s, 'train', [130, 500, 372, 600], ['l-toytrains']), TRAIN_FOOT)}`,
  craftroom: (s) => `${upright(0, cutout(s, 'wall', [0, 40, 400, 340], ['l-craftline', 'l-paperrolls', 'l-accents'], ['art-craftroom-wall']))}
${upright(CRAFT_TABLE_DEPTH, cutout(s, 'table', [76, 384, 324, 526], [], ['art-craftroom-table']), CRAFT_FOOT)}`,
  // The desk stands against the back wall; its chair out in the room.
  study: (s) => `${upright(0, cutout(s, 'wall', [0, 40, 400, 372], ['l-corkboard', 'l-accents'], ['art-study-wall']))}
${block(66, 0, 0, 268, 44, WALL_FOOT - DESK_Y, '#5a3620', { top: '#6b4226' })}${upright(44, cutout(s, 'desk', [60, 296, 340, 474], [], ['art-study-desk']))}
${upright(110, cutout(s, 'chair', [136, 396, 264, 548], ['l-chaircovers'], ['art-study-chair']), CHAIR_FOOT)}`,
  // The cat tree stands in the left corner, the vanity against the back wall under its mirror.
  catroom: (s, room) => {
    const wood = room.furniture.catroom.color;
    return `${upright(0, cutout(s, 'wall', [0, 30, 400, 470], ['room-catname', 'l-accents'], ['art-catroom-wall']))}
${block(12, 0, 0, 154, 36, 14, wood)}${upright(20, cutout(s, 'tree', [0, 170, 172, 476], [], ['art-catroom-tree']))}
${block(262, 0, 0, 124, 30, WALL_FOOT - VANITY_Y, wood)}${upright(30, cutout(s, 'vanity', [252, 330, 392, 476], [], ['art-catroom-vanity']))}`;
  },
  // The tub stands out from the back wall under the window; towels hang on the wall's peg rail.
  kidsbath: (s) => `${upright(0, cutout(s, 'wall', [0, 40, 400, 470], ['l-bathtowels', 'l-accents'], ['art-kidsbath-wall']))}
${upright(TUB_DEPTH, cutout(s, 'tub', [70, 190, 330, 506], ['l-bubblebath'], ['art-kidsbath-tub']), TUB_FOOT)}`,
  closet: (s, room) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 470], ['l-mgarlands', 'l-wardrobe', 'l-accents'], ['art-closet-wall']))}
${block(24, 0, 0, 104, 30, 120, room.furniture.closet.color)}${upright(30, cutout(s, 'dresser', [18, 348, 134, 472], [], ['art-closet-dresser']))}
${upright(FORM_DEPTH, cutout(s, 'form', [110, 150, 290, 546], ['l-outfits', 'l-wraps', 'l-hats'], ['art-closet-form']), FORM_FOOT)}`,
  powder: (s, room) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 462], ['l-mgarlands', 'l-accents'], ['art-powder-wall']))}${upright(0, cutout(s, 'trims', [118, 60, 400, 440], ['l-fixtures']))}
${upright(60, cutout(s, 'toilet', [18, 322, 112, 500], ['l-fixtures'], ['art-powder-front']), 492)}
${block(126, 0, 20, 168, 50, 106, room.furniture.powder.color)}${block(118, 0, 126, 184, 50, 14, '#f4f1ec')}${upright(50, cutout(s, 'vanity', [116, 270, 304, 486], [], ['art-powder-front']), 480)}`,
};

/** How far in front of the snowman yard's fence something standing on its snow at scene y is. */
const lawnDepth = (y) => 20 + ((y - LAWN_BACK) / (608 - LAWN_BACK)) * (SEEN - 20);

/** Where something standing in a scene sits in its room: [depth, height]. */
function restingPlace(scene, x, y) {
  if (scene.id === 'porch') return y < 484 ? [18, STOOP_H] : [40 + ((y - 492) / 116) * (SEEN - 40), 0]; // doorstep, lawn
  if (scene.id === 'backyard') return [lawnDepth(y), 0];
  if (scene.id === 'dining' && y >= 440 && y <= 490) return [138 + ((y - 448) / 36) * 92, 88]; // table top
  if (scene.id === 'bedroom' && y < 540) return [44, BEDROOM_FOOT - y]; // bed and nightstands, on the room's cutout
  if (y >= 484) return [Math.min(SEEN, 130 + ((y - 484) / 124) * (SEEN - 130)), 0]; // floor
  const z = WALL_FOOT - y;
  switch (scene.id) {
    case 'stairs': return [52, z];
    case 'landing': return [30, z];
    case 'booknook': return y === NOOK_TABLE_Y ? [80, NOOK_FOOT - y] : [26, z];
    case 'kitchen': return y > 250 ? [36, 166] : [10, z];
    case 'dining': return [28, z];
    case 'powder':
      if (y === 328) return [60, 164]; // toilet tank
      return y === 340 ? [38, 140] : [10, z];
    case 'closet': return y === 350 ? [15, 120] : [10, z]; // dresser top, or a wardrobe shelf
    case 'kidsroom': return x < 210 ? [BUNK_DEPTH, z] : [y === 212 ? 4 : 30, z]; // a bunk, the window sill or the toy shelf
    case 'craftroom': return y >= 392 ? [CRAFT_TABLE_DEPTH + y - 396, CRAFT_FOOT - y] : [10, z]; // worktable, or the shelf, paper rack or sill
    case 'study': return y === DESK_Y ? [30, z] : [6, z]; // desk, or a wall shelf or the sill
    case 'catroom': return x < 170 ? [20, z] : x < 250 ? [4, z] : [30, z]; // the cat tree, the window sill or the vanity
    case 'kidsbath': return y === TUB_RIM ? [TUB_DEPTH + 4, TUB_FOOT - y] : [6, z]; // tub rim, or the wall shelf or the sill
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
  const slab = level ? block(-14, -14, -SLAB, VIEW_W + 14, depth + 14, SLAB, '#d9e4ee', { top: CAP }) : '';
  return `<g transform="translate(${originOf(cell, level).join(' ')})"><g class="map-art">
${slab}${outer}${flat(surface(optionOf(ROOM_PART.floor, floor), floor.color, floor.accent, `map-floor-${scene.id}`, 0, 0, VIEW_W, depth))}
${flat(`<g transform="translate(200 ${SEEN * 0.66}) scale(.95 2.2)">${optionOf(ROOM_PART.rug, rug).draw(rug.color, rug.accent)}</g>`)}
${block(0, -14, 0, VIEW_W, 14, WALL, wall, { top: CAP, side: CAP })}${upright(0, cutout(scene, 'back', [0, 60, 400, 470], ['room-wall', 'art-windows', 'room-floor', 'room-windows']))}${divider}
${highlight(current, seen)}
${FURNITURE[scene.id](scene, room, items)}${standingItems(scene, items, artOf)}</g>
${hitArea(scene.id, seen)}</g>`;
}

/** The yard out front: the house front (live from the front door scene) behind a snowy lawn and its path. */
function yardArt(scene, room, items, artOf, current) {
  const { landing, step } = PORCH;
  const seen = Math.min(FRONT_DEPTH, SEEN);
  const stoop = block(landing.x0, 0, 0, landing.x1 - landing.x0, 36, STOOP_H, '#bdb6aa');
  const stair = block(step.x0, 36, 0, step.x1 - step.x0, 22, STEP_H, '#b3ada3');
  return `<g transform="translate(${originOf(CELLS[scene.id]).join(' ')})"><g class="map-art">
${poly([[0, 0], [VIEW_W, 0], [VIEW_W, FRONT_DEPTH], [0, FRONT_DEPTH]], '#eef4fb')}${poly([[150, 58], [250, 58], [282, FRONT_DEPTH], [118, FRONT_DEPTH]], '#c8cfd6')}
${block(0, -14, 0, VIEW_W, 14, WALL, room.siding.color, { top: '#f4f8fc', side: room.siding.accent })}${upright(0, cutout(scene, 'front', [0, 60, 400, PORCH.ground], ['art-porch', 'room-porch', 'l-outdoor']))}
${stoop}${stair}${highlight(current, seen)}${standingItems(scene, items, artOf)}</g>
${hitArea(scene.id, seen)}</g>`;
}

/** The snowman yard: its fence and pines (live from the scene) behind a snowy lawn, with the dressed snowman out on it. */
function snowYardArt(scene, room, items, artOf, current) {
  const seen = Math.min(FRONT_DEPTH, SEEN);
  const behind = items.filter((it) => it.y < SNOW_FOOT);
  return `<g transform="translate(${originOf(CELLS[scene.id]).join(' ')})"><g class="map-art">
${block(0, -14, -BASE, VIEW_W + 14, FRONT_DEPTH + 14, BASE, '#d9e4ee', { top: '#eef4fb' })}
${upright(0, cutout(scene, 'fence', [0, 230, 400, BACKYARD.ground + 12], ['room-backyard'], ['art-backyard-pines']), BACKYARD.ground)}${highlight(current, seen)}
${standingItems(scene, behind, artOf)}${upright(lawnDepth(SNOW_FOOT), cutout(scene, 'snowman', [40, 150, 360, SNOW_FOOT + 22], ['art-snowman', 'l-snowarms', 'l-snowbuttons', 'l-snoweyes', 'l-snownoses', 'l-snowscarves', 'l-snowhats']), SNOW_FOOT)}
${standingItems(scene, items.filter((it) => !behind.includes(it)), artOf)}</g>
${hitArea(scene.id, seen)}</g>`;
}

/** How each outdoor scene is drawn (rooms are drawn by `roomArt`). */
const OUTSIDE = { porch: yardArt, backyard: snowYardArt };

/** The current room's floor outline. */
const highlight = (current, seen) =>
  current ? poly([[0, 0], [VIEW_W, 0], [VIEW_W, seen], [0, seen]], 'none', ' stroke="#ffd766" stroke-width="10" stroke-linejoin="round"') : '';

/** What a tap on a room hits: its back wall and the visible floor. */
const hitArea = (id, seen) =>
  `<path class="map-hit" data-room="${id}" d="M${[[0, 0, WALL], [VIEW_W, 0, WALL], [VIEW_W, 0], [VIEW_W, seen], [0, seen], [0, 0]].map((p) => project(...p).join(' ')).join('L')}Z"/>`;

// ---------- the map ----------

/**
 * The whole map as an SVG document fragment. `items` are the placed decorations with their `scene`, `cat`
 * and draw `layer`; `artOf` draws one around its own origin.
 */
export function mapMarkup(room, items, artOf, currentId) {
  const parts = SCENES.map((s) => ({
    cell: CELLS[s.id],
    level: s.floor ?? 0,
    art: () => (OUTSIDE[s.id] ?? roomArt)(s, room, items.filter((it) => it.scene === s.id), artOf, s.id === currentId),
  })).sort((a, b) => a.level - b.level || a.cell[1] - b.cell[1] || a.cell[0] - b.cell[0]);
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
