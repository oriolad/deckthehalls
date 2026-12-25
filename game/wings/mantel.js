// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// The fireside: a leather club chair under a portrait of the cat, with a pedestal table and a standard lamp, to the
// left; fire irons, a log holder and a bookcase built in the fireplace's own stone colour to the right.
import { tone } from '../items.js';

const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
/** `half` drawn as is and mirrored about x = `cx`. */
const both = (half, cx) => `${half}<g transform="translate(${2 * cx} 0) scale(-1 1)">${half}</g>`;

/** The cognac leather club chair with a tartan cushion. */
const clubChair = (() => {
  const [hide, mid, dark, light] = ['#8b4a2b', '#7a3f24', '#4e2614', '#a65d38'];
  const arm = `<path d="M194 456h10l-1 14h-8Z" fill="#2e1a10"/><path d="M180 458V368Q180 350 198 350Q216 350 216 368V458Z" fill="${hide}" stroke="${dark}" stroke-width="1"/>
<ellipse cx="198" cy="368" rx="16" ry="16" fill="${mid}" stroke="${dark}" stroke-width=".8"/><path d="M191 368a7 7 0 1 1 7 7a4 4 0 1 1 -4 -4" stroke="${dark}" stroke-width="1.2" fill="none" opacity=".6"/>
<path d="M185 390V452" stroke="${light}" stroke-width="1.6" opacity=".6"/>`;
  const nails = Array.from({ length: 19 }, (_, i) => `<circle cx="${(208 + i * 6).toFixed(1)}" cy="416" r="1.2" fill="#d8b74a"/>`).join('');
  const tartan = `<g transform="translate(262 372)"><rect x="-30" y="-17" width="60" height="34" rx="9" fill="#1d5232" stroke="#123a22" stroke-width="1"/>
<path d="M-14 -17V17M14 -17V17M-30 0H30" stroke="#8f1d2c" stroke-width="5" opacity=".85"/><path d="M-22 -17V17M0 -17V17M22 -17V17M-30 -8H30M-30 8H30" stroke="#e8b931" stroke-width="1"/></g>`;
  return `${shadow(262, 88)}<path d="M196 404V316Q196 290 222 288Q262 282 302 288Q328 290 328 316V404Z" fill="${hide}" stroke="${dark}" stroke-width="1"/>
<path d="M236 296V398M262 292V398M288 296V398" stroke="${dark}" stroke-width="1.2" opacity=".4"/><path d="M210 298Q262 288 314 298" stroke="${light}" stroke-width="2" fill="none" opacity=".6"/>
<rect x="188" y="410" width="148" height="48" rx="6" fill="${mid}" stroke="${dark}" stroke-width="1"/>${nails}
<rect x="204" y="392" width="116" height="22" rx="7" fill="${light}" stroke="${dark}" stroke-width=".8"/><path d="M212 396H312" stroke="#fff" stroke-width="1.2" opacity=".25"/>
${tartan}${both(arm, 262)}`;
})();

/** The cat's portrait in an oval gilt frame, in a little red bow tie. */
const catPortrait = `<ellipse cx="262" cy="219" rx="33" ry="41" fill="#000" opacity=".18"/>
<ellipse cx="262" cy="214" rx="34" ry="42" fill="#c9a227" stroke="#8a6a12" stroke-width="1.2"/><ellipse cx="262" cy="214" rx="27" ry="35" fill="#2c3a55" stroke="#8a6a12" stroke-width="1"/>
<path d="M240 244Q240 224 262 222Q284 224 284 244Q273 249 262 249Q251 249 240 244Z" fill="#e9923d"/><path d="M256 230Q262 244 268 230" fill="#fff6e6"/>
<path d="M248 202L250 186L259 196Z M276 202L274 186L265 196Z" fill="#e9923d"/><path d="M251 199L251.6 190L256 196Z M273 199L272.4 190L268 196Z" fill="#f2a7a0"/>
<circle cx="262" cy="208" r="15" fill="#e9923d"/><path d="M257 195l2 5M262 194v6M267 195l-2 5" stroke="#c46e22" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="262" cy="214.5" rx="7" ry="5" fill="#fff6e6"/><circle cx="256.5" cy="207" r="1.8" fill="#2a2a2a"/><circle cx="267.5" cy="207" r="1.8" fill="#2a2a2a"/>
<path d="M260.6 211.5h2.8l-1.4 1.8Z" fill="#e07a7a"/><path d="M262 213.3v1.4M262 214.7q-1.6 1.4 -3 .4M262 214.7q1.6 1.4 3 .4" stroke="#7a4a2c" stroke-width=".7" fill="none"/>
<path d="M262 226l-7 -4v8Z M262 226l7 -4v8Z" fill="#b3202e"/><circle cx="262" cy="226" r="1.8" fill="#8f1d2c"/>
<path d="M236 192Q244 178 258 174" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/>`;

/** A pedestal side table with a mug of cocoa and a couple of books. */
const sideTable = `${shadow(140, 30)}<path d="M120 470Q132 462 136 452H144Q148 462 160 470Z" fill="#5a3620"/><rect x="136.5" y="418" width="7" height="36" fill="#6b4226"/>
<rect x="134" y="434" width="12" height="4" rx="2" fill="#8a5a36"/><rect x="114" y="413" width="52" height="6" fill="#5a3620"/>
<ellipse cx="140" cy="412" rx="30" ry="5" fill="#8a5a36"/><ellipse cx="140" cy="411" rx="27" ry="3.4" fill="#a26a42"/>
<rect x="144" y="402" width="20" height="6" rx="1" fill="#2f7a4a"/><rect x="146" y="396" width="17" height="6" rx="1" fill="#e9dcc6"/><path d="M146 399H163" stroke="#b3202e" stroke-width="1"/>
<path d="M121 396h14v12q0 3 -3 3h-8q-3 0 -3 -3Z" fill="#b3202e" stroke="#7d1520" stroke-width=".8"/><path d="M135 399a4 4 0 0 1 0 8" stroke="#b3202e" stroke-width="2" fill="none"/>
<ellipse cx="128" cy="396.5" rx="6.5" ry="1.6" fill="#7a4a2c"/><rect x="124" y="393" width="4" height="4" rx="1" fill="#fff"/><rect x="129" y="394" width="3.6" height="3.6" rx="1" fill="#fbf3e2"/>
<path d="M126 389q-3 -4 0 -8t0 -8M131 390q-3 -4 0 -8" stroke="#fff" stroke-width="1.4" fill="none" opacity=".45" stroke-linecap="round"/>`;

/** A brass standard lamp with a pleated shade. */
const floorLamp = `${shadow(80, 22)}<circle cx="80" cy="262" r="48" fill="#ffd98a" class="halo"/>
<ellipse cx="80" cy="468" rx="16" ry="3.6" fill="#a8841c"/><path d="M70 467Q80 456 90 467Z" fill="#c9a227"/><rect x="78.6" y="276" width="2.8" height="184" fill="#c9a227"/>
<circle cx="80" cy="376" r="3" fill="#d8b74a"/><path d="M66 278Q80 286 94 278Z" fill="#fff6d0" opacity=".7"/>
<path d="M64 240H96L106 278H54Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M72 240L68 278M80 240V278M88 240L92 278" stroke="#e2d4b4" stroke-width=".8"/>
<path d="M54 278H106M64 240H96" stroke="#2f7a4a" stroke-width="2"/><circle cx="80" cy="235" r="3" fill="#c9a227"/>`;

/** Fire irons hanging from their stand: a poker, a shovel and a brush. */
const fireIrons = `${shadow(34, 18)}<ellipse cx="34" cy="467" rx="15" ry="3.4" fill="#2b2b2b"/><rect x="32.8" y="384" width="2.4" height="82" fill="#2b2b2b"/>
<path d="M20 392H48" stroke="#2b2b2b" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="380" r="4" fill="#c9a227"/>
${[22, 46].map((x) => `<path d="M${x} 392v6" stroke="#2b2b2b" stroke-width="1.4"/><circle cx="${x}" cy="400" r="2.6" fill="#c9a227"/><rect x="${x - 1}" y="402" width="2" height="48" fill="#3a3a3a"/>`).join('')}
<path d="M22 450v8q0 4 4 2" stroke="#3a3a3a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M41 448h10v8q-5 4 -10 0Z" fill="#3a3a3a"/>`;

/** An iron log holder stacked with split firewood, log ends out. */
const logHolder = (() => {
  const rows = [[458, [56, 74, 92, 110]], [441, [65, 83, 101]], [424, [74, 92]]];
  const logs = rows.flatMap(([y, xs]) => xs.map((x) => `<circle cx="${x}" cy="${y}" r="9" fill="#6b4226"/><circle cx="${x}" cy="${y}" r="7" fill="#d2a776"/>
<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="#b07f4d" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="1.2" fill="#b07f4d"/>`)).join('');
  return `${shadow(83, 40)}<path d="M46 468V420Q46 410 40 408M120 468V420Q120 410 126 408" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>
${logs}<path d="M44 468H122" stroke="#2b2b2b" stroke-width="4" stroke-linecap="round"/><path d="M46 446H50M116 446H120" stroke="#2b2b2b" stroke-width="3"/>`;
})();

/** A bookcase built in beside the chimney breast, in the fireplace's stone colour: three shelves over a cupboard. */
function bookcase(stone) {
  const trim = tone(stone, 0.87);
  const back = tone(stone, 0.6);
  const book = (x, y, w, h, c) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width=".6"/>
<path d="M${x + 1} ${y - h + 5}h${w - 2}M${x + 1} ${y - 6}h${w - 2}" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>`;
  /** Books standing side by side from x0 along the shelf at y: [width, height, colour] each. */
  const row = (x0, y, list) => { let x = x0; return list.map(([w, h, c]) => { const b = book(x, y, w, h, c); x += w; return b; }).join(''); };
  const shelf = (y) => `<rect x="194" y="${y}" width="142" height="6" fill="${stone}" stroke="${trim}" stroke-width=".8"/><rect x="194" y="${y + 6}" width="142" height="3" fill="#000" opacity=".18"/>`;
  const door = (x) => `<rect x="${x}" y="398" width="66" height="58" rx="2" fill="${stone}" stroke="${trim}" stroke-width="1.4"/><rect x="${x + 6}" y="404" width="54" height="46" rx="2" fill="none" stroke="${trim}" stroke-width="1.2"/>`;
  const clock = `<rect x="296" y="218" width="30" height="32" rx="3" fill="#6b4226"/><path d="M296 222Q311 206 326 222Z" fill="#6b4226"/><circle cx="311" cy="230" r="9" fill="#fbf3e2" stroke="#c9a227" stroke-width="1.6"/>
<path d="M311 230V224M311 230L315 232" stroke="#2a2a2a" stroke-width="1.2" stroke-linecap="round"/><rect x="294" y="248" width="34" height="3" fill="#4e2d17"/>`;
  const globe = `<ellipse cx="312" cy="316" rx="13" ry="3" fill="#6b4226"/><path d="M301 316l2 -6h18l2 6Z" fill="#8a5a36"/><circle cx="312" cy="296" r="13" fill="#cfe6f2" opacity=".9" stroke="#a9c8d8" stroke-width="1"/>
<path d="M301 302Q312 296 323 302Q318 309 312 309Q306 309 301 302Z" fill="#fff"/><path d="M312 292l4 8h-8Z" fill="#23783f"/><circle cx="307" cy="290" r="3" fill="#fff" opacity=".55"/>`;
  const vase = `<path d="M210 384Q204 368 212 360V352h8v8Q228 368 222 384Z" fill="#24407a" stroke="#16294f" stroke-width=".8"/><path d="M212 366Q216 364 220 366" stroke="#c9a227" stroke-width="1.4" fill="none"/>
<path d="M216 352Q210 338 200 334M216 352Q218 336 226 330M216 352Q224 342 234 342" stroke="#6b4226" stroke-width="1.2" fill="none"/>${[[200, 334], [226, 330], [234, 342], [208, 340]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#d42a3a"/>`).join('')}`;
  const stack = [[0, '#8f1d2c'], [1, '#e9dcc6'], [2, '#2f7a4a']].map(([i, c]) => `<rect x="${296 - i}" y="${378 - i * 7}" width="${36 + i * 2}" height="7" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width=".6"/>`).join('');
  return `${shadow(265, 84)}<rect x="186" y="182" width="158" height="276" fill="${back}"/><rect x="194" y="186" width="142" height="12" fill="#000" opacity=".2"/>
${row(198, 250, [[9, 44, '#8f1d2c'], [7, 40, '#24407a'], [10, 46, '#2f7a4a'], [6, 38, '#c9a227'], [9, 42, '#5e3a6e'], [8, 44, '#e9dcc6'], [10, 40, '#6b4226']])}
<g transform="rotate(-14 266 250)">${book(266, 250, 8, 40, '#b3202e')}</g>${clock}
${row(236, 318, [[8, 42, '#24407a'], [10, 46, '#c9a227'], [7, 40, '#8f1d2c'], [9, 44, '#2f7a4a'], [8, 38, '#e9dcc6']])}${globe}<g transform="rotate(12 228 318)">${book(220, 318, 8, 42, '#6b4226')}</g>
${vase}${row(246, 386, [[9, 46, '#5e3a6e'], [7, 42, '#2f7a4a'], [10, 44, '#8f1d2c'], [8, 40, '#24407a']])}${stack}
${shelf(250)}${shelf(318)}
<rect x="186" y="386" width="158" height="72" fill="${stone}"/><rect x="186" y="386" width="158" height="6" fill="${stone}" stroke="${trim}" stroke-width=".8"/>${door(196)}${door(268)}
${[258, 272].map((x) => `<circle cx="${x}" cy="426" r="2.6" fill="#c9a227"/>`).join('')}
<rect x="186" y="182" width="8" height="276" fill="${stone}" stroke="${trim}" stroke-width="1"/><rect x="336" y="182" width="8" height="276" fill="${stone}" stroke="${trim}" stroke-width="1"/>
<rect x="180" y="176" width="170" height="10" rx="2" fill="${stone}" stroke="${trim}" stroke-width="1"/><rect x="180" y="176" width="170" height="2.4" rx="1" fill="#fff" opacity=".25"/>
<rect x="184" y="456" width="162" height="14" rx="2" fill="${tone(stone, 0.89)}"/><rect x="184" y="466" width="162" height="4" fill="#000" opacity=".15"/>`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `${catPortrait}${floorLamp}${sideTable}${clubChair}`,
  right: (stone) => `${fireIrons}<g transform="translate(20 0)">${logHolder}</g>${bookcase(stone)}`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: { left: [], right: [] },
};
