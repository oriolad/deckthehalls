// Room artwork (one wide room the camera pans across) and the geometry rules for where decorations may go.
import { ITEM_DEFS, shade, starPoints, tone } from './items.js';
import * as WINGS from './wings/index.js';

export const VIEW_W = 400;
export const VIEW_H = 620;
// Every scene is three sections wide, each VIEW_W across, with its original artwork in the middle one. These are the
// x offsets of each scene's middle section (the scene itself starts a section to the left): everything drawn or
// placed `X + n` for n in 0–400 sits in the middle, n below 0 in the left section and n past 400 in the right one.
const M = 1200; // mantel
const S = 2400; // staircase
const K = 3600; // kitchen
const D = 4800; // dining room
const P = 6000; // photo corner
const B = 7200; // powder room
const LD = 8400; // upstairs landing
const BD = 9600; // bedroom
const CL = 10800; // bedroom closet
const BK = 12000; // book nook
const KR = 13200; // kids' room
const CR = 14400; // wrapping room
const ST = 15600; // study
const CT = 16800; // cat room
const KB = 18000; // kids' bathroom
const FD = 19600; // front door, a section past the house
const AT = 21200; // attic, a section past the front door
const AT0 = AT - VIEW_W; // the attic's left edge: its artwork is drawn across all three sections from here
const BY = 22800; // snowman yard, a section past the attic

/**
 * The scenes, three sections (`w`) wide. Portrait shows one section at a time; landscape shows the whole scene.
 * `enter` is the main section, the middle one: you arrive in it by stairs, doorway or map, it holds the stairs or
 * hatch, and it is the one the house map shows.
 */
export const SCENES = [
  { id: 'tree', name: 'Tree', mid: 0 },
  { id: 'mantel', name: 'Mantel', mid: M },
  { id: 'stairs', name: 'Staircase', mid: S },
  { id: 'kitchen', name: 'Kitchen', mid: K },
  { id: 'dining', name: 'Dining Room', mid: D },
  { id: 'photo', name: 'Photo Corner', mid: P },
  { id: 'powder', name: 'Powder Room', mid: B },
  // Upstairs: walked left and right apart from the ground floor. The landing is reached `via` the staircase.
  { id: 'landing', name: 'Landing', mid: LD, floor: 1, via: 'stairs' },
  { id: 'bedroom', name: 'Bedroom', mid: BD, floor: 1 },
  { id: 'closet', name: 'Closet', mid: CL, floor: 1 },
  { id: 'booknook', name: 'Book Nook', mid: BK, floor: 1 },
  { id: 'kidsroom', name: "Kids' Room", mid: KR, floor: 1 },
  { id: 'craftroom', name: 'Wrapping Room', mid: CR, floor: 1 },
  { id: 'study', name: 'Study', mid: ST, floor: 1 },
  { id: 'catroom', name: 'Cat Room', mid: CT, floor: 1 },
  { id: 'kidsbath', name: "Kids' Bath", mid: KB, floor: 1 },
  // Outdoors: the walk along the ground floor ends out front. No walls, floor or rug to style here.
  { id: 'porch', name: 'Front Door', mid: FD, outdoor: true },
  // Up through the landing's ceiling hatch.
  { id: 'attic', name: 'Attic', mid: AT, floor: 2, via: 'landing' },
  // Round the side of the house from the front door: the snowman out back. Outdoors too.
  { id: 'backyard', name: 'Snowman Yard', mid: BY, outdoor: true },
].map((s) => ({ ...s, x: s.mid - VIEW_W, w: 3 * VIEW_W, sections: 3, enter: 1 }));
const SCENE = Object.fromEntries(SCENES.map((s) => [s.id, s]));

/** Which scene a world x coordinate belongs to. */
export const sceneAt = (x) => SCENES.findLast((s) => x >= s.x).id;

/** Windows the room styling can dress (curtains reach `floor`). */
export const WINDOWS = [
  { scene: 'tree', x0: 24, x1: 116, top: 46, bottom: 174, floor: 468, arch: false },
  { scene: 'stairs', x0: S + 30, x1: S + 120, top: 60, bottom: 230, floor: 468, arch: true },
  { scene: 'kitchen', x0: K + 150, x1: K + 250, top: 70, bottom: 190, floor: 292, arch: false },
  { scene: 'dining', x0: D + 150, x1: D + 250, top: 66, bottom: 252, floor: 468, arch: true },
  { scene: 'powder', x0: B + 318, x1: B + 368, top: 80, bottom: 210, floor: 294, arch: false },
  { scene: 'bedroom', x0: BD + 152, x1: BD + 248, top: 74, bottom: 210, floor: 468, arch: false },
  { scene: 'booknook', x0: BK + 162, x1: BK + 238, top: 86, bottom: 228, floor: 468, arch: true },
  { scene: 'kidsroom', x0: KR + 214, x1: KR + 290, top: 84, bottom: 212, floor: 468, arch: false },
  { scene: 'craftroom', x0: CR + 160, x1: CR + 240, top: 100, bottom: 222, floor: 390, arch: true },
  { scene: 'study', x0: ST + 312, x1: ST + 376, top: 100, bottom: 240, floor: 468, arch: false },
  { scene: 'catroom', x0: CT + 168, x1: CT + 232, top: 150, bottom: 262, floor: 468, arch: true },
  { scene: 'kidsbath', x0: KB + 164, x1: KB + 236, top: 92, bottom: 196, floor: 284, arch: false },
];
/** Where each scene's rug lies. */
export const RUG_SPOTS = {
  tree: { x: 200, y: 574, s: 1 },
  mantel: { x: M + 200, y: 560, s: 1 },
  stairs: { x: S + 190, y: 556, s: 0.95 },
  kitchen: { x: K + 200, y: 566, s: 0.85 },
  dining: { x: D + 200, y: 552, s: 1.05 },
  photo: { x: P + 200, y: 566, s: 0.95 },
  powder: { x: B + 210, y: 548, s: 0.95 },
  landing: { x: LD + 270, y: 560, s: 0.7 },
  bedroom: { x: BD + 200, y: 566, s: 1 },
  closet: { x: CL + 200, y: 572, s: 0.9 },
  booknook: { x: BK + 200, y: 570, s: 0.9 },
  kidsroom: { x: KR + 250, y: 566, s: 0.85 },
  craftroom: { x: CR + 200, y: 578, s: 0.9 },
  study: { x: ST + 200, y: 576, s: 0.9 },
  catroom: { x: CT + 200, y: 574, s: 0.85 },
  kidsbath: { x: KB + 200, y: 566, s: 0.75 },
  attic: { x: AT + 200, y: 584, s: 0.85 },
};

/** Where each scene's wall art hangs (its centre); the room styling picks the painting or photo wall. */
export const ART_SPOTS = { landing: { x: LD + 338, y: 258 } };

// Attic fixtures (local coordinates across all three sections). Left: the rocking chair (`seat` is the top of its
// seat cushion) and the dresser (`top` of its top). Middle: the steamer trunk (`top` is its lid), the stacked boxes
// (bottom first) and the hatch in the floor down to the landing. Right: the open shelf unit (`shelves` are the tops
// of its planks).
const ATTIC = {
  rocker: { x: 120, seat: 412 },
  dresser: { x0: 222, x1: 366, top: 370 },
  trunk: { x0: 434, x1: 550, top: 404 },
  boxes: [{ x0: 662, x1: 778, top: 398 }, { x0: 680, x1: 760, top: 334 }],
  hatch: { x0: 560, x1: 640, top: 500, bottom: 548 },
  shelf: { x0: 842, x1: 966, top: 168, shelves: [232, 304, 376] },
};

// The landing's wall shelves above the stairwell (local coordinates; `y` is the top of each plank).
const LANDING_SHELVES = [182, 258, 334].map((y) => ({ x0: 22, x1: 134, y }));

/**
 * Book nook: two bookcases flank the window. Their artwork and the trims hung on them are drawn around
 * (x, y), the middle of the cornices' top edge; `cases` are each bookcase's left edge from there, `shelves`
 * the tops of its shelves, `cupboard` the top of the cupboard below them and `foot` the floor. The tray
 * previews trims on one short bookcase. The armchair is drawn around the top centre of its seat cushion.
 */
export const BOOKCASES = { x: BK + 200, y: 50, cases: [-190, 68], w: 122, side: 8, shelves: [86, 156, 226, 296], cupboard: 302, foot: 420 };
export const PREVIEW_BOOKCASE = { x: 0, y: 0, cases: [-61], w: 122, side: 8, shelves: [86, 156], cupboard: 162, foot: 204 };
const CHAIR = { x: BK + 200, y: 424 };
const SIDE_TABLE_Y = 444; // top of the side table beside the armchair

/**
 * Kids' room: a bunk bed on the left, a cubby toy shelf on the right. Quilts are drawn around (x, y), the middle
 * of the top bunk's mattress top; the bottom bunk's mattress top is `lower` below it, each mattress `w` wide. Toy
 * trains run round an oval track on the floor centred on TRACK (radii `rx`, `ry`).
 */
export const BUNKS = { x: KR + 96, y: 262, lower: 142, w: 140 };
export const TRACK = { x: KR + 250, y: 562, rx: 112, ry: 26 };
const TOY_SHELF = { top: 340, cubby: 410 }; // local: top of the shelf unit, top of its cubby shelf

/**
 * Wrapping room: rolls of paper hang on a wall rack of dowels, drawn around (x, y), the middle of the top dowel;
 * `rows` are each dowel's height from there, `w` their length and `r` the radius of a roll of paper on one. Small
 * things stand on the dowels too, or on the rolls when paper is loaded. Handmade crafts peg on anywhere along the
 * string line. The worktable's top runs from `backY` to `frontY` (local coordinates).
 */
export const RACK = { x: CR + 335, y: 130, rows: [0, 60, 120], w: 112, r: 13 };
const DOWEL_TOP = 3; // from the middle of a rack dowel to its top
/** How far something standing on a rack dowel rises to sit on the roll of paper loaded there. */
export const ROLL_RISE = RACK.r - DOWEL_TOP;
/** Whether a standing spot (world coordinates) is on one of the paper rack's dowels. */
export const onRackDowel = (x, y) => Math.abs(x - RACK.x) <= RACK.w / 2 && RACK.rows.some((r) => y === RACK.y + r - DOWEL_TOP);
export const CRAFT_LINE = { x: [CR + 44, CR + 240], y: 66 }; // pegs stop short of the rack, so crafts hang clear of it
const CRAFT_TABLE = { backY: 392, frontY: 424, backL: 98, backR: 302, frontL: 82, frontR: 318, foot: 522 };

/**
 * Study: the corkboard over the desk is drawn around its centre (`w` × `h` of cork inside the frame); the desk
 * chair, its back to the room, around the top centre of its back.
 */
export const CORKBOARD = { x: ST + 200, y: 250, w: 160, h: 112 };
export const OFFICE_CHAIR = { x: ST + 200, y: 404 };
const DESK_Y = 376; // top of the study desk

/**
 * Cat room: the cat tree stands on the left, the grooming vanity on the right under its mirror, a window between
 * them. The cat sits on CAT_PERCHES (where its paws go, world coordinates) when you tap inside a perch's `hit`
 * area; a perch is climbed to from the one it is reached `from`, the others straight from the floor. The name
 * sign's string hangs between two nails `span` apart, centred on (x, y).
 */
const CAT_TREE = { condo: 384, shelf: 290, cradle: 206 }; // local: tops of the condo and the shelf, the cradle's rim
const VANITY_Y = 372; // top of the grooming vanity
const GROOM_MIRROR = { x: 322, y: 262, rx: 44, ry: 56 }; // local; low enough to clear the nav button
const NIGHT_LIGHT = { x: 228, y: 431 }; // local: middle of the moon night light plugged in low under the window
const CAT_WINDOW = { x: 200, y: 206 }; // local: middle of the arched window, where the moonlight comes in
export const CAT_PERCHES = {
  top: { x: CT + 120, y: CAT_TREE.cradle + 2, from: 'shelf', hit: [CT + 8, 110, CT + 172, 254] },
  shelf: { x: CT + 52, y: CAT_TREE.shelf, from: 'condo', hit: [CT + 8, 250, CT + 108, 340] },
  condo: { x: CT + 60, y: CAT_TREE.condo, hit: [CT + 8, 250, CT + 172, 476] },
  sill: { x: CT + 200, y: 262, hit: [CT + 150, 140, CT + 250, 280] },
  vanity: { x: CT + 322, y: VANITY_Y, hit: [CT + 254, 320, CT + 392, 476] },
};
export const NAME_SIGN = { x: CT + 200, y: 60, span: 268 };

/**
 * Kids' bath: a clawfoot tub stands under the window, its feet on the floor at `foot`. Bubble baths are drawn
 * around (x, y), the middle of the rim's top edge, and pile their foam above it; hooded towels hang from the
 * middle peg of the rail at TOWEL_PEG, right of the window (the last room upstairs has no nav button there). A
 * pedestal sink stands left of the tub: SINK is the middle of its rim, `foot` where the pedestal meets the floor.
 * The mirror above it sits low enough to clear the nav button, with a shelf under it (BATH_SHELF is its local top)
 * holding the toothbrushes.
 */
export const TUB = { x: KB + 232, y: 396, foot: 500 };
export const TOWEL_PEG = { x: KB + 328, y: 168 };
const SINK = { x: KB + 54, y: 360, foot: 482 };
const BATH_SHELF = 312;

/**
 * Snowman yard: a fence runs along the back of the lawn, its foot on `ground`. The snowman stands in the middle,
 * drawn around its neck (x, y), where scarves go; `head`, `body` and `base` are its snowballs (centre below the
 * neck, radius) and `foot` where it meets the snow. Each snowman part sits SNOWMAN_PARTS below the neck (above,
 * when negative): hats on the crown of the head, eyes and noses on the middle of the face, arms and buttons on the
 * middle of the body.
 */
export const BACKYARD = { x: BY, ground: 420 };
export const SNOWMAN = { x: BY + 200, y: 326, head: { y: -36, r: 38 }, body: { y: 46, r: 52 }, base: { y: 150, r: 68 }, foot: 214 };
export const SNOWMAN_PARTS = { snowhats: -66, snoweyes: -36, snownoses: -36, snowscarves: 0, snowarms: 46, snowbuttons: 46 };
const LAWN_BACK = BACKYARD.ground + 20; // things stand clear of the fence
const SNOWMAN_FRONT = SNOWMAN.y + SNOWMAN.foot + 16; // and in front of the snowman between the side lawns

/**
 * Surfaces standing items snap to, per scene: `y` is a single height (a shelf) or a band (a table top or
 * floor you can arrange things front to back on). Ranges keep wide items on the furniture and in view.
 */
const SURFACES = {
  kitchen: [
    { x: [K + 296, K + 370], y: [112, 112] }, // upper shelf
    { x: [K + 296, K + 370], y: [178, 178] }, // lower shelf
    { x: [K + 162, K + 238], y: [190, 190] }, // window sill
    { x: [K + 30, K + 370], y: [296, 296] }, // counter
    { x: [K + 24, K + 376], y: [490, 608] }, // floor
  ],
  dining: [
    { x: [D + 310, D + 366], y: [230, 230] }, // hutch shelf
    { x: [D + 310, D + 366], y: [308, 308] }, // hutch ledge
    { x: [D + 38, D + 100], y: [336, 336] }, // sideboard
    { x: [D + 104, D + 296], y: [448, 484] }, // table top
    { x: [D + 24, D + 376], y: [580, 608] }, // floor in front of the table
    { x: [D + 22, D + 44], y: [492, 608] }, // floor left of the table
    { x: [D + 356, D + 378], y: [492, 608] }, // floor right of the table
  ],
  photo: [
    { x: [P + 56, P + 344], y: [492, 608] }, // studio floor, over the backdrop's sweep (margins keep the sleigh in view)
  ],
  powder: [
    { x: [B + 40, B + 84], y: [244, 244] }, // wall shelf (low enough to clear the nav button)
    { x: [B + 46, B + 78], y: [328, 328] }, // toilet tank
    { x: [B + 138, B + 160], y: [340, 340] }, // vanity, left of the sink
    { x: [B + 260, B + 282], y: [340, 340] }, // vanity, right of the sink
    { x: [B + 330, B + 356], y: [210, 210] }, // window sill
    { x: [B + 36, B + 364], y: [502, 608] }, // floor
  ],
  landing: [
    { x: [LD + 300, LD + 340], y: [392, 392] }, // hall table (beside its lamp)
    { x: [LD + 176, LD + 376], y: [496, 608] }, // floor right of the stairwell
    ...LANDING_SHELVES.map((s) => ({ x: [LD + s.x0 + 16, LD + s.x1 - 16], y: [s.y, s.y] })), // wall shelves
  ],
  porch: [
    { x: [FD + 128, FD + 272], y: [474, 474] }, // doorstep landing
    { x: [FD + 24, FD + 376], y: [492, 608] }, // flowerbeds and lawn
  ],
  backyard: [
    { x: [BY + 24, BY + 376], y: [SNOWMAN_FRONT, 608] }, // snow in front of the snowman
    { x: [BY + 24, BY + 96], y: [LAWN_BACK, 608] }, // snow left of the snowman
    { x: [BY + 304, BY + 376], y: [LAWN_BACK, 608] }, // snow right of the snowman
  ],
  bedroom: [
    { x: [BD + 70, BD + 100], y: [416, 416] }, // left nightstand (beside its lamp)
    { x: [BD + 300, BD + 330], y: [416, 416] }, // right nightstand
    { x: [BD + 138, BD + 262], y: [452, 500] }, // on the bed
    { x: [BD + 24, BD + 376], y: [588, 608] }, // floor in front of the bed
    { x: [BD + 24, BD + 96], y: [546, 608] }, // floor in front of the left nightstand
    { x: [BD + 304, BD + 376], y: [546, 608] }, // floor in front of the right nightstand
  ],
  booknook: [
    // Every shelf of the left bookcase, then the right one's (narrow enough for a book row to stay inside).
    ...BOOKCASES.cases.flatMap((cx) => BOOKCASES.shelves.map((y) => ({ x: [BOOKCASES.x + cx + 26, BOOKCASES.x + cx + 96], y: [BOOKCASES.y + y, BOOKCASES.y + y] }))),
    { x: [BK + 306, BK + 322], y: [SIDE_TABLE_Y, SIDE_TABLE_Y] }, // side table, beside the lamp
    { x: [BK + 24, BK + 376], y: [530, 608] }, // floor in front of the armchair
    { x: [BK + 24, BK + 100], y: [492, 608] }, // floor in front of the left bookcase
  ],
  closet: [
    { x: [CL + 296, CL + 362], y: [112, 112] }, // wardrobe top shelf
    { x: [CL + 296, CL + 362], y: [300, 300] }, // wardrobe middle shelf
    { x: [CL + 296, CL + 362], y: [384, 384] }, // wardrobe low shelf
    { x: [CL + 40, CL + 112], y: [350, 350] }, // dresser
    { x: [CL + 24, CL + 376], y: [550, 608] }, // floor in front of the dress form
    { x: [CL + 24, CL + 122], y: [490, 608] }, // floor left of the dress form
    { x: [CL + 278, CL + 376], y: [490, 608] }, // floor right of the dress form
  ],
  kidsroom: [
    { x: [KR + 40, KR + 150], y: [BUNKS.y, BUNKS.y] }, // top bunk
    { x: [KR + 40, KR + 150], y: [BUNKS.y + BUNKS.lower, BUNKS.y + BUNKS.lower] }, // bottom bunk
    { x: [KR + 226, KR + 278], y: [212, 212] }, // window sill
    { x: [KR + 306, KR + 376], y: [TOY_SHELF.top, TOY_SHELF.top] }, // top of the toy shelf
    { x: [KR + 308, KR + 374], y: [TOY_SHELF.cubby, TOY_SHELF.cubby] }, // toy shelf cubbies
    { x: [KR + 24, KR + 376], y: [492, 608] }, // floor
  ],
  craftroom: [
    { x: [CR + 104, CR + 296], y: [CRAFT_TABLE.backY + 4, CRAFT_TABLE.frontY - 4] }, // worktable
    { x: [CR + 32, CR + 128], y: [318, 318] }, // shelf under the pegboard
    { x: [CR + 172, CR + 228], y: [222, 222] }, // window sill
    { x: [CR + 24, CR + 376], y: [536, 608] }, // floor in front of the table
    { x: [CR + 24, CR + 72], y: [492, 608] }, // floor left of the table
    { x: [CR + 328, CR + 376], y: [492, 608] }, // floor right of the table
    // The paper rack's dowels (kept between its wall plates).
    ...RACK.rows.map((r) => ({ x: [RACK.x - 32, RACK.x + 32], y: [RACK.y + r - DOWEL_TOP, RACK.y + r - DOWEL_TOP] })),
  ],
  catroom: [
    { x: [CT + 26, CT + 98], y: [CAT_TREE.condo, CAT_TREE.condo] }, // top of the cat tree's condo
    { x: [CT + 24, CT + 86], y: [CAT_TREE.shelf, CAT_TREE.shelf] }, // cat tree shelf
    { x: [CT + 96, CT + 144], y: [CAT_TREE.cradle, CAT_TREE.cradle] }, // in the cradle on top
    { x: [CT + 178, CT + 222], y: [262, 262] }, // window sill
    { x: [CT + 268, CT + 296], y: [VANITY_Y, VANITY_Y] }, // vanity, beside the cat's grooming spot
    { x: [CT + 24, CT + 376], y: [492, 608] }, // floor
  ],
  study: [
    { x: [ST + 142, ST + 312], y: [DESK_Y, DESK_Y] }, // desk, right of the lamp
    { x: [ST + 30, ST + 88], y: [212, 212] }, // upper wall shelf
    { x: [ST + 30, ST + 88], y: [292, 292] }, // lower wall shelf
    { x: [ST + 322, ST + 366], y: [240, 240] }, // window sill
    { x: [ST + 24, ST + 376], y: [556, 608] }, // floor in front of the chair
    { x: [ST + 24, ST + 140], y: [492, 608] }, // floor left of the chair
    { x: [ST + 262, ST + 376], y: [492, 608] }, // floor right of the chair
  ],
  kidsbath: [
    { x: [TUB.x - 84, TUB.x + 90], y: [TUB.y, TUB.y] }, // tub rim, clear of the faucet
    { x: [SINK.x - 30, SINK.x + 2], y: [BATH_SHELF, BATH_SHELF] }, // shelf under the mirror, beside the toothbrushes
    { x: [KB + 176, KB + 224], y: [196, 196] }, // window sill
    { x: [KB + 24, KB + 376], y: [522, 608] }, // floor in front of the tub and sink
    { x: [KB + 24, KB + 92], y: [492, 608] }, // floor in front of the sink
    { x: [SINK.x - 34, SINK.x - 18], y: [SINK.y, SINK.y] }, // sink rim, left of the tap
  ],
  attic: [
    { x: [AT0 + 456, AT0 + 528], y: [ATTIC.trunk.top, ATTIC.trunk.top] }, // steamer trunk lid
    { x: [AT0 + 700, AT0 + 740], y: [ATTIC.boxes[1].top, ATTIC.boxes[1].top] }, // top of the box stack
    { x: [AT0 + 24, AT0 + 1176], y: [564, 608] }, // floor in front of the hatch, all the way across
    { x: [AT0 + 24, AT0 + 542], y: [496, 608] }, // floor left of the hatch
    { x: [AT0 + 658, AT0 + 1176], y: [496, 608] }, // floor right of the hatch
    { x: [AT0 + ATTIC.dresser.x0 + 14, AT0 + ATTIC.dresser.x1 - 14], y: [ATTIC.dresser.top, ATTIC.dresser.top] }, // dresser
    { x: [AT0 + ATTIC.rocker.x - 24, AT0 + ATTIC.rocker.x + 24], y: [ATTIC.rocker.seat, ATTIC.rocker.seat] }, // rocking chair seat
    ...ATTIC.shelf.shelves.map((y) => ({ x: [AT0 + ATTIC.shelf.x0 + 16, AT0 + ATTIC.shelf.x1 - 16], y: [y, y] })), // shelf unit
  ],
};
// Where new items land: mostly the main surface, sometimes the shelves.
const RANDOM_SURFACE = { kitchen: [0, 1, 3, 3, 3], dining: [3, 3, 3, 3, 2, 0, 1], photo: [0], powder: [2, 3, 2, 3, 0, 1], landing: [0, 1, 2, 3, 4], bedroom: [2, 2, 2, 0, 1, 3], closet: [3, 3, 0, 1, 2, 4, 5, 6], booknook: [0, 1, 2, 3, 4, 5, 6, 7, 8], kidsroom: [0, 1, 1, 3, 4, 5, 5], craftroom: [0, 0, 0, 1, 2, 3], study: [0, 0, 0, 1, 2, 3, 5, 6], catroom: [0, 1, 3, 4, 5, 5, 5], kidsbath: [0, 0, 0, 1, 2, 3, 3, 5], porch: [1, 1, 1, 0], backyard: [0, 0, 1, 2], attic: [0, 0, 1, 2, 3, 4, 5, 5, 6, 7, 8, 9] };
// Categories too big for the furniture start on the floor of their scene instead.
const RANDOM_SURFACE_FOR = { bathextras: [5], bushes: [1], catfurniture: [5] };
const SURFACE_CATS = {
  kitchen: new Set(['teatime', 'pantry', 'treats', 'plants', 'figures']),
  dining: new Set(['settings', 'centerpieces', 'feast', 'figures']),
  photo: new Set(['photoprops', 'figures']),
  powder: new Set(['vanity', 'bathextras', 'figures']),
  landing: new Set(['figures']),
  bedroom: new Set(['pillows', 'bedtime', 'figures']),
  closet: new Set(['accessories', 'closetdecor', 'figures']),
  booknook: new Set(['books', 'shelfdecor', 'figures']),
  kidsroom: new Set(['plushies', 'figures']),
  craftroom: new Set(['crafts', 'figures']),
  study: new Set(['desktop', 'figures']),
  catroom: new Set(['catfurniture', 'cattoys', 'figures']),
  kidsbath: new Set(['bathtoys', 'figures']),
  porch: new Set(['bushes', 'yard']),
  backyard: new Set(['snowplay']),
  attic: new Set(['figures']),
};
const onSurfaces = (cat, scene) => !!SURFACE_CATS[scene]?.has(cat);
// The side sections' floors, and whatever stands there (wings/, drawn in section coordinates), join their scene's
// surfaces. The attic's own artwork already fills its sides.
const SIDE_FLOOR_TOP = { porch: 492, backyard: LAWN_BACK };
for (const [id, list] of Object.entries(SURFACES)) {
  const wing = WINGS[id];
  if (!wing) continue;
  const { x, mid } = SCENE[id];
  const right = mid + VIEW_W;
  const y = [SIDE_FLOOR_TOP[id] ?? 496, 608];
  const place = (x0) => (s) => ({ x: [x0 + s.x[0], x0 + s.x[1]], y: s.y });
  list.push({ x: [x + 24, x + VIEW_W - 24], y }, { x: [right + 24, right + VIEW_W - 24], y }, ...wing.surfaces.left.map(place(x)), ...wing.surfaces.right.map(place(right)));
}
// Bedroom peg rails: pajama hangers hook on anywhere along them.
const PEG_RAILS = [
  { x: [BD + 40, BD + 108], y: 112 },
  { x: [BD + 292, BD + 360], y: 112 },
];
function railSpot(x) {
  const r = x < BD + 200 ? PEG_RAILS[0] : PEG_RAILS[1];
  return { x: clamp(x, r.x[0], r.x[1]), y: r.y };
}

/** Snap a standing item onto the closest surface in its scene. */
function snapSpot(scene, x, y) {
  const dist = (s) => Math.hypot(Math.max(s.x[0] - x, 0, x - s.x[1]), Math.max(s.y[0] - y, 0, y - s.y[1]));
  let best = SURFACES[scene][0];
  for (const s of SURFACES[scene]) if (dist(s) < dist(best)) best = s;
  return { x: clamp(x, best.x[0], best.x[1]), y: clamp(y, best.y[0], best.y[1]) };
}

// Dining table outline (world coordinates); tablecloths drape over it.
export const TABLE = { id: 'scene', backY: 440, frontY: 490, backL: D + 84, backR: D + 316, frontL: D + 64, frontR: D + 336, drop: 526 };
export const PREVIEW_TABLE = { id: 'pv', backY: -16, frontY: 4, backL: -34, backR: 34, frontL: -44, frontR: 44, drop: 24 };
/** Chandelier hanging points (centre candle cup) per scene, and the candle cups around it every style keeps. */
export const CHANDELIERS = {
  mantel: { x: M + 200, y: 80 },
  stairs: { x: S + 214, y: 104 },
  dining: { x: D + 200, y: 118 },
  closet: { x: CL + 200, y: 70 },
};
export const CHANDELIER_ARMS = [[-50, -6], [-25, -2], [0, 0], [25, -2], [50, -6]];
// Bottom centre of the photo corner's backdrop roll: backdrops and studio lights hang from here.
const ROLL = { x: P + 200, y: 72 };
// Bedroom: the bed, headboard and nightstands stand BED_DROP below where they were first drawn. The duvet
// hangs from the centre of the turned-down sheet; headboard decor from the top of the headboard's arch.
export const BED_DROP = 60;
const DUVET = { x: BD + 200, y: 400 + BED_DROP };
const HEADBOARD = { x: BD + 200, y: 265 + BED_DROP };

// Closet: the dressmaker's form stands on a podium in the middle. Outfits and wraps hang from the base of its
// neck; hats sit HAT_RISE above that, on the neck cap. Its art is drawn around the base of the neck, so tray
// previews can show clothes on it. Hanging clothes hook anywhere along the wardrobe rod.
const DRESS_FORM = { x: CL + 200, y: 262 };
export const HAT_RISE = 20;
const CLOSET_ROD = { x: [CL + 300, CL + 358], y: 128 };
const LINEN = '#efe4cf';
const LINEN_SEAM = '#c9b894';
const FORM_WOOD = '#6b4226';
const TORSO = 'M-8 0Q-30 0 -37 8Q-41 14 -36 26Q-35 36 -34 44Q-32 70 -22 88Q-20 96 -24 106Q-34 124 -33 138L-30 148Q0 154 30 148L33 138Q34 124 24 106Q20 96 22 88Q32 70 34 44Q35 36 36 26Q41 14 37 8Q30 0 8 0Z';
/** The form from its neck cap to its hips, without the stand. */
export const FORM_BUST_ART = `<ellipse cy="150" rx="30" ry="4" fill="${FORM_WOOD}"/><path d="M-8 2V-16H8V2Z" fill="#e2d5bc"/><path d="M2 2V-16H8V2Z" fill="#000" opacity=".08"/>
<path d="${TORSO}" fill="${LINEN}" stroke="${LINEN_SEAM}" stroke-width="1"/>
<path d="M6 1Q28 3 36 10Q40 17 35 28Q33 44 33 50Q30 72 21 88Q19 97 23 106Q33 124 32 140L30 148Q18 151 6 152Z" fill="#000" opacity=".07"/>
<path d="M-15 6Q-20 46 -13 88Q-9 112 -17 149M15 6Q20 46 13 88Q9 112 17 149" stroke="${LINEN_SEAM}" stroke-width="1" fill="none"/><path d="M0 3V151" stroke="${LINEN_SEAM}" stroke-width=".8" stroke-dasharray="2 2"/>
<path d="M-22 88Q0 92 22 88" stroke="#8a6d4a" stroke-width="1.2" fill="none" opacity=".6"/>
<ellipse cx="-36" cy="17" rx="4" ry="9" fill="#e2d5bc" stroke="${LINEN_SEAM}" stroke-width=".8"/><ellipse cx="36" cy="17" rx="4" ry="9" fill="#e2d5bc" stroke="${LINEN_SEAM}" stroke-width=".8"/>
<ellipse cy="-16" rx="10.5" ry="3.4" fill="${FORM_WOOD}"/><ellipse cy="-17" rx="8" ry="2" fill="#8a5a36"/><circle cy="-22" r="4.4" fill="${FORM_WOOD}"/><circle cx="-1.4" cy="-23.4" r="1.4" fill="#a26a42"/>`;
/** The whole form: podium, tripod stand and pole, then the bust. */
export const DRESS_FORM_ART = `<ellipse cy="276" rx="76" ry="7" fill="#000" opacity=".28"/><path d="M-68 258V270Q0 284 68 270V258Z" fill="#efe6d6"/><path d="M-68 266Q0 280 68 266" stroke="#c9a227" stroke-width="2" fill="none"/>
<path d="M30 260V277Q52 274 68 270V258Z" fill="#000" opacity=".08"/><ellipse cy="258" rx="68" ry="11" fill="#7a1f2b" stroke="#c9a227" stroke-width="1.6"/><ellipse cx="-14" cy="255" rx="34" ry="4" fill="#fff" opacity=".1"/>
<path d="M0 206L-34 252M0 206L34 252" stroke="${FORM_WOOD}" stroke-width="4.4" stroke-linecap="round"/><path d="M0 206V262" stroke="#5a3620" stroke-width="4.8" stroke-linecap="round"/><circle cy="206" r="5" fill="#5a3620"/>
<circle cx="-34" cy="253" r="2.6" fill="#2b2522"/><circle cx="34" cy="253" r="2.6" fill="#2b2522"/><circle cy="263" r="2.8" fill="#2b2522"/>
<rect x="-3" y="150" width="6" height="56" fill="#c9a227"/><rect x=".6" y="150" width="2.4" height="56" fill="#8a6d1c" opacity=".6"/>
<path d="M0 178H9" stroke="#8a6d1c" stroke-width="2" stroke-linecap="round"/><rect x="-4.5" y="174" width="9" height="8" rx="2" fill="#a8841c"/><circle cx="10" cy="178" r="2.4" fill="#c9a227"/>
${FORM_BUST_ART}`;

// Powder room fixtures that decorations dress. The art is drawn around each fixture's centre, so tray
// previews can show it behind the decoration.
export const MIRROR = { x: B + 210, y: 186, rx: 56, ry: 78 }; // radii run along the middle of the frame
export const MIRROR_ART = `<ellipse rx="${MIRROR.rx + 5}" ry="${MIRROR.ry + 5}" fill="#8a6d1c"/><ellipse rx="${MIRROR.rx + 4}" ry="${MIRROR.ry + 4}" fill="#c9a227"/><ellipse rx="${MIRROR.rx}" ry="${MIRROR.ry}" fill="none" stroke="#ecd27a" stroke-width="1.6"/>
<ellipse rx="${MIRROR.rx - 4}" ry="${MIRROR.ry - 4}" fill="url(#mirror-g)" stroke="#8a6d1c" stroke-width="1"/><path d="M-30 -22L6 -58M-34 0L-14 -20M8 48L32 24" stroke="#fff" stroke-width="3.4" opacity=".35" stroke-linecap="round"/>`;
const TOWEL_BAR = { x: B + 343, y: 326 };
export const TOWEL_BAR_ART = '<circle cx="-36" r="5" fill="#a8841c"/><circle cx="36" r="5" fill="#a8841c"/><rect x="-38" y="-2.4" width="76" height="4.8" rx="2.4" fill="#d8b74a"/><rect x="-36" y="-1.6" width="72" height="1.4" rx=".7" fill="#f6e3a1"/>';
export const LID = { x: B + 62, y: 412, rx: 33, ry: 20 };
export const LID_ART = `<ellipse cy="4" rx="${LID.rx + 2}" ry="${LID.ry + 1}" fill="#cfd6da"/><ellipse rx="${LID.rx + 1}" ry="${LID.ry}" fill="#fbfcfd" stroke="#c3ccd1" stroke-width="1"/><ellipse cx="-6" cy="-6" rx="17" ry="6" fill="#fff"/>`;

/**
 * The front of the house (scene coordinates; `x` is the scene's offset). The facade stands on the ground at
 * `ground`; the door leaf, the doorstep landing (top surface back to front, then its riser) and the step below it
 * are what the room styling draws and decorations dress. Door decor hangs from `wreath`, roof lights from
 * `eave` (the bottom of the gutter) and the doormat lies centred on `mat`.
 */
export const PORCH = {
  x: FD,
  ground: 470,
  door: { x0: 156, x1: 244, top: 224, bottom: 462 },
  landing: { x0: 124, x1: 276, back: 462, front: 476, foot: 490, flare: 6 },
  step: { x0: 110, x1: 290, back: 490, front: 500, foot: 514, flare: 6 },
  wreath: { x: FD + 200, y: 300 },
  eave: { x: FD + 200, y: 62 },
  mat: { x: FD + 200, y: 469 },
};

export const APEX = { x: 200, y: 86 };
const CX = 200;

/**
 * Draw order of item layers, back to front. Everything standing on the floor, steps or furniture shares the
 * depth-sorted `floor` layer; photo booth props are held up in front of everything.
 */
export const LAYER_ORDER = ['backdrops', 'corkboard', 'bedding', 'bunkbedding', 'bubblebath', 'runners', 'toytrains', 'fixtures', 'outdoor', 'garlands', 'ornaments', 'toppers', 'wreaths', 'figures', 'stockings', 'mgarlands', 'newel', 'chandelier', 'headboard', 'pajamas', 'wardrobe', 'bathtowels', 'craftline', 'paperrolls', 'outfits', 'wraps', 'hats', 'snowarms', 'snowbuttons', 'snoweyes', 'snownoses', 'snowscarves', 'snowhats', 'throws', 'chaircovers', 'shelftrims', 'studiolights', 'accents', 'floor', 'booth'];

// Drawn back to front; the bottom tier is widest.
const TIERS = [
  { top: 200, bottom: 455, hw: 162 },
  { top: 130, bottom: 315, hw: 116 },
  { top: 84, bottom: 200, hw: 72 },
];

const r1 = (n) => Math.round(n * 10) / 10;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = ([a, b], t) => a + (b - a) * t;
const onTree = (cat) => cat === 'ornaments' || cat === 'decor' || cat === 'birds';

// ---------- staircase geometry ----------

/** Steps bottom to top; the flight narrows and sweeps right as it rises (world coordinates). */
export const STEPS = Array.from({ length: 12 }, (_, i) => {
  const s = i / 11;
  const cx = S + 170 + 150 * (1 - Math.cos((s * Math.PI) / 2));
  const w = 230 - 110 * s;
  return { cx, w, top: 470 - (i + 1) * 24, h: 24, xl: cx - w / 2, xr: cx + w / 2 };
});
const LANDING = STEPS.at(-1);
const RAIL_RISE = 46; // handrail height above each tread
const NEWEL_X = STEPS[0].xl + 8;
export const NEWEL = { x: NEWEL_X, y: 380 }; // top of the newel post cap
const RAIL_REF = 300; // y of a banister garland hugging the rail; dragging lower deepens its swags
const SWAG_DEPTH = 36;

/** Centripetal-free Catmull-Rom through points, sampled `seg` times per span. */
function catmull(points, seg = 12) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    for (let k = i ? 1 : 0; k <= seg; k++) {
      const t = k / seg;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  return out;
}

// ---------- zones ----------

// Where each category's anchor may sit (world coordinates). Tree ornaments use the tree silhouette instead.
const ZONES = {
  garlands: { x: [CX, CX], y: [140, 440] },
  toppers: { x: [APEX.x, APEX.x], y: [APEX.y, APEX.y] },
  stockings: { x: [M + 70, M + 318], y: [304, 304] },
  wreaths: { x: [M + 140, M + 260], y: [110, 210] },
  runners: { x: [S + 200, S + 200], y: [300, 300] },
  newel: { x: [NEWEL.x, NEWEL.x], y: [NEWEL.y, NEWEL.y] },
  tablecloths: { x: [D + 200, D + 200], y: [465, 465] },
  backdrops: { x: [ROLL.x, ROLL.x], y: [ROLL.y, ROLL.y] },
  studiolights: { x: [ROLL.x, ROLL.x], y: [ROLL.y, ROLL.y] },
  mirrortrims: { x: [MIRROR.x, MIRROR.x], y: [MIRROR.y, MIRROR.y] },
  towels: { x: [TOWEL_BAR.x, TOWEL_BAR.x], y: [TOWEL_BAR.y, TOWEL_BAR.y] },
  lidcovers: { x: [LID.x, LID.x], y: [LID.y, LID.y] },
  booth: { x: [P + 30, P + 370], y: [40, 590] },
  doordecor: { x: [PORCH.wreath.x, PORCH.wreath.x], y: [PORCH.wreath.y, PORCH.wreath.y] },
  roofline: { x: [PORCH.eave.x, PORCH.eave.x], y: [PORCH.eave.y, PORCH.eave.y] },
  doormats: { x: [PORCH.mat.x, PORCH.mat.x], y: [PORCH.mat.y, PORCH.mat.y] },
  bedding: { x: [DUVET.x, DUVET.x], y: [DUVET.y, DUVET.y] },
  headboard: { x: [HEADBOARD.x, HEADBOARD.x], y: [HEADBOARD.y, HEADBOARD.y] },
  throws: { x: [CHAIR.x, CHAIR.x], y: [CHAIR.y, CHAIR.y] },
  shelftrims: { x: [BOOKCASES.x, BOOKCASES.x], y: [BOOKCASES.y, BOOKCASES.y] },
  outfits: { x: [DRESS_FORM.x, DRESS_FORM.x], y: [DRESS_FORM.y, DRESS_FORM.y] },
  wraps: { x: [DRESS_FORM.x, DRESS_FORM.x], y: [DRESS_FORM.y, DRESS_FORM.y] },
  hats: { x: [DRESS_FORM.x, DRESS_FORM.x], y: [DRESS_FORM.y - HAT_RISE, DRESS_FORM.y - HAT_RISE] },
  wardrobe: { x: CLOSET_ROD.x, y: [CLOSET_ROD.y, CLOSET_ROD.y] },
  bunkbedding: { x: [BUNKS.x, BUNKS.x], y: [BUNKS.y, BUNKS.y] },
  toytrains: { x: [TRACK.x, TRACK.x], y: [TRACK.y, TRACK.y] },
  paperrolls: { x: [RACK.x, RACK.x], y: [RACK.y, RACK.y] },
  craftline: { x: CRAFT_LINE.x, y: [CRAFT_LINE.y, CRAFT_LINE.y] },
  corkboard: { x: [CORKBOARD.x, CORKBOARD.x], y: [CORKBOARD.y, CORKBOARD.y] },
  chaircovers: { x: [OFFICE_CHAIR.x, OFFICE_CHAIR.x], y: [OFFICE_CHAIR.y, OFFICE_CHAIR.y] },
  bubblebath: { x: [TUB.x, TUB.x], y: [TUB.y, TUB.y] },
  bathtowels: { x: [TOWEL_PEG.x, TOWEL_PEG.x], y: [TOWEL_PEG.y, TOWEL_PEG.y] },
  ...Object.fromEntries(Object.entries(SNOWMAN_PARTS).map(([cat, dy]) => [cat, { x: [SNOWMAN.x, SNOWMAN.x], y: [SNOWMAN.y + dy, SNOWMAN.y + dy] }])),
};
const BOOTH_START_Y = [150, 420]; // new booth props appear at about head height
// Floor band per scene for standing items' bottom anchor (the mantel's starts at the hearth; the landing's clears the stairwell).
const FLOOR = {
  tree: { x: [44, 356], y: [508, 608] },
  mantel: { x: [M + 24, M + 376], y: [484, 608] },
  stairs: { x: [S + 24, S + 376], y: [496, 608] },
  photo: { x: [P + 56, P + 344], y: [492, 608] },
  landing: { x: [LD + 176, LD + 376], y: [496, 608] },
  kidsroom: { x: [KR + 24, KR + 376], y: [492, 608] },
  craftroom: { x: [CR + 24, CR + 376], y: [536, 608] },
  catroom: { x: [CT + 24, CT + 376], y: [492, 608] },
  attic: { x: [AT + 24, AT + 376], y: [564, 608] },
};
// A floor band reaching the sides of the middle section carries on across the side sections.
for (const [id, f] of Object.entries(FLOOR)) {
  const { x, mid, w } = SCENE[id];
  f.x = [f.x[0] - mid <= 60 ? x + 24 : f.x[0], mid + VIEW_W - f.x[1] <= 60 ? x + w - 24 : f.x[1]];
}
const SHELF = { x: [M + 60, M + 340], y: [289, 289] };
const SHELF_DROP_Y = 400; // mantel pieces dragged below this leave the shelf for the floor
const FLOOR_TOP = 470;

function zone(cat, scene, y) {
  switch (cat) {
    case 'presents':
      return FLOOR[scene];
    case 'figures':
      return y < SHELF_DROP_Y ? SHELF : FLOOR.mantel;
    case 'accents':
      return { x: [SCENE[scene].x + 20, SCENE[scene].x + SCENE[scene].w - 20], y: [40, 608] };
    case 'chandelier': {
      const p = CHANDELIERS[scene];
      return { x: [p.x, p.x], y: [p.y, p.y] };
    }
    case 'mgarlands':
      if (scene === 'stairs') return { x: [S + 200, S + 200], y: [RAIL_REF, RAIL_REF + SWAG_DEPTH] };
      if (scene === 'kitchen') return { x: [K + 200, K + 200], y: [36, 200] };
      if (scene === 'powder') return { x: [B + 200, B + 200], y: [36, 300] };
      if (scene === 'closet') return { x: [CL + 200, CL + 200], y: [36, 200] };
      return { x: [M + 200, M + 200], y: [130, 300] };
    default:
      return ZONES[cat];
  }
}

/** Snap a standing item to the nearest step tread (or the floor below the flight). */
function stairSpot(x, y) {
  if (y >= FLOOR_TOP + 8) {
    const f = FLOOR.stairs;
    return { x: clamp(x, f.x[0], f.x[1]), y: clamp(y, f.y[0], f.y[1]) };
  }
  let best = STEPS[0];
  for (const s of STEPS) if (Math.abs(s.top - y) < Math.abs(best.top - y)) best = s;
  return { x: clamp(x, best.xl + 22, best.xr - 16), y: best.top };
}

/** Where the first item of a category goes in a scene when there is an obvious spot. */
export const DEFAULT_SPOT = {
  mantel: { mgarlands: { x: M + 200, y: 300 } },
  stairs: { mgarlands: { x: S + 200, y: RAIL_REF + 12 } },
  kitchen: { mgarlands: { x: K + 200, y: 46 } },
  powder: { mgarlands: { x: B + 200, y: 46 } },
  closet: { mgarlands: { x: CL + 200, y: 46 } },
};

/** Whether an item stands on the floor, steps or furniture (and so is depth-sorted with other standing items). */
export function isOnFloor(cat, y, scene) {
  if (cat === 'presents' || onSurfaces(cat, scene)) return true;
  if (cat === 'figures') return scene === 'stairs' || y >= SHELF_DROP_Y;
  return cat === 'accents' && y >= FLOOR_TOP;
}

/** Half-width of the tree silhouette at height y (0 outside the tree). */
export function treeHalfWidth(y) {
  let w = 0;
  for (const t of TIERS) {
    if (y >= t.top && y <= t.bottom + 4) {
      w = Math.max(w, (t.hw * (Math.min(y, t.bottom) - t.top)) / (t.bottom - t.top));
    }
  }
  return w;
}

/** Keep an item's anchor inside the zone its category may use in the given scene. */
export function constrain(cat, x, y, scene) {
  if (onTree(cat)) {
    const cy = clamp(y, 126, 452);
    const hw = Math.max(0, treeHalfWidth(cy) - 10);
    return { x: clamp(x, CX - hw, CX + hw), y: cy };
  }
  if (cat === 'figures' && scene === 'stairs') return stairSpot(x, y);
  if (cat === 'pajamas') return railSpot(x);
  if (onSurfaces(cat, scene)) return snapSpot(scene, x, y);
  const z = zone(cat, scene, y);
  return { x: clamp(x, z.x[0], z.x[1]), y: clamp(y, z.y[0], z.y[1]) };
}

/**
 * A random valid anchor for a category (figurines start on a shelf or step, accents above the floor), inside `view`
 * ([x0, x1]) where the category can go there.
 */
export function randomSpot(cat, scene, view = [-Infinity, Infinity]) {
  const seen = ([a, b]) => b >= view[0] && a <= view[1];
  const inView = ([a, b]) => (seen([a, b]) ? [Math.max(a, view[0]), Math.min(b, view[1])] : [a, b]);
  if (onTree(cat)) {
    const y = 120 + Math.random() * 330;
    return constrain(cat, CX + (Math.random() * 2 - 1) * treeHalfWidth(y), y);
  }
  if (cat === 'figures' && scene === 'stairs') {
    const s = STEPS[Math.floor(Math.random() * STEPS.length)];
    return stairSpot(lerp([s.xl, s.xr], Math.random()), s.top);
  }
  if (cat === 'pajamas') {
    const r = PEG_RAILS[Math.floor(Math.random() * PEG_RAILS.length)];
    return railSpot(lerp(r.x, Math.random()));
  }
  if (onSurfaces(cat, scene)) {
    // Mostly the favourite surfaces in view; failing those, any surface in view.
    const all = SURFACES[scene];
    const favourites = (RANDOM_SURFACE_FOR[cat] ?? RANDOM_SURFACE[scene]).map((i) => all[i]);
    const pool = [favourites.filter((s) => seen(s.x)), all.filter((s) => seen(s.x)), favourites].find((p) => p.length);
    const s = pool[Math.floor(Math.random() * pool.length)];
    return snapSpot(scene, lerp(inView(s.x), Math.random()), lerp(s.y, Math.random()));
  }
  const z =
    cat === 'figures' ? (seen(SHELF.x) ? SHELF : FLOOR[scene])
    : cat === 'accents' ? { x: zone(cat, scene).x, y: [40, 440] }
    : cat === 'booth' ? { x: ZONES.booth.x, y: BOOTH_START_Y }
    : zone(cat, scene, 0);
  return constrain(cat, lerp(inView(z.x), Math.random()), lerp(z.y, Math.random()), scene);
}

// ---------- paths ----------

/** Points spaced `step` apart along a polyline. */
export function resample(pts, step) {
  const out = [pts[0]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const len = Math.hypot(bx - ax, by - ay);
    let d = step - carry;
    while (d <= len) {
      const t = d / len;
      out.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
      d += step;
    }
    carry = len - (d - step);
  }
  return out;
}

function swoops(p0, p1, count, sag) {
  const dense = [];
  for (let s = 0; s < count; s++) {
    const a = [p0[0] + ((p1[0] - p0[0]) * s) / count, p0[1] + ((p1[1] - p0[1]) * s) / count];
    const b = [p0[0] + ((p1[0] - p0[0]) * (s + 1)) / count, p0[1] + ((p1[1] - p0[1]) * (s + 1)) / count];
    const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag * 2];
    for (let i = s ? 1 : 0; i <= 40; i++) {
      const t = i / 40;
      const u = 1 - t;
      dense.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]);
    }
  }
  return resample(dense, 2);
}

const RAIL = resample(catmull([...STEPS.map((s) => [s.xl + 8, s.top - RAIL_RISE]), [S + 420, LANDING.top - RAIL_RISE]]), 2);
const railYAt = (x) => (RAIL.find(([px]) => px >= x) ?? RAIL.at(-1))[1];

/** Swags hung from the banister: anchors every ~60px along the rail; lower y means tighter swags. */
function banisterPoints(y) {
  const sag = 2 + (y - RAIL_REF) * 0.7;
  const anchors = RAIL.filter((_, i) => i % 30 === 0);
  return anchors.slice(1).flatMap((b, i) => swoops(anchors[i], b, 1, sag));
}

/** Path for a garland item: draped across the tree, swagged along the mantel / chimney, or hung from the banister. */
export function garlandPoints(cat, x, y) {
  if (cat === 'mgarlands') {
    if (sceneAt(x) === 'stairs') return banisterPoints(y);
    if (sceneAt(x) === 'kitchen') return swoops([K + 10, y], [K + 390, y], 4, 9);
    if (sceneAt(x) === 'powder') return swoops([B + 10, y], [B + 390, y], 4, 9);
    if (sceneAt(x) === 'closet') return swoops([CL + 10, y], [CL + 390, y], 4, 9);
    // Low enough and it drapes the whole shelf; higher up it spans the chimney breast.
    return y >= 262 ? swoops([M + 42, y], [M + 358, y], 3, 12) : swoops([M + 88, y], [M + 312, y], 2, 14);
  }
  const yl = y - 12;
  const yr = y + 12;
  const xl = CX - Math.max(0, treeHalfWidth(yl) - 8);
  const xr = CX + Math.max(0, treeHalfWidth(yr) - 8);
  const count = xr - xl > 170 ? 2 : 1;
  return swoops([xl, yl], [xr, yr], count, 8 + ((xr - xl) / count) * 0.06);
}

export const PREVIEW_GARLAND = swoops([-27, -7], [27, -3], 1, 7);

// Four little steps for runner previews in the tray.
export const PREVIEW_STEPS = Array.from({ length: 4 }, (_, i) => {
  const w = 46 - i * 6;
  const cx = -6 + i * 5;
  return { cx, w, top: 26 - (i + 1) * 13, h: 13, xl: cx - w / 2, xr: cx + w / 2 };
});

function stepsArt(steps, lip = 4) {
  return steps
    .slice()
    .reverse()
    .map(({ cx, top, h, xl, xr }) => {
      const bottom = top + h;
      return `<path d="M${r1(xl)} ${top}H${r1(xr)}V${bottom}Q${r1(cx)} ${bottom + 3} ${r1(xl)} ${bottom}Z" fill="#e9dcc6"/>
<path d="M${r1(cx + (xr - cx) * 0.4)} ${top}H${r1(xr)}V${bottom}Q${r1(cx + (xr - cx) * 0.7)} ${bottom + 2} ${r1(cx + (xr - cx) * 0.4)} ${bottom + 2.5}Z" fill="#000" opacity=".07"/>
<rect x="${r1(xl - 3)}" y="${top - lip}" width="${r1(xr - xl + 6)}" height="${lip + 1}" rx="1.5" fill="#8a5a36"/><rect x="${r1(xl - 3)}" y="${top - lip}" width="${r1(xr - xl + 6)}" height="1.2" fill="#b07a4c"/>`;
    })
    .join('');
}

export const PREVIEW_STAIRS_ART = stepsArt(PREVIEW_STEPS, 2.5);

// ---------- artwork ----------

function tierPath({ top, bottom, hw }) {
  const n = Math.max(3, Math.round(hw / 22));
  const seg = (2 * hw) / n;
  let d = `M${CX} ${top} L${CX + hw} ${bottom}`;
  let ribs = '';
  for (let i = 1; i <= n; i++) {
    const x = CX + hw - i * seg;
    d += ` Q${r1(x + seg / 2)} ${bottom + 11} ${r1(x)} ${bottom}`;
    if (i < n) ribs += `M${CX} ${top + 18}L${r1(x)} ${bottom + 2}`;
  }
  return `<path d="${d}Z" fill="url(#tree-g)"/><path d="${ribs}" stroke="#0e3a20" stroke-opacity=".28" stroke-width="1.6"/>`;
}

const flakes = (x0, w, y0, n) =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + 4 + ((i * 37) % (w - 8));
    return `<circle class="flake" cx="${x}" cy="${y0}" r="${1 + (i % 3) * 0.5}" fill="#fff" style="animation-duration:${4 + (i % 5)}s;animation-delay:-${(i * 0.9).toFixed(1)}s"/>`;
  }).join('');

const starDots = (pts) => pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 0.9 : 1.3}" fill="#fff" opacity=".8"/>`).join('');

/** Window glass, frames and sills (curtains and window decorations are drawn over these by the room styling). */
function windowsArt() {
  const arch = 'M30 230 V105 A45 45 0 0 1 120 105 V230Z';
  return `<ellipse cx="200" cy="300" rx="230" ry="260" fill="url(#warm)"/>
<g clip-path="url(#win-clip)"><rect x="24" y="46" width="92" height="128" fill="url(#sky-g)"/>${starDots([[38, 62], [58, 84], [104, 60], [46, 128], [96, 112], [76, 56]])}
<circle cx="92" cy="74" r="11" fill="#fdf3c8" mask="url(#moon-m)"/>${flakes(24, 92, 40, 14)}
<path d="M24 164 Q50 152 74 160 T116 156 V174 H24Z" fill="#eef4fb"/></g>
<rect x="24" y="46" width="92" height="128" fill="none" stroke="#efe3cc" stroke-width="6"/>
<path d="M70 46V174M24 110H116" stroke="#efe3cc" stroke-width="4"/>
<rect x="16" y="174" width="108" height="8" rx="2" fill="#e6d7bd"/>
<g transform="translate(${S} 0)">
<clipPath id="stair-win-clip"><path d="${arch}"/></clipPath>
<g clip-path="url(#stair-win-clip)"><rect x="30" y="60" width="90" height="170" fill="url(#sky-g)"/>${starDots([[48, 92], [96, 80], [70, 120], [104, 140], [44, 160]])}
${flakes(30, 90, 50, 12)}<path d="M30 214 Q60 202 86 210 T120 206 V230 H30Z" fill="#eef4fb"/></g>
<path d="${arch}" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M75 60V230M30 150H120" stroke="#efe3cc" stroke-width="4"/>
<rect x="22" y="230" width="106" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${K} 0)">
<rect x="150" y="70" width="100" height="120" fill="url(#sky-g)"/>
<g clip-path="url(#kitchen-win-clip)">${starDots([[166, 86], [232, 82], [196, 100], [240, 120], [160, 128]])}${flakes(150, 100, 64, 12)}
<path d="M150 168 Q176 156 200 164 T250 160 V190 H150Z" fill="#eef4fb"/><path d="M226 166 l8 -16 8 16Z" fill="#1f4f3a"/><path d="M229 158 l5 -12 5 12Z" fill="#2a6a4a"/></g>
<clipPath id="kitchen-win-clip"><rect x="150" y="70" width="100" height="120"/></clipPath>
<rect x="150" y="70" width="100" height="120" fill="none" stroke="#efe3cc" stroke-width="6"/>
<path d="M200 70V190M150 130H250" stroke="#efe3cc" stroke-width="4"/>
<rect x="142" y="190" width="116" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${D} 0)">
<clipPath id="dining-win-clip"><path d="${diningArch}"/></clipPath>
<g clip-path="url(#dining-win-clip)"><rect x="150" y="66" width="100" height="186" fill="url(#sky-g)"/>${starDots([[168, 104], [232, 96], [200, 120], [176, 150], [236, 160]])}
<circle cx="226" cy="118" r="9" fill="#fdf3c8"/>${flakes(150, 100, 60, 12)}<path d="M150 228 Q178 214 202 222 T250 216 V252 H150Z" fill="#eef4fb"/></g>
<path d="${diningArch}" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M200 66V252M150 170H250" stroke="#efe3cc" stroke-width="4"/>
<rect x="142" y="252" width="116" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${B} 0)">
<clipPath id="powder-win-clip"><rect x="318" y="80" width="50" height="130"/></clipPath>
<g clip-path="url(#powder-win-clip)"><rect x="318" y="80" width="50" height="130" fill="url(#sky-g)"/>${starDots([[328, 96], [358, 104], [334, 128], [352, 150]])}${flakes(318, 50, 74, 8)}
<path d="M318 192Q332 182 344 188T368 184V210H318Z" fill="#eef4fb"/></g>
<rect x="318" y="80" width="50" height="130" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M318 145H368" stroke="#efe3cc" stroke-width="4"/>
<rect x="310" y="210" width="66" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${BD} 0)">
<clipPath id="bedroom-win-clip"><rect x="152" y="74" width="96" height="136"/></clipPath>
<g clip-path="url(#bedroom-win-clip)"><rect x="152" y="74" width="96" height="136" fill="url(#sky-g)"/>${starDots([[166, 90], [230, 86], [198, 104], [238, 128], [162, 132]])}
<circle cx="174" cy="104" r="8" fill="#fdf3c8"/>${flakes(152, 96, 70, 12)}<path d="M152 190Q178 178 200 186T248 182V210H152Z" fill="#eef4fb"/></g>
<rect x="152" y="74" width="96" height="136" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M200 74V210M152 142H248" stroke="#efe3cc" stroke-width="4"/>
<rect x="144" y="210" width="112" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${BK} 0)">
<clipPath id="nook-win-clip"><path d="${nookArch}"/></clipPath>
<g clip-path="url(#nook-win-clip)"><rect x="162" y="86" width="76" height="142" fill="url(#sky-g)"/>${starDots([[176, 112], [222, 104], [194, 134], [228, 152], [172, 160]])}
<circle cx="214" cy="126" r="7" fill="#fdf3c8"/>${flakes(162, 76, 80, 10)}<path d="M162 206Q182 194 202 202T238 198V228H162Z" fill="#eef4fb"/><path d="M178 205l6 -13 6 13Z M187 207l5 -10 5 10Z" fill="#1f4f3a"/></g>
<path d="${nookArch}" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M200 86V228M162 168H238" stroke="#efe3cc" stroke-width="4"/>
<rect x="154" y="228" width="92" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${KR} 0)">
<clipPath id="kids-win-clip"><rect x="214" y="84" width="76" height="128"/></clipPath>
<g clip-path="url(#kids-win-clip)"><rect x="214" y="84" width="76" height="128" fill="url(#sky-g)"/>${starDots([[226, 100], [276, 96], [250, 118], [282, 136], [222, 140]])}
<circle cx="266" cy="112" r="7" fill="#fdf3c8"/>${flakes(214, 76, 80, 10)}<path d="M214 194Q236 182 254 190T290 186V212H214Z" fill="#eef4fb"/></g>
<rect x="214" y="84" width="76" height="128" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M252 84V212M214 148H290" stroke="#efe3cc" stroke-width="4"/>
<rect x="206" y="212" width="92" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${CR} 0)">
<clipPath id="craft-win-clip"><path d="${craftArch}"/></clipPath>
<g clip-path="url(#craft-win-clip)"><rect x="160" y="100" width="80" height="122" fill="url(#sky-g)"/>${starDots([[174, 130], [224, 122], [196, 150], [230, 170], [170, 176]])}
<circle cx="182" cy="142" r="6" fill="#fdf3c8"/>${flakes(160, 80, 96, 10)}<path d="M160 202Q182 190 202 198T240 194V222H160Z" fill="#eef4fb"/></g>
<path d="${craftArch}" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M200 100V222M160 166H240" stroke="#efe3cc" stroke-width="4"/>
<rect x="152" y="222" width="96" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${ST} 0)">
<clipPath id="study-win-clip"><rect x="312" y="100" width="64" height="140"/></clipPath>
<g clip-path="url(#study-win-clip)"><rect x="312" y="100" width="64" height="140" fill="url(#sky-g)"/>${starDots([[322, 116], [364, 112], [340, 134], [368, 156], [326, 162]])}
<circle cx="352" cy="128" r="6" fill="#fdf3c8"/>${flakes(312, 64, 96, 8)}<path d="M312 220Q330 210 346 216T376 212V240H312Z" fill="#eef4fb"/><path d="M352 218l5 -12 5 12Z" fill="#1f4f3a"/></g>
<rect x="312" y="100" width="64" height="140" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M344 100V240M312 170H376" stroke="#efe3cc" stroke-width="4"/>
<rect x="304" y="240" width="80" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${CT} 0)">
<clipPath id="catroom-win-clip"><path d="${catArch}"/></clipPath>
<g clip-path="url(#catroom-win-clip)"><rect x="168" y="150" width="64" height="112" fill="url(#sky-g)"/>${starDots([[178, 176], [220, 170], [196, 196], [224, 214], [176, 222]])}
<circle cx="212" cy="186" r="6" fill="#fdf3c8"/>${flakes(168, 64, 146, 8)}<path d="M168 244Q186 234 202 240T232 236V262H168Z" fill="#eef4fb"/></g>
<path d="${catArch}" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M200 150V262M168 210H232" stroke="#efe3cc" stroke-width="4"/>
<rect x="160" y="262" width="80" height="8" rx="2" fill="#e6d7bd"/>
</g>
<g transform="translate(${KB} 0)">
<clipPath id="bath-win-clip"><rect x="164" y="92" width="72" height="104"/></clipPath>
<g clip-path="url(#bath-win-clip)"><rect x="164" y="92" width="72" height="104" fill="url(#sky-g)"/>${starDots([[176, 108], [224, 104], [198, 124], [228, 146], [172, 150]])}
<circle cx="214" cy="118" r="6" fill="#fdf3c8"/>${flakes(164, 72, 88, 9)}<path d="M164 178Q184 168 200 174T236 170V196H164Z" fill="#eef4fb"/></g>
<rect x="164" y="92" width="72" height="104" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M200 92V196M164 144H236" stroke="#efe3cc" stroke-width="4"/>
<rect x="156" y="196" width="88" height="8" rx="2" fill="#e6d7bd"/>
</g>`;
}

const diningArch = 'M150 252 V116 A50 50 0 0 1 250 116 V252Z';
const nookArch = 'M162 228 V124 A38 38 0 0 1 238 124 V228Z';
const craftArch = 'M160 222 V140 A40 40 0 0 1 240 140 V222Z';
const catArch = 'M168 262 V182 A32 32 0 0 1 232 182 V262Z';

function dining(wood) {
  const dark = tone(wood, 0.7);
  const chairWood = tone(wood, 0.84);
  const brass = '#c9a227';
  const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${brass}"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1.6"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/>`;
  // Table in local coordinates; chairs stand behind it, their back legs reaching the floor below the table.
  const T = { ...TABLE, backL: TABLE.backL - D, backR: TABLE.backR - D, frontL: TABLE.frontL - D, frontR: TABLE.frontR - D };
  const legFoot = T.frontY + 78;
  const backFoot = T.frontY + 50;
  const cy = T.backY - 82;
  const chair = (cx) => `<rect x="${cx - 20}" y="${cy}" width="5" height="${backFoot - 6 - cy}" rx="2" fill="${chairWood}"/><rect x="${cx + 15}" y="${cy}" width="5" height="${backFoot - 6 - cy}" rx="2" fill="${chairWood}"/>
<path d="M${cx - 22} ${cy + 4} Q${cx} ${cy - 10} ${cx + 22} ${cy + 4} V${cy + 12} Q${cx} ${cy} ${cx - 22} ${cy + 12}Z" fill="${chairWood}"/>
<path d="M${cx - 5} ${cy + 12} Q${cx - 10} ${cy + 34} ${cx - 4} ${cy + 52} Q${cx - 2} ${cy + 68} ${cx - 6} ${cy + 86} H${cx + 6} Q${cx + 2} ${cy + 68} ${cx + 4} ${cy + 52} Q${cx + 10} ${cy + 34} ${cx + 5} ${cy + 12}Z" fill="${wood}" stroke="${dark}" stroke-width=".8"/>`;
  const leg = (x, top, foot, w, fill) => `<path d="M${x} ${top} H${x + w} L${x + w - 2} ${foot - 4} H${x + 2}Z" fill="${fill}"/><rect x="${x + 1}" y="${foot - 4}" width="${w - 2}" height="4" rx="1" fill="${dark}"/>`;
  return `<g transform="translate(${D} 0)"><g id="art-dining-wall">
<ellipse cx="68" cy="236" rx="40" ry="54" fill="#c9a227"/><ellipse cx="68" cy="236" rx="34" ry="48" fill="url(#mirror-g)"/>
<path d="M52 206 L80 196 M50 222 L72 214" stroke="#fff" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>
<rect x="14" y="336" width="108" height="8" rx="2" fill="${dark}"/>
${panel(18, 344, 50, 22)}${panel(68, 344, 50, 22)}${knob(43, 355)}${knob(93, 355)}
${panel(18, 366, 50, 82)}${panel(68, 366, 50, 82)}${knob(62, 380)}${knob(74, 380)}
<rect x="20" y="448" width="6" height="12" fill="${dark}"/><rect x="110" y="448" width="6" height="12" fill="${dark}"/>
<rect x="286" y="140" width="104" height="10" rx="2" fill="${dark}"/>
<rect x="290" y="150" width="96" height="164" fill="${wood}"/><rect x="298" y="158" width="80" height="150" fill="${tone(wood, 0.4)}"/>
<rect x="298" y="230" width="80" height="5" fill="${tone(wood, 1.3)}"/><rect x="298" y="230" width="80" height="1.4" fill="${tone(wood, 1.65)}"/>
<rect x="286" y="308" width="104" height="8" rx="2" fill="${dark}"/>
${panel(290, 316, 48, 132)}${panel(338, 316, 48, 132)}${knob(332, 340)}${knob(344, 340)}
<rect x="292" y="448" width="6" height="12" fill="${dark}"/><rect x="378" y="448" width="6" height="12" fill="${dark}"/></g>
${chair(130)}${chair(270)}
${leg(T.backL + 6, T.backY, backFoot, 10, tone(wood, 0.58))}${leg(T.backR - 16, T.backY, backFoot, 10, tone(wood, 0.58))}
<path d="M${T.backL} ${T.backY} H${T.backR} L${T.frontR} ${T.frontY} H${T.frontL}Z" fill="${tone(wood, 1.14)}"/>
<path d="M${T.backL} ${T.backY} H${T.backR}" stroke="${tone(wood, 1.55)}" stroke-width="2"/>
<rect x="${T.frontL}" y="${T.frontY}" width="${T.frontR - T.frontL}" height="14" fill="${chairWood}"/>
${leg(T.frontL + 8, T.frontY + 14, legFoot, 12, dark)}${leg(T.frontR - 20, T.frontY + 14, legFoot, 12, dark)}
</g>`;
}

function photoCorner() {
  const metal = '#2b2f36';
  const tripod = (x, top, foot, spread) =>
    `<path d="M${x} ${top}L${x - spread} ${foot}M${x} ${top}L${x + spread} ${foot}M${x} ${top}L${x + 2} ${foot + 4}" stroke="${metal}" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<ellipse cx="${P + 200}" cy="300" rx="230" ry="260" fill="url(#warm)"/>
<g transform="translate(${P} 0)">
<path d="M20 126V466" stroke="${metal}" stroke-width="3"/>${tripod(20, 446, 478, 14)}
<circle cx="40" cy="122" r="34" fill="#fff6d8" class="halo"/>
<path d="M6 86Q46 76 46 122Q46 168 6 158Q18 122 6 86Z" fill="#f4f6fa" stroke="#c9d0d6" stroke-width="1"/>
<path d="M6 86L22 122L6 158M46 122H22" stroke="#c9d0d6" stroke-width=".8"/><rect x="14" y="116" width="10" height="12" rx="2" fill="${metal}"/>
<path d="M54 66V470M346 66V470" stroke="${metal}" stroke-width="4"/>${tripod(54, 448, 482, 16)}${tripod(346, 448, 482, 16)}
<rect x="44" y="58" width="312" height="6" rx="3" fill="${metal}"/><circle cx="54" cy="61" r="4.5" fill="#4a505a"/><circle cx="346" cy="61" r="4.5" fill="#4a505a"/>
<rect x="56" y="61" width="288" height="11" rx="5" fill="#e9e4da"/><rect x="56" y="63" width="288" height="2.4" fill="#fff" opacity=".6"/>
<ellipse cx="57" cy="66.5" rx="3" ry="5.5" fill="#c9c2b4"/><ellipse cx="343" cy="66.5" rx="3" ry="5.5" fill="#c9c2b4"/>
${tripod(372, 474, 566, 18)}<rect x="368" y="466" width="8" height="10" fill="${metal}"/>
<rect x="358" y="446" width="30" height="20" rx="3" fill="#1d2026"/><rect x="368" y="441" width="12" height="6" rx="1.5" fill="#1d2026"/>
<circle cx="356" cy="456" r="8" fill="#3a3f47" stroke="#1d2026" stroke-width="2"/><circle cx="356" cy="456" r="4" fill="#5b7fa8"/><circle cx="354.5" cy="454.5" r="1.4" fill="#fff" opacity=".7"/>
<circle cx="383" cy="451" r="1.6" fill="#d62839"/>
</g>`;
}

function powderRoom(cab) {
  const cabLine = tone(cab, 0.76);
  const brass = '#d8b74a';
  const china = '#fbfcfd';
  const chinaEdge = '#c3ccd1';
  const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${brass}"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r=".9" fill="#f6e3a1"/>`;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cab}" stroke="${cabLine}" stroke-width="2"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" fill="none" stroke="${cabLine}" stroke-width="1.6"/>`;
  const sconce = (x) => `<circle cx="${x}" cy="164" r="30" fill="#ffcf7a" class="halo"/><rect x="${x - 5}" y="182" width="10" height="26" rx="5" fill="#a8841c"/><path d="M${x} 194V178" stroke="${brass}" stroke-width="3.4"/>
<path d="M${x - 8} 150H${x + 8}L${x + 13} 178H${x - 13}Z" fill="#fff0c4" stroke="#d9c38a" stroke-width="1"/><path d="M${x - 13} 178H${x + 13}" stroke="${brass}" stroke-width="2"/>`;
  return `<ellipse cx="${B + 200}" cy="300" rx="200" ry="250" fill="url(#warm)"/>
<g transform="translate(${B} 0)">
<defs><pattern id="powder-bead" patternUnits="userSpaceOnUse" width="14" height="20"><rect width="14" height="20" fill="#efe9dc"/><path d="M.8 0V20" stroke="#d3cab8" stroke-width="1.4"/><path d="M2.4 0V20" stroke="#fff" stroke-width="1"/></pattern></defs><g id="art-powder-wall">
<rect y="300" width="400" height="160" fill="url(#powder-bead)"/><rect y="296" width="400" height="8" rx="1" fill="#f7f2e7"/><rect y="304" width="400" height="2.4" fill="#000" opacity=".14"/>
<rect x="18" y="244" width="88" height="6" rx="1.5" fill="#9a6a40"/><rect x="18" y="244" width="88" height="1.6" fill="#c08a56"/>
<path d="M30 250v10l10 -10Z M94 250v10l-10 -10Z" fill="#7a5130"/><rect x="18" y="250" width="88" height="3" fill="#000" opacity=".12"/>
${sconce(136)}${sconce(284)}
<g transform="translate(${MIRROR.x - B} ${MIRROR.y})">${MIRROR_ART}</g>
<g transform="translate(${TOWEL_BAR.x - B} ${TOWEL_BAR.y})">${TOWEL_BAR_ART}</g></g><g id="art-powder-front">
<ellipse cx="62" cy="494" rx="34" ry="5" fill="#000" opacity=".25"/>
<rect x="30" y="336" width="64" height="66" rx="5" fill="${china}" stroke="${chinaEdge}" stroke-width="1"/><rect x="82" y="338" width="11" height="60" rx="4" fill="#000" opacity=".06"/>
<rect x="25" y="328" width="74" height="10" rx="3" fill="${china}" stroke="${chinaEdge}" stroke-width="1"/><path d="M39 350H51" stroke="${brass}" stroke-width="3.6" stroke-linecap="round"/>
<path d="M29 416C29 448 44 452 43 468C42 480 38 484 37 492H87C86 484 82 480 81 468C80 452 95 448 95 416Z" fill="${china}" stroke="${chinaEdge}" stroke-width="1"/>
<path d="M78 442C74 450 73 458 75 470C76 480 79 486 80 491H87C86 484 82 480 81 468C80 452 95 448 95 416C92 430 84 434 78 442Z" fill="#000" opacity=".07"/>
<g transform="translate(${LID.x - B} ${LID.y})">${LID_ART}</g>
<ellipse cx="210" cy="480" rx="94" ry="5" fill="#000" opacity=".22"/>
<rect x="126" y="456" width="9" height="24" rx="1.5" fill="${cabLine}"/><rect x="285" y="456" width="9" height="24" rx="1.5" fill="${cabLine}"/>
<rect x="124" y="352" width="172" height="108" fill="${cab}"/>
${panel(128, 358, 48, 96)}${panel(244, 358, 48, 96)}${knob(168, 402)}${knob(252, 402)}
${[358, 390.5, 423].map((y) => `${panel(180, y, 60, 31)}${knob(210, y + 15.5)}`).join('')}
<rect x="118" y="340" width="184" height="13" rx="2" fill="#f4f1ec"/><rect x="118" y="340" width="184" height="3" rx="1.5" fill="#fff"/><path d="M134 351l18 -7 10 3M226 350l22 -6 14 5 18 -4" stroke="#cfcac2" stroke-width="1" fill="none"/><rect x="124" y="353" width="172" height="3" fill="#000" opacity=".2"/>
<path d="M210 322V292Q210 284 210 284" stroke="#a8841c" stroke-width="7" stroke-linecap="round"/><path d="M210 322V286" stroke="${brass}" stroke-width="4" stroke-linecap="round"/><path d="M205 284H215L214 302H206Z" fill="${brass}" stroke="#a8841c" stroke-width=".8"/>
<path d="M192 312V304M188 303H196M228 312V304M224 303H232" stroke="${brass}" stroke-width="3" stroke-linecap="round"/>
<path d="M176 314H244C243 332 230 340 210 340C190 340 177 332 176 314Z" fill="${china}" stroke="${chinaEdge}" stroke-width="1"/><ellipse cx="210" cy="314" rx="34" ry="4.6" fill="#dfe6ea" stroke="${chinaEdge}" stroke-width="1"/>
<path d="M184 321C187 330 193 334 199 336" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
</g>`;
}

function bedroom(wood) {
  const sheet = '#fbfaf6';
  const dark = tone(wood, 0.62);
  const light = tone(wood, 1.4);
  const lamp = (x) => `<circle cx="${x}" cy="312" r="34" fill="#ffd98a" class="halo"/>
<rect x="${x - 2}" y="326" width="4" height="24" fill="#c9a227"/><ellipse cx="${x}" cy="352" rx="9" ry="3.4" fill="#c9a227"/><ellipse cx="${x}" cy="350.5" rx="6" ry="1.6" fill="#e8c95a"/>
<path d="M${x - 10} 300H${x + 10}L${x + 16} 326H${x - 16}Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M${x - 16} 326H${x + 16}" stroke="#e8b931" stroke-width="2"/>`;
  const nightstand = (x0, w, lampX) => `<rect x="${x0}" y="356" width="${w}" height="6" rx="2" fill="${dark}"/>
<rect x="${x0 + 3}" y="362" width="${w - 6}" height="76" fill="${wood}" stroke="${dark}" stroke-width="1.4"/>
<rect x="${x0 + 8}" y="368" width="${w - 16}" height="24" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/><circle cx="${x0 + w / 2}" cy="380" r="2.4" fill="#c9a227"/>
<rect x="${x0 + 8}" y="398" width="${w - 16}" height="34" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/><circle cx="${x0 + w / 2}" cy="414" r="2.4" fill="#c9a227"/>
<rect x="${x0 + 5}" y="438" width="6" height="36" fill="${dark}"/><rect x="${x0 + w - 11}" y="438" width="6" height="36" fill="${dark}"/>${lamp(lampX)}`;
  const rail = (x0, x1) => `<rect x="${x0}" y="100" width="${x1 - x0}" height="10" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1"/><rect x="${x0}" y="100" width="${x1 - x0}" height="2" fill="${light}"/>
${Array.from({ length: 4 }, (_, i) => { const x = r1(x0 + 12 + ((x1 - x0 - 24) * i) / 3); return `<rect x="${x - 2}" y="104" width="4" height="9" rx="1.5" fill="${dark}"/><circle cx="${x}" cy="113" r="2.6" fill="${light}"/>`; }).join('')}`;
  return `<ellipse cx="${BD + 200}" cy="330" rx="230" ry="240" fill="url(#warm)"/>
<g transform="translate(${BD} 0)">
${rail(14, 124)}${rail(276, 386)}
<g transform="translate(0 ${BED_DROP})">
${nightstand(36, 72, 52)}${nightstand(292, 72, 348)}
<path d="M112 470V282M288 470V282" stroke="${dark}" stroke-width="12" stroke-linecap="round"/>
<path d="M118 392V292Q200 238 282 292V392Z" fill="${wood}" stroke="${dark}" stroke-width="1.6"/>
<path d="M130 392V298Q200 254 270 298V392Z" fill="none" stroke="${dark}" stroke-width="1.4" opacity=".6"/>
<path d="M150 300Q200 272 250 300" stroke="${light}" stroke-width="2" fill="none" opacity=".6"/>
<circle cx="112" cy="278" r="7" fill="${light}" stroke="${dark}" stroke-width="1"/><circle cx="288" cy="278" r="7" fill="${light}" stroke="${dark}" stroke-width="1"/>
<path d="M136 380H264L286 446H114Z" fill="${sheet}" stroke="#d9d4c8" stroke-width="1"/>
<rect x="114" y="446" width="172" height="20" fill="#eeeae0" stroke="#d9d4c8" stroke-width="1"/>
${[170, 230].map((x) => `<path d="M${x - 28} 392Q${x - 30} 378 ${x - 24} 372Q${x} 366 ${x + 24} 372Q${x + 30} 378 ${x + 28} 392Q${x} 398 ${x - 28} 392Z" fill="#fdfcf8" stroke="#d9d4c8" stroke-width="1"/>
<path d="M${x - 16} 380Q${x} 376 ${x + 16} 380" stroke="#e6e1d4" stroke-width="1.4" fill="none"/>`).join('')}
<rect x="108" y="466" width="184" height="34" rx="3" fill="${wood}" stroke="${dark}" stroke-width="1.4"/><rect x="108" y="466" width="184" height="3" fill="${light}"/>
<rect x="116" y="473" width="168" height="20" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".6"/>
<rect x="110" y="500" width="12" height="14" fill="${dark}"/><rect x="278" y="500" width="12" height="14" fill="${dark}"/>
</g>
</g>`;
}

// ---------- book nook ----------

/** The book nook's wood tones, all from one furniture color. */
const nookWood = (wood) => ({ wood, dark: tone(wood, 0.7), light: tone(wood, 1.3), hi: tone(wood, 1.55), back: tone(wood, 0.43) });

/** One bookcase of `geo` (see BOOKCASES), `x0` its left edge: open shelves above a two-door cupboard. */
function bookcaseArt(geo, x0, wood = '#6b4226') {
  const { dark, light, hi, back } = nookWood(wood);
  const { w, side, shelves, cupboard, foot } = geo;
  const ix = x0 + side;
  const iw = w - side * 2;
  const top = 20; // inside top, under the cornice
  const dw = (iw - 6) / 2;
  const door = (x) => `<rect x="${x}" y="${cupboard + 3}" width="${dw}" height="${foot - cupboard - 17}" rx="1.5" fill="${wood}" stroke="${dark}" stroke-width="1.2"/>
<rect x="${x + 6}" y="${cupboard + 9}" width="${dw - 12}" height="${foot - cupboard - 29}" rx="1.5" fill="none" stroke="${dark}" stroke-width="1" opacity=".7"/>`;
  return `<rect x="${x0}" y="8" width="${w}" height="${foot - 8}" fill="${wood}"/>
<rect x="${ix}" y="${top}" width="${iw}" height="${cupboard - top}" fill="${back}"/>
<path d="${[1, 2, 3].map((k) => `M${r1(ix + (iw * k) / 4)} ${top}V${cupboard}`).join('')}" stroke="#000" stroke-opacity=".22" stroke-width="1"/>
<rect x="${ix}" y="${top}" width="${iw}" height="7" fill="#000" opacity=".3"/><rect x="${ix}" y="${top}" width="5" height="${cupboard - top}" fill="#000" opacity=".2"/>
${shelves.map((y) => `<rect x="${ix}" y="${y + 6}" width="${iw}" height="5" fill="#000" opacity=".3"/><rect x="${ix}" y="${y}" width="${iw}" height="6" fill="${light}"/><rect x="${ix}" y="${y}" width="${iw}" height="1.4" fill="${hi}"/>`).join('')}
<rect x="${x0}" y="8" width="2" height="${foot - 8}" fill="${hi}" opacity=".35"/><rect x="${x0 + w - 2}" y="8" width="2" height="${foot - 8}" fill="#000" opacity=".2"/>
<rect x="${x0 - 2}" y="9" width="${w + 4}" height="4" fill="${light}"/><rect x="${x0 - 5}" y="0" width="${w + 10}" height="9" rx="2" fill="${dark}"/><rect x="${x0 - 5}" y="0" width="${w + 10}" height="2" rx="1" fill="${hi}" opacity=".6"/>
${door(ix + 2)}${door(ix + 4 + dw)}${[ix + dw - 4, ix + dw + 10].map((x) => `<circle cx="${x}" cy="${(cupboard + foot - 12) / 2}" r="2.4" fill="#c9a227"/>`).join('')}
<rect x="${x0}" y="${foot - 12}" width="${w}" height="12" fill="${dark}"/><rect x="${x0}" y="${foot - 12}" width="${w}" height="1.4" fill="${hi}" opacity=".5"/>`;
}

/** All the bookcases of `geo`, drawn around the middle of their cornices' top edge. */
const bookcasesArt = (geo, wood) => geo.cases.map((x0) => bookcaseArt(geo, x0, wood)).join('');
export const PREVIEW_BOOKCASE_ART = bookcasesArt(PREVIEW_BOOKCASE);

/** The velvet wingback armchair, drawn around the top centre of its seat cushion. */
export const CHAIR_ART = (() => {
  const vel = '#9b2335';
  const mid = '#86202f';
  const dark = '#5e1420';
  const light = '#b13a4b';
  const both = (half) => `${half}<g transform="scale(-1 1)">${half}</g>`;
  const leg = '<path d="M-75 62H-63L-65 72Q-67 80 -66 88H-72Q-71 80 -73 72Z" fill="#4e2d17"/><rect x="-73" y="87" width="8" height="3" rx="1" fill="#c9a227"/>';
  const wing = `<path d="M-56 -84Q-80 -82 -78 -56Q-76 -40 -70 -34H-56Z" fill="${vel}" stroke="${dark}" stroke-width=".8"/><path d="M-60 -79Q-72 -74 -72 -56Q-72 -46 -67 -40" stroke="${light}" stroke-width="1.4" fill="none" opacity=".5"/>`;
  const arm = `<path d="M-84 -24Q-84 -40 -68 -40Q-52 -40 -52 -24V30H-84Z" fill="${vel}" stroke="${dark}" stroke-width=".8"/>
<ellipse cx="-68" cy="-24" rx="13" ry="14" fill="${mid}" stroke="${dark}" stroke-width=".8"/><path d="M-74 -24a6 6 0 1 1 6 6a3.4 3.4 0 1 1 -3.4 -3.4" stroke="${dark}" stroke-width="1.2" fill="none" opacity=".7"/>
<path d="M-79 -6V26M-57 -6V26" stroke="${dark}" stroke-width=".8" opacity=".35"/>`;
  // Diamond tufting: buttons on staggered rows, each stitched to its diagonal neighbours.
  const rows = [-92, -74, -56, -38, -20].map((y, i) => (i % 2 ? [-30, -10, 10, 30] : [-20, 0, 20]).map((x) => [x, y]));
  const stitches = rows.slice(1).flatMap((row, i) => row.flatMap(([x, y]) => rows[i].filter(([px]) => Math.abs(px - x) === 10).map(([px, py]) => `M${x} ${y}L${px} ${py}`)));
  const buttons = rows.flat().map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${dark}"/><circle cx="${x - 0.5}" cy="${y - 0.5}" r=".6" fill="${light}"/>`);
  const nails = Array.from({ length: 25 }, (_, i) => `<circle cx="${r1(-80 + (160 * i) / 24)}" cy="55" r="1.3" fill="#d8b74a"/>`).join('');
  return `<ellipse cy="92" rx="84" ry="6" fill="#000" opacity=".3"/>${both(leg)}
<path d="M-56 0V-82Q-58 -112 -32 -116Q0 -124 32 -116Q58 -112 56 -82V0Z" fill="${vel}" stroke="${dark}" stroke-width=".8"/>
<path d="M-44 -2V-82Q-44 -102 -24 -105Q0 -110 24 -105Q44 -102 44 -82V-2Z" fill="${mid}"/><path d="M-36 -100Q0 -112 36 -100" stroke="${light}" stroke-width="2" fill="none" opacity=".45"/>
<path d="${stitches.join('')}" stroke="${dark}" stroke-width=".8" opacity=".45"/>${buttons.join('')}
${both(wing)}
<path d="M-54 -6Q0 -12 54 -6L56 10Q0 16 -56 10Z" fill="${light}"/>
<path d="M-56 10Q0 16 56 10V28Q0 34 -56 28Z" fill="${vel}" stroke="${dark}" stroke-width=".8"/><path d="M-54 11.5Q0 17.5 54 11.5" stroke="${light}" stroke-width="1.2" fill="none" opacity=".6"/>
${both(arm)}
<path d="M-84 28H84V62Q0 66 -84 62Z" fill="${mid}" stroke="${dark}" stroke-width=".8"/><path d="M-84 30.5H84" stroke="${light}" stroke-width="1.2" opacity=".5"/>${nails}`;
})();

function bookNook(wood) {
  const { dark, light, hi } = nookWood(wood);
  const t = SIDE_TABLE_Y;
  const lamp = `<circle cx="348" cy="392" r="46" fill="#ffd98a" class="halo"/>
<ellipse cx="348" cy="${t}" rx="10" ry="3" fill="#a8841c"/><path d="M341 ${t - 1}Q338 ${t - 12} 344 ${t - 20}Q348 ${t - 24} 352 ${t - 20}Q358 ${t - 12} 355 ${t - 1}Z" fill="#c9a227"/>
<rect x="346.6" y="404" width="2.8" height="${t - 428}" fill="#c9a227"/><path d="M336 404Q348 412 360 404Z" fill="#fff6d0" opacity=".7"/>
<path d="M336 372H360L368 404H328Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M342 372L338 404M348 372V404M354 372L358 404" stroke="#e2d4b4" stroke-width=".8"/>
<path d="M328 404H368" stroke="#e8b931" stroke-width="2"/><path d="M336 372H360" stroke="#e8b931" stroke-width="1.4"/>`;
  const table = `<ellipse cx="330" cy="522" rx="34" ry="4" fill="#000" opacity=".28"/><path d="M308 521Q330 506 352 521Z" fill="${dark}"/>
<path d="M325 ${t + 6}H335L333.5 512H326.5Z" fill="${wood}"/><ellipse cx="330" cy="484" rx="6.5" ry="3" fill="${light}"/>
<path d="M300 ${t + 6}H360L356 ${t + 11}H304Z" fill="${dark}"/><rect x="294" y="${t}" width="72" height="6" rx="3" fill="${wood}"/><rect x="297" y="${t}" width="66" height="1.4" fill="${hi}"/>`;
  return `<ellipse cx="${BK + 200}" cy="330" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${BK} 0)"><g id="art-booknook-cases"><g transform="translate(${BOOKCASES.x - BK} ${BOOKCASES.y})">${bookcasesArt(BOOKCASES, wood)}</g></g>
<g id="art-booknook-front">${table}${lamp}<g transform="translate(${CHAIR.x - BK} ${CHAIR.y})">${CHAIR_ART}</g></g></g>`;
}

// ---------- kids' room ----------

const KIDS_PAINT = { cream: '#f3ece0', edge: '#cdbd9f', side: '#e2d6c0', hollow: '#4a3a2c' };

/** The bunk bed, drawn around the middle of the top bunk's mattress top (see BUNKS): plain sheets and pillows until a quilt goes on. */
export const BUNK_ART = (() => {
  const { cream, edge, side } = KIDS_PAINT;
  const { lower, w } = BUNKS;
  const hw = w / 2;
  const foot = 470 - BUNKS.y; // the floor
  const post = (x) => `<rect x="${x - 4}" y="-112" width="8" height="${foot + 112}" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="${x + 1}" y="-112" width="3" height="${foot + 112}" fill="#000" opacity=".06"/>
<circle cx="${x}" cy="-117" r="6.5" fill="${cream}" stroke="${edge}" stroke-width="1"/><circle cx="${x - 2}" cy="-119" r="2" fill="#fff" opacity=".7"/>`;
  // A mattress with its pillow at the left end, on a deck board.
  const bunk = (y) => `<rect x="${-hw}" y="${y}" width="${w}" height="18" rx="3" fill="#fbfaf6" stroke="#d9d4c8" stroke-width="1"/><path d="M${-hw + 4} ${y + 9}H${hw - 4}" stroke="#e6e1d4" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M${-hw + 4} ${y + 1}Q${-hw + 5} ${y - 12} ${-hw + 18} ${y - 13}H${-hw + 36}Q${-hw + 44} ${y - 12} ${-hw + 44} ${y + 1}Z" fill="#fdfcf8" stroke="#d9d4c8" stroke-width="1"/>
<rect x="${-hw - 4}" y="${y + 18}" width="${w + 8}" height="12" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="${-hw - 4}" y="${y + 30}" width="${w + 8}" height="4" fill="#000" opacity=".16"/>`;
  const drawer = `<rect x="${-hw + 4}" y="${lower + 38}" width="${w - 8}" height="${foot - lower - 42}" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1"/>
<rect x="${-hw + 10}" y="${lower + 43}" width="${w - 20}" height="${foot - lower - 52}" rx="1.5" fill="none" stroke="${edge}" stroke-width=".8"/>
${[-30, 30].map((x) => `<circle cx="${x}" cy="${(lower + 38 + foot - 4) / 2}" r="3" fill="#e8495a"/>`).join('')}`;
  const slats = [-10, 6, 22, 38, 54].map((x) => `<rect x="${x - 2}" y="-28" width="4" height="28" fill="${cream}" stroke="${edge}" stroke-width=".8"/>`).join('');
  const rail = `${slats}<rect x="-26" y="-34" width="${hw + 26}" height="7" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1"/>`;
  const lx = [hw + 10, hw + 30]; // the ladder's rails, outside the right post
  const ladder = `<path d="M${lx[0]} ${foot}V-26Q${lx[0]} -36 ${lx[0] - 8} -36M${lx[1]} ${foot}V-26Q${lx[1]} -36 ${lx[1] - 8} -36" stroke="${edge}" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M${lx[0]} ${foot}V-26Q${lx[0]} -36 ${lx[0] - 8} -36M${lx[1]} ${foot}V-26Q${lx[1]} -36 ${lx[1] - 8} -36" stroke="${cream}" stroke-width="4.4" fill="none" stroke-linecap="round"/>
${[12, 52, 92, 132, 172].map((y) => `<rect x="${lx[0] + 2}" y="${y}" width="${lx[1] - lx[0] - 4}" height="5" rx="1.5" fill="${side}" stroke="${edge}" stroke-width=".8"/>`).join('')}`;
  return `<ellipse cy="${foot}" rx="112" ry="5" fill="#000" opacity=".25"/><rect x="${-hw}" y="34" width="${w}" height="${lower - 34}" fill="#000" opacity=".14"/>
${bunk(lower)}${drawer}${bunk(0)}${rail}${post(-hw - 4)}${post(hw + 4)}${ladder}`;
})();

function kidsRoom() {
  const { cream, edge, side, hollow } = KIDS_PAINT;
  const { top, cubby } = TOY_SHELF;
  // Pennant bunting swagged across the wall over the bunks.
  const pennants = ['#e8495a', '#f2c14e', '#5fb3a1', '#6b8fd6', '#f28fb0', '#9bd17a', '#e8495a']
    .map((c, i, all) => {
      const t = (i + 0.5) / all.length;
      const x = r1((1 - t) ** 2 * 20 + 2 * (1 - t) * t * 105 + t ** 2 * 190);
      const y = r1((1 - t) ** 2 * 58 + 2 * (1 - t) * t * 84 + t ** 2 * 58);
      return `<path d="M${r1(x - 9)} ${y}L${r1(x + 9)} ${y}L${x} ${r1(y + 22)}Z" fill="${c}"/><path d="M${r1(x - 9)} ${y}L${x} ${r1(y + 22)}" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/>`;
    })
    .join('');
  const rocket = `<rect x="314" y="226" width="56" height="74" rx="3" fill="#e8b931" stroke="#a8841c" stroke-width="1"/><rect x="319" y="231" width="46" height="64" fill="#1f2f52"/>
${starDots([[326, 240], [356, 238], [330, 284], [358, 276], [362, 252]])}<path d="M337 278Q342 294 347 278Z" fill="#f2c14e"/><path d="M334 270L327 282H334Z M350 270L357 282H350Z" fill="#e8495a"/>
<path d="M342 242Q351 252 350 270V279H334V270Q333 252 342 242Z" fill="#f4f6fa" stroke="#b8c2cc" stroke-width=".8"/><circle cx="342" cy="262" r="3.6" fill="#8fd6f5" stroke="#b8c2cc" stroke-width="1"/>`;
  const hole = (x, y, h) => `<rect x="${x}" y="${y}" width="37" height="${h}" fill="${hollow}"/><rect x="${x}" y="${y}" width="37" height="5" fill="#000" opacity=".3"/><rect x="${x}" y="${y}" width="4" height="${h}" fill="#000" opacity=".2"/>`;
  const bin = (x, c) => `<path d="M${x + 1} 426H${x + 36}L${x + 34} 462H${x + 3}Z" fill="${c}"/><rect x="${x + 12}" y="432" width="13" height="5" rx="2.5" fill="#000" opacity=".3"/><path d="M${x + 1} 426H${x + 36}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  const shelf = `<ellipse cx="341" cy="470" rx="52" ry="4" fill="#000" opacity=".22"/><rect x="296" y="${top + 6}" width="90" height="${464 - top}" fill="${cream}" stroke="${edge}" stroke-width="1"/>
${hole(302, top + 12, cubby - top - 12)}${hole(343, top + 12, cubby - top - 12)}<rect x="296" y="${cubby}" width="90" height="6" fill="${side}" stroke="${edge}" stroke-width=".8"/>
${hole(302, cubby + 8, 462 - cubby - 8)}${hole(343, cubby + 8, 462 - cubby - 8)}${bin(302, '#e8495a')}${bin(343, '#5fb3a1')}
<rect x="292" y="${top}" width="98" height="8" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="292" y="${top}" width="98" height="2" rx="1" fill="#fff" opacity=".6"/>
<rect x="296" y="462" width="90" height="8" fill="${edge}"/>`;
  return `<ellipse cx="${KR + 200}" cy="320" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${KR} 0)"><g id="art-kidsroom-wall"><path d="M20 58Q105 84 190 58" stroke="#e9dcc6" stroke-width="1.4" fill="none"/>${pennants}
<circle cx="20" cy="58" r="3" fill="#c9a227"/><circle cx="190" cy="58" r="3" fill="#c9a227"/>${rocket}</g>
<g id="art-kidsroom-shelf">${shelf}</g>
<g id="art-kidsroom-bunks" transform="translate(${BUNKS.x - KR} ${BUNKS.y})">${BUNK_ART}</g></g>`;
}

// ---------- wrapping room ----------

/** The paper rack's wall plates and dowels, drawn around the middle of the top dowel (see RACK). */
export const RACK_ART = (() => {
  const { rows, w } = RACK;
  const hw = w / 2;
  const bottom = rows.at(-1);
  const plate = (x) => `<rect x="${x - 4}" y="-20" width="8" height="${bottom + 40}" rx="3" fill="#8a5a36" stroke="#5a3620" stroke-width="1"/>${[-12, bottom + 12].map((y) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#c9a227"/>`).join('')}`;
  return `${plate(-hw + 8)}${plate(hw - 8)}${rows.map((y) => `<rect x="${-hw}" y="${y - 3}" width="${w}" height="6" rx="3" fill="#b07a4c"/><rect x="${-hw}" y="${y - 3}" width="${w}" height="1.6" rx=".8" fill="#d9a774"/>
<circle cx="${-hw}" cy="${y}" r="4.6" fill="#c9a227"/><circle cx="${hw}" cy="${y}" r="4.6" fill="#c9a227"/>`).join('')}`;
})();

function craftRoom() {
  const T = CRAFT_TABLE;
  const peg = (x, y) => `<rect x="${x - 1.2}" y="${y}" width="2.4" height="7" fill="#5a5f66"/>`;
  const scissors = `${peg(46, 128)}<circle cx="40" cy="141" r="6" fill="none" stroke="#d62839" stroke-width="3"/><circle cx="52" cy="141" r="6" fill="none" stroke="#d62839" stroke-width="3"/>
<path d="M43 147L41 184L47 152Z M49 147L51 184L45 152Z" fill="#c8d0d8" stroke="#8a949e" stroke-width=".6"/><circle cx="46" cy="151" r="1.6" fill="#5a5f66"/>`;
  const tape = `${peg(88, 126)}<circle cx="88" cy="146" r="12" fill="none" stroke="#efe6d2" stroke-width="7"/><circle cx="88" cy="146" r="8" fill="none" stroke="#b07a4c" stroke-width="1.6"/>`;
  const ruler = `<rect x="118" y="120" width="10" height="110" rx="1.5" fill="#e8b931" stroke="#a8841c" stroke-width=".8"/>
<path d="${Array.from({ length: 10 }, (_, i) => `M118 ${130 + i * 10}h${i % 2 ? 3 : 5}`).join('')}" stroke="#5a3620" stroke-width=".8"/>`;
  const spools = ['#d62839', '#2e9e55', '#e8b931', '#f4f6fa']
    .map((c, i) => {
      const x = 38 + i * 20;
      return `<rect x="${x - 7}" y="228" width="14" height="20" rx="1.5" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".6"/><path d="M${x - 7} 233h14M${x - 7} 238h14M${x - 7} 243h14" stroke="${shade(c, -0.18)}" stroke-width=".6"/>
<rect x="${x - 9}" y="225" width="18" height="3.4" rx="1" fill="#d9c29a"/><rect x="${x - 9}" y="247" width="18" height="3.4" rx="1" fill="#d9c29a"/>`;
    })
    .join('');
  const pegboard = `<defs><pattern id="craft-peg" patternUnits="userSpaceOnUse" width="12" height="12"><rect width="12" height="12" fill="#c8a27a"/><circle cx="6" cy="6" r="1.4" fill="#6b4c32"/></pattern></defs>
<rect x="14" y="104" width="132" height="192" rx="2" fill="#8a5a36"/><rect x="20" y="110" width="120" height="180" fill="url(#craft-peg)"/><rect x="20" y="110" width="120" height="4" fill="#000" opacity=".15"/>
${scissors}${tape}${ruler}<rect x="26" y="236" width="96" height="4" rx="2" fill="#5a5f66"/>${spools}<path d="M38 248q-5 14 3 24q6 8 0 16" stroke="#d62839" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const shelf = `<rect x="18" y="318" width="124" height="6" rx="1.5" fill="#9a6a40"/><rect x="18" y="318" width="124" height="1.6" fill="#c08a56"/>
<path d="M32 324v10l10 -10Z M128 324v10l-10 -10Z" fill="#7a5130"/><rect x="18" y="324" width="124" height="3" fill="#000" opacity=".12"/>`;
  const line = `<path d="M24 ${CRAFT_LINE.y}H272" stroke="#d9c29a" stroke-width="1.4"/><path d="M24 ${CRAFT_LINE.y}H272" stroke="#a8875a" stroke-width="1.4" stroke-dasharray="1.4 4" opacity=".6"/>
<circle cx="24" cy="${CRAFT_LINE.y}" r="3.4" fill="#c9a227"/><circle cx="272" cy="${CRAFT_LINE.y}" r="3.4" fill="#c9a227"/>`;
  // Butcher-block worktable: strips run from the back edge to the front; tissue paper waits on the shelf below.
  const strips = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 1) / 10;
    return `M${r1(lerp([T.backL, T.backR], t))} ${T.backY}L${r1(lerp([T.frontL, T.frontR], t))} ${T.frontY}`;
  }).join('');
  const leg = (x, top, bottom, fill) => `<rect x="${x}" y="${top}" width="12" height="${bottom - top}" fill="${fill}"/><rect x="${x}" y="${bottom - 4}" width="12" height="4" fill="#3e2414"/>`;
  const tissue = ['#f4f6fa', '#d62839', '#f2c14e', '#2e9e55']
    .map((c, i) => `<rect x="${126 + (i % 2) * 3}" y="${T.foot - 50 - i * 5}" width="${54 - i * 2}" height="5" rx="1" fill="${c}" stroke="#00000022" stroke-width=".5"/>`)
    .join('');
  const table = `<ellipse cx="200" cy="${T.foot}" rx="128" ry="5" fill="#000" opacity=".25"/>
${leg(T.backL + 6, T.backY, T.foot - 26, '#5a3620')}${leg(T.backR - 18, T.backY, T.foot - 26, '#5a3620')}
<rect x="${T.frontL + 10}" y="${T.foot - 40}" width="${T.frontR - T.frontL - 20}" height="6" fill="#9a6a40"/>${tissue}
<path d="M${T.backL} ${T.backY}H${T.backR}L${T.frontR} ${T.frontY}H${T.frontL}Z" fill="#d9b48a"/><path d="${strips}" stroke="#b8905f" stroke-width="1"/>
<path d="M${T.backL} ${T.backY}H${T.backR}" stroke="#ecd0a8" stroke-width="2"/><path d="M${T.backL + 14} ${T.backY + 6}H${T.backL + 96}L${T.frontL + 92} ${T.frontY - 6}H${T.frontL + 16}Z" fill="#3f8a5c" opacity=".85"/>
<rect x="${T.frontL}" y="${T.frontY}" width="${T.frontR - T.frontL}" height="14" fill="#b07a4c"/><rect x="${T.frontL}" y="${T.frontY}" width="${T.frontR - T.frontL}" height="1.6" fill="#ecd0a8"/>
${leg(T.frontL + 6, T.frontY + 14, T.foot, '#7a5130')}${leg(T.frontR - 18, T.frontY + 14, T.foot, '#7a5130')}`;
  return `<ellipse cx="${CR + 200}" cy="320" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${CR} 0)"><g id="art-craftroom-wall">${pegboard}${shelf}${line}<g transform="translate(${RACK.x - CR} ${RACK.y})">${RACK_ART}</g></g>
<g id="art-craftroom-table">${table}</g></g>`;
}

// ---------- study ----------

/** The corkboard in its frame, drawn around its centre (see CORKBOARD). */
export const CORK_ART = (() => {
  const { w, h } = CORKBOARD;
  const specks = Array.from({ length: 46 }, (_, i) => {
    const x = r1(-w / 2 + 4 + ((i * 47) % (w - 8)));
    const y = r1(-h / 2 + 4 + ((i * 29) % (h - 8)));
    return `<circle cx="${x}" cy="${y}" r="${i % 3 ? 0.8 : 1.2}" fill="#8a6440" opacity=".55"/>`;
  }).join('');
  return `<rect x="${-w / 2 - 7}" y="${-h / 2 - 7}" width="${w + 14}" height="${h + 14}" rx="3" fill="#6b4226" stroke="#4e2d17" stroke-width="1"/>
<rect x="${-w / 2 - 7}" y="${-h / 2 - 7}" width="${w + 14}" height="2" rx="1" fill="#a26a42"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#c69c6d"/>${specks}
<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="4" fill="#000" opacity=".15"/>`;
})();

/** The leather desk chair, its back to the room, drawn around the top centre of its back (see OFFICE_CHAIR). */
export const OFFICE_CHAIR_ART = (() => {
  const leather = '#6b2e1e';
  const dark = '#3e1810';
  const light = '#8c4630';
  const arm = (s) => `<rect x="${s * 58 - (s < 0 ? 0 : 14)}" y="36" width="14" height="8" rx="3" fill="#2b2522"/><rect x="${s * 52 - 2}" y="44" width="4" height="26" fill="#2b2522"/>`;
  const buttons = [16, 34, 52].flatMap((y, i) => (i % 2 ? [-10, 10] : [-20, 0, 20]).map((x) => [x, y]));
  return `<ellipse cy="138" rx="58" ry="5" fill="#000" opacity=".28"/>
<path d="M0 114L-46 126M0 114L46 126M0 114L-18 132M0 114L18 132" stroke="#2b2522" stroke-width="5" stroke-linecap="round"/>
${[[-46, 129], [46, 129], [-18, 135], [18, 135]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#1d1d1d"/>`).join('')}
<rect x="-4" y="82" width="8" height="34" fill="#6f7780"/><rect x="-4" y="82" width="3" height="34" fill="#fff" opacity=".25"/>
<path d="M-54 70Q0 62 54 70L52 86Q0 92 -52 86Z" fill="#4a2418" stroke="${dark}" stroke-width=".8"/>${arm(-1)}${arm(1)}
<path d="M-40 74V14Q-40 0 -26 -2Q0 -6 26 -2Q40 0 40 14V74Z" fill="${leather}" stroke="${dark}" stroke-width="1"/>
<path d="M-32 70V16Q-32 6 -20 5Q0 2 20 5Q32 6 32 16V70Z" fill="none" stroke="${dark}" stroke-width="1" opacity=".5"/>
${buttons.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${dark}"/>`).join('')}<path d="M-30 6Q0 0 30 6" stroke="${light}" stroke-width="2.4" fill="none" opacity=".6"/>`;
})();

function study() {
  const wood = '#6b4226';
  const dark = '#4e2d17';
  const hi = '#a26a42';
  const pull = (x, y) => `<rect x="${x - 7}" y="${y - 1.6}" width="14" height="3.2" rx="1.6" fill="#c9a227"/>`;
  const drawer = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${wood}" stroke="${dark}" stroke-width="1"/>${pull(x + w / 2, y + Math.min(h / 2, 11))}`;
  const clockHand = (deg, len, wd) => {
    const a = (deg * Math.PI) / 180;
    return `<path d="M200 112L${r1(200 + len * Math.sin(a))} ${r1(112 - len * Math.cos(a))}" stroke="#2b2522" stroke-width="${wd}" stroke-linecap="round"/>`;
  };
  // Nearly midnight on Christmas Eve.
  const clock = `<circle cx="200" cy="112" r="28" fill="${wood}" stroke="${dark}" stroke-width="1"/><circle cx="200" cy="112" r="23" fill="#f4efe2"/>
<path d="${Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const [s, c] = [Math.sin(a), Math.cos(a)];
    return `M${r1(200 + 19 * s)} ${r1(112 - 19 * c)}L${r1(200 + (i % 3 ? 21 : 17) * s)} ${r1(112 - (i % 3 ? 21 : 17) * c)}`;
  }).join('')}" stroke="#2b2522" stroke-width="1.2"/>${clockHand(-30, 17, 1.6)}${clockHand(-2.5, 11, 2.4)}<circle cx="200" cy="112" r="2" fill="#c9a227"/>`;
  const shelf = (y) => `<rect x="18" y="${y}" width="82" height="6" rx="1.5" fill="${wood}"/><rect x="18" y="${y}" width="82" height="1.6" fill="${hi}"/><rect x="18" y="${y + 6}" width="82" height="3" fill="#000" opacity=".15"/>`;
  const lamp = `<circle cx="108" cy="340" r="40" fill="#ffd98a" class="halo"/><ellipse cx="108" cy="${DESK_Y - 2}" rx="14" ry="3.4" fill="#a8841c"/><rect x="106.6" y="346" width="2.8" height="${DESK_Y - 348}" fill="#c9a227"/>
<path d="M120 346V358" stroke="#c9a227" stroke-width=".8"/><circle cx="120" cy="359" r="1.6" fill="#c9a227"/><path d="M90 346H126Q118 350 108 350Q98 350 90 346Z" fill="#fff6d0" opacity=".8"/>
<path d="M86 346Q86 330 108 330Q130 330 130 346Z" fill="#1f6a3a" stroke="#134428" stroke-width="1"/><path d="M92 340Q96 334 106 333" stroke="#fff" stroke-width="1.6" fill="none" opacity=".35"/>`;
  const desk = `<ellipse cx="200" cy="470" rx="140" ry="4" fill="#000" opacity=".25"/>
<rect x="72" y="${DESK_Y + 10}" width="78" height="80" fill="${wood}" stroke="${dark}" stroke-width="1.2"/>${drawer(76, DESK_Y + 14, 70, 22)}${drawer(76, DESK_Y + 39, 70, 22)}${drawer(76, DESK_Y + 64, 70, 22)}
<rect x="250" y="${DESK_Y + 10}" width="78" height="80" fill="${wood}" stroke="${dark}" stroke-width="1.2"/>${drawer(254, DESK_Y + 14, 70, 22)}${drawer(254, DESK_Y + 39, 70, 47)}
<rect x="150" y="${DESK_Y + 10}" width="100" height="80" fill="#2e1d12"/><rect x="150" y="${DESK_Y + 10}" width="100" height="6" fill="#000" opacity=".3"/>
<rect x="66" y="${DESK_Y}" width="268" height="10" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1"/><rect x="66" y="${DESK_Y}" width="268" height="2" rx="1" fill="${hi}"/>${lamp}`;
  return `<ellipse cx="${ST + 200}" cy="320" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${ST} 0)"><g id="art-study-wall">${clock}${shelf(212)}${shelf(292)}<g transform="translate(${CORKBOARD.x - ST} ${CORKBOARD.y})">${CORK_ART}</g></g>
<g id="art-study-desk">${desk}</g><g id="art-study-chair" transform="translate(${OFFICE_CHAIR.x - ST} ${OFFICE_CHAIR.y})">${OFFICE_CHAIR_ART}</g></g>`;
}

// ---------- cat room ----------

const SISAL = '#d9bf8c';
const HEART_PATH = 'M0 3.6C-4.8 .2 -7.4 -2.2 -7.4 -4.8C-7.4 -7.1 -5.6 -8.6 -3.7 -8.6C-2.2 -8.6 -.8 -7.8 0 -6.6C.8 -7.8 2.2 -8.6 3.7 -8.6C5.6 -8.6 7.4 -7.1 7.4 -4.8C7.4 -2.2 4.8 .2 0 3.6Z';

/** A sisal-wrapped scratching post centred on x, from `top` down to `bottom`. */
const sisalPost = (x, top, bottom, w = 16) => `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${bottom - top}" fill="${SISAL}"/>
<path d="${Array.from({ length: Math.floor((bottom - top) / 5) }, (_, i) => `M${x - w / 2} ${top + 4 + i * 5}l${w} -3`).join('')}" stroke="#b39760" stroke-width="1.1"/>
<rect x="${x + w / 2 - 4}" y="${top}" width="4" height="${bottom - top}" fill="#000" opacity=".12"/>`;

const pawPrint = (x, y, deg, fill) =>
  `<g transform="translate(${x} ${y}) rotate(${deg})" fill="${fill}"><ellipse cy="3" rx="5" ry="4.2"/><circle cx="-5.4" cy="-3" r="2"/><circle cx="-1.9" cy="-5.8" r="2"/><circle cx="1.9" cy="-5.8" r="2"/><circle cx="5.4" cy="-3" r="2"/></g>`;

/** A fluffy pom-pom toy. */
const pompom = (x, y, c) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>${Array.from({ length: 6 }, (_, i) => {
  const t = (i * Math.PI) / 3;
  return `<circle cx="${r1(x + 6 * Math.cos(t))}" cy="${r1(y + 6 * Math.sin(t))}" r="2.6" fill="${c}"/>`;
}).join('')}<circle cx="${x - 2}" cy="${y - 2}" r="2.2" fill="#fff" opacity=".45"/>`;

/** The cat room's furniture in its paint color: the carpeted cat tree and the grooming vanity with its bulb-lit mirror. */
function catRoom(wood) {
  const carpet = tone(wood, 1.14);
  const side = tone(wood, 0.82);
  const dark = tone(wood, 0.62);
  const { condo, shelf, cradle } = CAT_TREE;
  const platform = (x0, x1, y) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="10" rx="4" fill="${carpet}" stroke="${side}" stroke-width="1"/>
<rect x="${x0 + 3}" y="${y + 7}" width="${x1 - x0 - 6}" height="3" rx="1.5" fill="${side}"/><path d="M${x0 + 6} ${y + 2.6}H${x1 - 6}" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>`;
  const tree = `<ellipse cx="88" cy="472" rx="82" ry="5" fill="#000" opacity=".25"/>
${sisalPost(130, cradle + 24, 460)}${sisalPost(56, shelf + 8, condo + 4)}
<rect x="20" y="${condo + 6}" width="84" height="${458 - condo - 6}" rx="3" fill="${wood}" stroke="${dark}" stroke-width="1"/><rect x="92" y="${condo + 6}" width="12" height="${458 - condo - 6}" fill="#000" opacity=".1"/>
<ellipse cx="60" cy="430" rx="19" ry="22" fill="#2e2233"/><path d="M41 430A19 22 0 0 1 79 430" fill="none" stroke="${side}" stroke-width="3"/>
<rect x="12" y="456" width="154" height="16" rx="4" fill="${carpet}" stroke="${side}" stroke-width="1"/><rect x="15" y="467" width="148" height="4" rx="2" fill="${side}"/>
${platform(14, 110, condo)}${platform(10, 100, shelf)}
<path d="M74 ${cradle}Q74 ${cradle + 32} 120 ${cradle + 32}Q166 ${cradle + 32} 166 ${cradle}Z" fill="${wood}" stroke="${dark}" stroke-width="1"/>
<path d="M82 ${cradle + 10}Q120 ${cradle + 34} 158 ${cradle + 10}" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none"/>
<ellipse cx="120" cy="${cradle}" rx="46" ry="7" fill="${carpet}" stroke="${side}" stroke-width="1"/><ellipse cx="120" cy="${cradle + 0.6}" rx="38" ry="4.4" fill="${tone(carpet, 0.9)}"/>
<g class="dangle"><path d="M20 ${shelf + 9}V${shelf + 44}" stroke="#f4efe6" stroke-width="1.2"/>${pompom(20, shelf + 51, '#ff6fa8')}</g>`;
  const v = VANITY_Y;
  const legs = [270, 366].map((x) => `<path d="M${x} ${v + 30}L${x + 1.5} 468H${x + 8.5}L${x + 10} ${v + 30}Z" fill="${side}" stroke="${dark}" stroke-width=".8"/>`).join('');
  // A cup of grooming tools: a bristle brush and a comb.
  const tools = `<g transform="rotate(-12 368 ${v - 16})"><rect x="366" y="${v - 46}" width="4.4" height="32" rx="2.2" fill="#c06a35"/><rect x="361" y="${v - 58}" width="14.4" height="14" rx="5" fill="#ff6fa8"/>
<path d="M363.4 ${v - 58}v-3M366.4 ${v - 58}v-3M369.4 ${v - 58}v-3M372.4 ${v - 58}v-3" stroke="#fff3e2" stroke-width="1.2"/></g>
<g transform="rotate(10 374 ${v - 16})"><rect x="372" y="${v - 46}" width="6" height="30" rx="1.4" fill="#e8b931"/><path d="${Array.from({ length: 7 }, (_, i) => `M372 ${v - 43 + i * 4}h-4`).join('')}" stroke="#e8b931" stroke-width="1.2"/></g>
<path d="M360 ${v}L362 ${v - 18}H380L382 ${v}Z" fill="#8fd6f5" stroke="#5aa9c9" stroke-width=".8"/><path d="M363 ${v - 12}H379" stroke="#fff" stroke-width="1.2" opacity=".6"/>`;
  const vanity = `<ellipse cx="323" cy="471" rx="68" ry="4" fill="#000" opacity=".25"/>${legs}
<rect x="264" y="${v + 6}" width="118" height="26" rx="3" fill="${wood}" stroke="${dark}" stroke-width="1"/><rect x="298" y="${v + 11}" width="50" height="16" rx="2" fill="none" stroke="${dark}" stroke-width=".9"/>
<circle cx="323" cy="${v + 19}" r="2.8" fill="#e8c14e" stroke="#a8841c" stroke-width=".6"/>
<rect x="258" y="${v}" width="130" height="9" rx="3" fill="${carpet}" stroke="${side}" stroke-width="1"/><rect x="261" y="${v}" width="124" height="2" rx="1" fill="#fff" opacity=".35"/>${tools}`;
  const { x: mx, y: my, rx, ry } = GROOM_MIRROR;
  const bulbs = Array.from({ length: 14 }, (_, i) => {
    const t = (i / 14) * Math.PI * 2 - Math.PI / 2;
    const bx = r1(mx + (rx + 7) * Math.cos(t));
    const by = r1(my + (ry + 7) * Math.sin(t));
    return `<circle cx="${bx}" cy="${by}" r="6" fill="#ffe7a3" class="halo" style="animation-delay:-${((i * 0.35) % 2.4).toFixed(1)}s"/><circle cx="${bx}" cy="${by}" r="3.2" fill="#fff6d8" stroke="#e8d7a8" stroke-width=".8"/>`;
  }).join('');
  const mirror = `<ellipse cx="${mx}" cy="${my}" rx="${rx + 12}" ry="${ry + 12}" fill="${wood}" stroke="${dark}" stroke-width="1"/>${bulbs}
<ellipse cx="${mx}" cy="${my}" rx="${rx}" ry="${ry}" fill="url(#mirror-g)" stroke="${dark}" stroke-width="1.2"/>
<path d="M${mx - 26} ${my - 14}L${mx + 4} ${my - 44}M${mx - 30} ${my + 6}L${mx - 12} ${my - 12}M${mx + 8} ${my + 40}L${mx + 26} ${my + 22}" stroke="#fff" stroke-width="3.4" opacity=".35" stroke-linecap="round"/>
<path d="${HEART_PATH}" transform="translate(${mx} ${my - ry - 9}) scale(1.2)" fill="#ff6fa8" stroke="#fff" stroke-width=".8"/>`;
  // Paw prints trot up the wall to the window.
  const paws = [[198, 440, -8], [220, 404, 12], [196, 368, -8], [218, 332, 12], [196, 296, -8]].map(([x, y, d]) => pawPrint(x, y, d, '#fff')).join('');
  // A moon night light plugged in low on the wall; it lights up when the cat is put to bed (CSS `.catnight`).
  const { x: nx, y: ny } = NIGHT_LIGHT;
  const nightLight = `<rect x="${nx - 12}" y="${ny - 17}" width="24" height="34" rx="5" fill="#f4efe6" stroke="#cfc6b6" stroke-width="1"/>
<circle cx="${nx}" cy="${ny - 1}" r="10.5" class="nl-dome" fill="#fffaf0" stroke="#e3d6b8" stroke-width="1"/>
<path class="nl-moon" d="M${nx + 3} ${ny - 9}A8 8 0 0 0 ${nx + 3} ${ny + 7}A10 10 0 0 1 ${nx + 3} ${ny - 9}Z" fill="#eadfb8"/>
<circle cx="${nx}" cy="${ny + 13}" r="1.4" fill="#cfc6b6"/>`;
  return `<ellipse cx="${CT + 200}" cy="320" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${CT} 0)"><g id="art-catroom-wall"><g opacity=".16">${paws}</g>${mirror}${nightLight}</g>
<g id="art-catroom-tree">${tree}</g><g id="art-catroom-vanity">${vanity}</g></g>`;
}

const TAG_COLORS = ['#ff8fb8', '#8fd6c0', '#ffd36e', '#b9a3e3', '#8fc4f5', '#ffb38a'];
const TAG_STEP = 38;
const escapeXml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** The cat's name spelled out in felt cat-face tags strung across the cat room wall (world coordinates). */
export function nameSignMarkup(name, max) {
  const { x, y, span } = NAME_SIGN;
  const sag = 14;
  const x0 = x - span / 2;
  const x1 = x + span / 2;
  const letters = [...name.toLocaleUpperCase()].slice(0, max);
  const tags = letters
    .map((ch, i) => {
      if (!ch.trim()) return ''; // a space leaves a gap
      const tx = r1(x + (i - (letters.length - 1) / 2) * TAG_STEP);
      const t = (tx - x0) / span;
      const ty = r1(y + 4 * sag * t * (1 - t));
      const c = TAG_COLORS[i % TAG_COLORS.length];
      const e = shade(c, -0.25);
      return `<g transform="translate(${tx} ${ty})"><g class="name-tag" style="animation-delay:-${(i * 0.45).toFixed(2)}s">
<rect x="-2.4" y="-3" width="4.8" height="9" rx="1" fill="#c9a46a"/>
<path d="M-13.6 13L-12 -1L-3.6 7.4ZM13.6 13L12 -1L3.6 7.4Z" fill="${c}" stroke="${e}" stroke-width="1" stroke-linejoin="round"/><path d="M-11.4 9.6L-10.8 2.6L-6.4 7ZM11.4 9.6L10.8 2.6L6.4 7Z" fill="#fff" opacity=".55"/>
<circle cy="22" r="15" fill="${c}" stroke="${e}" stroke-width="1"/><circle cy="22" r="12" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 2" opacity=".85"/>
<circle cx="-9.4" cy="28" r="2.2" fill="#ff5d8f" opacity=".3"/><circle cx="9.4" cy="28" r="2.2" fill="#ff5d8f" opacity=".3"/>
<text y="28.4" text-anchor="middle" font-family="ui-rounded, 'Arial Rounded MT Bold', 'Trebuchet MS', Arial, sans-serif" font-size="17" font-weight="900" fill="#4a2c3a">${escapeXml(ch)}</text></g></g>`;
    })
    .join('');
  const end = (ex, s) => `<circle cx="${ex}" cy="${y}" r="3.2" fill="#c9a227"/><path d="${HEART_PATH}" transform="translate(${ex + s * 2} ${y + 12}) scale(.8)" fill="#ff5d8f" stroke="#fff" stroke-width=".8"/>
<path d="M${ex} ${y}V${y + 6}" stroke="#e9dcc6" stroke-width="1.2"/>`;
  return `<path d="M${x0} ${y}Q${x} ${y + 2 * sag} ${x1} ${y}" stroke="#e9dcc6" stroke-width="1.4" fill="none"/>${end(x0, 1)}${end(x1, -1)}${tags}`;
}

/** Tapping the vanity mirror opens the grooming corner. */
const SALON_SPOT = `<rect class="spot" data-salon="" role="button" tabindex="0" aria-label="Groom the cat at the mirror" x="${CT + GROOM_MIRROR.x - 58}" y="${GROOM_MIRROR.y - 70}" width="116" height="140" fill="transparent"/>`;
const NIGHT_SPOT = `<rect class="spot" data-nightlight="" role="button" tabindex="0" aria-label="Night light: put the cat to bed, or wake it up" x="${CT + NIGHT_LIGHT.x - 28}" y="${NIGHT_LIGHT.y - 36}" width="56" height="76" fill="transparent"/>`;

// Bedtime in the cat room: the room goes dark blue, except where the night light glows and moonlight comes in the
// window. Faded in and out by CSS (`.catnight`); drawn over everything in the room but the selection.
const NIGHT_X = SCENE.catroom.x;
const NIGHT_W = SCENE.catroom.w;
const NIGHT_DEFS = `<radialGradient id="night-hole"><stop offset=".2" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="nightlight-glow"><stop offset="0" stop-color="#ffd76a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
<radialGradient id="moonbeam"><stop offset="0" stop-color="#bcd4ff" stop-opacity=".2"/><stop offset="1" stop-color="#bcd4ff" stop-opacity="0"/></radialGradient>
<mask id="catroom-night-m" maskUnits="userSpaceOnUse" x="${NIGHT_X}" y="0" width="${NIGHT_W}" height="${VIEW_H}"><rect x="${NIGHT_X}" width="${NIGHT_W}" height="${VIEW_H}" fill="#fff"/>
<circle cx="${CT + NIGHT_LIGHT.x}" cy="${NIGHT_LIGHT.y}" r="90" fill="url(#night-hole)"/><circle cx="${CT + CAT_WINDOW.x}" cy="${CAT_WINDOW.y}" r="120" fill="url(#night-hole)" opacity=".6"/></mask>`;
const CATROOM_NIGHT = `<g id="catroom-night"><rect x="${NIGHT_X}" width="${NIGHT_W}" height="${VIEW_H}" fill="#0b1433" opacity=".6" mask="url(#catroom-night-m)"/>
<circle cx="${CT + CAT_WINDOW.x}" cy="${CAT_WINDOW.y}" r="130" fill="url(#moonbeam)"/><circle cx="${CT + NIGHT_LIGHT.x}" cy="${NIGHT_LIGHT.y}" r="80" fill="url(#nightlight-glow)"/></g>`;

// ---------- kids' bath ----------

/** Mix #rrggbb `hex` toward #rrggbb `to` by `t` (0..1), as #rrggbb. */
function blend(hex, to, t) {
  const [a, b] = [hex, to].map((h) => parseInt(h.slice(1), 16));
  const ch = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * t);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
}

// The bubbles of the foam piled in the tub, [x, y, r] around the middle of the rim, back rows first.
const FOAM = [
  { y: -72, r: 13, x: 16, n: 2 },
  { y: -58, r: 15, x: 42, n: 5 },
  { y: -42, r: 16, x: 68, n: 7 },
  { y: -25, r: 15, x: 92, n: 10 },
  { y: -10, r: 12, x: 106, n: 14 },
].flatMap(({ y, r, x, n }, row) =>
  Array.from({ length: n }, (_, i) => {
    const k = row * 3 + i;
    return [r1(-x + (2 * x * i) / (n - 1)), y + ((k * 7) % 5) - 2, r + ((k * 3) % 4) * 0.5 - 0.75];
  }),
);
// Fills the gaps between the foam's bubbles.
const FOAM_BACK = 'M-116 2V-8Q-104 -30 -80 -40Q-60 -58 -30 -64Q0 -70 30 -64Q60 -58 80 -40Q104 -30 116 -8V2Z';
const SUDS_SHADOW = '#5f8fa8';

/**
 * Foam piled in the tub, around the middle of its rim (see TUB): every bubble bath draws this same pile, so it
 * covers the tub's own plain foam. `fills` is a #rrggbb color or a list the bubbles take in turn; each bubble is
 * outlined and shaded in a cool deeper tone of its fill.
 */
export function foamArt(fills) {
  const fillAt = (i) => (Array.isArray(fills) ? fills[i % fills.length] : fills);
  const bubbles = FOAM.map(([x, y, r], i) => {
    const c = fillAt(i);
    const e = blend(c, SUDS_SHADOW, 0.32);
    return `<circle cx="${x}" cy="${y}" r="${r + 1}" fill="${e}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>
<path d="M${r1(x - r * 0.72)} ${r1(y + r * 0.3)}Q${x} ${r1(y + r * 1.02)} ${r1(x + r * 0.72)} ${r1(y + r * 0.3)}" fill="none" stroke="${e}" stroke-width="1.4" opacity=".5"/><circle cx="${r1(x - r * 0.38)}" cy="${r1(y - r * 0.4)}" r="${r1(r * 0.2)}" fill="#fff" opacity=".85"/>`;
  });
  return `<path d="${FOAM_BACK}" fill="${blend(fillAt(0), SUDS_SHADOW, 0.2)}"/>${bubbles.join('')}`;
}

/** The clawfoot tub and its faucet, drawn around the middle of the rim's top edge (see TUB), without its foam. */
export const TUB_ART = (() => {
  const enamel = '#6fc3d8';
  const edge = '#3f8fa6';
  const brass = '#d8b74a';
  const brassDark = '#a8841c';
  const foot = TUB.foot - TUB.y;
  const claw = (s) => `<g transform="scale(${s} 1)"><path d="M-84 66Q-86 84 -94 96L-84 98Q-76 84 -70 70Z" fill="${brass}" stroke="${brassDark}" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-89" cy="${foot - 4.4}" rx="7" ry="4.4" fill="${brass}" stroke="${brassDark}" stroke-width="1"/><path d="M-94 ${foot - 4.4}h10" stroke="${brassDark}" stroke-width=".8"/></g>`;
  const riser = 'M-108 2V-58Q-108 -70 -96 -70Q-86 -70 -86 -58V-52';
  const faucet = `<path d="${riser}" fill="none" stroke="${brassDark}" stroke-width="6.4" stroke-linecap="round"/><path d="${riser}" fill="none" stroke="${brass}" stroke-width="4" stroke-linecap="round"/>
<path d="M-120 -38H-96" stroke="${brassDark}" stroke-width="4" stroke-linecap="round"/>${[-120, -96].map((x) => `<path d="M${x - 4} -44L${x + 4} -36M${x + 4} -44L${x - 4} -36" stroke="${brass}" stroke-width="2.4" stroke-linecap="round"/><circle cx="${x}" cy="-40" r="2.2" fill="#fff" stroke="${brassDark}" stroke-width=".6"/>`).join('')}
<path d="M-86 -49q-1.6 3.4 0 5.4q1.6 -2 0 -5.4Z" fill="#8fd6f5"/>`;
  const stars = [-60, -30, 0, 30, 60].map((x, i) => `<polygon transform="translate(${x} ${i % 2 ? 46 : 38})" points="${starPoints(5, 2.2)}" fill="#fff" opacity=".85"/>`).join('');
  return `<ellipse cy="${foot}" rx="112" ry="5" fill="#000" opacity=".25"/>${faucet}${claw(1)}${claw(-1)}
<path d="M-116 4Q-118 56 -88 72Q-60 84 0 84Q60 84 88 72Q118 56 116 4Z" fill="${enamel}" stroke="${edge}" stroke-width="1"/>
<path d="M-88 72Q-60 84 0 84Q60 84 88 72Q60 78 0 78Q-60 78 -88 72Z" fill="#000" opacity=".12"/><path d="M-104 16Q-104 46 -84 60" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".35"/>${stars}
<rect x="-122" y="0" width="244" height="10" rx="5" fill="#fbfcfd" stroke="#c3ccd1" stroke-width="1"/><rect x="-118" y="1.4" width="236" height="2.4" rx="1.2" fill="#fff"/>`;
})();

/** The pedestal sink, drawn around the middle of its rim (see SINK): enamel to match the tub, a brass tap and toothpaste. */
const SINK_ART = (() => {
  const enamel = '#6fc3d8';
  const edge = '#3f8fa6';
  const brass = '#d8b74a';
  const brassDark = '#a8841c';
  const foot = SINK.foot - SINK.y;
  const riser = 'M0 2V-20Q0 -28 8 -28Q14 -28 14 -21';
  const knob = (x) => `<path d="M${x} 0V-6" stroke="${brassDark}" stroke-width="2.4"/><path d="M${x - 3.6} -9L${x + 3.6} -3M${x + 3.6} -9L${x - 3.6} -3" stroke="${brass}" stroke-width="2.2" stroke-linecap="round"/><circle cx="${x}" cy="-6" r="1.9" fill="#fff" stroke="${brassDark}" stroke-width=".6"/>`;
  const tap = `<path d="${riser}" fill="none" stroke="${brassDark}" stroke-width="5.6" stroke-linecap="round"/><path d="${riser}" fill="none" stroke="${brass}" stroke-width="3.4" stroke-linecap="round"/>${knob(-11)}${knob(11)}
<path d="M14 -17q-1.4 3 0 4.8q1.4 -1.8 0 -4.8Z" fill="#8fd6f5"/>`;
  const paste = `<path d="M17 -1.4L18.4 -4L17 -6.6L33 -7.6Q35 -4 33 -.4Z" fill="#fbfdff" stroke="#b9c6cd" stroke-width=".7" stroke-linejoin="round"/><rect x="23" y="-7.2" width="5" height="6.6" fill="#e8495a"/><rect x="33" y="-6.8" width="5" height="6" rx="1.2" fill="#5fb3a1" stroke="${shade('#5fb3a1', -0.3)}" stroke-width=".6"/>`;
  const stars = [-18, 0, 18].map((x, i) => `<polygon transform="translate(${x} ${i % 2 ? 22 : 17})" points="${starPoints(5, 2)}" fill="#fff" opacity=".85"/>`).join('');
  return `<ellipse cy="${foot}" rx="26" ry="3.6" fill="#000" opacity=".22"/>
<path d="M-11 28Q-9 ${foot - 34} -19 ${foot - 1}H19Q9 ${foot - 34} 11 28Z" fill="${enamel}" stroke="${edge}" stroke-width="1"/><path d="M-6 34Q-5 ${foot - 34} -11 ${foot - 6}" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".3"/>
<path d="M-37 4Q-35 32 0 35Q35 32 37 4Z" fill="${enamel}" stroke="${edge}" stroke-width="1"/><path d="M-29 12Q-26 25 -12 29" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35"/>${stars}
${tap}<rect x="-40" y="0" width="80" height="8" rx="4" fill="#fbfcfd" stroke="#c3ccd1" stroke-width="1"/><rect x="-37" y="1.2" width="74" height="2" rx="1" fill="#fff"/>${paste}`;
})();

/** The peg rail towels hang on, drawn around its middle peg (see TOWEL_PEG). */
export const PEG_RAIL_ART = `<rect x="-58" y="-13" width="116" height="17" rx="3" fill="#fbfcfd" stroke="#cfd8de" stroke-width="1"/><rect x="-58" y="2" width="116" height="3" rx="1.5" fill="#000" opacity=".1"/>
${[[-38, '#e8495a'], [0, '#5fb3a1'], [38, '#f2c14e']].map(([x, c]) => `<rect x="${x - 2}" y="-6" width="4" height="8" fill="${shade(c, -0.25)}"/><circle cx="${x}" cy="3" r="5" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8"/><circle cx="${x - 1.6}" cy="1.4" r="1.4" fill="#fff" opacity=".7"/>`).join('')}`;

// Bubbles floating up out of the tub: [x, y, r, seconds to rise, delay, sideways drift], around the rim's middle.
const BATH_BUBBLES = [[-78, -40, 5, 6, 0, -6], [-40, -70, 7, 7.5, 2.4, 8], [6, -84, 4.5, 5.5, 4, -4], [44, -66, 6, 6.8, 1.2, 6], [84, -38, 4, 5.2, 3.3, -8], [-12, -60, 3.4, 4.6, 0.6, 5], [66, -50, 3, 6.2, 5, 4]];

function kidsBath() {
  const tile = '#f4f8fa';
  const grout = '#d3dfe6';
  const band = ['#6fc3d8', '#f2c14e', '#e8495a', '#5fb3a1'];
  const top = 288; // the tiled wainscot's cap
  const tiles = `<defs><pattern id="kidsbath-tile" patternUnits="userSpaceOnUse" width="32" height="16" y="${top + 14}"><rect width="32" height="16" fill="${tile}"/><path d="M0 .5H32M.5 0V8M16.5 8V16M0 8.5H32" stroke="${grout}" stroke-width="1"/></pattern></defs>
<rect y="${top + 14}" width="400" height="${460 - top - 14}" fill="url(#kidsbath-tile)"/>
${Array.from({ length: 25 }, (_, i) => `<rect x="${i * 16}" y="${top + 2}" width="16" height="12" fill="${band[i % band.length]}" stroke="${grout}" stroke-width="1"/>`).join('')}
<rect y="${top - 3}" width="400" height="6" rx="1" fill="#fbfcfd"/><rect y="${top + 3}" width="400" height="1.6" fill="#000" opacity=".12"/>`;
  // Painted tiles: fish blowing bubbles right of the tub, a starfish and a wave by the sink.
  const fish = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0L-17 -6V6Z" fill="${shade(c, -0.15)}"/><path d="M-10 0Q0 -9 10 0Q0 9 -10 0Z" fill="${c}"/><circle cx="5" cy="-1.4" r="1.3" fill="#2b2522"/>
<circle cx="15" cy="-5" r="1.6" fill="none" stroke="#8fc6da" stroke-width=".8"/><circle cx="18" cy="-11" r="2.2" fill="none" stroke="#8fc6da" stroke-width=".8"/></g>`;
  const decals = `${fish(372, 330, '#f08a24', 1.1)}${fish(380, 374, '#6f8fe0', 0.9)}${fish(374, 428, '#e8495a', 1)}
<polygon transform="translate(86 428) rotate(12)" points="${starPoints(11, 5)}" fill="#f28fb0" stroke="#d0668a" stroke-width="1" stroke-linejoin="round"/><circle cx="86" cy="428" r="1.4" fill="#d0668a"/>
<path d="M4 424q6 -8 12 0t12 0" stroke="#6fc3d8" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const y = BATH_SHELF;
  // An arched mirror over the sink with bubbles painted round its frame, and the shelf under it.
  const arch = (w, top, bottom) => `M${-w} ${bottom}V${top + w}A${w} ${w} 0 0 1 ${w} ${top + w}V${bottom}Z`;
  const glass = { top: y - 84, bottom: y - 14 };
  const dots = [180, 150, 120, 90, 60, 30, 0].map((a) => [r1(29 * Math.cos((a * Math.PI) / 180)), r1(glass.top + 26 - 29 * Math.sin((a * Math.PI) / 180))])
    .concat([-29, 29].flatMap((x) => [[x, glass.top + 46], [x, glass.bottom]]));
  const mirror = `<path d="${arch(32, glass.top - 6, glass.bottom + 6)}" fill="#fbfcfd" stroke="#cfd8de" stroke-width="1"/><path d="${arch(26, glass.top, glass.bottom)}" fill="url(#mirror-g)" stroke="#b9c6cd" stroke-width="1"/>
<path d="M-14 ${glass.top + 34}L6 ${glass.top + 14}M-16 ${glass.top + 58}L14 ${glass.top + 28}M6 ${glass.bottom - 6}L18 ${glass.bottom - 18}" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>
${dots.map(([x, dy], i) => `<circle cx="${x}" cy="${dy}" r="2.3" fill="${band[i % band.length]}"/>`).join('')}`;
  // Toothbrushes leaning out of a cup at the shelf's right end, their bristles facing out.
  const brush = (deg, c) => `<g transform="translate(26 ${y - 7}) rotate(${deg})"><rect x="-1.3" y="-31" width="2.6" height="31" rx="1.3" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".5"/>
<path d="M${deg < 0 ? -1.3 : 1.3} -30.5h${deg < 0 ? -3.6 : 3.6}v7h${deg < 0 ? 3.6 : -3.6}" fill="#fff" stroke="#b9c6cd" stroke-width=".5"/></g>`;
  const cup = `${brush(-16, '#e8495a')}${brush(4, '#6f8fe0')}${brush(20, '#5fb3a1')}<path d="M19 ${y}L18 ${y - 17}H34L33 ${y}Z" fill="#f2c14e" stroke="${shade('#f2c14e', -0.3)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M21 ${y - 14}L21.6 ${y - 3}" stroke="#fff" stroke-width="1.8" opacity=".5" stroke-linecap="round"/><polygon transform="translate(27.5 ${y - 8.5})" points="${starPoints(5, 2.4)}" fill="#fff" opacity=".85"/>`;
  const shelf = `<path d="M-30 ${y + 6}V${y + 18}L-18 ${y + 6}Z M30 ${y + 6}V${y + 18}L18 ${y + 6}Z" fill="#e6edf1" stroke="#cfd8de" stroke-width="1" stroke-linejoin="round"/>
<rect x="-38" y="${y}" width="76" height="6" rx="2" fill="#fbfcfd" stroke="#cfd8de" stroke-width="1"/><rect x="-34" y="${y + 6}" width="68" height="2.4" fill="#000" opacity=".1"/>${cup}`;
  const floating = BATH_BUBBLES.map(([x, y, r, dur, delay, drift]) => `<g class="bubble" style="animation-duration:${dur}s;animation-delay:-${delay}s;--drift:${drift}px"><circle cx="${x}" cy="${y}" r="${r}" fill="#eaf8ff" fill-opacity=".35" stroke="#9fd3ea" stroke-width=".9"/>
<path d="M${r1(x - r * 0.55)} ${r1(y - r * 0.1)}A${r1(r * 0.55)} ${r1(r * 0.55)} 0 0 1 ${r1(x - r * 0.05)} ${r1(y - r * 0.55)}" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`).join('');
  return `<ellipse cx="${KB + 200}" cy="320" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${KB} 0)"><g id="art-kidsbath-wall">${tiles}${decals}<g transform="translate(${SINK.x - KB} 0)">${mirror}${shelf}</g><g transform="translate(${TOWEL_PEG.x - KB} ${TOWEL_PEG.y})">${PEG_RAIL_ART}</g></g>
<g id="art-kidsbath-sink" transform="translate(${SINK.x - KB} ${SINK.y})">${SINK_ART}</g>
<g id="art-kidsbath-tub" transform="translate(${TUB.x - KB} ${TUB.y})">${TUB_ART}${foamArt('#fbfdff')}${floating}</g></g>`;
}

function closet(cream) {
  const creamEdge = tone(cream, 0.86);
  const gold = '#c9a227';
  const bulb = (x, y, i) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffe7a3" class="halo" style="animation-delay:-${((i * 0.4) % 2.4).toFixed(1)}s"/><circle cx="${x}" cy="${y}" r="3.4" fill="#fff6d8" stroke="#e8d7a8" stroke-width=".8"/>`;
  const shelf = (y) => `<rect x="278" y="${y}" width="102" height="6" fill="${cream}" stroke="${creamEdge}" stroke-width=".8"/><rect x="278" y="${y + 6}" width="102" height="3" fill="#000" opacity=".15"/>`;
  const drawer = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cream}" stroke="${creamEdge}" stroke-width="1.2"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="1.5" fill="none" stroke="${creamEdge}" stroke-width=".8"/>
<rect x="${x + w / 2 - 6}" y="${y + h / 2 - 1.4}" width="12" height="2.8" rx="1.4" fill="${gold}"/>`;
  const mirrorBulbs = [[46, 201], [66, 201], [86, 201], [106, 201], ...[221, 247, 273, 299].flatMap((y) => [[35, y], [117, y]])];
  return `<ellipse cx="${CL + 200}" cy="320" rx="230" ry="250" fill="url(#warm)"/>
<g transform="translate(${CL} 0)"><g id="art-closet-wall">
<path d="M136 470V206A64 64 0 0 1 264 206V470Z" fill="#fff" opacity=".07"/><ellipse cx="200" cy="300" rx="64" ry="160" fill="url(#warm)"/>
<path d="M136 470V206A64 64 0 0 1 264 206V470" fill="none" stroke="${cream}" stroke-width="5"/><path d="M143 470V207A57 57 0 0 1 257 207V470" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
<polygon transform="translate(200 142)" points="${starPoints(6, 2.6)}" fill="${gold}"/>
<rect x="30" y="196" width="92" height="134" rx="10" fill="${cream}" stroke="${creamEdge}" stroke-width="1.2"/><rect x="41" y="207" width="70" height="112" rx="4" fill="url(#mirror-g)" stroke="${gold}" stroke-width="1.4"/>
<path d="M52 236L70 216M50 260L82 226M88 300L104 282" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>${mirrorBulbs.map(([x, y], i) => bulb(x, y, i)).join('')}
<rect x="268" y="66" width="122" height="404" fill="#000" opacity=".22"/>${shelf(112)}${shelf(300)}${shelf(384)}
<rect x="282" y="119" width="4" height="10" fill="${gold}"/><rect x="372" y="119" width="4" height="10" fill="${gold}"/><rect x="278" y="126" width="102" height="4" rx="2" fill="${gold}"/><rect x="278" y="126.4" width="102" height="1.2" fill="#ecd27a"/>
<rect x="268" y="66" width="10" height="404" fill="${cream}" stroke="${creamEdge}" stroke-width="1"/><rect x="380" y="66" width="10" height="404" fill="${cream}" stroke="${creamEdge}" stroke-width="1"/>
<rect x="264" y="56" width="130" height="10" rx="2" fill="${cream}" stroke="${creamEdge}" stroke-width="1"/><rect x="264" y="63" width="130" height="2" fill="${gold}"/>
<rect x="268" y="456" width="122" height="14" fill="${cream}" stroke="${creamEdge}" stroke-width="1"/><rect x="268" y="458" width="122" height="1.6" fill="${gold}"/>
</g><g id="art-closet-dresser">
<rect x="24" y="357" width="104" height="101" fill="${cream}" stroke="${creamEdge}" stroke-width="1.2"/>${drawer(29, 362, 46, 28)}${drawer(77, 362, 46, 28)}${drawer(29, 393, 94, 30)}${drawer(29, 426, 94, 29)}
<rect x="20" y="350" width="112" height="7" rx="2" fill="${cream}" stroke="${creamEdge}" stroke-width="1"/><rect x="24" y="357" width="104" height="3" fill="#000" opacity=".12"/>
<path d="M28 458H36L35 470H30Z M116 458H124L122 470H117Z" fill="${creamEdge}"/><rect x="29.5" y="467" width="6" height="3" fill="${gold}"/><rect x="116.5" y="467" width="6" height="3" fill="${gold}"/>
</g><g id="art-closet-form" transform="translate(${DRESS_FORM.x - CL} ${DRESS_FORM.y})">${DRESS_FORM_ART}</g></g>`;
}

function kitchen(cab) {
  const cabLine = tone(cab, 0.87);
  const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#d8b74a"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r=".9" fill="#f6e3a1"/>`;
  const pull = (x, y, w = 14) => `<rect x="${x - w / 2}" y="${y - 1.5}" width="${w}" height="3" rx="1.5" fill="#d8b74a"/>`;
  const door = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cab}" stroke="${cabLine}" stroke-width="2"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" fill="none" stroke="${cabLine}" stroke-width="1.6"/>`;
  const shelf = (y) => `<rect x="274" y="${y}" width="116" height="6" rx="1.5" fill="#9a6a40"/><rect x="274" y="${y}" width="116" height="1.6" fill="#c08a56"/>
<path d="M290 ${y + 6}v10l10 -10Z M374 ${y + 6}v10l-10 -10Z" fill="#7a5130"/><rect x="274" y="${y + 6}" width="116" height="3" fill="#000" opacity=".12"/>`;
  return `<g transform="translate(${K} 0)">
<defs><pattern id="kitchen-tile" patternUnits="userSpaceOnUse" width="24" height="12"><rect width="24" height="12" fill="#f1ede4"/>
<path d="M0 .5H24M0 6.5H24M.5 0V6M12.5 6V12" stroke="#d8d1c2" stroke-width="1"/></pattern></defs>
<rect y="198" width="400" height="98" fill="url(#kitchen-tile)"/><rect y="198" width="400" height="3" fill="#000" opacity=".1"/>
<rect x="10" y="34" width="128" height="8" rx="2" fill="${cabLine}"/>
${door(14, 42, 59, 136)}${door(75, 42, 59, 136)}${knob(66, 150)}${knob(82, 150)}
<rect x="14" y="178" width="120" height="5" fill="#000" opacity=".15"/>
${shelf(112)}${shelf(178)}
<rect y="294" width="400" height="16" rx="1" fill="#b07a4c"/><rect y="294" width="400" height="3" fill="#c99566"/><rect y="308" width="400" height="2" fill="#000" opacity=".18"/>
<path d="M166 296h68l-5 4h-58Z" fill="#6f7780"/>
<rect x="196" y="290" width="12" height="6" rx="1.5" fill="#9aa5b1"/>
<path d="M202 290V262Q202 254 210 254Q218 254 218 262V268" fill="none" stroke="#b8c2cc" stroke-width="3.2" stroke-linecap="round"/>
<path d="M192 287h6M206 287h6" stroke="#9aa5b1" stroke-width="2.4" stroke-linecap="round"/>
<rect y="310" width="400" height="142" fill="${cab}"/>
${door(10, 314, 64, 24)}${door(76, 314, 64, 24)}${pull(42, 326)}${pull(108, 326)}
${door(10, 342, 64, 102)}${door(76, 342, 64, 102)}${knob(66, 356)}${knob(84, 356)}
${door(150, 314, 100, 24)}${pull(200, 326, 18)}
${door(150, 342, 49, 102)}${door(201, 342, 49, 102)}${knob(192, 356)}${knob(208, 356)}
<rect x="264" y="314" width="128" height="130" rx="3" fill="#2c3034"/>
<rect x="268" y="318" width="120" height="18" rx="2" fill="#3c4248"/>
${[284, 304, 324, 344, 364].map((x) => `<circle cx="${x}" cy="327" r="4" fill="#b8c2cc"/><path d="M${x} 324v3" stroke="#3c4248" stroke-width="1.4"/>`).join('')}
<rect x="280" y="344" width="96" height="5" rx="2.5" fill="#b8c2cc"/>
<rect x="282" y="358" width="92" height="64" rx="5" fill="#17191c"/>
<ellipse class="fireglow" cx="328" cy="400" rx="40" ry="16" fill="url(#fire-glow)"/>
<rect x="286" y="362" width="18" height="56" rx="3" fill="#fff" opacity=".05"/>
<rect y="444" width="400" height="16" fill="#3b2f28"/>
</g>`;
}

function tree() {
  return `<rect x="186" y="438" width="28" height="54" fill="#6b4226"/><rect x="200" y="438" width="14" height="54" fill="#000" opacity=".18"/>
<ellipse cx="200" cy="492" rx="128" ry="20" fill="#b3202e"/>
<ellipse cx="200" cy="492" rx="128" ry="20" fill="none" stroke="#fff6e6" stroke-width="6" stroke-dasharray="2 5" stroke-linecap="round"/>
<ellipse cx="200" cy="487" rx="34" ry="7" fill="#000" opacity=".25"/>
${TIERS.map(tierPath).join('')}`;
}

function fireplace(stone) {
  const trim = tone(stone, 0.87);
  const bricks = [380, 394, 408, 422, 436, 450]
    .map((y, i) => `<path d="M136 ${y}H264" stroke="#000" stroke-opacity=".3"/>${[0, 1, 2, 3, 4]
      .map((k) => `<path d="M${150 + k * 26 + (i % 2) * 13} ${y}v14" stroke="#000" stroke-opacity=".25"/>`)
      .join('')}`)
    .join('');
  return `<g transform="translate(${M} 0)">
<rect x="78" y="0" width="244" height="460" fill="#fff" opacity=".04"/>
<rect x="78" y="0" width="7" height="460" fill="#000" opacity=".2"/><rect x="315" y="0" width="7" height="460" fill="#fff" opacity=".06"/>
<ellipse class="fireglow" cx="200" cy="500" rx="190" ry="60" fill="url(#fire-glow)"/>
<rect x="64" y="300" width="272" height="170" fill="${stone}"/>
<rect x="78" y="320" width="40" height="136" rx="3" fill="none" stroke="${trim}" stroke-width="2"/>
<rect x="282" y="320" width="40" height="136" rx="3" fill="none" stroke="${trim}" stroke-width="2"/>
<path d="M128 470 V374 Q128 344 158 344 H242 Q272 344 272 374 V470Z" fill="${trim}"/>
<path d="M136 470 V378 Q136 352 162 352 H238 Q264 352 264 378 V470Z" fill="url(#firebox-g)"/>
<g clip-path="url(#firebox-clip)">${bricks}</g>
<ellipse class="fireglow" cx="200" cy="440" rx="62" ry="42" fill="url(#fire-glow)"/>
<g transform="translate(200 452)">
<path class="flame" d="M-26 0 C-30 -14 -20 -22 -18 -36 C-10 -26 -8 -18 -6 -12 C-4 -24 2 -34 0 -52 C12 -38 16 -22 12 -10 C16 -16 22 -22 22 -30 C30 -18 30 -6 26 0Z" fill="#ff7a1a"/>
<path class="flame" style="animation-delay:-.3s" d="M-16 0 C-18 -10 -10 -16 -8 -26 C-2 -18 0 -12 2 -8 C4 -16 8 -22 8 -32 C16 -20 18 -8 14 0Z" fill="#ffb02e"/>
<path class="flame" style="animation-delay:-.6s" d="M-8 0 C-8 -6 -4 -10 -2 -16 C2 -10 6 -6 6 0Z" fill="#fff0a8"/>
</g>
<rect x="160" y="446" width="80" height="12" rx="6" fill="#6b4226" transform="rotate(-7 200 452)"/>
<rect x="160" y="450" width="80" height="12" rx="6" fill="#7d4e2d" transform="rotate(7 200 456)"/>
<circle cx="164" cy="445" r="5" fill="#c79a6b"/><circle cx="236" cy="449" r="5" fill="#c79a6b"/>
<rect x="148" y="460" width="104" height="4" rx="1" fill="#1a1a1a"/>
<rect x="44" y="288" width="312" height="18" rx="3" fill="#7a4a2c"/><rect x="44" y="288" width="312" height="4" rx="2" fill="#a26a42"/>
<rect x="64" y="306" width="272" height="6" fill="#000" opacity=".22"/>
<path d="M70 306h14v10q0 10 -10 14h-4Z" fill="#6b4226"/><path d="M330 306h-14v10q0 10 10 14h4Z" fill="#6b4226"/>
<rect x="52" y="466" width="296" height="14" rx="2" fill="${tone(stone, 0.89)}"/><rect x="52" y="476" width="296" height="4" fill="#000" opacity=".15"/>
</g>`;
}

function staircase() {
  const L = LANDING;
  // Underside of the flight: from the bottom step's corner up along each riser's lower-left corner to the landing.
  const soffit = `M${r1(STEPS[0].xl)} 470 ${STEPS.map((s) => `L${r1(s.xl)} ${s.top + s.h}`).join(' ')} L${S + 400} ${L.top + L.h} V470Z`;
  const stringer = resample(catmull([...STEPS.map((s) => [s.xl - 2, s.top + s.h + 2]), [S + 420, L.top + L.h + 2]]), 2);
  const balusters = [];
  for (let i = 0; i < STEPS.length - 1; i++) {
    for (const t of [0, 0.5]) {
      const x = lerp([STEPS[i].xl + 8, STEPS[i + 1].xl + 8], t);
      balusters.push([x, railYAt(x) + 3, STEPS[i].top]);
    }
  }
  for (let x = L.xl + 8; x < S + 404; x += 14) balusters.push([x, railYAt(x) + 3, L.top]);
  const rail = RAIL.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
  return `<ellipse cx="${S + 200}" cy="320" rx="220" ry="250" fill="url(#warm)"/>
<g transform="translate(${S} 0)">
<rect x="290" y="44" width="80" height="62" rx="2" fill="#8a5a36"/><rect x="296" y="50" width="68" height="50" fill="#1b3160"/>
<path d="M296 86 Q318 74 336 84 T364 80 V100 H296Z" fill="#eef4fb"/><circle cx="350" cy="62" r="4" fill="#fdf3c8"/>
<path d="M314 88 l8 -8 8 8Z" fill="#7a1f2b"/><rect x="316" y="88" width="12" height="8" fill="#e9dcc6"/>
</g>
<path d="${soffit}" fill="#000" opacity=".32"/>
<path d="${pathOfPts(stringer)}" fill="none" stroke="#efe6d6" stroke-width="8" stroke-linecap="round"/>
<path d="${pathOfPts(stringer.map(([x, y]) => [x, y + 5]))}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
<rect x="${r1(L.xl)}" y="${L.top}" width="${r1(S + 400 - L.xl)}" height="${L.h}" fill="#e9dcc6"/>
<rect x="${r1(L.xl - 3)}" y="${L.top - 4}" width="${r1(S + 404 - L.xl)}" height="5" fill="#8a5a36"/>
${stepsArt(STEPS)}
<g stroke="#efe6d6" stroke-width="2.4" stroke-linecap="round">${balusters.map(([x, y0, y1]) => `<path d="M${r1(x)} ${r1(y0)}V${y1 - 2}"/>`).join('')}</g>
<g fill="#efe6d6">${balusters.map(([x, y0, y1]) => `<ellipse cx="${r1(x)}" cy="${r1(y0 + (y1 - y0) * 0.65)}" rx="2.4" ry="3.4"/>`).join('')}</g>
<path d="M${rail}" fill="none" stroke="#4e2d17" stroke-width="7" stroke-linecap="round"/>
<path d="M${rail}" fill="none" stroke="#8a5a36" stroke-width="2" stroke-linecap="round" transform="translate(0 -1.6)"/>
<rect x="${r1(NEWEL_X - 8)}" y="432" width="16" height="14" fill="#5a3620"/>
<rect x="${r1(NEWEL_X - 6)}" y="396" width="12" height="38" fill="#6b4226"/><rect x="${r1(NEWEL_X)}" y="396" width="6" height="38" fill="#000" opacity=".18"/>
<rect x="${r1(NEWEL_X - 7.5)}" y="391" width="15" height="6" rx="1.5" fill="#5a3620"/>
<circle cx="${r1(NEWEL_X)}" cy="${NEWEL.y + 6}" r="6.5" fill="#6b4226"/><circle cx="${r1(NEWEL_X - 2)}" cy="${NEWEL.y + 4}" r="2" fill="#a26a42"/>`;
}

/** A section's backdrop (drawn 0–400) in the middle, with mirror images of it in the side sections either side. */
const mirrored = (art) => `${art}<g transform="scale(-1 1)">${art}</g><g transform="translate(${2 * VIEW_W} 0) scale(-1 1)">${art}</g>`;

/** Out front: night sky over the roof's eave, and the snowy lawn with a path up to the doorstep (the facade is room styling). */
function porch() {
  const { ground, step } = PORCH;
  const shingles = Array.from({ length: 4 }, (_, i) => {
    const y = 26 + i * 7;
    const joints = Array.from({ length: 17 }, (_, k) => `M${k * 24 + (i % 2) * 12} ${y}v7`).join('');
    return `M0 ${y}H400${joints}`;
  }).join('');
  const snowCap = `M0 14H400V24${Array.from({ length: 10 }, (_, i) => { const x = 400 - i * 40; return `Q${x - 10} ${i % 2 ? 31 : 28} ${x - 20} 25Q${x - 30} ${i % 2 ? 27 : 30} ${x - 40} 24`; }).join('')}Z`;
  const pathTop = step.foot;
  const flag = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r1(h / 3)}" fill="#b4bcc5" stroke="#98a2ad" stroke-width="1"/>`;
  // Sky, eaves and snowy lawn run on across the side sections, the eaves mirrored so they meet the middle seamlessly.
  const eaves = `${starDots([[24, 8], [96, 5], [168, 10], [252, 6], [318, 11], [388, 7]])}
<rect x="-6" y="18" width="412" height="34" fill="#3b3f4a"/><path d="${shingles}" stroke="#2a2d35" stroke-width="1.4" fill="none"/><rect y="46" width="400" height="6" fill="#000" opacity=".25"/>
<path d="${snowCap}" fill="#f4f8fc"/>`;
  return `<g transform="translate(${FD} 0)">
<rect x="${-VIEW_W}" width="${3 * VIEW_W}" height="${ground}" fill="url(#sky-g)"/>${mirrored(eaves)}<circle cx="356" cy="8" r="6" fill="#fdf3c8"/>
<rect x="${-VIEW_W}" y="${ground}" width="${3 * VIEW_W}" height="${VIEW_H - ground}" fill="url(#snow-g)"/><rect x="${-VIEW_W}" y="${ground}" width="${3 * VIEW_W}" height="8" fill="#9fb2c8" opacity=".35"/>
<ellipse cx="54" cy="560" rx="70" ry="10" fill="#fff" opacity=".7"/><ellipse cx="350" cy="584" rx="80" ry="11" fill="#fff" opacity=".7"/><ellipse cx="330" cy="520" rx="44" ry="6" fill="#d6e2ee" opacity=".6"/>
<path d="M150 ${pathTop}H250L292 ${VIEW_H}H108Z" fill="#cfd6de"/>
${flag(152, pathTop + 6, 44, 12)}${flag(202, pathTop + 8, 46, 12)}${flag(146, pathTop + 26, 52, 15)}${flag(204, pathTop + 28, 50, 15)}
${flag(138, pathTop + 50, 60, 18)}${flag(204, pathTop + 52, 58, 18)}${flag(126, pathTop + 78, 72, 22)}${flag(204, pathTop + 80, 70, 22)}
<path d="M150 ${pathTop}Q144 ${pathTop + 40} 128 ${VIEW_H - 20}L108 ${VIEW_H}H118Q134 ${pathTop + 50} 150 ${pathTop}Z M250 ${pathTop}Q256 ${pathTop + 40} 272 ${VIEW_H - 20}L292 ${VIEW_H}H282Q266 ${pathTop + 50} 250 ${pathTop}Z" fill="#f4f8fc"/>
</g>`;
}

/** Snow falling in front of the house. */
const porchSnow = () => [0, 150, 300, 450].map((y, i) => flakes(FD - VIEW_W + i * 9, 3 * VIEW_W - i * 9, y, 48)).join('');

// ---------- snowman yard ----------

/** A packed snowball: shadowed along its lower right, with a few lumps and a glint of moonlight. */
function snowball({ y, r }) {
  const lumps = [[-0.42, 0.3], [0.36, 0.42], [0.52, -0.12], [-0.1, 0.62], [0.12, -0.46], [-0.56, -0.08]]
    .map(([u, v]) => `M${r1(u * r - 3)} ${r1(y + v * r)}q3 -2.4 6 0`)
    .join('');
  return `<circle cy="${y}" r="${r}" fill="#d3e0ee"/><circle cx="${r1(-r * 0.13)}" cy="${r1(y - r * 0.13)}" r="${r1(r * 0.83)}" fill="#f7fafd"/>
<path d="${lumps}" stroke="#c3d3e3" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cy="${y}" r="${r}" fill="none" stroke="#b9cadb" stroke-width="1.6"/>
<path d="M${r1(-r * 0.66)} ${r1(y - r * 0.28)}A${r1(r * 0.72)} ${r1(r * 0.72)} 0 0 1 ${r1(-r * 0.24)} ${r1(y - r * 0.66)}" stroke="#fff" stroke-width="${r1(r * 0.09)}" fill="none" stroke-linecap="round"/>`;
}

/** The bare snowman, three snowballs on a drift, drawn around its neck (see SNOWMAN). */
export const SNOWMAN_ART = (() => {
  const { head, body, base, foot } = SNOWMAN;
  const drift = `M-94 ${foot + 4}Q-86 ${foot - 12} -66 ${foot - 9}Q-52 ${foot - 20} -32 ${foot - 11}Q-12 ${foot - 18} 8 ${foot - 11}Q30 ${foot - 20} 50 ${foot - 9}Q74 ${foot - 15} 92 ${foot + 4}Q0 ${foot + 15} -94 ${foot + 4}Z`;
  return `<ellipse cy="${foot + 6}" rx="106" ry="13" fill="#3d5470" opacity=".22"/>${snowball(base)}${snowball(body)}${snowball(head)}
<path d="${drift}" fill="#f7fafd"/><path d="M-66 ${foot - 9}Q-52 ${foot - 20} -32 ${foot - 11}M8 ${foot - 11}Q30 ${foot - 20} 50 ${foot - 9}" stroke="#c3d3e3" stroke-width="1.4" fill="none"/>`;
})();

/** A snowy pine, `h` tall and `w` wide, standing on (x, y). */
function snowPine(x, y, h, w) {
  const tiers = [0, 1, 2]
    .map((k) => {
      const hw = (w / 2) * (1 - k * 0.24);
      const bottom = y - 10 - h * 0.27 * k;
      const top = bottom - h * 0.5;
      const lip = (dx) => r1(x + hw * dx);
      return `<path d="M${x} ${r1(top)}L${lip(1)} ${r1(bottom)}Q${x} ${r1(bottom + 7)} ${lip(-1)} ${r1(bottom)}Z" fill="${k % 2 ? '#24603a' : '#1d5232'}"/>
<path d="M${lip(-1)} ${r1(bottom)}Q${x} ${r1(bottom + 7)} ${lip(1)} ${r1(bottom)}Q${lip(0.62)} ${r1(bottom - 6)} ${lip(0.3)} ${r1(bottom - 2)}Q${x} ${r1(bottom - 7)} ${lip(-0.3)} ${r1(bottom - 2)}Q${lip(-0.62)} ${r1(bottom - 6)} ${lip(-1)} ${r1(bottom)}Z" fill="#f4f8fc"/>
<path d="M${x} ${r1(top)}L${lip(0.16)} ${r1(top + h * 0.1)}Q${x} ${r1(top + h * 0.13)} ${lip(-0.16)} ${r1(top + h * 0.1)}Z" fill="#f4f8fc"/>`;
    })
    .join('');
  return `<rect x="${x - 4}" y="${y - 14}" width="8" height="14" fill="#4e2d17"/>${tiers}`;
}

/** Out back: night sky over snowy hills and pines, and the lawn the snowman stands on (the fence is room styling). */
function backyard() {
  const { ground } = BACKYARD;
  const hills = `<path d="M0 ${ground - 74}Q60 ${ground - 108} 130 ${ground - 82}T260 ${ground - 88}T400 ${ground - 96}V${ground}H0Z" fill="#b9cadd"/>
<path d="M0 ${ground - 44}Q90 ${ground - 72} 180 ${ground - 48}T400 ${ground - 56}V${ground}H0Z" fill="#d3dfec"/>`;
  // Little boots tramped a path up to the snowman.
  const prints = [[54, 604], [72, 592], [86, 579], [104, 570], [118, 559], [136, 552]]
    .map(([x, y], i) => `<ellipse cx="${x + (i % 2 ? 5 : -5)}" cy="${y}" rx="4.4" ry="2.4" transform="rotate(-24 ${x} ${y})" fill="#b9cadd" opacity=".7"/>`)
    .join('');
  // Sky, hills and snow run on across the side sections, the hills mirrored so they meet the middle seamlessly.
  const skyline = `${starDots([[28, 112], [110, 40], [176, 92], [222, 30], [268, 120], [140, 150], [386, 160], [60, 196]])}${hills}`;
  return `<g transform="translate(${BY} 0)">
<rect x="${-VIEW_W}" width="${3 * VIEW_W}" height="${ground}" fill="url(#sky-g)"/>${mirrored(skyline)}
<rect x="${-VIEW_W}" y="${ground}" width="${3 * VIEW_W}" height="${VIEW_H - ground}" fill="url(#snow-g)"/><rect x="${-VIEW_W}" y="${ground}" width="${3 * VIEW_W}" height="10" fill="#9fb2c8" opacity=".3"/>
<circle cx="330" cy="74" r="34" fill="#fdf3c8" class="halo"/><circle cx="330" cy="74" r="16" fill="#fdf3c8"/><circle cx="325" cy="70" r="3" fill="#efe3b0"/><circle cx="335" cy="80" r="2.2" fill="#efe3b0"/>
<g id="art-backyard-pines">${snowPine(34, ground - 2, 150, 76)}${snowPine(92, ground - 2, 108, 58)}${snowPine(318, ground - 2, 124, 64)}${snowPine(372, ground - 2, 170, 82)}</g>
<ellipse cx="60" cy="520" rx="74" ry="9" fill="#fff" opacity=".7"/><ellipse cx="344" cy="572" rx="70" ry="10" fill="#fff" opacity=".7"/><ellipse cx="330" cy="488" rx="44" ry="6" fill="#d6e2ee" opacity=".6"/>
${prints}
</g>`;
}

/** Snow falling over the yard. */
const backyardSnow = () => [0, 150, 300, 450].map((y, i) => flakes(BY - VIEW_W + i * 9, 3 * VIEW_W - i * 9, y, 48)).join('');
// Upstairs landing fixtures (local coordinates): the bedroom door's leaf and the stairwell opening down.
const BEDROOM_DOOR = { x0: 178, x1: 262, top: 242 };
const STAIRWELL = { x1: 150, top: 470 };
// The ceiling strip seen above the wall, and the attic hatch in it: `x0`–`x1` along its near edge, the pull-cord
// hanging from `cord` (clear of the stairs button at the top centre and the side arrow on the right).
const CEILING_H = 32;
const HATCH = { x0: 254, x1: 362, cord: 300, pull: 128 };
// The top of the flight down, bottom (nearest) step first; the top step sits flush with the landing floor.
const STEPS_DOWN = Array.from({ length: 6 }, (_, i) => {
  const k = 5 - i;
  const cx = 66 - k * 9;
  const w = 108 + k * 16;
  return { cx, w, top: STAIRWELL.top + 6 + k * 26, h: 26, xl: cx - w / 2, xr: cx + w / 2 };
});

function landing(wood) {
  const dark = tone(wood, 0.55);
  const railWood = '#8a5a36';
  const railDark = '#4e2d17';
  const trim = '#efe6d6';
  const { x0, x1, top } = BEDROOM_DOOR;
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="none" stroke="${dark}" stroke-width="1.4" opacity=".7"/>`;
  const pw = (x1 - x0 - 30) / 2;
  const balusters = Array.from({ length: 10 }, (_, i) => 8 + i * 14);
  const h = HATCH;
  const ceiling = `<rect width="400" height="${CEILING_H}" fill="#e9dfcc"/><rect y="${CEILING_H - 8}" width="400" height="8" fill="#000" opacity=".06"/>
<path d="M${h.x0 + 8} 3H${h.x1 - 8}L${h.x1} ${CEILING_H - 4}H${h.x0}Z" fill="${trim}" stroke="#d2c4a8" stroke-width="1"/>
<path d="M${h.x0 + 14} 6H${h.x1 - 14}L${h.x1 - 7} ${CEILING_H - 7}H${h.x0 + 7}Z" fill="#ddd0b6"/><path d="M${h.x0 + 18} 9H${h.x1 - 18}L${h.x1 - 12} ${CEILING_H - 10}H${h.x0 + 12}Z" fill="none" stroke="#c8b998" stroke-width="1"/>
<circle cx="${h.x0 + 18}" cy="${CEILING_H - 8}" r="1.6" fill="#a8841c"/><circle cx="${h.x1 - 18}" cy="${CEILING_H - 8}" r="1.6" fill="#a8841c"/>
<rect y="${CEILING_H}" width="400" height="5" fill="${trim}"/><rect y="${CEILING_H + 5}" width="400" height="3" fill="#d6c9b0"/><rect y="${CEILING_H + 8}" width="400" height="2" fill="#000" opacity=".15"/>
<g class="pullcord"><circle cx="${h.cord}" cy="${CEILING_H - 6}" r="2" fill="#c9a227"/><path d="M${h.cord} ${CEILING_H - 6}V${h.pull}" stroke="#f4efe6" stroke-width="1.4"/>
<rect x="${h.cord - 2}" y="${h.pull - 2}" width="4" height="4" rx="1" fill="#c9a227"/><rect x="${h.cord - 3.5}" y="${h.pull + 2}" width="7" height="16" rx="3.5" fill="${railWood}"/><rect x="${h.cord - 1.5}" y="${h.pull + 4}" width="2" height="12" rx="1" fill="#b07a4c"/></g>`;
  return `<ellipse cx="${LD + 200}" cy="320" rx="220" ry="250" fill="url(#warm)"/>
<g transform="translate(${LD} 0)">
${ceiling}
${LANDING_SHELVES.map((s) => `<rect x="${s.x0}" y="${s.y}" width="${s.x1 - s.x0}" height="6" rx="1.5" fill="#9a6a40"/><rect x="${s.x0}" y="${s.y}" width="${s.x1 - s.x0}" height="1.6" fill="#c08a56"/>
<path d="M${s.x0 + 14} ${s.y + 6}v10l10 -10Z M${s.x1 - 14} ${s.y + 6}v10l-10 -10Z" fill="#7a5130"/><rect x="${s.x0}" y="${s.y + 6}" width="${s.x1 - s.x0}" height="3" fill="#000" opacity=".12"/>`).join('')}
<rect x="${x0 - 10}" y="${top - 10}" width="${x1 - x0 + 20}" height="${470 - top + 10}" fill="${trim}"/><rect x="${x0 - 14}" y="${top - 16}" width="${x1 - x0 + 28}" height="8" rx="1.5" fill="${trim}"/>
<rect x="${x0 - 2}" y="${top - 2}" width="${x1 - x0 + 4}" height="${470 - top + 2}" fill="#000" opacity=".18"/>
<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${470 - top}" fill="${wood}"/>
${panel(x0 + 10, top + 12, pw, 84)}${panel(x0 + 20 + pw, top + 12, pw, 84)}${panel(x0 + 10, top + 110, pw, 98)}${panel(x0 + 20 + pw, top + 110, pw, 98)}
<rect x="${x1 - 14}" y="356" width="6" height="16" rx="2" fill="#a8841c"/><circle cx="${x1 - 11}" cy="364" r="4" fill="#d8b74a"/><circle cx="${x1 - 12}" cy="363" r="1.4" fill="#f6e3a1"/>
<rect x="${x0}" y="466" width="${x1 - x0}" height="4" fill="#ffd98a" opacity=".55"/>
<circle cx="360" cy="352" r="30" fill="#ffd98a" class="halo"/>
<rect x="358" y="366" width="4" height="22" fill="#c9a227"/><ellipse cx="360" cy="389" rx="9" ry="3.4" fill="#c9a227"/>
<path d="M350 342H370L376 366H344Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M344 366H376" stroke="#e8b931" stroke-width="2"/>
<rect x="290" y="392" width="100" height="7" rx="2" fill="${dark}"/><rect x="294" y="399" width="92" height="14" fill="${wood}" stroke="${dark}" stroke-width="1"/>
<path d="M298 413H306L303 470H300Z M374 413H382L380 470H377Z" fill="${dark}"/>
<path d="M0 ${STAIRWELL.top}H${STAIRWELL.x1}V620H0Z" fill="#2a1d15"/>
${stepsArt(STEPS_DOWN)}
<path d="M${STAIRWELL.x1} ${STAIRWELL.top}V620" stroke="#000" stroke-opacity=".35" stroke-width="3"/>
<rect x="0" y="${STAIRWELL.top - 3}" width="${STAIRWELL.x1 + 4}" height="5" fill="${railWood}"/>
<g stroke="${trim}" stroke-width="2.4" stroke-linecap="round">${balusters.map((x) => `<path d="M${x} 424V${STAIRWELL.top - 3}"/>`).join('')}</g>
<g fill="${trim}">${balusters.map((x) => `<ellipse cx="${x}" cy="452" rx="2.4" ry="3.4"/>`).join('')}</g>
<path d="M-4 420H${STAIRWELL.x1}" stroke="${railDark}" stroke-width="7" stroke-linecap="round"/><path d="M-4 418.4H${STAIRWELL.x1}" stroke="${railWood}" stroke-width="2" stroke-linecap="round"/>
<rect x="${STAIRWELL.x1 - 6}" y="422" width="12" height="44" fill="#6b4226"/><rect x="${STAIRWELL.x1}" y="422" width="6" height="44" fill="#000" opacity=".18"/>
<rect x="${STAIRWELL.x1 - 8}" y="462" width="16" height="10" fill="#5a3620"/><rect x="${STAIRWELL.x1 - 7.5}" y="410" width="15" height="6" rx="1.5" fill="#5a3620"/>
<circle cx="${STAIRWELL.x1}" cy="404" r="6.5" fill="#6b4226"/><circle cx="${STAIRWELL.x1 - 2}" cy="402" r="2" fill="#a26a42"/>
</g>`;
}

/** The attic's left section: a fringed floor lamp, a rocking chair with a knitted throw, a dresser with a tilting mirror. */
function atticLeft(fur) {
  const dk = tone(fur, 0.62);
  const lt = tone(fur, 1.25);
  const { rocker: r, dresser: d } = ATTIC;
  const fringe = Array.from({ length: 9 }, (_, i) => `M${22 + i * 6.5} 300v7`).join('');
  const lamp = `<circle cx="46" cy="300" r="34" fill="#ffd98a" class="halo"/>
<ellipse cx="46" cy="468" rx="18" ry="4" fill="#3a2a1e"/><rect x="44" y="300" width="4" height="168" fill="#8a6d1c"/><rect x="45" y="300" width="1.4" height="168" fill="#e6c66a"/>
<path d="M30 262H62L74 300H18Z" fill="#c8504a" stroke="#8f2d28" stroke-width="1.2" stroke-linejoin="round"/><path d="M34 266H44L36 296H24Z" fill="#fff" opacity=".14"/>
<path d="${fringe}" stroke="#e8b931" stroke-width="1.6" stroke-linecap="round"/><path d="M18 300H74" stroke="#e8b931" stroke-width="2.4"/>`;
  const x0 = r.x - 42;
  const x1 = r.x + 42;
  const spindles = [-21, -7, 7, 21].map((dx) => `M${r.x + dx} 312V${r.seat - 2}`).join('');
  const rocker = `<ellipse cx="${r.x}" cy="474" rx="62" ry="4" fill="#000" opacity=".22"/>
<path d="M${x0 - 20} 458Q${r.x} 482 ${x1 + 22} 452" fill="none" stroke="${dk}" stroke-width="6" stroke-linecap="round"/>
<path d="M${x0 + 6} ${r.seat + 8}L${x0 + 2} 466M${x1 - 6} ${r.seat + 8}L${x1 - 2} 466" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>
<path d="M${x0 + 6} 300V${r.seat}M${x1 - 6} 300V${r.seat}" stroke="${fur}" stroke-width="7" stroke-linecap="round"/>
<path d="${spindles}" stroke="${fur}" stroke-width="4" stroke-linecap="round"/>
<path d="M${x0 + 2} 304Q${r.x} 288 ${x1 - 2} 304V314Q${r.x} 300 ${x0 + 2} 314Z" fill="${fur}" stroke="${dk}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${x0 - 6} ${r.seat}H${x1 + 6}L${x1 + 2} ${r.seat + 10}H${x0 - 2}Z" fill="${lt}" stroke="${dk}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${x0 + 6} 362H${x0 - 10}Q${x0 - 16} 364 ${x0 - 12} ${r.seat}M${x1 - 6} 362H${x1 + 10}Q${x1 + 16} 364 ${x1 + 12} ${r.seat}" fill="none" stroke="${fur}" stroke-width="5" stroke-linecap="round"/>
<path d="M${r.x - 2} 298Q${x1 - 4} 290 ${x1 + 4} 304L${x1 + 10} 388Q${x1 - 8} 380 ${r.x + 18} 394Q${r.x + 6} 350 ${r.x - 2} 298Z" fill="#b3202e" stroke="#7a1520" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${r.x + 2} 318Q${x1 - 4} 310 ${x1 + 6} 322M${r.x + 8} 344Q${x1 - 2} 336 ${x1 + 8} 350M${r.x + 14} 370Q${x1} 362 ${x1 + 9} 374" fill="none" stroke="#fff3e2" stroke-width="3" stroke-dasharray="4 3"/>`;
  const cx = (d.x0 + d.x1) / 2;
  const drawers = [384, 410, 436].map((y) => `<rect x="${d.x0 + 12}" y="${y}" width="${d.x1 - d.x0 - 24}" height="22" rx="2" fill="${lt}" stroke="${dk}" stroke-width="1.2"/>
<circle cx="${cx - 30}" cy="${y + 11}" r="3" fill="#c9a227"/><circle cx="${cx + 30}" cy="${y + 11}" r="3" fill="#c9a227"/>`).join('');
  const dresser = `<ellipse cx="${cx}" cy="473" rx="80" ry="4" fill="#000" opacity=".22"/>
<path d="M${d.x0 + 10} 300V${d.top}M${d.x1 - 10} 300V${d.top}" stroke="${dk}" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="${cx}" cy="300" rx="48" ry="60" fill="${fur}" stroke="${dk}" stroke-width="1.4"/><ellipse cx="${cx}" cy="300" rx="42" ry="54" fill="#c9a227"/>
<ellipse cx="${cx}" cy="300" rx="39" ry="51" fill="url(#mirror-g)" stroke="#8a6d1c" stroke-width="1"/>
<path d="M${cx - 24} 286L${cx + 2} 254M${cx - 26} 312L${cx - 10} 294" stroke="#fff" stroke-width="3.4" opacity=".35" stroke-linecap="round"/>
<circle cx="${d.x0 + 10}" cy="302" r="4" fill="#c9a227"/><circle cx="${d.x1 - 10}" cy="302" r="4" fill="#c9a227"/>
<rect x="${d.x0 + 6}" y="462" width="10" height="9" fill="${dk}"/><rect x="${d.x1 - 16}" y="462" width="10" height="9" fill="${dk}"/>
<rect x="${d.x0 + 4}" y="${d.top + 8}" width="${d.x1 - d.x0 - 8}" height="${462 - d.top - 8}" fill="${fur}" stroke="${dk}" stroke-width="1.2"/>
<rect x="${d.x0}" y="${d.top}" width="${d.x1 - d.x0}" height="9" rx="2" fill="${lt}" stroke="${dk}" stroke-width="1.2"/>${drawers}`;
  // An old cameo portrait, hanging a little crooked.
  const cameo = `<g transform="translate(-110 0) rotate(-5 300 150)"><path d="M300 104L284 124M300 104L316 124" stroke="#2b2522" stroke-width="1.2"/><circle cx="300" cy="104" r="2" fill="#8a8f96"/>
<rect x="272" y="124" width="56" height="68" rx="4" fill="#8a6d1c"/><rect x="277" y="129" width="46" height="58" rx="2" fill="#c9a227"/>
<ellipse cx="300" cy="158" rx="18" ry="24" fill="#f3e6cc"/><path d="M296 176Q288 172 290 162Q288 150 296 144Q306 140 308 150Q314 152 308 158Q310 166 304 168V176Z" fill="#5a3a3a"/></g>`;
  return `${lamp}${cameo}${dresser}${rocker}`;
}

/** The attic's right section: an open shelf unit with a cobweb, ice skates hung on a nail, a rocking horse and a sled. */
function atticRight(fur) {
  const dk = tone(fur, 0.62);
  const lt = tone(fur, 1.25);
  const back = tone(fur, 0.42);
  const s = ATTIC.shelf;
  const w = s.x1 - s.x0;
  const shelves = s.shelves.map((y) => `<rect x="${s.x0 + 8}" y="${y}" width="${w - 16}" height="6" fill="${lt}"/><rect x="${s.x0 + 8}" y="${y + 6}" width="${w - 16}" height="3" fill="#000" opacity=".2"/>`).join('');
  const shelf = `<ellipse cx="${s.x0 + w / 2}" cy="473" rx="${w / 2 + 10}" ry="4" fill="#000" opacity=".22"/>
<rect x="${s.x0}" y="${s.top}" width="${w}" height="${470 - s.top}" fill="${back}"/>
<rect x="${s.x0}" y="${s.top}" width="8" height="${470 - s.top}" fill="${fur}"/><rect x="${s.x1 - 8}" y="${s.top}" width="8" height="${470 - s.top}" fill="${fur}"/>
<rect x="${s.x0 - 6}" y="${s.top - 8}" width="${w + 12}" height="10" rx="2" fill="${lt}" stroke="${dk}" stroke-width="1.2"/>${shelves}
<rect x="${s.x0 + 10}" y="${s.shelves.at(-1) + 12}" width="${w / 2 - 12}" height="${458 - s.shelves.at(-1) - 12}" rx="2" fill="${fur}" stroke="${dk}" stroke-width="1.2"/>
<rect x="${s.x0 + w / 2 + 2}" y="${s.shelves.at(-1) + 12}" width="${w / 2 - 12}" height="${458 - s.shelves.at(-1) - 12}" rx="2" fill="${fur}" stroke="${dk}" stroke-width="1.2"/>
<circle cx="${s.x0 + w / 2 - 7}" cy="420" r="2.6" fill="#c9a227"/><circle cx="${s.x0 + w / 2 + 7}" cy="420" r="2.6" fill="#c9a227"/>
<rect x="${s.x0}" y="458" width="${w}" height="12" fill="${dk}"/>
<path d="M${s.x0 + 8} ${s.top + 34}L${s.x0 + 40} ${s.top + 2}M${s.x0 + 8} ${s.top + 2}L${s.x0 + 34} ${s.top + 40}M${s.x0 + 8} ${s.top + 18}L${s.x0 + 44} ${s.top + 14}
M${s.x0 + 18} ${s.top + 2}Q${s.x0 + 20} ${s.top + 12} ${s.x0 + 8} ${s.top + 12}M${s.x0 + 30} ${s.top + 2}Q${s.x0 + 30} ${s.top + 24} ${s.x0 + 8} ${s.top + 24}" fill="none" stroke="#fff" stroke-width=".9" opacity=".5"/>`;
  const boot = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip} 1)"><path d="M-8 -26H6V-6Q14 -4 18 2V8H-8Z" fill="#f4efe6" stroke="#b9ad9a" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-4 -20H4M-4 -14H4" stroke="#b3202e" stroke-width="1.4"/><path d="M-10 13H20Q24 13 22 9" fill="none" stroke="#9aa5ae" stroke-width="2.6" stroke-linecap="round"/><path d="M-4 8V13M14 8V13" stroke="#9aa5ae" stroke-width="2"/></g>`;
  const skates = `<circle cx="1010" cy="150" r="2.4" fill="#8a8f96"/><path d="M1010 150L996 196M1010 150L1026 202" stroke="#b3202e" stroke-width="1.6"/>
${boot(994, 222, 1)}${boot(1028, 228, -1)}`;
  const hx = 1040;
  const horse = `<ellipse cx="${hx}" cy="474" rx="64" ry="4" fill="#000" opacity=".22"/>
<path d="M${hx - 62} 456Q${hx} 482 ${hx + 62} 456" fill="none" stroke="#8f1d2c" stroke-width="6" stroke-linecap="round"/>
<path d="M${hx - 26} 404L${hx - 40} 464M${hx - 14} 406L${hx - 16} 466M${hx + 16} 406L${hx + 18} 466M${hx + 28} 404L${hx + 42} 464" stroke="#e2d6c0" stroke-width="6" stroke-linecap="round"/>
<path d="M${hx - 38} 390Q${hx - 58} 400 ${hx - 54} 432" fill="none" stroke="#b3202e" stroke-width="6" stroke-linecap="round"/>
<path d="M${hx + 26} 392L${hx + 44} 350L${hx + 62} 346L${hx + 76} 362L${hx + 70} 370L${hx + 54} 364L${hx + 42} 404Z" fill="#f4efe6" stroke="#b9ad9a" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="${hx}" cy="396" rx="44" ry="16" fill="#f4efe6" stroke="#b9ad9a" stroke-width="1.2"/>
<circle cx="${hx - 20}" cy="392" r="4" fill="#d8cfc0"/><circle cx="${hx - 6}" cy="402" r="3" fill="#d8cfc0"/><circle cx="${hx + 14}" cy="394" r="3.6" fill="#d8cfc0"/>
<path d="M${hx + 44} 350L${hx + 28} 370L${hx + 34} 380L${hx + 22} 388" fill="none" stroke="#b3202e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M${hx + 58} 346L${hx + 56} 334L${hx + 64} 344Z" fill="#f4efe6" stroke="#b9ad9a" stroke-width="1"/><circle cx="${hx + 62}" cy="354" r="2" fill="#2b2522"/>
<path d="M${hx + 50} 360L${hx + 72} 366" stroke="#c9a227" stroke-width="1.6"/>
<path d="M${hx - 18} 382Q${hx} 374 ${hx + 18} 382L${hx + 14} 392Q${hx} 388 ${hx - 14} 392Z" fill="#b3202e"/><path d="M${hx} 386V410" stroke="#c9a227" stroke-width="1.4"/>`;
  // A wooden sled stood on its tail against the knee wall.
  const slats = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="-19" y="${i * 25}" width="38" height="22" rx="2" fill="#b3202e" stroke="#7a1520" stroke-width="1"/>`).join('');
  const sled = `<g transform="translate(1166 324) rotate(5)"><path d="M-6 -24Q0 -44 6 -24" fill="none" stroke="#e8b931" stroke-width="2.4"/>
<path d="M-13 146V-10Q-13 -26 -3 -24M13 146V-10Q13 -26 3 -24" fill="none" stroke="#9aa5ae" stroke-width="3.4" stroke-linecap="round"/>${slats}
<path d="M-12 6H12M-12 106H12" stroke="#fff3e2" stroke-width="2" opacity=".5"/></g>`;
  return `${shelf}${skates}${sled}${horse}`;
}

function attic(trunk) {
  const W = 3 * VIEW_W;
  const wood = '#7a5136';
  const dark = '#4e2d17';
  const trunkDark = tone(trunk, 0.7);
  const { trunk: t, boxes, hatch: h } = ATTIC;
  // Roof slopes from the room's top corners down to the knee walls at y 250.
  const slope = (side) => {
    const x = (v) => (side < 0 ? v : W - v);
    const planks = [1, 2, 3, 4].map((k) => `M${x(140 - k * 28)} 0L${x(0)} ${250 - k * 50}`).join('');
    return `<path d="M${x(0)} 0H${x(140)}L${x(0)} 250Z" fill="${wood}"/><path d="${planks}" stroke="${dark}" stroke-width="1.4" opacity=".6"/>
<path d="M${x(140)} 0L${x(0)} 250" stroke="${dark}" stroke-width="9"/><path d="M${x(140)} 0L${x(0)} 250" stroke="#a26a42" stroke-width="2" transform="translate(${side * -2} 0)"/>`;
  };
  const box = ({ x0, x1, top }, bottom, label) => `<rect x="${x0}" y="${top}" width="${x1 - x0}" height="${bottom - top}" fill="#c8915a" stroke="#9c6b3e" stroke-width="1"/>
<rect x="${x0}" y="${top}" width="${x1 - x0}" height="5" fill="#000" opacity=".1"/><rect x="${(x0 + x1) / 2 - 7}" y="${top}" width="14" height="${r1((bottom - top) * 0.45)}" fill="#e8d2a8" opacity=".85"/>
<rect x="${(x0 + x1) / 2 - 26}" y="${r1(top + (bottom - top) * 0.52)}" width="52" height="18" rx="2" fill="#fff6e4"/><text x="${(x0 + x1) / 2}" y="${r1(top + (bottom - top) * 0.52 + 13)}" text-anchor="middle" font-size="11" font-weight="800" fill="#8f1d2c">${label}</text>`;
  // King posts frame the middle section, braced up to the collar beam that runs the length of the attic.
  const post = (x, dir) => `<path d="M${x} 136L${x + dir * 56} 74" stroke="${wood}" stroke-width="9"/><path d="M${x} 136L${x + dir * 56} 74" stroke="${dark}" stroke-width="9" opacity=".25" transform="translate(0 3)"/>
<rect x="${x - 7}" y="74" width="14" height="396" fill="${wood}" stroke="${dark}" stroke-width="1.4"/><rect x="${x - 7}" y="74" width="3" height="396" fill="#a26a42"/>`;
  return `${[200, 600, 1000].map((cx) => `<ellipse cx="${AT0 + cx}" cy="320" rx="220" ry="250" fill="url(#warm)"/>`).join('')}
<g transform="translate(${AT0} 0)">
<clipPath id="attic-win-clip"><circle cx="600" cy="158" r="36"/></clipPath>
<g clip-path="url(#attic-win-clip)"><rect x="564" y="122" width="72" height="72" fill="url(#sky-g)"/>${starDots([[580, 140], [614, 134], [596, 152], [622, 160]])}<circle cx="584" cy="146" r="6" fill="#fdf3c8"/>
${flakes(564, 72, 118, 8)}<path d="M564 180Q586 170 604 176T636 172V194H564Z" fill="#eef4fb"/></g>
<circle cx="600" cy="158" r="38" fill="none" stroke="#efe3cc" stroke-width="6"/><path d="M600 120V196M562 158H638" stroke="#efe3cc" stroke-width="4"/>
${slope(-1)}${slope(1)}
${post(410, 1)}${post(790, -1)}
<rect x="96" y="60" width="${W - 192}" height="14" fill="${wood}" stroke="${dark}" stroke-width="1.4"/><rect x="96" y="60" width="${W - 192}" height="2.4" fill="#a26a42"/>
<path d="M672 74V128" stroke="#2b2522" stroke-width="1.4"/><rect x="668" y="126" width="8" height="7" rx="1" fill="#8a8f96"/>
<circle cx="672" cy="142" r="26" fill="#ffd98a" class="halo"/><circle cx="672" cy="141" r="8" fill="#fff3b0" stroke="#e6d28a" stroke-width="1"/>
${atticLeft(trunk)}${atticRight(trunk)}
<ellipse cx="${(t.x0 + t.x1) / 2}" cy="472" rx="64" ry="4" fill="#000" opacity=".25"/>
<rect x="${t.x0}" y="${t.top + 8}" width="${t.x1 - t.x0}" height="${470 - t.top - 8}" fill="${trunk}" stroke="${trunkDark}" stroke-width="1.4"/>
<path d="M${t.x0} ${t.top + 10}V${t.top}Q${(t.x0 + t.x1) / 2} ${t.top - 14} ${t.x1} ${t.top}V${t.top + 10}Z" fill="${tone(trunk, 1.14)}" stroke="${trunkDark}" stroke-width="1.4"/>
<path d="M${t.x0 + 16} ${t.top - 6}V470M${t.x1 - 16} ${t.top - 6}V470M${t.x0} ${t.top + 10}H${t.x1}" stroke="#c9a227" stroke-width="3.4"/>
<rect x="${(t.x0 + t.x1) / 2 - 7}" y="${t.top + 6}" width="14" height="14" rx="2" fill="#c9a227"/><circle cx="${(t.x0 + t.x1) / 2}" cy="${t.top + 14}" r="2" fill="${trunkDark}"/>
${box(boxes[0], 470, 'LIGHTS')}${box(boxes[1], boxes[0].top, 'XMAS')}
<path d="M${h.x0} ${h.top}H${h.x1}L${h.x1 + 6} ${h.bottom}H${h.x0 - 6}Z" fill="#2a1d15" stroke="${wood}" stroke-width="3" stroke-linejoin="round"/>
<path d="M580 ${h.bottom}L582 ${h.top - 24}M620 ${h.bottom}L618 ${h.top - 24}" stroke="#a0703f" stroke-width="5" stroke-linecap="round"/>
<path d="M581 ${h.top - 12}H619M581.5 ${h.top + 4}H618.5M580.6 ${h.top + 20}H619.4M580.3 ${h.top + 36}H619.7" stroke="#8a5a36" stroke-width="3.4"/>
</g>`;
}

// ---------- exits ----------

/**
 * Doorways drawn into the scenes (world coordinates [x0, y0, x1, y1]) that take you to `to` when tapped.
 * Add a doorway here for each room off the landing.
 */
const EXITS = [
  { to: 'stairs', areas: [[LD, STAIRWELL.top, LD + STAIRWELL.x1, VIEW_H]] },
  { to: 'bedroom', areas: [[LD + BEDROOM_DOOR.x0, BEDROOM_DOOR.top, LD + BEDROOM_DOOR.x1, 470]] },
  { to: 'attic', areas: [[LD + HATCH.x0 - 10, 0, LD + HATCH.x1 + 10, CEILING_H + 4], [LD + HATCH.cord - 10, CEILING_H, LD + HATCH.cord + 10, HATCH.pull + 22]] },
  { to: 'landing', areas: [[AT0 + ATTIC.hatch.x0 - 10, ATTIC.hatch.top - 30, AT0 + ATTIC.hatch.x1 + 10, ATTIC.hatch.bottom + 4]] },
];
const SCENE_NAME = Object.fromEntries(SCENES.map((s) => [s.id, s.name]));

function exitsMarkup() {
  return EXITS.map(({ to, areas }) =>
    `<g class="exit" data-room="${to}" role="button" tabindex="0" aria-label="Go to the ${SCENE_NAME[to].toLowerCase()}">${areas
      .map(([x0, y0, x1, y1]) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="transparent"/>`)
      .join('')}</g>`).join('');
}

const pathOfPts = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');

/** What stands in a scene's side sections (wings/), drawn in the scene's furniture `color` where it has one. */
function wingsArt(id, color) {
  const wing = WINGS[id];
  if (!wing) return '';
  const { x, mid } = SCENE[id];
  return `<g transform="translate(${x} 0)">${wing.left(color)}</g><g transform="translate(${mid + VIEW_W} 0)">${wing.right(color)}</g>`;
}

const ROOM_FURNITURE = { mantel: fireplace, kitchen, dining, powder: powderRoom, landing, bedroom, closet, booknook: bookNook, catroom: catRoom, attic };
/** Furniture artwork per scene, side sections included, drawn in the furniture color the room styling picks (into `art-<scene>`). */
export const FURNITURE_ART = Object.fromEntries(Object.entries(ROOM_FURNITURE).map(([id, art]) => [id, (color) => art(color) + wingsArt(id, color)]));

/**
 * The whole room artwork. Fixtures carry `art-*` ids so the house map can show them too; scenes with
 * recolorable furniture start empty and are filled by the room styling. Everything is clipped to the camera
 * window (`#cam-rect`), so a stage wider or taller than the room leaves an empty margin instead of showing
 * the neighbouring rooms.
 */
export function sceneMarkup() {
  return `<defs>
<radialGradient id="shine" cx=".32" cy=".28" r=".45"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="shade" cx=".4" cy=".35" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".22"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<radialGradient id="fire-glow"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<linearGradient id="firebox-g" x2="0" y2="1"><stop offset="0" stop-color="#140b09"/><stop offset="1" stop-color="#3a1c12"/></linearGradient>
<linearGradient id="tree-g" x1="0" x2="1"><stop offset="0" stop-color="#3aa25c"/><stop offset=".5" stop-color="#23783f"/><stop offset="1" stop-color="#165530"/></linearGradient>
<linearGradient id="wall-shade" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
<linearGradient id="floor-shade" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
<linearGradient id="mirror-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9e6ea"/><stop offset="1" stop-color="#8fa3ab"/></linearGradient>
<linearGradient id="sky-g" x2="0" y2="1"><stop offset="0" stop-color="#0b1d3a"/><stop offset="1" stop-color="#2a4478"/></linearGradient>
<linearGradient id="snow-g" x2="0" y2="1"><stop offset="0" stop-color="#cfdbe8"/><stop offset=".35" stop-color="#e6eef6"/><stop offset="1" stop-color="#f7fafd"/></linearGradient>
<clipPath id="win-clip"><rect x="24" y="46" width="92" height="128"/></clipPath>
<clipPath id="firebox-clip"><path d="M136 470 V378 Q136 352 162 352 H238 Q264 352 264 378 V470Z"/></clipPath>
${ITEM_DEFS}
<mask id="moon-m"><circle cx="92" cy="74" r="11" fill="#fff"/><circle cx="97" cy="70" r="10" fill="#000"/></mask>
${NIGHT_DEFS}
<clipPath id="cam-clip"><rect id="cam-rect" width="${VIEW_W}" height="${VIEW_H}"/></clipPath>
</defs>
<g clip-path="url(#cam-clip)">
<g id="room-wall"></g><g id="art-windows">${windowsArt()}</g><g id="room-floor"></g><g id="room-windows"></g><g id="room-rugs"></g><g id="room-art"></g>
<g id="art-tree">${tree()}</g><g id="art-mantel"></g><g id="art-stairs">${staircase()}</g><g id="art-kitchen"></g><g id="art-dining"></g><g id="art-photo">${photoCorner()}</g><g id="art-powder"></g><g id="art-landing"></g><g id="art-bedroom"></g><g id="art-closet"></g><g id="art-booknook"></g>${kidsRoom()}${craftRoom()}${study()}<g id="art-catroom"></g><g id="room-catname"></g>${kidsBath()}<g id="art-attic"></g>
<g id="art-porch">${porch()}</g><g id="room-porch"></g><g id="art-porch-snow">${porchSnow()}</g>
<g id="art-backyard">${backyard()}</g><g id="room-backyard"></g><g id="art-snowman" transform="translate(${SNOWMAN.x} ${SNOWMAN.y})">${SNOWMAN_ART}</g>
<g id="art-wings">${SCENES.filter((s) => !ROOM_FURNITURE[s.id]).map((s) => wingsArt(s.id)).join('')}</g><g id="art-backyard-snow">${backyardSnow()}</g>
<g id="room-chandeliers"></g><g id="exits">${exitsMarkup()}${SALON_SPOT}${NIGHT_SPOT}</g>
${LAYER_ORDER.map((k) => `<g id="l-${k}"></g>${k === 'floor' ? '<g id="l-cat"></g>' : ''}`).join('')}${CATROOM_NIGHT}<g id="l-sel"></g>
</g>`;
}
