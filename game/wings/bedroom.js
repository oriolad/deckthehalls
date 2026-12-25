import { tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.

const BRASS = '#c9a227';
const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${BRASS}"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r=".9" fill="#f3dc85"/>`;

/** Left: an embroidery hoop, a basket with a rolled-up blanket, and a dresser with a tall arched mirror. */
function left(wood) {
  const dark = tone(wood, 0.62);
  const light = tone(wood, 1.4);
  const hoop = `<path d="M74 178V196" stroke="#8a6d1c" stroke-width="1"/><circle cx="74" cy="176" r="2" fill="#8a8f96"/>
<circle cx="74" cy="226" r="28" fill="#f4ecdc" stroke="${light}" stroke-width="5"/><circle cx="74" cy="226" r="28" fill="none" stroke="${dark}" stroke-width="1" opacity=".6"/><rect x="70" y="194" width="8" height="6" rx="1.5" fill="${BRASS}"/>
<path d="M74 210l4.4 9.6 10.4 1.2 -7.8 7 2.2 10.2 -9.2 -5.2 -9.2 5.2 2.2 -10.2 -7.8 -7 10.4 -1.2Z" fill="none" stroke="#c8303c" stroke-width="1.6" stroke-dasharray="3 1.6" stroke-linejoin="round"/>
<path d="M58 244q8 -6 16 0t16 0" stroke="#2a6a4a" stroke-width="1.6" fill="none" stroke-dasharray="3 1.6"/>`;
  const basket = `<ellipse cx="70" cy="474" rx="40" ry="4" fill="#000" opacity=".22"/>
${[[56, 390, '#b3202e', '#7a1520', '#2a6a4a'], [84, 386, '#efe4cf', '#b8a888', '#c8504a']].map(([x, y, c, edge, stripe]) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}" stroke="${edge}" stroke-width="1.2"/>
<path d="M${x - 17} ${y - 5}H${x + 17}M${x - 16} ${y + 6}H${x + 16}" stroke="${stripe}" stroke-width="2.4" opacity=".55"/>
<path d="M${x} ${y}m-10 0a10 10 0 1 1 10 10a7 7 0 1 1 -7 -7a4 4 0 1 1 4 4" stroke="${edge}" stroke-width="1.4" fill="none"/>`).join('')}
<path d="M36 404H104L98 472H42Z" fill="#c9a46a" stroke="#9a7442" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M37 416H103M38 428H102M39 440H101M40 452H100M41 464H99" stroke="#9a7442" stroke-width="1" opacity=".7"/><path d="M48 406V470M60 406V470M72 406V470M84 406V470M96 406V470" stroke="#e2c58f" stroke-width="1.4" opacity=".55"/>
<rect x="33" y="400" width="74" height="7" rx="3" fill="#b88f55" stroke="#9a7442" stroke-width="1"/>`;
  const x0 = 124;
  const x1 = 334;
  const cx = (x0 + x1) / 2;
  const drawer = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1.2"/><rect x="${x + 5}" y="${y + 4}" width="${w - 10}" height="${h - 8}" rx="1.5" fill="none" stroke="${dark}" stroke-width="1" opacity=".55"/>`;
  const dresser = `<ellipse cx="${cx}" cy="474" rx="112" ry="4" fill="#000" opacity=".22"/>
<path d="M${cx - 66} 352V240M${cx + 66} 352V240" stroke="${dark}" stroke-width="7" stroke-linecap="round"/><circle cx="${cx - 66}" cy="238" r="5.4" fill="${light}" stroke="${dark}" stroke-width="1"/><circle cx="${cx + 66}" cy="238" r="5.4" fill="${light}" stroke="${dark}" stroke-width="1"/>
<path d="M${cx - 58} 350V262Q${cx} 212 ${cx + 58} 262V350Z" fill="${wood}" stroke="${dark}" stroke-width="1.6"/>
<path d="M${cx - 50} 346V265Q${cx} 222 ${cx + 50} 265V346Z" fill="url(#mirror-g)" stroke="${dark}" stroke-width="1"/>
<path d="M${cx - 34} 300L${cx - 4} 252M${cx - 34} 330L${cx - 18} 306M${cx + 22} 334L${cx + 40} 306" stroke="#fff" stroke-width="3.4" opacity=".35" stroke-linecap="round"/>
<path d="M${x0 + 4} 462h12l-2 12h-8Z M${x1 - 16} 462h12l-2 12h-8Z" fill="${dark}"/>
<rect x="${x0}" y="358" width="${x1 - x0}" height="106" fill="${wood}" stroke="${dark}" stroke-width="1.4"/>
${drawer(x0 + 8, 366, 93, 26)}${drawer(cx + 4, 366, 93, 26)}${drawer(x0 + 8, 398, x1 - x0 - 16, 28)}${drawer(x0 + 8, 432, x1 - x0 - 16, 26)}
${knob(x0 + 54.5, 379)}${knob(cx + 50.5, 379)}${[412, 445].map((y) => `${knob(cx - 40, y)}${knob(cx + 40, y)}`).join('')}
<rect x="${x0 - 6}" y="350" width="${x1 - x0 + 12}" height="9" rx="2" fill="${light}" stroke="${dark}" stroke-width="1.2"/><rect x="${x0 - 5}" y="351" width="${x1 - x0 + 10}" height="2" rx="1" fill="#fff" opacity=".25"/>`;
  return `${hoop}${basket}${dresser}`;
}

/** Right: a tall wardrobe, a floor lamp, and a reading armchair with a plaid throw. */
function right(wood) {
  const dark = tone(wood, 0.62);
  const light = tone(wood, 1.4);
  const wx0 = 40;
  const wx1 = 176;
  const door = (x, w) => `<rect x="${x}" y="206" width="${w}" height="206" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1.2"/>
<rect x="${x + 8}" y="216" width="${w - 16}" height="96" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/><rect x="${x + 8}" y="322" width="${w - 16}" height="80" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/>`;
  const dw = (wx1 - wx0 - 20) / 2;
  const wardrobe = `<ellipse cx="${(wx0 + wx1) / 2}" cy="474" rx="76" ry="4" fill="#000" opacity=".22"/>
<path d="M${wx0 + 4} 462h12l-2 12h-8Z M${wx1 - 16} 462h12l-2 12h-8Z" fill="${dark}"/>
<rect x="${wx0}" y="196" width="${wx1 - wx0}" height="268" fill="${wood}" stroke="${dark}" stroke-width="1.4"/>
${door(wx0 + 8, dw)}${door(wx0 + 12 + dw, dw)}${knob(wx0 + 8 + dw - 7, 316)}${knob(wx0 + 12 + dw + 7, 316)}
<rect x="${wx0 + 8}" y="420" width="${wx1 - wx0 - 16}" height="36" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1.2"/><rect x="${wx0 + 14}" y="425" width="${wx1 - wx0 - 28}" height="26" rx="1.5" fill="none" stroke="${dark}" stroke-width="1" opacity=".55"/>
${knob((wx0 + wx1) / 2 - 24, 438)}${knob((wx0 + wx1) / 2 + 24, 438)}
<rect x="${wx0 - 4}" y="194" width="${wx1 - wx0 + 8}" height="5" fill="${light}"/><rect x="${wx0 - 8}" y="186" width="${wx1 - wx0 + 16}" height="9" rx="2" fill="${dark}"/><rect x="${wx0 - 8}" y="186" width="${wx1 - wx0 + 16}" height="2" rx="1" fill="${light}" opacity=".7"/>`;
  const lx = 208;
  const lamp = `<circle cx="${lx}" cy="258" r="38" fill="#ffd98a" class="halo"/>
<ellipse cx="${lx}" cy="471" rx="15" ry="4" fill="#000" opacity=".22"/><ellipse cx="${lx}" cy="468" rx="13" ry="4" fill="${BRASS}"/><rect x="${lx - 1.8}" y="270" width="3.6" height="198" fill="${BRASS}"/><rect x="${lx - 0.6}" y="270" width="1.2" height="198" fill="#f3dc85"/>
<path d="M${lx - 13} 238H${lx + 13}L${lx + 21} 272H${lx - 21}Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M${lx - 21} 272H${lx + 21}" stroke="#e8b931" stroke-width="2"/>`;
  const vel = '#7f9a7a';
  const deep = '#5a7356';
  const pale = '#9db497';
  const cx = 298;
  const arm = (x) => `<rect x="${x}" y="378" width="26" height="72" rx="10" fill="${vel}" stroke="${deep}" stroke-width="1.2"/><ellipse cx="${x + 13}" cy="384" rx="13" ry="8" fill="${pale}" stroke="${deep}" stroke-width="1"/>`;
  const chair = `<ellipse cx="${cx}" cy="474" rx="66" ry="4" fill="#000" opacity=".22"/>
<path d="M${cx - 52} 450l-3 22h7l4 -22Z M${cx + 52} 450l3 22h-7l-4 -22Z" fill="${dark}"/>
<path d="M${cx - 48} 412V352Q${cx - 48} 328 ${cx} 326Q${cx + 48} 328 ${cx + 48} 352V412Z" fill="${vel}" stroke="${deep}" stroke-width="1.2"/>
<path d="M${cx - 16} 336V404M${cx + 16} 336V404" stroke="${deep}" stroke-width="1.2" opacity=".5"/>
<rect x="${cx - 52}" y="420" width="104" height="32" rx="4" fill="${vel}" stroke="${deep}" stroke-width="1.2"/><path d="M${cx - 50} 444H${cx + 50}" stroke="${deep}" stroke-width="1" opacity=".5"/>
<rect x="${cx - 38}" y="404" width="76" height="20" rx="7" fill="${pale}" stroke="${deep}" stroke-width="1.2"/>
${arm(cx - 60)}${arm(cx + 34)}
<path d="M${cx + 30} 380Q${cx + 50} 372 ${cx + 62} 384L${cx + 58} 446Q${cx + 48} 438 ${cx + 38} 448Z" fill="#b3202e" stroke="#7a1520" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${cx + 34} 398Q${cx + 48} 392 ${cx + 60} 400M${cx + 36} 420Q${cx + 48} 414 ${cx + 59} 422M${cx + 46} 380V444" stroke="#2a6a4a" stroke-width="2.4" fill="none" opacity=".8"/>
<path d="M${cx + 40} 448v6M${cx + 46} 446v6M${cx + 52} 444v6M${cx + 57} 444v6" stroke="#b3202e" stroke-width="1.6" stroke-linecap="round"/>`;
  return `${wardrobe}${lamp}${chair}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [134, 324], y: [350, 350] }, // dresser top, in front of the mirror
    ],
    right: [
      { x: [54, 162], y: [186, 186] }, // wardrobe top
      { x: [270, 326], y: [404, 404] }, // armchair seat
    ],
  },
};
