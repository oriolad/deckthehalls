import { candleFlame, tone } from '../items.js';

// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// Left: an antique floor globe, and a writing desk with a banker's lamp under a framed old map.
// Right: a low two-shelf bookcase between brass wall sconces, and a grandfather clock.

const BRASS = '#c9a227';
const BRASS_DARK = '#a8841c';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
/** The same wood tones as the middle section's bookcases. */
const woods = (wood) => ({ dark: tone(wood, 0.7), light: tone(wood, 1.3), hi: tone(wood, 1.55), back: tone(wood, 0.43) });

function left(wood) {
  const { dark, light, hi } = woods(wood);
  // The floor globe: parchment sea, faded continents, a brass meridian and a wooden horizon ring on a tripod.
  const globe = `${shadow(84, 36)}<path d="M84 412L58 471M84 412L110 471" stroke="${dark}" stroke-width="5" stroke-linecap="round"/><path d="M84 400V474" stroke="${wood}" stroke-width="6" stroke-linecap="round"/>
<circle cx="58" cy="471" r="2.6" fill="${BRASS}"/><circle cx="110" cy="471" r="2.6" fill="${BRASS}"/><path d="M76 446H92" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>
<path d="M54 370L76 400M114 370L92 400" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="84" cy="400" r="4.4" fill="${dark}"/>
<circle cx="84" cy="358" r="33" fill="#d9c48f" stroke="#a8915a" stroke-width="1"/>
<path d="M62 342Q68 332 78 336Q84 344 76 350Q72 360 64 356Z M88 330Q100 332 104 342Q100 350 92 346Q86 340 88 330Z M86 360Q98 358 100 370Q96 382 88 384Q84 374 86 360Z M64 372Q70 368 74 376Q70 382 66 380Z" fill="#9a7b45" opacity=".8"/>
<path d="M51 358Q84 370 117 358M84 325Q70 358 84 391" stroke="#a8915a" stroke-width=".8" fill="none" opacity=".7"/><ellipse cx="73" cy="344" rx="12" ry="7" fill="#fff" opacity=".18"/>
<path d="M60 334A38 38 0 0 1 108 382" stroke="${BRASS}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="84" cy="322" r="2.4" fill="${BRASS}"/><circle cx="84" cy="394" r="2.4" fill="${BRASS}"/>
<path d="M44 366Q84 380 124 366" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 364.6Q84 378.6 124 364.6" stroke="${hi}" stroke-width="1" fill="none" opacity=".5"/>
`;
  // An old map with a compass rose in a carved frame above the desk.
  const map = `<rect x="176" y="206" width="138" height="96" rx="2" fill="${dark}"/><rect x="180" y="210" width="130" height="88" fill="${wood}"/><rect x="186" y="216" width="118" height="76" fill="#e6d4a4"/>
<path d="M192 236Q206 226 220 234Q230 246 222 258Q210 270 198 262Q190 250 192 236Z M240 224Q262 220 282 230Q298 240 290 254Q276 262 262 254Q250 260 244 248Q236 236 240 224Z M254 270Q266 266 272 276Q266 286 256 282Z" fill="#c8b07a" stroke="#9a7b45" stroke-width=".8"/>
<path d="M190 280Q206 276 214 282M226 268Q234 262 244 270" stroke="#8fa8a0" stroke-width="1" fill="none"/><path d="M220 232L232 226L246 240" stroke="#8f1d2c" stroke-width="1" stroke-dasharray="2 2" fill="none"/>
<g transform="translate(286 276)"><circle r="9" fill="none" stroke="#9a7b45" stroke-width=".8"/><path d="M0 -12L2.4 0L0 12L-2.4 0Z" fill="#8f1d2c"/><path d="M-12 0L0 -2.4L12 0L0 2.4Z" fill="#5a4a3a"/></g>
<rect x="176" y="206" width="138" height="2" fill="${hi}" opacity=".4"/>`;
  // The writing desk: a drawer apron, a turned leg on the left and a pedestal of drawers on the right.
  const drawer = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${wood}" stroke="${dark}" stroke-width="1.2"/><circle cx="${x + w / 2}" cy="${y + h / 2}" r="2.4" fill="${BRASS}"/>`;
  const desk = `${shadow(246, 100)}<rect x="152" y="398" width="186" height="24" fill="${dark}"/>${drawer(176, 402, 80, 16)}
<path d="M158 422H170L167 466H161Z" fill="${wood}" stroke="${dark}" stroke-width="1"/><rect x="159" y="466" width="10" height="4" fill="${BRASS}"/>
<rect x="266" y="398" width="72" height="72" fill="${wood}" stroke="${dark}" stroke-width="1.2"/>${drawer(271, 403, 62, 19)}${drawer(271, 425, 62, 19)}${drawer(271, 447, 62, 19)}
<rect x="146" y="392" width="198" height="8" rx="2" fill="${light}" stroke="${dark}" stroke-width="1"/><rect x="149" y="392" width="192" height="1.6" fill="${hi}"/><rect x="152" y="400" width="186" height="3" fill="#000" opacity=".25"/>`;
  // A banker's lamp: brass stand, green glass shade.
  const lamp = `<circle cx="180" cy="372" r="42" fill="#ffd98a" class="halo"/><ellipse cx="180" cy="391" rx="14" ry="3.4" fill="${BRASS_DARK}"/><rect x="178.6" y="360" width="2.8" height="30" fill="${BRASS}"/>
<path d="M174 391Q174 384 180 384Q186 384 186 391Z" fill="${BRASS}"/><path d="M158 368Q160 352 180 352Q200 352 202 368Z" fill="#1f6b47" stroke="#164f35" stroke-width="1"/>
<path d="M164 362Q170 356 180 355" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/><path d="M160 368H200" stroke="#fff6d0" stroke-width="2" opacity=".8"/><circle cx="196" cy="372" r="1.6" fill="${BRASS}"/><path d="M196 368V378" stroke="${BRASS}" stroke-width=".8"/>`;
  return `${map}${globe}${desk}${lamp}`;
}

function right(wood) {
  const { dark, light, hi, back } = woods(wood);
  // A low bookcase in the middle section's style: open back, two shelves under a moulded top.
  const shelf = (y) => `<rect x="44" y="${y + 6}" width="174" height="5" fill="#000" opacity=".3"/><rect x="44" y="${y}" width="174" height="6" fill="${light}"/><rect x="44" y="${y}" width="174" height="1.4" fill="${hi}"/>`;
  const bookcase = `${shadow(131, 100)}<rect x="36" y="300" width="190" height="170" fill="${wood}"/><rect x="44" y="304" width="174" height="148" fill="${back}"/>
<rect x="44" y="304" width="174" height="7" fill="#000" opacity=".3"/><rect x="44" y="304" width="5" height="148" fill="#000" opacity=".2"/>${shelf(378)}
<rect x="36" y="300" width="2" height="170" fill="${hi}" opacity=".35"/><rect x="224" y="300" width="2" height="170" fill="#000" opacity=".2"/>
<rect x="31" y="294" width="200" height="9" rx="2" fill="${dark}"/><rect x="31" y="294" width="200" height="2" rx="1" fill="${hi}" opacity=".6"/>
<rect x="36" y="452" width="190" height="18" fill="${dark}"/><rect x="36" y="452" width="190" height="1.4" fill="${hi}" opacity=".5"/>`;
  // Brass candle sconces either side above it.
  const sconce = (x, i) => `<circle cx="${x}" cy="224" r="30" fill="#ffd98a" class="halo"/><rect x="${x - 5}" y="236" width="10" height="20" rx="3" fill="${BRASS_DARK}"/>
<path d="M${x} 248Q${x} 240 ${x - 2} 238" stroke="${BRASS}" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="236" rx="9" ry="2.6" fill="${BRASS}"/>
<rect x="${x - 3}" y="216" width="6" height="19" rx="1" fill="#f4e9cf"/>${candleFlame(x, 216, i)}`;
  // The grandfather clock: plinth, a trunk with its pendulum window, and an arched hood round the dial.
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const r = (n) => Math.round(n * 10) / 10;
    return `M${r(316 + Math.sin(a) * 18)} ${r(250 - Math.cos(a) * 18)}L${r(316 + Math.sin(a) * 21)} ${r(250 - Math.cos(a) * 21)}`;
  }).join('');
  const clock = `${shadow(316, 42)}<rect x="282" y="438" width="68" height="32" fill="${dark}"/><rect x="278" y="432" width="76" height="8" rx="2" fill="${wood}" stroke="${dark}" stroke-width="1"/>
<rect x="292" y="300" width="48" height="134" fill="${wood}" stroke="${dark}" stroke-width="1.2"/><path d="M302 316Q316 306 330 316V418H302Z" fill="${back}" stroke="${dark}" stroke-width="1"/>
<path d="M316 318V392" stroke="${BRASS_DARK}" stroke-width="1.6"/><circle cx="316" cy="398" r="9" fill="${BRASS}" stroke="${BRASS_DARK}" stroke-width="1"/><circle cx="313" cy="395" r="2.6" fill="#fff" opacity=".4"/>
<path d="M304 316Q316 308 328 316" stroke="#fff" stroke-width="1.4" opacity=".2" fill="none"/>
<rect x="286" y="292" width="60" height="9" rx="2" fill="${light}" stroke="${dark}" stroke-width="1"/>
<path d="M286 292V214Q286 192 316 190Q346 192 346 214V292Z" fill="${wood}" stroke="${dark}" stroke-width="1.2"/><path d="M280 214Q280 186 316 184Q352 186 352 214" stroke="${dark}" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="316" cy="186" r="4" fill="${BRASS}"/><rect x="314.4" y="178" width="3.2" height="6" fill="${BRASS}"/>
<circle cx="316" cy="250" r="25" fill="${BRASS}"/><circle cx="316" cy="250" r="22" fill="#f4e9cf"/><path d="${ticks}" stroke="#5a4a3a" stroke-width="1.4"/>
<path d="M316 250L316 234M316 250L327 256" stroke="#2b2522" stroke-width="2" stroke-linecap="round"/><circle cx="316" cy="250" r="2" fill="#2b2522"/>
<rect x="286" y="214" width="2" height="78" fill="${hi}" opacity=".35"/><rect x="292" y="300" width="2" height="134" fill="${hi}" opacity=".35"/>`;
  return `${sconce(60, 0)}${sconce(202, 1)}${bookcase}${clock}`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [210, 328], y: [392, 392] }, // writing desk, beside the lamp
    ],
    right: [
      { x: [48, 214], y: [294, 294] }, // top of the low bookcase
      { x: [56, 206], y: [378, 378] }, // its shelf
      { x: [56, 206], y: [452, 452] }, // its bottom shelf
    ],
  },
};
