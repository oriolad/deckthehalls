// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
import { shade } from '../items.js';

const r1 = (n) => Math.round(n * 10) / 10;
const DARK = '#5a3620';
const FRAME = '#8a5a36';
const PEG = '#c8a27a';
const HI = '#ecd0a8';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
const RIBBONS = ['#d62839', '#2e9e55', '#e8b931', '#f4f6fa', '#4da3ff', '#ff8fb8', '#c0c6ce'];

// Left: a wall rack of ribbon spools over a cube unit of craft bins, a roll of kraft paper on the wall and a basket of wrapping paper.

/** Ribbon spools on three dowels between two uprights; tails hang off each spool's front. */
function ribbonRack() {
  const rows = [174, 212, 250];
  const posts = [130, 302].map((x) => `<rect x="${x}" y="152" width="8" height="118" rx="2" fill="${FRAME}" stroke="${DARK}" stroke-width="1"/>`).join('');
  const tails = [8, 13, 6, 11, 9, 14, 7];
  const spools = rows
    .map((y, r) => {
      const dowel = `<rect x="132" y="${y - 2}" width="176" height="4" rx="2" fill="${PEG}" stroke="${FRAME}" stroke-width=".6"/>`;
      const reels = Array.from({ length: 7 }, (_, i) => {
        const x = r1(152 + i * 22.6);
        const c = RIBBONS[(i + r * 3) % 7];
        const L = tails[(i + r) % 7] + (r === 2 ? 8 : 0);
        return `<path d="M${x - 5} ${y + 8}V${y + 8 + L}l5 -4l5 4V${y + 8}Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".6"/>
<rect x="${x - 7}" y="${y - 10}" width="14" height="20" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".6"/><rect x="${x - 7}" y="${y + 3}" width="14" height="7" fill="#000" opacity=".12"/>
<path d="M${x - 7} ${y - 5}h14" stroke="#fff" stroke-width="1.4" opacity=".35"/>
<rect x="${x - 9.4}" y="${y - 12}" width="2.6" height="24" rx="1" fill="#d9c29a" stroke="#a8875a" stroke-width=".5"/><rect x="${x + 6.8}" y="${y - 12}" width="2.6" height="24" rx="1" fill="#d9c29a" stroke="#a8875a" stroke-width=".5"/>`;
      }).join('');
      return dowel + reels;
    })
    .join('');
  const knobs = rows.map((y) => `<circle cx="134" cy="${y}" r="3.4" fill="#c9a227"/><circle cx="306" cy="${y}" r="3.4" fill="#c9a227"/>`).join('');
  return posts + spools + knobs;
}

/** A roll of brown kraft paper on wall brackets, a sheet pulled down over the cutter bar. */
const kraft = `<rect x="26" y="208" width="6" height="26" rx="1.5" fill="${FRAME}"/><rect x="96" y="208" width="6" height="26" rx="1.5" fill="${FRAME}"/>
<rect x="30" y="212" width="68" height="18" rx="9" fill="#c49a6c" stroke="#8a6440" stroke-width="1"/><path d="M36 216H92" stroke="#e2c193" stroke-width="2" stroke-linecap="round"/>
<path d="M34 228H94V278Q80 288 64 281Q48 274 34 284Z" fill="#c9a06e" stroke="#9c774a" stroke-width="1"/>
${[[46, 244], [72, 252], [86, 238], [56, 266], [80, 272]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#d62839" opacity=".75"/>`).join('')}
<path d="M34 284Q48 274 64 281Q56 278 46 286Z" fill="#a8804f"/><rect x="28" y="228" width="72" height="4" rx="1.5" fill="#5a5f66"/>`;

/** A fabric bin filling a cube, handle hole and label card on its front. */
function bin(x, y, w, h, c) {
  const m = x + w / 2;
  return `<rect x="${x + 3}" y="${y + 6}" width="${w - 6}" height="${h - 6}" rx="2" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8"/><rect x="${x + 3}" y="${y + 6}" width="${w - 6}" height="5" rx="1" fill="${shade(c, -0.14)}"/>
<rect x="${m - 8}" y="${y + 15}" width="16" height="5" rx="2.5" fill="#2a1a10"/><rect x="${m - 9}" y="${y + 28}" width="18" height="11" rx="1" fill="#f4efe2" stroke="#a8875a" stroke-width=".5"/>`;
}

/** A 3 × 2 cube unit: bins in four cubes, folded tissue in one and twine spools in the other. */
function cubes() {
  const cell = (c, r) => [116 + c * 58, 356 + r * 56];
  const inside = Array.from({ length: 6 }, (_, i) => {
    const [x, y] = cell(i % 3, Math.floor(i / 3));
    return `<rect x="${x}" y="${y}" width="52" height="50" fill="#4a2c18"/><rect x="${x}" y="${y}" width="52" height="5" fill="#000" opacity=".25"/>`;
  }).join('');
  const tissue = ['#f4f6fa', '#2e9e55', '#d62839', '#f2c14e', '#f4f6fa', '#d62839']
    .map((c, i) => {
      const [x] = cell(1, 0);
      return `<rect x="${x + 4 + (i % 2) * 2}" y="${400 - i * 6}" width="${44 - (i % 2) * 4}" height="6" rx="1" fill="${c}" stroke="#00000022" stroke-width=".5"/>`;
    })
    .join('');
  const [tx, ty] = cell(0, 1);
  const twine = [0, 1]
    .map((i) => {
      const x = tx + 14 + i * 24;
      return `<circle cx="${x}" cy="${ty + 38}" r="11" fill="#c9a06e" stroke="#8a6440" stroke-width=".8"/><circle cx="${x}" cy="${ty + 38}" r="6.5" fill="none" stroke="#a8804f" stroke-width="1"/><circle cx="${x}" cy="${ty + 38}" r="2.6" fill="#4a2c18"/>`;
    })
    .join('');
  const bins = [[2, 0, '#d62839'], [0, 0, '#2e9e55'], [1, 1, '#efe6d2'], [2, 1, '#2e9e55']].map(([c, r, f]) => bin(...cell(c, r), 52, 50, f)).join('');
  return `${shadow(200, 98)}<rect x="116" y="466" width="8" height="6" fill="#3e2414"/><rect x="276" y="466" width="8" height="6" fill="#3e2414"/>
<rect x="110" y="350" width="180" height="118" rx="2" fill="#b07a4c" stroke="${DARK}" stroke-width="1.2"/>${inside}${tissue}${twine}${bins}
<rect x="110" y="350" width="180" height="2" rx="1" fill="${HI}"/>`;
}

/** A wicker basket of wrapping paper rolls standing on end. */
function rollBasket() {
  const rolls = [
    [338, 322, '#d62839', 'stripe'],
    [362, 330, '#e8b931', 'dot'],
    [349, 306, '#2e9e55', 'dot'],
    [370, 316, '#4da3ff', 'stripe'],
  ]
    .map(([x, top, c, kind]) => {
      const marks =
        kind === 'stripe'
          ? `<path d="${Array.from({ length: 6 }, (_, i) => `M${x - 6} ${top + 14 + i * 12}l12 -6`).join('')}" stroke="#fff" stroke-width="2.2" opacity=".75"/>`
          : Array.from({ length: 6 }, (_, i) => `<circle cx="${x + (i % 2 ? 2.5 : -2.5)}" cy="${top + 10 + i * 12}" r="1.8" fill="#fff" opacity=".8"/>`).join('');
      return `<rect x="${x - 6}" y="${top}" width="12" height="${420 - top}" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".7"/>${marks}
<rect x="${x + 2}" y="${top}" width="4" height="${420 - top}" fill="#000" opacity=".12"/><ellipse cx="${x}" cy="${top}" rx="6" ry="2.2" fill="${shade(c, 0.25)}" stroke="${shade(c, -0.3)}" stroke-width=".6"/><ellipse cx="${x}" cy="${top}" rx="2" ry=".9" fill="#8a6440"/>`;
    })
    .join('');
  const weave = [410, 422, 434, 446, 458].map((y) => `M${r1(327 + (y - 398) * 0.08)} ${y}H${r1(377 - (y - 398) * 0.08)}`).join('');
  return `${shadow(352, 30)}${rolls}<path d="M326 398H378L372 472H332Z" fill="#c49a6c" stroke="#8a6440" stroke-width="1"/><path d="${weave}" stroke="#a07848" stroke-width="1.4"/>
<path d="M340 400V470M352 400V470M364 400V470" stroke="#a07848" stroke-width=".8" stroke-dasharray="3 3" opacity=".7"/><rect x="323" y="393" width="58" height="8" rx="3" fill="#a87c4c" stroke="#8a6440" stroke-width=".8"/>`;
}

// Right: a sewing table with its machine under a rack of thread cones, a shelf with a jar of buttons, and a rolling drawer cart.

/** A rack of thread cones on pegs. */
function threadRack() {
  const colors = ['#d62839', '#2e9e55', '#f4f6fa', '#e8b931', '#4da3ff', '#ff8fb8', '#c0c6ce', '#8e4bc4', '#d62839', '#3f8a5c', '#f2c14e', '#2b2522', '#f4f6fa', '#d62839', '#2e9e55'];
  const cones = colors
    .map((c, i) => {
      const x = 76 + (i % 5) * 20;
      const y = 230 + Math.floor(i / 5) * 28;
      return `<rect x="${x - 7}" y="${y - 2}" width="14" height="3" rx="1" fill="#d9c29a"/><path d="M${x - 6} ${y - 2}L${x - 3.6} ${y - 20}H${x + 3.6}L${x + 6} ${y - 2}Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".6"/>
<path d="M${x - 5} ${y - 8}H${x + 5}M${x - 4.4} ${y - 13}H${x + 4.4}" stroke="${shade(c, -0.15)}" stroke-width=".6"/><rect x="${x - 1.4}" y="${y - 23}" width="2.8" height="4" fill="#d9c29a"/>`;
    })
    .join('');
  return `<rect x="58" y="196" width="114" height="96" rx="2" fill="${FRAME}" stroke="${DARK}" stroke-width="1"/><rect x="63" y="201" width="104" height="86" fill="${PEG}"/><rect x="63" y="201" width="104" height="3" fill="#000" opacity=".15"/>
${[0, 1, 2].map((r) => `<rect x="63" y="${230 + r * 28}" width="104" height="2.4" fill="#9a6a40"/>`).join('')}${cones}`;
}

/** A floating shelf with a glass jar of buttons at its right end. */
const buttonShelf = (() => {
  const buttons = [[296, 244, '#d62839'], [303, 246, '#2e9e55'], [309, 243, '#e8b931'], [299, 237, '#4da3ff'], [306, 236, '#f4f6fa'], [302, 230, '#ff8fb8'], [308, 229, '#d62839']]
    .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".5"/>`)
    .join('');
  return `<path d="M210 256v10l10 -10Z M302 256v10l-10 -10Z" fill="#7a5130"/><rect x="196" y="250" width="120" height="6" rx="1.5" fill="#9a6a40"/><rect x="196" y="250" width="120" height="1.6" fill="#c08a56"/>
<rect x="196" y="256" width="120" height="3" fill="#000" opacity=".12"/>${buttons}<rect x="291" y="225" width="22" height="25" rx="3" fill="#cfe8f5" opacity=".35" stroke="#8fb8cc" stroke-width="1"/>
<rect x="290" y="219" width="24" height="7" rx="1.5" fill="#d62839" stroke="#8e1a26" stroke-width=".6"/><path d="M294 230V246" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>`;
})();

/** A sewing table: the machine on its left end, a drape of plaid fabric over the front, a free stretch of top to its right. */
const sewingTable = (() => {
  const cream = '#f1e8d6';
  const edge = '#a8957a';
  const machine = `<rect x="56" y="372" width="100" height="12" rx="2" fill="${cream}" stroke="${edge}" stroke-width="1"/>
<rect x="128" y="330" width="24" height="44" rx="3" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="62" y="326" width="90" height="18" rx="6" fill="${cream}" stroke="${edge}" stroke-width="1"/>
<rect x="60" y="326" width="22" height="36" rx="4" fill="${cream}" stroke="${edge}" stroke-width="1"/><rect x="84" y="333" width="44" height="3" fill="#d62839"/><rect x="130" y="348" width="20" height="3" fill="#d62839"/>
<rect x="68" y="362" width="4" height="7" fill="#8a949e"/><path d="M70 369V374" stroke="#5a5f66" stroke-width="1"/><rect x="62" y="374" width="20" height="3" fill="#c0c6ce"/>
<circle cx="157" cy="342" r="9" fill="#c0c6ce" stroke="#7a848e" stroke-width="1"/><circle cx="157" cy="342" r="3" fill="#7a848e"/><path d="M66 330H148" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>
<rect x="111" y="316" width="2" height="10" fill="#7a848e"/><rect x="106" y="314" width="12" height="3" rx="1" fill="#d9c29a"/><rect x="107" y="317" width="10" height="9" fill="#d62839"/><rect x="106" y="325" width="12" height="2" rx="1" fill="#d9c29a"/>
<path d="M108 320Q88 318 74 330" stroke="#d62839" stroke-width=".8" fill="none"/>`;
  const plaid = `<path d="M84 384H114L116 408L100 404L86 410Z" fill="#2e7d4f" stroke="#1e5a37" stroke-width=".8"/><path d="M94 384V408M106 384V406M85 393H115M85 401H116" stroke="#d62839" stroke-width="1.6" opacity=".8"/>`;
  const leg = (x) => `<path d="M${x} 404L${x + 2} 470H${x + 8}L${x + 10} 404Z" fill="#7a5130" stroke="${DARK}" stroke-width=".8"/>`;
  return `${shadow(140, 104)}${leg(48)}${leg(222)}<rect x="44" y="394" width="192" height="16" fill="#9a6a40" stroke="${DARK}" stroke-width=".8"/>
<rect x="160" y="397" width="56" height="10" rx="1.5" fill="none" stroke="${DARK}" stroke-width=".8"/><circle cx="188" cy="402" r="2.2" fill="#c9a227"/>
<rect x="36" y="384" width="208" height="10" rx="2" fill="#b07a4c" stroke="${DARK}" stroke-width="1"/><rect x="36" y="384" width="208" height="1.8" rx="1" fill="${HI}"/>${machine}${plaid}`;
})();

/** A white rolling cart of see-through drawers, each holding a different color of supplies. */
const cart = (() => {
  const drawers = ['#d62839', '#2e9e55', '#e8b931']
    .map((c, i) => {
      const y = 390 + i * 24;
      return `<rect x="278" y="${y + 6}" width="64" height="12" rx="1" fill="${c}" opacity=".85"/><rect x="274" y="${y}" width="72" height="20" rx="2" fill="#fff" opacity=".5" stroke="#a8b0b8" stroke-width=".8"/>
<rect x="302" y="${y + 3}" width="16" height="4" rx="2" fill="#8a949e"/>`;
    })
    .join('');
  return `${shadow(310, 46)}<circle cx="278" cy="468" r="4" fill="#3a3a3a"/><circle cx="342" cy="468" r="4" fill="#3a3a3a"/>
<rect x="268" y="384" width="84" height="80" rx="3" fill="#e8ecf0" stroke="#a8b0b8" stroke-width="1"/>${drawers}
<rect x="266" y="380" width="88" height="6" rx="2" fill="#f4f6fa" stroke="#a8b0b8" stroke-width="1"/>`;
})();

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `<g id="art-craftroom-left">${kraft}${ribbonRack()}${cubes()}${rollBasket()}</g>`,
  right: () => `<g id="art-craftroom-right">${threadRack()}${buttonShelf}${sewingTable}${cart}</g>`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [{ x: [126, 274], y: [350, 350] }],
    right: [
      { x: [210, 282], y: [250, 250] },
      { x: [168, 228], y: [384, 384] },
      { x: [282, 338], y: [380, 380] },
    ],
  },
};
