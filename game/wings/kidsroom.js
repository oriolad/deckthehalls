// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// Left: a striped play teepee, and a toy chest under an ABC poster.
// Right: an easel with a painting, a rocking horse under a cloud shelf, and a little desk with a lamp.

// The middle section's painted-furniture creams and toy-box brights.
const CREAM = '#f3ece0';
const EDGE = '#cdbd9f';
const SIDE = '#e2d6c0';
const HOLLOW = '#4a3a2c';
const RED = '#e8495a';
const YELLOW = '#f2c14e';
const TEAL = '#5fb3a1';
const BLUE = '#6b8fd6';
const PINK = '#f28fb0';
const GREEN = '#9bd17a';
const r1 = (n) => Math.round(n * 10) / 10;
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
const star = (x, y, r, fill) => `<polygon points="${Array.from({ length: 10 }, (_, i) => {
  const a = (i * Math.PI) / 5;
  const d = i % 2 ? r * 0.45 : r;
  return `${r1(x + Math.sin(a) * d)},${r1(y - Math.cos(a) * d)}`;
}).join(' ')}" fill="${fill}"/>`;

function left() {
  // The teepee: canvas between two crossed poles, apex (120, 250), its hem 160 wide; striped bands, an open door.
  const half = (y) => (80 * (y - 250)) / 220;
  const band = (y0, y1, c) => `<path d="M${r1(120 - half(y0))} ${y0}H${r1(120 + half(y0))}L${r1(120 + half(y1))} ${y1}H${r1(120 - half(y1))}Z" fill="${c}"/>`;
  const zigzag = (y, c) => `<path d="${Array.from({ length: 9 }, (_, i) => {
    const x = r1(120 - half(y) + (i * 2 * half(y)) / 8);
    return `${i ? 'L' : 'M'}${x} ${i % 2 ? y - 7 : y}`;
  }).join('')}" stroke="${c}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
  const teepee = `${shadow(120, 86)}<path d="M120 250L200 470H40Z" fill="${CREAM}" stroke="${EDGE}" stroke-width="1.2"/>
${band(300, 312, RED)}${zigzag(340, TEAL)}${band(424, 438, BLUE)}<path d="M120 250L200 470H130Z" fill="#000" opacity=".06"/>
<path d="M120 336L96 470H144Z" fill="${HOLLOW}"/><circle cx="126" cy="456" r="13" fill="${PINK}"/><circle cx="111" cy="462" r="10" fill="${YELLOW}"/>
<path d="M120 336Q108 400 82 470H96Q102 410 120 336Z" fill="${SIDE}" stroke="${EDGE}" stroke-width="1"/><path d="M120 336Q132 400 158 470H144Q138 410 120 336Z" fill="${SIDE}" stroke="${EDGE}" stroke-width="1"/>
<path d="M91 418L101 412M149 418L139 412" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="412.6" r="2.6" fill="${RED}"/><circle cx="140" cy="412.6" r="2.6" fill="${RED}"/>
<path d="M40 470L129 226M200 470L111 226M120 250L120 222" stroke="#b07a4c" stroke-width="4" stroke-linecap="round"/>
<path d="M112 258L128 258" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>${star(120, 236, 7, YELLOW)}`;
  // The toy chest: teal box, red lid, a star on the front.
  const chest = `${shadow(306, 66)}<rect x="248" y="404" width="116" height="62" rx="4" fill="${TEAL}" stroke="#3f8f7f" stroke-width="1.2"/>
<rect x="248" y="404" width="116" height="6" fill="#000" opacity=".15"/><path d="M256 446H356" stroke="#3f8f7f" stroke-width="1" opacity=".6"/>${star(306, 432, 15, YELLOW)}
<rect x="240" y="422" width="10" height="16" rx="3" fill="#3f8f7f"/><rect x="362" y="422" width="10" height="16" rx="3" fill="#3f8f7f"/>
<rect x="242" y="396" width="128" height="12" rx="4" fill="${RED}" stroke="#b8323f" stroke-width="1"/><rect x="246" y="397" width="120" height="2" rx="1" fill="#fff" opacity=".35"/>
<rect x="252" y="466" width="10" height="4" rx="1" fill="#3f8f7f"/><rect x="350" y="466" width="10" height="4" rx="1" fill="#3f8f7f"/>`;
  // An ABC poster pinned above it.
  const letters = [['A', RED, 272], ['B', BLUE, 306], ['C', GREEN, 340]].map(([l, c, x]) => `<text x="${x}" y="262" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="34" text-anchor="middle" fill="${c}">${l}</text>`).join('');
  const poster = `<rect x="250" y="208" width="112" height="80" rx="3" fill="${YELLOW}"/><rect x="256" y="214" width="100" height="68" fill="#fffaf0"/>${letters}
<path d="M266 272H346" stroke="${EDGE}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="256" cy="212" r="2.6" fill="${RED}"/><circle cx="356" cy="212" r="2.6" fill="${RED}"/>`;
  return `${teepee}${poster}${chest}`;
}

function right() {
  // The easel: an A-frame with a painted canvas (sun, hill, house) and a paint-pot ledge.
  const easel = `${shadow(92, 44)}<path d="M92 262V472" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/><path d="M92 262L58 472M92 262L126 472" stroke="#b07a4c" stroke-width="5" stroke-linecap="round"/>
<rect x="56" y="282" width="72" height="80" rx="2" fill="#fffdf8" stroke="${EDGE}" stroke-width="1.2"/><circle cx="110" cy="300" r="9" fill="${YELLOW}"/>
<path d="M110 286V284M122 300H124M98 300H96M119 291L121 289M101 291L99 289" stroke="${YELLOW}" stroke-width="2" stroke-linecap="round"/>
<path d="M58 344Q80 326 126 340V360H58Z" fill="${GREEN}"/><rect x="66" y="320" width="24" height="20" fill="${RED}"/><path d="M63 321L78 306L93 321Z" fill="${BLUE}"/><rect x="75" y="328" width="7" height="12" fill="${HOLLOW}"/>
<rect x="50" y="362" width="84" height="7" rx="2" fill="#b07a4c"/>${[[60, RED], [74, BLUE], [88, YELLOW]].map(([x, c]) => `<rect x="${x}" y="353" width="10" height="9" rx="1.5" fill="${c}"/>`).join('')}
<path d="M104 361L118 349" stroke="#b07a4c" stroke-width="2.4" stroke-linecap="round"/><circle cx="119" cy="348" r="2.4" fill="${PINK}"/>`;
  // The rocking horse: dappled cream body on red rockers, a yarn mane and tail, a teal saddle.
  const horse = `${shadow(206, 60)}<path d="M178 410Q162 412 160 432Q166 422 176 420" fill="${YELLOW}" stroke="#d9a63a" stroke-width="1"/>
<path d="M186 416L174 464M196 418L194 468M216 418L218 468M226 416L238 464" stroke="${EDGE}" stroke-width="7" stroke-linecap="round"/><path d="M186 416L174 464M196 418L194 468M216 418L218 468M226 416L238 464" stroke="${CREAM}" stroke-width="4.6" stroke-linecap="round"/>
<ellipse cx="206" cy="410" rx="34" ry="15" fill="${CREAM}" stroke="${EDGE}" stroke-width="1"/>
<path d="M226 404L236 370Q240 358 252 360L266 370Q271 376 265 380L254 378L246 404Z" fill="${CREAM}" stroke="${EDGE}" stroke-width="1"/><path d="M244 362L248 350L252 361Z" fill="${CREAM}" stroke="${EDGE}" stroke-width="1"/>
<path d="M238 362Q228 374 230 388Q224 394 226 402" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="252" cy="368" r="2" fill="${HOLLOW}"/><circle cx="264" cy="375" r="1.2" fill="${HOLLOW}"/>
<path d="M254 378L248 390" stroke="${RED}" stroke-width="2"/><circle cx="196" cy="414" r="3" fill="${SIDE}"/><circle cx="214" cy="418" r="2.4" fill="${SIDE}"/><circle cx="186" cy="406" r="2" fill="${SIDE}"/>
<path d="M192 398Q206 400 222 397L220 418Q206 421 194 418Z" fill="${TEAL}" stroke="#3f8f7f" stroke-width="1"/><path d="M194 414Q206 417 220 414" stroke="${YELLOW}" stroke-width="1.6" fill="none"/>
<path d="M192 399Q194 388 200 394Q206 397 214 394Q222 388 222 398Q206 403 192 399Z" fill="${RED}" stroke="#b8323f" stroke-width="1"/><path d="M207 402V424" stroke="#8a5a36" stroke-width="1.4"/><rect x="203" y="423" width="8" height="4" rx="1" fill="${YELLOW}"/>
<path d="M146 460Q206 486 266 460" stroke="#b8323f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M146 460Q206 486 266 460" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // A cloud-shaped wall shelf above the horse.
  const cloud = `<path d="M166 246Q158 262 172 266H244Q260 266 254 250Q262 236 246 236Z" fill="#fff" opacity=".9"/><circle cx="182" cy="252" r="12" fill="#fff"/><circle cx="202" cy="256" r="12" fill="#fff"/><circle cx="224" cy="254" r="12" fill="#fff"/><circle cx="242" cy="254" r="10" fill="#fff"/>
<path d="M170 266H246" stroke="#000" stroke-opacity=".12" stroke-width="3"/><rect x="164" y="236" width="92" height="6" rx="2" fill="${CREAM}" stroke="${EDGE}" stroke-width="1"/>`;
  // A little desk with a bendy lamp.
  const desk = `${shadow(330, 54)}<rect x="286" y="410" width="88" height="18" fill="${CREAM}" stroke="${EDGE}" stroke-width="1"/><rect x="304" y="413" width="52" height="12" rx="2" fill="${SIDE}" stroke="${EDGE}" stroke-width=".8"/><circle cx="330" cy="419" r="2.6" fill="${RED}"/>
<path d="M290 428V470M370 428V470" stroke="${EDGE}" stroke-width="7" stroke-linecap="round"/><path d="M290 428V470M370 428V470" stroke="${CREAM}" stroke-width="4.6" stroke-linecap="round"/>
<rect x="280" y="402" width="100" height="9" rx="2.5" fill="${CREAM}" stroke="${EDGE}" stroke-width="1"/><rect x="282" y="402" width="96" height="2" rx="1" fill="#fff" opacity=".6"/>
<circle cx="346" cy="388" r="34" fill="#ffd98a" class="halo"/><ellipse cx="362" cy="400" rx="10" ry="3" fill="${BLUE}"/><path d="M362 399L370 376L352 366" stroke="${BLUE}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M356 360L342 380L334 372Z" fill="${YELLOW}" stroke="#d9a63a" stroke-width="1" stroke-linejoin="round"/><circle cx="339" cy="378" r="3" fill="#fff6d0"/>`;
  return `${cloud}${easel}${horse}${desk}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [258, 354], y: [396, 396] }, // toy chest lid
    ],
    right: [
      { x: [176, 244], y: [236, 236] }, // cloud shelf
      { x: [292, 334], y: [402, 402] }, // little desk, beside the lamp
    ],
  },
};
