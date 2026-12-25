// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// The front hall: a grandfather clock and a console table under a gilt mirror to the left; to the right the
// landing ends on a newel post and a column, beside a hall tree hung with winter coats and an umbrella stand.

const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
const [WOOD, DARK, LIGHT, HI] = ['#6b4226', '#4e2d17', '#8a5a36', '#a26a42'];
const CREAM = '#efe6d6'; // the staircase's painted stringer and balusters
const CREAM_EDGE = '#d6c8ae';

/** The grandfather clock: a hood with an arched pediment, the pendulum showing through the trunk door. */
const grandfatherClock = (() => {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `M${(96 + Math.sin(a) * 15).toFixed(1)} ${(234 - Math.cos(a) * 15).toFixed(1)}L${(96 + Math.sin(a) * 17.5).toFixed(1)} ${(234 - Math.cos(a) * 17.5).toFixed(1)}`;
  }).join('');
  return `${shadow(96, 36)}<path d="M66 470L68 462H124L126 470Z" fill="${DARK}"/>
<rect x="66" y="404" width="60" height="58" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="74" y="412" width="44" height="42" rx="2" fill="none" stroke="${HI}" stroke-width="1" opacity=".6"/>
<rect x="62" y="398" width="68" height="8" rx="2" fill="${LIGHT}" stroke="${DARK}" stroke-width=".8"/>
<rect x="74" y="266" width="44" height="132" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="74" y="266" width="3" height="132" fill="${HI}" opacity=".4"/>
<path d="M84 388V292A12 12 0 0 1 108 292V388Z" fill="#2a1a12" stroke="${LIGHT}" stroke-width="2"/>
<path d="M96 282V360" stroke="#c9a227" stroke-width="1.6"/><circle cx="96" cy="366" r="8" fill="#d8b74a" stroke="#a8841c" stroke-width="1"/><circle cx="94" cy="364" r="2.6" fill="#fff6d8" opacity=".7"/>
<path d="M88 300L94 294M88 330L100 318" stroke="#fff" stroke-width="2" opacity=".15" stroke-linecap="round"/>
<rect x="68" y="258" width="56" height="9" rx="2" fill="${LIGHT}" stroke="${DARK}" stroke-width=".8"/>
<rect x="70" y="204" width="52" height="56" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/>
<rect x="71" y="206" width="5" height="52" fill="${LIGHT}"/><rect x="116" y="206" width="5" height="52" fill="${LIGHT}"/>
<circle cx="96" cy="234" r="20" fill="#c9a227"/><circle cx="96" cy="234" r="17.5" fill="#fbf3e2"/><path d="${ticks}" stroke="#2a2a2a" stroke-width="1.2"/>
<path d="M96 234L96 222M96 234L104 238" stroke="#2a2a2a" stroke-width="1.6" stroke-linecap="round"/><circle cx="96" cy="234" r="1.6" fill="#2a2a2a"/>
<path d="M64 206Q64 192 80 190Q96 176 112 190Q128 192 128 206Z" fill="${LIGHT}" stroke="${DARK}" stroke-width="1"/>
<path d="M72 200Q96 184 120 200" stroke="${HI}" stroke-width="1.4" fill="none"/><circle cx="96" cy="180" r="4" fill="#c9a227"/><rect x="94.5" y="182" width="3" height="6" fill="#c9a227"/>`;
})();

/** A console table with a lamp, a bowl of pine cones and baubles and a framed photo, under an arched gilt mirror. */
const consoleTable = (() => {
  const cones = [[286, 386, '#7a4a2c'], [298, 383, '#b3202e'], [310, 386, '#7a4a2c'], [292, 380, '#c9a227'], [304, 378, '#2f7a4a']]
    .map(([x, y, c]) => (c === '#7a4a2c'
      ? `<ellipse cx="${x}" cy="${y}" rx="6" ry="8" fill="${c}"/><path d="M${x - 5} ${y - 2}h10M${x - 5} ${y + 3}h10M${x - 3} ${y - 6}h6" stroke="#4e2d17" stroke-width="1"/>`
      : `<circle cx="${x}" cy="${y}" r="5.6" fill="${c}"/><circle cx="${x - 1.8}" cy="${y - 1.8}" r="1.6" fill="#fff" opacity=".6"/>`)).join('');
  const mirror = `<path d="M240 352V272A36 36 0 0 1 312 272V352Z" fill="#c9a227" stroke="#8a6a12" stroke-width="1.2"/>
<path d="M248 344V272A28 28 0 0 1 304 272V344Z" fill="url(#mirror-g)" stroke="#a8841c" stroke-width="1"/>
<path d="M256 300L276 276M256 326L292 290M284 340L298 326" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/><circle cx="276" cy="232" r="3" fill="#c9a227"/>`;
  const lamp = `<circle cx="214" cy="350" r="42" fill="#ffd98a" class="halo"/>
<ellipse cx="214" cy="397" rx="11" ry="2.8" fill="#a8841c"/><path d="M206 396Q202 382 210 374V368h8v6Q226 382 222 396Z" fill="#e9dcc6" stroke="#c6b597" stroke-width="1"/>
<path d="M207 386H221" stroke="#2f7a4a" stroke-width="2"/><rect x="212.6" y="356" width="2.8" height="13" fill="#c9a227"/><path d="M200 358Q214 366 228 358Z" fill="#fff6d0" opacity=".7"/>
<path d="M202 330H226L234 358H194Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M208 330L205 358M214 330V358M220 330L223 358" stroke="#e2d4b4" stroke-width=".8"/>`;
  const drawer = (x) => `<rect x="${x}" y="406" width="70" height="12" rx="1.5" fill="${WOOD}" stroke="${DARK}" stroke-width=".8"/><rect x="${x + 29}" y="410.6" width="12" height="2.8" rx="1.4" fill="#d8b74a"/>`;
  return `${mirror}${shadow(276, 86)}<path d="M198 418h7l-2 52h-4Z M347 418h7l-2 52h-4Z" fill="${DARK}"/><rect x="198" y="448" width="156" height="5" fill="${WOOD}"/>
<path d="M246 448L242 428H310L306 448Z" fill="#c7a26a" stroke="#8f7244" stroke-width="1"/><path d="M${Array.from({ length: 9 }, (_, i) => `${250 + i * 6.5} 430v17`).join('M')}" stroke="#8f7244" stroke-width="1" opacity=".55"/>
<path d="M243 434H309M244.5 441H307.5" stroke="#8f7244" stroke-width="1.4" opacity=".7"/><rect x="240" y="425" width="72" height="5" rx="2.5" fill="#d8b884" stroke="#8f7244" stroke-width="1"/>
<rect x="196" y="404" width="160" height="16" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/>${drawer(203)}${drawer(279)}
<rect x="190" y="398" width="172" height="7" rx="2" fill="${LIGHT}" stroke="${DARK}" stroke-width=".8"/><rect x="190" y="398" width="172" height="2" rx="1" fill="${HI}"/>
${lamp}${cones}<path d="M280 386H320Q318 397 300 398Q282 397 280 386Z" fill="#fbf8f0" stroke="#c6b597" stroke-width="1"/><path d="M284 390.5H316" stroke="#24407a" stroke-width="1.4"/>
<rect x="328" y="372" width="20" height="26" rx="1" fill="${DARK}" transform="rotate(6 338 398)"/><rect x="331.5" y="375.5" width="13" height="18" fill="#cfe0ea" transform="rotate(6 338 398)"/>`;
})();

/** The landing runs on past the middle section and ends on a newel post, held up by a painted column. */
const landingEnd = `<rect x="0" y="206" width="17" height="264" fill="#000" opacity=".32"/>
<rect x="0" y="182" width="32" height="24" fill="#e9dcc6"/><rect x="0" y="178" width="34" height="5" fill="${LIGHT}"/><rect x="0" y="204" width="32" height="4" fill="#000" opacity=".18"/>
<rect x="16" y="208" width="16" height="244" fill="${CREAM}" stroke="${CREAM_EDGE}" stroke-width="1"/><rect x="27" y="208" width="5" height="244" fill="#000" opacity=".08"/>
<rect x="13" y="206" width="22" height="8" rx="1" fill="${CREAM}" stroke="${CREAM_EDGE}" stroke-width="1"/><rect x="12" y="448" width="24" height="22" rx="1" fill="${CREAM}" stroke="${CREAM_EDGE}" stroke-width="1"/>
<rect x="20" y="140" width="10" height="38" fill="${WOOD}"/><rect x="25" y="140" width="5" height="38" fill="#000" opacity=".18"/>
<rect x="17.5" y="135" width="15" height="6" rx="1.5" fill="#5a3620"/><circle cx="25" cy="129" r="6" fill="${WOOD}"/><circle cx="23" cy="127" r="2" fill="${HI}"/>`;

/** The hall tree: a bench with boots underneath, its hook rail hung with coats, a scarf and a bobble hat. */
const hallTree = (() => {
  const hook = (x) => `<path d="M${x} 260v6q0 4 4 4" stroke="#c9a227" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="260" r="2.4" fill="#d8b74a"/>`;
  const boot = (x, c, edge, tall) => `<path d="M${x} ${466 - tall}h12v${tall - 10}h8q5 0 5 6v4h-25Z" fill="${c}" stroke="${edge}" stroke-width=".8"/><rect x="${x - 1}" y="${466 - tall}" width="14" height="4" rx="1.5" fill="${edge}"/>`;
  const redCoat = `<path d="M146 266L128 280Q122 320 126 384H166Q170 320 164 280Z" fill="#b3202e" stroke="#7d1520" stroke-width="1"/>
<path d="M146 266L138 290L146 300L154 290Z" fill="#8f1d2c"/><path d="M146 300V384" stroke="#7d1520" stroke-width="1"/>${[316, 336, 356].map((y) => `<circle cx="150" cy="${y}" r="2" fill="#2a2a2a"/>`).join('')}
<path d="M130 286Q128 330 132 372" stroke="#e8606c" stroke-width="1.6" fill="none" opacity=".6"/>`;
  const scarf = `<path d="M176 266h9v86h-9Z" fill="#2f7a4a"/><path d="M183 266h9v74h-9Z" fill="#1d5232"/>
<path d="M176 286h9M176 306h9M176 326h9M183 280h9M183 300h9M183 320h9" stroke="#f4f8fc" stroke-width="4"/><path d="M177 352v6M180.5 352v6M184 352v6M184 340v6M187.5 340v6M191 340v6" stroke="#2f7a4a" stroke-width="1.4"/>`;
  const hat = `<path d="M198 298Q198 274 210 272Q222 274 222 298Z" fill="#e8b931" stroke="#a8841c" stroke-width=".8"/><path d="M204 282V296M210 278V296M216 282V296" stroke="#a8841c" stroke-width=".8" opacity=".6"/>
<rect x="196" y="294" width="28" height="9" rx="3" fill="#b3202e"/><circle cx="210" cy="269" r="6.5" fill="#fbf8f0" stroke="#d8cfba" stroke-width=".8"/>`;
  const puffer = `<path d="M240 266L224 280Q220 310 222 360H258Q260 310 256 280Z" fill="#24407a" stroke="#16294f" stroke-width="1"/>
<path d="M223 296H257M222 314H258M222 332H258M222 348H258" stroke="#16294f" stroke-width="1.2" opacity=".7"/><path d="M240 270V360" stroke="#c9a227" stroke-width="1"/><path d="M232 266Q240 276 248 266" stroke="#16294f" stroke-width="2" fill="none"/>`;
  const slats = Array.from({ length: 8 }, (_, i) => `M${142 + i * 14} 244V404`).join('');
  return `${shadow(190, 76)}<rect x="126" y="240" width="128" height="166" fill="${WOOD}"/><path d="${slats}" stroke="${DARK}" stroke-width="1" opacity=".5"/>
<rect x="126" y="252" width="128" height="10" fill="${LIGHT}" stroke="${DARK}" stroke-width=".8"/>
<path d="M120 242Q120 226 140 226Q190 212 240 226Q260 226 260 242Z" fill="${LIGHT}" stroke="${DARK}" stroke-width="1"/><path d="M130 236Q190 222 250 236" stroke="${HI}" stroke-width="1.4" fill="none"/>
<rect x="130" y="414" width="120" height="52" fill="#3a2416"/>${boot(140, '#c8323f', '#8f1d2c', 34)}${boot(160, '#c8323f', '#8f1d2c', 34)}${boot(196, '#7a4a2c', '#4e2d17', 26)}${boot(220, '#7a4a2c', '#4e2d17', 26)}
<path d="M196 444h12M220 444h12" stroke="#f4f8fc" stroke-width="3"/>
<rect x="120" y="240" width="8" height="230" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/><rect x="252" y="240" width="8" height="230" fill="${WOOD}" stroke="${DARK}" stroke-width="1"/>
<rect x="116" y="404" width="148" height="10" rx="2" fill="${LIGHT}" stroke="${DARK}" stroke-width="1"/><rect x="116" y="404" width="148" height="2" rx="1" fill="${HI}"/>
<rect x="132" y="396" width="56" height="9" rx="4" fill="#9b2335" stroke="#5e1420" stroke-width=".8"/>
${[146, 180, 210, 240].map(hook).join('')}${redCoat}${scarf}${hat}${puffer}`;
})();

/** A blue-and-white umbrella stand with a red umbrella and a walking stick. */
const umbrellaStand = `${shadow(322, 22)}<path d="M308 412Q304 380 312 364" stroke="${DARK}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M330 412L334 360Q334 350 326 350Q320 350 320 356" stroke="#8f1d2c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M326 412L332 376L340 412Z" fill="#c8323f" stroke="#8f1d2c" stroke-width="1"/>
<path d="M304 410H340L337 468H307Z" fill="#f4f6fa" stroke="#9fb2c8" stroke-width="1"/><path d="M305 418H339M306.5 460H337.5" stroke="#24407a" stroke-width="2.4"/>
<path d="M313 430q9 -8 18 0t-18 14q9 8 18 0" stroke="#24407a" stroke-width="1.6" fill="none"/><ellipse cx="322" cy="410" rx="18" ry="3" fill="#dde5ef" stroke="#9fb2c8" stroke-width="1"/>`;

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `${grandfatherClock}${consoleTable}`,
  right: () => `${landingEnd}${hallTree}${umbrellaStand}`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: { left: [], right: [] },
};
