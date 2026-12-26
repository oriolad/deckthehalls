import { createCat } from './cat.js';
import { CATEGORIES, ITEMS } from './catalog.js';
import { NAME_MAX, nameOf, normalizeCat } from './catlook.js';
import { COLORS, MULTI, RAINBOW, pathOf } from './items.js';
import { MAP_ASPECT, mapLabels, mapMarkup } from './map.js';
import { ROOM_PART, ROOM_PARTS, artMarkup, backyardMarkup, chandeliersMarkup, floorMarkup, furnitureMarkup, normalizeRoom, optionOf, optionPreview, partIcon, porchMarkup, rugsMarkup, wallMarkup, windowsMarkup } from './room.js';
import { createSalon } from './salon.js';
import { deleteGame, listGames, newGameId, randomName, readGame, writeGame } from './saves.js';
import {
  BED_DROP,
  BOOKCASES,
  DEFAULT_SPOT,
  LAYER_ORDER,
  PREVIEW_BOOKCASE,
  PREVIEW_BOOKCASE_ART,
  PREVIEW_GARLAND,
  PREVIEW_STAIRS_ART,
  PREVIEW_STEPS,
  PREVIEW_TABLE,
  ROLL_RISE,
  SCENES,
  STEPS,
  TABLE,
  VIEW_H,
  VIEW_W,
  constrain,
  garlandPoints,
  isOnFloor,
  nameSignMarkup,
  onRackDowel,
  randomSpot,
  sceneAt,
  sceneMarkup,
} from './scene.js';

const PER_BOX = 3;
const PAN_MS = 750;
const DOOR_SLIDE = 80; // how far the view drifts while fading through the front door
const SWIPE_PX = 60;
const TAPPABLE = 'button, [data-room], [data-salon], [data-nightlight]'; // buttons, the rooms drawn on the house map and the cat room's mirror and night light
const TAP_SLOP = 8; // px a press may wander and still count as a tap; beyond it, strips scroll instead
const PET_STROKE = 24; // px a finger strokes the cat for each heart
const FULL_MS = 2 * 60 * 1000; // after dinner the cat won't eat again for a while
const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
const IDS = Object.fromEntries(CATEGORIES.map((c) => [c.id, Object.keys(ITEMS).filter((id) => ITEMS[id].cat === c.id)]));
const SCENE = Object.fromEntries(SCENES.map((s) => [s.id, s]));
const TOTAL = Object.keys(ITEMS).length;
// Vertical grab offset when an item is pulled out of the tray, so the finger holds its middle.
const GRAB_OY = { presents: -25, figures: -25, stockings: 30, teatime: -18, pantry: -18, treats: -18, plants: -18, settings: -8, centerpieces: -20, feast: -14, photoprops: -40, vanity: -18, bathextras: -25, pajamas: 56, pillows: -14, bedtime: -14, wardrobe: 56, accessories: -14, closetdecor: -18, books: -20, shelfdecor: -18, bushes: -30, yard: -50, plushies: -22, crafts: -20, craftline: 32, desktop: -20, bathtoys: -20, snowplay: -24, catfurniture: -24, cattoys: -12 };
// Furniture that has moved down since a save was made: what stood on it (x, y: where it used to be) moves
// down with it. Layout 2 lowered the dining table, layout 3 the bedroom's bed and nightstands.
// Layout 4 put the upstairs landing where the bedroom was: older saves move the bedroom's items over with it.
// Layout 5 put the book nook where the front door's empty margin was: the front door's items move over too.
// Layout 6 put the kids' room, wrapping room and study upstairs where the front door and attic were, and layout 7
// the kids' bath after them: those two scenes' items move along with them. Layout 8 put the cat room where the
// kids' bath began: the kids' bath and every scene after it (front door, attic, snowman yard) moved one along.
// Layout 9 widened the mantel and the attic to three sections, each old room becoming the middle one: their items
// move into it, and every scene after the mantel moves along by the sections added.
// Layout 10 widened every other scene to three sections the same way: each scene's items move into its middle section.
// Each step moves items from one layout's coordinates to the next one's, so the positions here are where things were then.
const LAYOUT = 10;
const OLD_BEDROOM_X = 2800;
const LAYOUT4_BEDROOM_X = 3200;
const OLD_PORCH_X = 4400;
const LAYOUT5_X = { porch: 4800, attic: 5600 };
const LAYOUT6_X = { porch: 6000, attic: 6800 };
const LAYOUT7_X = { porch: 6400, attic: 7200 };
const LAYOUT7_KIDSBATH_X = 5600;
const LAYOUT8_X = { stairs: 800, attic: 7600, backyard: 8400 };
/** An item saved in layout 8, moved along with the mantel's and attic's widening. */
function fromLayout8(it) {
  if (it.x < SCENE.mantel.x) return it;
  if (it.x < LAYOUT8_X.stairs) return { ...it, x: it.x + VIEW_W }; // into the mantel's middle section
  if (it.x < LAYOUT8_X.attic) return { ...it, x: it.x + 2 * VIEW_W };
  if (it.x < LAYOUT8_X.backyard) return { ...it, x: it.x + 3 * VIEW_W }; // into the attic's middle section
  return { ...it, x: it.x + 4 * VIEW_W };
}
// Where each scene began in layout 9, and how many sections wide it was.
const LAYOUT9 = [['tree', 0], ['mantel', 400, 3], ['stairs', 1600], ['kitchen', 2000], ['dining', 2400], ['photo', 2800], ['powder', 3200], ['landing', 3600], ['bedroom', 4000], ['closet', 4400], ['booknook', 4800], ['kidsroom', 5200], ['craftroom', 5600], ['study', 6000], ['catroom', 6400], ['kidsbath', 6800], ['porch', 7600], ['attic', 8400, 3], ['backyard', 10000]];
/** An item saved in layout 9, moved with its scene into that scene's middle section. */
function fromLayout9(it) {
  const [id, x0, sections = 1] = LAYOUT9.findLast(([, start]) => it.x >= start);
  return { ...it, x: it.x - (sections > 1 ? x0 + VIEW_W : x0) + SCENE[id].mid };
}
/** An item placed in the front door or attic scene when they stood at `from`, moved along with its scene to `to`. */
function outerMoved(it, from, to) {
  const id = it.x >= from.attic ? 'attic' : it.x >= from.porch ? 'porch' : null;
  return id ? { ...it, x: it.x + to[id] - from[id] } : it;
}
const MOVES = [
  {
    layout: 2, scene: 'dining', dy: 60, cats: new Set(['settings', 'centerpieces', 'feast', 'figures']),
    x: [TABLE.frontL, TABLE.frontR], y: [TABLE.backY - 60, TABLE.frontY - 60],
  },
  { layout: 3, scene: 'bedroom', dy: BED_DROP, cats: new Set(['pillows', 'bedtime', 'figures']), x: [-Infinity, Infinity], y: [350, 446] },
];
const movedY = (it, layout) =>
  MOVES.reduce(
    (y, m) =>
      layout < m.layout && sceneAt(it.x) === m.scene && m.cats.has(ITEMS[it.type].cat) &&
      it.x >= m.x[0] && it.x <= m.x[1] && it.y >= m.y[0] && it.y <= m.y[1]
        ? y + m.dy
        : y,
    it.y,
  );
const KITCHEN_HINT = 'Tap to add · drag onto the counter, a shelf or the floor';
const DINING_HINT = 'Tap to add · drag onto the table, sideboard, hutch or floor';
const PHOTO_HINT = 'Tap to add · drag props around the set';
const POWDER_HINT = 'Tap to add · drag onto the vanity, a shelf or the floor';
const BEDROOM_HINT = 'Tap to add · drag onto the bed, a nightstand or the floor';
const LANDING_HINT = 'Tap to add · drag onto a shelf, the hall table or the floor';
const CLOSET_HINT = 'Tap to add · drag onto a shelf, the dresser or the floor';
const BOOKNOOK_HINT = 'Tap to add · drag onto a shelf, the side table or the floor';
const PORCH_HINT = 'Tap to add · drag onto the lawn or the doorstep';
const ATTIC_HINT = 'Tap to add · drag onto the trunk, the dresser, a shelf or the floor';
const KIDSROOM_HINT = 'Tap to add · drag onto a bunk, the toy shelf or the floor';
const CRAFTROOM_HINT = 'Tap to add · drag onto the worktable, the shelf, the paper rack or the floor';
const STUDY_HINT = 'Tap to add · drag onto the desk, a shelf or the floor';
const CATROOM_HINT = 'Tap to add · drag onto the cat tree, the vanity or the floor';
const KIDSBATH_HINT = 'Tap to add · drag onto the tub, the sink, a shelf or the floor';
// Item kinds drawn over fixed scene geometry (in the room and in tray previews).
const KIND_GEOMETRY = {
  runner: { world: STEPS, preview: PREVIEW_STEPS, previewArt: PREVIEW_STAIRS_ART },
  table: { world: TABLE, preview: PREVIEW_TABLE, previewArt: '' },
  bookcase: { world: BOOKCASES, preview: PREVIEW_BOOKCASE, previewArt: PREVIEW_BOOKCASE_ART },
};
const HINTS = {
  toppers: 'Tap a topper to crown your tree',
  runners: 'Tap a runner to roll it down the stairs',
  newel: 'Tap to top the newel post',
  'stairs.mgarlands': 'Tap to add · drag down to deepen the swags',
  'kitchen.mgarlands': 'Tap to add · drag to drape it higher or lower',
  'kitchen.figures': KITCHEN_HINT,
  teatime: KITCHEN_HINT,
  pantry: KITCHEN_HINT,
  treats: KITCHEN_HINT,
  plants: KITCHEN_HINT,
  tablecloths: 'Tap a tablecloth to dress the table',
  chandelier: 'Tap to hang it from the chandelier',
  settings: DINING_HINT,
  centerpieces: DINING_HINT,
  feast: DINING_HINT,
  'dining.figures': DINING_HINT,
  backdrops: 'Tap a backdrop to hang it',
  studiolights: 'Tap to string lights over the backdrop',
  photoprops: PHOTO_HINT,
  'photo.figures': PHOTO_HINT,
  'photo.presents': PHOTO_HINT,
  booth: 'Tap to add · drag it anywhere to strike a pose',
  mirrortrims: 'Tap to dress up the mirror',
  towels: 'Tap a towel to hang it on the bar',
  lidcovers: 'Tap a cover to cozy up the lid',
  vanity: POWDER_HINT,
  bathextras: POWDER_HINT,
  'powder.figures': POWDER_HINT,
  bedding: 'Tap a duvet to make the bed',
  pajamas: 'Tap to add · drag along a peg rail to hang them',
  pillows: BEDROOM_HINT,
  bedtime: BEDROOM_HINT,
  headboard: 'Tap to dress the headboard',
  'bedroom.figures': BEDROOM_HINT,
  'landing.figures': LANDING_HINT,
  books: BOOKNOOK_HINT,
  shelfdecor: BOOKNOOK_HINT,
  throws: 'Tap a throw to cozy up the armchair',
  shelftrims: 'Tap to trim the bookcases',
  'booknook.figures': BOOKNOOK_HINT,
  outfits: 'Tap an outfit to try it on the dress form',
  wraps: 'Tap to drape it over the outfit',
  hats: 'Tap to top off the dress form',
  wardrobe: 'Tap to add · drag along the rod to hang it',
  accessories: CLOSET_HINT,
  closetdecor: CLOSET_HINT,
  'closet.figures': CLOSET_HINT,
  'attic.figures': ATTIC_HINT,
  plushies: KIDSROOM_HINT,
  bunkbedding: 'Tap a quilt to make up the bunk beds',
  toytrains: 'Tap a train to set it round the track',
  'kidsroom.figures': KIDSROOM_HINT,
  paperrolls: 'Tap to load the paper rack',
  crafts: CRAFTROOM_HINT,
  craftline: 'Tap to add · drag along the line to peg it up',
  'craftroom.figures': CRAFTROOM_HINT,
  desktop: STUDY_HINT,
  corkboard: 'Tap to pin it up on the corkboard',
  chaircovers: 'Tap a cover to dress up the desk chair',
  'study.figures': STUDY_HINT,
  catfurniture: 'Tap to add · drag it anywhere on the floor',
  cattoys: CATROOM_HINT,
  'catroom.figures': CATROOM_HINT,
  bubblebath: 'Tap a bubble bath to fill the tub',
  bathtoys: KIDSBATH_HINT,
  bathtowels: 'Tap a towel to hang it on the peg',
  'kidsbath.figures': KIDSBATH_HINT,
  'closet.mgarlands': 'Tap to add · drag to drape it higher or lower',
  roofline: 'Tap to string lights along the roof',
  doordecor: 'Tap to dress the front door',
  doormats: 'Tap a mat to roll it out on the doorstep',
  bushes: PORCH_HINT,
  yard: PORCH_HINT,
  snowhats: 'Tap a hat to top off the snowman',
  snowscarves: 'Tap a scarf to keep the snowman cozy',
  snownoses: 'Tap a nose to put it on the snowman',
  snoweyes: 'Tap to give the snowman a face',
  snowarms: 'Tap to give the snowman arms',
  snowbuttons: 'Tap to button up the snowman',
  snowplay: 'Tap to add · drag around the snowy yard',
  'powder.mgarlands': 'Tap to add · drag to drape it higher or lower',
  presents: 'Tap to add · or drag up onto the floor',
  stockings: 'Tap to add · or drag up to hang it',
  figures: 'Tap to add · drag onto a shelf, a step or the floor',
  accents: 'Tap to add · drag anywhere, even the floor',
};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const BOX_ICON = `<svg class="box-ico" viewBox="0 0 40 34" aria-hidden="true"><rect x="5" y="12" width="30" height="20" rx="2" fill="#a8723f"/>
<rect x="3" y="7" width="34" height="8" rx="2" fill="#f0c48e"/><rect x="17" y="7" width="6" height="25" fill="#fff6e4" opacity=".75"/>
<path d="M13 4 L20 7 L27 4" stroke="#fff6e4" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;

const $ = (sel) => document.querySelector(sel);
const svg = $('#scene');
svg.innerHTML = sceneMarkup();
const layers = Object.fromEntries([...LAYER_ORDER, 'sel'].map((k) => [k, $(`#l-${k}`)]));
const panel = $('#panel');
const tabsEl = $('#tabs');
const trayEl = $('#tray');
const hintEl = $('#tray-hint');
const browseEl = $('#browse');
const editEl = $('#edit');
const toastEl = $('#toast');
const modal = $('#unbox');
const boxBtn = $('#box');
const revealEl = $('#reveal');
const prevBtn = $('#nav-prev');
const nextBtn = $('#nav-next');
const secPrevBtn = $('#sec-prev');
const secNextBtn = $('#sec-next');
const upBtn = $('#nav-up');
const downBtn = $('#nav-down');
const roomEls = { wall: $('#room-wall'), floor: $('#room-floor'), windows: $('#room-windows'), rugs: $('#room-rugs'), art: $('#room-art'), chandeliers: $('#room-chandeliers'), porch: $('#room-porch'), backyard: $('#room-backyard') };
const roomUI = $('#roomui');
const modePlay = $('#mode-play');
const modePaint = $('#mode-paint');
const heartsEl = $('#hearts');
const catBar = $('#cat-bar');

const state = load(null);
let gameId = null; // the open saved game; nothing is saved until one is picked from the start menu
const ui = {
  tabs: { tree: 'ornaments', mantel: 'stockings', stairs: 'runners', kitchen: 'teatime', dining: 'tablecloths', photo: 'backdrops', powder: 'mirrortrims', landing: 'figures', bedroom: 'bedding', closet: 'outfits', booknook: 'books', kidsroom: 'plushies', craftroom: 'paperrolls', study: 'desktop', catroom: 'catfurniture', kidsbath: 'bubblebath', porch: 'doordecor', backyard: 'snowhats', attic: 'figures' },
  selected: null,
  drag: null,
  pending: null,
  swipe: null,
  unbox: null,
  panning: false,
  roomOpen: false,
  roomTab: 'wall',
  roomMode: 'color', // which of the style's two colors the swatches edit
  petting: null, // a finger stroking the cat
  section: 0, // which section of a room several sections wide is on screen in portrait
};

// ---------- persistence ----------

/** Game state from a save, or a fresh game when the save is missing or unusable. */
function load(saved) {
  const name = typeof saved?.name === 'string' ? saved.name : '';
  const fresh = { name, unlocked: [], items: [], nextUid: 1, tips: {}, scene: 'tree', room: normalizeRoom(), layout: LAYOUT, cat: normalizeCat() };
  if (!saved || !Array.isArray(saved.items) || !Array.isArray(saved.unlocked)) return fresh;
  const layout = saved.layout ?? 1;
  return {
    name,
    unlocked: saved.unlocked.filter((id) => ITEMS[id]),
    // Re-fit saved positions so items follow furniture that has moved since they were placed.
    items: saved.items
      .filter((it) => ITEMS[it.type])
      .map((it) => (layout < 4 && it.x >= OLD_BEDROOM_X ? { ...it, x: it.x + LAYOUT4_BEDROOM_X - OLD_BEDROOM_X } : it))
      .map((it) => (layout < 5 && it.x >= OLD_PORCH_X ? { ...it, x: it.x + LAYOUT5_X.porch - OLD_PORCH_X } : it))
      .map((it) => (layout < 6 ? outerMoved(it, LAYOUT5_X, LAYOUT6_X) : it))
      .map((it) => (layout < 7 ? outerMoved(it, LAYOUT6_X, LAYOUT7_X) : it))
      .map((it) => (layout < 8 && it.x >= LAYOUT7_KIDSBATH_X ? { ...it, x: it.x + VIEW_W } : it))
      .map((it) => (layout < 9 ? fromLayout8(it) : it))
      .map((it) => (layout < 10 ? fromLayout9(it) : it))
      .map((it) => {
        const cat = ITEMS[it.type].cat;
        if (CAT[cat].kind === 'garland') return it;
        return { ...it, ...constrain(cat, it.x, movedY(it, layout), sceneAt(it.x)) };
      }),
    nextUid: saved.nextUid ?? 1,
    tips: saved.tips ?? {},
    scene: SCENE[saved.scene] ? saved.scene : 'tree',
    room: normalizeRoom(saved.room),
    layout: LAYOUT,
    cat: normalizeCat(saved.cat),
  };
}

function save() {
  if (!gameId) return;
  state.played = Date.now();
  writeGame(gameId, state);
}

// ---------- taps ----------

// Left mouse button, finger contact and pen tip all report button 0.
const isPrimary = (e) => e.button === 0;

// Buttons react to a custom `tap` instead of `click`. Chrome can drop the click it synthesizes for a
// touch that lands right after a fling-like gesture (such as pulling an item out of the tray), and
// drag gestures can end in stray clicks. A press and release on the same button without moving
// past TAP_SLOP is a tap; keyboard activation (click with detail 0) still works.
let press = null;
window.addEventListener(
  'pointerdown',
  (e) => {
    const btn = isPrimary(e) && e.target.closest(TAPPABLE);
    press = btn ? { pid: e.pointerId, x: e.clientX, y: e.clientY, btn } : null;
  },
  true,
);
window.addEventListener(
  'pointerup',
  (e) => {
    const p = press;
    press = null;
    if (!p || p.pid !== e.pointerId || Math.hypot(e.clientX - p.x, e.clientY - p.y) >= TAP_SLOP) return;
    if (document.elementFromPoint(e.clientX, e.clientY)?.closest(TAPPABLE) !== p.btn) return;
    p.btn.dispatchEvent(new Event('tap', { bubbles: true }));
  },
  true,
);
window.addEventListener('pointercancel', () => (press = null), true);
window.addEventListener('click', (e) => e.detail === 0 && e.target.closest('button')?.dispatchEvent(new Event('tap', { bubbles: true })));

// ---------- helpers ----------

const catOf = (it) => ITEMS[it.type].cat;
const layerAt = (cat, y, scene) => (isOnFloor(cat, y, scene) ? 'floor' : (CAT[cat].layer ?? cat));
const layerOfItem = (it) => layerAt(catOf(it), it.y, sceneAt(it.x));
/** How far an item is drawn above its spot: things standing on the paper rack sit on the rolls when paper is loaded. */
const liftOf = (it) => (onRackDowel(it.x, it.y) && layerOfItem(it) === 'floor' && state.items.some((p) => catOf(p) === 'paperrolls') ? ROLL_RISE : 0);
const isGarland = (cat) => CAT[cat].kind === 'garland';
const isSlot = (cat) => !!CAT[cat].slot;
const byUid = (uid) => state.items.find((it) => it.uid === uid);
const elFor = (uid) => svg.querySelector(`.item[data-uid="${uid}"]`);
const isUnlocked = (id) => state.unlocked.includes(id);
const lockedIn = (cat) => IDS[cat].filter((id) => !isUnlocked(id));
const sceneCats = () => CATEGORIES.filter((c) => c.scenes.includes(state.scene));

function toSvgPoint(e) {
  return new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
}

// Below the room in portrait, beside it in landscape.
function overPanel(e) {
  const r = panel.getBoundingClientRect();
  return e.clientX >= r.left && e.clientY >= r.top;
}

let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

function preview(id, backed = true) {
  const def = ITEMS[id];
  const geo = KIND_GEOMETRY[CAT[def.cat].kind];
  if (geo) return geo.previewArt + def.draw(def.color, def.accent, geo.preview);
  return (backed ? (CAT[def.cat].previewArt ?? '') : '') + def.draw(def.color, def.accent, PREVIEW_GARLAND);
}

// ---------- camera ----------

// Landscape shows a whole room, however many sections wide; portrait shows one section of it at a time.
const landscape = matchMedia('(orientation: landscape)');
const sectionCount = (id) => SCENE[id].sections ?? 1;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** The stretch of the house on screen in a scene (world x and width). */
function viewOf(id, section = ui.section) {
  const s = SCENE[id];
  return landscape.matches ? { x: s.x, w: s.w } : { x: s.x + section * VIEW_W, w: VIEW_W };
}
const viewSpan = (v) => [v.x, v.x + v.w];

const camRect = $('#cam-rect');
let camX = 0;
let camW = VIEW_W;
const setCam = (x, y = 0, w = camW) => {
  camX = x;
  camW = w;
  svg.setAttribute('viewBox', `${x} ${y} ${w} ${VIEW_H}`);
  camRect.setAttribute('x', x);
  camRect.setAttribute('y', y);
  camRect.setAttribute('width', w);
};
/** Put the camera on the current view. */
function fitCam() {
  const v = viewOf(state.scene);
  setCam(v.x, 0, v.w);
}

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Move the camera to view `to`. Changing floors `climb`s: the room slides away vertically and the other floor's
 * room slides in. Going through the front `door` fades the room out sliding on and the other in.
 */
function glide(to, { climb = 0, door = false } = {}, done) {
  const from = { x: camX, w: camW };
  // Trips across the house (from the map) take a little longer than a step next door.
  const dur = reducedMotion.matches ? 0 : climb || door ? PAN_MS * 1.3 : PAN_MS * Math.min(2, Math.sqrt(Math.abs(to.x - from.x) / VIEW_W));
  const t0 = performance.now();
  ui.panning = true;
  const step = (now) => {
    const t = dur ? Math.min(1, (now - t0) / dur) : 1;
    if (climb) {
      const p = ease(t) * 2;
      if (p < 1) setCam(from.x, -climb * VIEW_H * p, from.w);
      else setCam(to.x, climb * VIEW_H * (2 - p), to.w);
    } else if (door) {
      const p = ease(t) * 2;
      const slide = Math.sign(to.x - from.x) * DOOR_SLIDE;
      svg.style.opacity = Math.abs(1 - p);
      if (p < 1) setCam(from.x + slide * p, 0, from.w);
      else setCam(to.x - slide * (2 - p), 0, to.w);
    } else {
      const e = ease(t);
      setCam(from.x + (to.x - from.x) * e, 0, from.w + (to.w - from.w) * e);
    }
    if (t < 1) return requestAnimationFrame(step);
    svg.style.opacity = '';
    ui.panning = false;
    fitCam(); // the phone may have turned on the way
    done?.();
  };
  requestAnimationFrame(step);
}

/** Go to another room, arriving in `section` of it (in portrait). */
function panTo(sceneId, section = SCENE[sceneId].enter ?? 0) {
  if (sceneId === state.scene || ui.panning) return;
  ui.selected = null;
  state.scene = sceneId;
  ui.section = section;
  save();
  renderPanel();
  renderSelection();
  renderNav();
  renderCatBar();
  const to = viewOf(sceneId);
  kitty.follow(sceneId, viewSpan(to));
  const climb = (SCENE[sceneId].floor ?? 0) - (sceneAtFloor(camX) ?? 0);
  // Going in or out the front door steps through it, and the snowman yard is round the side of the house: the
  // scene fades out sliding on, the other fades in.
  const door = !climb && (SCENE[sceneId].outdoor || SCENE[sceneAt(camX)].outdoor);
  glide(to, { climb, door }, () => {
    if (sceneId === 'catroom' && !state.tips.catroom) {
      state.tips.catroom = true;
      save();
      toast(`${nameOf(state.cat)}'s room! Tap the cat tree, or the mirror to groom`);
    } else if (!sceneCats().some((c) => IDS[c.id].some(isUnlocked))) {
      toast(`Your ${SCENE[sceneId].name.toLowerCase()} decorations are boxed up. Tap a box to unpack!`);
    }
  });
}

/** Slide to another section of the current room. */
function showSection(section) {
  if (ui.panning) return;
  if (ui.selected) select(null);
  ui.section = section;
  renderNav();
  const to = viewOf(state.scene);
  kitty.look(viewSpan(to));
  glide(to);
}

const sceneAtFloor = (x) => SCENE[sceneAt(x)].floor;

/** The next section along the room in portrait, where one shows at a time (undefined past its ends, and in landscape). */
function sectionStep(dir) {
  const section = ui.section + dir;
  return !landscape.matches && section >= 0 && section < sectionCount(state.scene) ? section : undefined;
}

/** The next room along the current floor. */
function neighbour(dir) {
  const here = SCENE[state.scene];
  const floor = SCENES.filter((s) => s.floor === here.floor);
  return floor[floor.indexOf(here) + dir];
}

/** The labelled side arrows go straight to the next room from any section, arriving in its nearest section. */
function goRoom(dir) {
  const to = neighbour(dir);
  if (to) panTo(to.id, dir > 0 ? 0 : sectionCount(to.id) - 1);
}

/** Swipes and arrow keys walk: along the room's sections, then on into the next room. */
function panBy(dir) {
  const section = sectionStep(dir);
  if (section === undefined) goRoom(dir);
  else showSection(section);
}

/**
 * The rooms a floor up and a floor down from the current one (ids, or undefined): a room is reached `via` the one below
 * it. In portrait the way up or down is only at hand in the main section, where the stairs or hatch are.
 */
function floorLinks() {
  const here = SCENE[state.scene];
  if (!landscape.matches && ui.section !== (here.enter ?? 0)) return {};
  return { up: SCENES.find((s) => s.via === here.id)?.id, down: here.via };
}

function renderNav() {
  for (const [btn, secBtn, dir] of [[prevBtn, secPrevBtn, -1], [nextBtn, secNextBtn, 1]]) {
    const to = neighbour(dir);
    btn.hidden = !to;
    if (to) btn.querySelector('span').textContent = to.name;
    secBtn.hidden = sectionStep(dir) === undefined;
  }
  const { up, down } = floorLinks();
  upBtn.hidden = !up;
  downBtn.hidden = !down;
  if (up) upBtn.querySelector('span').textContent = `Upstairs · ${SCENE[up].name}`;
  if (down) downBtn.querySelector('span').textContent = `Downstairs · ${SCENE[down].name}`;
}

prevBtn.addEventListener('tap', () => goRoom(-1));
nextBtn.addEventListener('tap', () => goRoom(1));
secPrevBtn.addEventListener('tap', () => showSection(ui.section - 1));
secNextBtn.addEventListener('tap', () => showSection(ui.section + 1));
upBtn.addEventListener('tap', () => panTo(floorLinks().up));
downBtn.addEventListener('tap', () => panTo(floorLinks().down));
// Doorways in the scenes lead to other rooms; the cat room's mirror opens the grooming corner and its night light
// puts the cat to bed.
svg.addEventListener('tap', (e) => {
  const exit = e.target.closest('.exit');
  if (exit) panTo(exit.dataset.room);
  else if (e.target.closest('[data-salon]')) openSalon();
  else if (e.target.closest('[data-nightlight]')) toggleNight();
});
// Turning the phone swaps between one section and the whole room.
landscape.addEventListener('change', () => {
  if (!ui.panning) fitCam(); // a glide under way lands on the new view itself
  kitty.look(viewSpan(viewOf(state.scene)));
  renderNav();
  renderPanel();
});

// ---------- scene ----------

function itemInner(it) {
  const cat = catOf(it);
  const def = ITEMS[it.type];
  if (isGarland(cat)) {
    const pts = garlandPoints(cat, it.x, it.y);
    return `<g class="art">${def.draw(it.color, it.accent, pts)}</g><path d="${pathOf(pts)}" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round"/>`;
  }
  const geo = KIND_GEOMETRY[CAT[cat].kind];
  if (geo) return `<g class="art">${def.draw(it.color, it.accent, geo.world)}</g>${def.hit(geo.world)}`;
  return `<g class="art">${def.draw(it.color, it.accent)}</g>${def.hit}`;
}

function itemTransform(it) {
  const cat = catOf(it);
  if (CAT[cat].kind) return ''; // garlands, runners, tablecloths and bookcase trims are drawn in world coordinates
  const tf = `translate(${Math.round(it.x * 10) / 10} ${Math.round((it.y - liftOf(it)) * 10) / 10})`;
  return CAT[cat].scale ? `${tf} scale(${CAT[cat].scale})` : tf;
}

function itemMarkup(it) {
  const tf = itemTransform(it);
  return `<g class="item" data-uid="${it.uid}"${tf ? ` transform="${tf}"` : ''}>${itemInner(it)}</g>`;
}

function renderScene() {
  const groups = Object.fromEntries(LAYER_ORDER.map((k) => [k, []]));
  for (const it of state.items) groups[layerOfItem(it)].push(it);
  groups.floor.sort((a, b) => a.y - b.y);
  for (const key of LAYER_ORDER) layers[key].innerHTML = groups[key].map(itemMarkup).join('');
  renderSelection();
}

/** Position-only update while dragging (garlands re-drape; items stepping on/off the floor change layer). */
function movedItem(it) {
  const el = elFor(it.uid);
  const layer = layers[layerOfItem(it)];
  if (el.parentNode !== layer) layer.appendChild(el);
  if (isGarland(catOf(it))) el.innerHTML = itemInner(it);
  else el.setAttribute('transform', itemTransform(it));
  renderSelection();
}

function repaintItem(it) {
  elFor(it.uid).innerHTML = itemInner(it);
  renderSelection();
}

function renderSelection() {
  const it = ui.selected && byUid(ui.selected);
  if (!it) {
    layers.sel.innerHTML = '';
    return;
  }
  const el = elFor(it.uid);
  const b = el.getBBox();
  const tf = el.getAttribute('transform');
  layers.sel.innerHTML = `<rect class="sel" x="${b.x - 3}" y="${b.y - 3}" width="${b.width + 6}" height="${b.height + 6}" rx="10"${tf ? ` transform="${tf}"` : ''}/>`;
}

function popIn(it) {
  elFor(it.uid)?.classList.add('new');
}

// ---------- item lifecycle ----------

function createItem(type, x, y) {
  const def = ITEMS[type];
  const it = { uid: state.nextUid++, type, color: def.color, ...(def.accent ? { accent: def.accent } : {}), ...constrain(def.cat, x, y, state.scene) };
  state.items.push(it);
  renderScene();
  return it;
}

function autoPosition(cat) {
  const here = state.items.filter((it) => sceneAt(it.x) === state.scene);
  const preferred = DEFAULT_SPOT[state.scene]?.[cat];
  if (preferred && !here.some((it) => catOf(it) === cat)) return preferred;
  let best;
  let bestScore = -1;
  let anywhere;
  for (let k = 0; k < 40; k++) {
    const c = randomSpot(cat, state.scene, [camX, camX + camW]);
    anywhere ??= c;
    if (c.x < camX || c.x > camX + camW) continue; // new things land where you can see them
    const same = here.filter((it) => layerOfItem(it) === layerAt(cat, c.y, state.scene));
    const score = same.length ? Math.min(...same.map((s) => Math.hypot(s.x - c.x, s.y - c.y))) : Math.random();
    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }
  return best ?? anywhere;
}

function addFromTray(type) {
  const def = ITEMS[type];
  let it;
  if (isSlot(def.cat)) {
    // One per scene at a fixed spot: the new choice replaces the old one.
    const old = state.items.find((i) => catOf(i) === def.cat && sceneAt(i.x) === state.scene);
    if (old) state.items.splice(state.items.indexOf(old), 1);
    if (old?.uid === ui.selected) ui.selected = null;
    const spot = constrain(def.cat, 0, 0, state.scene);
    it = createItem(type, spot.x, spot.y);
    toast(old ? `${def.name} swapped in` : `${def.name} ${CAT[def.cat].slotVerb}`);
  } else {
    const pos = autoPosition(def.cat);
    it = createItem(type, pos.x, pos.y);
    if (!state.tips.recolor) {
      state.tips.recolor = true;
      toast('Tip: tap anything you placed to change its color');
    }
  }
  popIn(it);
  save();
  bringIntoView(it);
}

/** Things that can only go somewhere out of view (the mantel's stockings, seen from a side section) take the view there. */
function bringIntoView(it) {
  if (it.x >= camX && it.x <= camX + camW) return;
  showSection(clamp(Math.floor((it.x - SCENE[state.scene].x) / VIEW_W), 0, sectionCount(state.scene) - 1));
}

function removeItem(uid) {
  state.items.splice(state.items.indexOf(byUid(uid)), 1);
  if (ui.selected === uid) ui.selected = null;
  renderScene();
  renderPanel();
  save();
}

function copySelected() {
  const src = byUid(ui.selected);
  const cat = catOf(src);
  const it = { ...src, uid: state.nextUid++, ...constrain(cat, src.x + 24, src.y + (isGarland(cat) ? 44 : 8), state.scene) };
  state.items.push(it);
  renderScene();
  popIn(it);
  select(it.uid);
  save();
}

function select(uid) {
  ui.selected = uid;
  if (uid) ui.roomOpen = false; // touching a decoration switches back to editing it
  renderPanel();
  renderSelection();
}

// ---------- room styling ----------

// Furniture color last drawn per scene: redrawing unchanged furniture would restart its flames and glows.
const furnitureDrawn = {};

function renderRoom() {
  roomEls.wall.innerHTML = wallMarkup(state.room.wall);
  for (const [scene, v] of Object.entries(state.room.furniture)) {
    if (furnitureDrawn[scene] === v.color) continue;
    $(`#art-${scene}`).innerHTML = furnitureMarkup(scene, v);
    furnitureDrawn[scene] = v.color;
  }
  roomEls.floor.innerHTML = floorMarkup(state.room.floor);
  roomEls.rugs.innerHTML = rugsMarkup(state.room.rug);
  roomEls.art.innerHTML = artMarkup(state.room.art);
  roomEls.windows.innerHTML = windowsMarkup(state.room.curtains, state.room.windowDecor);
  roomEls.chandeliers.innerHTML = chandeliersMarkup(state.room.chandelier);
  roomEls.porch.innerHTML = porchMarkup(state.room.door, state.room.siding);
  roomEls.backyard.innerHTML = backyardMarkup(state.room.fence);
}

const roomPartsHere = () => ROOM_PARTS.filter((p) => !p.scenes || p.scenes.includes(state.scene));
const roomValue = (part) => (part.perScene ? state.room[part.id][state.scene] : state.room[part.id]);

function renderRoomPanel() {
  const parts = roomPartsHere();
  if (!parts.some((p) => p.id === ui.roomTab)) ui.roomTab = parts[0].id;
  const part = ROOM_PART[ui.roomTab];
  const v = roomValue(part);
  const opt = optionOf(part, v);
  const hasAccent = opt.accent !== false;
  if (!hasAccent) ui.roomMode = 'color';
  $('#room-tabs').innerHTML = parts
    .map(
      (p) => `<button class="rtab${p.id === part.id ? ' on' : ''}" data-rtab="${p.id}" aria-pressed="${p.id === part.id}">
<svg class="rtab-ico" viewBox="0 0 32 32" aria-hidden="true">${partIcon(p, roomValue(p))}</svg><span>${p.name}</span></button>`,
    )
    .join('');
  const tray = $('#room-tray');
  tray.hidden = part.options.length < 2; // nothing to pick between
  tray.innerHTML = tray.hidden
    ? ''
    : part.options
        .map((o) => `<button class="rtile${o.id === v.style ? ' on' : ''}" data-style="${o.id}" aria-pressed="${o.id === v.style}"><svg viewBox="${part.view}">${optionPreview(part, o, v)}</svg><span>${o.name}</span></button>`)
        .join('');
  const mode = $('#room-mode');
  mode.hidden = !hasAccent;
  $('#room-accent-btn').textContent = opt.accentName ?? part.accentName;
  for (const b of mode.children) b.classList.toggle('on', b.dataset.mode === ui.roomMode);
  $('#room-sw').innerHTML =
    opt.id === 'none'
      ? `<p class="room-none">Pick a style to give the ${part.name.toLowerCase()} some color</p>`
      : swatches(ui.roomMode === 'accent' ? v.accent : v.color, part.multi && ui.roomMode === 'color', part.palette);
}

function setRoomOpen(open) {
  ui.roomOpen = open;
  if (open) ui.selected = null;
  renderPanel();
  renderSelection();
}

modePlay.addEventListener('tap', () => setRoomOpen(false));
modePaint.addEventListener('tap', () => setRoomOpen(true));
roomUI.addEventListener('tap', (e) => {
  const tab = e.target.closest('[data-rtab]');
  const style = e.target.closest('[data-style]');
  const mode = e.target.closest('[data-mode]');
  const sw = e.target.closest('[data-color]');
  if (tab) {
    ui.roomTab = tab.dataset.rtab;
    ui.roomMode = 'color';
  } else if (mode) {
    ui.roomMode = mode.dataset.mode;
  } else if (style || sw) {
    const v = roomValue(ROOM_PART[ui.roomTab]);
    if (style) v.style = style.dataset.style;
    else v[ui.roomMode] = sw.dataset.color;
    renderRoom();
    save();
  } else return;
  const scroll = $('#room-tray').scrollLeft;
  renderRoomPanel();
  $('#room-tray').scrollLeft = scroll;
});

// ---------- panel ----------

function swatches(current, withMulti, palette = COLORS) {
  const opts = palette.map((c) => ({ value: c.hex, name: c.name }));
  if (withMulti) opts.unshift({ value: MULTI, name: 'Multicolor' });
  return opts
    .map(
      ({ value, name }) =>
        `<button class="sw${value === current ? ' on' : ''}" data-color="${value}" aria-label="${name}" style="background:${
          value === MULTI ? `conic-gradient(${RAINBOW.join(',')},${RAINBOW[0]})` : value
        }"></button>`,
    )
    .join('');
}

function renderPanel() {
  const progress = $('#progress');
  progress.textContent = `★ ${state.unlocked.length}/${TOTAL}`;
  progress.setAttribute('aria-label', `${state.unlocked.length} of ${TOTAL} decorations found`);
  const it = ui.selected && byUid(ui.selected);
  roomUI.hidden = !ui.roomOpen;
  document.body.classList.toggle('painting', ui.roomOpen);
  modePlay.setAttribute('aria-pressed', String(!ui.roomOpen));
  modePaint.setAttribute('aria-pressed', String(ui.roomOpen));
  browseEl.hidden = !!it || ui.roomOpen;
  editEl.hidden = !it || ui.roomOpen;
  if (ui.roomOpen) return renderRoomPanel();
  if (it) {
    const def = ITEMS[it.type];
    $('#edit-name').textContent = def.name;
    $('#sw-color').innerHTML = swatches(it.color, def.multi);
    $('#accent-row').hidden = !def.accent;
    if (def.accent) {
      $('#accent-label').textContent = def.accentName ?? 'Ribbon';
      $('#sw-accent').innerHTML = swatches(it.accent, false);
    }
    $('#copy').hidden = isSlot(def.cat);
    return;
  }

  const tab = ui.tabs[state.scene];
  tabsEl.innerHTML = sceneCats()
    .map((c) => {
      const got = IDS[c.id].filter(isUnlocked).length;
      const on = c.id === tab;
      return `<button class="tab${on ? ' on' : ''}" role="tab" aria-selected="${on}" data-tab="${c.id}">
<svg class="tab-ico${c.iconView ? ' crop' : ''}" viewBox="${c.iconView ?? c.view}" aria-hidden="true">${preview(c.icon, false)}</svg><span>${c.short}</span><small>${got}/${IDS[c.id].length}</small></button>`;
    })
    .join('');

  const cat = CAT[tab];
  const owned = IDS[cat.id].filter(isUnlocked);
  const locked = IDS[cat.id].length - owned.length;
  let html = '';
  if (locked) {
    html += `<button class="tile box-tile${owned.length ? '' : ' pulse'}" data-unbox="${cat.id}">
${BOX_ICON}<b>Unbox</b><small>${locked} inside</small></button>`;
  }
  html += owned
    .map((id) => `<button class="tile" data-type="${id}" aria-label="${ITEMS[id].name}"><svg viewBox="${cat.view}">${preview(id)}</svg><span>${ITEMS[id].name}</span></button>`)
    .join('');
  if (!owned.length) html += `<p class="tray-empty">Your ${cat.name.toLowerCase()} are still boxed up. Tap the box to unpack them!</p>`;
  trayEl.innerHTML = html;
  const fallback = `Tap to add · or drag up onto the ${SCENE[state.scene].name.toLowerCase()}`;
  const hint = HINTS[`${state.scene}.${cat.id}`] ?? HINTS[cat.id] ?? fallback;
  // The tray sits beside the room in landscape: things are pulled out sideways, not up.
  hintEl.textContent = owned.length ? (landscape.matches ? hint.replace('drag up', 'drag') : hint) : '';
}

tabsEl.addEventListener('tap', (e) => {
  const tab = e.target.closest('[data-tab]');
  if (!tab) return;
  ui.tabs[state.scene] = tab.dataset.tab;
  renderPanel();
  trayEl.scrollTo(0, 0);
});

trayEl.addEventListener('tap', (e) => {
  const box = e.target.closest('[data-unbox]');
  if (box) return openUnbox(box.dataset.unbox);
  const tile = e.target.closest('[data-type]');
  if (tile) addFromTray(tile.dataset.type);
});

editEl.addEventListener('tap', (e) => {
  const sw = e.target.closest('[data-color]');
  if (!sw) return;
  const it = byUid(ui.selected);
  if (sw.parentElement.id === 'sw-accent') it.accent = sw.dataset.color;
  else it.color = sw.dataset.color;
  for (const b of sw.parentElement.children) b.classList.toggle('on', b === sw);
  repaintItem(it);
  save();
});
$('#done').addEventListener('tap', () => select(null));
$('#remove').addEventListener('tap', () => removeItem(ui.selected));
$('#copy').addEventListener('tap', copySelected);
$('#clear').addEventListener('tap', () => {
  const here = state.items.filter((it) => sceneAt(it.x) === state.scene);
  if (!here.length || !confirm(`Take every decoration off the ${SCENE[state.scene].name.toLowerCase()}?`)) return;
  state.items = state.items.filter((it) => !here.includes(it));
  ui.selected = null;
  renderScene();
  renderPanel();
  save();
});

// ---------- dragging & swiping ----------

function beginDrag(it, pid, ox, oy) {
  ui.drag = { uid: it.uid, pid, ox, oy };
  document.body.classList.add('dragging');
  // Keep receiving the pointer even if a mouse leaves the window mid-drag.
  svg.setPointerCapture(pid);
}

/**
 * Touch scrolls the strips natively; give the mouse drag-to-scroll and, on strips that scroll sideways, a vertical
 * wheel. A strip scrolls sideways in portrait and down in landscape, where the tray wraps into a grid.
 */
function mouseScrollable(el) {
  let s = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || !isPrimary(e)) return;
    const axis = el.scrollWidth > el.clientWidth ? 'x' : el.scrollHeight > el.clientHeight ? 'y' : null;
    s = axis && { pid: e.pointerId, axis, x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, moved: false };
  });
  el.addEventListener('pointermove', (e) => {
    if (!s || s.pid !== e.pointerId || ui.drag) return;
    const d = s.axis === 'x' ? e.clientX - s.x : e.clientY - s.y;
    if (!s.moved) {
      if (Math.abs(d) < TAP_SLOP) return;
      s.moved = true;
      ui.pending = null; // a scroll is not a pull out of the tray
      el.setPointerCapture(e.pointerId);
    }
    if (s.axis === 'x') el.scrollLeft = s.left - d;
    else el.scrollTop = s.top - d;
  });
  const end = (e) => {
    if (s?.pid === e.pointerId) s = null;
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener(
    'wheel',
    (e) => {
      if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    },
    { passive: false },
  );
}
for (const el of [trayEl, $('#sw-color'), $('#sw-accent'), $('#room-tray'), $('#room-sw')]) mouseScrollable(el);

svg.addEventListener('pointerdown', (e) => {
  if (ui.drag || ui.panning || !isPrimary(e)) return;
  if (e.target.closest('.cat')) {
    if (ui.selected) select(null);
    ui.petting = { pid: e.pointerId, x: e.clientX, y: e.clientY };
    petCat();
    return;
  }
  const el = e.target.closest('.item');
  if (!el) {
    ui.swipe = { pid: e.pointerId, x: e.clientX, y: e.clientY };
    if (ui.selected) select(null);
    return;
  }
  const it = byUid(Number(el.dataset.uid));
  // Last touched sits on top (floor items are depth-sorted by y instead).
  state.items.push(state.items.splice(state.items.indexOf(it), 1)[0]);
  if (layerOfItem(it) !== 'floor') el.parentNode.appendChild(el);
  select(it.uid);
  if (isSlot(catOf(it))) return;
  const p = toSvgPoint(e);
  beginDrag(it, e.pointerId, p.x - it.x, p.y - it.y);
});

trayEl.addEventListener('pointerdown', (e) => {
  const tile = e.target.closest('[data-type]');
  if (!tile || ui.panning || !isPrimary(e) || isSlot(ITEMS[tile.dataset.type].cat)) return;
  ui.pending = { type: tile.dataset.type, pid: e.pointerId, x: e.clientX, y: e.clientY };
});

window.addEventListener('pointermove', (e) => {
  const pet = ui.petting;
  if (pet?.pid === e.pointerId && Math.hypot(e.clientX - pet.x, e.clientY - pet.y) >= PET_STROKE) {
    pet.x = e.clientX;
    pet.y = e.clientY;
    if (document.elementFromPoint(e.clientX, e.clientY)?.closest('.cat')) petCat();
  }
  const pend = ui.pending;
  if (pend && pend.pid === e.pointerId) {
    const dx = e.clientX - pend.x;
    const dy = e.clientY - pend.y;
    // Toward the room: up out of the tray below it in portrait, left out of the tray beside it in landscape.
    const out = landscape.matches ? -dx : -dy;
    if (out > 12 && out > Math.abs(landscape.matches ? dy : dx)) {
      // Pulled a tile out: spawn the item under the finger and keep dragging it.
      ui.pending = null;
      const p = toSvgPoint(e);
      const oy = GRAB_OY[ITEMS[pend.type].cat] ?? 0;
      const it = createItem(pend.type, p.x, p.y - oy);
      popIn(it);
      if (it.x >= camX && it.x <= camX + camW) beginDrag(it, e.pointerId, 0, oy);
      else {
        save();
        bringIntoView(it);
      }
    }
  }
  const d = ui.drag;
  if (!d || d.pid !== e.pointerId) return;
  const it = byUid(d.uid);
  const p = toSvgPoint(e);
  panel.classList.toggle('trash-hot', overPanel(e));
  // Things stay in view: in portrait, a room several sections wide keeps them in the section on screen, and a move
  // that would snap them somewhere out of it (onto the mantel shelf, from a side section) doesn't happen.
  const to = constrain(catOf(it), clamp(p.x - d.ox, camX, camX + camW), p.y - d.oy, state.scene);
  if (to.x < camX || to.x > camX + camW) return;
  Object.assign(it, to);
  movedItem(it);
});

function endPointer(e) {
  if (ui.pending?.pid === e.pointerId) ui.pending = null;
  if (ui.petting?.pid === e.pointerId) ui.petting = null;
  const sw = ui.swipe;
  if (sw?.pid === e.pointerId) {
    ui.swipe = null;
    const dx = e.clientX - sw.x;
    const dy = e.clientY - sw.y;
    if (e.type === 'pointerup' && Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) panBy(dx < 0 ? 1 : -1);
    // A tap on the room calls the cat over, or up onto its cat tree (unless it went through a doorway, to the
    // mirror or on the night light).
    else if (e.type === 'pointerup' && !ui.panning && !salon.open && !e.target.closest?.('[data-nightlight]') && Math.hypot(dx, dy) < TAP_SLOP) {
      const p = toSvgPoint(e);
      kitty.comeTo(p.x, p.y);
    }
  }
  const d = ui.drag;
  if (!d || d.pid !== e.pointerId) return;
  ui.drag = null;
  document.body.classList.remove('dragging');
  panel.classList.remove('trash-hot');
  if (e.type === 'pointerup' && overPanel(e)) {
    removeItem(d.uid);
    return;
  }
  if (layerOfItem(byUid(d.uid)) === 'floor') renderScene(); // re-sort floor depth
  save();
}
window.addEventListener('pointerup', endPointer);
window.addEventListener('pointercancel', endPointer);

// ---------- the cat ----------

function addHeart() {
  state.cat.hearts++;
  renderHearts(true);
  save();
}

const kitty = createCat($('#l-cat'), {
  look: state.cat,
  onHeart: addHeart,
  onAte(kind) {
    if (kind === 'food') {
      state.cat.fedAt = Date.now();
      toast(`${nameOf(state.cat)} cleaned the bowl. Yum!`);
    }
  },
  onPlayed() {
    toast(`${nameOf(state.cat)} loves the yarn!`);
  },
  onWake() {
    state.cat.asleep = false;
    renderNight();
    save();
    toast(`Good morning, ${nameOf(state.cat)}!`);
  },
});

/** The cat room's night light: puts the cat to bed, or wakes it up again. */
function toggleNight() {
  if (ui.panning || ui.drag) return;
  if (state.cat.asleep) return kitty.wake();
  if (ui.selected) select(null);
  state.cat.asleep = true;
  renderNight();
  save();
  kitty.sleep();
  toast(`Goodnight, ${nameOf(state.cat)}!`);
}

/** With the cat asleep, the cat room is dark but for the night light. */
function renderNight() {
  svg.classList.toggle('catnight', state.cat.asleep);
}

const salon = createSalon($('#salon'), {
  getCat: () => state.cat,
  swatches,
  scrollable: mouseScrollable,
  onLook() {
    kitty.setLook(state.cat);
    save();
  },
  onName() {
    renderCatName();
    renderHearts(false);
    save();
  },
  onStroke: addHeart,
});

/** The grooming corner: the cat hops up on the vanity while you pick what to do. */
function openSalon(tab) {
  if (ui.panning || ui.drag) return;
  if (ui.selected) select(null);
  kitty.groom();
  salon.show(tab);
}

$('#salon-x').addEventListener('tap', () => salon.hide());

/** The cat's name, strung across the cat room wall. */
function renderCatName() {
  $('#room-catname').innerHTML = nameSignMarkup(nameOf(state.cat), NAME_MAX);
}

function renderHearts(bump) {
  heartsEl.textContent = `♥ ${state.cat.hearts}`;
  heartsEl.setAttribute('aria-label', `${state.cat.hearts} heart${state.cat.hearts === 1 ? '' : 's'} from ${nameOf(state.cat)}`);
  if (!bump) return;
  heartsEl.classList.remove('bump');
  void heartsEl.offsetWidth; // restart the bump animation
  heartsEl.classList.add('bump');
}

// Treats and food are kept in the kitchen; the yarn and grooming things in the cat room.
function renderCatBar() {
  let any = false;
  for (const b of catBar.children) {
    b.hidden = b.dataset.scene !== state.scene;
    any ||= !b.hidden;
  }
  catBar.hidden = !any;
}

function petCat() {
  kitty.pet();
  if (state.tips.cat) return;
  state.tips.cat = true;
  save();
  toast(`${nameOf(state.cat)} loves pets! ${state.scene === 'kitchen' ? 'Try a treat or some food too' : 'Treats and food are in the kitchen'}`);
}

$('#cat-treat').addEventListener('tap', () => {
  if (!kitty.giveTreat()) toast(`${nameOf(state.cat)} is still munching…`);
});
$('#cat-food').addEventListener('tap', () => {
  if (Date.now() - state.cat.fedAt < FULL_MS) toast(`${nameOf(state.cat)} is full! Maybe just a treat?`);
  else if (!kitty.serveFood()) toast(`${nameOf(state.cat)} is still munching…`);
});
$('#cat-play').addEventListener('tap', () => {
  if (!kitty.tossYarn()) toast(`${nameOf(state.cat)} is still munching…`);
});
$('#cat-groom').addEventListener('tap', () => openSalon());

// ---------- unboxing ----------

function openUnbox(catId) {
  const cat = CAT[catId];
  ui.unbox = { cat: catId, stage: 'closed' };
  $('#unbox-title').textContent = `${cat.name} box`;
  $('#unbox-sub').textContent = 'Tap the box to open it!';
  const label = $('#box-label');
  label.textContent = cat.name.toUpperCase();
  // Long names are squeezed to fit the label sticker.
  if (cat.name.length > 9) label.setAttribute('textLength', '76');
  else label.removeAttribute('textLength');
  label.setAttribute('lengthAdjust', 'spacingAndGlyphs');
  boxBtn.style.setProperty('--tape', cat.tape);
  boxBtn.className = 'box';
  boxBtn.hidden = false;
  revealEl.innerHTML = '';
  $('#unbox-actions').hidden = true;
  modal.hidden = false;
}

function closeUnbox() {
  modal.hidden = true;
  ui.unbox = null;
}

function burst() {
  const card = $('.modal-card');
  const b = boxBtn.getBoundingClientRect();
  const c = card.getBoundingClientRect();
  const top = b.top - c.top + b.height * 0.4;
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('i');
    const a = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 90;
    s.className = 'spark';
    s.style.cssText = `top:${top}px;--dx:${Math.cos(a) * dist}px;--dy:${Math.sin(a) * dist - 30}px;--r:${Math.random() * 540}deg;--c:${RAINBOW[i % RAINBOW.length]}`;
    card.append(s);
    setTimeout(() => s.remove(), 1000);
  }
}

boxBtn.addEventListener('tap', () => {
  const u = ui.unbox;
  if (!u || u.stage !== 'closed') return;
  u.stage = 'opening';
  boxBtn.classList.add('shake');
  navigator.vibrate?.(30);
  setTimeout(() => {
    boxBtn.classList.add('open');
    burst();
    navigator.vibrate?.([20, 40, 20]);
  }, 600);
  setTimeout(() => reveal(u), 1050);
});

function reveal(u) {
  if (ui.unbox !== u) return; // closed mid-animation
  const cat = CAT[u.cat];
  const picks = lockedIn(u.cat)
    .map((id) => [Math.random(), id])
    .sort((a, b) => a[0] - b[0])
    .slice(0, PER_BOX)
    .map(([, id]) => id);
  state.unlocked.push(...picks);
  save();
  u.stage = 'opened';
  boxBtn.hidden = true;
  $('#unbox-sub').textContent = `You found ${picks.length} new ${picks.length === 1 ? 'treasure' : cat.name.toLowerCase()}!`;
  revealEl.innerHTML = picks
    .map(
      (id, i) => `<div class="card" style="--i:${i}"><span class="new">NEW</span>
<svg viewBox="${cat.view}">${preview(id)}</svg><b>${ITEMS[id].name}</b></div>`,
    )
    .join('');
  $('#unbox-again').hidden = !lockedIn(u.cat).length;
  $('#unbox-actions').hidden = false;
  ui.tabs[state.scene] = u.cat;
  renderPanel();
}

// ---------- house map ----------

const mapModal = $('#map');
const mapView = $('#map-view');
mapView.style.setProperty('--aspect', MAP_ASPECT);

function openMap() {
  if (ui.panning || ui.drag) return;
  if (ui.selected) select(null);
  const items = state.items.map((it) => ({ ...it, y: it.y - liftOf(it), scene: sceneAt(it.x), cat: catOf(it), layer: layerOfItem(it) }));
  const counts = {};
  for (const it of items) counts[it.scene] = (counts[it.scene] ?? 0) + 1;
  mapView.innerHTML = `<div class="map-house">${mapMarkup(state.room, items, itemInner, state.scene)}${mapLabels(state.scene, counts)}</div>`;
  mapModal.hidden = false;
  // The house is wider than a phone: start with the room you're in in the middle.
  mapView.scrollLeft = mapView.querySelector('.map-label.on').offsetLeft - mapView.clientWidth / 2;
}

function closeMap() {
  mapModal.hidden = true;
  mapView.replaceChildren(); // its animated copies of the scene need not keep running
}

$('#map-btn').addEventListener('tap', openMap);
$('#map-x').addEventListener('tap', closeMap);
mapView.addEventListener('tap', (e) => {
  const room = e.target.closest('[data-room]');
  if (!room) return;
  closeMap();
  panTo(room.dataset.room);
});

// ---------- photos ----------

const PHOTO_SCALE = 3; // output pixels per scene unit
const PHOTO_PAD = 36;
const PHOTO_CAPTION = 150;
const SVG_NS = 'http://www.w3.org/2000/svg';
// The page stylesheet doesn't travel with the exported SVG: keep glows soft and let the snow fall.
const PHOTO_CSS = `.glow{opacity:.4}.halo{opacity:.28}.flake{animation:fall linear infinite}
@keyframes fall{from{transform:translate(0,-10px)}to{transform:translate(6px,150px)}}`;
const photoModal = $('#photo');
const photoImg = $('#photo-img');
let photo = null; // { blob, url, name }

/** The visible part of the scene as a standalone SVG document (no selection ring or pop-in effects). */
function snapshotSVG() {
  const clone = svg.cloneNode(true);
  clone.setAttribute('xmlns', SVG_NS);
  clone.setAttribute('viewBox', `${camX} 0 ${camW} ${VIEW_H}`);
  clone.setAttribute('width', camW * PHOTO_SCALE);
  clone.setAttribute('height', VIEW_H * PHOTO_SCALE);
  clone.querySelector('#l-sel').replaceChildren();
  clone.querySelector('#exits').remove();
  for (const el of clone.querySelectorAll('.heart-fx')) el.remove();
  for (const el of clone.querySelectorAll('.new')) el.classList.remove('new');
  const style = document.createElementNS(SVG_NS, 'style');
  style.textContent = PHOTO_CSS;
  clone.prepend(style);
  return new XMLSerializer().serializeToString(clone);
}

async function takePhoto() {
  const flash = $('#flash');
  flash.classList.remove('on');
  void flash.offsetWidth; // restart the flash animation
  flash.classList.add('on');

  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(snapshotSVG())}`;
  await img.decode();
  const w = camW * PHOTO_SCALE;
  const h = VIEW_H * PHOTO_SCALE;
  const canvas = document.createElement('canvas');
  canvas.width = w + PHOTO_PAD * 2;
  canvas.height = h + PHOTO_PAD + PHOTO_CAPTION;
  const g = canvas.getContext('2d');
  g.fillStyle = '#fff8ec';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.drawImage(img, PHOTO_PAD, PHOTO_PAD, w, h);
  const now = new Date();
  const font = 'ui-rounded, "SF Pro Rounded", system-ui, sans-serif';
  g.textAlign = 'center';
  g.fillStyle = '#3b2a1e';
  g.font = `800 56px ${font}`;
  g.fillText('Deck the Halls', canvas.width / 2, h + PHOTO_PAD + 72);
  g.fillStyle = '#8a7462';
  g.font = `600 32px ${font}`;
  g.fillText(`${SCENE[state.scene].name} · ${now.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}`, canvas.width / 2, h + PHOTO_PAD + 120);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  const pad2 = (n) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}-${pad2(now.getHours())}${pad2(now.getMinutes())}`;
  showPhoto(blob, `deck-the-halls-${state.scene}-${stamp}.png`);
}

function showPhoto(blob, name) {
  closePhoto();
  photo = { blob, name, url: URL.createObjectURL(blob) };
  photoImg.src = photo.url;
  const file = new File([blob], name, { type: 'image/png' });
  $('#photo-share').hidden = !navigator.canShare?.({ files: [file] });
  photoModal.hidden = false;
}

function closePhoto() {
  photoModal.hidden = true;
  if (!photo) return;
  URL.revokeObjectURL(photo.url);
  photo = null;
}

$('#snap').addEventListener('tap', () => {
  if (ui.panning || !modal.hidden || !photoModal.hidden) return;
  takePhoto();
});
$('#photo-save').addEventListener('tap', () => {
  const a = document.createElement('a');
  a.href = photo.url;
  a.download = photo.name;
  a.click();
  toast('Picture saved');
});
$('#photo-share').addEventListener('tap', async () => {
  try {
    await navigator.share({ files: [new File([photo.blob], photo.name, { type: 'image/png' })], title: 'Deck the Halls' });
  } catch (err) {
    if (err.name !== 'AbortError') toast('Sharing didn’t work — try Save instead');
  }
});
$('#photo-x').addEventListener('tap', closePhoto);

$('#unbox-again').addEventListener('tap', () => openUnbox(ui.unbox.cat));
$('#unbox-close').addEventListener('tap', closeUnbox);
$('#unbox-x').addEventListener('tap', closeUnbox);

// ---------- start menu ----------

const startEl = $('#start');
const startHome = $('#start-home');
const startNew = $('#start-new');
const startSettings = $('#start-settings');
const settingsBtn = $('#settings-btn');
const savedList = $('#saved-list');
const manageList = $('#manage-list');
const nameInput = $('#game-name');
const diceBtn = $('#dice');
const finePointer = matchMedia('(pointer: fine)');
const PIPS = {
  1: [[12, 12]],
  2: [[7.5, 7.5], [16.5, 16.5]],
  3: [[7.5, 7.5], [12, 12], [16.5, 16.5]],
  4: [[7.5, 7.5], [16.5, 7.5], [7.5, 16.5], [16.5, 16.5]],
  5: [[7.5, 7.5], [16.5, 7.5], [12, 12], [7.5, 16.5], [16.5, 16.5]],
  6: [[7.5, 7], [16.5, 7], [7.5, 12], [16.5, 12], [7.5, 17], [16.5, 17]],
};
const HOUSE_ICON = `<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M4 17 20 4l16 13" fill="none" stroke="#fff8ec" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8 15v18h24V15L20 6Z" fill="var(--wall)"/><rect x="16.5" y="22" width="7" height="11" rx="1" fill="#fff8ec" opacity=".85"/>
<path d="M8 15 20 6l12 9" fill="none" stroke="#d62839" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="13.5" r="2.2" fill="#e8b931"/></svg>`;
const TRASH_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const DAY = 864e5;

function playedWhen(t) {
  if (!t) return '';
  const days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / DAY);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

/** Swap the house on screen for another game's (or a blank one when `id` is null), in `section` of its room if given. */
function enterGame(id, saved, section) {
  gameId = id;
  Object.assign(state, load(saved));
  ui.selected = null;
  ui.roomOpen = false;
  ui.section = section >= 0 && section < sectionCount(state.scene) ? section : (SCENE[state.scene].enter ?? 0);
  fitCam();
  renderRoom();
  renderScene();
  renderPanel();
  renderNav();
  renderHearts(false);
  renderCatBar();
  renderCatName();
  renderNight();
  kitty.setLook(state.cat);
  kitty.enter(state.scene, viewSpan(viewOf(state.scene)), state.cat.asleep);
}

const saveName = (data) => esc(typeof data.name === 'string' && data.name ? data.name : 'My House');

/** A saved game's house, name and progress, as shown in the start menu and the settings. */
function saveFace(id, data) {
  const found = Array.isArray(data.unlocked) ? data.unlocked.filter((t) => ITEMS[t]).length : 0;
  const when = playedWhen(data.played);
  const now = id === gameId ? '<em>Playing now</em>' : '';
  return `<span class="save-house" style="--wall:${normalizeRoom(data.room).wall.tree.color}">${HOUSE_ICON}</span>
<span class="save-text"><b>${saveName(data)}</b><small>★ ${found}/${TOTAL}${when ? ` · ${when}` : ''}${now}</small></span>`;
}

function renderSaved() {
  const games = listGames();
  $('#saved-head').hidden = !games.length;
  savedList.innerHTML = games.map(({ id, data }) => `<li><button class="save-open" data-open="${esc(id)}">${saveFace(id, data)}</button></li>`).join('');
}

/** The settings' saved games tab: every game with a button to delete it. */
function renderManage() {
  const games = listGames();
  $('#manage-hint').hidden = !games.length;
  $('#manage-empty').hidden = !!games.length;
  manageList.innerHTML = games
    .map(({ id, data }) => `<li><span class="save-open">${saveFace(id, data)}</span>
<button class="save-del" data-del="${esc(id)}" aria-label="Delete ${saveName(data)}">${TRASH_ICON}</button></li>`)
    .join('');
}

/** Show one page of the start menu: 'home' (new game and saved games), 'new' (name the house) or 'settings'. */
function showStartView(view) {
  startHome.hidden = view !== 'home';
  startNew.hidden = view !== 'new';
  startSettings.hidden = view !== 'settings';
  settingsBtn.hidden = view !== 'home';
  if (view === 'home') renderSaved();
  else if (view === 'settings') renderManage();
  else {
    nameInput.value = '';
    // Only bring up a keyboard for people who have one; on touch screens the dice may be all they need.
    if (finePointer.matches) nameInput.focus();
  }
}

function openStart() {
  if (ui.panning || ui.drag) return;
  if (ui.selected) select(null);
  showStartView('home');
  startEl.hidden = false;
}

function closeStart() {
  nameInput.blur();
  startEl.hidden = true;
}

function startPlaying(id, saved) {
  enterGame(id, saved);
  save();
  closeStart();
  if (!state.unlocked.length) setTimeout(() => toast('Your decorations are boxed up. Tap a box to unpack!'), 500);
}

function rollDice() {
  const taken = listGames().map((g) => g.data.name);
  nameInput.value = randomName([...taken, nameInput.value]);
  const face = 1 + Math.floor(Math.random() * 6);
  diceBtn.querySelector('.pips').innerHTML = PIPS[face].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9"/>`).join('');
  diceBtn.classList.remove('roll');
  void diceBtn.offsetWidth; // restart the tumble when rolled again mid-spin
  diceBtn.classList.add('roll');
}

function createGame() {
  const name = nameInput.value.trim() || randomName(listGames().map((g) => g.data.name));
  startPlaying(newGameId(), { name });
}

$('#menu-btn').addEventListener('tap', openStart);
$('#new-game').addEventListener('tap', () => showStartView('new'));
$('#new-back').addEventListener('tap', () => showStartView('home'));
settingsBtn.addEventListener('tap', () => showStartView('settings'));
$('#settings-back').addEventListener('tap', () => showStartView('home'));
$('#new-start').addEventListener('tap', createGame);
diceBtn.addEventListener('tap', rollDice);
diceBtn.addEventListener('animationend', () => diceBtn.classList.remove('roll'));
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') createGame();
});
savedList.addEventListener('tap', (e) => {
  const open = e.target.closest('[data-open]');
  if (!open) return;
  const saved = readGame(open.dataset.open);
  if (saved) startPlaying(open.dataset.open, saved);
});
manageList.addEventListener('tap', (e) => {
  const del = e.target.closest('[data-del]');
  if (!del) return;
  const name = del.closest('li').querySelector('b').textContent;
  if (!confirm(`Delete “${name}” and all its decorations? This can’t be undone.`)) return;
  deleteGame(del.dataset.del);
  if (del.dataset.del === gameId) enterGame(null, null);
  renderManage();
});

window.addEventListener('keydown', (e) => {
  if (!startEl.hidden) {
    if (e.key !== 'Escape') return;
    if (startHome.hidden) showStartView('home');
    else if (gameId) closeStart();
    return;
  }
  if (e.key === 'Escape') {
    if (salon.open) salon.hide();
    else if (!mapModal.hidden) closeMap();
    else if (!photoModal.hidden) closePhoto();
    else if (!modal.hidden) closeUnbox();
    else if (ui.roomOpen) setRoomOpen(false);
    else if (ui.selected) select(null);
  } else if (!modal.hidden || !photoModal.hidden || !mapModal.hidden || salon.open) {
    return;
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    panBy(e.key === 'ArrowLeft' ? -1 : 1);
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    const to = floorLinks()[e.key === 'ArrowUp' ? 'up' : 'down'];
    if (to) panTo(to);
  } else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.exit')) {
    e.preventDefault();
    panTo(e.target.closest('.exit').dataset.room);
  } else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('[data-salon]')) {
    e.preventDefault();
    openSalon();
  } else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('[data-nightlight]')) {
    e.preventDefault();
    toggleNight();
  }
});

// ---------- session ----------

// Reloading a tab (including the dev server's live reload) picks up where it left off: the open game,
// tray tabs and scroll, selection, room panel and map. A fresh tab starts at the start menu.
const SESSION_KEY = 'deck-the-halls:session';

window.addEventListener('pagehide', () => {
  const session = {
    gameId,
    start: !startEl.hidden,
    tabs: ui.tabs,
    tray: [trayEl.scrollLeft, trayEl.scrollTop],
    section: ui.section,
    selected: ui.selected,
    roomOpen: ui.roomOpen,
    roomTab: ui.roomTab,
    roomMode: ui.roomMode,
    map: !mapModal.hidden,
    salon: salon.open && salon.tab,
  };
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // storage unavailable: the next load starts at the start menu
  }
});

/** Reopen this tab's game as it was before the reload; false when there is nothing to resume. */
function resumeSession() {
  let s;
  try {
    s = JSON.parse(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return false;
  }
  const saved = s?.gameId && readGame(s.gameId);
  if (!saved) return false;
  enterGame(s.gameId, saved, s.section);
  for (const [scene, tab] of Object.entries(s.tabs ?? {})) {
    if (SCENE[scene] && CAT[tab]?.scenes.includes(scene)) ui.tabs[scene] = tab;
  }
  ui.roomTab = ROOM_PART[s.roomTab] ? s.roomTab : ui.roomTab;
  ui.roomMode = s.roomMode === 'accent' ? 'accent' : 'color';
  if (s.roomOpen) setRoomOpen(true);
  else if (s.selected && byUid(s.selected)) select(s.selected);
  else renderPanel();
  if (Array.isArray(s.tray)) trayEl.scrollTo(...s.tray);
  if (s.start) {
    openStart();
  } else {
    closeStart(); // the start menu shows on load until a game is picked
    if (s.map) openMap();
    else if (s.salon && state.scene === 'catroom') openSalon(s.salon);
  }
  return true;
}

// ---------- boot ----------

fitCam();
renderRoom();
renderScene();
renderPanel();
renderNav();
renderHearts(false);
renderCatBar();
renderCatName();
kitty.enter(state.scene, viewSpan(viewOf(state.scene)));
if (!resumeSession()) openStart();
