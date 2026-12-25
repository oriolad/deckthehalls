// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
// The tree's living room: a sofa under a gallery of pictures by a lamp-lit end table to the left, and an upright
// piano with candles and a poinsettia to the right.

const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
/** `half` drawn as is and mirrored about x = `cx`. */
const both = (half, cx) => `${half}<g transform="translate(${2 * cx} 0) scale(-1 1)">${half}</g>`;
/** A framed print: `inner` is drawn in the picture area (x, y)–(x + w, y + h); the frame and mat surround it. */
const frame = (x, y, w, h, inner, wood = '#c9a227', edge = '#8a6a12') => `<rect x="${x - 2}" y="${y + 3}" width="${w + 4}" height="${h + 2}" fill="#000" opacity=".18"/>
<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="1.5" fill="${wood}" stroke="${edge}" stroke-width="1.2"/><rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" fill="#f4ecd8"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e9dfc8"/>${inner}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#000" stroke-opacity=".2"/>
<path d="M${x - 8} ${y - 8}H${x + w + 8}" stroke="#fff" stroke-width="1.2" opacity=".35"/>`;

/** The cream sofa, two plaid and snowflake cushions and a red knitted throw over its right arm. */
function sofa() {
  const [f, mid, dark, light] = ['#cdb48f', '#bea47c', '#8a7150', '#e0cba6'];
  const arm = `<path d="M134 452h10l-2 18h-6Z" fill="#4e2d17"/><path d="M112 454V372Q112 356 130 356Q148 356 148 372V454Z" fill="${f}" stroke="${dark}" stroke-width="1"/>
<ellipse cx="130" cy="372" rx="14" ry="14" fill="${mid}" stroke="${dark}" stroke-width=".8"/><path d="M124 372a6 6 0 1 1 6 6a3.4 3.4 0 1 1 -3.4 -3.4" stroke="${dark}" stroke-width="1.2" fill="none" opacity=".6"/>
<path d="M118 392V448" stroke="${light}" stroke-width="1.4" opacity=".6"/>`;
  const back = (x) => `<rect x="${x}" y="334" width="88" height="74" rx="12" fill="${mid}" stroke="${dark}" stroke-width=".8"/><path d="M${x + 10} 341Q${x + 44} 335 ${x + 78} 341" stroke="${light}" stroke-width="1.6" fill="none" opacity=".7"/>`;
  const seat = (x) => `<rect x="${x}" y="402" width="96" height="22" rx="6" fill="${light}" stroke="${dark}" stroke-width=".8"/><path d="M${x + 6} 406H${x + 90}" stroke="#fff" stroke-width="1.2" opacity=".4"/>`;
  const plaid = `<g transform="translate(176 386) rotate(-10)"><rect x="-19" y="-19" width="38" height="38" rx="8" fill="#b3202e" stroke="#7d1520" stroke-width="1"/>
<path d="M-8 -19V19M8 -19V19M-19 -8H19M-19 8H19" stroke="#7d1520" stroke-width="3.4" opacity=".55"/><path d="M0 -19V19M-19 0H19" stroke="#2f7a4a" stroke-width="1.4"/></g>`;
  const flake = `<g transform="translate(304 386) rotate(9)"><rect x="-19" y="-19" width="38" height="38" rx="8" fill="#2f7a4a" stroke="#1d5232" stroke-width="1"/>
<g stroke="#f4f8fc" stroke-width="2" stroke-linecap="round">${[0, 60, 120].map((a) => `<path d="M0 -11V11M-3 -8L0 -5L3 -8M-3 8L0 5L3 8" transform="rotate(${a})"/>`).join('')}</g></g>`;
  const fringe = 'l-3 6l-3 -6'.repeat(6);
  const knit = Array.from({ length: 5 }, (_, i) => `M${337 + i * 6} 384v54`).join('');
  const throwArt = `<path d="M334 368Q350 350 368 362V438${fringe}Z" fill="#c8323f" stroke="#8f1d2c" stroke-width="1"/>
<path d="${knit}" stroke="#8f1d2c" stroke-width="1" stroke-dasharray="3 2" opacity=".6"/><path d="M334 414H368M334 422H368" stroke="#fff6e6" stroke-width="3"/>
<path d="M338 364Q350 356 362 362" stroke="#e8606c" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return `${shadow(240, 126)}
<path d="M132 412V346Q132 322 158 320Q240 310 322 320Q348 322 348 346V412Z" fill="${f}" stroke="${dark}" stroke-width="1"/>
${back(150)}${back(242)}<rect x="128" y="422" width="224" height="32" rx="5" fill="${mid}" stroke="${dark}" stroke-width="1"/><rect x="132" y="424" width="216" height="3" fill="#000" opacity=".1"/>
${seat(144)}${seat(240)}${both(arm, 240)}${plaid}${flake}${throwArt}`;
}

/** The end table with its lamp, a stack of books on the shelf underneath. */
const endTable = `${shadow(74, 36)}<path d="M50 428h6l-1 42h-4Z M92 428h6l-1 42h-4Z" fill="#5a3620"/><rect x="48" y="446" width="52" height="4" fill="#6b4226"/>
<rect x="56" y="438" width="34" height="8" rx="1" fill="#24407a"/><rect x="58" y="431" width="30" height="7" rx="1" fill="#8f1d2c"/><path d="M58 434.5H88" stroke="#e8b931" stroke-width="1"/>
<rect x="48" y="410" width="52" height="20" fill="#7a4a2c" stroke="#4e2d17" stroke-width="1"/><circle cx="74" cy="420" r="2.4" fill="#d8b74a"/>
<rect x="42" y="404" width="64" height="7" rx="2" fill="#8a5a36"/><rect x="42" y="404" width="64" height="2" rx="1" fill="#a26a42"/>
<circle cx="74" cy="352" r="46" fill="#ffd98a" class="halo"/>
<path d="M65 404Q59 392 66 382Q74 376 82 382Q89 392 83 404Z" fill="#b3202e" stroke="#7d1520" stroke-width="1"/><path d="M62.5 387H85.5M61.5 397H86.5" stroke="#e8b931" stroke-width="1.4"/><path d="M68 386Q66 392 68 398" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none"/>
<rect x="72.6" y="366" width="2.8" height="13" fill="#c9a227"/><path d="M60 366Q74 374 88 366Z" fill="#fff6d0" opacity=".7"/>
<path d="M60 336H88L96 366H52Z" fill="#f4e9cf" stroke="#d8c8a4" stroke-width="1"/><path d="M66 336L62 366M74 336V366M82 336L86 366" stroke="#e2d4b4" stroke-width=".8"/><path d="M52 366H96" stroke="#b3202e" stroke-width="2"/>`;

/** Pictures over the sofa: a snowy night in the middle between a bauble and a star. */
const gallery = (() => {
  const night = `<rect x="212" y="206" width="56" height="44" fill="#1b3160"/><path d="M212 238Q228 228 244 236T268 232V250H212Z" fill="#eef4fb"/>
<path d="M254 218l7 14h-14Z M254 226l9 13h-18Z" fill="#23783f"/><rect x="252.8" y="238" width="2.4" height="4" fill="#6b4226"/><circle cx="222" cy="214" r="3" fill="#fdf3c8"/>
<circle cx="236" cy="212" r=".9" fill="#fff"/><circle cx="246" cy="220" r=".9" fill="#fff"/><circle cx="230" cy="224" r=".9" fill="#fff"/>
<path d="M222 240l5 -5 5 5Z" fill="#7a1f2b"/><rect x="223.5" y="240" width="7" height="5" fill="#e9dcc6"/><rect x="226" y="241.5" width="2" height="2" fill="#ffd98a"/>`;
  const bauble = `<circle cx="172" cy="230" r="9" fill="#b3202e"/><rect x="169" y="218" width="6" height="4" fill="#c9a227"/><circle cx="169" cy="227" r="2.4" fill="#fff" opacity=".5"/><path d="M172 218V212" stroke="#8a6a12"/>`;
  const star = `<polygon transform="translate(308 230)" points="0,-10 2.9,-4 9.5,-3.1 4.8,1.5 5.9,8.1 0,5 -5.9,8.1 -4.8,1.5 -9.5,-3.1 -2.9,-4" fill="#e8b931" stroke="#a8841c" stroke-width=".8"/>`;
  return `${frame(212, 206, 56, 44, night)}${frame(162, 214, 20, 32, bauble, '#6b4226', '#4e2d17')}${frame(298, 214, 20, 32, star, '#6b4226', '#4e2d17')}`;
})();

/** The upright piano with its bench, sheet music on the desk and a candlestick at each end of the lid. */
function piano() {
  const [wood, dark, light, hi] = ['#4a2a1a', '#2e1a10', '#6b4226', '#8a5a36'];
  const keys = Array.from({ length: 24 }, (_, i) => i).filter((i) => i % 7 !== 2 && i % 7 !== 6 && i < 23)
    .map((i) => `<rect x="${(154 + (i + 1) * 6.5 - 2).toFixed(1)}" y="386" width="4" height="7.5" rx=".6" fill="#1a1a1a"/>`).join('');
  const seams = Array.from({ length: 23 }, (_, i) => `M${(154 + (i + 1) * 6.5).toFixed(1)} 386v12`).join('');
  const candle = (x, d) => `<circle cx="${x}" cy="272" r="18" fill="#ffd98a" class="halo" style="animation-delay:-${d}s"/>
<ellipse cx="${x}" cy="316" rx="9" ry="2.6" fill="#a8841c"/><path d="M${x - 2} 314L${x - 1.4} 298H${x + 1.4}L${x + 2} 314Z" fill="#c9a227"/><ellipse cx="${x}" cy="298" rx="6" ry="2" fill="#c9a227"/>
<rect x="${x - 3}" y="276" width="6" height="22" rx="1" fill="#fbf3e2" stroke="#e2d4b4" stroke-width=".6"/>
<path d="M${x} 276V272" stroke="#3a3a3a" stroke-width=".8"/><g transform="translate(${x} 275)"><path class="flame" style="animation-delay:-${d}s" d="M0 0C-3.4 -3 -3.4 -7 0 -12C3.4 -7 3.4 -3 0 0Z" fill="#ffb02e"/>
<path class="flame" style="animation-delay:-${d + 0.3}s" d="M0 0C-1.6 -2 -1.6 -4 0 -6.5C1.6 -4 1.6 -2 0 0Z" fill="#fff0a8"/></g>`;
  const sheet = (d) => `<path d="${d}" fill="#fbf8f0" stroke="#d8cfba" stroke-width=".8"/>`;
  const staff = [336, 341, 350, 355].map((y) => `M200 ${y}H229M234 ${y}H264`).join('');
  const bracket = `<path d="M146 400h14v4q-6 12 -4 56h-6q2 -44 -4 -56Z" fill="${light}" stroke="${dark}" stroke-width=".8"/>`;
  return `${shadow(232, 104)}<rect x="146" y="460" width="172" height="10" fill="${dark}"/>
<rect x="150" y="404" width="164" height="56" fill="${wood}" stroke="${dark}" stroke-width="1"/>
<rect x="164" y="412" width="62" height="38" rx="2" fill="none" stroke="${hi}" stroke-width="1" opacity=".6"/><rect x="238" y="412" width="62" height="38" rx="2" fill="none" stroke="${hi}" stroke-width="1" opacity=".6"/>
${[218, 229, 240].map((x) => `<rect x="${x - 3}" y="454" width="6" height="5" rx="1.5" fill="#d8b74a"/>`).join('')}${both(bracket, 232)}
<rect x="148" y="324" width="168" height="50" fill="${wood}" stroke="${dark}" stroke-width="1"/><rect x="156" y="330" width="152" height="38" rx="2" fill="none" stroke="${hi}" stroke-width="1" opacity=".5"/>
<rect x="150" y="372" width="164" height="12" fill="${dark}"/><circle cx="232" cy="378" r="1.6" fill="#d8b74a"/>
<rect x="144" y="382" width="176" height="20" fill="${light}" stroke="${dark}" stroke-width="1"/><rect x="154" y="386" width="156" height="12" fill="#f8f4ea"/>
<path d="${seams}" stroke="#cfc6b4" stroke-width=".6"/>${keys}<rect x="154" y="386" width="156" height="2" fill="#000" opacity=".25"/><rect x="144" y="398" width="176" height="2" fill="${hi}" opacity=".6"/>
${sheet('M196 362L200 330H230V362Z')}${sheet('M232 362V330H262L266 362Z')}<path d="${staff}" stroke="#9a9384" stroke-width=".6"/>
<path d="M206 345h4M216 352h3M240 338h4M252 347h3" stroke="#3a3a3a" stroke-width="1.6" stroke-linecap="round"/><rect x="186" y="360" width="92" height="4" fill="${hi}"/>
<rect x="142" y="316" width="180" height="9" rx="2" fill="${light}" stroke="${dark}" stroke-width="1"/><rect x="145" y="317" width="174" height="1.6" fill="${hi}"/>
<rect x="200" y="292" width="22" height="25" rx="1" fill="#c9a227" transform="rotate(-6 211 316)"/><rect x="204" y="296" width="14" height="17" fill="#cfe0ea" transform="rotate(-6 211 316)"/>
${candle(162, 0)}${candle(302, 0.5)}
<ellipse cx="232" cy="476" rx="58" ry="4" fill="#000" opacity=".22"/><path d="M188 436h7l-1 38h-5Z M269 436h7l-1 38h-5Z" fill="${dark}"/>
<rect x="180" y="428" width="104" height="10" rx="2" fill="${light}" stroke="${dark}" stroke-width="1"/><rect x="184" y="421" width="96" height="9" rx="4" fill="#9b2335" stroke="#5e1420" stroke-width=".8"/><path d="M190 423.5H274" stroke="#b13a4b" stroke-width="1.2"/>`;
}

/** A wreath print over the piano. */
const wreathPrint = (() => {
  const leaves = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return `<ellipse cx="${(232 + Math.cos(a) * 15).toFixed(1)}" cy="${(227 + Math.sin(a) * 15).toFixed(1)}" rx="6" ry="3.4" transform="rotate(${Math.round((a * 180) / Math.PI) + 90} ${(232 + Math.cos(a) * 15).toFixed(1)} ${(227 + Math.sin(a) * 15).toFixed(1)})" fill="${i % 2 ? '#2f7a4a' : '#1d5232'}"/>`;
  }).join('');
  const berries = [[-12, -8], [13, -6], [-6, 13], [10, 10], [0, -15]].map(([x, y]) => `<circle cx="${232 + x}" cy="${227 + y}" r="2" fill="#d42a3a"/>`).join('');
  const bow = `<path d="M232 242l-9 -5v10Z M232 242l9 -5v10Z" fill="#b3202e"/><path d="M231 243l-4 9M233 243l4 9" stroke="#b3202e" stroke-width="2.4" stroke-linecap="round"/><circle cx="232" cy="242" r="2.4" fill="#8f1d2c"/>`;
  return frame(204, 202, 56, 52, `<rect x="204" y="202" width="56" height="52" fill="#f3eadb"/>${leaves}${berries}${bow}`);
})();

/** A poinsettia in a brass pot on a little wooden plant stand. */
const poinsettia = (() => {
  const leaf = (a, r, rx, ry, fill) => `<ellipse cx="${(70 + Math.cos(a) * r).toFixed(1)}" cy="${(350 + Math.sin(a) * r * 0.8).toFixed(1)}" rx="${rx}" ry="${ry}" transform="rotate(${Math.round((a * 180) / Math.PI)} ${(70 + Math.cos(a) * r).toFixed(1)} ${(350 + Math.sin(a) * r * 0.8).toFixed(1)})" fill="${fill}"/>`;
  const green = [0.3, 1.2, 2.2, 2.9, 3.9, 5.4].map((a) => leaf(a, 18, 14, 6, '#1d5232')).join('');
  const red = Array.from({ length: 8 }, (_, i) => leaf((i / 8) * Math.PI * 2 + 0.2, 12, 13, 5.4, i % 2 ? '#c8202f' : '#e0313f')).join('');
  const inner = Array.from({ length: 5 }, (_, i) => leaf((i / 5) * Math.PI * 2 + 0.6, 6, 7, 3.4, '#b3202e')).join('');
  return `${shadow(70, 30)}<path d="M50 404L44 470M90 404L96 470M70 404V470" stroke="#6b4226" stroke-width="5" stroke-linecap="round"/><rect x="52" y="440" width="36" height="4" fill="#5a3620"/>
<rect x="44" y="398" width="52" height="7" rx="2" fill="#8a5a36"/><rect x="44" y="398" width="52" height="2" rx="1" fill="#a26a42"/>
<path d="M54 372H86L82 398H58Z" fill="#c9a227" stroke="#8a6a12" stroke-width="1"/><rect x="52" y="370" width="36" height="5" rx="1.5" fill="#d8b74a" stroke="#8a6a12" stroke-width=".8"/><path d="M59 378L61 394" stroke="#fff" stroke-width="2" opacity=".35"/>
${green}${red}${inner}${[[-2, -1], [2, 1], [1, -3], [-2, 2]].map(([x, y]) => `<circle cx="${70 + x}" cy="${350 + y}" r="1.6" fill="#f2c14e"/>`).join('')}`;
})();

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left: () => `${gallery}${endTable}${sofa()}`,
  right: () => `${wreathPrint}${poinsettia}${piano()}`,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: { left: [], right: [] },
};
