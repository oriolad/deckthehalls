// The house map: a dollhouse with its front taken off, seen straight on from a little above. Each storey is one row of
// rooms in the order the camera pans through them, so left and right on the map are left and right in the house.
// The upstairs sits right on top of the downstairs, the attic inside the roof, and the front door and snowman yard
// under the upstairs' far end. Walls and furniture fronts reuse the live scene artwork (through <use>), so the map
// always shows the current colors and decorations. Rooms are laid out in scene units: x along the back wall, y from
// the back wall towards the viewer, z up.
import { shade, tone } from './items.js';
import { ROOM_PART, optionOf, surface } from './room.js';
import { BACKYARD, PORCH, SCENES, SNOWMAN, VIEW_W } from './scene.js';

const EX = [1, 0];
const EY = [0, 0.4];
const EZ = 1;
const WALL = 410; // wall height: the scenes' top 60 units are cut away
const WALL_FOOT = 470; // scene y where walls meet the floor
const DEPTH = 280; // how far each room's floor runs from its back wall to the open front
const SHIFT = (DEPTH * -EY[0]) / EX[0]; // how far right of a back wall point the front of the room covers it on screen
// How much higher a point must stand, per unit nearer the viewer, to cover the same spot on screen.
const RISE = (EY[1] + EX[1] * (-EY[0] / EX[0])) / EZ;
// Just high enough that the floor above meets the top of the back wall on screen and hides none of it.
const CEIL = WALL + Math.ceil(DEPTH * RISE);
const SLAB = 34; // thickness of the floor between storeys
const STOREY = CEIL + SLAB;
const SIDE = 14; // thickness of the house's outer walls
const PARTITION = 16; // thickness of the walls between rooms
const BASE = 40;
const APRON = 70; // snowy ground in front of the house
const CAP = '#f3ead8';
const SNOW = '#f4f8fc';
const ROOF = '#4d5d76';

// Each room's place along its storey, in the order the camera pans. Downstairs, past the powder room, the front
// door's porch and the snowman yard sit open-air under the cat room and kids' bath; the attic is in the middle
// of the roof.
const COLS = {
  tree: 0, mantel: 1, stairs: 2, kitchen: 3, dining: 4, photo: 5, powder: 6, porch: 7, backyard: 8,
  landing: 0, bedroom: 1, closet: 2, booknook: 3, kidsroom: 4, craftroom: 5, study: 6, catroom: 7, kidsbath: 8, attic: 4,
};
const HW = 9 * VIEW_W; // the house's width inside its outer walls
const GROUND_W = COLS.porch * VIEW_W; // the downstairs rooms' width; the porch and snowman yard are open-air past it
const ATTIC_X = COLS.attic * VIEW_W;
// The roof is a gable whose ridge runs front to back over the attic, high enough over the attic's walls that its
// front edge hides none of the attic's back wall, sloping down to EAVE_Z over the outer walls.
const EAVE_Z = 60;
const PITCH = (CEIL - EAVE_Z) / (HW / 2 + SIDE - VIEW_W / 2 - SHIFT);
const RIDGE = CEIL + Math.ceil(PITCH * (VIEW_W / 2 + SHIFT));
const EAVE = 30; // how far the roof overhangs the outer walls
const roofZ = (x) => RIDGE - PITCH * Math.abs(x - HW / 2);
const CHIMNEY = { x: 540, y: 60, w: 76, d: 76 }; // over the mantel

const ICONS = {
  tree: '🎄', mantel: '🔥', stairs: '🪜', kitchen: '🍪', dining: '🍽️', photo: '📸', powder: '🧼', porch: '🚪',
  backyard: '⛄', landing: '🪴', bedroom: '🛏️', closet: '👗', booknook: '📚', kidsroom: '🧸', craftroom: '🎁', study: '✏️',
  catroom: '🐱', kidsbath: '🛁', attic: '📦',
};
const FLOOR_NAMES = ['Downstairs', 'Upstairs'];

const STEP_H = PORCH.step.foot - PORCH.step.front; // the doorstep's step and landing each rise one riser
const STOOP_H = PORCH.landing.foot - PORCH.landing.front + STEP_H;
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
const SINK_RIM = 360; // scene y of the kids' bath sink's rim
const SINK_FOOT = 482; // scene y where the sink's pedestal meets the floor
const SINK_DEPTH = 20; // how far the sink stands in front of the back wall
const LAWN_BACK = BACKYARD.ground + 20; // scene y of the front of the snowman yard's fence
const SNOW_FOOT = SNOWMAN.y + SNOWMAN.foot; // scene y where the snowman meets the snow

const r1 = (n) => Math.round(n * 10) / 10;
const project = (x, y, z = 0) => [r1(x * EX[0] + y * EY[0]), r1(x * EX[1] + y * EY[1] - z * EZ)];
const levelOf = (s) => s.floor ?? 0;
const SCENE = Object.fromEntries(SCENES.map((s) => [s.id, s]));
/** A room's corner where its back wall meets its floor on the left, in house coordinates. */
const cornerOf = (s) => [COLS[s.id] * VIEW_W, 0, levelOf(s) * STOREY];
/** How high a room's ceiling is `x` along it: the attic's follows the roof. */
const ceilingAt = (s, x) => (s.id === 'attic' ? roofZ(ATTIC_X + x) : CEIL);

// The map's frame: the ground's corners, the roof's eaves and ridge and the chimney, with room on the left for the
// floor signs.
const SIGN_W = 330;
const FRAME = [
  [-SIDE, -SIDE, -BASE], [-SIDE, DEPTH + APRON, -BASE], [HW + SIDE, -SIDE, 0], [HW + SIDE, DEPTH + APRON, -BASE],
  [-SIDE - EAVE, DEPTH, 2 * STOREY + roofZ(-SIDE - EAVE)], [HW / 2, -SIDE, 2 * STOREY + RIDGE],
  [CHIMNEY.x, CHIMNEY.y, 2 * STOREY + roofZ(CHIMNEY.x + CHIMNEY.w) + 200],
].map((p) => project(...p));
const VIEW = { x: Math.min(...FRAME.map((p) => p[0])) - SIGN_W, y: Math.min(...FRAME.map((p) => p[1])) - 30 };
VIEW.w = Math.ceil(Math.max(...FRAME.map((p) => p[0])) + 30 - VIEW.x);
VIEW.h = Math.ceil(Math.max(...FRAME.map((p) => p[1])) + 20 - VIEW.y);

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
    const c = room.wall.mantel.color;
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
  landing: (s) => `${flat(`<rect width="150" height="${DEPTH}" fill="#2a1d15"/>`)}${upright(30, cutout(s, 'hall', [0, 60, 400, 472], ['room-art', 'art-landing', 'l-accents']))}`,
  bedroom: (s) => upright(40, cutout(s, 'room', [0, 60, 400, 576], ['art-bedroom', 'l-bedding', 'l-headboard', 'l-pajamas', 'l-accents']), BEDROOM_FOOT),
  attic: (s) => upright(20, cutout(s, 'gable', [0, 60, 400, 472], ['art-attic', 'l-accents'])),
  // Bookcases stand against the back wall; the armchair and the lamp's side table stand out in the room.
  booknook: (s, room) => `${[10, 268].map((x) => block(x, 0, 0, 122, 26, WALL, room.furniture.booknook.color)).join('')}${upright(26, cutout(s, 'cases', [0, 60, 400, 472], ['l-shelftrims', 'l-accents'], ['art-booknook-cases']))}
${upright(80, cutout(s, 'chair', [108, 300, 372, 528], ['l-throws'], ['art-booknook-front']), NOOK_FOOT)}`,
  // Bunks stand out from the left wall, the toy shelf against the right; the train runs round the floor.
  kidsroom: (s) => `${upright(0, cutout(s, 'wall', [0, 40, 400, 340], ['l-accents'], ['art-kidsroom-wall']))}
${block(296, 0, 0, 90, 34, 130, '#f3ece0')}${upright(34, cutout(s, 'shelf', [290, 336, 392, 472], [], ['art-kidsroom-shelf']))}
${upright(BUNK_DEPTH, cutout(s, 'bunks', [0, 136, 212, 476], ['l-bunkbedding'], ['art-kidsroom-bunks']))}
${upright(DEPTH - 60, cutout(s, 'train', [130, 500, 372, 600], ['l-toytrains']), TRAIN_FOOT)}`,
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
  // The tub stands out from the back wall under the window, the sink beside it under the mirror; towels hang on
  // the wall's peg rail.
  kidsbath: (s) => `${upright(0, cutout(s, 'wall', [0, 40, 400, 470], ['l-bathtowels', 'l-accents'], ['art-kidsbath-wall']))}
${upright(SINK_DEPTH, cutout(s, 'sink', [10, 326, 100, 488], [], ['art-kidsbath-sink']), SINK_FOOT)}
${upright(TUB_DEPTH, cutout(s, 'tub', [102, 190, 362, 506], ['l-bubblebath'], ['art-kidsbath-tub']), TUB_FOOT)}`,
  closet: (s, room) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 470], ['l-mgarlands', 'l-wardrobe', 'l-accents'], ['art-closet-wall']))}
${block(24, 0, 0, 104, 30, 120, room.furniture.closet.color)}${upright(30, cutout(s, 'dresser', [18, 348, 134, 472], [], ['art-closet-dresser']))}
${upright(FORM_DEPTH, cutout(s, 'form', [110, 150, 290, 546], ['l-outfits', 'l-wraps', 'l-hats'], ['art-closet-form']), FORM_FOOT)}`,
  powder: (s, room) => `${upright(0, cutout(s, 'wall', [0, 34, 400, 462], ['l-mgarlands', 'l-accents'], ['art-powder-wall']))}${upright(0, cutout(s, 'trims', [118, 60, 400, 440], ['l-fixtures']))}
${upright(60, cutout(s, 'toilet', [18, 322, 112, 500], ['l-fixtures'], ['art-powder-front']), 492)}
${block(126, 0, 20, 168, 50, 106, room.furniture.powder.color)}${block(118, 0, 126, 184, 50, 14, '#f4f1ec')}${upright(50, cutout(s, 'vanity', [116, 270, 304, 486], [], ['art-powder-front']), 480)}`,
};

/** How far in front of the snowman yard's fence something standing on its snow at scene y is. */
const lawnDepth = (y) => 20 + ((y - LAWN_BACK) / (608 - LAWN_BACK)) * (DEPTH - 20);

/** Where something standing in a scene sits in its room: [depth, height]. */
function restingPlace(scene, x, y) {
  if (scene.id === 'porch') return y < 484 ? [18, STOOP_H] : [40 + ((y - 492) / 116) * (DEPTH - 40), 0]; // doorstep, lawn
  if (scene.id === 'backyard') return [lawnDepth(y), 0];
  if (scene.id === 'dining' && y >= 440 && y <= 490) return [138 + ((y - 448) / 36) * 92, 88]; // table top
  if (scene.id === 'bedroom' && y < 540) return [44, BEDROOM_FOOT - y]; // bed and nightstands, on the room's cutout
  if (y >= 484) return [Math.min(DEPTH, 130 + ((y - 484) / 124) * (DEPTH - 130)), 0]; // floor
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
    case 'kidsbath': // tub rim, sink rim, or the mirror shelf or the sill
      if (y === TUB_RIM) return [TUB_DEPTH + 4, TUB_FOOT - y];
      return y === SINK_RIM ? [SINK_DEPTH + 2, SINK_FOOT - y] : [6, z];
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

/** A wall running from the back of a room to its open front: trim on its front edge, `face` on its right. */
const sideWall = (x, w, h, face) => block(x, 0, 0, w, DEPTH, h, CAP, { top: CAP, side: face });

function roomArt(scene, room, items, artOf) {
  const wall = room.wall[scene.id].color;
  const floor = room.floor[scene.id];
  const rug = room.rug[scene.id];
  const inner = shade(wall, -0.14);
  const attic = scene.id === 'attic';
  // The first room on a storey has the house's outer wall on its left, drawn with the storey.
  const left = attic ? sideWall(-PARTITION, PARTITION, ceilingAt(scene, 0), inner) : COLS[scene.id] ? sideWall(-PARTITION / 2, PARTITION, CEIL, inner) : '';
  const right = attic ? sideWall(VIEW_W, PARTITION, ceilingAt(scene, VIEW_W), CAP) : '';
  return `<g transform="translate(${project(...cornerOf(scene)).join(' ')})"><g class="map-art">
${flat(surface(optionOf(ROOM_PART.floor, floor), floor.color, floor.accent, `map-floor-${scene.id}`, 0, 0, VIEW_W, DEPTH))}
${flat(`<g transform="translate(200 ${DEPTH * 0.66}) scale(.95 2.2)">${optionOf(ROOM_PART.rug, rug).draw(rug.color, rug.accent)}</g>`)}
${block(0, -SIDE, 0, VIEW_W, SIDE, WALL, wall, { top: CAP, side: CAP })}${upright(0, cutout(scene, 'back', [0, 60, 400, 470], ['room-wall', 'art-windows', 'room-floor', 'room-windows']))}${left}
${FURNITURE[scene.id](scene, room, items)}${standingItems(scene, items, artOf)}${right}</g>
${hitArea(scene)}</g>`;
}

/** The porch: the house front (live from the front door scene) behind a snowy lawn and its path. */
function yardArt(scene, room, items, artOf) {
  const { landing, step } = PORCH;
  const stoop = block(landing.x0, 0, 0, landing.x1 - landing.x0, 36, STOOP_H, '#bdb6aa');
  const stair = block(step.x0, 36, 0, step.x1 - step.x0, 22, STEP_H, '#b3ada3');
  return `<g transform="translate(${project(...cornerOf(scene)).join(' ')})"><g class="map-art">
${poly([[0, 0], [VIEW_W, 0], [VIEW_W, DEPTH], [0, DEPTH]], '#eef4fb')}${poly([[150, 58], [250, 58], [282, DEPTH], [118, DEPTH]], '#c8cfd6')}
${block(0, -SIDE, 0, VIEW_W, SIDE, WALL, room.siding.color, { top: SNOW, side: room.siding.accent })}${upright(0, cutout(scene, 'front', [0, 60, 400, PORCH.ground], ['art-porch', 'room-porch', 'l-outdoor']))}
${stoop}${stair}${standingItems(scene, items, artOf)}</g>
${hitArea(scene)}</g>`;
}

/** The snowman yard: its fence and pines (live from the scene) behind a snowy lawn, with the dressed snowman out on it. */
function snowYardArt(scene, room, items, artOf) {
  const behind = items.filter((it) => it.y < SNOW_FOOT);
  return `<g transform="translate(${project(...cornerOf(scene)).join(' ')})"><g class="map-art">
${poly([[0, 0], [VIEW_W, 0], [VIEW_W, DEPTH], [0, DEPTH]], '#eef4fb')}
${upright(0, cutout(scene, 'fence', [0, 230, 400, BACKYARD.ground + 12], ['room-backyard'], ['art-backyard-pines']), BACKYARD.ground)}
${standingItems(scene, behind, artOf)}${upright(lawnDepth(SNOW_FOOT), cutout(scene, 'snowman', [40, 150, 360, SNOW_FOOT + 22], ['art-snowman', 'l-snowarms', 'l-snowbuttons', 'l-snoweyes', 'l-snownoses', 'l-snowscarves', 'l-snowhats']), SNOW_FOOT)}
${standingItems(scene, items.filter((it) => !behind.includes(it)), artOf)}</g>
${hitArea(scene)}</g>`;
}

/** How each outdoor scene is drawn (rooms are drawn by `roomArt`). */
const OUTSIDE = { porch: yardArt, backyard: snowYardArt };

/** The outline of a room's open front, in its own coordinates; an outdoor scene's is its lawn. */
function outline(scene) {
  if (scene.outdoor) return [[0, 0], [VIEW_W, 0], [VIEW_W, DEPTH], [0, DEPTH]];
  const top = [[VIEW_W, DEPTH, ceilingAt(scene, VIEW_W)], ...(scene.id === 'attic' ? [[VIEW_W / 2, DEPTH, RIDGE]] : []), [0, DEPTH, ceilingAt(scene, 0)]];
  return [[0, DEPTH], [VIEW_W, DEPTH], ...top];
}

/** What a tap on a room hits: its floor, back wall and the inside of its left wall. */
function hitArea(scene) {
  const top = scene.outdoor ? WALL : ceilingAt(scene, 0);
  const pts = [[0, DEPTH], [VIEW_W, DEPTH], [VIEW_W, 0], [VIEW_W, 0, WALL], [0, 0, WALL], [0, DEPTH, top]];
  return `<path class="map-hit" data-room="${scene.id}" d="M${pts.map((p) => project(...p).join(' ')).join('L')}Z"/>`;
}

/** A gold frame around the room you are in, drawn over everything so neighbouring walls don't hide it. */
function highlight(scene) {
  const d = `M${outline(scene).map((p) => project(...p).join(' ')).join('L')}Z`;
  return `<g transform="translate(${project(...cornerOf(scene)).join(' ')})" class="map-art" fill="none" stroke-linejoin="round">
<path d="${d}" stroke="#fff3c4" stroke-opacity=".45" stroke-width="34"/><path d="${d}" stroke="#ffd766" stroke-width="14"/></g>`;
}

// ---------- the house ----------

/** One storey `width` wide: the floor it stands on, its outer walls and, between them, its rooms. */
function storey(level, width, room, rooms) {
  // The outer left wall's inside is the first room's wall.
  const first = SCENES.find((s) => !s.outdoor && levelOf(s) === level && COLS[s.id] === 0);
  const at = `<g class="map-art" transform="translate(${project(0, 0, level * STOREY).join(' ')})">`;
  const siding = shade(room.siding.color, -0.12);
  const slab = level ? block(-SIDE, -SIDE, -SLAB, HW + 2 * SIDE, DEPTH + SIDE, SLAB, CAP, { top: CAP, side: siding }) : '';
  const outerLeft = block(-SIDE, -SIDE, 0, SIDE, DEPTH + SIDE, CEIL, CAP, { top: CAP, side: shade(room.wall[first.id].color, -0.14) });
  const outerRight = block(width, -SIDE, 0, SIDE, DEPTH + SIDE, CEIL, CAP, { top: CAP, side: siding });
  return `${at}${slab}${outerLeft}</g>${rooms}${at}${outerRight}</g>`;
}

/** The roof over the top storey: two shingled slopes, a chimney over the mantel, and gable ends open where the attic is. */
function roofArt(room) {
  const { color, accent } = room.siding;
  const xl = -SIDE - EAVE;
  const xr = HW + SIDE + EAVE;
  const xm = HW / 2;
  const back = -SIDE - EAVE;
  const slope = (x0, x1, fill) => poly([[x0, back, roofZ(x0)], [x1, back, roofZ(x1)], [x1, DEPTH, roofZ(x1)], [x0, DEPTH, roofZ(x0)]], fill);
  const courses = [];
  for (let x = xl + 70; x < xr - 30; x += 70) if (Math.abs(x - xm) > 30) courses.push([x, roofZ(x)]);
  const shingles = `<path d="${courses.map(([x, z]) => `M${project(x, back, z).join(' ')}L${project(x, DEPTH, z).join(' ')}`).join('')}" stroke="${shade(ROOF, -0.3)}" stroke-width="5"/>`;
  const ridge = `<path d="M${project(xm, back, RIDGE).join(' ')}L${project(xm, DEPTH, RIDGE).join(' ')}" stroke="${SNOW}" stroke-width="22" stroke-linecap="round"/>`;
  // The chimney's front and right faces end where they meet the slope.
  const { x, y, w, d } = CHIMNEY;
  const top = roofZ(x + w) + 200;
  const brick = '#9c4a3a';
  const chimney = `${poly([[x, y + d, roofZ(x)], [x + w, y + d, roofZ(x + w)], [x + w, y + d, top], [x, y + d, top]], brick)}
${poly([[x + w, y, roofZ(x + w)], [x + w, y + d, roofZ(x + w)], [x + w, y + d, top], [x + w, y, top]], shade(brick, -0.22))}
${block(x - 8, y - 8, top, w + 16, d + 16, 22, SNOW, { top: SNOW, side: '#d9e4ee' })}`;
  // Gable ends in the front plane (x along it, -z up), either side of the attic.
  const a0 = ATTIC_X - PARTITION;
  const a1 = ATTIC_X + VIEW_W + PARTITION;
  const ends = [[[-SIDE, 0], [a0, 0], [a0, -roofZ(a0)], [-SIDE, -roofZ(-SIDE)]], [[a1, 0], [HW + SIDE, 0], [HW + SIDE, -roofZ(HW + SIDE)], [a1, -roofZ(a1)]]];
  const porthole = (cx) => `<circle cx="${cx}" cy="${-roofZ(cx) * 0.45}" r="54" fill="${accent}"/><circle cx="${cx}" cy="${-roofZ(cx) * 0.45}" r="42" fill="#f3b45c"/>
<path d="M${cx - 42} ${-roofZ(cx) * 0.45}h84M${cx} ${-roofZ(cx) * 0.45 - 42}v84" stroke="${accent}" stroke-width="8"/>`;
  const gables = upright(DEPTH, `<clipPath id="map-gables">${ends.map((e) => `<path d="M${e.join('L')}Z"/>`).join('')}</clipPath>
<g clip-path="url(#map-gables)">${surface(optionOf(ROOM_PART.siding, room.siding), color, accent, 'map-gable-siding', -SIDE, -RIDGE, HW + 2 * SIDE, RIDGE)}</g>
${porthole(600)}${porthole(HW - 600)}`, 0);
  const fascia = `<path d="M${[[xl, DEPTH, roofZ(xl)], [xm, DEPTH, RIDGE], [xr, DEPTH, roofZ(xr)]].map((p) => project(...p).join(' ')).join('L')}" fill="none" stroke="${accent}" stroke-width="18" stroke-linejoin="round"/>`;
  return `<g class="map-art" transform="translate(${project(0, 0, 2 * STOREY).join(' ')})">
${slope(xl, xm, shade(ROOF, -0.18))}${slope(xm, xr, ROOF)}${shingles}${ridge}${chimney}${gables}${fascia}</g>`;
}

// ---------- the map ----------

/**
 * The whole map as an SVG document fragment. `items` are the placed decorations with their `scene`, `cat`
 * and draw `layer`; `artOf` draws one around its own origin.
 */
export function mapMarkup(room, items, artOf, currentId) {
  // A room of several sections shows its main one, with what stands in it.
  const art = (s) => {
    const shown = s.sections ? { ...s, x: s.x + (s.enter ?? 0) * VIEW_W } : s;
    const here = items.filter((it) => it.scene === s.id && it.x >= shown.x && it.x < shown.x + VIEW_W);
    return (OUTSIDE[s.id] ?? roomArt)(shown, room, here, artOf);
  };
  const rooms = (level) => SCENES.filter((s) => !s.outdoor && levelOf(s) === level).sort((a, b) => COLS[a.id] - COLS[b.id]).map(art).join('');
  const outside = SCENES.filter((s) => s.outdoor).sort((a, b) => COLS[a.id] - COLS[b.id]).map(art).join('');
  const topFloor = block(-SIDE, -SIDE, -SLAB, HW + 2 * SIDE, DEPTH + SIDE, SLAB, CAP, { top: CAP, side: shade(room.siding.color, -0.12) });
  // Posts hold the upstairs up over the porch and the snowman yard.
  const posts = [GROUND_W + VIEW_W, HW].map((x) => block(x - 12, DEPTH - 24, 0, 24, 24, CEIL, CAP, { top: CAP, side: shade(CAP, -0.12) })).join('');
  return `<svg viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" aria-hidden="true">
<g class="map-art">${block(-SIDE, -SIDE, -BASE, HW + 2 * SIDE, DEPTH + SIDE + APRON, BASE, '#d9e4ee', { top: '#eef4fb' })}</g>
${storey(0, GROUND_W, room, rooms(0))}${outside}<g class="map-art">${posts}</g>${storey(1, HW, room, rooms(1))}
<g class="map-art" transform="translate(${project(0, 0, 2 * STOREY).join(' ')})">${topFloor}</g>${rooms(2)}${roofArt(room)}
${highlight(SCENE[currentId])}</svg>`;
}

/** Where a point of the house lands, as percentages of the map. */
function spot([x, y, z]) {
  const [px, py] = project(x, y, z);
  return `left:${r1(((px - VIEW.x) / VIEW.w) * 100)}%;top:${r1(((py - VIEW.y) / VIEW.h) * 100)}%`;
}

/**
 * The buttons laid over the map: a sign by each storey and a label on the front of each room's floor, with a
 * picture, the room's name and how many decorations `counts` it holds.
 */
export function mapLabels(currentId, counts) {
  const signs = FLOOR_NAMES.map((name, level) => `<span class="map-floor" style="${spot([-SIDE - 40, DEPTH, level * STOREY + CEIL / 2])}">${name}</span>`);
  const labels = SCENES.map((s) => {
    const [x, y, z] = cornerOf(s);
    const here = s.id === currentId;
    const n = counts[s.id] ?? 0;
    const count = n ? `<small aria-label="${n} decoration${n === 1 ? '' : 's'}">${n}</small>` : '';
    return `<button class="map-label${here ? ' on' : ''}" data-room="${s.id}"${here ? ' aria-current="location"' : ''} style="${spot([x + VIEW_W / 2, y + DEPTH, z])}"><span class="map-icon" aria-hidden="true">${ICONS[s.id]}</span>${s.name}${count}</button>`;
  });
  return signs.join('') + labels.join('');
}

export const MAP_ASPECT = VIEW.w / VIEW.h;
