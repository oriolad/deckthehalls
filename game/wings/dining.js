import { tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.

const BRASS = '#c9a227';
const r1 = (v) => Math.round(v * 10) / 10;
const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${BRASS}"/>`;
const panel = (wood, dark, x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1.6"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/>`;
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
// A china plate standing on y against the back of a shelf.
const plate = (cx, y, r, rim) => `<circle cx="${cx}" cy="${y - r}" r="${r}" fill="#fbfaf6" stroke="#c9c2b4" stroke-width="1"/><circle cx="${cx}" cy="${y - r}" r="${r - 5}" fill="none" stroke="${rim}" stroke-width="2"/><circle cx="${cx}" cy="${y - r}" r="${r1(r * 0.35)}" fill="${rim}" opacity=".25"/>`;
// A gilt-framed winter landscape: snowy hills, pines and a moon, with a lit cabin in the `cabin` one.
const cabinArt = (x, y) => `<path d="M${x - 16} ${y - 18}l16 -14 16 14Z" fill="#7a1f2b"/><rect x="${x - 13}" y="${y - 18}" width="26" height="20" fill="#8a5a36"/>
<rect x="${x - 8}" y="${y - 13}" width="7" height="7" fill="#ffd98a"/><rect x="${x + 3}" y="${y - 10}" width="6" height="12" fill="#5a3a22"/><path d="M${x - 18} ${y - 18}l18 -16 18 16" fill="none" stroke="#eef4fb" stroke-width="3" stroke-linecap="round"/>`;
const painting = (x, y, w, h, cabin) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${BRASS}" stroke="#a8841c" stroke-width="1.4"/>
<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" fill="#2a4478"/>
<circle cx="${x + w - 30}" cy="${y + 28}" r="8" fill="#fdf3c8"/>
<path d="M${x + 8} ${r1(y + h * 0.66)}Q${r1(x + w * 0.3)} ${r1(y + h * 0.5)} ${r1(x + w * 0.55)} ${r1(y + h * 0.64)}T${x + w - 8} ${r1(y + h * 0.6)}V${y + h - 8}H${x + 8}Z" fill="#eef4fb"/>
${[[0.22, 0.62, 18], [0.32, 0.6, 24], ...(cabin ? [] : [[0.72, 0.64, 16]])].map(([fx, fy, s]) => `<path d="M${r1(x + w * fx)} ${r1(y + h * fy - s * 1.6)}l${s / 2} ${r1(s * 1.6)}h${-s}Z" fill="#23783f"/>`).join('')}${cabin ? cabinArt(Math.round(x + w * 0.68), Math.round(y + h * 0.7)) : ''}
<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="none" stroke="#e8c95a" stroke-width="1.2"/>`;
// A tall brass candlestick standing on y, its candle lit.
const candlestick = (x, y) => `<circle cx="${x}" cy="${y - 78}" r="18" fill="#ffcf7a" class="halo"/>
<path d="M${x - 11} ${y}h22l-4 -6h-14Z" fill="${BRASS}"/><path d="M${x - 2.5} ${y - 6}V${y - 40}h5V${y - 6}Z" fill="${BRASS}"/><ellipse cx="${x}" cy="${y - 24}" rx="5" ry="2.6" fill="#a8841c"/>
<path d="M${x - 8} ${y - 40}h16l-3 -4h-10Z" fill="${BRASS}"/><rect x="${x - 3.5}" y="${y - 70}" width="7" height="26" rx="1.5" fill="#f7f0e0"/><rect x="${x - 3.5}" y="${y - 70}" width="2.4" height="26" fill="#fff" opacity=".6"/>
<path class="flame" d="M${x} ${y - 84}C${x + 4} ${y - 78} ${x + 4} ${y - 72} ${x} ${y - 71}C${x - 4} ${y - 72} ${x - 4} ${y - 78} ${x} ${y - 84}Z" fill="#ffb02e"/>`;

// Left: a brass bar cart under a winter painting, and a china cabinet with open shelves of plates.
function left(wood) {
  const dark = tone(wood, 0.7);
  const inside = tone(wood, 0.4);
  const shelf = (y) => `<rect x="214" y="${y}" width="126" height="5" fill="${tone(wood, 1.3)}"/><rect x="214" y="${y}" width="126" height="1.4" fill="${tone(wood, 1.65)}"/>`;
  const bottle = (x, h, fill) => `<rect x="${x}" y="${432 - h}" width="12" height="${h}" rx="3" fill="${fill}"/><rect x="${x + 4}" y="${432 - h - 12}" width="4" height="14" fill="${fill}"/><rect x="${x + 3.5}" y="${432 - h - 15}" width="5" height="4" rx="1" fill="${BRASS}"/><rect x="${x + 2}" y="${432 - h + 10}" width="8" height="10" fill="#f3ead8"/>`;
  const tray = (y) => `<rect x="36" y="${y}" width="124" height="5" rx="1.5" fill="#cfe2e6" opacity=".9"/><rect x="34" y="${y - 3}" width="128" height="3" rx="1.5" fill="${BRASS}"/>`;
  const cart = `${shadow(98, 66)}${painting(36, 196, 124, 96)}
<path d="M40 360V456M156 360V456" stroke="${BRASS}" stroke-width="4"/><path d="M156 360q0 -18 16 -18" fill="none" stroke="${BRASS}" stroke-width="3.4" stroke-linecap="round"/>
${bottle(52, 22, '#2e6b3e')}${bottle(70, 18, '#7a1f2b')}
<path d="M98 432h22l-3 -16q8 -10 0 -20h-16q-8 10 0 20Z" fill="#dfeef2" opacity=".8" stroke="#a9bcc2" stroke-width="1"/><path d="M103 416h12l-1 14h-10Z" fill="#b5651d" opacity=".8"/><circle cx="109" cy="391" r="4" fill="#dfeef2" stroke="#a9bcc2" stroke-width="1"/>
${tray(432)}${tray(372)}
${[42, 154].map((x) => `<circle cx="${x}" cy="461" r="9" fill="#2c3034"/><circle cx="${x}" cy="461" r="3" fill="${BRASS}"/>`).join('')}`;
  const cabinet = `${shadow(277, 90)}
<path d="M196 76Q277 44 358 76Z" fill="${wood}" stroke="${dark}" stroke-width="1.6"/><circle cx="277" cy="64" r="5" fill="${BRASS}"/>
<rect x="192" y="76" width="170" height="10" rx="2" fill="${dark}"/>
<rect x="198" y="86" width="158" height="238" fill="${wood}"/><rect x="206" y="92" width="142" height="232" fill="${inside}"/>
${plate(236, 166, 22, '#24407a')}${plate(277, 166, 24, '#b3202e')}${plate(318, 166, 22, '#24407a')}${shelf(166)}
${plate(230, 243, 16, '#2e9e55')}${plate(324, 243, 16, '#2e9e55')}${shelf(243)}
<rect x="214" y="92" width="2" height="228" fill="#fff" opacity=".08"/>
<rect x="192" y="320" width="170" height="8" rx="2" fill="${dark}"/>
${panel(wood, dark, 198, 328, 79, 22)}${panel(wood, dark, 277, 328, 79, 22)}${knob(237, 339)}${knob(316, 339)}
${panel(wood, dark, 198, 350, 79, 102)}${panel(wood, dark, 277, 350, 79, 102)}${knob(270, 366)}${knob(284, 366)}
<rect x="200" y="452" width="8" height="14" fill="${dark}"/><rect x="346" y="452" width="8" height="14" fill="${dark}"/>`;
  return cart + cabinet;
}

// Right: a long buffet with lit candlesticks, a painting between brass sconces above it.
function right(wood) {
  const dark = tone(wood, 0.7);
  const sconce = (x) => `<circle cx="${x}" cy="196" r="26" fill="#ffcf7a" class="halo"/><path d="M${x} 230V212" stroke="${BRASS}" stroke-width="3"/><path d="M${x - 8} 232h16l-2 6h-12Z" fill="${BRASS}"/>
<path d="M${x - 10} 212L${x - 6} 190H${x + 6}L${x + 10} 212Z" fill="#f4e6c8" stroke="#d8c59a" stroke-width="1"/>`;
  const buffet = `${shadow(200, 160)}
<rect x="40" y="352" width="320" height="9" rx="2" fill="${dark}"/><rect x="40" y="352" width="320" height="2" fill="#fff" opacity=".12"/>
${panel(wood, dark, 46, 361, 103, 22)}${panel(wood, dark, 149, 361, 102, 22)}${panel(wood, dark, 251, 361, 103, 22)}${knob(97, 372)}${knob(200, 372)}${knob(302, 372)}
${panel(wood, dark, 46, 383, 103, 66)}${panel(wood, dark, 149, 383, 102, 66)}${panel(wood, dark, 251, 383, 103, 66)}${knob(141, 400)}${knob(200, 400)}${knob(259, 400)}
<path d="M52 449h10l-2 17h-6ZM338 449h10l-2 17h-6Z" fill="${dark}"/>`;
  return `${painting(126, 150, 148, 116, true)}${sconce(92)}${sconce(308)}${buffet}${candlestick(70, 352)}${candlestick(330, 352)}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [50, 146], y: [369, 369] }, // bar cart top tray
      { x: [216, 338], y: [166, 166] }, // china cabinet upper shelf
      { x: [216, 338], y: [243, 243] }, // china cabinet lower shelf
      { x: [210, 344], y: [320, 320] }, // china cabinet ledge
    ],
    right: [{ x: [96, 304], y: [352, 352] }], // buffet top, between the candlesticks
  },
};
