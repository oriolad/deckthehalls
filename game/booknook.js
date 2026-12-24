// Book nook decorations: books and shelf decor (origin: bottom centre, standing on a shelf, the side table
// or the floor), throws for the armchair (origin: top centre of its seat cushion) and trims hung on the
// bookcases (drawn on the bookcase geometry they are given; see BOOKCASES in scene.js).
import { GOLD, MULTI, RAINBOW, berryCluster, bowShape, bulbs, candleFlame, pathOf, pineRope, shade, snowflakeShape, standHit, starPoints } from './items.js';
import { CHAIR_ART } from './scene.js';

export const BOOKNOOK_CATEGORIES = [
  { id: 'books', scenes: ['booknook'], name: 'Books', short: 'Books', icon: 'classics', view: '-28 -60 56 64', tape: '#8f1d2c' },
  { id: 'shelfdecor', scenes: ['booknook'], name: 'Shelf Decor', short: 'Shelf', icon: 'cottage', view: '-28 -56 56 60', tape: '#2e9e55' },
  {
    id: 'throws', scenes: ['booknook'], slot: true, slotVerb: 'cozies up the armchair!', name: 'Chair Throws', short: 'Throws',
    icon: 'tartanthrow', iconView: '-52 -58 146 128', view: '-92 -130 188 228', previewArt: CHAIR_ART, tape: '#d62839',
  },
  {
    id: 'shelftrims', scenes: ['booknook'], kind: 'bookcase', slot: true, slotVerb: 'trims the bookcases!', name: 'Bookcase Trims', short: 'Trims',
    icon: 'shelflights', iconView: '-76 -14 84 84', view: '-78 -14 156 222', tape: '#e8b931',
  },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const colAt = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="2.2" fill="#000" opacity=".25"/>`;
const PAGES = '#f4efe2';

/** A repeating pattern whose id carries its colors, so previews and the room never share an id with different content. */
function pattern(style, cols, w, h, body) {
  const id = `nook-${style}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}">${body}</pattern>` };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/>${pat ? `<path d="${d}" fill="url(#${pat.id})"/>` : ''}`;

// ---------- books (standing on a shelf) ----------

/**
 * An upright book: `x` its left edge, `tone` lightens or darkens the cover color, `band` the color of the
 * gilt bands across its spine.
 */
function spine(x, w, h, c, tone, band) {
  const fill = tone ? shade(c, tone) : c;
  return `<rect x="${r1(x)}" y="${-h}" width="${w}" height="${h}" rx=".8" fill="${fill}" stroke="${shade(c, tone - 0.35)}" stroke-width=".5"/>
<rect x="${r1(x)}" y="${-h}" width="${r1(w * 0.3)}" height="${h}" fill="#fff" opacity=".12"/>
<path d="M${r1(x)} ${-h + 4}h${w}M${r1(x)} ${-h + 6}h${w}M${r1(x)} -5h${w}" stroke="${band}" stroke-width="1"/>
<rect x="${r1(x + 1.2)}" y="${r1(-h * 0.62)}" width="${r1(w - 2.4)}" height="${r1(h * 0.16)}" fill="#000" opacity=".25"/>`;
}

/** Upright books side by side, centred on the origin: `[width, height, tone]` each. */
function row(books, c, band, gap = 0.6) {
  const total = books.reduce((s, [w]) => s + w, 0) + gap * (books.length - 1);
  let x = -total / 2;
  return books
    .map(([w, h, tone], i) => {
      const art = spine(x, w, h, typeof c === 'function' ? c(i) : c, tone, band);
      x += w + gap;
      return art;
    })
    .join('');
}

/** A book lying flat: `x` its left edge, `y` its top, `tone` as for a spine; its page edges face right. */
function lying(x, y, w, h, c, tone = 0) {
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="${h}" rx="1" fill="${tone ? shade(c, tone) : c}" stroke="${shade(c, tone - 0.35)}" stroke-width=".5"/>
<rect x="${r1(x + w - 4)}" y="${r1(y + 1)}" width="3" height="${h - 2}" fill="${PAGES}"/><path d="M${r1(x + w - 4)} ${r1(y + h / 2)}h3" stroke="#d9d4c8" stroke-width=".4"/>
<rect x="${r1(x)}" y="${r1(y)}" width="${w}" height="1.4" fill="#fff" opacity=".2"/>`;
}

const BOOKS = [
  {
    id: 'classics', name: 'Leather Classics', color: '#7a1f2b', accent: GOLD, accentName: 'Gilt', hit: standHit(40, 48),
    draw: (c, a) => `${SHADOW(20)}${row([[7, 40, 0], [8, 46, -0.2], [6, 38, 0.15], [9, 44, -0.1], [7, 42, 0.08]], c, a)}`,
  },
  {
    id: 'bookstack', name: 'Book Stack', color: '#24407a', accent: '#d62839', accentName: 'Second color', hit: standHit(40, 32),
    draw: (c, a) => `${SHADOW(19)}${lying(-18, -8, 36, 8, c)}${lying(-15, -15, 31, 7, a)}${lying(-17, -23, 33, 8, c, 0.3)}${lying(-12, -29, 26, 6, a, -0.2)}
<path d="M-6 -29Q-4 -36 2 -35" stroke="${a}" stroke-width="1.6" fill="none"/>`,
  },
  {
    id: 'leaning', name: 'Leaning Row', color: '#2e7d46', accent: '#e8b931', accentName: 'Gilt', hit: standHit(44, 46),
    draw: (c, a) => `${SHADOW(21)}<g transform="translate(-5 0)">${row([[8, 44, 0], [7, 40, 0.2], [9, 46, -0.18]], c, a)}</g>
<g transform="translate(9 0) rotate(18)">${spine(0, 8, 42, c, 0.32, a)}</g><g transform="translate(13.5 0) rotate(18)">${spine(0, 6, 36, c, -0.3, a)}</g>`,
  },
  {
    id: 'rainbowrow', name: 'Rainbow Row', color: MULTI, multi: true, hit: standHit(42, 44),
    draw: (c) => {
      const tones = [0, -0.2, 0.18, -0.08, 0.3, -0.25, 0.1, -0.14];
      const hs = [36, 40, 34, 42, 38, 35, 41, 37];
      return `${SHADOW(21)}${row(hs.map((h, i) => [5, h, c === MULTI ? 0 : tones[i]]), (i) => colAt(c, i), '#fff', 0.4)}`;
    },
  },
  {
    id: 'carol', name: 'A Christmas Carol', color: '#2e7d46', accent: '#e8b931', accentName: 'Title', hit: standHit(30, 44),
    draw: (c, a) => `${SHADOW(15)}<path d="M-8 0L0 -38L8 0" stroke="#6b4226" stroke-width="2" fill="none"/><rect x="-14" y="-6" width="28" height="3" rx="1" fill="#8a5a36"/>
<rect x="-13" y="-42" width="26" height="36" rx="1.5" fill="${PAGES}" transform="translate(1.5 -1)"/>
<rect x="-14" y="-42" width="26" height="36" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><rect x="-14" y="-42" width="3" height="36" fill="#000" opacity=".2"/>
<rect x="-9" y="-38" width="18" height="28" rx="1" fill="none" stroke="${a}" stroke-width=".7"/>
<text y="-30" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="3.8" fill="${a}">A Christmas</text>
<text y="-24.5" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="6" fill="${a}">Carol</text>
<path d="M-5 -15q3 -4 5 0q2 -4 5 0q-2 3 -5 1q-3 2 -5 -1Z" fill="#1f6a3a" stroke="${a}" stroke-width=".3"/>${berryCluster(0, -15.5, '#d62839', 1.2)}`,
  },
  {
    id: 'openbook', name: 'Open Storybook', color: '#b3202e', accent: '#e8b931', accentName: 'Ribbon', hit: standHit(40, 30),
    draw: (c, a) => `${SHADOW(19)}<path d="M-10 0L-4 -14M10 0L4 -14" stroke="#6b4226" stroke-width="2"/><rect x="-16" y="-3" width="32" height="3" rx="1" fill="#8a5a36"/>
<path d="M-20 -6Q-10 -9 0 -6Q10 -9 20 -6L18 -28Q10 -31 0 -27Q-10 -31 -18 -28Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-18 -8Q-9 -11 0 -8V-27Q-9 -31 -16.5 -27.5Z" fill="${PAGES}"/><path d="M18 -8Q9 -11 0 -8V-27Q9 -31 16.5 -27.5Z" fill="#fbf8f0"/>
<path d="M-14 -24q6 -2 11 0M-14 -20q6 -2 11 0M-14 -16q6 -2 11 0M3 -24q6 -2 11 0M3 -20q6 -2 11 0" stroke="#8a8f99" stroke-width=".6" fill="none"/>
<polygon transform="translate(8.5 -14)" points="${starPoints(3.2, 1.4)}" fill="${GOLD}"/><path d="M0 -8V-27" stroke="#d9d4c8" stroke-width=".6"/>
<path d="M0 -8L1 2L2.6 -.6L4 1.6L3 -8" fill="${a}"/>`,
  },
  {
    id: 'atlases', name: 'Tall Atlases', color: '#24407a', accent: GOLD, accentName: 'Gilt', hit: standHit(30, 56),
    draw: (c, a) => {
      const tome = (x, w, h, tone) => `${spine(x, w, h, c, tone, a)}${[0.3, 0.45].map((f) => `<rect x="${r1(x - 0.4)}" y="${r1(-h * (1 - f))}" width="${w + 0.8}" height="2" rx="1" fill="${shade(c, tone - 0.2)}"/>`).join('')}
<rect x="${r1(x + 2)}" y="${r1(-h * 0.25)}" width="${w - 4}" height="5" fill="${a}" opacity=".85"/>`;
      return `${SHADOW(15)}${tome(-13.5, 13, 54, 0)}${tome(0.5, 12, 50, -0.25)}`;
    },
  },
  {
    id: 'paperbacks', name: 'Paperbacks', color: '#e8b931', accent: '#2f6fdc', accentName: 'Second color', hit: standHit(40, 34),
    draw: (c, a) => {
      const cols = [c, a, '#f4f6fa', shade(c, -0.25), shade(a, 0.3), c];
      const hs = [30, 27, 32, 28, 31, 26];
      let x = -19;
      return `${SHADOW(20)}${hs
        .map((h, i) => {
          const w = i % 2 ? 6 : 6.6;
          const art = `<rect x="${r1(x)}" y="${-h}" width="${w}" height="${h}" rx=".6" fill="${cols[i]}" stroke="#00000033" stroke-width=".5"/>
<path d="M${r1(x + 1.4)} ${-h + 5}h${r1(w - 2.8)}M${r1(x + 1.4)} ${-h + 7.5}h${r1(w - 3.6)}" stroke="#2b2522" stroke-width=".6" opacity=".55"/><circle cx="${r1(x + w / 2)}" cy="-4" r="1.2" fill="#2b2522" opacity=".5"/>`;
          x += w + 0.4;
          return art;
        })
        .join('')}`;
    },
  },
  {
    id: 'giftbooks', name: 'Wrapped Books', color: '#d62839', accent: '#e8b931', accentName: 'Ribbon', hit: standHit(40, 34),
    draw: (c, a) => {
      const parcel = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4" fill="${fill}" stroke="${shade(c, -0.35)}" stroke-width=".5"/>
<path d="M${x + w * 0.62} ${y}v${h}" stroke="${a}" stroke-width="2.2"/><rect x="${x}" y="${y}" width="${w}" height="1.4" fill="#fff" opacity=".25"/>`;
      return `${SHADOW(19)}${parcel(-18, -10, 36, 10, c)}${parcel(-14, -20, 30, 10, shade(c, 0.25))}
${[[-10, -15], [6, -5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#fff" opacity=".6"/>`).join('')}<g transform="translate(4.6 -21) scale(.42)">${bowShape(a)}</g>`;
    },
  },
];

// ---------- shelf decor (standing on a shelf) ----------

const DECOR = [
  {
    id: 'pinecones', name: 'Pinecone Bowl', color: '#f4f6fa', hit: standHit(36, 26),
    draw: (c) => {
      const cone = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="5" ry="7" fill="#7a4a2c"/>${[-4, -1, 2, 5]
        .map((dy, i) => `<path d="M${-4 + i * 0.6} ${dy}q${4 - i * 0.6} 2.4 ${8 - i * 1.2} 0" stroke="#4e2d17" stroke-width=".8" fill="none"/>`)
        .join('')}</g>`;
      return `${SHADOW(16)}${cone(-8, -16, -20)}${cone(7, -17, 16)}${cone(0, -19, 0)}
<path d="M-6 -22q-6 -6 -12 -4q4 4 12 4Z M-6 -22q-2 -8 2 -12q2 6 -2 12Z" fill="#2e7d46"/>${berryCluster(-5, -22, '#d62839', 1.6)}
<path d="M-17 -12Q-16 -1 0 0Q16 -1 17 -12Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><ellipse cy="-12" rx="17" ry="2.6" fill="${shade(c, -0.15)}"/>
<path d="M-14 -9Q-12 -3 -4 -2" stroke="#fff" stroke-width="1.4" fill="none" opacity=".5"/><path d="M-15 -7H15" stroke="${GOLD}" stroke-width="1.2"/>`;
    },
  },
  {
    id: 'bookends', name: 'Reindeer Bookends', color: '#c9a227', accent: '#2e7d46', accentName: 'Books', hit: standHit(48, 44),
    draw: (c, a) => {
      const end = `<path d="M0 0V-14Q2 -24 0 -30L-3 -33Q-6 -34 -6 -30Q-3 -28 -2.6 -24Q-5 -18 -3 -12L-6 -12V0Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-3 -32Q-6 -40 -2 -44M-4 -38Q-8 -39 -9 -42M-1 -31Q2 -38 6 -40M1.6 -35Q4 -35 6 -34" stroke="${c}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-4.4" cy="-30" r=".8" fill="#2b2522"/>`;
      return `${SHADOW(23)}<g transform="translate(-14 0)">${end}</g><g transform="translate(14 0) scale(-1 1)">${end}</g>
<rect x="-23" y="-2" width="46" height="2" rx="1" fill="${shade(c, -0.2)}"/>${row([[7, 32, 0], [6, 28, 0.25], [8, 34, -0.2]], a, GOLD, 0.5)}`;
    },
  },
  {
    id: 'candletrio', name: 'Candle Trio', color: '#f4f6fa', hit: standHit(36, 40),
    draw: (c) => `${SHADOW(18)}<ellipse cy="-1.4" rx="18" ry="2.6" fill="${GOLD}"/><ellipse cy="-2.2" rx="15" ry="1.4" fill="#f6e3a1"/>
${[[-10, 18, 5], [0, 28, 6], [10, 14, 4.6]].map(([x, h, w], i) => `<rect x="${r1(x - w)}" y="${-2 - h}" width="${w * 2}" height="${h}" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<rect x="${r1(x - w)}" y="${-2 - h}" width="${r1(w * 0.7)}" height="${h}" fill="#fff" opacity=".3"/><path d="M${r1(x - w + 1)} ${-2 - h + 1}q2 3 1 6" stroke="${c}" stroke-width="1.4" fill="none"/>
<path d="M${x} ${-2 - h}v-2" stroke="#2b2522" stroke-width=".8"/>${candleFlame(x, -4 - h, i)}`).join('')}`,
  },
  {
    id: 'familyphoto', name: 'Family Photo', color: '#c9a227', hit: standHit(30, 38),
    draw: (c) => `${SHADOW(12)}<path d="M4 -4L10 0" stroke="#4e2d17" stroke-width="1.6"/><rect x="-13" y="-38" width="26" height="34" rx="1.5" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="-10" y="-35" width="20" height="28" fill="#2a4478"/><path d="M-10 -12Q-2 -17 10 -13V-7H-10Z" fill="#eef4fb"/>
<circle cx="-4" cy="-14" r="4" fill="#fff"/><circle cx="-4" cy="-20.5" r="2.8" fill="#fff"/><path d="M-4 -19.6l2.4 .6 -2.4 .6Z" fill="#f08a24"/><rect x="-6.6" y="-25" width="5.2" height="1.2" fill="#2b2522"/><rect x="-5.6" y="-28" width="3.2" height="3" fill="#2b2522"/>
<circle cx="5" cy="-12.6" r="2.8" fill="#fff"/><circle cx="5" cy="-17" r="2" fill="#fff"/><path d="M3.4 -18.6h3.2" stroke="#d62839" stroke-width="1"/>
${[[-7, -31], [2, -33], [7, -27], [-1, -27]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".7" fill="#fff"/>`).join('')}<rect x="-13" y="-38" width="26" height="2" fill="#fff" opacity=".3"/>`,
  },
  {
    id: 'hourglass', name: 'Hourglass', color: '#c9a227', hit: standHit(22, 42),
    draw: (c) => `${SHADOW(10)}<rect x="-10" y="-4" width="20" height="4" rx="1" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/><rect x="-10" y="-42" width="20" height="4" rx="1" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<path d="M-7 -38Q-7 -27 -1.4 -22Q-7 -17 -7 -4H7Q7 -17 1.4 -22Q7 -27 7 -38Z" fill="#dff3ff" opacity=".5" stroke="#fff" stroke-width=".6"/>
<path d="M-4.6 -31Q-3 -26 0 -23Q3 -26 4.6 -31Z M-6.4 -4Q-5 -12 0 -12Q5 -12 6.4 -4Z" fill="#e8c98a"/><path d="M0 -23V-12" stroke="#e8c98a" stroke-width=".7"/>
<path d="M-8.4 -38V-4M8.4 -38V-4" stroke="${shade(c, -0.2)}" stroke-width="1.6"/><path d="M-5 -35Q-5 -30 -3 -27" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/>`,
  },
  {
    id: 'deskglobe', name: 'Desk Globe', color: '#2f6fdc', accent: '#3aa25c', accentName: 'Land', hit: standHit(32, 46),
    draw: (c, a) => `${SHADOW(12)}<path d="M-9 0Q-9 -4 0 -4Q9 -4 9 0Z" fill="#8a5a36"/><rect x="-1.4" y="-10" width="2.8" height="7" fill="${GOLD}"/>
<circle cy="-27" r="15" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-9 -36Q-3 -40 2 -36Q4 -31 -1 -30Q-4 -26 -8 -28Q-12 -31 -9 -36Z M4 -24Q10 -26 12 -21Q10 -15 5 -16Q2 -20 4 -24Z M-12 -20Q-9 -22 -6 -19Q-7 -16 -11 -17Z" fill="${a}"/>
<circle cy="-27" r="15" fill="url(#shade)"/><circle cy="-27" r="15" fill="url(#shine)"/>
<path d="M0 -10A17 17 0 0 1 0 -44" stroke="${GOLD}" stroke-width="2" fill="none" transform="rotate(-20 0 -27)"/>`,
  },
  {
    id: 'nookcocoa', name: 'Hot Cocoa', color: '#d62839', hit: standHit(30, 36),
    draw: (c) => `${SHADOW(13)}<path d="M-6 -32q-3 -4 0 -8q3 -4 0 -8M2 -30q-3 -4 0 -8q3 -4 0 -8" stroke="#fff" stroke-width="1.2" fill="none" opacity=".5" stroke-linecap="round"/>
<path d="M9 -19Q17 -19 17 -12Q17 -6 9 -6" stroke="${c}" stroke-width="3" fill="none"/><path d="M-10 -22H10L9 -2Q0 1 -9 -2Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<ellipse cy="-22" rx="10" ry="2.6" fill="#6b3a22"/>${[[-5, -23], [-1, -24], [3, -22.6], [6, -23.6]].map(([x, y]) => `<rect x="${x - 1.6}" y="${y - 1.6}" width="3.2" height="3.2" rx=".8" fill="#fff" stroke="#e6e1d4" stroke-width=".3"/>`).join('')}
<path d="M-8 -20V-6" stroke="#fff" stroke-width="1.4" opacity=".3"/>${snowflakeMark(1, -12)}
<path d="M-3 -24L-12 -40" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M-3 -24L-12 -40" stroke="#d62839" stroke-width="2.6" stroke-dasharray="2 2" stroke-linecap="round"/><path d="M-12 -40q-3 -4 -6 -1" stroke="#d62839" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  },
  {
    id: 'cottage', name: 'Village Cottage', color: '#c06a35', hit: standHit(32, 40),
    draw: (c) => `${SHADOW(16)}<circle cy="-16" r="20" fill="#ffcf7a" class="halo"/><rect x="-13" y="-20" width="26" height="20" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<rect x="6" y="-34" width="5" height="10" fill="#8a3f2a"/><rect x="5.2" y="-35.6" width="6.6" height="2.4" rx="1" fill="#fff"/>
<path d="M-17 -19L0 -34L17 -19Z" fill="#7a3a28"/><path d="M-17 -19L0 -34L17 -19L14 -18Q10 -22 6 -19Q2 -23 -2 -19Q-6 -23 -10 -19Q-13 -22 -15 -18Z" fill="#fbfcfe"/>
<rect x="-9" y="-15" width="6" height="6" fill="#ffd766"/><rect x="3" y="-15" width="6" height="6" fill="#ffd766"/><path d="M-6 -15v6M-9 -12h6M6 -15v6M3 -12h6" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-3 0V-7Q0 -9.5 3 -7V0Z" fill="#4e2d17"/><g transform="translate(0 -25) scale(.15)">${wreathMark()}</g>`,
  },
  {
    id: 'sleepycat', name: 'Sleeping Cat', color: '#e08a3c', accent: '#d62839', accentName: 'Collar', hit: standHit(40, 22),
    draw: (c, a) => `${SHADOW(19)}<path d="M-18 -1Q-22 -10 -14 -15Q-4 -20 8 -17Q18 -14 18 -5Q18 0 10 0H-12Q-17 0 -18 -1Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<path d="M-6 -16Q-2 -12 -6 -7M2 -17Q6 -12 2 -7M9 -15Q12 -11 9 -6" stroke="${shade(c, -0.18)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M14 -2Q22 -2 20 -8Q19 -11 16 -10" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<ellipse cx="-12" cy="-8" rx="8" ry="6.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/><path d="M-18 -12L-18 -18L-13.6 -14Z M-9.6 -14L-6.6 -18.6L-5.6 -12Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>
<path d="M-16 -8q1.4 1.4 2.8 0M-10.6 -8q1.4 1.4 2.8 0" stroke="#2b2522" stroke-width=".7" fill="none"/><path d="M-12.6 -5.4l.8 .8.8 -.8Z" fill="#e08a9a"/>
<path d="M-17 -3.6Q-12 -1.4 -7 -3.6" stroke="${a}" stroke-width="1.6" fill="none"/><circle cx="-12" cy="-2" r="1.2" fill="${GOLD}"/>
<text x="10" y="-23" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="700" font-size="5" fill="#fff" opacity=".7">z</text><text x="14" y="-29" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="700" font-size="4" fill="#fff" opacity=".55">z</text>`,
  },
];

function snowflakeMark(x, y) {
  return `<g transform="translate(${x} ${y}) scale(.3)">${snowflakeShape('#f4f6fa', 1.6)}</g>`;
}

function wreathMark() {
  return `<circle r="20" fill="none" stroke="#2e7d46" stroke-width="12"/><circle r="20" fill="none" stroke="#3aa25c" stroke-width="5" stroke-dasharray="3 5"/><circle cy="18" r="6" fill="#d62839"/>`;
}

// ---------- throws (draped over the armchair's right arm, with a cushion leaning on its back) ----------

const THROW = 'M10 -8Q30 -12 48 -11Q52 -40 68 -42Q86 -42 89 -26L92 62Q72 69 50 65L48 30Q28 29 10 26Z';
const THROW_FOLDS = '<path d="M52 -10Q60 20 56 62M70 -38Q76 10 74 64M30 -10Q34 8 30 26" stroke="#000" stroke-opacity=".16" stroke-width="2.4" fill="none"/>';
const CUSHION = 'M-46 -50Q-26 -54 -6 -50Q-2 -31 -6 -11Q-26 -7 -46 -11Q-50 -31 -46 -50Z';
const THROW_HIT = '<path d="M-52 -58H96V72H-52Z" fill="transparent"/>';

const fringe = (c) =>
  `<path d="${Array.from({ length: 14 }, (_, i) => {
    const x = r1(51 + i * 2.9);
    const y = r1(65.6 - (i / 13) * 3.2 + Math.sin((i / 13) * Math.PI) * 1.6);
    return `M${x} ${y}v5`;
  }).join('')}" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>`;

/** A throw in `c` (optionally patterned) and a cushion in `a`, with art drawn on the cushion's centre. */
function throwSet(c, a, pat, cushionArt = '', edge = fringe(shade(c, -0.15))) {
  return `${pat ? `<defs>${pat.def}</defs>` : ''}<g transform="rotate(-7 -26 -30)">${withPattern(CUSHION, a, null)}<path d="${CUSHION}" fill="none" stroke="${shade(a, -0.35)}" stroke-width=".8"/>
<path d="M-42 -46Q-26 -49 -10 -46" stroke="#fff" stroke-opacity=".25" stroke-width="2.4" fill="none"/><g transform="translate(-26 -30)">${cushionArt}</g></g>
${edge}${withPattern(THROW, c, pat)}<path d="${THROW}" fill="none" stroke="${shade(c, -0.35)}" stroke-width=".8"/>${THROW_FOLDS}
<path d="M54 -36Q66 -44 82 -36" stroke="#fff" stroke-opacity=".3" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}

const THROWS = [
  {
    id: 'tartanthrow', name: 'Tartan Throw', color: '#8f1d2c', accent: '#2e7d46', accentName: 'Cushion',
    draw: (c, a) =>
      throwSet(
        c, a,
        pattern('tartan', [c, a], 24, 24, `<rect width="24" height="7" fill="${a}" opacity=".55"/><rect width="7" height="24" fill="${a}" opacity=".55"/>
<rect y="15" width="24" height="1.6" fill="#1b1b1b" opacity=".45"/><rect x="15" width="1.6" height="24" fill="#1b1b1b" opacity=".45"/>
<rect y="3" width="24" height=".8" fill="#e8b931" opacity=".8"/><rect x="3" width=".8" height="24" fill="#e8b931" opacity=".8"/>`),
        `<polygon points="${starPoints(9, 4)}" fill="${GOLD}" stroke="${shade(GOLD, -0.3)}" stroke-width=".6"/>`,
      ),
  },
  {
    id: 'cablethrow', name: 'Cable Knit Throw', color: '#f2ead8', accent: '#d62839', accentName: 'Cushion',
    draw: (c, a) =>
      throwSet(
        c, a,
        pattern('cable', [c], 14, 12, `<path d="M3 0Q7 3 3 6Q-1 9 3 12M11 0Q7 3 11 6Q15 9 11 12" stroke="${shade(c, -0.2)}" stroke-width="1.6" fill="none"/><path d="M7 0V12" stroke="${shade(c, -0.12)}" stroke-width=".8"/>`),
        `<path d="M0 8C-12 0 -10 -9 -4 -9Q-1 -9 0 -5Q1 -9 4 -9C10 -9 12 0 0 8Z" fill="#fff" opacity=".9"/>`,
        `${fringe(shade(c, -0.15))}${[52, 66, 80].map((x, i) => `<circle cx="${x + 4}" cy="${68 - i}" r="3.4" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.3)}" stroke-width=".5"/>`).join('')}`,
      ),
  },
  {
    id: 'fleecethrow', name: 'Snowflake Fleece', color: '#24407a', accent: '#f4f6fa', accentName: 'Cushion',
    draw: (c, a) =>
      throwSet(
        c, a,
        pattern('flakes', [c], 30, 30, `<g transform="translate(8 8) scale(.34)">${snowflakeShape('#f4f6fa', 1.6)}</g><g transform="translate(23 23) scale(.26)">${snowflakeShape('#f4f6fa', 1.6)}</g>`),
        `<g transform="scale(.7)">${snowflakeShape(c, 2)}</g>`,
        '',
      ),
  },
  {
    id: 'furthrow', name: 'Faux Fur Throw', color: '#f4f6fa', accent: '#b3202e', accentName: 'Cushion',
    draw: (c, a) => {
      const tufts = Array.from({ length: 22 }, (_, i) => {
        const x = r1(14 + ((i * 37) % 76));
        const y = r1(-30 + ((i * 53) % 92));
        return `M${x} ${y}q2 3 0 6`;
      }).join('');
      const shag = `<path d="M50 64${Array.from({ length: 11 }, (_, i) => `q2 ${i % 2 ? 4 : 6} 4 0`).join('')}" stroke="${shade(c, -0.12)}" stroke-width="1.4" fill="${c}"/>`;
      return `${throwSet(c, a, null, `<text y="3.4" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="11" fill="${GOLD}">Joy</text>`, shag)}
<clipPath id="nook-throw-clip"><path d="${THROW}"/></clipPath><path d="${tufts}" clip-path="url(#nook-throw-clip)" stroke="${shade(c, -0.14)}" stroke-width="1" fill="none" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'quiltthrow', name: 'Patchwork Quilt', color: '#d62839', accent: '#2e7d46', accentName: 'Patches',
    draw: (c, a) =>
      throwSet(
        c, a,
        pattern('quilt', [c, a], 28, 28, `<rect width="14" height="14" fill="${c}"/><rect x="14" width="14" height="14" fill="${a}"/><rect y="14" width="14" height="14" fill="${shade(a, 0.35)}"/><rect x="14" y="14" width="14" height="14" fill="${shade(c, 0.35)}"/>
<path d="M1.5 1.5H12.5V12.5H1.5Z M15.5 1.5H26.5V12.5H15.5Z M1.5 15.5H12.5V26.5H1.5Z M15.5 15.5H26.5V26.5H15.5Z" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="1.6 1.6" opacity=".75"/>`),
        `<path d="M0 8C-12 0 -10 -9 -4 -9Q-1 -9 0 -5Q1 -9 4 -9C10 -9 12 0 0 8Z" fill="${shade(c, 0.1)}" stroke="#fff" stroke-width=".8" stroke-dasharray="1.6 1.4"/>`,
        '',
      ),
  },
];

// ---------- bookcase trims (drawn on the bookcases of a geometry: the room's two, or the tray's one) ----------

/** Points every ~2 units from (x0, y) to (x1, y), dipping `sag` between each of `loops` hanging points. */
function sagLine(x0, x1, y, sag, loops = 1) {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 2));
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [x0 + (x1 - x0) * t, y + sag * Math.abs(Math.sin(Math.PI * t * loops))];
  });
}
const vLine = (x, y0, y1) => Array.from({ length: Math.round((y1 - y0) / 2) + 1 }, (_, i) => [x, y0 + i * 2]);
const wire = (pts) => `<path d="${pathOf(pts)}" fill="none" stroke="#2b3a2e" stroke-width="1" opacity=".85"/>`;
/** Shelves with open space below them (the last one tops the cupboard). */
const openShelves = (geo) => geo.shelves.slice(0, -1);

/**
 * `draw(span, geo)` for each bookcase of `geo`, around the geometry's origin. A span has the bookcase's
 * edges (x0, x1), the inside of its shelves (ix0, ix1) and its outer side, away from the armchair.
 */
function onCases(geo, draw) {
  const spans = geo.cases.map((x0, i) => ({ x0, x1: x0 + geo.w, ix0: x0 + geo.side, ix1: x0 + geo.w - geo.side, outer: i ? x0 + geo.w + 3 : x0 - 3 }));
  return `<g transform="translate(${geo.x} ${geo.y})">${spans.map((s) => draw(s, geo)).join('')}</g>`;
}

const TRIMS = [
  {
    id: 'shelflights', name: 'Fairy Lights', color: MULTI, multi: true,
    draw: (c, a, geo) =>
      onCases(geo, ({ x0, x1, ix0, ix1, outer }) =>
        [sagLine(x0 - 4, x1 + 4, 11, 3, 2), vLine(outer, 14, geo.cupboard), ...openShelves(geo).map((y) => sagLine(ix0, ix1, y + 4, 4, 2))]
          .map((pts) => `${wire(pts)}${bulbs(pts, c, 7)}`)
          .join(''),
      ),
  },
  {
    id: 'shelfgarland', name: 'Pine Garland', color: '#d62839',
    draw: (c, a, geo) =>
      onCases(geo, ({ x0, x1, outer }) => {
        const mid = (x0 + x1) / 2;
        return `${pineRope(vLine(outer, 6, 96))}${pineRope(sagLine(x0 - 8, x1 + 8, 6, 12, 2))}${berryCluster(r1(mid - 30), 16, '#b3202e', 2.2)}${berryCluster(r1(mid + 30), 16, '#b3202e', 2.2)}
${[x0 - 6, mid, x1 + 6].map((x) => `<g transform="translate(${r1(x)} 4) scale(.5)">${bowShape(c)}</g>`).join('')}
<path d="M${outer} 96q-3 8 0 14" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
      }),
  },
  {
    id: 'paperchains', name: 'Paper Chains', color: '#d62839', accent: '#2e7d46', accentName: 'Second color',
    draw: (c, a, geo) =>
      onCases(geo, ({ ix0, ix1 }) =>
        [10, geo.shelves[0] + 4]
          .map((y) =>
            sagLine(ix0 - 4, ix1 + 4, y, 22, 2)
              .filter((_, i) => i % 3 === 0)
              .map(([x, py], i) => {
                const col = i % 2 ? a : c;
                return i % 2
                  ? `<rect x="${r1(x - 1)}" y="${r1(py - 3.4)}" width="2" height="6.8" rx="1" fill="${col}" stroke="${shade(col, -0.35)}" stroke-width=".4"/>`
                  : `<ellipse cx="${r1(x)}" cy="${r1(py)}" rx="3.4" ry="2.6" fill="none" stroke="${col}" stroke-width="1.8"/>`;
              })
              .join(''),
          )
          .join(''),
      ),
  },
  {
    id: 'shelfstars', name: 'Hanging Stars', color: '#e8b931',
    draw: (c, a, geo) =>
      onCases(geo, ({ ix0, ix1 }) =>
        [0.12, 0.34, 0.6, 0.86]
          .map((f, i) => {
            const x = r1(ix0 + (ix1 - ix0) * f);
            const len = [28, 46, 20, 38][i];
            const s = i % 2 ? 5.4 : 7;
            return `<path d="M${x} 13V${r1(13 + len - s)}" stroke="#e9dcc6" stroke-width=".7"/><circle cx="${x}" cy="${13 + len}" r="${s + 6}" fill="#ffcf7a" class="halo"/>
<polygon transform="translate(${x} ${13 + len})" points="${starPoints(s, s * 0.45)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".5"/>`;
          })
          .join(''),
      ),
  },
  {
    id: 'shelficicles', name: 'Icicle Lights', color: '#8fd6f5',
    draw: (c, a, geo) =>
      onCases(geo, ({ x0, x1, ix0, ix1 }) =>
        [[x0 - 4, x1 + 4, 12], ...openShelves(geo).map((y) => [ix0, ix1, y + 6])]
          .map(([xa, xb, y]) => {
            const drops = Array.from({ length: Math.floor((xb - xa) / 6) + 1 }, (_, i) => {
              const x = r1(xa + i * 6);
              const len = [8, 13, 6, 11, 9, 15][i % 6];
              const delay = `animation-delay:-${((i * 0.41) % 1.8).toFixed(2)}s`;
              return `<path d="M${x} ${y}V${y + len}" stroke="${c}" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><circle cx="${x}" cy="${y + len}" r="2.8" fill="${c}" class="glow" style="${delay}"/><circle cx="${x}" cy="${y + len}" r="1.3" fill="#fff"/>`;
            }).join('');
            return `<path d="M${xa} ${y}H${xb}" stroke="#e9eef2" stroke-width="1.2"/>${drops}`;
          })
          .join(''),
      ),
  },
];
const trimHit = (geo) => onCases(geo, ({ x0 }) => `<rect x="${x0 - 8}" y="-4" width="${geo.w + 16}" height="120" fill="transparent"/>`);

// ---------- catalog ----------

export const BOOKNOOK_ITEMS = [
  ...BOOKS.map((it) => ({ ...it, cat: 'books' })),
  ...DECOR.map((it) => ({ ...it, cat: 'shelfdecor' })),
  ...THROWS.map((it) => ({ ...it, cat: 'throws', hit: THROW_HIT })),
  ...TRIMS.map((it) => ({ ...it, cat: 'shelftrims', hit: trimHit })),
];
