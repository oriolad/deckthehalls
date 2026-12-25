// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// Left: a linen cabinet with rolled towels, a wicker hamper under a whale picture, and a step stool up to the sink.
// Right: bath toy shelves under a bunting, a striped hamper, and a toilet with its paper roll.
const BAND = ['#6fc3d8', '#f2c14e', '#e8495a', '#5fb3a1'];
const WHITE = '#fbfcfd';
const LINE = '#cfd8de';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".2"/>`;
const knob = (x, y, c) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width=".8"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#fff" opacity=".6"/>`;

/** A rolled towel seen end-on: a spiral of its colour. */
const roll = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#000" stroke-opacity=".2" stroke-width="1"/><path d="M${x} ${y}m-${r * 0.5} 0a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.5} ${r * 0.5}" stroke="#000" stroke-opacity=".2" stroke-width="1.2" fill="none"/>`;

/** Tall linen cabinet: towels in the upper cubby, an empty cubby for toys (top 346, floor 420), a drawer. */
const cabinet = `${shadow(112, 66)}<rect x="52" y="260" width="120" height="202" fill="${WHITE}" stroke="${LINE}" stroke-width="1.2"/>
<rect x="60" y="268" width="104" height="72" fill="#e6edf1"/><rect x="60" y="346" width="104" height="74" fill="#e6edf1"/><rect x="60" y="268" width="104" height="4" fill="#000" opacity=".08"/><rect x="60" y="346" width="104" height="4" fill="#000" opacity=".08"/>
${roll(76, 326, 13, BAND[0])}${roll(102, 326, 13, BAND[2])}${roll(128, 326, 13, BAND[3])}${roll(150, 330, 9, BAND[1])}${roll(89, 302, 13, BAND[1])}${roll(115, 302, 13, BAND[0])}${roll(140, 306, 9, BAND[2])}
<rect x="56" y="340" width="112" height="6" fill="${WHITE}" stroke="${LINE}" stroke-width="1"/><rect x="56" y="420" width="112" height="6" fill="${WHITE}" stroke="${LINE}" stroke-width="1"/>
<rect x="60" y="430" width="104" height="26" rx="2" fill="${WHITE}" stroke="${LINE}" stroke-width="1"/>${knob(112, 443, BAND[2])}
<rect x="46" y="252" width="132" height="8" rx="2" fill="${WHITE}" stroke="${LINE}" stroke-width="1"/><rect x="52" y="260" width="120" height="3" fill="#000" opacity=".1"/>
<rect x="52" y="456" width="120" height="8" fill="#e6edf1" stroke="${LINE}" stroke-width="1"/><path d="M58 464h8l-1 9h-6Z M158 464h8l-1 9h-6Z" fill="${LINE}"/>
<rect x="164" y="268" width="5" height="190" fill="#000" opacity=".06"/>`;

/** A wicker hamper with a domed lid and a stripy sock poking out. */
const wicker = (x) => `${shadow(x, 36)}<path d="M${x - 32} 404H${x + 32}L${x + 27} 472H${x - 27}Z" fill="#d9b77e" stroke="#a9844d" stroke-width="1.2" stroke-linejoin="round"/>
<path d="${[416, 428, 440, 452, 464].map((y) => `M${x - 31} ${y}H${x + 31}`).join('')}" stroke="#a9844d" stroke-width="1" opacity=".7"/>
<path d="${[-20, -8, 4, 16].map((d, i) => [416, 428, 440, 452].map((y, j) => `M${x + d + ((i + j) % 2) * 6} ${y}v12`).join('')).join('')}" stroke="#a9844d" stroke-width="1" opacity=".45"/>
<path d="M${x - 34} 406Q${x} 386 ${x + 34} 406Z" fill="#e4c48d" stroke="#a9844d" stroke-width="1.2" stroke-linejoin="round"/><circle cx="${x}" cy="393" r="4" fill="#a9844d"/>
<rect x="${x - 34}" y="404" width="68" height="5" rx="2" fill="#c9a46a" stroke="#a9844d" stroke-width="1"/><rect x="${x + 14}" y="410" width="10" height="60" fill="#000" opacity=".06"/>
<path d="M${x + 12} 406q2 14 -6 22l-6 -3q6 -6 4 -19Z" fill="${BAND[3]}" stroke="#3d8a7a" stroke-width=".8"/><path d="M${x + 4.6} 418l7 1.6M${x + 2.6} 423l6 2" stroke="#fff" stroke-width="1.6"/>`;

/** A framed whale spouting over the waves. */
const whale = `<rect x="194" y="232" width="84" height="64" rx="3" fill="${BAND[2]}" stroke="#b8323f" stroke-width="1.2"/><rect x="201" y="239" width="70" height="50" fill="#eaf6fb"/>
<path d="M201 276q6 -5 12 0t12 0t12 0t12 0t12 0t10 0V289H201Z" fill="${BAND[0]}"/><path d="M216 272q4 -16 24 -16q16 0 20 10l8 -6q-2 10 -6 12q-14 6 -46 0Z" fill="#4f78c9"/><circle cx="235" cy="265" r="1.6" fill="#1f2a44"/>
<path d="M232 252q-2 -6 -6 -7M232 252q0 -6 2 -9M232 252q3 -5 7 -5" stroke="${BAND[0]}" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="194" y="296" width="84" height="3" fill="#000" opacity=".12"/>`;

/** A two-step stool, ready to climb up to the sink; its top step is 416. */
const stool = (() => {
  const c = BAND[1];
  const e = '#c79a2b';
  return `${shadow(336, 46)}<path d="M302 424V470h10V424Z M360 424V470h10V424Z" fill="${c}" stroke="${e}" stroke-width="1"/>
<rect x="298" y="416" width="76" height="9" rx="2" fill="${c}" stroke="${e}" stroke-width="1.2"/><rect x="298" y="416" width="76" height="2.4" rx="1" fill="#fff" opacity=".35"/>
<rect x="292" y="446" width="88" height="9" rx="2" fill="${c}" stroke="${e}" stroke-width="1.2"/><rect x="292" y="446" width="88" height="2.4" rx="1" fill="#fff" opacity=".35"/><rect x="296" y="455" width="80" height="3" fill="#000" opacity=".12"/>
<polygon transform="translate(336 436)" points="0,-7 2,-2 7,-2 3,1 4.5,6.5 0,3 -4.5,6.5 -3,1 -7,-2 -2,-2" fill="#fff" opacity=".75"/>`;
})();

/** A floating shelf from x0 to x1 with its top at y, on two little brackets. */
const shelf = (x0, x1, y) => `<path d="M${x0 + 10} ${y + 6}V${y + 18}L${x0 + 22} ${y + 6}Z M${x1 - 10} ${y + 6}V${y + 18}L${x1 - 22} ${y + 6}Z" fill="#e6edf1" stroke="${LINE}" stroke-width="1" stroke-linejoin="round"/>
<rect x="${x0}" y="${y}" width="${x1 - x0}" height="6" rx="2" fill="${WHITE}" stroke="${LINE}" stroke-width="1"/><rect x="${x0 + 4}" y="${y + 6}" width="${x1 - x0 - 8}" height="2.4" fill="#000" opacity=".1"/>`;

/** Pennant bunting swagging over the toy shelves. */
const bunting = (() => {
  const flags = Array.from({ length: 7 }, (_, i) => {
    const x = 66 + i * 20;
    const y = 192 + Math.round(9 * Math.sin((Math.PI * (i + 0.5)) / 7));
    return `<path d="M${x} ${y}h14l-7 14Z" fill="${BAND[i % 4]}" stroke="#000" stroke-opacity=".15" stroke-width=".8"/>`;
  }).join('');
  return `<path d="M58 190Q128 212 198 190" stroke="#8a9aa4" stroke-width="1.2" fill="none"/><circle cx="58" cy="190" r="2" fill="#8a9aa4"/><circle cx="198" cy="190" r="2" fill="#8a9aa4"/>${flags}`;
})();

/** A fabric hamper in deck-chair stripes. */
const stripy = (x) => {
  const stripes = [-24, -8, 8].map((d) => `<path d="M${x + d} 410H${x + d + 8}L${x + d + 7} 472H${x + d + 1}Z" fill="#fff" opacity=".55"/>`).join('');
  return `${shadow(x, 34)}<path d="M${x - 30} 408H${x + 30}L${x + 26} 472H${x - 26}Z" fill="${BAND[0]}" stroke="#3f8fa6" stroke-width="1.2" stroke-linejoin="round"/>${stripes}
<path d="M${x - 30} 408Q${x - 16} 418 ${x} 408Q${x + 16} 418 ${x + 30} 408" fill="none" stroke="#3f8fa6" stroke-width="1"/><path d="M${x - 33} 404H${x + 33}" stroke="${WHITE}" stroke-width="7" stroke-linecap="round"/>
<path d="M${x - 33} 400.5H${x + 33}M${x - 33} 407.5H${x + 33}" stroke="${LINE}" stroke-width="1"/><path d="M${x - 12} 402q4 -16 16 -14q4 6 -4 14Z" fill="${BAND[2]}" stroke="#b8323f" stroke-width=".8"/>`;
};

/** The toilet, front on: its tank lid is 332. */
const toilet = `${shadow(300, 50)}<rect x="266" y="340" width="68" height="56" rx="4" fill="${WHITE}" stroke="${LINE}" stroke-width="1.2"/><rect x="262" y="332" width="76" height="9" rx="3" fill="${WHITE}" stroke="${LINE}" stroke-width="1.2"/>
<rect x="272" y="350" width="14" height="5" rx="2.5" fill="#b8c2cc" stroke="#8a96a1" stroke-width=".8"/><rect x="322" y="344" width="7" height="48" fill="#000" opacity=".05"/>
<path d="M260 404H340Q340 446 318 452L316 470H284L282 452Q260 446 260 404Z" fill="${WHITE}" stroke="${LINE}" stroke-width="1.2" stroke-linejoin="round"/><path d="M322 410Q330 438 312 448" stroke="#000" stroke-opacity=".06" stroke-width="6" fill="none"/>
<rect x="256" y="396" width="88" height="10" rx="5" fill="${BAND[0]}" stroke="#3f8fa6" stroke-width="1.2"/><rect x="262" y="397.5" width="60" height="2.6" rx="1.3" fill="#fff" opacity=".4"/>`;

/** A loo roll on its wall holder. */
const paper = `<rect x="212" y="380" width="4" height="12" rx="1" fill="#b8c2cc"/><rect x="248" y="380" width="4" height="12" rx="1" fill="#b8c2cc"/><rect x="212" y="384" width="40" height="4" rx="2" fill="#b8c2cc" stroke="#8a96a1" stroke-width=".8"/>
<rect x="216" y="378" width="32" height="20" rx="3" fill="#fff" stroke="${LINE}" stroke-width="1"/><path d="M216 396h12v10l-6 2 -6 -2Z" fill="#fff" stroke="${LINE}" stroke-width="1"/>`;

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `${whale}${cabinet}${wicker(236)}${stool}`,
  right: () => `${bunting}${shelf(60, 196, 232)}${shelf(60, 196, 312)}${stripy(128)}${paper}${toilet}`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [66, 158], y: [252, 252] }, // top of the linen cabinet
      { x: [74, 150], y: [420, 420] }, // the cabinet's empty cubby
      { x: [314, 358], y: [416, 416] }, // step stool
    ],
    right: [
      { x: [76, 180], y: [232, 232] }, // upper toy shelf
      { x: [76, 180], y: [312, 312] }, // lower toy shelf
      { x: [276, 324], y: [332, 332] }, // toilet tank lid
    ],
  },
};
