// Wrapping room decorations: sets of wrapping paper loaded on the wall rack (origin: the middle of the rack's top
// dowel, see RACK in scene.js), craft supplies (origin: bottom centre, standing on the worktable, the shelf under
// the pegboard, the paper rack, the window sill or the floor) and handmade crafts hung to dry on the string line
// (origin: the point on the string the clothespin grips).
import { GOLD, MULTI, RAINBOW, bowShape, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { RACK, RACK_ART } from './scene.js';

const LINE_ART = '<path d="M-40 0H40" stroke="#d9c29a" stroke-width="1.4"/><path d="M-40 0H40" stroke="#a8875a" stroke-width="1.4" stroke-dasharray="1.4 4" opacity=".6"/>';

export const CRAFTROOM_CATEGORIES = [
  {
    id: 'paperrolls', scenes: ['craftroom'], slot: true, slotVerb: 'loads the paper rack!', name: 'Wrapping Paper', short: 'Paper',
    icon: 'candypaper', iconView: '-50 -18 100 100', view: '-70 -32 140 250', previewArt: RACK_ART, tape: '#d62839',
  },
  { id: 'crafts', scenes: ['craftroom'], name: 'Craft Supplies', short: 'Supplies', icon: 'halfwrapped', view: '-34 -60 68 64', tape: '#2e9e55' },
  { id: 'craftline', scenes: ['craftroom'], name: 'Hung to Dry', short: 'Line', icon: 'papersnowflake', view: '-36 -8 72 76', previewArt: LINE_ART, tape: '#e8b931' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
/** The base color of the `i`th part of a multi-colored item, and its fill (lightened or darkened by `tone` when single-colored). */
const hueOf = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const fillOf = (c, i, tone = 0) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : tone ? shade(c, tone) : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.2" fill="#000" opacity=".25"/>`;
const PAPER_BACK = '#f2ede2';
const KRAFT = '#c49a6c';
const TWINE = '#d9c29a';
const WOOD = '#d9b48a';

/** A repeating pattern whose id carries its colors, so previews and the room never share an id with different content. */
function pattern(style, cols, w, h, body, attrs = '') {
  const id = `craft-${style}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}"${attrs}>${body}</pattern>` };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/>${pat ? `<path d="${d}" fill="url(#${pat.id})"/>` : ''}`;

/** A four-pointed glint of light centred on (x, y). */
const glint = (x, y, s, fill = '#fff') =>
  `<path d="M${x} ${r1(y - s)}L${r1(x + s * 0.22)} ${r1(y - s * 0.22)}L${r1(x + s)} ${y}L${r1(x + s * 0.22)} ${r1(y + s * 0.22)}L${x} ${r1(y + s)}L${r1(x - s * 0.22)} ${r1(y + s * 0.22)}L${r1(x - s)} ${y}L${r1(x - s * 0.22)} ${r1(y - s * 0.22)}Z" fill="${fill}"/>`;

// ---------- wrapping paper (a roll on each of the rack's dowels, the bottom one unrolled down the wall) ----------

const ROLL_HW = RACK.w / 2 - 16; // half the length of a roll, between the rack's wall plates
const ROLL_R = RACK.r;
const CAP_RX = 3.6;
const SHEET_END = 204; // where the unrolled sheet starts to curl
const ROLL_DEFS = `<linearGradient id="craft-roll-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset=".2" stop-color="#fff" stop-opacity=".34"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<linearGradient id="craft-sheet-shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".14"/><stop offset=".18" stop-color="#fff" stop-opacity=".12"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".1"/><stop offset=".86" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>`;

/** A roll of paper on the dowel at `y`: printed with `pat` over `base`, its right end showing the rolled layers and core. */
function roll(y, base, pat, over = '') {
  const t = y - ROLL_R;
  const b = y + ROLL_R;
  const hw = ROLL_HW;
  const body = `M${-hw} ${t}H${hw}V${b}H${-hw}A${CAP_RX} ${ROLL_R} 0 0 1 ${-hw} ${t}Z`;
  const edge = edgeOf(base);
  return `${withPattern(body, base, pat)}<path d="M${-hw} ${b - 3}H${hw}" stroke="${edge}" stroke-width=".5" opacity=".5"/>${over}
<path d="${body}" fill="url(#craft-roll-shade)"/><path d="${body}" fill="none" stroke="${edge}" stroke-width=".6"/><rect x="-9" y="${b - 6}" width="6" height="5" fill="#fff" opacity=".45" transform="rotate(-6 -6 ${b - 3})"/>
<ellipse cx="${hw}" cy="${y}" rx="${CAP_RX}" ry="${ROLL_R}" fill="${shade(base, -0.12)}" stroke="${edge}" stroke-width=".6"/>
<ellipse cx="${hw}" cy="${y}" rx="2.9" ry="10.4" fill="none" stroke="${PAPER_BACK}" stroke-width=".5" opacity=".7"/><ellipse cx="${hw}" cy="${y}" rx="2.3" ry="7.8" fill="none" stroke="${PAPER_BACK}" stroke-width=".5" opacity=".7"/>
<ellipse cx="${hw}" cy="${y}" rx="1.7" ry="5.4" fill="#c9a27a" stroke="#8a6a44" stroke-width=".5"/><ellipse cx="${r1(hw + 0.2)}" cy="${y}" rx=".9" ry="3.2" fill="#5a3620"/>`;
}

/** The sheet hanging from the bottom roll, curling up at its end to show the paper's plain back. */
function sheet(base, pat, over = '') {
  const top = RACK.rows.at(-1);
  const hw = ROLL_HW;
  const end = SHEET_END;
  const d = `M${-hw} ${top}H${hw}V${end}Q0 ${end + 3} ${-hw} ${end}Z`;
  return `${withPattern(d, base, pat)}${over}<path d="${d}" fill="url(#craft-sheet-shade)"/><path d="${d}" fill="none" stroke="${edgeOf(base)}" stroke-width=".6"/>
<rect x="${-hw}" y="${top + ROLL_R}" width="${hw * 2}" height="6" fill="#000" opacity=".18"/>
<path d="M${-hw} ${end}Q0 ${end + 3} ${hw} ${end}L${r1(hw + 0.6)} ${end + 4}Q${r1(hw + 1)} ${end + 8} ${hw - 4} ${end + 8}Q0 ${end + 10.6} ${-hw + 4} ${end + 8}Q${r1(-hw - 1)} ${end + 8} ${r1(-hw - 0.6)} ${end + 4}Z" fill="${PAPER_BACK}" stroke="#b9ae98" stroke-width=".6"/>
<path d="M${-hw + 3} ${end + 6.4}Q0 ${end + 8.6} ${hw - 3} ${end + 6.4}" stroke="#000" stroke-width="1.4" opacity=".08" fill="none"/><path d="M${-hw + 2} ${end + 2.4}Q0 ${end + 5} ${hw - 2} ${end + 2.4}" stroke="#fff" stroke-width="1" opacity=".7" fill="none"/>`;
}

/**
 * A rack of paper: `prints` gives each roll top to bottom as `[base, pattern]` (the last one is unrolled), `over`
 * draws extra art on the roll at `y` (index `i`) and `sheetOver` on the sheet.
 */
function rack(prints, over = () => '', sheetOver = '') {
  const [lowBase, lowPat] = prints.at(-1);
  return `<defs>${ROLL_DEFS}${prints.map(([, p]) => p.def).join('')}</defs>${sheet(lowBase, lowPat, sheetOver)}${RACK.rows
    .map((y, i) => roll(y, prints[i][0], prints[i][1], over(y, i)))
    .join('')}`;
}

const ROLLS_HIT = `<rect x="${-ROLL_HW - 6}" y="${-ROLL_R - 4}" width="${ROLL_HW * 2 + 12}" height="${SHEET_END + ROLL_R + 16}" fill="transparent"/>`;

const fibres = (c, w, h) =>
  `<rect width="${w}" height="${h}" fill="${c}"/><path d="M2 3h4M${r1(w * 0.55)} ${r1(h * 0.45)}h3M4 ${r1(h * 0.8)}h5M${r1(w * 0.7)} 1.6h3M${r1(w * 0.3)} ${r1(h * 0.6)}h2" stroke="${shade(c, -0.14)}" stroke-width=".5"/>`;
const foilBody = (c) =>
  `<rect width="20" height="20" fill="${c}"/><rect x="2" width="5" height="20" fill="#fff" opacity=".34"/><rect x="9" width="1.4" height="20" fill="#fff" opacity=".24"/><rect x="13" width="4" height="20" fill="#000" opacity=".1"/>`;
const stamp = (x, y, R, c) => `<polygon transform="translate(${x} ${y})" points="${starPoints(R, R * 0.42)}" fill="${c}"/>`;

const PAPERS = [
  {
    id: 'candypaper', name: 'Candy Stripes', color: '#d62839', accent: '#f4f6fa', accentName: 'Print',
    draw: (c, a) =>
      rack([
        [c, pattern('candy', [c, a], 12, 12, `<rect width="12" height="12" fill="${a}"/><rect width="5" height="12" fill="${c}"/><rect x="7.6" width="1.4" height="12" fill="${c}" opacity=".55"/>`, ' patternTransform="rotate(40)"')],
        [c, pattern('mint', [c, a], 16, 16, `<rect width="16" height="16" fill="${c}"/>${[[4, 4], [12, 12]]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${a}"/><circle cx="${x}" cy="${y}" r="1.8" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="1.41 1.41"/><circle cx="${x}" cy="${y}" r=".7" fill="${a}"/>`)
          .join('')}`)],
        [a, pattern('cstar', [c, a], 14, 14, `<rect width="14" height="14" fill="${a}"/>${stamp(3.5, 3.8, 2.8, c)}${stamp(10.5, 10.8, 2.8, c)}<circle cx="10.5" cy="3.5" r=".8" fill="${c}"/><circle cx="3.5" cy="10.5" r=".8" fill="${c}"/>`)],
      ]),
  },
  {
    id: 'dotpaper', name: 'Polka Dots', color: '#2e9e55', accent: '#f4f6fa', accentName: 'Print',
    draw: (c, a) =>
      rack([
        [c, pattern('dots', [c, a], 12, 12, `<rect width="12" height="12" fill="${c}"/><circle cx="3" cy="3" r="2.2" fill="${a}"/><circle cx="9" cy="9" r="2.2" fill="${a}"/>`)],
        [a, pattern('dotsinv', [c, a], 8, 8, `<rect width="8" height="8" fill="${a}"/><circle cx="2" cy="2" r="1.3" fill="${c}"/><circle cx="6" cy="6" r="1.3" fill="${c}"/>`)],
        [c, pattern('confetti', [c, a], 14, 14, `<rect width="14" height="14" fill="${c}"/><circle cx="3" cy="4" r="1.6" fill="${a}"/><circle cx="10" cy="2.6" r="1.1" fill="${GOLD}"/><circle cx="7.6" cy="9.6" r="1" fill="${a}"/><circle cx="12.4" cy="11.6" r="1.4" fill="${GOLD}"/><circle cx="2.4" cy="11.4" r=".7" fill="${a}"/>`)],
      ]),
  },
  {
    id: 'plaidpaper', name: 'Tartan Plaid', color: '#8f1d2c', accent: '#2e7d46', accentName: 'Print',
    draw: (c, a) =>
      rack([
        [c, pattern('gingham', [c], 8, 8, `<rect width="8" height="8" fill="#f4f6fa"/><rect width="4" height="8" fill="${c}" opacity=".45"/><rect width="8" height="4" fill="${c}" opacity=".45"/>`)],
        [a, pattern('pinplaid', [c, a], 12, 12, `<rect width="12" height="12" fill="${a}"/><rect x="3" width="1" height="12" fill="${c}"/><rect y="3" width="12" height="1" fill="${c}"/><rect x="8" width=".6" height="12" fill="${GOLD}"/><rect y="8" width="12" height=".6" fill="${GOLD}"/>`)],
        [c, pattern('tartan', [c, a], 24, 24, `<rect width="24" height="24" fill="${c}"/><rect width="24" height="7" fill="${a}" opacity=".55"/><rect width="7" height="24" fill="${a}" opacity=".55"/>
<rect y="15" width="24" height="1.6" fill="#1b1b1b" opacity=".45"/><rect x="15" width="1.6" height="24" fill="#1b1b1b" opacity=".45"/>
<rect y="3" width="24" height=".8" fill="#e8b931" opacity=".8"/><rect x="3" width=".8" height="24" fill="#e8b931" opacity=".8"/>`)],
      ]),
  },
  {
    id: 'flakepaper', name: 'Snowflake Print', color: '#24407a', accent: '#f4f6fa', accentName: 'Print',
    draw: (c, a) =>
      rack([
        [c, pattern('flakes', [c, a], 26, 26, `<rect width="26" height="26" fill="${c}"/><g transform="translate(7 7) scale(.3)">${snowflakeShape(a, 1.6)}</g><g transform="translate(20 19) scale(.22)">${snowflakeShape(a, 1.6)}</g><circle cx="19" cy="6" r=".8" fill="${a}"/><circle cx="6" cy="20" r=".8" fill="${a}"/>`)],
        [a, pattern('flakesinv', [c, a], 16, 16, `<rect width="16" height="16" fill="${a}"/><g transform="translate(4 4) scale(.2)">${snowflakeShape(c, 1.6)}</g><g transform="translate(12 12) scale(.2)">${snowflakeShape(c, 1.6)}</g>`)],
        [c, pattern('snowfall', [c, a], 30, 30, `<rect width="30" height="30" fill="${c}"/><g transform="translate(9 10) scale(.34)">${snowflakeShape(a, 1.6)}</g><g transform="translate(23 23) scale(.2)">${snowflakeShape(a, 1.6)}</g>
${[[22, 5, 0.9], [4, 24, 1.1], [15, 17, 0.6], [27, 13, 0.7], [13, 28, 0.8], [2, 3, 0.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/>`).join('')}${stamp(25, 7.4, 2, a)}`)],
      ]),
  },
  {
    id: 'kraftpaper', name: 'Kraft & Twine', color: KRAFT, accent: '#d62839', accentName: 'Twine & stamps',
    draw: (c, a) => {
      const twine = (d, w = 1.6) => `<path d="${d}" stroke="${a}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="${w}" fill="none" stroke-dasharray="1.2 1.8"/>`;
      const y = RACK.rows[1];
      const wraps = twine(`M-30 ${y - ROLL_R}L-24 ${y + ROLL_R}M-6 ${y - ROLL_R}L0 ${y + ROLL_R}M20 ${y - ROLL_R}L26 ${y + ROLL_R}`);
      const bow = twine(`M-3 ${y + 2}C-14 ${y - 8} -16 ${y + 6} -3 ${y + 2}M-3 ${y + 2}C8 ${y - 8} 10 ${y + 6} -3 ${y + 2}M-3 ${y + 2}Q-8 ${y + 12} -12 ${y + 22}M-3 ${y + 2}Q0 ${y + 12} 4 ${y + 20}`);
      return rack(
        [
          [c, pattern('krafttree', [c, a], 18, 18, `${fibres(c, 18, 18)}<path d="M5 1L8.6 7H6.8L10 12H0L3.2 7H1.4Z" fill="${a}" opacity=".85"/><rect x="4.4" y="12" width="1.2" height="2.2" fill="${a}" opacity=".85"/><circle cx="14" cy="4" r=".8" fill="${a}"/><circle cx="13" cy="14.6" r=".8" fill="${a}"/>`)],
          [c, pattern('kraftline', [c, a], 10, 10, `${fibres(c, 10, 10)}<rect x="4.4" width="1.2" height="10" fill="${a}" opacity=".75"/><rect x="8" width=".5" height="10" fill="#fff" opacity=".5"/>`)],
          [c, pattern('kraftstar', [c, a], 20, 20, `${fibres(c, 20, 20)}<g opacity=".85">${stamp(5, 5.4, 3.6, a)}${stamp(15, 15.4, 2.6, a)}</g><circle cx="15" cy="5" r=".7" fill="#fff" opacity=".7"/>`)],
        ],
        (_, i) => (i === 1 ? `${wraps}${bow}` : ''),
      );
    },
  },
  {
    id: 'foilpaper', name: 'Metallic Foil', color: '#e8b931', accent: '#b8c2cc', accentName: 'Second foil',
    draw: (c, a) =>
      rack(
        [
          [c, pattern('foil', [c], 20, 20, foilBody(c), ' patternTransform="rotate(25)"')],
          [a, pattern('foil', [a], 20, 20, foilBody(a), ' patternTransform="rotate(25)"')],
          [c, pattern('foilstar', [c, a], 24, 24, `<rect width="24" height="24" fill="${c}"/><rect x="2" width="4" height="24" fill="#fff" opacity=".22"/>${stamp(6, 6.4, 3.6, a)}${stamp(18, 18.4, 3.6, a)}<circle cx="18" cy="6" r=".8" fill="#fff"/><circle cx="6" cy="18" r=".8" fill="#fff"/>`)],
        ],
        (y) => `${glint(-24, y - 5, 3)}${glint(18, y - 7, 2.2)}${glint(4, y + 4, 1.6)}`,
        `${glint(-20, 150, 3.4)}${glint(22, 176, 2.6)}${glint(-6, 192, 1.8)}<path d="M-30 132L-6 204M-18 132L6 204" stroke="#fff" stroke-width="5" opacity=".14"/>`,
      ),
  },
];

// ---------- craft supplies (standing on the worktable, a shelf, the sill or the floor) ----------

/** A kraft gift tag on its string at (x, y), turned by `rot`. */
const tag = (x, y, rot, fill) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -6Q-3 -11 1 -14" stroke="${TWINE}" stroke-width=".7" fill="none"/><path d="M-4 -5L-1.6 -8H1.6L4 -5V8H-4Z" fill="${fill}" stroke="#00000044" stroke-width=".4"/>
<circle cy="-5.4" r=".9" fill="#5a3620"/><path d="M-2.4 0h4.8M-2.4 2.4h3.6M-2.4 4.8h4.2" stroke="#8a5a36" stroke-width=".5" opacity=".7"/></g>`;

/** A ready-made gift bow seen from slightly above, centred on (x, y). */
function rosette(x, y, r, col, edge) {
  const loops = (n, rad, len, off) =>
    Array.from({ length: n }, (_, i) => `<ellipse cy="${r1(-rad)}" rx="${r1(len * 0.42)}" ry="${r1(len)}" transform="rotate(${r1(off + (i * 360) / n)})"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(1 .72)"><g fill="${col}" stroke="${edge}" stroke-width=".6">${loops(8, r * 0.5, r * 0.5, 0)}${loops(6, r * 0.28, r * 0.36, 30)}</g>
<circle r="${r1(r * 0.22)}" fill="${col}" stroke="${edge}" stroke-width=".6"/><path d="M${r1(-r * 0.6)} ${r1(-r * 0.5)}q${r1(r * 0.3)} ${r1(-r * 0.3)} ${r1(r * 0.6)} ${r1(-r * 0.2)}" stroke="#fff" stroke-width="1" opacity=".5" fill="none" stroke-linecap="round"/></g>`;
}

const SUPPLIES = [
  {
    id: 'ribbontower', name: 'Ribbon Tower', color: MULTI, multi: true, hit: standHit(40, 56),
    draw: (c) => {
      const spools = [0, 1, 2, 3]
        .map((i) => {
          const y = -6 - i * 12; // bottom of this spool
          const fill = fillOf(c, i, [0, 0.3, -0.2, 0.5][i]);
          const edge = edgeOf(hueOf(c, i));
          return `<rect x="-10" y="${y - 10}" width="20" height="9" fill="${fill}" stroke="${edge}" stroke-width=".6"/><path d="M-10 ${y - 7}h20M-10 ${y - 4}h20" stroke="${edge}" stroke-width=".4" opacity=".5"/><rect x="-10" y="${y - 10}" width="5" height="9" fill="#fff" opacity=".25"/>
<rect x="-12" y="${y - 11.6}" width="24" height="2" rx=".8" fill="${WOOD}" stroke="#a8814f" stroke-width=".4"/><rect x="-12" y="${y - 1.6}" width="24" height="2" rx=".8" fill="${WOOD}" stroke="#a8814f" stroke-width=".4"/>`;
        })
        .join('');
      // Ribbon pulled off two spools, falling down the side and curling on the table.
      const tails = [0, 2]
        .map((i) => {
          const y = r1(-11.5 - i * 12);
          return `<path d="M9 ${y}C${15 + i} ${y} ${15 + i} ${r1(y / 2)} ${14 + i} -5Q${13 + i} -1 ${20 + i * 2} -1.4" stroke="${fillOf(c, i, [0, 0.3, -0.2, 0.5][i])}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
        })
        .join('');
      return `${SHADOW(17)}<rect x="-15" y="-5" width="30" height="5" rx="1.6" fill="#9a6a40"/><rect x="-15" y="-5" width="30" height="1.4" rx=".7" fill="#c08a56"/>
<rect x="-1.4" y="-54" width="2.8" height="50" fill="#b07a4c"/>${spools}${tails}<circle cy="-54" r="2.8" fill="${GOLD}" stroke="#8a6d1c" stroke-width=".5"/><circle cx="-.8" cy="-54.8" r=".9" fill="#fff" opacity=".7"/>`;
    },
  },
  {
    id: 'halfwrapped', name: 'Half-Wrapped Gift', color: '#d62839', accent: '#f4f6fa', accentName: 'Print',
    hit: standHit(58, 34),
    draw: (c, a) => {
      const pat = pattern('giftwrap', [c, a], 8, 8, `<rect width="8" height="8" fill="${c}"/><circle cx="2" cy="2" r="1.1" fill="${a}"/><circle cx="6" cy="6" r="1.1" fill="${a}"/>`);
      const edge = edgeOf(c);
      const front = 'M-24 -26H4V0H-24Z';
      const paperTop = 'M-24 -26L-18 -32H-4L-10 -26Z';
      const flap = 'M4 0L10 -6H26L22 0Z';
      return `<defs>${pat.def}</defs>${SHADOW(28)}
<path d="M-29 -1.4q2 -6 5 -3q3 3 5 -2q2 -4 4 -1" stroke="${GOLD}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
${withPattern(flap, c, pat)}<path d="${flap}" fill="none" stroke="${edge}" stroke-width=".6"/>
<path d="M4 -26L10 -32V-6L4 0Z" fill="${KRAFT}" stroke="#8a6a44" stroke-width=".6"/><path d="M-10 -26L-4 -32H10L4 -26Z" fill="#d6b080" stroke="#8a6a44" stroke-width=".6"/><path d="M-3 -29H7" stroke="#8a6a44" stroke-width=".5"/>
${withPattern(front, c, pat)}${withPattern(paperTop, c, pat)}<path d="M-24 -26H4" stroke="${shade(c, 0.3)}" stroke-width="1"/><path d="${front}" fill="none" stroke="${edge}" stroke-width=".6"/><path d="${paperTop}" fill="none" stroke="${edge}" stroke-width=".6"/>
<rect x="-1" y="-20" width="9" height="4" fill="#fff" opacity=".55" transform="rotate(-8 3 -18)"/>
<g transform="translate(3 0) rotate(-6 16 -3)"><path d="M10 -3.6L27 -6L27 -4.6L10 -2.4Z" fill="#c8d0d8" stroke="#8a949e" stroke-width=".4"/><path d="M10 -2.4L26 -1.4L25.6 -.4L10 -1.6Z" fill="#c8d0d8" stroke="#8a949e" stroke-width=".4"/>
<ellipse cx="7" cy="-4.4" rx="3.4" ry="2" fill="none" stroke="#2f6fdc" stroke-width="1.8"/><ellipse cx="7" cy="-.8" rx="3.4" ry="2" fill="none" stroke="#2f6fdc" stroke-width="1.8"/><circle cx="10.4" cy="-2.6" r=".7" fill="#5a5f66"/></g>`;
    },
  },
  {
    id: 'tagjar', name: 'Jar of Gift Tags', color: '#d62839', hit: standHit(30, 50),
    draw: (c) => {
      const jar = 'M-11 -30Q-12 -27 -12 -22V-3Q-12 0 -9 0H9Q12 0 12 -3V-22Q12 -27 11 -30Z';
      return `${SHADOW(14)}${tag(-6, -38, -18, WOOD)}${tag(5, -40, 14, '#f4f6fa')}${tag(-1, -44, -4, c)}${tag(9, -34, 30, '#e8b931')}
${tag(-5, -12, 10, '#f4f6fa')}${tag(4, -15, -12, WOOD)}${tag(-1, -22, 4, '#2e9e55')}
<path d="${jar}" fill="#dff3ff" opacity=".35"/><path d="${jar}" fill="none" stroke="#fff" stroke-width=".9" opacity=".85"/>
<path d="M-9 -24V-5" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/><path d="M9 -22V-10" stroke="#fff" stroke-width=".8" opacity=".4" stroke-linecap="round"/>
<rect x="-12" y="-33" width="24" height="4" rx="1.6" fill="#eef4f8" opacity=".75" stroke="#fff" stroke-width=".6"/>
<path d="M-11.6 -27H11.6" stroke="${c}" stroke-width="2.6"/><path d="M-11.6 -27.6H11.6" stroke="#fff" stroke-width=".5" opacity=".4"/><g transform="translate(6 -27) scale(.38)">${bowShape(c)}</g>`;
    },
  },
  {
    id: 'bowpile', name: 'Pile of Bows', color: '#d62839', accent: '#2e9e55', accentName: 'Second color', hit: standHit(54, 30),
    draw: (c, a) => {
      const bow = (x, y, r, col) => rosette(x, y, r, col, edgeOf(col));
      return `${SHADOW(26)}${bow(-12, -16, 10, a)}${bow(10, -17, 10, GOLD)}${bow(-18, -7, 9, c)}${bow(18, -7, 9, a)}${bow(0, -8, 11, c)}
<path d="M-26 -3q4 3 8 0q4 -3 8 0" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M12 -2q5 3 9 0q4 -3 6 1" stroke="${GOLD}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'glitterjars', name: 'Glitter Jars', color: MULTI, multi: true, hit: standHit(50, 34),
    draw: (c) => {
      const jar = (x, h, i) => {
        const fill = fillOf(c, i * 2, [0, 0.35, -0.2][i]);
        const edge = edgeOf(hueOf(c, i * 2));
        const sparkle = [[-3.4, 0.3], [2.6, 0.55], [-0.4, 0.75], [3.4, 0.2], [-2.4, 0.9], [0.8, 0.4]]
          .map(([dx, f], k) => `<circle cx="${r1(x + dx)}" cy="${r1(-2 - (h - 8) * f)}" r="${k % 2 ? 0.5 : 0.7}" fill="#fff"/>`)
          .join('');
        return `<rect x="${x - 7}" y="${-h}" width="14" height="${h}" rx="2.6" fill="#dff3ff" opacity=".35"/><path d="M${x - 7} ${r1(-h * 0.7)}Q${x} ${r1(-h * 0.7 - 1.6)} ${x + 7} ${r1(-h * 0.7)}V-2.6Q${x + 7} 0 ${x + 4.4} 0H${x - 4.4}Q${x - 7} 0 ${x - 7} -2.6Z" fill="${fill}" stroke="${edge}" stroke-width=".5"/>${sparkle}
<rect x="${x - 7}" y="${-h}" width="14" height="${h}" rx="2.6" fill="none" stroke="#fff" stroke-width=".7" opacity=".8"/><path d="M${x - 5} ${-h + 4}V-4" stroke="#fff" stroke-width="1.2" opacity=".5" stroke-linecap="round"/>
<rect x="${x - 6.4}" y="${-h - 4.6}" width="12.8" height="5" rx="1.2" fill="#b8c2cc" stroke="#7d8892" stroke-width=".5"/><path d="M${x - 4.4} ${-h - 4.2}v4.2M${x - 1.4} ${-h - 4.2}v4.2M${x + 1.6} ${-h - 4.2}v4.2M${x + 4.6} ${-h - 4.2}v4.2" stroke="#7d8892" stroke-width=".4"/>`;
      };
      const spill = [[-24, -1, 0], [-21, -.6, 1], [22, -1.2, 2], [25, -.6, 0], [-25.4, -2, 2], [20, -.4, 1]]
        .map(([x, y, i]) => `<circle cx="${x}" cy="${y}" r=".8" fill="${fillOf(c, i * 2, [0, 0.35, -0.2][i])}"/>`)
        .join('');
      return `${SHADOW(24)}${jar(-15, 18, 0)}${jar(15, 16, 2)}${jar(0, 24, 1)}${spill}${glint(-10, -24, 2.6)}${glint(20, -22, 2)}`;
    },
  },
  {
    id: 'stampset', name: 'Stamps & Ink Pad', color: '#d62839', accent: '#2e9e55', accentName: 'Handles', hit: standHit(58, 30),
    draw: (c, a) => {
      const stampBlock = (x, w, h, knob) => `<rect x="${r1(x - w / 2)}" y="-2" width="${w}" height="2" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".4"/><rect x="${r1(x - w / 2)}" y="${-2 - h}" width="${w}" height="${h}" rx=".8" fill="#c08a56" stroke="#7a5130" stroke-width=".5"/><rect x="${r1(x - w / 2)}" y="${-2 - h}" width="${w}" height="1.4" fill="#e2b98a"/>
<rect x="${r1(x - 1.6)}" y="${-2 - h - 6}" width="3.2" height="6" fill="#a87346"/><circle cx="${x}" cy="${-2 - h - 6 - knob}" r="${knob}" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cx="${r1(x - knob * 0.35)}" cy="${r1(-2 - h - 6 - knob * 1.35)}" r="${r1(knob * 0.3)}" fill="#fff" opacity=".5"/>`;
      return `${SHADOW(28)}<path d="M-27 -8L-24 -22H-3L-4 -8Z" fill="#3a3f46" stroke="#22262b" stroke-width=".5"/><path d="M-23 -20H-5" stroke="#fff" stroke-width=".8" opacity=".25"/>
<path d="M-28 -10H-3L-3.6 -7H-27.4Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/><path d="M-25 -9H-12" stroke="#fff" stroke-width=".6" opacity=".3"/>
<rect x="-28" y="-7" width="25" height="7" rx="1" fill="#5a5f66" stroke="#3a3f46" stroke-width=".5"/><rect x="-28" y="-7" width="25" height="1.4" fill="#fff" opacity=".2"/>
${stampBlock(8, 12, 7, 4)}${stampBlock(22, 9, 5, 3.2)}
<path d="M-22 3L-2 3L-4 -1.4H-20Z" fill="#f4f6fa" stroke="#c9ccd0" stroke-width=".4"/><g transform="translate(-12 .8) scale(1 .4)">${stamp(0, 0, 4.4, c)}</g><circle cx="-7" cy="1.6" r=".5" fill="${c}"/><circle cx="-17" cy="0" r=".4" fill="${c}"/>`;
    },
  },
  {
    id: 'gluegun', name: 'Glue Gun', color: '#2f6fdc', hit: standHit(54, 40),
    draw: (c) => {
      const edge = edgeOf(c);
      return `${SHADOW(22)}<ellipse cx="-18" cy="-1" rx="9" ry="2.2" fill="#8fd6c8" opacity=".85"/><circle cx="-17" cy="-1.6" r="1.6" fill="#fffef4" opacity=".9"/>
<rect x="-28" y="-4" width="12" height="2.4" rx="1.2" fill="#fffef4" stroke="#d9d4c8" stroke-width=".4" transform="rotate(-6 -22 -3)"/><rect x="-27" y="-2.4" width="12" height="2.4" rx="1.2" fill="#fffef4" stroke="#d9d4c8" stroke-width=".4"/>
<path d="M-8 -24L-12 0M-2 -24L4 0" stroke="#5a5f66" stroke-width="1.4" fill="none"/><path d="M-13 0H5" stroke="#5a5f66" stroke-width="1.6" stroke-linecap="round"/>
<path d="M10 -8Q16 -4 20 -2T27 0" stroke="#2b2522" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<rect x="14" y="-34" width="12" height="6" rx="2.4" fill="#fffef4" opacity=".9" stroke="#d9d4c8" stroke-width=".5"/>
<path d="M2 -27L14 -27L12 -8Q11.6 -5 8 -5H5Q3 -5 3.4 -8Z" fill="${shade(c, -0.15)}" stroke="${edge}" stroke-width=".6"/>
<path d="M-14 -36H12Q16 -36 16 -31Q16 -25 12 -25H-14Q-16 -25 -16 -30.5Q-16 -36 -14 -36Z" fill="${c}" stroke="${edge}" stroke-width=".6"/><path d="M-13 -34H11" stroke="#fff" stroke-width="1.4" opacity=".35" stroke-linecap="round"/>
<path d="M-2 -25Q-1 -18 3 -17" stroke="${edge}" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="5" y="-23" width="6" height="2.6" rx="1" fill="#000" opacity=".15"/>
<path d="M-16 -33L-22 -30L-25 -24L-23 -23L-18 -27L-16 -28Z" fill="#c9a227" stroke="#8a6d1c" stroke-width=".5"/><path d="M-24 -23.6q-1 6 3 10" stroke="#fffef4" stroke-width=".8" fill="none" opacity=".9"/>`;
    },
  },
  {
    id: 'giftstack', name: 'Stack of Gifts', color: '#2e9e55', accent: '#d62839', accentName: 'Ribbons', hit: standHit(48, 56),
    draw: (c, a) => {
      const dots = pattern('giftdot', [c], 8, 8, `<rect width="8" height="8" fill="#f4f6fa"/><circle cx="2" cy="2" r="1.2" fill="${c}"/><circle cx="6" cy="6" r="1.2" fill="${c}"/>`);
      const box = (y, w, h, fill, pat) => {
        const x = -w / 2;
        const body = `M${x} ${y - h + 3}H${-x}V${y}H${x}Z`;
        const lid = `M${x - 1} ${y - h}H${-x + 1}V${y - h + 4}H${x - 1}Z`;
        return `${withPattern(body, fill, pat)}<path d="${body}" fill="none" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="${x}" y="${y - h + 4}" width="${w}" height="1.6" fill="#000" opacity=".15"/>
${withPattern(lid, fill, pat)}<path d="${lid}" fill="none" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="${x - 1}" y="${y - h}" width="${w + 2}" height="1.2" fill="#fff" opacity=".3"/>
<rect x="-2" y="${y - h}" width="4" height="${h}" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/><rect x="${x}" y="${r1(y - h / 2 + 1)}" width="${w}" height="3" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/>`;
      };
      return `<defs>${dots.def}</defs>${SHADOW(22)}${box(0, 40, 18, c)}${box(-18, 30, 16, '#f4f6fa', dots)}${box(-34, 20, 14, c)}
<g transform="translate(0 -48) scale(.45)">${bowShape(a)}</g>
<path d="M15 -12q4 2 5 4" stroke="${TWINE}" stroke-width=".7" fill="none"/><g transform="translate(21 -3) rotate(-14)"><path d="M-4 -5L-1.6 -8H1.6L4 -5V5H-4Z" fill="${WOOD}" stroke="#8a6a44" stroke-width=".4"/><circle cy="-5.4" r=".8" fill="#5a3620"/><path d="M-2.4 -1.6h4.8M-2.4 .8h3.6" stroke="${a}" stroke-width=".6"/></g>`;
    },
  },
];

// ---------- crafts hung to dry (pegged to the string line) ----------

/** A wooden clothespin gripping the string at (x, 0). */
const pin = (x = 0, rot = 0) =>
  `<g transform="translate(${x} 0)${rot ? ` rotate(${rot})` : ''}"><rect x="-2.6" y="-10" width="5.2" height="18" rx="1.2" fill="#e2c391" stroke="#a8814f" stroke-width=".6"/><path d="M0 -10V8" stroke="#a8814f" stroke-width=".6"/>
<rect x="-2.6" y="-10" width="1.4" height="18" fill="#fff" opacity=".3"/><rect x="-3" y="-5.6" width="6" height="2.4" rx=".6" fill="#9aa3ab" stroke="#6b737b" stroke-width=".4"/></g>`;
const lineHit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;

/** A point `rad` from (cx, cy), `deg` clockwise from straight up. */
function polar(cx, cy, rad, deg) {
  const t = ((deg - 90) * Math.PI) / 180;
  return [r1(cx + Math.cos(t) * rad), r1(cy + Math.sin(t) * rad)];
}

/** A six-armed paper snowflake centred on (cx, cy), its cut-outs as even-odd holes. */
function cutFlake(cx, cy, R) {
  const poly = (pts) => `M${pts.map(([x, y]) => `${x} ${y}`).join('L')}Z`;
  const outer = poly(Array.from({ length: 12 }, (_, i) => polar(cx, cy, i % 2 ? R * 0.66 : R, i * 30)));
  const hub = poly(Array.from({ length: 12 }, (_, i) => polar(cx, cy, i % 2 ? R * 0.09 : R * 0.2, i * 30)));
  const holes = Array.from({ length: 6 }, (_, k) => {
    const deg = k * 60;
    const diamond = poly([polar(cx, cy, R * 0.86, deg), ...[[0.7, 5], [0.54, 0], [0.7, -5]].map(([f, d]) => polar(cx, cy, R * f, deg + d))]);
    const [hx, hy] = polar(cx, cy, R * 0.42, deg + 30);
    const s = r1(R * 0.08);
    return `${diamond}M${r1(hx - s)} ${hy}a${s} ${s} 0 1 0 ${r1(s * 2)} 0a${s} ${s} 0 1 0 ${r1(-s * 2)} 0Z`;
  }).join('');
  return `${outer}${hub}${holes}`;
}

/** A paper star, folded into ridges, centred on (cx, cy). */
function foldedStar(cx, cy, R, c) {
  const pts = Array.from({ length: 10 }, (_, i) => polar(cx, cy, i % 2 ? R * 0.42 : R, i * 36));
  const light = shade(c, 0.28);
  const dark = shade(c, -0.14);
  return `${pts.map((p, i) => {
    const q = pts[(i + 1) % 10];
    return `<path d="M${cx} ${cy}L${p[0]} ${p[1]}L${q[0]} ${q[1]}Z" fill="${i % 2 ? dark : light}"/>`;
  }).join('')}<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${edgeOf(c)}" stroke-width=".6" stroke-linejoin="round"/>`;
}

/** A popsicle stick from (x1, y1) to (x2, y2). */
function stick(x1, y1, x2, y2, fill, edge) {
  const len = r1(Math.hypot(x2 - x1, y2 - y1));
  const deg = r1((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
  return `<g transform="translate(${x1} ${y1}) rotate(${deg})"><rect x="-1" y="-3" width="${r1(len + 2)}" height="6" rx="3" fill="${fill}" stroke="${edge}" stroke-width=".6"/><path d="M2 -1.6H${r1(len - 2)}" stroke="#fff" stroke-width=".8" opacity=".35" stroke-linecap="round"/></g>`;
}

const HUNG = [
  {
    id: 'papersnowflake', name: 'Paper Snowflake', color: '#f4f6fa', hit: lineHit(-25, -10, 50, 64),
    draw: (c) => {
      const d = cutFlake(0, 30, 23);
      return `<path d="${d}" fill="#000" opacity=".15" fill-rule="evenodd" transform="translate(1.2 1.4)"/><path d="${d}" fill="${c}" fill-rule="evenodd" stroke="${shade(c, -0.25)}" stroke-width=".5"/>
<path d="M0 8V52M-19 19L19 41M-19 41L19 19" stroke="${shade(c, -0.12)}" stroke-width=".5" opacity=".8"/>${pin()}`;
    },
  },
  {
    id: 'feltstocking', name: 'Felt Stocking', color: '#d62839', accent: '#f4f6fa', accentName: 'Cuff', hit: lineHit(-14, -10, 38, 64),
    draw: (c, a) => {
      const leg = 'M-9 13V40Q-9 54 3 54H14Q23 54 23 46Q23 38 14 38H7V13Z';
      const specks = [[-5, 20], [3, 24], [-6, 33], [2, 36], [12, 44], [18, 50], [-3, 47], [6, 50]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".5" fill="${shade(c, -0.15)}"/>`)
        .join('');
      return `<path d="${leg}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>${specks}<path d="M-7 15V40Q-7 52 3 52H14Q21 52 21 46Q21 40 14 40H5V15" fill="none" stroke="${a}" stroke-width=".8" stroke-dasharray="1.6 1.8"/>
<path d="M-6 18V36" stroke="#fff" stroke-width="1.4" opacity=".2" stroke-linecap="round"/><polygon transform="translate(-1 28) rotate(8)" points="${starPoints(5, 2.1)}" fill="${GOLD}" stroke="#8a6d1c" stroke-width=".4"/>
${[[5, 33], [-4, 44], [9, 47]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="${GOLD}"/>`).join('')}
<rect x="-11" y="4" width="20" height="11" rx="2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M-10 6.2H8" stroke="#fff" stroke-width="1" opacity=".4"/>
<text x="-1" y="12.4" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="5.6" fill="${c}">Noel</text>${pin(-1)}`;
    },
  },
  {
    id: 'mittenpair', name: 'Mitten Pair', color: '#2e9e55', accent: '#f4f6fa', accentName: 'Pattern', hit: lineHit(-24, -10, 48, 52),
    draw: (c, a) => {
      const edge = edgeOf(c);
      const mitten = `<path d="M-7 7V22Q-7 33 0 33Q7 33 7 22V20Q12 20 12 14Q12 9 7 11V7Z" fill="${c}" stroke="${edge}" stroke-width=".6"/>
<path d="M-7 15l2.3 -2.6 2.3 2.6 2.4 -2.6 2.3 2.6 2.3 -2.6 2.4 2.6" stroke="${a}" stroke-width="1.2" fill="none"/><path d="M-5 24h0M-1 26h0M3 24h0M-3 29h0M1 29h0" stroke="${a}" stroke-width="1.4" stroke-linecap="round"/>
<path d="M-5 18V27" stroke="#fff" stroke-width="1.2" opacity=".22" stroke-linecap="round"/>
<rect x="-8" y="1" width="16" height="7" rx="1.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M-5 2v5M-2 2v5M1 2v5M4 2v5" stroke="${edgeOf(a)}" stroke-width=".5" opacity=".6"/>`;
      return `<path d="M-8 6Q0 22 8 6" stroke="${c}" stroke-width="1.2" fill="none"/><g transform="translate(-13 4)">${mitten}</g><g transform="translate(13 4) scale(-1 1)">${mitten}</g>${pin(-13, -6)}${pin(13, 6)}`;
    },
  },
  {
    id: 'merrycard', name: 'Handmade Card', color: '#f4f6fa', accent: '#d62839', accentName: 'Lettering', hit: lineHit(-21, -10, 44, 66),
    draw: (c, a) => {
      const stickers = [[-4, 34], [4, 30], [-1, 27], [6, 38], [-7, 40], [2, 41]]
        .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.2" fill="${RAINBOW[i % RAINBOW.length]}"/>`)
        .join('');
      const glitter = [[-12, 12], [12, 10], [-13, 46], [13, 48], [-10, 26], [11, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".6" fill="${GOLD}"/>`).join('');
      return `<g transform="rotate(3 0 4)"><path d="M-16 5L20 7L19 55L-16 53Z" fill="${shade(c, -0.12)}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<rect x="-18" y="4" width="34" height="50" rx="1" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="-15.4" y="6.6" width="28.8" height="44.8" fill="none" stroke="${a}" stroke-width=".8" stroke-dasharray="2.4 1.6"/>
<text x="-1" y="18" text-anchor="middle" transform="rotate(-4 -1 16)" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="9" fill="${a}">Merry</text>
<path d="M-1 22L-10 44H8Z" fill="#2e7d46" stroke="#fff" stroke-width=".8" stroke-linejoin="round"/><path d="M-6 34Q-1 31 4 33M-8 40Q-1 37 6 40" stroke="${GOLD}" stroke-width=".8" fill="none"/>${stickers}
<rect x="-2.6" y="44" width="3.2" height="3.4" fill="#8a5a36"/><polygon transform="translate(-1 21.6)" points="${starPoints(3.2, 1.3)}" fill="${GOLD}"/>
<path d="M8 49c-1.6 -1.2 -1.4 -2.6 -.4 -2.6q.4 0 .4 .6q0 -.6 .4 -.6c1 0 1.2 1.4 -.4 2.6Z" fill="${a}"/>${glitter}</g>${pin()}`;
    },
  },
  {
    id: 'paperstar', name: 'Folded Paper Star', color: '#e8b931', hit: lineHit(-24, -10, 48, 62),
    draw: (c) =>
      `<path d="M0 6V14" stroke="${TWINE}" stroke-width=".8"/>${foldedStar(0, 34, 22, c)}${glint(-8, 26, 2)}${glint(11, 40, 1.4)}<circle cx="0" cy="34" r=".9" fill="#fff" opacity=".7"/>${pin()}`,
  },
  {
    id: 'stickornament', name: 'Popsicle Stick Tree', color: '#2e9e55', accent: '#d62839', accentName: 'Pompoms', hit: lineHit(-25, -10, 50, 72),
    draw: (c, a) => {
      const edge = edgeOf(c);
      const poms = [[-6, 29], [-12, 40], [7, 33], [14, 44], [-8, 48], [8, 48]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.7" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".4"/><circle cx="${r1(x - 0.8)}" cy="${r1(y - 0.9)}" r=".9" fill="#fff" opacity=".55"/>`)
        .join('');
      return `<path d="M0 6V12" stroke="${a}" stroke-width="1"/>${stick(-2, 54, 2, 62, WOOD, '#a8814f')}${stick(0, 19, -18, 48, c, edge)}${stick(0, 19, 18, 48, c, edge)}${stick(-21, 48, 21, 48, c, edge)}${poms}
${[[-4, 24], [4, 26], [-15, 45], [16, 41], [0, 49]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".5" fill="#fff"/>`).join('')}
<polygon transform="translate(0 15)" points="${starPoints(6, 2.6)}" fill="${GOLD}" stroke="#8a6d1c" stroke-width=".5"/>${pin()}`;
    },
  },
  {
    id: 'gingerchain', name: 'Gingerbread Chain', color: '#c06a35', accent: '#f4f6fa', accentName: 'Icing', hit: lineHit(-29, -10, 58, 56),
    draw: (c, a) => {
      const xs = [-18, 0, 18];
      // Drawn three times: a drop shadow, an outline (each part stroked wide) and the dough over it, so the joined
      // figures read as one cut-out.
      const shapes = (fill, sw, legW) =>
        `<g fill="${fill}"${sw ? ` stroke="${fill}" stroke-width="${sw}"` : ''}>${xs
          .map((x) => `<circle cx="${x}" cy="12" r="5.2"/><rect x="${x - 4.8}" y="15" width="9.6" height="17" rx="3.6"/><rect x="${x - 9.5}" y="17" width="19" height="5.4" rx="2.6"/>`)
          .join('')}</g><path d="${xs.map((x) => `M${r1(x - 2.2)} 29L${x - 6} 41M${r1(x + 2.2)} 29L${x + 6} 41`).join('')}" stroke="${fill}" stroke-width="${legW}" stroke-linecap="round"/>`;
      const edge = edgeOf(c);
      const icing = xs
        .map((x) => `<circle cx="${r1(x - 1.8)}" cy="11" r=".8" fill="#4e2d17"/><circle cx="${r1(x + 1.8)}" cy="11" r=".8" fill="#4e2d17"/><path d="M${r1(x - 2)} 13.6q2 1.8 4 0" stroke="${a}" stroke-width=".7" fill="none" stroke-linecap="round"/>
<circle cx="${x}" cy="20" r=".9" fill="${a}"/><circle cx="${x}" cy="24" r=".9" fill="${a}"/><circle cx="${x}" cy="28" r=".9" fill="${a}"/>
<path d="M${r1(x - 7.4)} 17.6l.8 1.4 -.8 1.4 .8 1.4M${r1(x + 7.4)} 17.6l-.8 1.4 .8 1.4 -.8 1.4M${r1(x - 5.6)} 36.6h2.6M${r1(x + 3)} 36.6h2.6" stroke="${a}" stroke-width=".7" fill="none" stroke-linecap="round"/>`)
        .join('');
      return `<g transform="translate(1 1.2)" opacity=".15">${shapes('#000', 1.4, 6.8)}</g>${shapes(edge, 1.4, 6.8)}${shapes(c, 0, 5.4)}
<path d="M-9 17.4V22.2M9 17.4V22.2" stroke="${edge}" stroke-width=".5" stroke-dasharray="1 .8"/><path d="M-16 8q2 -2 4 -1M2 8q2 -2 4 -1M20 8q2 -2 4 -1" stroke="#fff" stroke-width=".8" opacity=".3" fill="none"/>${icing}${pin(-18)}${pin(18)}`;
    },
  },
];

// ---------- catalog ----------

export const CRAFTROOM_ITEMS = [
  ...PAPERS.map((it) => ({ ...it, cat: 'paperrolls', hit: ROLLS_HIT })),
  ...SUPPLIES.map((it) => ({ ...it, cat: 'crafts' })),
  ...HUNG.map((it) => ({ ...it, cat: 'craftline' })),
];
