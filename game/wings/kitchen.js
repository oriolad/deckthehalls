import { tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.

const BLOCK = '#b07a4c'; // butcher block, as on the middle counter
const BLOCK_HI = '#c99566';
const BRASS = '#d8b74a';
const COPPER = '#c4703e';
const r1 = (v) => Math.round(v * 10) / 10;

const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${BRASS}"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r=".9" fill="#f6e3a1"/>`;
const pull = (x, y, w = 14) => `<rect x="${x - w / 2}" y="${y - 1.5}" width="${w}" height="3" rx="1.5" fill="${BRASS}"/>`;
const door = (cab, line, x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cab}" stroke="${line}" stroke-width="2"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" fill="none" stroke="${line}" stroke-width="1.6"/>`;
const block = (x, y, w, h = 10) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${BLOCK}"/><rect x="${x}" y="${y}" width="${w}" height="2.6" fill="${BLOCK_HI}"/><rect x="${x + 4}" y="${y + h}" width="${w - 8}" height="3" fill="#000" opacity=".15"/>`;
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
// A glass canister standing on y, with a coloured fill and a wooden lid.
const jar = (x, y, w, h, fill) =>
  `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="#dfeef2" opacity=".75" stroke="#a9bcc2" stroke-width="1"/><rect x="${x + 2}" y="${r1(y - h * 0.62)}" width="${w - 4}" height="${r1(h * 0.62 - 2)}" rx="2" fill="${fill}"/>
<rect x="${x - 1}" y="${y - h - 5}" width="${w + 2}" height="6" rx="2" fill="#9a6a40"/><rect x="${x + 3}" y="${y - h + 4}" width="3" height="${r1(h * 0.3)}" rx="1.5" fill="#fff" opacity=".6"/>`;
// A plate leaning against the back of a shelf whose top is y.
const plate = (cx, y, r, rim) => `<circle cx="${cx}" cy="${y - r}" r="${r}" fill="#fbfaf6" stroke="#c9c2b4" stroke-width="1"/><circle cx="${cx}" cy="${y - r}" r="${r - 5}" fill="none" stroke="${rim}" stroke-width="2"/>`;

// Left: a retro fridge with a kid's drawing on it, and a baker's hutch with open shelves over a butcher-block counter.
function left(cab) {
  const line = tone(cab, 0.87);
  const inside = tone(cab, 0.72);
  const shelf = (y) => `<rect x="186" y="${y}" width="176" height="6" fill="${cab}"/><rect x="186" y="${y}" width="176" height="1.6" fill="${tone(cab, 1.18)}"/><rect x="186" y="${y + 6}" width="176" height="3" fill="#000" opacity=".15"/>`;
  const fridge = `${shadow(85, 60)}
<rect x="36" y="462" width="12" height="8" rx="1" fill="#3b3a38"/><rect x="122" y="462" width="12" height="8" rx="1" fill="#3b3a38"/>
<path d="M30 252Q30 236 46 236H124Q140 236 140 252V464H30Z" fill="#f1ece2" stroke="#cfc6b6" stroke-width="1.4"/>
<path d="M30 304H140" stroke="#cfc6b6" stroke-width="2"/><rect x="34" y="244" width="8" height="216" rx="4" fill="#fff" opacity=".35"/>
<rect x="124" y="258" width="6" height="34" rx="3" fill="#b8c2cc"/><rect x="124" y="316" width="6" height="64" rx="3" fill="#b8c2cc"/>
<rect x="125.5" y="260" width="1.6" height="30" fill="#fff" opacity=".7"/><rect x="125.5" y="318" width="1.6" height="60" fill="#fff" opacity=".7"/>
<rect x="70" y="270" width="30" height="8" rx="4" fill="#b8c2cc"/><rect x="74" y="272.5" width="22" height="3" rx="1.5" fill="#8a949e"/>
<g transform="rotate(-4 76 352)"><rect x="54" y="330" width="44" height="40" fill="#fff" stroke="#e1dccf" stroke-width="1"/>
<path d="M76 336l-12 22h24Z" fill="#2e9e55"/><rect x="73" y="358" width="6" height="6" fill="#7a5130"/><circle cx="76" cy="335" r="2.4" fill="#e8b931"/>
<circle cx="70" cy="348" r="1.6" fill="#d62839"/><circle cx="82" cy="352" r="1.6" fill="#3a7bd5"/></g><circle cx="76" cy="331" r="3.6" fill="#d62839"/>
<circle cx="110" cy="410" r="4" fill="#3a7bd5"/><circle cx="56" cy="396" r="4" fill="#e8b931"/>`;
  const hutch = `${shadow(274, 100)}
<rect x="170" y="76" width="208" height="12" rx="2" fill="${line}"/><rect x="170" y="76" width="208" height="2.4" fill="#fff" opacity=".15"/>
<rect x="176" y="88" width="196" height="246" fill="${cab}"/><rect x="186" y="94" width="176" height="240" fill="${inside}"/>
<path d="M186 94H362V104${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `Q${351 - i * 22} 112 ${340 - i * 22} 104`).join('')}Z" fill="${cab}" stroke="${line}" stroke-width="1"/>
${plate(220, 184, 24, '#3a7bd5')}${plate(274, 184, 24, '#d62839')}${plate(328, 184, 24, '#2e9e55')}${shelf(184)}
${jar(324, 258, 14, 26, '#f3ead8')}${jar(342, 258, 14, 34, '#7a4a2c')}${shelf(258)}
${block(170, 334, 208, 12)}
<rect x="176" y="346" width="196" height="108" fill="${cab}"/>
${door(cab, line, 180, 350, 92, 24)}${door(cab, line, 276, 350, 92, 24)}${pull(226, 362)}${pull(322, 362)}
${door(cab, line, 180, 378, 92, 74)}${door(cab, line, 276, 378, 92, 74)}${knob(264, 392)}${knob(284, 392)}
<rect x="176" y="452" width="196" height="16" fill="#3b2f28"/>`;
  return fridge + hutch;
}

// Right: a wall clock and a pot rail over a rolling butcher-block cart, and a hoosier baking cabinet.
function right(cab) {
  const line = tone(cab, 0.87);
  const inside = tone(cab, 0.72);
  const pot = (x, w, h, fill) => `<path d="M${x} 214v12" stroke="#5a5048" stroke-width="1.6"/><path d="M${x - 4} 226h8" stroke="#5a5048" stroke-width="2.4" stroke-linecap="round"/>
<path d="M${x - w / 2} 232H${x + w / 2}V${232 + h - 6}Q${x + w / 2} ${232 + h} ${x + w / 2 - 6} ${232 + h}H${x - w / 2 + 6}Q${x - w / 2} ${232 + h} ${x - w / 2} ${232 + h - 6}Z" fill="${fill}" stroke="${tone('#c4703e', 0.7)}" stroke-width="1.2"/>
<rect x="${x - w / 2 - 3}" y="229" width="${w + 6}" height="4" rx="2" fill="${tone(fill, 0.8)}"/><rect x="${x - w / 2 + 4}" y="236" width="4" height="${h - 10}" rx="2" fill="#fff" opacity=".3"/>`;
  const clock = `<circle cx="150" cy="96" r="24" fill="${line}"/><circle cx="150" cy="96" r="19" fill="#fbf7ee"/>
${[0, 90, 180, 270].map((a) => `<rect x="149" y="79" width="2" height="4" fill="#5a5048" transform="rotate(${a} 150 96)"/>`).join('')}
<path d="M150 96V84M150 96L158 100" stroke="#3b2f28" stroke-width="2" stroke-linecap="round"/><circle cx="150" cy="96" r="2" fill="#d62839"/>`;
  const rail = `<rect x="34" y="211" width="164" height="5" rx="2.5" fill="${BRASS}"/><circle cx="36" cy="213.5" r="5" fill="#a8841c"/><circle cx="196" cy="213.5" r="5" fill="#a8841c"/>
${pot(62, 34, 30, COPPER)}${pot(112, 26, 24, '#d48451')}
<path d="M150 214v8" stroke="#5a5048" stroke-width="1.6"/><path d="M150 222V272" stroke="#9aa5b1" stroke-width="3" stroke-linecap="round"/><ellipse cx="150" cy="278" rx="8" ry="5" fill="#9aa5b1"/>
<path d="M176 214v8" stroke="#5a5048" stroke-width="1.6"/><path d="M176 222V250" stroke="#9a6a40" stroke-width="3.4" stroke-linecap="round"/><path d="M176 250q-9 14 0 28q9 -14 0 -28" fill="none" stroke="#b8c2cc" stroke-width="1.6"/><path d="M176 250v28" stroke="#b8c2cc" stroke-width="1.2"/>`;
  const basket = (x) => `<path d="M${x} 410H${x + 50}L${x + 46} 432H${x + 4}Z" fill="#c9a26a" stroke="#9a7444" stroke-width="1.2"/><path d="M${x + 2} 418H${x + 48}M${x + 3} 425H${x + 47}" stroke="#9a7444" stroke-width="1"/>
<circle cx="${x + 15}" cy="408" r="7" fill="#d62839"/><circle cx="${x + 30}" cy="406" r="7" fill="#c42132"/><circle cx="${x + 24}" cy="402" r="6" fill="#e04456"/><path d="M${x + 24} 396v-4" stroke="#7a5130" stroke-width="1.4"/>`;
  const cart = `${shadow(118, 80)}
<rect x="46" y="384" width="8" height="74" fill="${line}"/><rect x="182" y="384" width="8" height="74" fill="${line}"/>
${basket(62)}${basket(124)}
<rect x="42" y="432" width="152" height="8" rx="2" fill="${cab}" stroke="${line}" stroke-width="1.2"/>
${block(38, 372, 160, 12)}
${[50, 186].map((x) => `<circle cx="${x}" cy="463" r="7" fill="#2c3034"/><circle cx="${x}" cy="463" r="2.4" fill="#9aa5b1"/>`).join('')}`;
  const pane = (x, y) => `<rect x="${x}" y="${y}" width="50" height="82" rx="2" fill="${cab}" stroke="${line}" stroke-width="2"/><rect x="${x + 6}" y="${y + 6}" width="38" height="70" fill="#cfe2e6"/>
<path d="M${x + 6} ${y + 41}H${x + 44}" stroke="${line}" stroke-width="2"/>`;
  const hoosier = `${shadow(284, 76)}
<rect x="214" y="104" width="140" height="10" rx="2" fill="${line}"/>
<rect x="218" y="114" width="132" height="110" fill="${cab}"/>
${pane(226, 122)}${pane(284, 122)}
${jar(236, 162, 10, 22, '#f3ead8')}${jar(252, 162, 10, 16, '#e8b931')}${jar(294, 162, 10, 20, '#7a4a2c')}${jar(312, 162, 12, 24, '#f3ead8')}
${jar(238, 197, 12, 20, '#d62839')}${jar(296, 197, 14, 22, '#c99566')}
<path d="M232 163H270M290 163H328" stroke="${line}" stroke-width="2"/>${knob(279, 172)}${knob(289, 172)}
<rect x="218" y="224" width="132" height="5" fill="#000" opacity=".15"/>
<rect x="222" y="224" width="124" height="84" fill="${inside}"/>
<path d="M314 238h24v34l-6 10h-12l-6 -10Z" fill="#e9e4da" stroke="#b9b2a4" stroke-width="1"/><rect x="320" y="282" width="12" height="4" fill="#b9b2a4"/><text x="326" y="260" font-size="7" font-family="Georgia,serif" font-weight="700" fill="#7a5130" text-anchor="middle">FLOUR</text>
<rect x="234" y="250" width="60" height="7" rx="3.5" fill="${BLOCK}"/><rect x="226" y="252" width="10" height="3" rx="1.5" fill="#9a6a40"/><rect x="292" y="252" width="10" height="3" rx="1.5" fill="#9a6a40"/>
<rect x="212" y="306" width="144" height="10" rx="1.5" fill="#f4f1ea" stroke="#c9c2b4" stroke-width="1"/><rect x="216" y="316" width="136" height="3" fill="#000" opacity=".15"/>
<rect x="218" y="316" width="132" height="138" fill="${cab}"/>
${door(cab, line, 222, 320, 124, 22)}${pull(284, 331, 18)}
${door(cab, line, 222, 346, 61, 104)}${door(cab, line, 285, 346, 61, 104)}${knob(276, 360)}${knob(292, 360)}
<rect x="218" y="452" width="132" height="16" fill="#3b2f28"/>`;
  return clock + rail + cart + hoosier;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [50, 120], y: [236, 236] }, // fridge top
      { x: [200, 348], y: [184, 184] }, // hutch upper shelf
      { x: [200, 306], y: [258, 258] }, // hutch lower shelf, beside the canisters
      { x: [190, 358], y: [334, 334] }, // hutch counter
    ],
    right: [
      { x: [54, 182], y: [372, 372] }, // cart top
      { x: [230, 338], y: [306, 306] }, // hoosier worktop
    ],
  },
};
