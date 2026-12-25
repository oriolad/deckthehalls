// Study decorations: desk things (origin: bottom centre, standing on the desk, a wall shelf, the window sill or
// the floor), pinboard layouts (origin: centre of the corkboard, whose cork spans x -80..80, y -56..56 inside a
// 7-wide frame; see CORKBOARD in scene.js) and covers for the desk chair (origin: top centre of its back panel,
// which spans x -40..40, y -6..74; see OFFICE_CHAIR).
import { GOLD, MULTI, RAINBOW, berryCluster, bowShape, bulbs, candleFlame, pathOf, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { CORK_ART, OFFICE_CHAIR_ART } from './scene.js';

export const STUDY_CATEGORIES = [
  { id: 'desktop', scenes: ['study'], name: 'Desk Things', short: 'Desk', icon: 'typewriter', view: '-28 -60 56 64', tape: '#8f1d2c' },
  {
    id: 'corkboard', scenes: ['study'], slot: true, slotVerb: 'goes up on the corkboard!', name: 'Pinboards', short: 'Board',
    icon: 'nicelist', view: '-96 -72 192 144', previewArt: CORK_ART, tape: '#c06a35',
  },
  {
    id: 'chaircovers', scenes: ['study'], slot: true, slotVerb: 'dresses up the desk chair!', name: 'Chair Covers', short: 'Chair',
    icon: 'santacover', iconView: '-62 -56 124 136', view: '-70 -60 140 204', previewArt: OFFICE_CHAIR_ART, tape: '#2e9e55',
  },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.2" fill="#000" opacity=".25"/>`;
const PAPER = '#f8f3e6';
const INK = '#3a3346';
const SERIF = `font-family="Georgia, 'Times New Roman', serif"`;
const SANS = `font-family="'Trebuchet MS', Arial, sans-serif"`;
const HAND = `font-family="'Comic Sans MS', 'Trebuchet MS', cursive"`;

/** Lightness of a #rrggbb color, 0..1. */
function lightness(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}
const PALE = 0.66;
/** `c` as ink on paper: darkened when it is too pale to read there. */
const inked = (c) => (lightness(c) > PALE ? shade(c, -0.55) : c);
/** Lettering on a `c` background: white, or a deep tone of `c` when `c` is too pale for white. */
const letterOn = (c) => (lightness(c) > PALE ? shade(c, -0.6) : '#fff');

/** A repeating pattern whose id carries its colors, so previews and the room never share an id with different content. */
function pattern(style, cols, w, h, body) {
  const id = `study-${style}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}">${body}</pattern>` };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/>${pat ? `<path d="${d}" fill="url(#${pat.id})"/>` : ''}`;

/** A sprig of two holly leaves with berries, centred on (x, y). */
const holly = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0Q-4 -5 -11 -4L-9.6 -2.4L-11.4 -1L-9.6 .4L-10.6 2.2Q-4 3 0 0Z M0 0Q4 -5 11 -4L9.6 -2.4L11.4 -1L9.6 .4L10.6 2.2Q4 3 0 0Z" fill="#2e7d46" stroke="#174d2b" stroke-width=".5"/>
<path d="M-9 -1Q-4 -1 0 0Q4 -1 9 -1" stroke="#174d2b" stroke-width=".4" fill="none"/></g>${berryCluster(x, y - 0.6 * s, '#d62839', r1(1.5 * s))}`;

/** Square pixels (like knitting or cross-stitch) for each `#` in the rows, with its top left at (x0, y0). */
const pixels = (rows, x0, y0, s, fill) =>
  `<path d="${rows
    .flatMap((row, j) => [...row].map((ch, i) => (ch === '#' ? `M${r1(x0 + i * s)} ${r1(y0 + j * s)}h${s}v${s}h${-s}Z` : '')))
    .join('')}" fill="${fill}"/>`;

// ---------- desk things (standing on the desk, a shelf, the sill or the floor) ----------

const DESK = [
  {
    id: 'typewriter', name: 'Typewriter', color: '#2e7d46', accent: '#d62839', accentName: 'List', hit: standHit(46, 50),
    draw: (c, a) => {
      const keys = [[-4.5, 7, -15], [-8.5, 8, -16.5], [-12.5, 7, -14.5]]
        .map(([y, n, x0]) => Array.from({ length: n }, (_, i) => `<circle cx="${r1(x0 + i * 4.4 + (n === 8 ? 0 : 0.6))}" cy="${y}" r="1.5" fill="#2b2522" stroke="#e9e4d8" stroke-width=".5"/>`).join(''))
        .join('');
      return `${SHADOW(22)}<g transform="rotate(-4 0 -24)"><rect x="-12" y="-50" width="24" height="28" fill="#fffdf7" stroke="#d9d4c8" stroke-width=".5"/>
<text y="-44.4" text-anchor="middle" ${HAND} font-weight="700" font-size="4" fill="${inked(a)}">My List</text><path d="M-8 -43h16" stroke="${inked(a)}" stroke-width=".5"/>
${['1. sled', '2. skates', '3. puppy!'].map((t, i) => `<text x="-9" y="${-38.6 + i * 4.6}" ${HAND} font-size="3.2" fill="${INK}">${t}</text>`).join('')}
<polygon transform="translate(8 -32)" points="${starPoints(2.4, 1)}" fill="${GOLD}"/></g>
<rect x="-24" y="-27" width="48" height="6" rx="3" fill="#2b2522"/><rect x="-22" y="-26" width="44" height="1.4" rx=".7" fill="#fff" opacity=".2"/>
<circle cx="-25" cy="-24" r="3" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/><circle cx="25" cy="-24" r="3" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/>
<path d="M22 -27l7 -5" stroke="#c9ccd4" stroke-width="1.6" stroke-linecap="round"/>
<path d="M-22 0L-20 -17Q-19 -21 -14 -21H14Q19 -21 20 -17L22 0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-10 -21Q0 -13 10 -21Z" fill="#2b2522"/><path d="M-8 -20.6L0 -16M-4 -21L0 -16M0 -21V-16M4 -21L0 -16M8 -20.6L0 -16" stroke="#9aa3ad" stroke-width=".5"/>
<path d="M-19 -18Q0 -20 19 -18" stroke="#fff" stroke-opacity=".3" stroke-width="1.4" fill="none"/><path d="M-21 -1H21" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
${keys}<rect x="-9" y="-2.6" width="18" height="1.8" rx=".9" fill="#2b2522"/><rect x="-5" y="-19.4" width="10" height="2" rx=".6" fill="${GOLD}"/>`;
    },
  },
  {
    id: 'quillnote', name: 'Letter to Santa', color: '#24407a', accent: '#d62839', accentName: 'Seal', hit: standHit(44, 52),
    draw: (c, a) => `${SHADOW(21)}<g transform="translate(-7 -2) rotate(-7)"><rect x="-13" y="-38" width="27" height="36" fill="${PAPER}" stroke="#d9d4c8" stroke-width=".5"/>
<text x="-10" y="-32" ${SERIF} font-style="italic" font-size="4" fill="${INK}">Dear Santa,</text>
<path d="M-10 -27h20M-10 -23h17M-10 -19h20M-10 -15h12" stroke="#8a8f99" stroke-width=".6"/><text x="1" y="-7" ${SERIF} font-style="italic" font-size="3.4" fill="${INK}">Love, Mia</text>
<path d="M-9 -9q1.6 -2 3 0q1.6 -2 3 0q-1.4 2.6 -3 3.2q-1.6 -.6 -3 -3.2Z" fill="${a}" opacity=".8"/></g>
<rect x="-23" y="-3" width="32" height="3" rx="1" fill="#8a5a36"/><rect x="-23" y="-3" width="32" height="1" fill="#b98457"/>
<g transform="translate(-14 -1) rotate(8)"><rect x="-9" y="-12" width="20" height="12" fill="#fffdf7" stroke="#d9d4c8" stroke-width=".5"/><path d="M-9 -12L1 -5L11 -12" stroke="#d9d4c8" stroke-width=".6" fill="none"/>
<circle cx="1" cy="-5" r="2.6" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><path d="M-.2 -5.8l1.2 1.6 1.2 -1.6" stroke="${shade(a, 0.4)}" stroke-width=".5" fill="none"/></g>
<path d="M15 -14Q12 -30 3 -52Q16 -44 18 -30Q18 -22 15 -14Z" fill="#fbfbfd" stroke="#c9ccd4" stroke-width=".5"/><path d="M15 -14Q12 -30 5 -49" stroke="#b8c2cc" stroke-width=".6" fill="none"/>
<path d="M7 -42l-3 2M9 -36l-3 2M15 -38l-2 2" stroke="#c9ccd4" stroke-width=".5"/>
<path d="M7 0V-7Q7 -12 11 -12H19Q23 -12 23 -7V0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="11.4" y="-15" width="7.2" height="3.4" rx="1" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/>
<path d="M9 -8Q9 -10.6 11.4 -10.6" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5"/>`,
  },
  {
    id: 'adventhouse', name: 'Advent House', color: '#d62839', accent: '#2e9e55', accentName: 'Roof', hit: standHit(44, 52),
    draw: (c, a) => {
      const open = new Set([1, 2, 3, 4, 5, 6, 7, 8]);
      const slots = [[-15.5, -27], [-8.5, -27], [2.5, -27], [9.5, -27], [-15.5, -19], [-8.5, -19], [2.5, -19], [9.5, -19], [-15.5, -11], [9.5, -11]];
      const nums = [7, 2, 10, 5, 1, 9, 4, 8, 3, 6];
      const doors = slots
        .map(([x, y], i) => {
          const n = nums[i];
          return open.has(n)
            ? `<rect x="${x}" y="${y}" width="6" height="6" fill="#3a1e12"/><circle cx="${x + 3}" cy="${y + 3.4}" r="1.2" fill="${i % 2 ? GOLD : '#f4f6fa'}"/><path d="M${x} ${y}l-2 1v5l2 -.4Z" fill="${shade(c, 0.35)}"/>`
            : `<rect x="${x}" y="${y}" width="6" height="6" fill="${shade(c, 0.3)}" stroke="${edgeOf(c)}" stroke-width=".4"/><text x="${x + 3}" y="${y + 4.6}" text-anchor="middle" ${SANS} font-weight="700" font-size="3.6" fill="${edgeOf(c)}">${n}</text>`;
        })
        .join('');
      return `${SHADOW(20)}<circle cy="-20" r="22" fill="#ffcf7a" class="halo"/><rect x="7" y="-46" width="6" height="12" fill="${shade(c, -0.25)}"/><rect x="6" y="-47.6" width="8" height="2.6" rx="1" fill="#f4f6fa"/>
<rect x="-18" y="-31" width="36" height="31" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="11" y="-31" width="7" height="31" fill="#000" opacity=".1"/>
<path d="M-23 -29L0 -46L23 -29Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M-23 -29L0 -46L23 -29L20 -28Q16 -31 12 -28.6Q8 -31.4 4 -28.6Q0 -31.6 -4 -28.6Q-8 -31.4 -12 -28.6Q-16 -31 -20 -28Z" fill="#fbfcfe"/>
<polygon transform="translate(0 -48)" points="${starPoints(4, 1.8)}" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/>
${doors}<path d="M-6 0V-10Q0 -15 6 -10V0Z" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/><text y="-3.6" text-anchor="middle" ${SANS} font-weight="700" font-size="4.6" fill="${edgeOf(c)}">24</text>
<g transform="translate(0 -40.5) scale(.18)"><circle r="20" fill="none" stroke="#2e7d46" stroke-width="12"/><circle cy="18" r="6" fill="#d62839"/></g>`;
    },
  },
  {
    id: 'cardstack', name: 'Christmas Cards', color: '#d62839', accent: '#2e9e55', accentName: 'Cards', hit: standHit(44, 40),
    draw: (c, a) => {
      const env = (y, h, fill, w = 40, dx = 0) => `<rect x="${-w / 2 + dx}" y="${y}" width="${w}" height="${h}" rx=".6" fill="${fill}" stroke="#00000030" stroke-width=".4"/>`;
      return `${SHADOW(21)}<g transform="translate(-6 -12) rotate(-6)"><rect x="-12" y="-28" width="24" height="28" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/>
<path d="M0 -22L7 -10H3L8 -4H-8L-3 -10H-7Z" fill="#fff" opacity=".9"/><polygon transform="translate(0 -23)" points="${starPoints(2.6, 1.1)}" fill="${GOLD}"/><rect x="-12" y="-28" width="2" height="28" fill="#000" opacity=".2"/></g>
<g transform="translate(8 -12) rotate(5)"><rect x="-11" y="-24" width="22" height="24" fill="${PAPER}" stroke="#d9d4c8" stroke-width=".5"/>
<circle cy="-12" r="6" fill="${c}"/><circle cy="-12" r="6" fill="url(#shine)"/><rect x="-1.6" y="-19.6" width="3.2" height="2" fill="${GOLD}"/>
<text y="-2.6" text-anchor="middle" ${SERIF} font-style="italic" font-size="4" fill="${c}">Noel</text><rect x="-11" y="-24" width="2" height="24" fill="#000" opacity=".12"/></g>
${env(-12, 4, PAPER, 40, -1)}${env(-8, 4, c, 42)}${env(-4, 4, '#fffdf7', 38, 1)}<path d="M-20 -6h42" stroke="${shade(c, 0.3)}" stroke-width=".5"/>
<rect x="12" y="-11.4" width="3.4" height="2.8" fill="${a}"/><rect x="-17" y="-3.4" width="3.4" height="2.8" fill="${c}"/>
<path d="M3 -12V0" stroke="#c9a06a" stroke-width="1.2"/><path d="M3 -12q-4 -3 -6 0q3 1 6 0q4 -3 6 0q-3 1 -6 0" stroke="#c9a06a" stroke-width="1" fill="none"/>`;
    },
  },
  {
    id: 'pencilcup', name: 'Nutcracker Pencil Cup', color: '#d62839', accent: '#24407a', accentName: 'Trousers', hit: standHit(26, 54),
    draw: (c, a) => {
      const pencil = (x, top, rot, col) => `<g transform="translate(${x} -38) rotate(${rot})"><rect x="-1.6" y="${top}" width="3.2" height="${-top}" fill="${col}" stroke="${shade(col, -0.35)}" stroke-width=".3"/>
<path d="M-1.6 ${top}L0 ${top - 4}L1.6 ${top}Z" fill="#f0d2a0"/><path d="M-.5 ${top - 2.6}L0 ${top - 4}L.5 ${top - 2.6}Z" fill="#2b2522"/></g>`;
      return `${SHADOW(12)}${pencil(-5, -12, -12, '#e8b931')}${pencil(4, -14, 10, '#2f6fdc')}${pencil(0, -10, 2, '#2e9e55')}
<g transform="translate(-1 -38) rotate(-4)"><path d="M0 4V-12a3.4 3.4 0 0 1 6.8 0" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M0 4V-12a3.4 3.4 0 0 1 6.8 0" stroke="#d62839" stroke-width="2.2" stroke-dasharray="1.6 1.6" fill="none"/></g>
<rect x="-10" y="-4" width="20" height="4" fill="#1d1d1d"/><rect x="-10" y="-12" width="20" height="8" fill="${a}"/><rect x="-1" y="-12" width="2" height="8" fill="${GOLD}" opacity=".8"/>
<rect x="-10" y="-23" width="20" height="11" fill="${c}"/><rect x="-10" y="-14.6" width="20" height="2.6" fill="#f4f6fa"/>${[-21, -18.4].map((y) => `<circle cy="${y}" r=".8" fill="${GOLD}"/>`).join('')}
<path d="M-10 -23h-1.6v3h1.6M10 -23h1.6v3h-1.6" fill="${GOLD}"/>
<rect x="-10" y="-31" width="20" height="8" fill="#f3c9a3"/><circle cx="-4" cy="-28.6" r="1" fill="#2b2522"/><circle cx="4" cy="-28.6" r="1" fill="#2b2522"/>
<circle cx="-6.4" cy="-26" r="1.4" fill="#ff8a8a" opacity=".6"/><circle cx="6.4" cy="-26" r="1.4" fill="#ff8a8a" opacity=".6"/><path d="M-5 -24.6Q-2 -27 0 -25.4Q2 -27 5 -24.6Q2 -23.2 0 -24.4Q-2 -23.2 -5 -24.6Z" fill="#f4f6fa"/>
<rect x="-10" y="-39" width="20" height="8" fill="#1d1d1d"/><rect x="-10" y="-34" width="20" height="1.4" fill="${GOLD}"/><ellipse cy="-39" rx="10" ry="2" fill="#0d0d0d" stroke="#3a3a3a" stroke-width=".4"/>
<rect x="-10" y="-39" width="20" height="39" fill="url(#shade)" opacity=".6"/><rect x="-8.6" y="-38" width="2" height="37" fill="#fff" opacity=".18"/>`;
    },
  },
  {
    id: 'deskbell', name: 'Desk Bell', color: '#e8b931', accent: '#d62839', accentName: 'Ribbon', hit: standHit(40, 34),
    draw: (c, a) => `${SHADOW(18)}<rect x="-17" y="-5" width="34" height="5" rx="1.6" fill="#6b4226"/><rect x="-17" y="-5" width="34" height="1.4" rx=".7" fill="#a26a42"/>
<path d="M-14 -6Q-14 -22 0 -22Q14 -22 14 -6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M-14 -6Q-14 -22 0 -22Q14 -22 14 -6Z" fill="url(#shine)"/>
<ellipse cy="-6" rx="15" ry="1.8" fill="${shade(c, -0.25)}"/><rect x="-1.4" y="-27" width="2.8" height="5" fill="${shade(c, -0.15)}"/><ellipse cy="-27.6" rx="3.6" ry="1.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<path d="M-6 -16Q-8 -12 -9 -8" stroke="#fff" stroke-width="1.6" fill="none" opacity=".55" stroke-linecap="round"/>
<path d="M10 -14Q16 -10 19 -2" stroke="#c9a06a" stroke-width=".5" fill="none"/><g transform="translate(19 -2) rotate(14)"><path d="M-4 0H4V8H-4Z" fill="${PAPER}" stroke="#d9d4c8" stroke-width=".4"/>
<text y="3.4" text-anchor="middle" ${HAND} font-size="2.2" fill="${INK}">Ring</text><text y="6.2" text-anchor="middle" ${HAND} font-size="2.2" fill="${INK}">for elf</text></g>
${holly(-9, -15, 0.7)}<g transform="translate(-6 -14) scale(.28)">${bowShape(a)}</g>`,
  },
  {
    id: 'mailtray', name: 'North Pole Mail', color: '#c06a35', accent: '#d62839', accentName: 'Airmail', hit: standHit(46, 40),
    draw: (c, a) => {
      const env = (x, y, rot, fill, art = '') => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-12" y="-16" width="24" height="16" fill="${fill}" stroke="#d9d4c8" stroke-width=".5"/>${art}</g>`;
      const stamp = (x, y) => `<rect x="${x}" y="${y}" width="5" height="6" fill="#fff" stroke="#c9ccd4" stroke-width=".6" stroke-dasharray=".8 .6"/><path d="M${x + 2.5} ${y + 1}l2 4h-4Z" fill="#2e7d46"/>`;
      return `${SHADOW(22)}${env(-9, -8, -10, '#fffdf7', `${stamp(5, -14)}<path d="M-8 -7h10M-8 -4.6h8" stroke="#8a8f99" stroke-width=".6"/>`)}
${env(8, -8, 9, PAPER, `<rect x="-12" y="-16" width="24" height="16" fill="none" stroke="${a}" stroke-width="1.6" stroke-dasharray="2.4 2.4"/><rect x="-12" y="-16" width="24" height="16" fill="none" stroke="#2f6fdc" stroke-width="1.6" stroke-dasharray="2.4 2.4" stroke-dashoffset="2.4"/>${stamp(4, -13.4)}
<text x="-8" y="-6" ${SERIF} font-style="italic" font-size="3" fill="${INK}">Santa Claus</text><text x="-8" y="-2.8" ${SERIF} font-size="2.4" fill="${INK}">North Pole</text>`)}
${env(0, -6, -2, '#f4f6fa', `<path d="M-12 -16L0 -8L12 -16" stroke="#d9d4c8" stroke-width=".6" fill="none"/><circle cy="-8" r="2.4" fill="#d62839"/>`)}
<path d="M-22 -14H22V0H-22Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M-22 -14H22" stroke="${shade(c, 0.35)}" stroke-width="1.6"/>
<path d="M-22 -2H22" stroke="#000" stroke-opacity=".2" stroke-width="2"/><rect x="-11" y="-11" width="22" height="7" rx="1" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/>
<text y="-6" text-anchor="middle" ${SANS} font-weight="700" font-size="3.6" fill="#4e3a10">NORTH POLE</text>${[-18, 18].map((x) => `<circle cx="${x}" cy="-7.4" r=".9" fill="${shade(c, -0.4)}"/>`).join('')}`;
    },
  },
  {
    id: 'chamberstick', name: 'Chamberstick', color: '#d62839', accent: '#c9a227', accentName: 'Holder', hit: standHit(40, 50),
    draw: (c, a) => `${SHADOW(19)}<path d="M15 -5Q24 -6 23 -11Q22 -15 16 -12" stroke="${a}" stroke-width="2.2" fill="none"/>
<ellipse cy="-3" rx="18" ry="4" fill="${shade(a, -0.15)}" stroke="${edgeOf(a)}" stroke-width=".5"/><ellipse cy="-4.4" rx="15.6" ry="2.6" fill="${a}"/><ellipse cx="-4" cy="-5" rx="7" ry="1" fill="#fff" opacity=".35"/>
<path d="M-5 -6V-11H5V-6Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><rect x="-6.4" y="-12.4" width="12.8" height="2" rx="1" fill="${shade(a, 0.2)}"/>
<rect x="-4" y="-38" width="8" height="26" rx="1" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/><rect x="-4" y="-38" width="2.4" height="26" fill="#fff" opacity=".28"/>
<path d="M-4 -37Q-4 -33 -3 -31Q-2 -33 -2 -37M2 -37Q2 -30 3 -28Q4 -30 4 -36" fill="${c}" stroke="${shade(c, 0.25)}" stroke-width=".5"/>
<path d="M0 -38v-2" stroke="#2b2522" stroke-width=".8"/>${candleFlame(0, -40)}${holly(-11, -7, 0.65)}`,
  },
];

// ---------- pinboards (around the corkboard's centre) ----------

const BOARD_HIT = '<rect x="-90" y="-66" width="180" height="132" fill="transparent"/>';
const pin = (x, y, c) =>
  `<circle cx="${r1(x + 0.9)}" cy="${r1(y + 1.4)}" r="2.4" fill="#000" opacity=".25"/><circle cx="${x}" cy="${y}" r="2.6" fill="${c}" stroke="${shade(c, -0.4)}" stroke-width=".5"/><circle cx="${r1(x - 0.8)}" cy="${r1(y - 0.9)}" r=".9" fill="#fff" opacity=".75"/>`;

/** A sheet pinned near its top: centred on (x, y), turned `rot` degrees, with art drawn around its centre. */
const sheet = (x, y, w, h, rot, fill, art, pinC) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${r1(-w / 2 + 1.4)}" y="${r1(-h / 2 + 2)}" width="${w}" height="${h}" fill="#000" opacity=".22"/>
<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${fill}" stroke="#00000026" stroke-width=".5"/>${art}${pin(0, r1(-h / 2 + 3.4), pinC)}</g>`;

/** A little photo (art within x -9..9, y -11..5, drawn around the polaroid's centre). */
const SNAPS = {
  snow: `<rect x="-9" y="-11" width="18" height="16" fill="#2a4478"/><path d="M-9 1Q0 -3 9 1V5H-9Z" fill="#f4f6fa"/><path d="M-3 1L0 -8L3 1Z" fill="#2e7d46"/>
<circle cx="-6" cy="-8" r=".6" fill="#fff"/><circle cx="5" cy="-6" r=".6" fill="#fff"/><circle cx="6" cy="-9" r="1.4" fill="#fff6d0"/>`,
  tree: `<rect x="-9" y="-11" width="18" height="16" fill="#6b3a22"/><path d="M0 -9L6 3H-6Z" fill="#2e7d46"/><polygon transform="translate(0 -9)" points="${starPoints(1.8, 0.8)}" fill="${GOLD}"/>
${[[-2, -3, '#ff4d5e'], [2, -1, '#4da3ff'], [-3, 1, '#ffc93c'], [3, 2, '#ff4d5e']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r=".8" fill="${f}"/>`).join('')}<rect x="-6" y="3" width="4" height="2" fill="#d62839"/>`,
  family: `<rect x="-9" y="-11" width="18" height="16" fill="#8fd6f5"/><path d="M-9 0H9V5H-9Z" fill="#f4f6fa"/>
${[[-5, '#d62839', 0], [0, '#2e7d46', -1.4], [5, '#2f6fdc', 1.2]].map(([x, f, d]) => `<circle cx="${x}" cy="${r1(-5 + d)}" r="1.8" fill="#f3c9a3"/><path d="M${x - 2.4} 2V${r1(-2 + d)}Q${x} ${r1(-3.6 + d)} ${x + 2.4} ${r1(-2 + d)}V2Z" fill="${f}"/>`).join('')}`,
  dog: `<rect x="-9" y="-11" width="18" height="16" fill="#e8d2b0"/><ellipse cy="2" rx="6" ry="4" fill="#a0632e"/><circle cy="-3" r="4" fill="#a0632e"/><ellipse cx="-4" cy="-2" rx="1.4" ry="2.6" fill="#6b3a22"/><ellipse cx="4" cy="-2" rx="1.4" ry="2.6" fill="#6b3a22"/>
<circle cx="-1.4" cy="-3.4" r=".6" fill="#2b2522"/><circle cx="1.4" cy="-3.4" r=".6" fill="#2b2522"/><circle cy="-1.6" r=".8" fill="#2b2522"/><path d="M-3.6 -6Q0 -12 4 -8L3.4 -6Z" fill="#d62839"/><circle cx="4.4" cy="-8" r="1" fill="#fff"/><rect x="-4" y="-6.6" width="8" height="1.4" rx=".7" fill="#fff"/>`,
  fire: `<rect x="-9" y="-11" width="18" height="16" fill="#7a3a28"/><rect x="-7" y="-6" width="14" height="11" fill="#2b1a12"/><path d="M-4 5Q-5 0 -2 -3Q-1 0 0 -4Q2 0 3 -2Q5 1 4 5Z" fill="#ffb02e"/><path d="M-2 5Q-2 2 0 0Q2 2 2 5Z" fill="#fff3b0"/>
<rect x="-9" y="-9" width="18" height="3" fill="#5a2a1c"/><path d="M-6 -9V-11M6 -9V-11" stroke="#d62839" stroke-width="2"/>`,
  cookies: `<rect x="-9" y="-11" width="18" height="16" fill="#cfe8d6"/><ellipse cy="1" rx="8" ry="3" fill="#fff"/>
${[[-4, -1], [3, -2]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cy="-3" r="1.6" fill="#a0632e"/><path d="M-2.4 2L-1.4 -1.6H1.4L2.4 2Z M-2.6 -1L2.6 -1" fill="#a0632e" stroke="#a0632e" stroke-width="1.2" stroke-linecap="round"/><path d="M-1 -.6h2" stroke="#fff" stroke-width=".4"/></g>`).join('')}`,
};
const polaroid = (x, y, rot, snap) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-9.6" y="-11" width="22" height="26" fill="#000" opacity=".22"/><rect x="-11" y="-13" width="22" height="26" fill="#fdfcf8" stroke="#00000026" stroke-width=".5"/>
${SNAPS[snap]}</g>`;

/** Points every ~2 units from (x0, y) to (x1, y), dipping `sag` between each of `loops` hanging points. */
function sagLine(x0, x1, y, sag, loops = 1) {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 2));
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [x0 + (x1 - x0) * t, y + sag * Math.abs(Math.sin(Math.PI * t * loops))];
  });
}

const BOARDS = [
  {
    id: 'nicelist', name: 'Nice List', color: '#d62839', accent: '#e8b931', accentName: 'Star',
    draw: (c, a) => {
      const ink = inked(c);
      const names = ['Emma', 'Oliver', 'Ava', 'Noah', 'Grandma', 'Leo', 'The cat'];
      const list = names
        .map((n, i) => {
          const y = -28 + i * 9.4;
          const mark = i === names.length - 1
            ? `<text x="18" y="${y}" ${HAND} font-weight="700" font-size="6" fill="${ink}">?</text>`
            : `<path d="M16 ${r1(y - 2.6)}l2 2.4 4 -5" stroke="#2e7d46" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
          return `<text x="-20" y="${r1(y)}" ${SERIF} font-style="italic" font-size="5" fill="${INK}">${n}</text><path d="M-20 ${r1(y + 1.6)}h34" stroke="#c9c1ad" stroke-width=".4" stroke-dasharray="1 1"/>${mark}`;
        })
        .join('');
      const naughty = `<text y="-8" text-anchor="middle" ${SERIF} font-style="italic" font-weight="700" font-size="5" fill="#2b2522">Naughty</text><path d="M-11 -6h22" stroke="#2b2522" stroke-width=".5"/>
<path d="M-8 -1h16M-8 4h16M-8 9h16" stroke="#c9c1ad" stroke-width=".4"/><path d="M-4 14Q-6 10 -2 9Q3 7 5 11Q7 15 2 16Q-3 17 -4 14Z" fill="#2b2522"/><path d="M-1 10.4l1.6 .6" stroke="#6b6b6b" stroke-width=".6"/>`;
      const note = `<text y="-2" text-anchor="middle" ${HAND} font-size="4" fill="${INK}">Checked</text><text y="4" text-anchor="middle" ${HAND} font-size="4" fill="${INK}">twice!</text>
<path d="M-8 7q8 3 16 0" stroke="${ink}" stroke-width=".8" fill="none"/>`;
      return `${sheet(-58, -18, 34, 42, -8, '#ece4cf', naughty, '#2f6fdc')}${sheet(56, 24, 30, 26, 7, '#fff6a8', note, '#2e9e55')}
<g transform="translate(58 -22) rotate(24)"><path d="M0 18V-10a5 5 0 0 1 10 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M0 18V-10a5 5 0 0 1 10 0" stroke="#d62839" stroke-width="3.4" stroke-dasharray="2.6 2.6" fill="none"/></g>
<rect x="-26.6" y="-54" width="56" height="112" fill="#000" opacity=".22"/><rect x="-28" y="-56" width="56" height="112" fill="${PAPER}" stroke="#d9d4c8" stroke-width=".5"/>
<rect x="-31" y="-61" width="62" height="7" rx="3.5" fill="#e6dcc2" stroke="#c9bd9e" stroke-width=".5"/><path d="M-31 54H31Q34 58 31 61H-31Q-34 58 -31 54Z" fill="#e6dcc2" stroke="#c9bd9e" stroke-width=".5"/>
<text y="-42" text-anchor="middle" ${SERIF} font-style="italic" font-weight="700" font-size="10" fill="${ink}">Nice List</text><path d="M-20 -38.6q20 3 40 0" stroke="${ink}" stroke-width=".8" fill="none"/>
${list}<g transform="translate(9 45) rotate(-12)"><rect x="-13" y="-6" width="26" height="12" rx="1.6" fill="none" stroke="${ink}" stroke-width="1.4" opacity=".75"/>
<text y="3.4" text-anchor="middle" ${SANS} font-weight="700" font-size="8.6" letter-spacing="1" fill="${ink}" opacity=".75">NICE</text></g>
<polygon transform="translate(29 -57) rotate(12)" points="${starPoints(9, 4)}" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M27 -62l2 -1" stroke="#fff" stroke-width="1" opacity=".7" stroke-linecap="round"/>
${pin(-24, -50, '#f4f6fa')}${pin(-24, 50, '#f4f6fa')}`;
    },
  },
  {
    id: 'cardcollage', name: 'Card Collage', color: '#d62839', accent: '#2e9e55', accentName: 'Second color',
    draw: (c, a) => {
      const tree = (col) => `<path d="M0 -12L9 4H4L11 12H-11L-4 4H-9Z" fill="${col}"/><rect x="-1.6" y="12" width="3.2" height="3" fill="#6b4226"/><polygon transform="translate(0 -13)" points="${starPoints(3, 1.3)}" fill="${GOLD}"/>`;
      return [
        sheet(-50, -26, 46, 34, -6, c, `<polygon transform="translate(-12 -2)" points="${starPoints(7, 3)}" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".6"/><text x="8" y="3" text-anchor="middle" ${SERIF} font-style="italic" font-weight="700" font-size="9" fill="${letterOn(c)}">Noel</text>
<path d="M-20 12h40" stroke="${GOLD}" stroke-width=".8"/><path d="M-20 -12h40" stroke="${GOLD}" stroke-width=".8"/>`, GOLD),
        sheet(-2, -20, 34, 46, 4, PAPER, `<g transform="translate(0 2)">${tree(a)}</g>${[[-3, 2, c], [3, 6, '#2f6fdc'], [-5, 10, GOLD], [4, -2, c]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="${f}"/>`).join('')}
<path d="M-17 -23h34M-17 23h34" stroke="${inked(c)}" stroke-width="2" stroke-dasharray="3 3"/>`, '#2f6fdc'),
        sheet(47, -24, 38, 38, -4, a, `<g transform="scale(.9)">${snowflakeShape('#f4f6fa', 1.8)}</g>${[[-13, -12], [12, -13], [-12, 12], [13, 11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#fff"/>`).join('')}`, '#f4f6fa'),
        sheet(-52, 26, 40, 44, 5, '#24407a', `<path d="M-20 14Q0 6 20 12V22H-20Z" fill="#f4f6fa"/><circle cy="9" r="8" fill="#fff"/><circle cy="-3" r="6" fill="#fff"/>
<circle cx="-2" cy="-4" r=".8" fill="#2b2522"/><circle cx="2" cy="-4" r=".8" fill="#2b2522"/><path d="M0 -2.4l4 1 -4 .8Z" fill="#f08a24"/><path d="M-6 2Q0 4 6 2V4.6Q0 6.6 -6 4.6Z M3 3L5 10L2 10Z" fill="${c}"/>
<rect x="-5" y="-12.6" width="10" height="2" fill="#2b2522"/><rect x="-3.4" y="-18" width="6.8" height="6" fill="#2b2522"/>${[[-13, -14], [12, -12], [-9, -6], [14, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#fff"/>`).join('')}`, c),
        sheet(2, 30, 44, 32, -3, shade(c, -0.3), `<text y="3" text-anchor="middle" ${SERIF} font-style="italic" font-weight="700" font-size="14" fill="${GOLD}">Joy</text>${holly(-14, -8, 0.6)}${holly(14, 9, 0.6)}`, GOLD),
        sheet(52, 28, 36, 42, 7, PAPER, `<path d="M0 -14V-7" stroke="${GOLD}" stroke-width=".8"/><circle cy="2" r="9" fill="${a}"/><circle cy="2" r="9" fill="url(#shine)"/>
<rect x="-2.6" y="-8.6" width="5.2" height="3" rx=".6" fill="${GOLD}"/><path d="M-8.4 0Q0 4 8.4 0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/><text y="17" text-anchor="middle" ${SERIF} font-style="italic" font-size="4.6" fill="${inked(c)}">Merry &amp; Bright</text>`, c),
      ].join('');
    },
  },
  {
    id: 'countdown', name: 'Countdown Calendar', color: '#d62839', accent: '#2f6fdc', accentName: 'Crosses',
    draw: (c, a) => {
      const ink = inked(c);
      const cells = Array.from({ length: 24 }, (_, i) => {
        const x = -60 + (i % 6) * 20;
        const y = -34 + Math.floor(i / 6) * 22;
        const n = i + 1;
        const mark = n < 24
          ? `<path d="M${x + 6} ${y + 9}L${x + 16} ${y + 19}M${x + 16} ${y + 9}L${x + 6} ${y + 19}" stroke="${inked(a)}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>`
          : `<ellipse cx="${x + 10}" cy="${y + 12}" rx="9" ry="9.4" fill="none" stroke="${ink}" stroke-width="1.2"/><polygon transform="translate(${x + 11} ${y + 13})" points="${starPoints(6, 2.6)}" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".4"/>`;
        return `<text x="${x + 2.4}" y="${y + 6.6}" ${SANS} font-weight="700" font-size="5.4" fill="${INK}">${n}</text>${mark}`;
      }).join('');
      const grid = `<path d="${[1, 2, 3, 4, 5].map((i) => `M${-60 + i * 20} -34V54`).join('')}${[1, 2, 3].map((j) => `M-60 ${-34 + j * 22}H60`).join('')}" stroke="#c9c1ad" stroke-width=".6"/>`;
      return `<rect x="-60.6" y="-50" width="124" height="108" fill="#000" opacity=".22"/><rect x="-62" y="-52" width="124" height="108" fill="${PAPER}" stroke="#d9d4c8" stroke-width=".5"/>
<rect x="-62" y="-52" width="124" height="18" fill="${c}"/><rect x="-62" y="-52" width="124" height="2" fill="#fff" opacity=".25"/>
<text x="-4" y="-39.4" text-anchor="middle" ${SERIF} font-weight="700" font-size="10" letter-spacing="2" fill="${letterOn(c)}">DECEMBER</text>${holly(48, -43, 0.8)}
${grid}${cells}
<g transform="translate(-72 10) rotate(-10)"><path d="M0 -14V14" stroke="#c9a06a" stroke-width=".6"/><path d="M-5 -2H5L5 10H-5Z" fill="#f4f6fa" stroke="#c9ccd4" stroke-width=".5"/><circle cy="1" r="1" fill="#c9a06a"/><text y="7" text-anchor="middle" ${HAND} font-size="3" fill="${ink}">25</text></g>
${pin(-56, -46, '#f4f6fa')}${pin(56, -46, '#f4f6fa')}${pin(-72, -4, GOLD)}`;
    },
  },
  {
    id: 'kidsart', name: "Kids' Drawings", color: '#2e9e55', accent: '#d62839', accentName: 'Pins',
    draw: (c, a) => {
      const crayon = (d, col, w = 1.6) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      const treeArt = `${crayon('M0 -16L-10 0H-4L-13 12H13L4 0H10Z', '#2e9e55')}${crayon('M-8 10l4 -4M-2 10l5 -5M3 10l4 -4M-4 -2l4 -4M0 -10l2 -2', '#2e9e55', 1.2)}
${crayon('M0 12V17', '#8a5a36', 2.4)}<polygon transform="translate(0 -18) rotate(8)" points="${starPoints(4, 1.8)}" fill="#ffc93c" stroke="#e8a420" stroke-width=".5"/>
${[[-5, 4, '#ff4d5e'], [4, 8, '#4da3ff'], [-1, -5, '#c77dff'], [6, 1, '#ff8c42']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${f}"/>`).join('')}
<text x="5" y="22" ${HAND} font-size="4" fill="#ff4d5e" transform="rotate(-6)">by Leo</text>`;
      const santaArt = `<path d="M-10 -4Q-6 -18 4 -16Q10 -14 12 -8" fill="#ff4d5e"/><circle cx="12" cy="-7" r="2.4" fill="#fff" stroke="#c9ccd4" stroke-width=".4"/>
<circle cy="0" r="8" fill="#f8d1b0"/><path d="M-11 -4Q0 -7 11 -4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="-3" cy="-1" r="1" fill="#2b2522"/><circle cx="3" cy="-1" r="1" fill="#2b2522"/>
<path d="M-8 2Q-10 14 0 16Q10 14 8 2Q4 6 0 4Q-4 6 -8 2Z" fill="#fff" stroke="#c9ccd4" stroke-width=".5"/><circle cy="2" r="1.4" fill="#ff8a8a"/>${crayon('M-3 7q3 2 6 0', '#ff4d5e', 1)}
<text y="17" x="-14" ${HAND} font-size="4" fill="#4da3ff" transform="rotate(4)">HO HO</text>`;
      const snowArt = `<path d="M-15 10Q0 4 15 10V18H-15Z" fill="#fff" opacity=".9"/><circle cy="8" r="7" fill="#fff" stroke="#b8c6d4" stroke-width=".6"/><circle cy="-3" r="5" fill="#fff" stroke="#b8c6d4" stroke-width=".6"/>
<circle cx="-1.6" cy="-4" r=".8" fill="#2b2522"/><circle cx="1.6" cy="-4" r=".8" fill="#2b2522"/><path d="M0 -2.4l4 .8 -4 .8Z" fill="#ff8c42"/>${crayon('M-5 4L-12 0M5 4L12 -1', '#8a5a36', 1)}
${[[-11, -12], [-6, -16], [9, -14], [12, -6], [-13, 2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#fff"/>`).join('')}`;
      return `${sheet(-52, -22, 42, 50, -5, '#fffdf7', treeArt, a)}${sheet(2, -28, 40, 40, 3, '#fffdf7', santaArt, a)}${sheet(54, -20, 36, 44, -4, c, snowArt, '#f4f6fa')}
${polaroid(-30, 32, -8, 'family')}${polaroid(26, 32, 6, 'dog')}${pin(-30, 21.6, a)}${pin(26, 21.4, a)}
<g transform="translate(-2 34) rotate(-12)"><polygon points="${starPoints(11, 5)}" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".6"/>
${[[-3, -4], [3, -1], [-1, 3], [5, 4], [0, -8]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".7" fill="#fff" opacity=".8"/>`).join('')}</g>${pin(-2, 30, '#f4f6fa')}
${polaroid(64, 34, 10, 'cookies')}${pin(64, 23.4, a)}`;
    },
  },
  {
    id: 'photolights', name: 'Photo Lights', color: MULTI, multi: true,
    draw: (c) => {
      const twine = (y, sag) => sagLine(-80, 80, y, sag, 1);
      const peg = (x, y) => `<rect x="${r1(x - 1.4)}" y="${r1(y - 4)}" width="2.8" height="8" rx=".6" fill="#c9a06a" stroke="#8a6a3a" stroke-width=".4"/><path d="M${r1(x - 1.4)} ${y}h2.8" stroke="#8a6a3a" stroke-width=".4"/>`;
      const row = (y, sag, snaps) =>
        `<path d="${pathOf(twine(y, sag))}" stroke="#b08d5c" stroke-width=".8" fill="none"/>${snaps
          .map(([x, snap, rot]) => {
            const py = r1(y + sag * Math.sin((Math.PI * (x + 80)) / 160));
            return `${polaroid(x, r1(py + 12), rot, snap)}${peg(x, py)}`;
          })
          .join('')}`;
      const top = sagLine(-88, 88, -66, 9, 3);
      const side = (x) => sagLine(-62, 60, x, 0, 1).map(([y, px]) => [r1(px + 3 * Math.sin(y / 9)), y]);
      const strand = (pts) => `<path d="${pathOf(pts)}" fill="none" stroke="#2b3a2e" stroke-width="1" opacity=".85"/>${bulbs(pts, c, 6)}`;
      return `${row(-38, 8, [[-52, 'snow', -6], [0, 'tree', 3], [52, 'fire', -4]])}${row(8, 8, [[-52, 'family', 4], [0, 'cookies', -5], [52, 'dog', 6]])}
${strand(side(-88))}${strand(side(88))}${strand(top)}`;
    },
  },
];

// ---------- chair covers (slipped over the chair's back, around the top centre of its back panel) ----------

const COVER = 'M-44 76V14Q-44 -5 -27 -7Q0 -11 27 -7Q44 -5 44 14V76Q0 82 -44 76Z';
const COVER_HIT = '<rect x="-50" y="-52" width="100" height="134" fill="transparent"/>';

/** The cover's fabric in `fill` (optionally patterned), with `inside` clipped to it and soft folds at its sides. */
function cover(fill, inside = '', pat = null) {
  return `<defs><clipPath id="study-cover-clip"><path d="${COVER}"/></clipPath>${pat ? pat.def : ''}</defs>${withPattern(COVER, fill, pat)}
<g clip-path="url(#study-cover-clip)">${inside}<path d="M-46 -12V84H-35Q-39 40 -37 -12Z M46 -12V84H35Q39 40 37 -12Z" fill="#000" opacity=".13"/><path d="M-46 70Q0 78 46 70V84H-46Z" fill="#000" opacity=".1"/></g>
<path d="${COVER}" fill="none" stroke="${edgeOf(fill)}" stroke-width="1"/><path d="M-12 20Q-10 46 -14 70M14 24Q12 48 16 72" stroke="#000" stroke-opacity=".07" stroke-width="3" fill="none" stroke-linecap="round"/>`;
}
const jingle = (x, y, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" stroke="${shade(GOLD, -0.4)}" stroke-width=".5"/><path d="M${r1(x - r * 0.5)} ${r1(y + r * 0.2)}h${r}" stroke="${shade(GOLD, -0.5)}" stroke-width=".7"/><circle cx="${r1(x - r * 0.35)}" cy="${r1(y - r * 0.35)}" r="${r1(r * 0.3)}" fill="#fff" opacity=".7"/>`;
const fur = (d, w) => `<path d="${d}" stroke="#d9dde4" stroke-width="${w + 1.6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#f8f9fb" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const puffs = (pts) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#e6e9ef"/>`).join('');

const COVERS = [
  {
    id: 'santacover', name: 'Santa Suit', color: '#d62839', accent: '#e8b931', accentName: 'Buckle',
    draw: (c, a) => {
      const hem = 'M-46 62H46V78Q42 82 36 79Q30 83 23 80Q16 84 9 80Q2 84 -5 80Q-12 84 -19 80Q-26 83 -32 79Q-38 82 -46 78Z';
      return `<path d="M-34 -4Q-28 -32 0 -42Q24 -50 40 -32Q46 -26 47 -16Q41 -18 36 -14Q33 -10 34 -4Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width="1"/>
<path d="M-24 -10Q-18 -30 2 -38" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M8 -26Q22 -30 34 -24" stroke="#000" stroke-opacity=".15" stroke-width="3" fill="none"/>
${cover(c, `<rect x="-50" y="40" width="100" height="11" fill="#1d1d1d"/><rect x="-50" y="40" width="100" height="1.6" fill="#fff" opacity=".18"/>`)}
<path d="${hem}" fill="#f8f9fb" stroke="#d9dde4" stroke-width=".8"/>${puffs([[-36, 68], [-22, 72], [-8, 67], [6, 72], [20, 68], [34, 72], [-30, 76], [14, 76]])}
<rect x="-9" y="37" width="18" height="17" rx="2" fill="none" stroke="${a}" stroke-width="3"/><rect x="-9" y="37" width="18" height="17" rx="2" fill="none" stroke="${edgeOf(a)}" stroke-width=".5"/><rect x="-1.6" y="40.6" width="3.2" height="9.8" fill="${a}"/>
${fur('M-41 6Q-42 -6 -27 -8Q0 -12 27 -8Q42 -6 41 6', 11)}${puffs([[-34, 0], [-18, -5], [0, -7], [18, -5], [34, 0], [-26, 3], [9, -3]])}
<circle cx="46" cy="-14" r="8" fill="#f8f9fb" stroke="#d9dde4" stroke-width="1"/>${puffs([[43, -16], [48, -11], [47, -18]])}`;
    },
  },
  {
    id: 'reindeercover', name: 'Reindeer', color: '#8a5a36', accent: '#d62839', accentName: 'Nose',
    draw: (c, a) => {
      const half = `<path d="M14 -6Q18 -26 30 -48M18 -20Q8 -30 7 -42M24 -32Q36 -36 42 -30M28 -42Q36 -50 40 -50" stroke="#8a6a3a" stroke-width="6.6" fill="none" stroke-linecap="round"/>
<path d="M14 -6Q18 -26 30 -48M18 -20Q8 -30 7 -42M24 -32Q36 -36 42 -30M28 -42Q36 -50 40 -50" stroke="#e0c08a" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M36 10Q50 -4 64 0Q58 16 40 18Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width="1"/><path d="M40 12Q51 3 59 3Q54 12 42 15Z" fill="${shade(c, 0.45)}"/>`;
      const eye = (x) => `<ellipse cx="${x}" cy="22" rx="6.4" ry="7.4" fill="#fff" stroke="${edgeOf(c)}" stroke-width=".6"/><circle cx="${x + 0.8}" cy="23.6" r="4" fill="#2b2522"/><circle cx="${x + 2}" cy="22" r="1.4" fill="#fff"/>
<path d="M${x - 6} 12Q${x} 9 ${x + 6} 12" stroke="${edgeOf(c)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
      return `${half}<g transform="scale(-1 1)">${half}</g>${cover(c, `<ellipse cy="50" rx="21" ry="14" fill="${shade(c, 0.4)}"/><rect x="-50" y="62" width="100" height="8" fill="#2e7d46"/><rect x="-50" y="62" width="100" height="1.4" fill="#fff" opacity=".25"/>`)}
<path d="M-10 -6q3 -9 7 -2q3 -9 7 -1q4 -8 6 2" fill="${shade(c, -0.15)}" stroke="${edgeOf(c)}" stroke-width=".6"/>${eye(-14)}${eye(14)}
<circle cx="-22" cy="36" r="4" fill="#ff8a8a" opacity=".35"/><circle cx="22" cy="36" r="4" fill="#ff8a8a" opacity=".35"/>
<circle cx="0" cy="44" r="12" fill="${a}" class="halo"/><circle cy="42" r="8" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".8"/><circle cx="-2.6" cy="39.4" r="2.6" fill="#fff" opacity=".5"/>
<path d="M0 50V54M-8 53Q0 60 8 53" stroke="${edgeOf(c)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>${[-26, -13, 0, 13, 26].map((x) => jingle(x, 72, 3.4)).join('')}`;
    },
  },
  {
    id: 'elfcover', name: 'Elf', color: '#2e9e55', accent: '#d62839', accentName: 'Collar',
    draw: (c, a) => {
      const collar = Array.from({ length: 9 }, (_, i) => {
        const x = -42 + i * 10.5;
        const base = r1(-3 + (x / 42) ** 2 * 7);
        const fill = i % 2 ? shade(a, -0.15) : a;
        return `<path d="M${r1(x - 6)} ${base}L${r1(x + 6)} ${base}L${r1(x)} ${r1(base + 18)}Z" fill="${fill}" stroke="${edgeOf(a)}" stroke-width=".6" stroke-linejoin="round"/>${jingle(r1(x), r1(base + 19), 2.4)}`;
      }).join('');
      const hem = Array.from({ length: 9 }, (_, i) => {
        const x = -42 + i * 10.5;
        return `<path d="M${r1(x - 5.6)} 68L${r1(x + 5.6)} 68L${r1(x)} 84Z" fill="${i % 2 ? '#f4f6fa' : a}" stroke="${edgeOf(a)}" stroke-width=".5" stroke-linejoin="round"/>${jingle(r1(x), 85, 2.2)}`;
      }).join('');
      return `${hem}${cover(c, `<rect x="-50" y="66" width="100" height="16" fill="${shade(c, -0.18)}"/><rect x="-50" y="48" width="100" height="9" fill="#2b2522"/>`)}
${[30, 40].map((y) => `<circle cy="${y}" r="2.2" fill="${GOLD}" stroke="${shade(GOLD, -0.35)}" stroke-width=".5"/>`).join('')}
<rect x="-7" y="45.6" width="14" height="13.8" rx="1.6" fill="none" stroke="${GOLD}" stroke-width="2.4"/><path d="M-42 -2Q0 -14 42 -2" stroke="${shade(a, -0.2)}" stroke-width="7" fill="none" stroke-linecap="round"/>${collar}`;
    },
  },
  {
    id: 'snowmancover', name: 'Snowman', color: '#d62839', accent: '#2e9e55', accentName: 'Hat band',
    draw: (c, a) => {
      const snow = '#f4f6fa';
      const smile = [-10, -5, 0, 5, 10].map((x) => `<circle cx="${x}" cy="${r1(34 + 3 - (x * x) / 34)}" r="1.6" fill="#2b2522"/>`).join('');
      const scarfStripes = pattern('scarf', [c], 8, 8, `<rect width="4" height="8" fill="${shade(c, 0.45)}" opacity=".7"/>`);
      return `<defs>${scarfStripes.def}</defs><rect x="-20" y="-40" width="40" height="34" rx="2" fill="#1d1d1d"/><rect x="-20" y="-40" width="6" height="34" fill="#fff" opacity=".1"/>
<rect x="-20" y="-16" width="40" height="7" fill="${a}"/>${holly(13, -13, 0.6)}<rect x="-29" y="-10" width="58" height="6" rx="3" fill="#2b2522"/>
${cover(snow, `<path d="M-46 -12V84H-30Q-36 40 -32 -12Z M46 -12V84H30Q36 40 32 -12Z" fill="#8fb4d6" opacity=".18"/>`)}
${[[-12, 16], [12, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#2b2522"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#fff" opacity=".5"/>`).join('')}
<path d="M-1 21L20 27L-1 28Z" fill="#f08a24" stroke="#c4621a" stroke-width=".5"/><path d="M5 23l1 3M10 24.6l.6 2" stroke="#c4621a" stroke-width=".5"/>
<circle cx="-22" cy="28" r="4" fill="#ff8a8a" opacity=".35"/><circle cx="22" cy="30" r="4" fill="#ff8a8a" opacity=".35"/>${smile}
${withPattern('M-46 44Q0 52 46 44V54Q0 62 -46 54Z', c, scarfStripes)}${withPattern('M16 52L30 52L32 78H18Z', shade(c, -0.1), scarfStripes)}
<path d="M-46 44Q0 52 46 44V54Q0 62 -46 54Z M16 52L30 52L32 78H18Z" fill="none" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M19 78v5M22 78v5M25 78v5M28 78v5M31 78v5" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/>
${[64, 73].map((y) => `<circle cy="${y}" r="3" fill="#2b2522"/>`).join('')}`;
    },
  },
  {
    id: 'sweatercover', name: 'Holiday Sweater', color: '#d62839', accent: '#f4f6fa', accentName: 'Knit',
    draw: (c, a) => {
      const knit = pattern('knit', [c], 6, 6, `<path d="M0 0L3 4L6 0" stroke="${shade(c, -0.18)}" stroke-width=".7" fill="none"/>`);
      const band = (y) => pixels(['#...'.repeat(24), '.#.#'.repeat(24), '..#.'.repeat(24)], -48, y, 3, a);
      const tree = pixels(['.....#.....', '....###....', '...#####...', '....###....', '..#######..', '.#########.', '...#####...', '.#########.', '###########', '.....#.....', '.....#.....'], -16.5, 26, 3, '#2e7d46');
      const dots = Array.from({ length: 16 }, (_, i) => `<rect x="${-46.5 + i * 6}" y="${i % 2 ? 23 : 59}" width="3" height="3" fill="${a}"/>`).join('');
      const flake = (x, y) => `<g transform="translate(${x} ${y}) scale(.48)">${snowflakeShape(a, 2)}</g>`;
      return cover(c, `${band(4)}${dots}${tree}<rect x="-2" y="20" width="4" height="4" fill="${GOLD}"/><rect x="-5" y="23" width="10" height="2" fill="${GOLD}"/>
${[[-7.5, 41], [4.5, 44], [-1.5, 50], [7.5, 50], [-10.5, 50]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="3" height="3" fill="${RAINBOW[i]}"/>`).join('')}
${flake(-30, 40)}${flake(30, 40)}<rect x="-50" y="64" width="100" height="18" fill="${shade(c, -0.12)}"/><path d="${Array.from({ length: 30 }, (_, i) => `M${-46 + i * 3.2} 65V80`).join('')}" stroke="${shade(c, -0.28)}" stroke-width="1"/>`, knit)
        + `<path d="M-42 -2Q0 -14 42 -2" stroke="${shade(c, -0.1)}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-42 -2Q0 -14 42 -2" stroke="${shade(c, -0.3)}" stroke-width="6" fill="none" stroke-dasharray="1 2.2"/>`;
    },
  },
];

// ---------- catalog ----------

export const STUDY_ITEMS = [
  ...DESK.map((it) => ({ ...it, cat: 'desktop' })),
  ...BOARDS.map((it) => ({ ...it, cat: 'corkboard', hit: BOARD_HIT })),
  ...COVERS.map((it) => ({ ...it, cat: 'chaircovers', hit: COVER_HIT })),
];
