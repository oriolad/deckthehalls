// Snowman yard decorations. The snowman wears one of each part, swapped by tapping a tile: hats sit on the crown
// of its head, eyes & smiles and noses on the middle of its face, scarves round its neck, and arms and buttons on
// the middle of its body (origins: see SNOWMAN_PARTS). Snow play things stand on the lawn (origin: bottom centre).
import { GOLD, MULTI, RAINBOW, berryCluster, bulbs, pathOf, shade, snowflakeShape, standHit, starPoints, tone } from './items.js';
import { SNOWMAN_ART, SNOWMAN_PARTS } from './scene.js';

// Each part's tray view, around its origin on the snowman.
const VIEWS = {
  snowhats: [-46, -64, 92, 104],
  snowscarves: [-52, -46, 104, 124],
  snownoses: [-44, -44, 96, 88],
  snoweyes: [-44, -44, 88, 88],
  snowarms: [-132, -112, 264, 200],
  snowbuttons: [-40, -44, 80, 88],
};

/** The snowman behind a part's tray previews, moved so the part's origin is at 0 0 and clipped to the tile's view. */
function backing(cat) {
  const [x, y, w, h] = VIEWS[cat];
  return `<clipPath id="snowman-pv-${cat}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#snowman-pv-${cat})"><g transform="translate(0 ${-SNOWMAN_PARTS[cat]})">${SNOWMAN_ART}</g></g>`;
}

const part = (id, slotVerb, name, short, icon, iconView, tape) => ({ id, scenes: ['backyard'], slot: true, slotVerb, name, short, icon, iconView, view: VIEWS[id].join(' '), previewArt: backing(id), tape });

export const BACKYARD_CATEGORIES = [
  part('snowhats', 'tops off the snowman!', 'Snowman Hats', 'Hats', 'snowtophat', '-34 -58 68 66', '#24407a'),
  part('snowscarves', 'keeps the snowman cozy!', 'Scarves', 'Scarves', 'snowknitscarf', '-32 -14 78 80', '#d62839'),
  part('snownoses', 'goes right in the middle!', 'Noses', 'Noses', 'snowcarrot', '-6 -14 46 30', '#f08a24'),
  part('snoweyes', 'light up the snowman’s face!', 'Eyes & Smiles', 'Eyes', 'snowcoaleyes', '-22 -20 44 48', '#8e4bc4'),
  part('snowarms', 'reach out for a hug!', 'Stick Arms', 'Arms', 'snowmittens', '-124 -56 84 60', '#8a5a36'),
  part('snowbuttons', 'button up the snowman!', 'Buttons', 'Buttons', 'snowpeppermints', '-14 -36 28 72', '#1a9c9c'),
  { id: 'snowplay', scenes: ['backyard'], name: 'Snow Play', short: 'Play', icon: 'woodensled', iconView: '-52 -34 104 40', view: '-64 -100 128 106', tape: '#2f6fdc' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const colAt = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="${r1(rx * 0.14 + 2)}" fill="#3d5470" opacity=".28"/>`;
const SNOW = '#f7fafd';
const COAL = '#26262a';
const STICK = '#6b4226';
const glint = (x, y, r) => `<circle cx="${r1(x - r * 0.32)}" cy="${r1(y - r * 0.34)}" r="${r1(r * 0.3)}" fill="#fff" opacity=".75"/>`;

/** A repeating pattern whose id carries its colors, so previews and the yard never share an id with different content. */
function pattern(name, cols, w, h, body, extra = '') {
  const id = `yard-${name}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;
  return { id, def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}"${extra}>${body}</pattern>` };
}
const withPattern = (d, fill, pat) => `<path d="${d}" fill="${fill}"/><path d="${d}" fill="url(#${pat.id})"/>`;

/** Points along a quadratic curve, and along a straight line. */
const quad = ([x0, y0], [x1, y1], [x2, y2], n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2];
  });
const line = ([x0, y0], [x1, y1], n) => Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n]);

/** Fur or fluff: overlapping tufts at each point (`c` a #rrggbb colour). */
const puffs = (pts, c, r) =>
  pts.map(([x, y], i) => `<circle cx="${r1(x)}" cy="${r1(y + ((i * 3) % 4) * 0.4 - 0.6)}" r="${r1(r * (0.86 + ((i * 5) % 4) * 0.07))}" fill="${i % 3 ? c : shade(c, -0.08)}"/>`).join('');
/** A fluffy pompom of radius `r` at (x, y). */
const pompom = (x, y, r, c) => `${puffs(Array.from({ length: 9 }, (_, i) => [x + Math.cos((i / 9) * Math.PI * 2) * r * 0.62, y + Math.sin((i / 9) * Math.PI * 2) * r * 0.62]), c, r * 0.5)}<circle cx="${x}" cy="${y}" r="${r1(r * 0.7)}" fill="${c}"/>`;

/** A lump of coal: a rough little rock with a glint. */
function coal(x, y, r, c, i = 0) {
  const pts = Array.from({ length: 7 }, (_, k) => {
    const a = (k / 7) * Math.PI * 2 + i;
    const rr = r * (0.82 + ((k * 5 + i * 3) % 4) * 0.08);
    return `${r1(x + Math.cos(a) * rr)} ${r1(y + Math.sin(a) * rr)}`;
  });
  return `<path d="M${pts.join('L')}Z" fill="${c}" stroke="${shade(c, 0.12)}" stroke-width=".6" stroke-linejoin="round"/><circle cx="${r1(x - r * 0.3)}" cy="${r1(y - r * 0.32)}" r="${r1(r * 0.24)}" fill="#fff" opacity=".45"/>`;
}

/** A sewing button with four holes, threaded across in `thread` when given. */
function button(x, y, r, c, thread) {
  const h = r1(r * 0.27);
  const holes = [[-h, -h], [h, -h], [-h, h], [h, h]];
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="${r1(r * 0.74)}" fill="none" stroke="${shade(c, -0.2)}" stroke-width=".8"/>
${holes.map(([dx, dy]) => `<circle cx="${r1(x + dx)}" cy="${r1(y + dy)}" r="${r1(r * 0.13)}" fill="${shade(c, -0.5)}"/>`).join('')}${
    thread ? `<path d="M${r1(x - h)} ${r1(y - h)}L${r1(x + h)} ${r1(y + h)}M${r1(x + h)} ${r1(y - h)}L${r1(x - h)} ${r1(y + h)}" stroke="${thread}" stroke-width="${r1(r * 0.16)}" stroke-linecap="round"/>` : ''
  }${glint(x, y, r)}`;
}

const HOLLY = 'M0 0Q-5 -7 -18 -6L-16 -3L-19 -1L-16 1L-18 4Q-7 5 0 0Z';
const holly = (x, y, s, rot) => `<path transform="translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${s})" d="${HOLLY}" fill="#2e7d46" stroke="#1f5a33" stroke-width=".6"/>`;
const HEART = 'M0 5C-8 0 -9 -7 -4.6 -7.4C-2 -7.6 0 -5.6 0 -4.2C0 -5.6 2 -7.6 4.6 -7.4C9 -7 8 0 0 5Z';

/** A stick with a darker edge, along path `d`. */
const stick = (d, c, w = 4.4) =>
  `<path d="${d}" fill="none" stroke="${shade(c, -0.32)}" stroke-width="${r1(w + 1.6)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** A twiggy arm out to the left (side -1) or right (side 1) of the body. */
const twigArm = (s, c) =>
  `${stick(`M${s * 48} -8L${s * 82} -26L${s * 116} -48`, c)}${stick(`M${s * 80} -25L${s * 90} -40M${s * 106} -42L${s * 122} -40M${s * 108} -43L${s * 112} -60`, c, 2.6)}`;

// ---------- hats (origin: the crown of the head; the head's middle is 30 below, radius 38) ----------

const HAT_HIT = '<rect x="-36" y="-74" width="72" height="84" fill="transparent"/>';

const HATS = [
  {
    id: 'snowtophat', name: 'Top Hat', color: COAL, accent: '#d62839', accentName: 'Band',
    draw: (c, a) => `<ellipse cy="2" rx="34" ry="7" fill="${shade(c, -0.12)}"/><path d="M-20 1L-22 -50Q0 -55 22 -50L20 1Q0 5 -20 1Z" fill="${c}" stroke="${shade(c, 0.14)}" stroke-width=".6"/>
<ellipse cy="-50" rx="22" ry="5" fill="${shade(c, 0.16)}"/><path d="M-20.4 -8Q0 -4 20.4 -8L20.8 -18Q0 -14 -20.8 -18Z" fill="${a}"/>
<path d="M-34 2Q0 12 34 2Q0 6 -34 2Z" fill="${shade(c, 0.14)}"/><path d="M-12 -46V-6" stroke="#fff" stroke-opacity=".16" stroke-width="4"/>
${holly(13, -13, 0.55, -20)}${holly(13, -13, 0.55, 200)}${berryCluster(13, -14, '#d62839', 1.8)}`,
  },
  {
    id: 'snowsantahat', name: 'Santa Hat', color: '#d62839', accent: '#f4f6fa', accentName: 'Fur',
    draw: (c, a) => `<path d="M-25 -2Q-22 -40 4 -50Q26 -56 36 -36Q40 -26 38 -14Q32 -26 24 -30Q22 -16 25 -2Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-12 -10Q-8 -34 8 -42" stroke="#fff" stroke-opacity=".2" stroke-width="4" fill="none" stroke-linecap="round"/>
${puffs(line([-28, 0], [28, 0], 9), a, 6.4)}${pompom(38, -12, 9, a)}`,
  },
  {
    id: 'snowbeanie', name: 'Bobble Beanie', color: '#2f6fdc', accent: '#f4f6fa', accentName: 'Stripes',
    draw: (c, a) => {
      const dome = 'M-25 -4Q-27 -44 0 -46Q27 -44 25 -4Z';
      const zigzag = `M-30 -27${Array.from({ length: 12 }, (_, i) => `l5 ${i % 2 ? 3 : -3}`).join('')}`;
      return `<clipPath id="yard-beanie"><path d="${dome}"/></clipPath><path d="${dome}" fill="${c}"/>
<g clip-path="url(#yard-beanie)"><rect x="-30" y="-38" width="60" height="5" fill="${a}"/><rect x="-30" y="-20" width="60" height="5" fill="${a}"/><path d="${zigzag}" stroke="${a}" stroke-width="1.6" fill="none"/></g>
<path d="${dome}" fill="none" stroke="${edgeOf(c)}" stroke-width=".8"/><rect x="-27" y="-10" width="54" height="13" rx="4" fill="${shade(c, -0.1)}" stroke="${edgeOf(c)}" stroke-width=".7"/>
<path d="${Array.from({ length: 12 }, (_, i) => `M${-22 + i * 4} -8v9`).join('')}" stroke="${shade(c, -0.3)}" stroke-width=".8"/>${pompom(0, -50, 10, a)}`;
    },
  },
  {
    id: 'snowbucket', name: 'Tin Bucket', color: '#b8c2cc', accent: '#8a5a36', accentName: 'Handle',
    draw: (c, a) => `<path d="M-25 -14Q-30 -60 0 -62Q30 -60 25 -14" stroke="${a}" stroke-width="2.4" fill="none"/>
<path d="M-30 2L-21 -40H21L30 2Q0 7 -30 2Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8"/><ellipse cy="-40" rx="21" ry="4.6" fill="${shade(c, -0.1)}" stroke="${shade(c, -0.3)}" stroke-width=".8"/>
<path d="M-28.4 -6Q0 -1 28.4 -6M-24.6 -24Q0 -20 24.6 -24" stroke="${shade(c, -0.22)}" stroke-width="2" fill="none"/>
<path d="M-14 -35L-19 -4" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><path d="M9 -32q3 4 1 8" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none"/>
<circle cx="-25" cy="-14" r="2.8" fill="${shade(c, -0.25)}"/><circle cx="25" cy="-14" r="2.8" fill="${shade(c, -0.25)}"/>
<path d="M-31 0Q0 6 31 0V3Q0 9 -31 3Z" fill="${shade(c, -0.15)}"/>`,
  },
  {
    id: 'snowcrown', name: 'Snow King Crown', color: '#e8b931', accent: '#d62839', accentName: 'Jewels',
    draw: (c, a) => {
      const crown = 'M-24 2L-26 -30L-14 -16L-7 -38L0 -20L7 -38L14 -16L26 -30L24 2Q0 6 -24 2Z';
      return `<path d="${crown}" fill="${c}" stroke="${edgeOf(c)}" stroke-width="1" stroke-linejoin="round"/><path d="M-24.6 -8Q0 -4 24.6 -8L24 2Q0 6 -24 2Z" fill="${shade(c, -0.12)}"/>
${[[-26, -30], [-7, -38], [7, -38], [26, -30]].map(([x, y]) => `<circle cx="${x}" cy="${y - 2}" r="2.6" fill="${shade(c, 0.3)}" stroke="${edgeOf(c)}" stroke-width=".5"/>`).join('')}
${[[-14, -3, 3], [0, -2, 4], [14, -3, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>${glint(x, y, r)}`).join('')}
<path d="M-18 -11L-21 -24" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>`;
    },
  },
  {
    id: 'snowelfhat', name: 'Elf Hat', color: '#2e9e55', accent: '#d62839', accentName: 'Cuff',
    draw: (c, a) => `<path d="M-23 -6Q-12 -40 6 -62Q12 -70 22 -68Q14 -58 14 -40Q15 -20 23 -6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-10 -14Q-2 -40 10 -56" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-27 -12H27V-2${Array.from({ length: 12 }, (_, i) => `L${r1(27 - 4.5 * (i + 1))} ${i % 2 ? -2 : 5}`).join('')}Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".7" stroke-linejoin="round"/>
<circle cx="23" cy="-69" r="5.4" fill="${GOLD}" stroke="#9a7a1a" stroke-width=".7"/><path d="M19.5 -68H26.5" stroke="#5a4510" stroke-width="1"/><circle cx="23" cy="-66" r="1" fill="#5a4510"/>`,
  },
  {
    id: 'snowpartyhat', name: 'Party Hat', color: '#ff6fa8', accent: '#e8b931', accentName: 'Dots',
    draw: (c, a) => `<path d="M-20 2L0 -54L20 2Q0 7 -20 2Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>
${[[-8, -8], [6, -18], [-3, -30], [9, -4], [-8, -20], [0, -42], [12, -12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${a}"/>`).join('')}
<path d="M-6 -40L-14 -6" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>${puffs(line([-22, 1], [22, 1], 8), a, 4)}${pompom(0, -56, 7, a)}`,
  },
];

// ---------- eyes & smiles (origin: the middle of the face; eyes either side 10 above it, the smile below) ----------

const EYES_HIT = '<g fill="transparent"><circle cx="-13" cy="-10" r="11"/><circle cx="13" cy="-10" r="11"/><rect x="-22" y="6" width="44" height="22"/></g>';
const SMILE = quad([-17, 11], [0, 26], [17, 11], 4);
const cheeks = (a) => `<ellipse cx="-23" cy="5" rx="6" ry="4" fill="${a}" opacity=".5"/><ellipse cx="23" cy="5" rx="6" ry="4" fill="${a}" opacity=".5"/>`;

const EYES = [
  {
    id: 'snowcoaleyes', name: 'Coal Eyes', color: COAL,
    draw: (c) => `${coal(-13, -10, 5.4, c)}${coal(13, -10, 5.4, c, 1)}${SMILE.map(([x, y], i) => coal(x, y, 2.8, c, i + 2)).join('')}`,
  },
  {
    id: 'snowbuttoneyes', name: 'Button Eyes', color: '#24407a', accent: '#d62839', accentName: 'Smile',
    draw: (c, a) => `${button(-13, -10, 6.6, c)}${button(13, -10, 6.6, c)}${SMILE.map(([x, y]) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="2.8" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".5"/><circle cx="${r1(x - 0.8)}" cy="${r1(y)}" r=".6" fill="${shade(a, -0.5)}"/><circle cx="${r1(x + 0.8)}" cy="${r1(y)}" r=".6" fill="${shade(a, -0.5)}"/>`).join('')}`,
  },
  {
    id: 'snowgoogly', name: 'Googly Eyes', color: COAL,
    draw: (c) => `${[[-13, -2, 3], [13, 3, -2]].map(([x, dx, dy]) => `<circle cx="${x}" cy="-10" r="8.6" fill="#fff" stroke="#3a3a40" stroke-width="1.2"/><circle cx="${x + dx}" cy="${-10 + dy}" r="4.4" fill="${c}"/><circle cx="${x + dx - 1.4}" cy="${-11.4 + dy}" r="1.2" fill="#fff"/>`).join('')}
<path d="M-16 10Q0 27 16 10" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  },
  {
    id: 'snowsleepy', name: 'Sleepy Eyes', color: COAL, accent: '#ff6fa8', accentName: 'Cheeks',
    draw: (c, a) => `${cheeks(a)}${[-13, 13].map((x) => `<path d="M${x - 7} -10Q${x} -4 ${x + 7} -10" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M${x - 4} -6.4l-1.4 3M${x} -5.2v3.2M${x + 4} -6.4l1.4 3" stroke="${c}" stroke-width="1.2" stroke-linecap="round"/>`).join('')}
<path d="M-7 14Q0 19 7 14" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M24 -34h6l-6 7h6M33 -45h4l-4 5h4" stroke="#8fd6f5" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  {
    id: 'snowstareyes', name: 'Star Eyes', color: '#e8b931', accent: COAL, accentName: 'Smile',
    draw: (c, a) => `${[-13, 13].map((x) => `<polygon transform="translate(${x} -10)" points="${starPoints(8, 3.4)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7" stroke-linejoin="round"/>${glint(x, -10, 4)}`).join('')}${SMILE.map(([x, y], i) => coal(x, y, 2.8, a, i)).join('')}`,
  },
  {
    id: 'snowhearteyes', name: 'Heart Eyes', color: '#ff6fa8', accent: COAL, accentName: 'Smile',
    draw: (c, a) => `${[-13, 13].map((x) => `<path transform="translate(${x} -9) scale(1.25)" d="${HEART}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>${glint(x - 2, -12, 3)}`).join('')}
<path d="M-15 8Q0 10 15 8Q12 23 0 23Q-12 23 -15 8Z" fill="${a}"/><path d="M-7 19Q0 14 7 19Q4 23 0 23Q-4 23 -7 19Z" fill="#f08aa8"/>`,
  },
  {
    id: 'snowwinky', name: 'Winky Eyes', color: COAL, accent: '#ff6fa8', accentName: 'Cheeks',
    draw: (c, a) => `${cheeks(a)}${coal(-13, -10, 5.4, c)}<path d="M6 -9Q13 -15 20 -9" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-15 9Q0 25 15 9" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M14 6l3 5" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
  },
];

// ---------- noses (origin: the middle of the face) ----------

const NOSE_HIT = '<rect x="-8" y="-5" width="60" height="18" fill="transparent"/>';

const NOSES = [
  {
    id: 'snowcarrot', name: 'Carrot Nose', color: '#f08a24',
    draw: (c) => `<path d="M-2 -4.4Q18 -3 37 4.6Q18 8 -2 6.4Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M7 -3.2q1.4 3.4 0 8M15 -1.8q1.2 2.8 0 6.6M23 .4q1 2.2 0 4.6" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none" stroke-linecap="round"/>
<path d="M2 -2Q16 -1.4 30 3" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="1" rx="2.4" ry="5.4" fill="${shade(c, -0.18)}"/>`,
  },
  {
    id: 'snowlongcarrot', name: 'Long Carrot', color: '#f08a24',
    draw: (c) => `<path d="M-2 -4.6Q24 -4 50 7Q22 8 -2 6.6Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M8 -3.4q1.4 3.6 0 8.6M18 -2q1.3 3.4 0 8M28 -.2q1.2 2.8 0 6.6M38 2.4q1 2 0 4.4" stroke="${shade(c, -0.25)}" stroke-width="1" fill="none" stroke-linecap="round"/>
<path d="M2 -2Q22 -1.6 42 3.6" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="1" rx="2.4" ry="5.6" fill="${shade(c, -0.18)}"/>`,
  },
  {
    id: 'snowrednose', name: 'Glowing Red Nose', color: '#d62839',
    draw: (c) => `<circle cx="2" cy="1" r="15" fill="${c}" class="glow"/><circle cx="2" cy="1" r="7.6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>${glint(2, 1, 7.6)}`,
  },
  {
    id: 'snowcanenose', name: 'Candy Cane Nose', color: '#d62839',
    draw: (c) => {
      const d = 'M-1 1H24Q32 1 32 9';
      return `<path d="${d}" fill="none" stroke="${edgeOf(c)}" stroke-width="6.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4.8" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${c}" stroke-width="4.8" stroke-dasharray="3.4 3.6"/>`;
    },
  },
  {
    id: 'snowconenose', name: 'Pine Cone Nose', color: '#8a5a36',
    draw: (c) => `<path d="M-2 1C2 -7 16 -8 26 1C16 10 2 9 -2 1Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M4 -3.6q3 4.6 0 9.2M10 -4.6q3.4 5.6 0 11.2M16 -3.6q3 4.6 0 9.2M21 -1.6q2 2.6 0 5.2" stroke="${shade(c, 0.3)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
  },
  {
    id: 'snowgumdrop', name: 'Gumdrop Nose', color: '#2e9e55',
    draw: (c) => `<path d="M-6 9Q-7 -7 3 -7Q13 -7 12 9Q3 11 -6 9Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
${[[-2, -2], [4, -4], [8, 1], [1, 4], [-3, 6], [6, 6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".8" fill="#fff" opacity=".8"/>`).join('')}${glint(1, -1, 6)}`,
  },
];

// ---------- scarves (origin: the neck, where head and body meet) ----------

// Scarf tails hang down the front of the body, right of its buttons.
const SCARF_HIT = '<path d="M-30 -12H30L48 44L22 66L6 64L6 12H-30Z" fill="transparent"/>';
const BAND = 'M-27 -9Q0 1 27 -9L28 3Q0 15 -28 3Z';
const TAIL_A = 'M10 6L8 60H23L24 8Z';
const TAIL_B = 'M20 4L31 50L44 44L28 2Z';
const fringe = (pts, c) => `<path d="${pts.map(([x, y]) => `M${r1(x)} ${r1(y)}l1.2 7`).join('')}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`;

/** A knitted scarf: a band round the neck, knotted at the side with two fringed tails, all in `pat`. */
const knotted = (c, pat) => `<defs>${pat.def}</defs>${fringe(line([31, 50], [44, 44], 4), c)}${withPattern(TAIL_B, shade(c, -0.08), pat)}<path d="${TAIL_B}" fill="none" stroke="${edgeOf(c)}" stroke-width=".7"/>
${fringe(line([9, 60], [22, 60], 4), c)}${withPattern(TAIL_A, c, pat)}<path d="${TAIL_A}" fill="none" stroke="${edgeOf(c)}" stroke-width=".7"/>
${withPattern(BAND, c, pat)}<path d="${BAND}" fill="none" stroke="${edgeOf(c)}" stroke-width=".7"/><path d="M-16 -2Q-8 1 0 1" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse cx="16" cy="6" rx="8" ry="6.4" fill="${shade(c, -0.06)}" stroke="${edgeOf(c)}" stroke-width=".7"/><path d="M10 8Q16 3 22 8" stroke="${edgeOf(c)}" stroke-width=".7" fill="none"/>`;

const SCARVES = [
  {
    id: 'snowknitscarf', name: 'Striped Knit Scarf', color: '#d62839', accent: '#f4f6fa', accentName: 'Stripes',
    draw: (c, a) => knotted(c, pattern('knit', [a], 12, 12, `<rect y="3" width="12" height="4" fill="${a}"/>`)),
  },
  {
    id: 'snowplaid', name: 'Plaid Scarf', color: '#2e7d46', accent: '#d62839', accentName: 'Check',
    draw: (c, a) => knotted(c, pattern('plaid', [a], 16, 16, `<rect width="16" height="5" fill="${a}" opacity=".5"/><rect width="5" height="16" fill="${a}" opacity=".5"/>
<rect y="11" width="16" height="1.2" fill="#e8b931" opacity=".7"/><rect x="11" width="1.2" height="16" fill="#e8b931" opacity=".7"/>`)),
  },
  {
    id: 'snowcanescarf', name: 'Candy Cane Scarf', color: '#f4f6fa', accent: '#d62839', accentName: 'Stripes',
    draw: (c, a) => knotted(c, pattern('cane', [a], 10, 10, `<rect width="4.6" height="10" fill="${a}"/>`, ' patternTransform="rotate(40)"')),
  },
  {
    id: 'snowbowtie', name: 'Bow Tie', color: '#d62839', accent: '#f4f6fa', accentName: 'Dots',
    hit: '<rect x="-24" y="-14" width="48" height="32" fill="transparent"/>',
    draw: (c, a) => `<path d="M0 2L-19 -9Q-23 2 -19 13Z M0 2L19 -9Q23 2 19 13Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M-4 0L-15 -4M-4 4L-15 8M4 0L15 -4M4 4L15 8" stroke="${shade(c, -0.25)}" stroke-width=".8"/>
${[[-15, 0], [-10, 7], [-10, -4], [15, 0], [10, 7], [10, -4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="${a}"/>`).join('')}
<rect x="-4.6" y="-3.6" width="9.2" height="11.2" rx="2.4" fill="${shade(c, -0.1)}" stroke="${edgeOf(c)}" stroke-width=".8"/>`,
  },
  {
    id: 'snowfurscarf', name: 'Fluffy Fur Scarf', color: '#8e4bc4',
    draw: (c) => `${puffs(line([24, 6], [38, 46], 8), tone(c, 0.9), 5.4)}${puffs(line([16, 8], [14, 58], 9), c, 5.6)}${puffs(quad([-28, -4], [0, 12], [28, -4], 12), c, 6.4)}
${puffs(quad([-22, -6], [0, 6], [22, -6], 8), tone(c, 1.18), 3.4)}`,
  },
  {
    id: 'snowlightcollar', name: 'Light-Up Collar', color: MULTI, multi: true,
    draw: (c) => {
      const pts = [...quad([-28, -6], [0, 12], [28, -6], 28), ...line([26, -4], [32, 44], 24).slice(1)];
      return `<path d="${pathOf(pts)}" fill="none" stroke="#1d3524" stroke-width="1.6" stroke-linejoin="round"/>${bulbs(pts, c, 5)}`;
    },
  },
  {
    id: 'snowhollycollar', name: 'Holly Collar', color: '#d62839',
    draw: (c) => {
      const pts = quad([-27, -6], [0, 12], [27, -6], 8);
      return `<path d="${pathOf(pts)}" fill="none" stroke="#1f5a33" stroke-width="4" stroke-linecap="round"/>${pts.map(([x, y], i) => holly(x, y, 0.62, i % 2 ? 70 : 250)).join('')}
${[pts[1], pts[4], pts[7]].map(([x, y]) => berryCluster(x, y, c, 2.4)).join('')}`;
    },
  },
];

// ---------- arms (origin: the middle of the body, radius 52) ----------

const ARMS_HIT = '<path d="M-128 -66H-44V12H-128Z M44 -66H128V12H44Z" fill="transparent"/>';

/** A mitten at (x, y), its fingers turned `rot` degrees from pointing straight up. */
const mitten = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-7 4Q-10 -10 0 -13Q10 -10 7 4Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-6 -2Q-14 -4 -12 -10Q-9 -12 -5.6 -7" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>${puffs(line([-7.4, 4], [7.4, 4], 4), '#f4f6fa', 3)}</g>`;

const ARMS = [
  {
    id: 'snowtwigs', name: 'Twig Arms', color: STICK,
    draw: (c) => `${twigArm(-1, c)}${twigArm(1, c)}`,
  },
  {
    id: 'snowmittens', name: 'Mitten Arms', color: STICK, accent: '#d62839', accentName: 'Mittens',
    draw: (c, a) => `${stick('M-48 -6L-100 -30', c)}${stick('M48 -6L100 -30', c)}${mitten(-104, -32, -65, a)}${mitten(104, -32, 65, a)}`,
  },
  {
    id: 'snowwave', name: 'Waving Arms', color: STICK,
    hit: '<path d="M-128 -20H-44V44H-128Z M44 -108H124V0H44Z" fill="transparent"/>',
    draw: (c) => `${stick('M-48 6L-92 26L-118 30', c)}${stick('M-92 26L-100 40M-112 29L-124 24M-112 30L-122 38', c, 2.6)}
${stick('M48 -14L74 -50L86 -86', c)}${stick('M72 -47L60 -54M82 -78L72 -92M85 -82L86 -98M86 -80L98 -92', c, 2.6)}
<path d="M100 -98q8 8 0 18M108 -104q12 12 0 28" stroke="#fff" stroke-opacity=".75" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  },
  {
    id: 'snowbroom', name: 'Broom & Branch', color: STICK, accent: '#e8b931', accentName: 'Bristles',
    hit: '<path d="M-128 -66H-44V12H-128Z M44 -94H128V172H44Z" fill="transparent"/>',
    draw: (c, a) => `${twigArm(-1, c)}<path d="M94 -88L104 124" stroke="#8a5a36" stroke-width="5.4" stroke-linecap="round"/><path d="M94 -88L104 124" stroke="#c9a06a" stroke-width="3.4" stroke-linecap="round"/>
<path d="M98 120L84 168Q105 172 126 168L112 120Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".8" stroke-linejoin="round"/>
<path d="M101 126L92 166M105 126L101 168M109 126L111 168M112 126L119 166" stroke="${shade(a, -0.25)}" stroke-width="1" fill="none"/>
<path d="M97 124Q105 127 113 124V131Q105 134 97 131Z" fill="#d62839"/>${stick('M48 -6L84 -14L98 -16', c)}${stick('M94 -20L104 -12M95 -12L104 -20', c, 2.6)}`,
  },
  {
    id: 'snowcanearms', name: 'Candy Cane Arms', color: '#d62839',
    draw: (c) =>
      [[-1, -65], [1, 65]]
        .map(([s, rot]) => {
          const d = `M0 0V-58a9 9 0 0 ${s < 0 ? 1 : 0} ${s * -18} 0`;
          return `<g transform="translate(${s * 46} -6) rotate(${rot})"><path d="${d}" fill="none" stroke="${edgeOf(c)}" stroke-width="7.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5.8" stroke-linecap="round"/>
<path d="${d}" fill="none" stroke="${c}" stroke-width="5.8" stroke-dasharray="4 4"/></g>`;
        })
        .join(''),
  },
  {
    id: 'snowlantern', name: 'Lantern Holder', color: STICK, accent: '#e8b931', accentName: 'Glow',
    hit: '<path d="M-128 -66H-44V12H-128Z M44 -24H128V52H44Z" fill="transparent"/>',
    draw: (c, a) => `${twigArm(-1, c)}${stick('M48 -2L80 0L104 -6', c)}${stick('M98 -10L110 -4M100 -2L110 -10', c, 2.6)}
<path d="M104 -6V6" stroke="#26302f" stroke-width="1.4"/><circle cx="104" cy="26" r="24" fill="${a}" class="halo"/>
<path d="M95 10H113L110 4H98Z" fill="#26302f"/><rect x="96" y="10" width="16" height="26" rx="1" fill="#fff3c4" stroke="#26302f" stroke-width="2"/><path d="M104 10V36M96 23H112" stroke="#26302f" stroke-width="1"/>
<rect x="94" y="36" width="20" height="4" rx="1" fill="#26302f"/><rect x="101.6" y="26" width="4.8" height="9" fill="#f4f6fa"/><path d="M104 26c-2 -2 -2 -5 0 -8c2 3 2 6 0 8Z" fill="${a}"/>`,
  },
  {
    id: 'snowsign', name: 'Merry Sign', color: STICK, accent: '#d62839', accentName: 'Letters',
    hit: '<path d="M-128 -66H-44V12H-128Z M44 -108H140V12H44Z" fill="transparent"/>',
    draw: (c, a) => `${twigArm(-1, c)}<path d="M102 -78L105 6" stroke="#8a5a36" stroke-width="4.4" stroke-linecap="round"/>
<rect x="70" y="-106" width="64" height="30" rx="3" fill="#c9a06a" stroke="#8a5a36" stroke-width="1.2" transform="rotate(-4 102 -91)"/>
<path d="M72 -106Q86 -112 100 -108Q112 -114 132 -109" stroke="${SNOW}" stroke-width="4" fill="none" stroke-linecap="round" transform="rotate(-4 102 -91)"/>
<text x="102" y="-85" text-anchor="middle" transform="rotate(-4 102 -91)" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="800" font-size="14" fill="${a}">MERRY!</text>
${stick('M48 -8L80 -16L100 -22', c)}${stick('M98 -27L108 -20M99 -18L108 -26', c, 2.6)}`,
  },
];

// ---------- buttons (origin: the middle of the body; three down its front) ----------

const BUTTONS_HIT = '<rect x="-11" y="-34" width="22" height="68" fill="transparent"/>';
const DOWN = [-24, 0, 24];

/** A peppermint: a white disc with four red wedges. */
function peppermint(y, c) {
  const R = 7.4;
  const wedges = [0, 1, 2, 3]
    .map((k) => {
      const a0 = (k * Math.PI) / 2 + 0.3;
      const a1 = a0 + Math.PI / 4;
      return `M0 ${y}L${r1(Math.cos(a0) * R)} ${r1(y + Math.sin(a0) * R)}A${R} ${R} 0 0 1 ${r1(Math.cos(a1) * R)} ${r1(y + Math.sin(a1) * R)}Z`;
    })
    .join('');
  return `<circle cy="${y}" r="${R}" fill="#fbfcfd"/><path d="${wedges}" fill="${c}"/><circle cy="${y}" r="${R}" fill="none" stroke="${edgeOf(c)}" stroke-width=".8"/>${glint(0, y, R)}`;
}

const BUTTONS = [
  { id: 'snowcoalbuttons', name: 'Coal Buttons', color: COAL, draw: (c) => DOWN.map((y, i) => coal(0, y, 5.4, c, i + 3)).join('') },
  { id: 'snowpeppermints', name: 'Peppermint Buttons', color: '#d62839', draw: (c) => DOWN.map((y) => peppermint(y, c)).join('') },
  {
    id: 'snowgumdrops', name: 'Gumdrop Buttons', color: MULTI, multi: true,
    draw: (c) =>
      DOWN.map((y, i) => {
        const col = colAt(c, i);
        return `<path d="M-6.4 ${y + 5}Q-7 ${y - 6} 0 ${y - 6.4}Q7 ${y - 6} 6.4 ${y + 5}Q0 ${y + 6.6} -6.4 ${y + 5}Z" fill="${col}" stroke="${edgeOf(col)}" stroke-width=".7"/>
${[[-2.6, -1], [2, -3], [3, 2], [-1, 3]].map(([x, dy]) => `<circle cx="${x}" cy="${y + dy}" r=".7" fill="#fff" opacity=".8"/>`).join('')}${glint(0, y, 5.4)}`;
      }).join(''),
  },
  { id: 'snowbigbuttons', name: 'Big Buttons', color: '#2f6fdc', accent: '#f4f6fa', accentName: 'Thread', draw: (c, a) => DOWN.map((y) => button(0, y, 7.4, c, a)).join('') },
  { id: 'snowflakebuttons', name: 'Snowflake Buttons', color: '#8fd6f5', draw: (c) => DOWN.map((y) => `<g transform="translate(0 ${y}) scale(.52)">${snowflakeShape(c, 2.4)}</g>`).join('') },
  { id: 'snowheartbuttons', name: 'Heart Buttons', color: '#ff6fa8', draw: (c) => DOWN.map((y) => `<path transform="translate(0 ${y + 1}) scale(1.1)" d="${HEART}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7"/>${glint(-2, y - 2, 3)}`).join('') },
  { id: 'snowstarbuttons', name: 'Star Buttons', color: '#e8b931', draw: (c) => DOWN.map((y) => `<polygon transform="translate(0 ${y})" points="${starPoints(8, 3.6)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".7" stroke-linejoin="round"/>${glint(0, y, 4)}`).join('') },
];

// ---------- snow play (origin: bottom centre) ----------

const snowballAt = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${shade(c, -0.2)}" stroke-width=".8"/><path d="M${r1(x + r * 0.7)} ${r1(y - r * 0.2)}A${r} ${r} 0 0 1 ${r1(x - r * 0.4)} ${r1(y + r * 0.9)}" stroke="${shade(c, -0.12)}" stroke-width="${r1(r * 0.3)}" fill="none" opacity=".6"/>${glint(x, y, r)}`;

const SNOW_PLAY = [
  {
    id: 'snowballpile', name: 'Snowball Pile', color: '#f4f6fa', hit: standHit(58, 46),
    draw: (c) => `${SHADOW(30)}${[[-18, -9, 9], [0, -9, 9.4], [18, -9, 9], [-9, -24, 8.6], [9, -24, 8.6], [0, -38, 8]].map(([x, y, r]) => snowballAt(x, y, r, c)).join('')}`,
  },
  {
    id: 'woodensled', name: 'Wooden Sled', color: '#d62839', accent: '#a0673f', accentName: 'Slats', hit: standHit(96, 26),
    draw: (c, a) => `${SHADOW(46)}<path d="M38 -16Q56 -6 46 6Q40 12 30 8" stroke="#e8dcc4" stroke-width="1.4" fill="none"/>
<path d="M-42 -3H34Q48 -3 48 -15Q48 -21 42 -21" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-28 -3V-12M-2 -3V-12M24 -3V-12" stroke="${c}" stroke-width="3"/>
<rect x="-44" y="-18" width="82" height="7" rx="2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".8"/><path d="M-30 -18V-11M-14 -18V-11M2 -18V-11M18 -18V-11" stroke="${shade(a, -0.3)}" stroke-width=".8"/>
<path d="M-40 -18Q-34 -23 -26 -19Q-20 -22 -14 -18Z M8 -18Q14 -22 22 -19Q28 -21 32 -18Z" fill="${SNOW}"/>`,
  },
  {
    id: 'snowfort', name: 'Snow Fort', color: '#f4f6fa', accent: '#d62839', accentName: 'Flag', hit: standHit(92, 80),
    draw: (c, a) => {
      const block = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="13" rx="3" fill="${c}" stroke="${shade(c, -0.22)}" stroke-width=".8"/><rect x="${x + 1}" y="${y + 9.6}" width="${w - 2}" height="3" rx="1.5" fill="${shade(c, -0.1)}"/>`;
      // Bricks [x, width] per course, bottom up; the top course is the battlements.
      const courses = [
        [-13, [[-44, 17], [-26, 17], [-8, 17], [10, 17], [28, 16]]],
        [-26, [[-44, 8], [-35, 17], [-17, 17], [1, 17], [19, 17], [37, 7]]],
        [-39, [[-44, 17], [-8, 17], [28, 16]]],
      ];
      return `${SHADOW(50)}${courses.map(([y, bricks]) => bricks.map(([x, w]) => block(x, y, w)).join('')).join('')}
<path d="M30 -39V-80" stroke="#8a5a36" stroke-width="2" stroke-linecap="round"/><path d="M31 -80L50 -73L31 -66Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6" stroke-linejoin="round"/>
${snowballAt(-38, -44, 5, c)}${snowballAt(-29, -43.4, 4.4, c)}`;
    },
  },
  {
    id: 'snowbaby', name: 'Snow Baby', color: '#2e9e55', accent: '#d62839', accentName: 'Hat', hit: standHit(40, 80),
    draw: (c, a) => `${SHADOW(18)}${snowballAt(0, -15, 15, SNOW)}${snowballAt(0, -38, 11, SNOW)}${snowballAt(0, -56, 9, SNOW)}
<circle cx="-3" cy="-58" r="1.4" fill="${COAL}"/><circle cx="3" cy="-58" r="1.4" fill="${COAL}"/><path d="M0 -55L9 -53.4L0 -52Z" fill="#f08a24"/>
<path d="M-9 -48Q0 -44 9 -48V-44Q0 -40 -9 -44Z" fill="${c}"/><path d="M4 -45L9 -44L8 -34L4 -35Z" fill="${c}"/>
<path d="M-9 -61Q-9 -72 0 -72Q9 -72 9 -61Z" fill="${a}"/><rect x="-10" y="-63" width="20" height="4" rx="1.5" fill="${shade(a, -0.15)}"/>${pompom(0, -74, 4, '#f4f6fa')}
${[-36, -30].map((y) => `<circle cy="${y}" r="1.4" fill="${COAL}"/>`).join('')}`,
  },
  {
    id: 'snowshovel', name: 'Snow Shovel', color: '#d62839', accent: '#a0673f', accentName: 'Handle', hit: standHit(64, 92),
    draw: (c, a) => `${SHADOW(32)}<path d="M-4 -18L14 -84" stroke="${a}" stroke-width="4.4" stroke-linecap="round"/><path d="M6 -86L22 -82" stroke="${a}" stroke-width="4.4" stroke-linecap="round"/>
<path d="M-18 -28L6 -32L10 -6L-14 -2Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8" stroke-linejoin="round"/><path d="M-12 -26L-9 -6M-3 -28L0 -5" stroke="${shade(c, -0.2)}" stroke-width="1"/>
<path d="M-34 0Q-30 -16 -14 -14Q-2 -24 10 -12Q26 -14 32 0Z" fill="${SNOW}" stroke="#c4d4e2" stroke-width=".8"/>`,
  },
  {
    id: 'iceskates', name: 'Ice Skates', color: '#f4f6fa', accent: '#d62839', accentName: 'Laces', hit: standHit(54, 40),
    draw: (c, a) => {
      const skate = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0V-5M8 0V-5" stroke="#8a949e" stroke-width="2"/><path d="M-18 0H14Q19 0 19 -4" stroke="#b8c2cc" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M-16 -32H-4Q-3 -18 6 -15Q15 -13 15 -7V-5H-16Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8" stroke-linejoin="round"/><rect x="-16" y="-7" width="31" height="3" fill="${shade(c, -0.15)}"/>
<path d="M-5 -29L-1 -25L-5 -21L-1 -17L-5 -13" stroke="${a}" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4 -32q4 -6 8 -2q-4 2 -8 2" stroke="${a}" stroke-width="1.2" fill="none"/></g>`;
      return `${SHADOW(28)}${skate(-8, -2)}${skate(8, 0)}`;
    },
  },
  {
    id: 'snowangel', name: 'Snow Angel', color: '#8fd6f5', hit: standHit(86, 26),
    draw: (c) => `<g transform="scale(1 .42)" fill="${c}" fill-opacity=".45" stroke="${shade(c, -0.2)}" stroke-width="1.4" stroke-opacity=".6">
<path d="M-6 -36Q-44 -66 -42 -28Q-30 -30 -6 -26Z M6 -36Q44 -66 42 -28Q30 -30 6 -26Z"/><path d="M-24 0L-6 -42H6L24 0Q0 6 -24 0Z"/><circle cy="-52" r="10"/></g>`,
  },
];

// ---------- catalog ----------

export const BACKYARD_ITEMS = [
  ...HATS.map((it) => ({ ...it, cat: 'snowhats', hit: HAT_HIT })),
  ...SCARVES.map((it) => ({ hit: SCARF_HIT, ...it, cat: 'snowscarves' })),
  ...NOSES.map((it) => ({ ...it, cat: 'snownoses', hit: NOSE_HIT })),
  ...EYES.map((it) => ({ ...it, cat: 'snoweyes', hit: EYES_HIT })),
  ...ARMS.map((it) => ({ hit: ARMS_HIT, ...it, cat: 'snowarms' })),
  ...BUTTONS.map((it) => ({ ...it, cat: 'snowbuttons', hit: BUTTONS_HIT })),
  ...SNOW_PLAY.map((it) => ({ ...it, cat: 'snowplay' })),
];
