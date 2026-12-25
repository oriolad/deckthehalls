// The grooming corner at the cat room's mirror: the cat sits on the vanity to be brushed, given a new coat and
// colors, dressed up and named. Every change shows at once, in the mirror here and on the cat in the room.
import { COATS, FUR_COLORS, MARK_COLORS, NAME_MAX, OUTFITS, OUTFIT_COLORS, catHead, catSitting, cleanName, coatOf, nameOf, outfitOf, randomCatName } from './catlook.js';
import { RAINBOW, starPoints } from './items.js';

const TABS = ['brush', 'fur', 'outfit', 'name'];
const STROKE_PX = 22; // how far a brush stroke travels for each heart
const STROKE_MS = 150; // fastest a stroke earns another heart
const HAPPY_MS = 900; // the cat keeps its eyes closed this long after a stroke
const CHEER_EVERY = 8;
const CHEERS = ['So fluffy!', 'Purr-fect!', 'Silky soft!', 'What a cutie!', 'Sparkly clean!', 'Best groomed in town!'];
const CAT = { x: 34, y: 2, s: 2 }; // where the cat sits on the vanity
const HEAD = { x: CAT.x + 3 * CAT.s, y: CAT.y - 44 * CAT.s }; // the middle of its head
const HIT = '<ellipse cx="4" cy="-30" rx="38" ry="34" fill="transparent"/>';
const SPARKLE = 'M0 -5L1.2 -1.2L5 0L1.2 1.2L0 5L-1.2 1.2L-5 0L-1.2 -1.2Z';
const HEART = 'M0 3.6C-4.8 .2 -7.4 -2.2 -7.4 -4.8C-7.4 -7.1 -5.6 -8.6 -3.7 -8.6C-2.2 -8.6 -.8 -7.8 0 -6.6C.8 -7.8 2.2 -8.6 3.7 -8.6C5.6 -8.6 7.4 -7.1 7.4 -4.8C7.4 -2.2 4.8 .2 0 3.6Z';

const r1 = (n) => Math.round(n * 10) / 10;
const rand = (lo, hi) => lo + Math.random() * (hi - lo);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** Grooming tools: their picture (also the brush cursor, around its middle) and what each stroke sprinkles. */
const TOOLS = [
  {
    id: 'brush', name: 'Brush', rise: -34,
    icon: `<g transform="rotate(-35)"><rect x="-2.4" y="2" width="4.8" height="14" rx="2.4" fill="#c06a35"/><rect x="-7" y="-12" width="14" height="15" rx="6" fill="#ff6fa8"/>
<path d="M-4.5 -12v-3M-1.5 -12v-3M1.5 -12v-3M4.5 -12v-3" stroke="#fff3e2" stroke-width="1.4"/></g>`,
    fx: (i) => `<path d="${SPARKLE}" fill="${i % 2 ? '#fff' : '#ffe58a'}" transform="scale(${i % 2 ? 0.8 : 1.2})"/>`,
  },
  {
    id: 'comb', name: 'Comb', rise: -40,
    icon: `<g transform="rotate(-30)"><rect x="-12" y="-5" width="24" height="5" rx="1.5" fill="#e8b931"/><path d="M-10.5 0v6M-7.5 0v6M-4.5 0v6M-1.5 0v6M1.5 0v6M4.5 0v6M7.5 0v6M10.5 0v6" stroke="#e8b931" stroke-width="1.6"/></g>`,
    fx: () => `<path d="${HEART}" fill="#ff5d8f" stroke="#fff" stroke-width=".8" transform="scale(.7)"/>`,
  },
  {
    id: 'bubbles', name: 'Bubbles', rise: -64,
    icon: `<circle cx="-4" cy="3" r="8" fill="#bfe8f7" stroke="#fff" stroke-width="1"/><circle cx="7" cy="-6" r="5" fill="#bfe8f7" stroke="#fff" stroke-width="1"/><circle cx="6" cy="9" r="3" fill="#bfe8f7" stroke="#fff" stroke-width="1"/>
<path d="M-8 0Q-7 -3 -4 -3.4M4.6 -8Q5 -9.4 6.6 -9.6" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>`,
    fx: (i) => `<circle r="${3 + (i % 3) * 1.6}" fill="#dff4fb" fill-opacity=".55" stroke="#fff" stroke-width=".8"/>`,
  },
  {
    id: 'glitter', name: 'Glitter', rise: -30,
    icon: `<path d="M-10 12L3 -1" stroke="#c9a46a" stroke-width="2.6" stroke-linecap="round"/><polygon transform="translate(5 -4)" points="${starPoints(8, 3.4)}" fill="#e8b931" stroke="#a8841c" stroke-width=".6"/>
<circle cx="-6" cy="-8" r="1.4" fill="#ff6fa8"/><circle cx="10" cy="7" r="1.2" fill="#4da3ff"/>`,
    fx: () => `<polygon points="${starPoints(3.6, 1.5)}" fill="${pick(RAINBOW)}"/>`,
  },
];
const TOOL = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

const SVG_NS = 'http://www.w3.org/2000/svg';
const EDGE = 'rgba(59, 42, 30, .35)';
const icon = (viewBox, art) => `<svg viewBox="${viewBox}" aria-hidden="true">${art}</svg>`;
const SANTA = outfitOf('santa');

/** The pictures on the tabs and on the fur/markings switch; some show the cat's own colors. */
const TAB_ICON = {
  brush: () => icon('-18 -18 36 36', TOOL.brush.icon),
  fur: (cat) => icon('-20 -23 40 37', catHead({ ...cat, outfit: 'none' })),
  outfit: () => icon('-15 -36 42 34', SANTA.art(SANTA.color)),
  name: () =>
    icon(
      '-18 -18 36 36',
      `<g transform="rotate(-12)"><path d="M-15 -8.5H9L16.5 0L9 8.5H-15Q-17 8.5 -17 6.5V-6.5Q-17 -8.5 -15 -8.5Z" fill="#fff8ec" stroke="#d98aa8" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="10" r="1.9" fill="#d98aa8"/><text x="-4" y="3.8" text-anchor="middle" font-size="10.5" font-weight="900" fill="#8e3a5e">Aa</text></g>`,
    ),
};
const MODE_ICON = {
  fur: (cat) =>
    icon(
      '-12 -14 24 24',
      [[0, 4, 7, 6], [-8, -4, 3, 3.8], [-3, -9.4, 3, 3.8], [3, -9.4, 3, 3.8], [8, -4, 3, 3.8]]
        .map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${cat.fur}" stroke="${EDGE}" stroke-width="1"/>`)
        .join(''),
    ),
  marks: (cat) =>
    icon(
      '-12 -12 24 24',
      `<rect x="-10" y="-10" width="20" height="20" rx="6" fill="${cat.fur}" stroke="${EDGE}" stroke-width="1"/>
<path d="M-5.5 -9.5Q-1.5 -3.5 -5.5 2.5M.5 -9.5Q4.5 -2.5 .5 4.5M6 -9Q9 -4 6 1" fill="none" stroke="${cat.marks}" stroke-width="3" stroke-linecap="round"/>`,
    ),
};

/**
 * The grooming corner in `el` (see index.html). `getCat` is the cat's state, changed here in place; `swatches`
 * and `scrollable` are the game's color swatch row and mouse scrolling for strips. `onLook`, `onName` and
 * `onStroke` run after the cat's looks or name change and for every heart a brush stroke earns.
 */
export function createSalon(el, { getCat, swatches, scrollable, onLook, onName, onStroke }) {
  const $ = (sel) => el.querySelector(sel);
  const view = $('#salon-view');
  const tabsEl = $('#salon-tabs');
  const tilesEl = $('#salon-tiles');
  const modeEl = $('#salon-mode');
  const swEl = $('#salon-sw');
  const nameRow = $('#salon-name');
  const nameInput = $('#cat-name');
  const diceBtn = $('#cat-dice');
  const nameOk = $('#cat-name-ok');
  const nameCancel = $('#cat-name-cancel');
  const heartsEl = $('#salon-hearts');
  const hintEl = $('#salon-hint');
  const titleEl = $('#salon-title');
  let tab = 'brush';
  let tool = 'brush';
  let furMode = 'fur'; // which color the fur swatches change: the fur or its markings
  let stroke = null; // { pid, x, y } a brush stroke in progress
  let lastStroke = 0;
  let strokes = 0;
  let happyTimer = 0;
  let catEl;
  let mirrorEl;
  let plateEl;
  let fxEl;
  let toolEl;

  scrollable(tilesEl);
  scrollable(swEl);

  // ---------- the mirror ----------

  function renderView() {
    const bulbs = Array.from({ length: 16 }, (_, i) => {
      const t = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const x = r1(-28 + 70 * Math.cos(t));
      const y = r1(-86 + 82 * Math.sin(t));
      return `<circle cx="${x}" cy="${y}" r="7" fill="#ffe7a3" class="halo" style="animation-delay:-${((i * 0.35) % 2.4).toFixed(1)}s"/><circle cx="${x}" cy="${y}" r="3.6" fill="#fff6d8" stroke="#e8d7a8" stroke-width=".8"/>`;
    }).join('');
    view.innerHTML = `<defs><pattern id="salon-stripes" patternUnits="userSpaceOnUse" width="24" height="24"><rect width="24" height="24" fill="#f8dbe6"/><rect width="12" height="24" fill="#fbe7ee"/></pattern>
<linearGradient id="salon-mirror-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f1f4"/><stop offset="1" stop-color="#a9bec6"/></linearGradient>
<clipPath id="salon-glass"><ellipse cx="-28" cy="-86" rx="60" ry="72"/></clipPath></defs>
<rect x="-120" y="-172" width="240" height="200" fill="url(#salon-stripes)"/>
<ellipse cx="-28" cy="-86" rx="78" ry="90" fill="#f3c6d6" stroke="#d98aa8" stroke-width="1.4"/>${bulbs}
<ellipse cx="-28" cy="-86" rx="60" ry="72" fill="url(#salon-mirror-g)" stroke="#d98aa8" stroke-width="1.4"/>
<g clip-path="url(#salon-glass)"><g class="salon-mirror" opacity=".5"></g>
<path d="M-74 -96L-30 -150M-80 -66L-56 -96M-2 -24L22 -54" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/></g>
<rect x="-120" y="0" width="240" height="28" fill="#c9a0d8"/><rect x="-120" y="0" width="240" height="4" fill="#e3c6ee"/><rect x="-120" y="4" width="240" height="2" fill="#000" opacity=".1"/>
<g class="salon-plate"></g>
<g transform="translate(-96 0)"><path d="M-10 0L-8 -18H8L10 0Z" fill="#8fd6f5" stroke="#5aa9c9" stroke-width=".8"/><g transform="translate(-1 -26) scale(.9)">${TOOL.brush.icon}</g><g transform="translate(4 -24) scale(.8)">${TOOL.comb.icon}</g></g>
<g class="salon-cat cat sit" transform="translate(${CAT.x} ${CAT.y}) scale(${CAT.s})"></g><g class="salon-fx"></g><g class="salon-tool" pointer-events="none" visibility="hidden"></g>`;
    catEl = view.querySelector('.salon-cat');
    mirrorEl = view.querySelector('.salon-mirror');
    plateEl = view.querySelector('.salon-plate');
    fxEl = view.querySelector('.salon-fx');
    toolEl = view.querySelector('.salon-tool');
    renderCat(false);
    renderPlate();
  }

  function renderCat(happy) {
    const look = getCat();
    catEl.setAttribute('class', `salon-cat cat ${happy ? 'pet' : 'sit'}`);
    view.classList.toggle('purr', happy);
    catEl.innerHTML = `<g class="salon-body">${catSitting(look, happy)}${HIT}</g>`;
    // In the mirror: seen from a little to the side, further away.
    mirrorEl.innerHTML = `<g transform="translate(-64 14) scale(${-CAT.s * 0.86} ${CAT.s * 0.86})"><g class="salon-body">${catSitting(look, happy)}</g></g>`;
  }

  function renderHearts(bump) {
    const n = getCat().hearts;
    heartsEl.textContent = `♥ ${n}`;
    heartsEl.setAttribute('aria-label', `${n} heart${n === 1 ? '' : 's'}`);
    if (!bump) return;
    heartsEl.classList.remove('bump');
    void heartsEl.offsetWidth; // restart the bump animation
    heartsEl.classList.add('bump');
  }

  function renderPlate() {
    const name = nameOf(getCat());
    plateEl.innerHTML = `<rect x="-38" y="9" width="76" height="16" rx="8" fill="#fff8ec" stroke="#d98aa8" stroke-width="1"/>
<text y="21" text-anchor="middle" font-size="11" font-weight="900" letter-spacing="1.5" fill="#8e3a5e">${name.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</text>`;
    titleEl.textContent = `Pamper ${name}`;
  }

  // ---------- brushing ----------

  const toView = (e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(view.getScreenCTM().inverse());

  function showTool(e) {
    const p = toView(e);
    toolEl.innerHTML = TOOL[tool].icon;
    toolEl.setAttribute('transform', `translate(${r1(p.x + 8)} ${r1(p.y - 8)}) scale(1.4)`);
    toolEl.setAttribute('visibility', 'visible');
  }

  const hideTool = () => toolEl.setAttribute('visibility', 'hidden');

  /** One rising, fading effect `art` at (x, y), drifting by (dx, dy). */
  function puff(x, y, dx, dy, art, delay = 0) {
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('transform', `translate(${r1(x)} ${r1(y)})`);
    g.innerHTML = `<g class="groom-fx" style="--dx:${r1(dx)}px;--dy:${r1(dy)}px;animation-delay:${delay}ms">${art}</g>`;
    fxEl.append(g);
    setTimeout(() => g.remove(), 1100 + delay);
  }

  function sprinkle(p) {
    const t = TOOL[tool];
    for (let i = 0; i < 3; i++) puff(p.x + rand(-10, 10), p.y + rand(-8, 8), rand(-22, 22), t.rise * rand(0.7, 1.2), t.fx(i), i * 60);
  }

  /** A stroke over the cat: a sprinkle from the tool, a purring cat, and a heart floating up off its head. */
  function groom(e) {
    if (!document.elementFromPoint(e.clientX, e.clientY)?.closest('.salon-cat')) return;
    const now = performance.now();
    if (now - lastStroke < STROKE_MS) return;
    lastStroke = now;
    sprinkle(toView(e));
    puff(HEAD.x + rand(-14, 14), HEAD.y - 36, rand(-16, 16), -46, `<path d="${HEART}" fill="#ff5d8f" stroke="#fff" stroke-width=".8" transform="scale(1.6)"/>`);
    if (!catEl.classList.contains('pet')) {
      renderCat(true);
      puff(HEAD.x + 34, HEAD.y - 6, 10, -24, '<text text-anchor="middle" font-size="13" font-weight="900" font-style="italic" fill="#a0607e" stroke="#fff" stroke-width="3" paint-order="stroke">purr~</text>');
    }
    clearTimeout(happyTimer);
    happyTimer = setTimeout(() => renderCat(false), HAPPY_MS);
    if (++strokes % CHEER_EVERY === 0) hintEl.textContent = pick(CHEERS);
    onStroke();
    renderHearts(true);
  }

  view.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    stroke = { pid: e.pointerId, x: e.clientX, y: e.clientY };
    view.setPointerCapture(e.pointerId);
    showTool(e);
    groom(e);
  });
  view.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || stroke?.pid === e.pointerId) showTool(e);
    if (stroke?.pid !== e.pointerId || Math.hypot(e.clientX - stroke.x, e.clientY - stroke.y) < STROKE_PX) return;
    stroke.x = e.clientX;
    stroke.y = e.clientY;
    groom(e);
  });
  const endStroke = (e) => {
    if (stroke?.pid === e.pointerId) stroke = null;
    if (e.pointerType !== 'mouse') hideTool();
  };
  view.addEventListener('pointerup', endStroke);
  view.addEventListener('pointercancel', endStroke);
  view.addEventListener('pointerleave', hideTool);

  // ---------- panes ----------

  const tile = (attr, id, name, viewBox, art, on) =>
    `<button class="rtile${on ? ' on' : ''}" ${attr}="${id}" aria-pressed="${on}"><svg viewBox="${viewBox}" aria-hidden="true">${art}</svg><span>${name}</span></button>`;

  function hint() {
    const name = nameOf(getCat());
    return {
      brush: `Stroke ${name} with the ${TOOL[tool].name.toLowerCase()} · every stroke is a heart`,
      fur: coatOf(getCat().coat).marks === false ? 'Pick a coat, then color it in' : `Pick a coat, then color its ${furMode === 'fur' ? 'fur' : 'markings'}`,
      outfit: `Dress ${name} up for the holidays`,
      name: `Up to ${NAME_MAX} letters · it hangs on the cat room wall`,
    }[tab];
  }

  function renderPane() {
    const cat = getCat();
    for (const b of tabsEl.children) {
      b.classList.toggle('on', b.dataset.stab === tab);
      b.setAttribute('aria-pressed', String(b.dataset.stab === tab));
      b.innerHTML = TAB_ICON[b.dataset.stab](cat);
    }
    const coat = coatOf(cat.coat);
    if (coat.marks === false) furMode = 'fur';
    const scroll = [tilesEl.scrollLeft, swEl.scrollLeft];
    tilesEl.hidden = tab === 'name';
    modeEl.hidden = tab !== 'fur' || coat.marks === false;
    swEl.hidden = tab === 'brush' || tab === 'name' || (tab === 'outfit' && cat.outfit === 'none');
    nameRow.hidden = tab !== 'name';
    for (const b of modeEl.children) {
      b.classList.toggle('on', b.dataset.fmode === furMode);
      b.setAttribute('aria-pressed', String(b.dataset.fmode === furMode));
      if (tab === 'fur') b.innerHTML = MODE_ICON[b.dataset.fmode](cat);
    }
    if (tab === 'brush') tilesEl.innerHTML = TOOLS.map((t) => tile('data-tool', t.id, t.name, '-18 -18 36 36', t.icon, t.id === tool)).join('');
    if (tab === 'fur') {
      tilesEl.innerHTML = COATS.map((o) => tile('data-coat', o.id, o.name, '-30 -70 60 74', catSitting({ ...cat, coat: o.id, outfit: 'none' }), o.id === cat.coat)).join('');
      swEl.innerHTML = furMode === 'fur' ? swatches(cat.fur, false, FUR_COLORS) : swatches(cat.marks, false, MARK_COLORS);
    }
    if (tab === 'outfit') {
      tilesEl.innerHTML = OUTFITS.map((o) => {
        const on = o.id === cat.outfit;
        return tile('data-outfit', o.id, o.name, '-30 -44 60 74', catHead({ ...cat, outfit: o.id, outfitColor: on ? cat.outfitColor : (o.color ?? cat.outfitColor) }), on);
      }).join('');
      swEl.innerHTML = swatches(cat.outfitColor, false, OUTFIT_COLORS);
    }
    if (tab === 'name') {
      nameInput.value = cat.name;
      syncName();
    }
    hintEl.textContent = hint();
    [tilesEl.scrollLeft, swEl.scrollLeft] = scroll;
  }

  /** The cat's looks changed: redraw it here, refresh the pane and tell the game. */
  function lookChanged() {
    renderCat(false);
    renderPane();
    onLook();
  }

  function nameChanged() {
    renderPlate();
    hintEl.textContent = hint();
    onName();
  }

  tabsEl.addEventListener('tap', (e) => {
    const b = e.target.closest('[data-stab]');
    if (!b) return;
    tab = b.dataset.stab;
    tilesEl.scrollLeft = 0;
    swEl.scrollLeft = 0;
    renderPane();
  });

  el.querySelector('#salon-pane').addEventListener('tap', (e) => {
    const cat = getCat();
    const t = e.target.closest('[data-tool], [data-coat], [data-outfit], [data-fmode], [data-color]');
    if (!t) return;
    const d = t.dataset;
    if (d.tool) {
      tool = d.tool;
      return renderPane();
    }
    if (d.fmode) {
      furMode = d.fmode;
      return renderPane();
    }
    if (d.coat) cat.coat = d.coat;
    else if (d.outfit) {
      cat.outfit = d.outfit;
      cat.outfitColor = outfitOf(d.outfit).color ?? cat.outfitColor;
    } else if (tab === 'outfit') cat.outfitColor = d.color;
    else cat[furMode === 'fur' ? 'fur' : 'marks'] = d.color;
    lookChanged();
  });

  // The name being typed or rolled is only a draft until OK; Cancel puts back the name the cat has.
  const nameDirty = () => nameInput.value.trim() !== getCat().name.trim();

  function syncName() {
    nameOk.disabled = nameCancel.disabled = !nameDirty();
  }

  function acceptName() {
    if (!nameDirty()) return;
    const cat = getCat();
    cat.name = nameInput.value.trim();
    nameInput.value = cat.name;
    nameInput.blur();
    syncName();
    nameChanged();
    hintEl.textContent = `Nice to meet you, ${nameOf(cat)}!`;
  }

  function cancelName() {
    nameInput.value = getCat().name;
    nameInput.blur();
    syncName();
    hintEl.textContent = hint();
  }

  nameInput.addEventListener('input', () => {
    const v = cleanName(nameInput.value);
    if (v !== nameInput.value) nameInput.value = v;
    syncName();
  });
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (nameDirty()) acceptName();
      else nameInput.blur();
    } else if (e.key === 'Escape' && nameDirty()) {
      e.stopPropagation(); // drop the draft rather than closing the grooming corner
      cancelName();
    }
  });
  nameOk.addEventListener('tap', acceptName);
  nameCancel.addEventListener('tap', cancelName);
  diceBtn.addEventListener('tap', () => {
    nameInput.value = randomCatName(nameInput.value.trim());
    diceBtn.classList.remove('roll');
    void diceBtn.offsetWidth; // restart the tumble when rolled again mid-spin
    diceBtn.classList.add('roll');
    syncName();
  });
  diceBtn.addEventListener('animationend', () => diceBtn.classList.remove('roll'));

  return {
    get tab() {
      return tab;
    },
    get open() {
      return !el.hidden;
    },
    /** Show the grooming corner, on tab `to` (or the one last used). */
    show(to) {
      if (TABS.includes(to)) tab = to;
      strokes = 0;
      renderView();
      renderPane();
      renderHearts(false);
      el.hidden = false;
    },
    hide() {
      nameInput.blur();
      hideTool();
      stroke = null;
      el.hidden = true;
      fxEl?.replaceChildren();
    },
  };
}
