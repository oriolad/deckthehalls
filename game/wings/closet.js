import { tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// Left: a fashion sketch over an open shoe rack, and a hat stand hung with a hat, a handbag and a scarf.
// Right: a cheval mirror, a chest of drawers under a cameo portrait, and a velvet pouf.

const GOLD = '#c9a227';
const POLE = '#5a3620'; // the dress form's stand wood
const VELVET = '#7a1f2b';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;

/** A pair of shoes standing on `y`, heels at `x`: the far one darker, peeking out behind. */
const pair = (shoe) => (x, y, c) => `${shoe(x + 7, y, tone(c, 0.72))}${shoe(x, y, c)}`;
const pumps = pair((x, y, c) => `<path d="M${x} ${y - 16}Q${x + 6} ${y - 12} ${x + 10} ${y - 9}Q${x + 17} ${y - 6} ${x + 23} ${y - 6}Q${x + 27} ${y - 5} ${x + 27} ${y}H${x + 8}Q${x + 6} ${y - 6} ${x + 3} ${y - 7}L${x + 2.4} ${y}H${x + 0.8}Z" fill="${c}"/>`);
const boots = pair((x, y, c) => `<path d="M${x} ${y - 27}H${x + 10}V${y - 9}Q${x + 11} ${y - 6} ${x + 16} ${y - 6}H${x + 21}Q${x + 25} ${y - 5} ${x + 25} ${y}H${x}Z" fill="${c}"/><rect x="${x}" y="${y - 2}" width="25" height="2" fill="#000" opacity=".3"/>`);
const flats = pair((x, y, c) => `<path d="M${x} ${y}Q${x} ${y - 9} ${x + 6} ${y - 9}Q${x + 13} ${y - 6} ${x + 22} ${y - 5}Q${x + 26} ${y - 4} ${x + 26} ${y}Z" fill="${c}"/><circle cx="${x + 17}" cy="${y - 6}" r="1.6" fill="${GOLD}"/>`);

function left(cream) {
  const edge = tone(cream, 0.86);
  const shelf = (y) => `<rect x="48" y="${y + 5}" width="144" height="3" fill="#000" opacity=".15"/><rect x="48" y="${y}" width="144" height="5" fill="${cream}" stroke="${edge}" stroke-width=".8"/>`;
  const rack = `${shadow(120, 86)}<rect x="48" y="356" width="144" height="108" fill="#000" opacity=".22"/>
<rect x="40" y="356" width="8" height="110" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="192" y="356" width="8" height="110" fill="${cream}" stroke="${edge}" stroke-width="1"/>
${shelf(390)}${shelf(428)}<rect x="40" y="462" width="160" height="8" fill="${edge}"/><rect x="40" y="463" width="160" height="1.4" fill="${GOLD}"/>
<rect x="36" y="350" width="168" height="8" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="36" y="350" width="168" height="2" rx="1" fill="#fff" opacity=".5"/><rect x="40" y="356" width="160" height="1.6" fill="${GOLD}"/>
${pumps(54, 390, '#c0283a')}${pumps(102, 390, '#d8b74a')}${pumps(150, 390, '#2b2522')}
${boots(54, 428, '#7a4a2c')}${flats(104, 428, '#f28fb0')}${flats(152, 428, '#1f6b47')}
${flats(54, 462, '#f4f6fa')}${boots(106, 462, '#2b2522')}${pumps(152, 462, VELVET)}`;
  // A dress sketch pinned in a gold frame above the rack.
  const sketch = `<rect x="74" y="182" width="92" height="94" rx="2" fill="${GOLD}" stroke="#8a6d1c" stroke-width="1"/><rect x="81" y="189" width="78" height="80" fill="#fbf6ea"/>
<circle cx="120" cy="201" r="4" fill="none" stroke="#5a4a3a" stroke-width="1"/><path d="M120 205V209M113 213L104 232M127 213L136 232" stroke="#5a4a3a" stroke-width="1" fill="none"/>
<path d="M113 209H127L124 228H116Z" fill="#c0283a"/><path d="M116 228L100 262H140L124 228Z" fill="#c0283a"/><path d="M100 262Q120 266 140 262" stroke="#8f1d2c" stroke-width="1.4" fill="none"/>
<path d="M108 246L132 246" stroke="#fff" stroke-opacity=".4" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M89 264Q94 258 99 264" stroke="#5a4a3a" stroke-width=".8" fill="none" opacity=".6"/>`;
  // The hat stand: tripod feet, a turned pole, curled hooks hung with a hat, a handbag and a scarf.
  const hooks = [210, 236].map((y) => `<path d="M310 ${y}Q296 ${y} 292 ${y - 8}M310 ${y}Q324 ${y} 328 ${y - 8}" stroke="${GOLD}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
  const stand = `${shadow(310, 34)}<path d="M310 440L282 470M310 440L338 470M310 440V474" stroke="${POLE}" stroke-width="5" stroke-linecap="round"/>
<circle cx="282" cy="470" r="2.6" fill="${GOLD}"/><circle cx="338" cy="470" r="2.6" fill="${GOLD}"/>
<rect x="306.5" y="194" width="7" height="250" fill="${POLE}"/><rect x="310.5" y="194" width="3" height="250" fill="#000" opacity=".2"/>
<rect x="304" y="300" width="12" height="6" rx="2" fill="${GOLD}"/><rect x="304" y="420" width="12" height="6" rx="2" fill="${GOLD}"/><circle cx="310" cy="190" r="7" fill="${POLE}"/><circle cx="308" cy="188" r="2" fill="#a26a42"/>${hooks}
<path d="M282 252Q292 216 302 252" stroke="#2b2522" stroke-width="2" fill="none"/>
<rect x="276" y="250" width="32" height="26" rx="5" fill="${VELVET}" stroke="#5e1420" stroke-width="1"/><path d="M276 258H308" stroke="#5e1420" stroke-width="1"/><rect x="289" y="255" width="6" height="6" rx="1" fill="${GOLD}"/>
<path d="M326 200Q336 200 336 214L340 330H326L322 214Q322 206 326 200Z" fill="#9b2335"/><path d="M325 226H337M325 262H338.5M326 298H339.5" stroke="#f3ece0" stroke-width="3" opacity=".8"/>
<path d="M328 330V338M331.5 330V338M335 330V338M338.5 330V338" stroke="#9b2335" stroke-width="1.4"/>
<path d="M278 197Q278 180 290 180Q302 180 302 197Z" fill="#2b2522"/><rect x="278" y="191" width="24" height="5" fill="#c0283a"/><ellipse cx="290" cy="198" rx="24" ry="5" fill="#2b2522"/>
<ellipse cx="284" cy="197" rx="10" ry="1.4" fill="#fff" opacity=".15"/>`;
  return `${sketch}${rack}${stand}`;
}

function right(cream) {
  const edge = tone(cream, 0.86);
  // The cheval mirror: a tall oval swung between two posts on splayed feet.
  const post = (x) => `<rect x="${x - 3}" y="232" width="6" height="234" fill="${cream}" stroke="${edge}" stroke-width="1"/><circle cx="${x}" cy="228" r="5" fill="${GOLD}"/>
<path d="M${x - 16} 470Q${x} 456 ${x + 16} 470Z" fill="${cream}" stroke="${edge}" stroke-width="1"/><circle cx="${x}" cy="300" r="3.6" fill="${GOLD}"/>`;
  const mirror = `${shadow(100, 58)}${post(56)}${post(144)}<rect x="56" y="438" width="88" height="5" fill="${cream}" stroke="${edge}" stroke-width=".8"/>
<ellipse cx="100" cy="300" rx="42" ry="108" fill="${cream}" stroke="${edge}" stroke-width="1.2"/><ellipse cx="100" cy="300" rx="35" ry="101" fill="url(#mirror-g)" stroke="${GOLD}" stroke-width="1.4"/>
<path d="M80 250L104 214M78 290L114 236M98 384L118 352" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><polygon points="100,186 104,192 100,198 96,192" fill="${GOLD}"/>`;
  const drawer = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1.2"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="1.5" fill="none" stroke="${edge}" stroke-width=".8"/>
<rect x="${x + w / 2 - 6}" y="${y + h / 2 - 1.4}" width="12" height="2.8" rx="1.4" fill="${GOLD}"/>`;
  const chest = `${shadow(240, 70)}<rect x="180" y="342" width="122" height="114" fill="${cream}" stroke="${edge}" stroke-width="1.2"/>
${drawer(185, 347, 55, 28)}${drawer(242, 347, 55, 28)}${drawer(185, 378, 112, 36)}${drawer(185, 417, 112, 36)}
<rect x="174" y="336" width="134" height="7" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="180" y="343" width="122" height="3" fill="#000" opacity=".12"/>
<path d="M184 456H192L191 470H186Z M290 456H298L296 470H291Z" fill="${edge}"/><rect x="185.5" y="467" width="6" height="3" fill="${GOLD}"/><rect x="290.5" y="467" width="6" height="3" fill="${GOLD}"/>`;
  // A cameo silhouette in an oval gold frame above the chest.
  const cameo = `<ellipse cx="241" cy="220" rx="31" ry="39" fill="${GOLD}" stroke="#8a6d1c" stroke-width="1"/><ellipse cx="241" cy="220" rx="25" ry="33" fill="${VELVET}"/>
<clipPath id="wing-closet-cameo"><ellipse cx="241" cy="220" rx="25" ry="33"/></clipPath><circle cx="232" cy="207" r="6" fill="#f3ece0"/>
<path d="M238 228Q228 214 236 203Q244 196 252 201L256 208L259 214L256 216L257 220L255 222L255 226Q252 229 248 229L249 236Q258 242 262 256H220Q230 244 238 236Z" fill="#f3ece0" clip-path="url(#wing-closet-cameo)"/>
<path d="M246 238Q250 242 252 240" stroke="${VELVET}" stroke-width="1" fill="none"/><circle cx="241" cy="180" r="3" fill="${GOLD}"/>`;
  // A tufted velvet pouf with gold piping.
  const pouf = `${shadow(346, 40)}<path d="M310 436Q310 430 346 430Q382 430 382 436V460Q382 468 346 468Q310 468 310 460Z" fill="${VELVET}" stroke="#5e1420" stroke-width="1"/>
<path d="M322 438V464M334 438V467M358 438V467M370 438V464" stroke="#5e1420" stroke-width="1" opacity=".5"/><path d="M310 460Q346 470 382 460" stroke="${GOLD}" stroke-width="1.6" fill="none"/>
<ellipse cx="346" cy="433" rx="36" ry="7" fill="#9b2335" stroke="${GOLD}" stroke-width="1.6"/><circle cx="346" cy="433" r="2" fill="#5e1420"/><ellipse cx="338" cy="431" rx="16" ry="2" fill="#fff" opacity=".12"/>
<rect x="318" y="466" width="5" height="4" fill="${GOLD}"/><rect x="369" y="466" width="5" height="4" fill="${GOLD}"/>`;
  return `${mirror}${cameo}${chest}${pouf}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [52, 188], y: [350, 350] }, // top of the shoe rack
    ],
    right: [
      { x: [190, 292], y: [336, 336] }, // chest of drawers
      { x: [326, 366], y: [430, 430] }, // velvet pouf
    ],
  },
};
