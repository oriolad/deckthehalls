// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.

const METAL = '#2b2f36';
const GOLD = '#c9a227';
const RED = '#b3202e';
const TRIM = '#f7f3ea';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
const tripod = (x, top, foot, spread) =>
  `<path d="M${x} ${top}L${x - spread} ${foot}M${x} ${top}L${x + spread} ${foot}M${x} ${top}L${x + 2} ${foot + 4}" stroke="${METAL}" stroke-width="2.4" stroke-linecap="round"/>`;
const hanger = (x, y) => `<path d="M${x} 176q-5 0 -5 4t5 5v4M${x - 18} ${y}L${x} ${y - 10}L${x + 18} ${y}" fill="none" stroke="#8a949e" stroke-width="1.6" stroke-linecap="round"/>`;
// A clipped polaroid on the string, tilted a little, its photo in `fill`.
const polaroid = (x, y, a, fill, sub) => `<g transform="rotate(${a} ${x} ${y})"><rect x="${x - 13}" y="${y}" width="26" height="30" fill="#fbfaf6" stroke="#d8d1c2" stroke-width="1"/>
<rect x="${x - 10}" y="${y + 3}" width="20" height="18" fill="${fill}"/>${sub}<rect x="${x - 2}" y="${y - 4}" width="4" height="8" rx="1" fill="#c9a26a"/></g>`;

// Left: a rolling costume rack (Santa suit, elf tunic, scarf, boots) and a steamer trunk under a string of polaroids.
function left() {
  const rack = `${shadow(116, 92)}
<path d="M36 176V456M196 176V456" stroke="#9aa5b1" stroke-width="4"/><path d="M30 176H202" stroke="#b8c2cc" stroke-width="4" stroke-linecap="round"/>
<path d="M26 456H62M170 456H206" stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"/>${[28, 60, 172, 204].map((x) => `<circle cx="${x}" cy="464" r="5" fill="${METAL}"/>`).join('')}
<path d="M184 172Q190 140 216 138Q228 140 226 154Q216 150 212 172Z" fill="${RED}"/><path d="M200 150q6 -6 14 -8" stroke="#fff" stroke-width="2" opacity=".2" stroke-linecap="round"/>
<circle cx="226" cy="156" r="6" fill="${TRIM}"/><rect x="180" y="170" width="36" height="10" rx="5" fill="${TRIM}"/>
${hanger(76, 198)}<path d="M58 198H94L104 326H48Z" fill="${RED}"/><path d="M58 198L76 214L94 198" fill="none" stroke="${TRIM}" stroke-width="6"/>
<path d="M76 214V326" stroke="${TRIM}" stroke-width="7"/><path d="M47 320H105" stroke="${TRIM}" stroke-width="8"/><rect x="52" y="268" width="48" height="9" fill="#1d2026"/><rect x="70" y="266" width="12" height="13" rx="2" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
${hanger(132, 198)}<path d="M116 198H148L156 282H108Z" fill="#2e9e55"/><path d="M108 282l6 10 6 -10 6 10 6 -10 6 10 6 -10 6 10 6 -10 6 10 2 -10" fill="#2e9e55"/>
<path d="M116 198L132 210L148 198" fill="none" stroke="#e8b931" stroke-width="4"/><rect x="110" y="250" width="44" height="6" fill="#7a5130"/><circle cx="132" cy="230" r="2.6" fill="#e8b931"/><circle cx="132" cy="240" r="2.6" fill="#e8b931"/>
<path d="M170 178V286M182 178V272" stroke="#d62839" stroke-width="10"/><path d="M170 196v12M170 226v12M170 256v12M182 196v12M182 226v12" stroke="${TRIM}" stroke-width="10"/><path d="M165 286h10M177 272h10" stroke="#d62839" stroke-width="2" stroke-dasharray="2 2"/>
${[66, 100].map((x) => `<path d="M${x} 418h14v22q14 2 16 14h-30Z" fill="#1d2026"/><path d="M${x - 2} 416h18v8h-18Z" fill="${TRIM}"/><rect x="${x + 2}" y="452" width="28" height="3" fill="#000" opacity=".3"/>`).join('')}`;
  const string = `<circle cx="222" cy="220" r="2.6" fill="${METAL}"/><circle cx="374" cy="220" r="2.6" fill="${METAL}"/><path d="M222 220Q298 252 374 220" fill="none" stroke="#7a5130" stroke-width="1.2"/>
${polaroid(246, 228, -6, '#2a4478', '<circle cx="246" cy="242" r="5" fill="#eef4fb"/>')}
${polaroid(280, 234, 4, '#23783f', '<path d="M280 236l7 12h-14Z" fill="#3aa25c"/>')}
${polaroid(316, 234, -3, '#d62839', '<rect x="312" y="242" width="8" height="8" fill="#e8b931"/>')}
${polaroid(350, 227, 7, '#c99566', '<circle cx="350" cy="240" r="5" fill="#7a4a2c"/>')}`;
  const trunk = `${shadow(297, 82)}
<rect x="222" y="378" width="150" height="24" rx="6" fill="#8a5a36" stroke="#5a3a22" stroke-width="1.4"/><rect x="226" y="381" width="142" height="4" rx="2" fill="#fff" opacity=".12"/>
<rect x="222" y="400" width="150" height="64" rx="3" fill="#7a4a2c" stroke="#5a3a22" stroke-width="1.4"/><path d="M222 402H372" stroke="#5a3a22" stroke-width="2"/>
<path d="M226 414H368M226 450H368" stroke="#5a3a22" stroke-width="1" opacity=".6"/>
${[256, 338].map((x) => `<rect x="${x - 7}" y="378" width="14" height="86" fill="#4a3020"/><rect x="${x - 6}" y="430" width="12" height="10" rx="1" fill="none" stroke="${GOLD}" stroke-width="2"/>`).join('')}
${[[222, 378], [358, 378], [222, 450], [358, 450]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${GOLD}"/>`).join('')}
<rect x="290" y="396" width="14" height="14" rx="2" fill="${GOLD}"/><circle cx="297" cy="404" r="2" fill="#5a3a22"/>
<path d="M232 464v6M362 464v6" stroke="#3b2a1c" stroke-width="5"/>`;
  return rack + string + trunk;
}

// Right: a red-velvet Santa's chair to pose in, a stack of apple boxes, an umbrella light and a gold reflector.
function right() {
  const chair = `${shadow(120, 84)}
<path d="M62 392V270Q62 212 120 206Q178 212 178 270V392Z" fill="${GOLD}" stroke="#a8841c" stroke-width="1.4"/>
<path d="M72 392V274Q72 222 120 216Q168 222 168 274V392Z" fill="${RED}"/>
${[[100, 250], [140, 250], [120, 276], [100, 302], [140, 302], [120, 328], [100, 354], [140, 354]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#7a1f2b"/>`).join('')}
<path d="M88 236Q120 222 152 236" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/>
<circle cx="120" cy="204" r="7" fill="${GOLD}"/><circle cx="62" cy="270" r="5" fill="${GOLD}"/><circle cx="178" cy="270" r="5" fill="${GOLD}"/>
<path d="M54 420Q46 440 52 466M186 420Q194 440 188 466M84 430V466M156 430V466" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
<rect x="50" y="390" width="140" height="34" rx="6" fill="${RED}" stroke="#7a1f2b" stroke-width="1.4"/><rect x="56" y="392" width="128" height="4" rx="2" fill="#fff" opacity=".15"/>
<rect x="38" y="352" width="30" height="72" rx="10" fill="${RED}" stroke="#7a1f2b" stroke-width="1.4"/><rect x="172" y="352" width="30" height="72" rx="10" fill="${RED}" stroke="#7a1f2b" stroke-width="1.4"/>
<rect x="36" y="348" width="34" height="10" rx="5" fill="${GOLD}"/><rect x="170" y="348" width="34" height="10" rx="5" fill="${GOLD}"/>
<path d="M50 424H190" stroke="${GOLD}" stroke-width="3"/>`;
  const box = (y) => `<rect x="212" y="${y}" width="62" height="30" rx="1.5" fill="#d1a36a" stroke="#9a7444" stroke-width="1.2"/><rect x="230" y="${y + 9}" width="26" height="8" rx="4" fill="#9a7444"/><path d="M212 ${y + 3}H274" stroke="#fff" stroke-width="1.2" opacity=".25"/>`;
  const boxes = `${shadow(243, 34)}${box(436)}${box(406)}`;
  const light = `${shadow(306, 26)}<path d="M306 236V456" stroke="${METAL}" stroke-width="3"/>${tripod(306, 446, 478, 18)}
<circle cx="276" cy="240" r="40" fill="#fff6d8" class="halo"/>
<path d="M282 182Q348 190 348 240Q348 290 282 298Q314 240 282 182Z" fill="#f4f6fa" stroke="#c9d0d6" stroke-width="1"/>
<path d="M282 182L306 240L282 298M348 240H306" stroke="#c9d0d6" stroke-width=".8"/><path d="M306 240L336 204M306 240L336 276" stroke="#c9d0d6" stroke-width=".8"/>
<rect x="298" y="232" width="14" height="16" rx="2" fill="${METAL}"/><path d="M306 240H360" stroke="#8a949e" stroke-width="1.6"/><circle cx="296" cy="240" r="5" fill="#fffbe8"/>`;
  const reflector = `<ellipse cx="358" cy="438" rx="26" ry="32" fill="#a8841c" transform="rotate(-8 358 438)"/><ellipse cx="358" cy="438" rx="22" ry="28" fill="#e8c95a" transform="rotate(-8 358 438)"/>
<path d="M344 424q10 -10 20 -6" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>`;
  return chair + boxes + light + reflector;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [{ x: [238, 356], y: [378, 378] }], // steamer trunk lid
    right: [
      { x: [76, 164], y: [390, 390] }, // Santa's chair seat
      { x: [222, 264], y: [406, 406] }, // apple boxes
    ],
  },
};
