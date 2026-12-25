// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
const WOOD = '#6b4226';
const DARK = '#4e2d17';
const HI = '#a26a42';
const LEATHER = '#6b2e1e';
const LEATHER_DARK = '#3e1810';
const LEATHER_LIGHT = '#8c4630';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
const pull = (x, y) => `<rect x="${x - 7}" y="${y - 1.6}" width="14" height="3.2" rx="1.6" fill="#c9a227"/>`;
const SPINES = ['#7a1f1f', '#1f4d3a', '#24406b', '#8a6a2a', '#5a2a4a', '#2b2522', '#9a3b22', '#3d5a2a', '#6b5a3a'];

// Left: a potted fig, a tall bookcase with a cupboard below, and a globe on its stand.

/** Books standing on a shelf at `y` from x0, until x1; every few a lean or a gap, gold bands on the spines. */
function books(x0, x1, y, seed, tall = 60) {
  let out = '';
  let x = x0;
  for (let i = 0; x < x1 - 6; i++) {
    const k = (i * 7 + seed * 5) % 9;
    const w = Math.min(8 + ((i * 5 + seed) % 7), x1 - x);
    const h = tall - ((i * 11 + seed * 3) % 18);
    const c = SPINES[k];
    out += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="1" fill="${c}" stroke="#1d1410" stroke-width=".6"/><rect x="${x + 1}" y="${y - h + 6}" width="${w - 2}" height="2" fill="#c9a227" opacity=".8"/><rect x="${x + 1}" y="${y - 12}" width="${w - 2}" height="1.6" fill="#c9a227" opacity=".6"/>`;
    x += w + 0.6;
  }
  return out;
}

/** The bookcase: a crown on top, three open shelves, two cupboard doors below. */
const bookcase = (() => {
  const shelf = (y) => `<rect x="146" y="${y}" width="138" height="6" fill="${WOOD}" stroke="${DARK}" stroke-width=".8"/><rect x="146" y="${y}" width="138" height="1.6" fill="${HI}"/>`;
  const stack = (x, y) =>
    ['#24406b', '#7a1f1f', '#8a6a2a']
      .map((c, i) => `<rect x="${x + (i % 2) * 3}" y="${y - (i + 1) * 9}" width="${46 - i * 4}" height="9" rx="1" fill="${c}" stroke="#1d1410" stroke-width=".6"/><rect x="${x + (i % 2) * 3 + 3}" y="${y - (i + 1) * 9 + 3.5}" width="${40 - i * 4}" height="1.6" fill="#c9a227" opacity=".7"/>`)
      .join('');
  const bookend = `<path d="M212 326V306Q212 300 218 300H222V326Z" fill="#c9a227" stroke="#8a6d1c" stroke-width=".8"/>`;
  const door = (x) => `<rect x="${x}" y="412" width="64" height="48" rx="1.5" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="${x + 6}" y="418" width="52" height="36" rx="1" fill="none" stroke="${DARK}" stroke-width=".8" opacity=".7"/>`;
  return `${shadow(215, 84)}<rect x="138" y="166" width="154" height="304" fill="${WOOD}" stroke="${DARK}" stroke-width="1.2"/>
<rect x="146" y="174" width="138" height="232" fill="#2e1d12"/><rect x="146" y="174" width="138" height="6" fill="#000" opacity=".3"/>
${books(148, 282, 246, 1)}${books(148, 210, 326, 2)}${bookend}${stack(232, 402)}${books(148, 228, 402, 3, 56)}
${shelf(246)}${shelf(326)}<rect x="146" y="402" width="138" height="6" fill="${WOOD}"/>${door(148)}${door(216)}
<circle cx="208" cy="436" r="2.4" fill="#c9a227"/><circle cx="222" cy="436" r="2.4" fill="#c9a227"/>
<rect x="132" y="158" width="166" height="10" rx="2" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="132" y="158" width="166" height="2" rx="1" fill="${HI}"/>
<rect x="136" y="462" width="158" height="8" fill="${DARK}"/>`;
})();

/** A fiddle-leaf fig in a brass pot. */
const fig = (() => {
  const leaves = [
    [80, 300, -10, 1.1], [64, 322, -50, 1], [98, 326, 44, 1], [70, 352, -70, 0.95], [94, 356, 64, 0.9], [76, 382, -40, 0.85], [92, 392, 30, 0.8], [82, 328, 6, 0.9],
  ]
    .map(([x, y, d, s], i) => {
      const c = i % 2 ? '#2e7d4f' : '#3f9a5f';
      return `<g transform="translate(${x} ${y}) rotate(${d}) scale(${s})"><path d="M0 14Q-14 2 -11 -12Q-6 -22 0 -24Q6 -22 11 -12Q14 2 0 14Z" fill="${c}" stroke="#1e5a37" stroke-width="1"/><path d="M0 12V-20" stroke="#1e5a37" stroke-width=".8" opacity=".7"/></g>`;
    })
    .join('');
  return `${shadow(82, 30)}<path d="M82 424Q80 380 82 314M82 390Q72 380 68 360M82 372Q92 366 96 352" stroke="#5a4028" stroke-width="3" fill="none" stroke-linecap="round"/>${leaves}
<path d="M58 422H106L100 470H64Z" fill="#c9a227" stroke="#8a6d1c" stroke-width="1"/><rect x="55" y="416" width="54" height="8" rx="2" fill="#d8b74a" stroke="#8a6d1c" stroke-width="1"/>
<path d="M64 428L68 466" stroke="#fff" stroke-width="2" opacity=".3" stroke-linecap="round"/>`;
})();

/** An antique globe on a wooden tripod, a brass meridian ring around it. */
const globe = (() => {
  const cx = 340;
  const cy = 372;
  const land = `<path d="M${cx - 18} ${cy - 14}q8 -6 14 -2q4 6 -2 10q-8 2 -6 10q-2 6 -8 2q-4 -10 2 -20Z M${cx + 4} ${cy - 20}q10 -2 14 4q2 8 -6 10q2 8 -4 14q-6 2 -6 -6q-4 -6 0 -12q-4 -6 2 -10Z M${cx + 10} ${cy + 10}q8 0 6 8q-6 4 -10 -2Z" fill="#d9c48a" stroke="#a8925a" stroke-width=".6"/>`;
  return `${shadow(cx, 30)}<path d="M${cx} 426L${cx - 24} 470M${cx} 426L${cx + 24} 470M${cx} 426V470" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/>
<path d="M${cx - 20} 452H${cx + 20}" stroke="${DARK}" stroke-width="3"/><rect x="${cx - 4}" y="${cy + 30}" width="8" height="26" fill="${WOOD}" stroke="${DARK}" stroke-width=".8"/>
<circle cx="${cx}" cy="${cy}" r="28" fill="#3e7aa0" stroke="#24506b" stroke-width="1"/>${land}<path d="M${cx - 28} ${cy}Q${cx} ${cy + 8} ${cx + 28} ${cy}" stroke="#fff" stroke-width=".6" opacity=".4" fill="none"/>
<circle cx="${cx - 9}" cy="${cy - 10}" r="8" fill="#fff" opacity=".18"/><path d="M${cx - 22} ${cy + 26}A34 34 0 1 1 ${cx + 22} ${cy + 26}" fill="none" stroke="#c9a227" stroke-width="3.4"/>
<circle cx="${cx}" cy="${cy - 34}" r="2.4" fill="#c9a227"/>`;
})();

// Right: a filing cabinet, an old map over a tufted leather armchair, and a reading lamp.

/** A three-drawer oak filing cabinet, brass card holders and pulls. */
const cabinet = (() => {
  const drawer = (y) => `<rect x="42" y="${y}" width="68" height="32" rx="1.5" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="66" y="${y + 6}" width="20" height="9" rx="1" fill="#f4efe2" stroke="#c9a227" stroke-width="1.2"/>${pull(76, y + 22)}`;
  return `${shadow(76, 46)}<rect x="38" y="360" width="76" height="110" fill="${WOOD}" stroke="${DARK}" stroke-width="1.2"/>${drawer(364)}${drawer(399)}${drawer(434)}
<rect x="34" y="354" width="84" height="8" rx="2" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="34" y="354" width="84" height="2" rx="1" fill="${HI}"/>`;
})();

/** An old map of the coast in a frame, a compass rose in its corner. */
const map = `<rect x="160" y="196" width="140" height="96" rx="2" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="160" y="196" width="140" height="2" rx="1" fill="${HI}"/>
<rect x="168" y="204" width="124" height="80" fill="#e8d9b0"/><rect x="168" y="204" width="124" height="80" fill="none" stroke="#c4ae7a" stroke-width="2"/>
<path d="M168 230Q186 224 196 236Q206 250 222 244Q236 238 244 252Q250 266 268 262Q282 258 292 268V284H168Z" fill="#c9b783" stroke="#8a6d3a" stroke-width="1"/>
<path d="M176 222Q190 216 200 228M232 230Q246 226 256 240" stroke="#8a9eb0" stroke-width=".8" fill="none" opacity=".8"/>
<path d="M202 258l4 6l5 -4" stroke="#9a3b22" stroke-width="1.2" fill="none" stroke-dasharray="2 1.6"/><path d="M211 256l3 3M214 256l-3 3" stroke="#9a3b22" stroke-width="1.2"/>
<g transform="translate(270 224)"><circle r="10" fill="none" stroke="#8a6d3a" stroke-width=".8"/><path d="M0 -13L2.4 0L0 13L-2.4 0Z" fill="#7a1f1f"/><path d="M-13 0L0 -2.4L13 0L0 2.4Z" fill="#5a4028"/></g>`;

/** A tufted leather armchair matching the desk chair, rolled arms and turned feet. */
const armchair = (() => {
  const buttons = [372, 388, 404].flatMap((y, i) => (i % 2 ? [212, 232, 252] : [202, 222, 242, 262]).map((x) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${LEATHER_DARK}"/>`)).join('');
  const arm = (x) => `<rect x="${x}" y="402" width="30" height="58" rx="9" fill="${LEATHER}" stroke="${LEATHER_DARK}" stroke-width="1"/><ellipse cx="${x + 15}" cy="406" rx="17" ry="9" fill="${LEATHER_LIGHT}" stroke="${LEATHER_DARK}" stroke-width="1"/>
<path d="M${x + 6} 404Q${x + 15} 399 ${x + 24} 404" stroke="#fff" stroke-width="1.6" fill="none" opacity=".25"/>`;
  return `${shadow(232, 76)}<rect x="166" y="460" width="8" height="10" rx="2" fill="${DARK}"/><rect x="290" y="460" width="8" height="10" rx="2" fill="${DARK}"/>
<path d="M180 440V370Q180 350 232 348Q284 350 284 370V440Z" fill="${LEATHER}" stroke="${LEATHER_DARK}" stroke-width="1"/>${buttons}<path d="M190 358Q232 350 274 358" stroke="${LEATHER_LIGHT}" stroke-width="2.4" fill="none" opacity=".7"/>
<rect x="162" y="438" width="140" height="24" rx="4" fill="#5a2418" stroke="${LEATHER_DARK}" stroke-width="1"/><rect x="178" y="418" width="108" height="24" rx="7" fill="#7a3524" stroke="${LEATHER_DARK}" stroke-width="1"/>
<path d="M186 422H278" stroke="#fff" stroke-width="1.6" opacity=".2" stroke-linecap="round"/>${arm(160)}${arm(274)}`;
})();

/** A brass floor lamp with a green shade, glowing. */
const lamp = `<circle cx="344" cy="262" r="52" fill="#ffd98a" class="halo"/>${shadow(344, 18)}<ellipse cx="344" cy="468" rx="16" ry="4" fill="#a8841c"/>
<rect x="342.6" y="272" width="2.8" height="196" fill="#c9a227"/><rect x="342.6" y="272" width="1" height="196" fill="#fff" opacity=".3"/>
<path d="M322 278H366Q358 282 344 282Q330 282 322 278Z" fill="#fff6d0" opacity=".8"/><path d="M318 278L328 244H360L370 278Z" fill="#1f6a3a" stroke="#134428" stroke-width="1"/>
<path d="M326 270L332 250" stroke="#fff" stroke-width="1.6" opacity=".3" stroke-linecap="round"/><path d="M358 278V290" stroke="#c9a227" stroke-width=".8"/><circle cx="358" cy="291" r="1.6" fill="#c9a227"/>`;

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `<g id="art-study-left">${fig}${bookcase}${globe}</g>`,
  right: () => `<g id="art-study-right">${map}${cabinet}${armchair}${lamp}</g>`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [148, 282], y: [158, 158] },
      { x: [226, 274], y: [326, 326] },
    ],
    right: [{ x: [48, 104], y: [354, 354] }],
  },
};
