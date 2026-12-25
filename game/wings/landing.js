import { tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.

const TRIM = '#efe3cc';
const GOLD = '#c9a227';
const star = (x, y, r = 1.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".8"/>`;
const flakes = (x0, w, y0, n) => Array.from({ length: n }, (_, i) => `<circle class="flake" cx="${x0 + 4 + ((i * 37) % (w - 8))}" cy="${y0}" r="${1 + (i % 3) * 0.5}" fill="#fff" style="animation-duration:${4 + (i % 5)}s;animation-delay:-${(i * 0.9).toFixed(1)}s"/>`).join('');

/** Left: a curtained window over a cushioned window seat, and a grandfather clock. */
function left(wood) {
  const dark = tone(wood, 0.55);
  const light = tone(wood, 1.3);
  const win = `<clipPath id="landing-wing-win"><rect x="92" y="112" width="132" height="206"/></clipPath>
<g clip-path="url(#landing-wing-win)"><rect x="92" y="112" width="132" height="206" fill="url(#sky-g)"/>${star(106, 130)}${star(150, 142, 0.9)}${star(206, 128)}${star(120, 186, 0.9)}${star(196, 196)}${star(170, 120, 0.9)}
<circle cx="194" cy="150" r="10" fill="#fdf3c8"/>${flakes(92, 132, 116, 12)}
<path d="M120 296l10 -26 10 26Z M124 282l6 -18 6 18Z" fill="#1f4f3a"/><path d="M92 300Q124 284 160 294T224 288V318H92Z" fill="#eef4fb"/></g>
<rect x="92" y="112" width="132" height="206" fill="none" stroke="${TRIM}" stroke-width="6"/><path d="M158 112V318M92 215H224" stroke="${TRIM}" stroke-width="4"/>
<rect x="84" y="318" width="148" height="8" rx="2" fill="#e6d7bd"/>`;
  const drape = (m) => `<g transform="${m}"><path d="M70 104H104Q100 200 88 262Q100 306 106 352H70Z" fill="#9b2335" stroke="#6e1826" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M80 108Q80 200 78 262Q84 306 86 350M92 108Q92 200 84 262Q94 306 96 350" stroke="#6e1826" stroke-width="1.2" fill="none" opacity=".6"/><path d="M74 108V350" stroke="#b13a4b" stroke-width="2" opacity=".6"/>
<rect x="68" y="256" width="24" height="8" rx="4" fill="${GOLD}"/></g>`;
  const curtains = `${drape('')}${drape('translate(316 0) scale(-1 1)')}
<path d="M60 102H256" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/><circle cx="58" cy="102" r="5" fill="${GOLD}"/><circle cx="258" cy="102" r="5" fill="${GOLD}"/>`;
  const pillow = (x, c, edge, line) => `<path d="M${x - 22} 326Q${x} 334 ${x + 22} 326Q${x + 15} 341 ${x + 22} 356Q${x} 350 ${x - 22} 356Q${x - 15} 341 ${x - 22} 326Z" fill="${c}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${x - 14} 334Q${x} 338 ${x + 14} 334M${x - 14} 348Q${x} 345 ${x + 14} 348" stroke="${line}" stroke-width="1.4" fill="none" opacity=".5"/><circle cx="${x}" cy="341" r="2.4" fill="${line}"/>`;
  const seat = `<ellipse cx="158" cy="474" rx="100" ry="4" fill="#000" opacity=".22"/>
<rect x="64" y="372" width="188" height="90" fill="${wood}" stroke="${dark}" stroke-width="1.4"/>
<rect x="76" y="384" width="76" height="66" rx="2" fill="none" stroke="${dark}" stroke-width="1.4" opacity=".7"/><rect x="164" y="384" width="76" height="66" rx="2" fill="none" stroke="${dark}" stroke-width="1.4" opacity=".7"/>
<rect x="62" y="460" width="192" height="12" fill="${dark}"/>
<rect x="58" y="364" width="200" height="9" rx="2" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
<path d="M66 364Q62 352 74 351H242Q254 352 250 364Z" fill="#efe4cf" stroke="#c9b99a" stroke-width="1"/><path d="M68 360H248" stroke="#c8504a" stroke-width="2" opacity=".6"/>
${pillow(92, '#2a6a4a', '#1f4f3a', '#e8d9b4')}${pillow(224, '#c8504a', '#8f2d28', '#f4efe6')}`;
  const cx = 322;
  const clock = `<ellipse cx="${cx}" cy="474" rx="34" ry="4" fill="#000" opacity=".22"/>
<rect x="${cx - 26}" y="462" width="10" height="11" fill="${dark}"/><rect x="${cx + 16}" y="462" width="10" height="11" fill="${dark}"/>
<rect x="${cx - 28}" y="388" width="56" height="76" fill="${wood}" stroke="${dark}" stroke-width="1.4"/><rect x="${cx - 20}" y="398" width="40" height="54" rx="2" fill="none" stroke="${dark}" stroke-width="1.2" opacity=".7"/>
<rect x="${cx - 20}" y="262" width="40" height="128" fill="${wood}" stroke="${dark}" stroke-width="1.4"/>
<rect x="${cx - 12}" y="274" width="24" height="104" rx="10" fill="#2a1d15"/><path d="M${cx} 274V348" stroke="${GOLD}" stroke-width="2"/><circle cx="${cx}" cy="352" r="8" fill="${GOLD}"/><circle cx="${cx - 2}" cy="350" r="2.6" fill="#f6e3a1"/>
<rect x="${cx - 12}" y="274" width="5" height="104" rx="2.5" fill="#fff" opacity=".12"/>
<rect x="${cx - 26}" y="256" width="52" height="8" rx="2" fill="${light}" stroke="${dark}" stroke-width="1"/>
<path d="M${cx - 24} 256V210Q${cx} 186 ${cx + 24} 210V256Z" fill="${wood}" stroke="${dark}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M${cx - 28} 212Q${cx} 182 ${cx + 28} 212" stroke="${light}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${cx}" cy="192" r="4.4" fill="${GOLD}"/>
<circle cx="${cx}" cy="230" r="17" fill="#f7f0dd" stroke="${GOLD}" stroke-width="2.4"/>
${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<circle cx="${(cx + Math.sin(a) * 13).toFixed(1)}" cy="${(230 - Math.cos(a) * 13).toFixed(1)}" r="${i % 3 ? 0.7 : 1.2}" fill="#4e2d17"/>`; }).join('')}
<path d="M${cx} 230V220M${cx} 230L${cx + 7} 233" stroke="#2b2522" stroke-width="1.6" stroke-linecap="round"/><circle cx="${cx}" cy="230" r="1.4" fill="#2b2522"/>`;
  return `<g transform="translate(16 0)">${win}${curtains}${seat}</g>${clock}`;
}

/** One framed photo: frame colour `f`, its picture drawn by `pic` inside the mat (x, y, w, h). */
const photo = (x, y, w, h, f, pic) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${f}"/><rect x="${x}" y="${y + h}" width="${w}" height="3" fill="#000" opacity=".15"/>
<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="#f7f2e7"/>${pic(x + 9, y + 9, w - 18, h - 18)}`;
const PICS = {
  house: (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9cc3e0"/><path d="M${x} ${y + h * 0.7}Q${x + w / 2} ${y + h * 0.55} ${x + w} ${y + h * 0.7}V${y + h}H${x}Z" fill="#f4f7fb"/>
<rect x="${x + w * 0.38}" y="${y + h * 0.42}" width="${w * 0.26}" height="${h * 0.26}" fill="#c8504a"/><path d="M${x + w * 0.34} ${y + h * 0.43}L${x + w * 0.51} ${y + h * 0.27}L${x + w * 0.68} ${y + h * 0.43}Z" fill="#5a3a2a"/>`,
  face: (bg, top) => (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/><circle cx="${x + w / 2}" cy="${y + h * 0.42}" r="${w * 0.2}" fill="#e8b99a"/>
<path d="M${x + w * 0.3} ${y + h * 0.36}Q${x + w / 2} ${y + h * 0.12} ${x + w * 0.7} ${y + h * 0.36}Z" fill="${top}"/><path d="M${x + w * 0.14} ${y + h}Q${x + w / 2} ${y + h * 0.56} ${x + w * 0.86} ${y + h}Z" fill="${top}"/>`,
  tree: (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2a4478"/><path d="M${x + w / 2} ${y + h * 0.18}L${x + w * 0.82} ${y + h * 0.84}H${x + w * 0.18}Z" fill="#2f7a4a"/>
<circle cx="${x + w / 2}" cy="${y + h * 0.18}" r="2.4" fill="#f2c94c"/><circle cx="${x + w * 0.42}" cy="${y + h * 0.56}" r="1.6" fill="#c8303c"/><circle cx="${x + w * 0.6}" cy="${y + h * 0.7}" r="1.6" fill="#f2c94c"/><rect x="${x}" y="${y + h * 0.84}" width="${w}" height="${h * 0.16}" fill="#eef4fb"/>`,
  snowman: (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#b8d4ea"/><rect x="${x}" y="${y + h * 0.8}" width="${w}" height="${h * 0.2}" fill="#f4f7fb"/>
<circle cx="${x + w * 0.4}" cy="${y + h * 0.66}" r="${h * 0.2}" fill="#fff"/><circle cx="${x + w * 0.4}" cy="${y + h * 0.34}" r="${h * 0.14}" fill="#fff"/><path d="M${x + w * 0.4} ${y + h * 0.36}l7 2 -7 1Z" fill="#e8742c"/>
<path d="M${x + w * 0.3} ${y + h * 0.47}H${x + w * 0.5}" stroke="#c8303c" stroke-width="2.4"/>`,
};

/** Right: a gallery of family photos over a low bookcase, and a fiddle-leaf fig in a basket. */
function right(wood) {
  const dark = tone(wood, 0.55);
  const light = tone(wood, 1.3);
  const frames = `${photo(84, 186, 58, 74, GOLD, PICS.face('#e8d9c0', '#6b4a3a'))}${photo(152, 178, 78, 58, dark, PICS.house)}
${photo(240, 190, 34, 44, GOLD, PICS.face('#d3e0cc', '#c8504a'))}${photo(152, 246, 50, 56, '#3a2a1e', PICS.tree)}
${photo(212, 244, 62, 50, dark, PICS.snowman)}${photo(92, 270, 46, 34, '#3a2a1e', PICS.face('#f0d9d4', '#2b2522'))}`;
  const bookColors = ['#9b2335', '#2a6a4a', '#d8b74a', '#3d5a80', '#efe4cf', '#6b4a3a', '#c8504a'];
  const books = (x0, y, n, seed) => {
    let x = x0;
    return Array.from({ length: n }, (_, i) => {
      const w = 8 + ((i + seed) % 3) * 2;
      const h = 32 - ((i * 5 + seed) % 4) * 3;
      const c = bookColors[(i + seed) % bookColors.length];
      const s = `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width=".8"/><rect x="${x + 1.6}" y="${y - h + 5}" width="${w - 3.2}" height="2" fill="#fff" opacity=".35"/>`;
      x += w + 1;
      return s;
    }).join('');
  };
  const shelf = `<ellipse cx="168" cy="474" rx="98" ry="4" fill="#000" opacity=".22"/>
<rect x="80" y="378" width="176" height="84" fill="${wood}" stroke="${dark}" stroke-width="1.4"/>
<rect x="88" y="384" width="76" height="72" fill="${tone(wood, 0.4)}"/><rect x="172" y="384" width="76" height="72" fill="${tone(wood, 0.4)}"/>
<rect x="88" y="384" width="160" height="5" fill="#000" opacity=".25"/>
${books(92, 456, 6, 0)}<path d="M152 456L140 426L147 424L159 456Z" fill="#3d5a80" stroke="#000" stroke-opacity=".25" stroke-width=".8"/>
<rect x="176" y="436" width="40" height="20" rx="2" fill="#c9a46a" stroke="#9a7442" stroke-width="1"/><path d="M178 446H214" stroke="#9a7442" stroke-width="1"/>${books(222, 456, 2, 3)}
<rect x="78" y="460" width="180" height="12" fill="${dark}"/>
<rect x="74" y="370" width="188" height="9" rx="2" fill="${light}" stroke="${dark}" stroke-width="1.2"/>`;
  const cx = 320;
  const leaf = ([x, y, a, s = 1]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q-10 -10 -8 -24Q0 -34 8 -24Q10 -10 0 0Z" fill="#2f7a4a" stroke="#1f5a36" stroke-width="1"/><path d="M0 -2V-26" stroke="#5aa06e" stroke-width="1"/></g>`;
  const fig = `<ellipse cx="${cx}" cy="474" rx="30" ry="4" fill="#000" opacity=".22"/>
<path d="M${cx} 428Q${cx - 4} 360 ${cx + 2} 300M${cx} 380Q${cx - 14} 360 ${cx - 22} 340M${cx + 1} 340Q${cx + 14} 324 ${cx + 18} 306" stroke="#6b4a2a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
${[[cx - 22, 344, -40], [cx - 24, 342, -95, 0.9], [cx - 8, 370, -60], [cx + 4, 360, 50], [cx + 18, 310, 30], [cx + 12, 318, 55, 0.8], [cx + 2, 304, -10, 1.1], [cx - 2, 330, -50, 0.9], [cx + 4, 336, 60, 0.95], [cx - 4, 396, -70, 0.85], [cx + 4, 392, 70, 0.85]].map(leaf).join('')}
<path d="M${cx - 22} 424H${cx + 22}L${cx + 18} 472H${cx - 18}Z" fill="#c9a46a" stroke="#9a7442" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${cx - 21} 436H${cx + 21}M${cx - 20} 448H${cx + 20}M${cx - 19} 460H${cx + 19}" stroke="#9a7442" stroke-width="1" opacity=".7"/>
<rect x="${cx - 24}" y="420" width="48" height="7" rx="3" fill="#b88f55" stroke="#9a7442" stroke-width="1"/>`;
  return `${frames}${shelf}${fig}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [140, 208], y: [352, 352] }, // window seat cushion, between the pillows
    ],
    right: [
      { x: [90, 246], y: [370, 370] }, // top of the low bookcase
    ],
  },
};
