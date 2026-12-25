import { tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.

const BRASS = '#d8b74a';
const SHELF = '#9a6a40';
const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${BRASS}"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r=".9" fill="#f6e3a1"/>`;
const panel = (cab, x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cab}" stroke="${tone(cab, 0.76)}" stroke-width="2"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" fill="none" stroke="${tone(cab, 0.76)}" stroke-width="1.6"/>`;
/** A wall shelf like the one beside the mirror: `y` its top. */
const wallShelf = (x0, x1, y) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="6" rx="1.5" fill="${SHELF}"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="1.6" fill="#c08a56"/>
<path d="M${x0 + 12} ${y + 6}v10l10 -10Z M${x1 - 12} ${y + 6}v10l-10 -10Z" fill="#7a5130"/><rect x="${x0}" y="${y + 6}" width="${x1 - x0}" height="3" fill="#000" opacity=".12"/>`;
/** A rolled towel seen end-on. */
const roll = (x, y, c, line) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="${line}" stroke-width="1"/><path d="M${x} ${y}m-6 0a6 6 0 1 1 6 6a3.4 3.4 0 1 1 -3.4 -3.4" stroke="${line}" stroke-width="1.2" fill="none"/>`;
const TOWELS = [['#f4f1ec', '#cfc8bb'], ['#c8504a', '#8f2d28'], ['#9fb8a0', '#6d8a6e']];
/** A wicker basket from x0 to x1, its rim at `top`, standing on `foot`. */
const wicker = (x0, x1, top, foot) => {
  const rows = Array.from({ length: Math.floor((foot - top - 6) / 8) }, (_, i) => `M${x0 + 3} ${top + 8 + i * 8}H${x1 - 3}`).join('');
  const ribs = Array.from({ length: Math.floor((x1 - x0) / 12) }, (_, i) => `M${x0 + 8 + i * 12} ${top + 4}V${foot - 2}`).join('');
  return `<path d="M${x0} ${top}H${x1}L${x1 - 4} ${foot}H${x0 + 4}Z" fill="#c9a46a" stroke="#9a7442" stroke-width="1.2" stroke-linejoin="round"/>
<path d="${rows}" stroke="#9a7442" stroke-width="1" opacity=".7"/><path d="${ribs}" stroke="#e2c58f" stroke-width="1.4" opacity=".6"/>
<rect x="${x0 - 2}" y="${top - 3}" width="${x1 - x0 + 4}" height="7" rx="3" fill="#b88f55" stroke="#9a7442" stroke-width="1"/>`;
};

/** Left: a tall linen cabinet (rolled towels up top, an open niche, cupboard below), a wicker hamper under a holly print. */
function left(cab) {
  const line = tone(cab, 0.76);
  const hi = tone(cab, 1.18);
  const inner = tone(cab, 0.55);
  const rolls = [[124, 252], [151, 252], [178, 252], [137.5, 231], [164.5, 231]].map(([x, y], i) => roll(x, y, ...TOWELS[i % 3])).join('');
  const cabinet = `<ellipse cx="151" cy="474" rx="66" ry="4" fill="#000" opacity=".22"/>
<rect x="100" y="460" width="10" height="13" rx="1.5" fill="${line}"/><rect x="192" y="460" width="10" height="13" rx="1.5" fill="${line}"/>
<rect x="96" y="186" width="110" height="276" fill="${cab}" stroke="${line}" stroke-width="1.6"/>
<rect x="106" y="196" width="90" height="144" fill="${inner}"/><rect x="106" y="196" width="90" height="6" fill="#000" opacity=".25"/><rect x="106" y="196" width="5" height="144" fill="#000" opacity=".18"/>
${rolls}
<rect x="106" y="264" width="90" height="5" fill="${hi}"/><rect x="106" y="269" width="90" height="3" fill="#000" opacity=".2"/>
<rect x="106" y="340" width="90" height="5" fill="${hi}"/>
${panel(cab, 104, 350, 46, 100)}${panel(cab, 152, 350, 46, 100)}${knob(143, 400)}${knob(159, 400)}
<rect x="96" y="452" width="110" height="10" fill="${line}"/>
<rect x="90" y="176" width="122" height="11" rx="2" fill="${cab}" stroke="${line}" stroke-width="1.4"/><rect x="91" y="177" width="120" height="2.4" rx="1" fill="${hi}"/>`;
  const hamper = `<ellipse cx="292" cy="474" rx="46" ry="4" fill="#000" opacity=".22"/>${wicker(256, 328, 404, 472)}
<path d="M252 404Q292 388 332 404Z" fill="#b88f55" stroke="#9a7442" stroke-width="1.2"/><rect x="286" y="390" width="12" height="6" rx="3" fill="#9a7442"/>
<path d="M312 401Q318 420 314 446L326 444Q330 420 324 402Z" fill="#f4f1ec" stroke="#cfc8bb" stroke-width="1"/><path d="M314 438L326 436" stroke="#c8504a" stroke-width="2.4"/>`;
  const print = `<path d="M292 166L270 196M292 166L314 196" stroke="#6b5a48" stroke-width="1"/><circle cx="292" cy="166" r="2" fill="${BRASS}"/>
<rect x="258" y="196" width="68" height="86" rx="2" fill="${SHELF}"/><rect x="263" y="201" width="58" height="76" fill="#f7f2e7"/><rect x="270" y="208" width="44" height="62" fill="#fbf8f1" stroke="#e2d9c6" stroke-width="1"/>
<path d="M292 262Q290 244 296 228" stroke="#6d5a3a" stroke-width="1.4" fill="none"/>
<path d="M292 250q-14 -2 -18 -12q8 -1 10 4q2 -6 8 0Z M294 238q12 -4 18 -14q-8 0 -9 4q-3 -5 -8 2Z" fill="#2a6a4a"/>
<circle cx="296" cy="226" r="3" fill="#c8303c"/><circle cx="301" cy="230" r="3" fill="#c8303c"/><circle cx="292" cy="230" r="3" fill="#c8303c"/><circle cx="295" cy="225" r="1" fill="#fff" opacity=".6"/>`;
  return `${cabinet}<g transform="translate(-20 0)">${print}${hamper}</g>`;
}

/** Right: a towel ladder, a two-tier wall shelf over a cushioned bench with a towel basket, and a fern on a plant stand. */
function right(cab) {
  const line = tone(cab, 0.76);
  const hi = tone(cab, 1.18);
  const rungs = [262, 322, 382, 442];
  const towel = (y, c, edge, stripe, w, h) => `<path d="M${92 - w / 2} ${y - 2}H${92 + w / 2}V${y + h}Q${92} ${y + h + 4} ${92 - w / 2} ${y + h}Z" fill="${c}" stroke="${edge}" stroke-width="1"/>
<path d="M${92 - w / 2} ${y + h - 9}H${92 + w / 2}" stroke="${stripe}" stroke-width="3"/><rect x="${92 - w / 2}" y="${y - 2}" width="${w}" height="5" fill="#000" opacity=".08"/>`;
  const ladder = `<ellipse cx="92" cy="474" rx="40" ry="4" fill="#000" opacity=".2"/>
${rungs.map((y) => `<rect x="66" y="${y - 3}" width="52" height="6" rx="3" fill="#8a5a36"/>`).join('')}
${towel(rungs[0], '#f4f1ec', '#cfc8bb', '#c8504a', 42, 46)}${towel(rungs[2], '#c8504a', '#8f2d28', '#f4f1ec', 38, 38)}
<path d="M64 208L60 472M120 208L124 472" stroke="#9a6a40" stroke-width="8" stroke-linecap="round"/><path d="M63 214L60 468M119 214L122 468" stroke="#c08a56" stroke-width="2" stroke-linecap="round"/>`;
  const bench = `<ellipse cx="212" cy="474" rx="66" ry="4" fill="#000" opacity=".22"/>
${wicker(176, 248, 432, 470)}${roll(198, 426, ...TOWELS[0])}${roll(222, 426, ...TOWELS[2])}
<path d="M156 414L152 472M268 414L272 472" stroke="${line}" stroke-width="7" stroke-linecap="round"/>
<rect x="150" y="410" width="124" height="9" rx="2" fill="${cab}" stroke="${line}" stroke-width="1.4"/><rect x="151" y="411" width="122" height="2" fill="${hi}"/>
<path d="M156 410Q154 398 164 398H260Q270 398 268 410Z" fill="#f4f1ec" stroke="#cfc8bb" stroke-width="1"/>
<path d="M170 398V410M186 398V410M202 398V410M218 398V410M234 398V410M250 398V410" stroke="#c8504a" stroke-width="2" opacity=".55"/>`;
  const stand = `<ellipse cx="316" cy="474" rx="30" ry="4" fill="#000" opacity=".2"/>
<path d="M298 384L290 472M334 384L342 472M316 386V470" stroke="${line}" stroke-width="5" stroke-linecap="round"/>
<path d="M294 440H338" stroke="${line}" stroke-width="4"/>
<rect x="290" y="378" width="52" height="8" rx="2" fill="${cab}" stroke="${line}" stroke-width="1.2"/><rect x="291" y="379" width="50" height="2" fill="${hi}"/>
${[[-40, -34], [-28, -56], [-10, -64], [10, -60], [24, -48], [30, -28], [-34, -12], [28, -10]].map(([dx, dy]) => `<path d="M316 352Q${316 + dx * 0.4} ${352 + dy * 0.8} ${316 + dx} ${352 + dy}" stroke="#2f7a4a" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 1.4"/>`).join('')}
<path d="M300 346H332L328 378H304Z" fill="#c4643f" stroke="#8f4528" stroke-width="1.2"/><rect x="298" y="344" width="36" height="7" rx="2" fill="#d27a52" stroke="#8f4528" stroke-width="1"/>`;
  return `${wallShelf(158, 266, 214)}${wallShelf(158, 266, 290)}${ladder}${bench}${stand}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [106, 196], y: [176, 176] }, // linen cabinet top
      { x: [114, 188], y: [340, 340] }, // linen cabinet's open niche
      { x: [248, 296], y: [396, 396] }, // hamper lid
    ],
    right: [
      { x: [172, 252], y: [214, 214] }, // upper wall shelf
      { x: [172, 252], y: [290, 290] }, // lower wall shelf
      { x: [168, 256], y: [398, 398] }, // bench cushion
    ],
  },
};
