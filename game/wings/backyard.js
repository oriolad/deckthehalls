// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down; here the snow starts at y 420.
// Left: snowy pines, a chopping stump, a little red shed with a lantern by its door, a birdhouse on a post.
// Right: snowy pines, a pyramid of snowballs, a garden bench, a lantern on a shepherd's hook.
const SNOW = '#f4f8fc';
const IRON = '#26302f';
const r1 = (n) => Math.round(n * 10) / 10;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="5" fill="#3d5470" opacity=".22"/>`;
/** A lump of drifted snow along y from x0 to x1. */
const drift = (x0, x1, y, h) => `<path d="M${x0} ${y}Q${r1((x0 * 3 + x1) / 4)} ${y - h} ${r1((x0 + x1) / 2)} ${y - h * 0.7}Q${r1((x0 + x1 * 3) / 4)} ${y - h} ${x1} ${y}Z" fill="${SNOW}"/>`;

/** A snowy pine like the yard's own, `h` tall and `w` wide, standing on (x, y). */
function pine(x, y, h, w) {
  const tiers = [0, 1, 2].map((k) => {
    const hw = (w / 2) * (1 - k * 0.24);
    const bottom = y - 10 - h * 0.27 * k;
    const top = bottom - h * 0.5;
    const lip = (dx) => r1(x + hw * dx);
    return `<path d="M${x} ${r1(top)}L${lip(1)} ${r1(bottom)}Q${x} ${r1(bottom + 7)} ${lip(-1)} ${r1(bottom)}Z" fill="${k % 2 ? '#24603a' : '#1d5232'}"/>
<path d="M${lip(-1)} ${r1(bottom)}Q${x} ${r1(bottom + 7)} ${lip(1)} ${r1(bottom)}Q${lip(0.62)} ${r1(bottom - 6)} ${lip(0.3)} ${r1(bottom - 2)}Q${x} ${r1(bottom - 7)} ${lip(-0.3)} ${r1(bottom - 2)}Q${lip(-0.62)} ${r1(bottom - 6)} ${lip(-1)} ${r1(bottom)}Z" fill="${SNOW}"/>
<path d="M${x} ${r1(top)}L${lip(0.16)} ${r1(top + h * 0.1)}Q${x} ${r1(top + h * 0.13)} ${lip(-0.16)} ${r1(top + h * 0.1)}Z" fill="${SNOW}"/>`;
  }).join('');
  return `<rect x="${x - 4}" y="${y - 14}" width="8" height="14" fill="#4e2d17"/>${tiers}`;
}

/** A hanging lantern with its glow, hung from (x, y). */
const lantern = (x, y) => `<circle cx="${x}" cy="${y + 20}" r="30" fill="#ffcf7a" class="halo"/><path d="M${x} ${y}v4" stroke="${IRON}" stroke-width="1.4"/><circle cx="${x}" cy="${y + 6}" r="3" fill="none" stroke="${IRON}" stroke-width="1.4"/>
<path d="M${x - 9} ${y + 14}H${x + 9}L${x} ${y + 8}Z" fill="${IRON}"/><rect x="${x - 7}" y="${y + 14}" width="14" height="18" fill="#ffe7a3" stroke="${IRON}" stroke-width="2" stroke-linejoin="round"/>
<path d="M${x} ${y + 14}V${y + 32}" stroke="${IRON}" stroke-width="1"/><circle cx="${x}" cy="${y + 25}" r="2.4" fill="#fff6d8"/><rect x="${x - 9}" y="${y + 32}" width="18" height="4" rx="1" fill="${IRON}"/>`;

/** A sawn stump capped with snow; its top is 428. */
const stump = (x) => `${shadow(x, 452, 40)}<path d="M${x - 32} 430V448Q${x - 36} 454 ${x - 40} 455H${x + 40}Q${x + 36} 454 ${x + 32} 448V430Z" fill="#6b4226" stroke="#4e2d17" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M${x - 20} 436V452M${x - 4} 438V454M${x + 14} 436V452" stroke="#4e2d17" stroke-width="1.2" opacity=".6"/><path d="M${x + 18} 432V450" stroke="#000" stroke-opacity=".12" stroke-width="10"/>
<ellipse cx="${x}" cy="430" rx="32" ry="7" fill="#c79a6b" stroke="#6b4226" stroke-width="1.2"/><ellipse cx="${x}" cy="430" rx="18" ry="3.6" fill="none" stroke="#a87a4e" stroke-width="1"/>
<path d="M${x - 30} 429Q${x - 18} 420 ${x - 2} 424Q${x + 12} 419 ${x + 28} 428Q${x + 14} 432 ${x} 431Q${x - 16} 433 ${x - 30} 429Z" fill="${SNOW}"/>`;

/** A barn-red garden shed: plank walls, a snowy gable roof, a door with a wreath and a lit window. */
const shed = (() => {
  const red = '#9c3b32';
  const dk = '#6e2620';
  const trim = '#f2efe8';
  const planks = Array.from({ length: 9 }, (_, i) => `M${136 + i * 16} 334V446`).join('');
  return `${shadow(196, 448, 92)}<path d="M124 446V334L196 286L268 334V446Z" fill="${red}"/><path d="${planks}" stroke="${dk}" stroke-width="1.2" opacity=".7"/><rect x="246" y="330" width="22" height="116" fill="#000" opacity=".1"/>
<path d="M112 342L196 278L280 342" stroke="${trim}" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M112 342L196 278L280 342" stroke="#3b3f4a" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 -6)"/>
<path d="M106 340L196 270L286 340Q282 330 270 328Q262 318 246 316Q236 304 222 302Q210 290 196 288Q180 292 168 302Q154 304 146 316Q130 318 122 328Q110 330 106 340Z" fill="${SNOW}"/>
<rect x="124" y="440" width="144" height="6" fill="${dk}"/>
<rect x="170" y="370" width="52" height="76" fill="${trim}"/><rect x="175" y="375" width="42" height="71" fill="${red}" stroke="${dk}" stroke-width="1"/><path d="M175 375L217 446M217 375L175 446" stroke="${trim}" stroke-width="4"/><rect x="175" y="406" width="42" height="5" fill="${trim}"/>
<circle cx="211" cy="420" r="2.4" fill="#d8b74a"/>
<rect x="232" y="350" width="28" height="30" fill="${trim}"/><rect x="236" y="354" width="20" height="22" fill="#f3b45c"/><rect x="236" y="354" width="20" height="22" fill="url(#porch-pane-g)"/><path d="M246 354V376M236 365H256" stroke="${trim}" stroke-width="2.4"/>
<path d="M230 381h32" stroke="${SNOW}" stroke-width="4" stroke-linecap="round"/>
<circle cx="196" cy="338" r="10" fill="none" stroke="#1f5a33" stroke-width="6"/><circle cx="196" cy="338" r="10" fill="none" stroke="#2a7240" stroke-width="2" stroke-dasharray="3 4"/><path d="M196 347l-5 -3v6ZM196 347l5 -3v6Z" fill="#d62839"/>
<path d="M132 352H152V356" stroke="${IRON}" stroke-width="2.4" fill="none"/>${lantern(150, 356)}${drift(116, 172, 450, 10)}${drift(220, 276, 450, 8)}`;
})();

/** A birdhouse on a post, a little snow on its roof. */
const birdhouse = (x) => `${shadow(x, 450, 16)}<rect x="${x - 4}" y="356" width="8" height="94" fill="#6b4226" stroke="#4e2d17" stroke-width="1"/>
<path d="M${x - 16} 358V330L${x} 316L${x + 16} 330V358Z" fill="#e8b931" stroke="#b58c1e" stroke-width="1.2" stroke-linejoin="round"/><circle cx="${x}" cy="338" r="5" fill="#3b2a1e"/><rect x="${x - 1.2}" y="346" width="2.4" height="7" fill="#6b4226"/>
<path d="M${x - 22} 334L${x} 312L${x + 22} 334" stroke="#2e7d46" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x - 22} 330L${x} 308L${x + 22} 330Q${x + 14} 326 ${x + 8} 320Q${x} 316 ${x - 8} 320Q${x - 14} 326 ${x - 22} 330Z" fill="${SNOW}"/>
<rect x="${x - 18}" y="356" width="36" height="4" rx="1" fill="#6b4226"/>${drift(x - 14, x + 14, 452, 6)}`;

/** A wooden garden bench with a snowy back; its seat is 414. */
const bench = (() => {
  const wood = '#8a5a36';
  const lt = '#a26a42';
  const dk = '#5a3620';
  const slat = (y, h) => `<rect x="118" y="${y}" width="164" height="${h}" rx="1.5" fill="${wood}" stroke="${dk}" stroke-width="1"/><rect x="119" y="${y}" width="162" height="1.4" fill="${lt}"/>`;
  return `${shadow(200, 454, 96)}<path d="M130 452V368M270 452V368" stroke="${dk}" stroke-width="8" stroke-linecap="round"/><path d="M138 424V452M262 424V452" stroke="${dk}" stroke-width="7" stroke-linecap="round"/>
${slat(372, 9)}${slat(386, 9)}<rect x="122" y="396" width="156" height="18" fill="#000" opacity=".12"/>${slat(414, 7)}${slat(422, 6)}<rect x="120" y="428" width="160" height="3" fill="#000" opacity=".2"/>
<path d="M118 372q14 -7 30 -2q20 -5 36 0q24 -5 40 -1q18 -4 30 1q16 -4 28 2Z" fill="${SNOW}"/><path d="M120 414q20 -5 38 -1q10 -3 20 1Z M226 414q16 -4 30 -1q10 -2 24 1Z" fill="${SNOW}"/>
${drift(112, 160, 456, 7)}${drift(240, 290, 456, 8)}`;
})();

/** A packed snowball, shadowed low right with a glint of moonlight. */
const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d3e0ee"/><circle cx="${r1(x - r * 0.13)}" cy="${r1(y - r * 0.13)}" r="${r1(r * 0.83)}" fill="#f7fafd"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#b9cadb" stroke-width="1.2"/>
<path d="M${r1(x - r * 0.6)} ${r1(y - r * 0.2)}A${r1(r * 0.66)} ${r1(r * 0.66)} 0 0 1 ${r1(x - r * 0.2)} ${r1(y - r * 0.6)}" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
const snowballs = (x) => `${shadow(x, 452, 36)}${[-22, 0, 22].map((d) => ball(x + d, 442, 11)).join('')}${[-11, 11].map((d) => ball(x + d, 423, 11)).join('')}${ball(x, 404, 11)}`;

/** A lantern on a shepherd's hook. */
const hook = (x) => `${shadow(x, 452, 12)}<path d="M${x} 452V318Q${x} 304 ${x - 14} 304Q${x - 26} 304 ${x - 26} 316V322" stroke="${IRON}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M${x - 6} 452h12" stroke="${IRON}" stroke-width="3" stroke-linecap="round"/>
<path d="M${x - 22} 303.4q10 -5 20 -1" stroke="${SNOW}" stroke-width="2.6" fill="none" stroke-linecap="round"/>${lantern(x - 26, 322)}${drift(x - 12, x + 12, 454, 5)}`;

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `${pine(40, 418, 168, 82)}${pine(360, 418, 120, 56)}${stump(62)}${shed}${birdhouse(312)}`,
  right: () => `${pine(44, 418, 142, 70)}${pine(352, 418, 176, 84)}${snowballs(72)}${bench}${hook(318)}`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: [
      { x: [42, 82], y: [428, 428] }, // snowy stump
    ],
    right: [
      { x: [136, 264], y: [414, 414] }, // garden bench seat
    ],
  },
};
