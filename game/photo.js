// Photo corner decorations: backdrops and studio lights hang from the backdrop roll (origin: the roll's
// bottom centre); big props stand on the floor (origin: bottom centre); photo booth props are held up
// anywhere on a stick (origin: centre of the prop).
import { GOLD, MULTI, RAINBOW, berryCluster, bowShape, bulbs, shade, standHit, starPoints } from './items.js';

// Lights are pale, so their tray tiles (not the tab icon) show them over a dark backdrop.
const LIGHTS_BACKING = '<rect x="-138" y="0" width="276" height="250" fill="#24304f"/><rect x="-144" y="-10" width="288" height="11" rx="5" fill="#e9e4da"/>';

export const PHOTO_CATEGORIES = [
  { id: 'backdrops', scenes: ['photo'], slot: true, slotVerb: 'is ready for its close-up!', name: 'Backdrops', short: 'Backdrop', icon: 'starrybd', view: '-160 -14 320 452', tape: '#24407a' },
  { id: 'studiolights', scenes: ['photo'], slot: true, slotVerb: 'lights up the set!', name: 'Studio Lights', short: 'Lights', icon: 'bulbswags', iconView: '-122 -4 58 46', view: '-150 -16 300 250', previewArt: LIGHTS_BACKING, tape: '#e8b931' },
  { id: 'photoprops', scenes: ['photo'], name: 'Big Props', short: 'Props', icon: 'santachair', view: '-62 -124 124 130', tape: '#d62839' },
  { id: 'booth', scenes: ['photo'], name: 'Photo Booth Props', short: 'Booth', icon: 'santahat', view: '-40 -40 80 92', tape: '#8e4bc4' },
];

const r1 = (n) => Math.round(n * 10) / 10;
const edgeOf = (c) => shade(c, -0.35);
const colAt = (c, i) => (c === MULTI ? RAINBOW[i % RAINBOW.length] : c);
const SHADOW = (rx) => `<ellipse rx="${rx}" ry="3" fill="#000" opacity=".22"/>`;
const WOOD = '#8a5a36';

/** Deterministic scatter: [x, y, r] with r in 0..1. */
function scatter(n, seed, [x0, x1], [y0, y1]) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => [r1(x0 + (x1 - x0) * rnd()), r1(y0 + (y1 - y0) * rnd()), rnd()]);
}

/** Points along a hanging swag from (x0, y) to (x1, y) sagging `sag` at the middle. */
function swagPts(x0, x1, y, sag, n = 90) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [x0 + (x1 - x0) * t, y + 4 * sag * t * (1 - t)];
  });
}
const ptsPath = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');

// ---------- backdrops ----------

// Seamless paper: hangs from the roll to the floor line (y 398) and sweeps forward onto the floor.
const SHAPE = 'M-138 0H138V396Q138 420 152 430H-152Q-138 420 -138 396Z';
const SWEEP = 'M-138 396Q-138 420 -152 430H152Q138 420 138 396Z';
const BD_HIT = `<path d="${SHAPE}" fill="transparent"/>`;

/** Pattern ids carry their colors, so tray previews and the scene never share an id with different content. */
const patternId = (style, ...cols) => `bd-${style}-${cols.map((c) => c.replace(/[^\w]/g, '')).join('-')}`;

function backdrop(fill, body, pattern) {
  return `${pattern ? `<defs>${pattern.def}</defs>` : ''}<path d="${SHAPE}" fill="${fill}"/>${pattern ? `<path d="${SHAPE}" fill="url(#${pattern.id})"/>` : ''}
${body}
<path d="${SWEEP}" fill="#000" opacity=".12"/><path d="M-138 396Q-138 420 -152 430M138 396Q138 420 152 430" stroke="#000" stroke-opacity=".18" stroke-width="1.5" fill="none"/>
<rect x="-138" y="0" width="276" height="6" fill="#000" opacity=".18"/><path d="M-138 0V396M138 0V396" stroke="#000" stroke-opacity=".15" stroke-width="2"/>`;
}

function pine(x, base, h, col, snow = true) {
  const w = h * 0.5;
  const tier = (apex, bottom, hw) => `<path d="M${r1(x)} ${r1(apex)}L${r1(x + hw)} ${r1(bottom)}H${r1(x - hw)}Z" fill="${col}"/>`;
  const cap = snow ? `<path d="M${r1(x)} ${r1(base - h)}L${r1(x + w * 0.16)} ${r1(base - h * 0.82)}H${r1(x - w * 0.16)}Z" fill="#f4f6fa"/>` : '';
  return `<rect x="${r1(x - h * 0.04)}" y="${r1(base - h * 0.1)}" width="${r1(h * 0.08)}" height="${r1(h * 0.1)}" fill="#5a3a24"/>
${tier(base - h * 0.58, base - h * 0.08, w)}${tier(base - h * 0.8, base - h * 0.32, w * 0.72)}${tier(base - h, base - h * 0.56, w * 0.46)}${cap}`;
}

const SNOW_GROUND = 'M-138 330Q-80 304 -20 330Q50 296 138 322V396Q138 420 152 430H-152Q-138 420 -138 396Z';
const flakes = (n, seed, col, op = 0.8) =>
  `<g fill="${col}" opacity="${op}">${scatter(n, seed, [-130, 130], [12, 320]).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r1(0.8 + r * 1.6)}"/>`).join('')}</g>`;

const BACKDROPS = [
  {
    id: 'starrybd', name: 'Starry Night', color: '#1b2a52', accent: '#f6e7a8', accentName: 'Stars',
    draw: (c, a) => backdrop(c, `${scatter(46, 11, [-130, 130], [14, 300]).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r1(0.6 + r * 1.5)}" fill="${a}" opacity="${r1(0.5 + r * 0.5)}"/>`).join('')}
${[[-90, 60, 7], [-20, 120, 5], [60, 170, 6], [-70, 220, 4.5], [104, 250, 5]].map(([x, y, s]) => `<polygon transform="translate(${x} ${y})" points="${starPoints(s, s * 0.42)}" fill="${a}"/>`).join('')}
<circle cx="84" cy="74" r="24" fill="${a}"/><circle cx="96" cy="66" r="21" fill="${c}"/>
<path d="${SNOW_GROUND}" fill="#eef4fb"/><path d="M-138 362Q-60 340 10 360Q80 380 138 350V396Q138 420 152 430H-152Q-138 420 -138 396Z" fill="#fff"/>
${pine(-100, 340, 54, shade(c, -0.35))}${pine(-74, 334, 40, shade(c, -0.35))}${pine(100, 330, 60, shade(c, -0.35))}
${flakes(24, 5, '#fff', 0.7)}`),
  },
  {
    id: 'forestbd', name: 'Winter Forest', color: '#cfe6f2', accent: '#2e7d46', accentName: 'Trees',
    draw: (c, a) => backdrop(c, `<path d="M-138 210Q-60 180 0 204Q70 176 138 200V396H-138Z" fill="${shade(c, 0.35)}"/>
${[-120, -84, -50, -16, 18, 52, 88, 122].map((x, i) => pine(x, 288 - (i % 2) * 10, 70 + (i % 3) * 12, shade(a, 0.45))).join('')}
<path d="${SNOW_GROUND}" fill="#f4f6fa"/>
${[[-110, 360, 120], [-48, 344, 96], [40, 352, 110], [108, 366, 132]].map(([x, b, h]) => pine(x, b, h, a)).join('')}
<path d="M-138 384Q-40 368 40 384Q100 396 138 380V396Q138 420 152 430H-152Q-138 420 -138 396Z" fill="#fff"/>
${flakes(40, 17, '#fff', 0.9)}`),
  },
  {
    id: 'candybd', name: 'Candy Stripe', color: '#f4f6fa', accent: '#d62839', accentName: 'Stripes',
    draw: (c, a) => {
      const id = patternId('candy', c, a);
      return backdrop(c, `<path d="M-138 0H138V34Q120 46 101 34Q83 46 64 34Q46 46 27 34Q9 46 -10 34Q-28 46 -47 34Q-65 46 -84 34Q-102 46 -120 34Q-130 42 -138 34Z" fill="${shade(a, -0.15)}"/>
<path d="M-138 34Q-130 42 -120 34Q-102 46 -84 34Q-65 46 -47 34Q-28 46 -10 34Q9 46 27 34Q46 46 64 34Q83 46 101 34Q120 46 138 34" stroke="${GOLD}" stroke-width="2.4" fill="none"/>
<g transform="translate(0 30) scale(1.4)">${bowShape(GOLD)}</g>`, {
        id,
        def: `<pattern id="${id}" patternUnits="userSpaceOnUse" width="34" height="34" patternTransform="rotate(30)"><rect width="15" height="34" fill="${a}"/><rect x="16" width="2" height="34" fill="${a}" opacity=".35"/></pattern>`,
      });
    },
  },
  {
    id: 'bokehbd', name: 'Bokeh Lights', color: MULTI, accent: '#1e2433', accentName: 'Background', multi: true,
    draw: (c, a) => backdrop(a, `${scatter(30, 29, [-120, 120], [20, 380]).map(([x, y, r], i) => {
      const col = c === MULTI ? RAINBOW[i % RAINBOW.length] : c;
      const rad = r1(8 + r * 20);
      return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" opacity="${r1(0.14 + r * 0.22)}"/><circle cx="${x}" cy="${y}" r="${r1(rad * 0.7)}" fill="${col}" opacity=".18"/>`;
    }).join('')}
${scatter(50, 41, [-130, 130], [14, 390]).map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r1(0.8 + r * 1.4)}" fill="${c === MULTI ? RAINBOW[(i + 2) % RAINBOW.length] : '#fff'}" opacity=".8"/>`).join('')}`),
  },
  {
    id: 'velvetbd', name: 'Velvet Drapes', color: '#8f1d2c', accent: '#e8b931', accentName: 'Fringe',
    draw: (c, a) => {
      const folds = Array.from({ length: 12 }, (_, i) => {
        const x = -127 + i * 23;
        return `<path d="M${x} 40Q${x + 7} 220 ${x - 3} 396" stroke="${shade(c, -0.3)}" stroke-width="7" opacity=".55" fill="none"/><path d="M${x + 11} 40Q${x + 17} 220 ${x + 9} 396" stroke="${shade(c, 0.18)}" stroke-width="4" opacity=".5" fill="none"/>`;
      }).join('');
      const swags = [-138, -69, 0, 69].map((x) => `<path d="M${x} 0H${x + 69}V22Q${x + 34.5} 62 ${x} 22Z" fill="${shade(c, -0.08)}" stroke="${shade(c, -0.35)}" stroke-width="1"/>
<path d="M${x} 22Q${x + 34.5} 62 ${x + 69} 22" stroke="${a}" stroke-width="3" stroke-dasharray="1.4 2" fill="none"/><path d="M${x} 22Q${x + 34.5} 58 ${x + 69} 22" stroke="${a}" stroke-width="1.6" fill="none"/>`);
      return backdrop(c, `${folds}${swags.join('')}${[-138, -69, 0, 69, 138].map((x) => `<circle cx="${x}" cy="22" r="5" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M${x} 27v14" stroke="${a}" stroke-width="2.4"/>`).join('')}`);
    },
  },
  {
    id: 'glitterbd', name: 'Merry Glitter', color: '#e8b931', accent: '#fff4cc', accentName: 'Sparkle',
    draw: (c, a) => backdrop(c, `${scatter(120, 53, [-134, 134], [8, 424]).map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r1(0.6 + r * 1.3)}" fill="${i % 3 ? a : shade(c, -0.22)}" opacity="${r1(0.45 + r * 0.5)}"/>`).join('')}
${[[-96, 70, 9], [92, 96, 7], [-80, 300, 7], [104, 270, 10], [0, 54, 6]].map(([x, y, s]) => `<polygon transform="translate(${x} ${y})" points="${starPoints(s, s * 0.22, 4)}" fill="${a}"/>`).join('')}
<g font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" text-anchor="middle" fill="${a}" stroke="${shade(c, -0.45)}" stroke-width="1.6" paint-order="stroke">
<text y="168" font-size="46">Merry</text><text y="222" font-size="40">Christmas</text></g>`),
  },
];

// ---------- studio lights (hang along the top of the backdrop) ----------

const LIGHTS_HIT = '<rect x="-150" y="-12" width="300" height="60" fill="transparent"/>';
const wire = (d) => `<path d="${d}" stroke="#2b3a2e" stroke-width="1.2" fill="none" opacity=".8"/>`;

const LIGHTS = [
  {
    id: 'fairycurtain', name: 'Fairy Light Curtain', color: '#ffd98a', multi: true,
    draw: (c) =>
      Array.from({ length: 21 }, (_, i) => {
        const x = -130 + i * 13;
        const len = 120 + ((i * 53) % 7) * 20;
        const dots = Array.from({ length: Math.floor(len / 14) }, (_, k) => {
          const y = 10 + k * 14;
          const col = colAt(c, i + k);
          return `<circle cx="${x}" cy="${y}" r="4" fill="${col}" class="glow" style="animation-delay:-${(((i + k) * 0.37) % 1.8).toFixed(2)}s"/><circle cx="${x}" cy="${y}" r="1.5" fill="${c === MULTI ? col : '#fffbe8'}"/>`;
        }).join('');
        return `<path d="M${x} 0V${len}" stroke="#3b3b3b" stroke-width=".6" opacity=".5"/>${dots}`;
      }).join(''),
  },
  {
    id: 'bulbswags', name: 'Big Bulb Swags', color: MULTI, multi: true,
    draw: (c) =>
      [[-138, -46], [-46, 46], [46, 138]]
        .map(([x0, x1]) => {
          const pts = swagPts(x0, x1, 2, 26);
          return wire(ptsPath(pts)) + bulbs(pts, c, 13);
        })
        .join(''),
  },
  {
    id: 'starstring', name: 'Star String', color: '#e8b931', multi: true,
    draw: (c) =>
      [[-138, 0], [0, 138]]
        .map(([x0, x1], s) => {
          const pts = swagPts(x0, x1, 2, 34);
          return `${wire(ptsPath(pts))}${pts
            .filter((_, i) => i % 12 === 6)
            .map(([x, y], i) => {
              const col = colAt(c, i + s * 3);
              return `<circle cx="${r1(x)}" cy="${r1(y + 7)}" r="9" fill="${col}" class="glow" style="animation-delay:-${((i * 0.41) % 1.8).toFixed(2)}s"/><polygon transform="translate(${r1(x)} ${r1(y + 7)})" points="${starPoints(6, 2.6)}" fill="${col}" stroke="${shade(col, -0.3)}" stroke-width=".5"/>`;
            })
            .join('')}`;
        })
        .join(''),
  },
  {
    id: 'iciclelights', name: 'Icicle Lights', color: '#dff3ff', multi: true,
    draw: (c) =>
      `${wire('M-138 2H138')}${Array.from({ length: 28 }, (_, i) => {
        const x = -134 + i * 10;
        const n = 2 + ((i * 5) % 4);
        return `<path d="M${x} 2V${2 + n * 7}" stroke="#3b3b3b" stroke-width=".5" opacity=".5"/>${Array.from({ length: n }, (_, k) => {
          const col = colAt(c, i);
          return `<circle cx="${x}" cy="${8 + k * 7}" r="3.4" fill="${col}" class="glow" style="animation-delay:-${(((i + k) * 0.29) % 1.8).toFixed(2)}s"/><circle cx="${x}" cy="${8 + k * 7}" r="1.3" fill="#fff"/>`;
        }).join('')}`;
      }).join('')}`,
  },
];

// ---------- big props (stand on the floor) ----------

const MARQUEE_BULBS = [
  [-34, -54], [-27, -54], [-20, -54], [-20, -44], [-20, -34], [-20, -24], [-23, -11], [-31, -6], [-38, -12],
  ...Array.from({ length: 9 }, (_, i) => {
    const t = (i / 9) * Math.PI * 2;
    return [r1(Math.sin(t) * 10), r1(-30 - Math.cos(t) * 21)];
  }),
  [16, -54], [21.5, -43], [27, -32], [32.5, -43], [38, -54], [27, -23], [27, -14], [27, -6],
];

const PROPS = [
  {
    id: 'santachair', name: "Santa's Chair", color: '#b3202e', accent: GOLD, accentName: 'Frame', hit: standHit(84, 118),
    draw: (c, a) => `${SHADOW(40)}<rect x="-33" y="-28" width="6" height="28" rx="2" fill="${a}"/><rect x="27" y="-28" width="6" height="28" rx="2" fill="${a}"/>
<path d="M-32 -40V-96Q-32 -118 0 -120Q32 -118 32 -96V-40Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width="1"/>
<path d="M-25 -42V-94Q-25 -111 0 -112Q25 -111 25 -94V-42Z" fill="${c}"/>
${[[-12, -96], [12, -96], [0, -84], [-12, -72], [12, -72], [0, -60], [-12, -50], [12, -50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${shade(c, -0.35)}"/>`).join('')}
<path d="M-12 -96L0 -84L12 -96M-12 -72L0 -84L12 -72M-12 -72L0 -60L12 -72" stroke="${shade(c, -0.25)}" stroke-width=".8" fill="none"/>
<circle cy="-121" r="5" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".8"/><path d="M-12 -118Q-6 -126 0 -121Q6 -126 12 -118" stroke="${a}" stroke-width="2.4" fill="none"/>
<path d="M-38 -42H38Q41 -32 36 -28H-36Q-41 -32 -38 -42Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width=".8"/>
<rect x="-36" y="-29" width="72" height="6" rx="2" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>
${[-1, 1].map((s) => `<g transform="scale(${s} 1)"><path d="M-30 -66Q-46 -68 -44 -56Q-42 -48 -38 -42H-30Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".8"/>
<path d="M-31 -64Q-40 -64 -40 -57Q-39 -50 -35 -46H-30Z" fill="${c}"/><circle cx="-42" cy="-58" r="3" fill="${shade(a, 0.2)}"/></g>`).join('')}`,
  },
  {
    id: 'sleigh', name: 'Sleigh', color: '#d62839', accent: GOLD, accentName: 'Trim', hit: standHit(112, 70),
    draw: (c, a) => `${SHADOW(52)}<path d="M-52 0H40Q56 0 56 -14Q56 -24 46 -22" stroke="${a}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<path d="M-40 0V-12M-6 0V-12M28 0V-12" stroke="${a}" stroke-width="2.6"/>
<rect x="-12" y="-46" width="20" height="16" fill="#2e9e55"/><rect x="-4" y="-46" width="4" height="16" fill="${GOLD}"/><g transform="translate(-2 -46) scale(.4)">${bowShape(GOLD)}</g>
<path d="M-50 -12H34Q48 -12 52 -26Q56 -44 46 -48Q38 -50 38 -40Q38 -30 30 -28H-26Q-34 -28 -38 -40L-44 -62Q-48 -70 -54 -64Q-58 -58 -54 -46Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width="1"/>
<path d="M-42 -20Q-20 -26 4 -20Q20 -16 30 -22" stroke="${a}" stroke-width="1.8" fill="none"/><circle cx="44" cy="-40" r="3" fill="none" stroke="${a}" stroke-width="1.6"/>
<path d="M-48 -54Q-44 -40 -40 -32" stroke="${a}" stroke-width="1.6" fill="none"/><path d="M-50 -14H34" stroke="${shade(c, -0.3)}" stroke-width="1.4"/>`,
  },
  {
    id: 'rockinghorse', name: 'Rocking Horse', color: '#f4f6fa', accent: '#d62839', accentName: 'Saddle', hit: standHit(90, 72),
    draw: (c, a) => `${SHADOW(40)}<path d="M-44 -10Q0 8 44 -10" stroke="${WOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>
<g stroke="${shade(c, -0.15)}" stroke-width="5" stroke-linecap="round"><path d="M-16 -30L-24 -3M-8 -30L-12 0M12 -30L14 0M20 -30L28 -3"/></g>
<path d="M-24 -38Q-38 -38 -40 -20" stroke="#6b4226" stroke-width="4.5" fill="none" stroke-linecap="round"/>
<ellipse cy="-36" rx="25" ry="11" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M14 -42L22 -64Q25 -72 33 -71L43 -63Q46 -58 41 -56L31 -56L25 -36Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M22 -64Q16 -56 14 -42" stroke="#6b4226" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 -70l2 -6 3 5Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".6"/>
<circle cx="33" cy="-64" r="1.4" fill="#2b2522"/><path d="M40 -58L22 -48" stroke="${GOLD}" stroke-width="1.2"/>
${[[-12, -36], [-2, -32], [6, -39], [-18, -32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${shade(c, -0.12)}"/>`).join('')}
<path d="M-12 -46Q0 -50 12 -46L9 -34H-9Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/><path d="M0 -36V-22" stroke="${GOLD}" stroke-width="1"/><rect x="-2" y="-23" width="4" height="2" fill="${GOLD}"/>`,
  },
  {
    id: 'giantteddy', name: 'Giant Teddy', color: '#a0703f', accent: '#d62839', accentName: 'Bow', hit: standHit(56, 64),
    draw: (c, a) => {
      const light = shade(c, 0.35);
      return `${SHADOW(26)}<ellipse cy="-22" rx="18" ry="19" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><ellipse cy="-18" rx="10" ry="11" fill="${light}"/>
<ellipse cx="-20" cy="-30" rx="6" ry="10" transform="rotate(25 -20 -30)" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><ellipse cx="20" cy="-30" rx="6" ry="10" transform="rotate(-25 20 -30)" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<ellipse cx="-12" cy="-6" rx="8" ry="7" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><ellipse cx="12" cy="-6" rx="8" ry="7" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<ellipse cx="-12" cy="-5" rx="4.5" ry="4" fill="${light}"/><ellipse cx="12" cy="-5" rx="4.5" ry="4" fill="${light}"/>
<circle cx="-11" cy="-60" r="6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><circle cx="11" cy="-60" r="6" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<circle cx="-11" cy="-60" r="3" fill="${light}"/><circle cx="11" cy="-60" r="3" fill="${light}"/>
<circle cy="-48" r="14" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><ellipse cy="-43" rx="7" ry="5.5" fill="${light}"/>
<ellipse cy="-46" rx="2.6" ry="2" fill="#2b2522"/><path d="M0 -44V-41M-3 -40Q0 -38 3 -40" stroke="#2b2522" stroke-width=".9" fill="none"/>
<circle cx="-5" cy="-52" r="1.7" fill="#2b2522"/><circle cx="5" cy="-52" r="1.7" fill="#2b2522"/>
<g transform="translate(0 -34) scale(.55)">${bowShape(a)}</g>`;
    },
  },
  {
    id: 'giantcane', name: 'Giant Candy Cane', color: '#d62839', hit: standHit(40, 112),
    draw: (c) => {
      const d = 'M6 -4V-92Q6 -110 -10 -110Q-26 -110 -26 -94V-86';
      return `<ellipse cx="6" cy="-2" rx="18" ry="5" fill="#f4f6fa" stroke="#c9d6dc" stroke-width=".6"/>
<path d="${d}" stroke="${shade('#f4f6fa', -0.12)}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fbfcfe" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="${d}" stroke="${c}" stroke-width="11" fill="none" stroke-dasharray="7 8"/><path d="M2 -8V-92Q2 -106 -10 -106" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>
<g transform="translate(6 -78) scale(.6)">${bowShape('#2e9e55')}</g>`;
    },
  },
  {
    id: 'snowman', name: 'Snowman', color: '#d62839', accent: '#2b2522', accentName: 'Hat', hit: standHit(56, 106),
    draw: (c, a) => `${SHADOW(24)}<path d="M-14 -50L-34 -64M-30 -61l-6 -1M14 -50L34 -66M30 -63l5 -4" stroke="#6b4226" stroke-width="2" stroke-linecap="round"/>
<circle cy="-21" r="21" fill="#f7fafc" stroke="#c9d6dc" stroke-width="1"/><circle cy="-52" r="15" fill="#f7fafc" stroke="#c9d6dc" stroke-width="1"/><circle cy="-76" r="11" fill="#f7fafc" stroke="#c9d6dc" stroke-width="1"/>
${[-56, -48, -26, -16].map((y) => `<circle cy="${y}" r="1.8" fill="#2b2522"/>`).join('')}<circle cx="-4" cy="-79" r="1.5" fill="#2b2522"/><circle cx="4" cy="-79" r="1.5" fill="#2b2522"/>
<path d="M0 -76L11 -73L0 -72Z" fill="#f08a24"/><path d="M-4 -71Q0 -69 4 -71" stroke="#2b2522" stroke-width=".9" fill="none"/>
<path d="M-11 -66Q0 -60 11 -66V-61Q0 -55 -11 -61Z" fill="${c}"/><path d="M6 -62L10 -46L4 -46L2 -60Z" fill="${shade(c, -0.12)}"/>
<rect x="-14" y="-86" width="28" height="3.4" rx="1.5" fill="${a}"/><rect x="-9" y="-104" width="18" height="19" rx="1.5" fill="${a}"/><rect x="-9" y="-90" width="18" height="3.4" fill="${c}"/>${berryCluster(6, -90, '#b3202e', 1.3)}`,
  },
  {
    id: 'pottedtree', name: 'Potted Tree', color: MULTI, accent: '#d62839', accentName: 'Pot', multi: true, hit: standHit(50, 106),
    draw: (c, a) => `${SHADOW(16)}<path d="M-14 -18H14L11 0H-11Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".8"/><rect x="-16" y="-23" width="32" height="6" rx="1.5" fill="${shade(a, 0.15)}" stroke="${edgeOf(a)}" stroke-width=".6"/>
<rect x="-3" y="-30" width="6" height="8" fill="#5a3a24"/>
<path d="M0 -62L24 -28H-24Z M0 -80L19 -50H-19Z M0 -98L14 -70H-14Z" fill="#2e8b4a" stroke="#1f6e3a" stroke-width=".8"/>
<path d="M-18 -36Q0 -30 18 -40M-14 -56Q0 -50 13 -60M-9 -76Q0 -72 8 -79" stroke="${GOLD}" stroke-width="1.2" fill="none"/>
${[[-12, -34], [6, -33], [16, -38], [-6, -44], [10, -50], [-12, -54], [2, -58], [-6, -70], [7, -74], [0, -86]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${colAt(c, i)}" stroke="#000" stroke-opacity=".2" stroke-width=".4"/>`).join('')}
<polygon transform="translate(0 -100)" points="${starPoints(6.5, 2.8)}" fill="${GOLD}" stroke="${edgeOf(GOLD)}" stroke-width=".5"/>`,
  },
  {
    id: 'gifttower', name: 'Present Tower', color: '#2e9e55', accent: '#e8b931', accentName: 'Ribbons', hit: standHit(54, 90),
    draw: (c, a) => {
      const box = (w, y0, h, fill) => `<rect x="${-w / 2}" y="${y0}" width="${w}" height="${h}" fill="${fill}" stroke="${edgeOf(fill)}" stroke-width=".8"/>
<rect x="${-w / 2 - 2}" y="${y0 - 4}" width="${w + 4}" height="6" rx="1" fill="${shade(fill, -0.1)}" stroke="${edgeOf(fill)}" stroke-width=".6"/><rect x="-3" y="${y0 - 4}" width="6" height="${h + 4}" fill="${a}"/>`;
      return `${SHADOW(26)}${box(48, -30, 30, c)}${box(36, -56, 22, shade(c, 0.35))}${box(24, -76, 16, shade(c, -0.25))}<g transform="translate(0 -80) scale(.65)">${bowShape(a)}</g>`;
    },
  },
  {
    id: 'joymarquee', name: 'JOY Marquee', color: '#d62839', accent: '#fff3b0', accentName: 'Bulbs', hit: standHit(88, 62),
    draw: (c, a) => `${SHADOW(40)}<g stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M-34 -54H-20V-18Q-20 -6 -30 -6Q-38 -6 -40 -14"/><ellipse cy="-30" rx="10" ry="21"/><path d="M16 -54L27 -32L38 -54M27 -32V-6"/></g>
<g stroke="${shade(c, 0.25)}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"><path d="M-34 -56H-22M-22 -54V-18"/><path d="M-8 -40Q-8 -48 -2 -50"/></g>
${MARQUEE_BULBS.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${a}" class="glow" style="animation-delay:-${((i * 0.31) % 1.8).toFixed(2)}s"/><circle cx="${x}" cy="${y}" r="1.7" fill="${a}" stroke="${shade(a, -0.3)}" stroke-width=".4"/>`).join('')}`,
  },
];

// ---------- photo booth props (held on a stick) ----------

const STICK = (x, y, len = 40) => `<rect x="${x - 1.6}" y="${y}" width="3.2" height="${len}" rx="1.4" fill="#d1ab72" stroke="#8a6a3e" stroke-width=".5"/>`;
const boothHit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;

const BOOTH = [
  {
    id: 'santabeard', name: 'Santa Beard', color: '#f4f6fa', hit: boothHit(-30, -20, 60, 72),
    draw: (c) => `${STICK(0, 26)}<path d="M-22 -10Q-26 6 -16 18Q-10 28 0 30Q10 28 16 18Q26 6 22 -10Q16 -2 10 -4Q4 2 0 -2Q-4 2 -10 -4Q-16 -2 -22 -10Z" fill="${c}" stroke="${shade(c, -0.22)}" stroke-width="1"/>
<path d="M-12 8Q-10 16 -6 20M0 10V24M12 8Q10 16 6 20" stroke="${shade(c, -0.15)}" stroke-width="1" fill="none"/><ellipse cy="0" rx="5" ry="3" fill="#7a1f2b"/>
<path d="M0 -8Q-8 -16 -18 -10Q-22 -6 -26 -10Q-22 0 -12 -1Q-4 -2 0 -5Q4 -2 12 -1Q22 0 26 -10Q22 -6 18 -10Q8 -16 0 -8Z" fill="${shade(c, -0.04)}" stroke="${shade(c, -0.25)}" stroke-width="1"/>`,
  },
  {
    id: 'santahat', name: 'Santa Hat', color: '#d62839', accent: '#f4f6fa', accentName: 'Trim', hit: boothHit(-28, -32, 62, 84),
    draw: (c, a) => `${STICK(0, 10)}<path d="M-20 2Q-12 -20 6 -28Q20 -32 27 -14L20 2Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-8 -6Q2 -22 14 -24" stroke="${shade(c, 0.2)}" stroke-width="2" fill="none" opacity=".7"/>
<rect x="-24" y="-2" width="48" height="11" rx="5.5" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".8"/><circle cx="27" cy="-13" r="5.5" fill="${a}" stroke="${shade(a, -0.2)}" stroke-width=".8"/>`,
  },
  {
    id: 'antlers', name: 'Reindeer Antlers', color: '#8a5a36', accent: '#d62839', accentName: 'Headband', hit: boothHit(-34, -36, 68, 86),
    draw: (c, a) => `${STICK(0, 4, 44)}${[1, -1].map((s) => `<g transform="scale(${s} 1)" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-14 6Q-22 -12 -14 -30"/><path d="M-18 -10Q-28 -14 -30 -24"/><path d="M-16 -22Q-8 -26 -6 -34"/></g>
<ellipse cx="${s * -24}" cy="4" rx="6" ry="3.5" transform="rotate(${s * 25} ${s * -24} 4)" fill="${c}"/>`).join('')}
<path d="M-26 14Q0 -10 26 14" stroke="${a}" stroke-width="4.5" fill="none" stroke-linecap="round"/>${berryCluster(0, 2, '#b3202e', 1.6)}`,
  },
  {
    id: 'elfhat', name: 'Elf Hat', color: '#2e9e55', accent: '#d62839', accentName: 'Trim', hit: boothHit(-24, -42, 48, 92),
    draw: (c, a) => `${STICK(0, 8, 42)}<path d="M-18 2Q-6 -10 2 -36Q8 -10 18 2Z" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/>
<path d="M-20 -2L-15 8L-10 -2L-5 8L0 -2L5 8L10 -2L15 8L20 -2V-6H-20Z" fill="${a}" stroke="${edgeOf(a)}" stroke-width=".6"/>
<circle cx="2" cy="-38" r="3.5" fill="${GOLD}" stroke="${edgeOf(GOLD)}" stroke-width=".6"/><path d="M0.5 -37h3" stroke="${edgeOf(GOLD)}" stroke-width=".6"/>`,
  },
  {
    id: 'starglasses', name: 'Star Glasses', color: '#e8b931', hit: boothHit(-32, -16, 64, 62),
    draw: (c) => `${STICK(-14, 10, 36)}<path d="M-4 -2Q0 -6 4 -2" stroke="${edgeOf(c)}" stroke-width="2" fill="none"/>
${[-14, 14].map((x) => `<polygon transform="translate(${x} 0)" points="${starPoints(13, 6)}" fill="${c}" stroke="${edgeOf(c)}" stroke-width=".8"/><polygon transform="translate(${x} 0.6)" points="${starPoints(7.5, 3.6)}" fill="#2a2f3a" opacity=".85"/><circle cx="${x - 2}" cy="-2" r="1.2" fill="#fff" opacity=".7"/>`).join('')}`,
  },
  {
    id: 'hohobubble', name: 'Ho Ho Ho! Bubble', color: '#f4f6fa', accent: '#d62839', accentName: 'Text', hit: boothHit(-34, -24, 68, 76),
    draw: (c, a) => `${STICK(6, 13, 38)}<path d="M-14 8L-24 22L-2 12Z" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="1"/>
<ellipse cy="-4" rx="32" ry="18" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="1"/>
<text y="0" text-anchor="middle" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="700" font-size="11" fill="${a}">Ho Ho Ho!</text>`,
  },
  {
    id: 'photoframe', name: 'Photo Frame', color: '#f4f6fa', accent: '#d62839', accentName: 'Caption', hit: boothHit(-32, -36, 64, 106),
    draw: (c, a) => `${STICK(0, 30, 38)}<path d="M-30 -34H30V30H-30Z M-24 -28V14H24V-28Z" fill="${c}" fill-rule="evenodd" stroke="${shade(c, -0.25)}" stroke-width="1"/>
<text y="24" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="7" fill="${a}">Merry Christmas</text>
<g transform="translate(-24 -28)"><ellipse cx="-3" cy="2" rx="2.6" ry="5.5" transform="rotate(-50 -3 2)" fill="#2a7d3e"/><ellipse cx="4" cy="-2" rx="2.6" ry="5.5" transform="rotate(40 4 -2)" fill="#2a7d3e"/>${berryCluster(0, 0, '#b3202e', 1.6)}</g>`,
  },
  {
    id: 'nicesign', name: 'Nice List Sign', color: '#f4f6fa', accent: '#2e9e55', accentName: 'Letters', hit: boothHit(-32, -20, 64, 76),
    draw: (c, a) => `${STICK(0, 14, 40)}<rect x="-29" y="-17" width="58" height="32" rx="4" fill="${c}" stroke="${shade(c, -0.3)}" stroke-width="1"/>
<rect x="-25" y="-13" width="50" height="24" rx="2" fill="none" stroke="${GOLD}" stroke-width="1"/>
<g text-anchor="middle" font-family="'Trebuchet MS', Arial, sans-serif" font-weight="700" fill="${a}"><text y="1" font-size="13">NICE</text><text y="9.5" font-size="6" letter-spacing="1.5">LIST</text></g>
<polygon transform="translate(22 -11)" points="${starPoints(5, 2.2)}" fill="${GOLD}"/>`,
  },
];

// ---------- catalog ----------

export const PHOTO_ITEMS = [
  ...BACKDROPS.map((it) => ({ ...it, cat: 'backdrops', hit: BD_HIT })),
  ...LIGHTS.map((it) => ({ ...it, cat: 'studiolights', hit: LIGHTS_HIT })),
  ...PROPS.map((it) => ({ ...it, cat: 'photoprops' })),
  ...BOOTH.map((it) => ({ ...it, cat: 'booth' })),
];
