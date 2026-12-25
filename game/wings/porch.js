// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// The house front runs on: more lit windows (wreaths in the lower ones, in the default trim and shutter colors).
// Left: a stone urn, a garden bench under the window and a carriage lamp. Right: a mailbox, a raised planter
// under the window, and a firewood rack.
const TRIM = '#f2efe8';
const SHUTTER = '#1f5a3a';
const SHUTTER_LINE = '#123622';
const IRON = '#26302f';
const STONE = '#b3ada3';
const STONE_LINE = '#8f8a84';
const SNOW = '#f4f8fc';
const shadow = (cx, rx, cy = 478) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="4" fill="#3d5470" opacity=".25"/>`;

const shutter = (x, y, h) => `<rect x="${x}" y="${y}" width="14" height="${h}" fill="${SHUTTER}" stroke="${SHUTTER_LINE}" stroke-width="1"/>
<path d="${Array.from({ length: Math.floor((h - 8) / 6) }, (_, i) => `M${x + 3} ${y + 6 + i * 6}h8`).join('')}" stroke="${SHUTTER_LINE}" stroke-width="1.4" opacity=".7"/>`;

/** A lit window in its trim between shutters, like the ones on the middle of the house. */
const win = (x, y, w, h) => `${shutter(x - 22, y - 6, h + 12)}${shutter(x + w + 8, y - 6, h + 12)}
<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" fill="${TRIM}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f3b45c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#porch-pane-g)"/>
<path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${TRIM}" stroke-width="4"/><rect x="${x - 10}" y="${y + h + 5}" width="${w + 20}" height="7" rx="1" fill="${TRIM}"/><rect x="${x - 8}" y="${y + h + 12}" width="${w + 16}" height="3" fill="#000" opacity=".18"/>
<path d="M${x - 10} ${y + h + 5}q8 -4 16 -1q10 -3 16 1q-14 3 -32 0Z M${x + w + 10} ${y + h + 5}q-8 -4 -16 -1q-8 -3 -14 1q12 3 30 0Z" fill="${SNOW}"/>`;

/** A little evergreen wreath with a red bow, hung on a window's cross bars at (x, y). */
const wreath = (x, y) => {
  const tufts = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `<circle cx="${Math.round((x + 13 * Math.cos(a)) * 10) / 10}" cy="${Math.round((y + 13 * Math.sin(a)) * 10) / 10}" r="5.4" fill="${i % 2 ? '#2a7240' : '#1f5a33'}"/>`;
  }).join('');
  const berries = [[-9, 9], [10, 7], [12, -6], [-12, -4]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="1.8" fill="#d62839"/>`).join('');
  return `<path d="M${x} ${y - 22}V${y - 15}" stroke="#b3202e" stroke-width="2"/>${tufts}${berries}
<path d="M${x} ${y + 12}l-8 -6v10Z M${x} ${y + 12}l8 -6v10Z" fill="#d62839" stroke="#8f1d2c" stroke-width=".8"/><path d="M${x - 1.6} ${y + 13}l-4 10h3l2.6 -8Z M${x + 1.6} ${y + 13}l4 10h-3l-2.6 -8Z" fill="#b3202e"/><circle cx="${x}" cy="${y + 12}" r="2.4" fill="#b3202e"/>`;
};

/** A carriage lamp on the wall, like the pair by the door. */
const lamp = (x) => `<circle cx="${x}" cy="262" r="34" fill="#ffcf7a" class="halo"/><rect x="${x - 5}" y="258" width="10" height="30" rx="2" fill="${IRON}"/>
<path d="M${x - 9} 246H${x + 9}L${x + 7} 278H${x - 7}Z" fill="#ffe7a3" stroke="${IRON}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x} 250V274" stroke="${IRON}" stroke-width="1.2"/>
<path d="M${x - 13} 247H${x + 13}L${x} 234Z" fill="${IRON}"/><path d="M${x - 10} 245.5H${x + 10}L${x} 238Z" fill="${SNOW}"/><rect x="${x - 8}" y="277" width="16" height="4" rx="1" fill="${IRON}"/>`;

/** A stone urn on a pedestal, its snowy soil level with the rim at 426. */
const urn = (x) => `${shadow(x, 30)}<rect x="${x - 20}" y="466" width="40" height="10" rx="2" fill="${STONE}" stroke="${STONE_LINE}" stroke-width="1"/><path d="M${x - 8} 466V448H${x + 8}V466Z" fill="${STONE}" stroke="${STONE_LINE}" stroke-width="1"/>
<path d="M${x - 32} 432H${x + 32}Q${x + 30} 450 ${x + 12} 452H${x - 12}Q${x - 30} 450 ${x - 32} 432Z" fill="${STONE}" stroke="${STONE_LINE}" stroke-width="1.2" stroke-linejoin="round"/><path d="M${x + 14} 434Q${x + 22} 446 ${x + 8} 450" stroke="#000" stroke-opacity=".1" stroke-width="5" fill="none"/>
<rect x="${x - 35}" y="425" width="70" height="8" rx="2" fill="#c4beb4" stroke="${STONE_LINE}" stroke-width="1"/><path d="M${x - 34} 426q10 -5 20 -2q12 -4 22 0q10 -3 26 2Z" fill="${SNOW}"/><rect x="${x - 32}" y="433" width="64" height="2" fill="#000" opacity=".15"/>`;

/** A slatted garden bench on iron ends, its seat at 428. */
const bench = (() => {
  const wood = '#8a5a36';
  const lt = '#a26a42';
  const dk = '#5a3620';
  const slat = (y, h) => `<rect x="116" y="${y}" width="168" height="${h}" rx="1.5" fill="${wood}" stroke="${dk}" stroke-width="1"/><rect x="117" y="${y}" width="166" height="1.4" fill="${lt}"/>`;
  const end = (x, s) => `<g transform="translate(${x} 0) scale(${s} 1)"><path d="M0 476V384Q0 378 6 378" stroke="${IRON}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 430Q-8 452 -4 476" stroke="${IRON}" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-6 412H16Q20 412 20 416" stroke="${IRON}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-6" cy="412" r="3.4" fill="${IRON}"/><path d="M-9 409.5q3 -3 6 0" stroke="${SNOW}" stroke-width="2.4" stroke-linecap="round"/></g>`;
  return `${shadow(200, 96)}${slat(386, 8)}${slat(398, 8)}<rect x="118" y="406" width="164" height="22" fill="#000" opacity=".12"/>${slat(428, 7)}${slat(436, 6)}
<path d="M118 386q14 -6 30 -2q20 -4 36 0q24 -4 40 -1q18 -3 30 1q16 -3 30 2Z" fill="${SNOW}"/><rect x="118" y="442" width="164" height="3" fill="#000" opacity=".18"/>
${end(120, 1)}${end(280, -1)}`;
})();

/** A post mailbox, flag up, wearing a cap of snow. */
const mailbox = (x) => `${shadow(x, 22)}<rect x="${x - 5}" y="414" width="10" height="64" fill="#6b4226" stroke="#4e2d17" stroke-width="1"/><rect x="${x}" y="414" width="5" height="64" fill="#000" opacity=".15"/>
<rect x="${x - 14}" y="412" width="28" height="6" fill="#6b4226" stroke="#4e2d17" stroke-width="1"/>
<path d="M${x - 24} 412V392Q${x - 24} 378 ${x} 378Q${x + 24} 378 ${x + 24} 392V412Z" fill="#24407a" stroke="#16264a" stroke-width="1.2"/><path d="M${x - 24} 412V392Q${x - 24} 378 ${x} 378" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>
<path d="M${x - 22} 384Q${x} 370 ${x + 22} 384Q${x + 10} 380 ${x} 382Q${x - 12} 379 ${x - 22} 384Z" fill="${SNOW}"/>
<rect x="${x - 18}" y="398" width="36" height="7" rx="1.5" fill="#f2efe8"/><path d="M${x - 13} 401.5h3M${x - 7} 401.5h3M${x - 1} 401.5h3M${x + 5} 401.5h3M${x + 11} 401.5h3" stroke="#24407a" stroke-width="2"/>
<path d="M${x + 24} 404V378" stroke="#8f1d2c" stroke-width="2.4"/><path d="M${x + 25} 378H${x + 37}V387H${x + 25}Z" fill="#d62839" stroke="#8f1d2c" stroke-width="1"/><circle cx="${x + 24}" cy="402" r="2" fill="#8f1d2c"/>`;

/** A raised stone planter under the right-hand window: snowy soil at 446, ready for bushes. */
const planter = `${shadow(200, 90)}<rect x="116" y="446" width="168" height="32" fill="${STONE}" stroke="${STONE_LINE}" stroke-width="1.2"/>
<path d="M116 462H284${[0, 1, 2, 3, 4].map((i) => `M${136 + i * 32} 446V462M${152 + i * 32} 462V478`).join('')}" stroke="${STONE_LINE}" stroke-width="1"/><rect x="116" y="474" width="168" height="4" fill="#000" opacity=".12"/>
<rect x="112" y="441" width="176" height="7" rx="1.5" fill="#c4beb4" stroke="${STONE_LINE}" stroke-width="1"/><rect x="116" y="448" width="168" height="2.4" fill="#000" opacity=".15"/>
<path d="M128 440l-4 -14M126 432l-5 -3M262 440l3 -12M264 434l4 -3M196 438l-2 -9" stroke="#6b4226" stroke-width="1.4" stroke-linecap="round"/>
<path d="M114 442q14 -6 30 -2q18 -4 34 0q20 -5 40 -1q18 -3 34 0q18 -4 34 3Z" fill="${SNOW}"/>`;

/** A rack of split firewood, snow along the top. */
const woodpile = (() => {
  const logs = [];
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 4; i++) {
      const x = 310 + i * 19 + (row % 2) * 4;
      const y = 462 - row * 18;
      logs.push(`<circle cx="${x}" cy="${y}" r="9" fill="#c79a6b" stroke="#6b4226" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="4.6" fill="none" stroke="#a87a4e" stroke-width="1"/><circle cx="${x + 0.5}" cy="${y}" r="1.2" fill="#a87a4e"/>`);
    }
  }
  return `${shadow(338, 50)}<path d="M296 476V390M380 476V390" stroke="${IRON}" stroke-width="4" stroke-linecap="round"/>${logs.join('')}<path d="M294 474H382" stroke="${IRON}" stroke-width="4" stroke-linecap="round"/>
<path d="M300 402q8 -10 18 -6q10 -6 20 -1q12 -6 20 0q10 -5 18 4q-4 3 -76 3Z" fill="${SNOW}"/><circle cx="296" cy="389" r="3" fill="${IRON}"/><circle cx="380" cy="389" r="3" fill="${IRON}"/>`;
})();

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `${win(118, 90, 56, 70)}${win(226, 90, 56, 70)}${win(168, 228, 64, 108)}${wreath(200, 282)}${lamp(320)}${urn(58)}${bench}`,
  right: () => `${win(118, 90, 56, 70)}${win(226, 90, 56, 70)}${win(168, 228, 64, 108)}${wreath(200, 282)}${mailbox(54)}${planter}${woodpile}`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [38, 78], y: [426, 426] }, // in the stone urn
      { x: [132, 268], y: [428, 428] }, // garden bench seat
    ],
    right: [
      { x: [130, 270], y: [444, 444] }, // raised planter
    ],
  },
};
