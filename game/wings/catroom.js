// What stands in this scene's side sections, either side of its original artwork in the middle one. Each side is
// drawn in its own section's coordinates: x 0–400 across, y 0–620 down, the floor meeting the wall at y 470.
import { tone } from '../items.js';

const SISAL = '#d9bf8c';
const shadow = (cx, rx) => `<ellipse cx="${cx}" cy="474" rx="${rx}" ry="4" fill="#000" opacity=".22"/>`;
const HEART = 'M0 3.6C-4.8 .2 -7.4 -2.2 -7.4 -4.8C-7.4 -7.1 -5.6 -8.6 -3.7 -8.6C-2.2 -8.6 -.8 -7.8 0 -6.6C.8 -7.8 2.2 -8.6 3.7 -8.6C5.6 -8.6 7.4 -7.1 7.4 -4.8C7.4 -2.2 4.8 .2 0 3.6Z';

/** The cat tree's paint: the color itself, its carpet, side and edge tones. */
const paints = (wood) => ({ wood, carpet: tone(wood, 1.14), side: tone(wood, 0.82), dark: tone(wood, 0.62) });

/** A carpeted platform like the cat tree's, from x0 to x1 with its top at y. */
const platform = ({ carpet, side }, x0, x1, y) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="10" rx="4" fill="${carpet}" stroke="${side}" stroke-width="1"/>
<rect x="${x0 + 3}" y="${y + 7}" width="${x1 - x0 - 6}" height="3" rx="1.5" fill="${side}"/><path d="M${x0 + 6} ${y + 2.6}H${x1 - 6}" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>`;

/** A sisal-wrapped post centred on x, from `top` down to `bottom`. */
const sisalPost = (x, top, bottom, w = 18) => `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${bottom - top}" fill="${SISAL}"/>
<path d="${Array.from({ length: Math.floor((bottom - top) / 5) }, (_, i) => `M${x - w / 2} ${top + 4 + i * 5}l${w} -3`).join('')}" stroke="#b39760" stroke-width="1.1"/>
<rect x="${x + w / 2 - 4}" y="${top}" width="4" height="${bottom - top}" fill="#000" opacity=".12"/>`;

const pawPrint = (x, y, deg) =>
  `<g transform="translate(${x} ${y}) rotate(${deg})" fill="#fff"><ellipse cy="3" rx="5" ry="4.2"/><circle cx="-5.4" cy="-3" r="2"/><circle cx="-1.9" cy="-5.8" r="2"/><circle cx="1.9" cy="-5.8" r="2"/><circle cx="5.4" cy="-3" r="2"/></g>`;

const pompom = (x, y, c) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>${[0, 1, 2, 3, 4, 5]
  .map((i) => `<circle cx="${Math.round((x + 6 * Math.cos((i * Math.PI) / 3)) * 10) / 10}" cy="${Math.round((y + 6 * Math.sin((i * Math.PI) / 3)) * 10) / 10}" r="2.6" fill="${c}"/>`)
  .join('')}<circle cx="${x - 2}" cy="${y - 2}" r="2.2" fill="#fff" opacity=".45"/>`;

// Left: carpeted wall shelves stepping up toward the cat tree, a round cat bed under them and a sisal scratching post.

const SHELVES = [[40, 136, 392], [150, 246, 308], [260, 356, 224]];

function left(wood) {
  const p = paints(wood);
  const shelves = SHELVES.map(([x0, x1, y]) => `<path d="M${x0 + 12} ${y + 10}v14l12 -14Z M${x1 - 12} ${y + 10}v14l-12 -14Z" fill="${p.side}" stroke="${p.dark}" stroke-width=".8"/>${platform(p, x0, x1, y)}`).join('');
  const paws = [[150, 380, 14], [138, 346, -10], [258, 296, 14], [248, 262, -10]].map(([x, y, d]) => pawPrint(x, y, d)).join('');
  const dangle = `<g class="dangle"><path d="M272 233V276" stroke="#f4efe6" stroke-width="1.2"/>${pompom(272, 283, '#8fd6f5')}</g>`;
  // A donut bed: a fleece cushion in a plush rim, a toy mouse tucked in.
  const bed = `${shadow(104, 56)}<ellipse cx="104" cy="458" rx="54" ry="15" fill="${p.carpet}" stroke="${p.side}" stroke-width="1"/>
<ellipse cx="104" cy="454" rx="42" ry="8.4" fill="${p.side}"/><ellipse cx="104" cy="456" rx="36" ry="5.4" fill="#f4efe6"/>
<path d="M54 462Q104 478 154 462" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M128 454q8 -1 10 -6" stroke="#8a8f96" stroke-width="1" fill="none"/><ellipse cx="122" cy="454" rx="7" ry="4" fill="#b9bec5"/><circle cx="117" cy="451" r="2" fill="#ff8fb8"/><circle cx="116" cy="454" r=".9" fill="#2b2522"/>`;
  // A scratching post on a carpeted base, a small perch on top.
  const post = `${shadow(316, 44)}${sisalPost(316, 352, 460)}<rect x="274" y="456" width="84" height="16" rx="4" fill="${p.carpet}" stroke="${p.side}" stroke-width="1"/>
<rect x="277" y="467" width="78" height="4" rx="2" fill="${p.side}"/>${platform(p, 288, 344, 344)}`;
  return `<g id="art-catroom-left"><g opacity=".16">${paws}</g>${shelves}${dangle}${bed}${post}</g>`;
}

// Right: a hook rack with the cat's Christmas sweater, leash and feather wand, a raised feeder on a mat, and a
// painted console under a portrait of the cat in a Santa hat.

function right(wood) {
  const p = paints(wood);
  const sweater = `<path d="M88 254L84 264H92Z" fill="none" stroke="#c0c6ce" stroke-width="1.2"/><path d="M74 266H102L114 280L106 286L102 282V304H74V282L70 286L62 280Z" fill="#d62839" stroke="#8e1a26" stroke-width="1"/>
<path d="M74 280H102M74 292H102" stroke="#f4f6fa" stroke-width="3" stroke-dasharray="3 2"/><path d="M82 266Q88 272 94 266" fill="#f4f6fa"/><rect x="74" y="300" width="28" height="4" fill="#f4f6fa"/>`;
  const leash = `<path d="M120 256Q104 288 118 300Q130 306 128 284Q126 270 120 256" stroke="#ff6fa8" stroke-width="3" fill="none"/>
<circle cx="122" cy="316" r="9" fill="none" stroke="#ff6fa8" stroke-width="3"/><path d="M120 258L122 307" stroke="#ff6fa8" stroke-width="3"/><circle cx="122" cy="327" r="3.4" fill="#e8c14e" stroke="#a8841c" stroke-width=".6"/>`;
  const wand = `<path d="M152 256L164 336" stroke="#c06a35" stroke-width="2.4" stroke-linecap="round"/><path d="M152 256q-3 -4 0 -6q3 2 0 6" stroke="#2b2522" stroke-width="1" fill="none"/>
<path d="M164 336q-8 10 -6 22q6 -10 6 -22Z" fill="#c77dff"/><path d="M164 336q6 10 2 24q-6 -10 -2 -24Z" fill="#3ddc84"/><path d="M164 336q0 12 4 18q2 -10 -4 -18Z" fill="#ffc93c"/>`;
  const rack = `<rect x="70" y="244" width="100" height="10" rx="2" fill="${p.wood}" stroke="${p.dark}" stroke-width="1"/><rect x="70" y="244" width="100" height="2" rx="1" fill="#fff" opacity=".3"/>
${[88, 120, 152].map((x) => `<circle cx="${x}" cy="254" r="3" fill="${p.carpet}" stroke="${p.dark}" stroke-width=".8"/>`).join('')}${sweater}${leash}${wand}`;
  const bowl = (x, fill) => `<path d="M${x - 16} 424H${x + 16}L${x + 12} 434H${x - 12}Z" fill="#c0c6ce" stroke="#7a848e" stroke-width=".8"/><ellipse cx="${x}" cy="424" rx="16" ry="3.4" fill="#e1e6ea" stroke="#7a848e" stroke-width=".8"/>
<ellipse cx="${x}" cy="424.4" rx="12" ry="2.2" fill="${fill}"/><path d="M${x - 10} 428H${x - 2}" stroke="#fff" stroke-width="1.2" opacity=".6"/>`;
  const fish = `<path d="M84 452Q95 444 106 452Q95 460 84 452Z M106 452L113 447V457Z" fill="none" stroke="${p.dark}" stroke-width="1.2"/><circle cx="90" cy="451" r="1.2" fill="${p.dark}"/>`;
  const feeder = `${shadow(95, 64)}<rect x="32" y="466" width="128" height="8" rx="4" fill="#ff8fb8"/><path d="M40 470H152" stroke="#fff" stroke-width="1.4" stroke-dasharray="2 4" opacity=".7"/>
<rect x="46" y="438" width="98" height="30" rx="2" fill="${p.wood}" stroke="${p.dark}" stroke-width="1"/>${fish}
<rect x="40" y="430" width="110" height="10" rx="3" fill="${p.carpet}" stroke="${p.side}" stroke-width="1"/>${bowl(70, '#8a5a36')}${bowl(120, '#8fd6f5')}`;
  // The cat's portrait: an orange tabby in a Santa hat, in an oval frame.
  const portrait = `<ellipse cx="276" cy="236" rx="36" ry="44" fill="${p.wood}" stroke="${p.dark}" stroke-width="1"/><ellipse cx="276" cy="236" rx="29" ry="37" fill="#f4e6d8" stroke="${p.dark}" stroke-width="1"/>
<path d="M261 241L258 220L270 232Z M291 241L294 220L282 232Z" fill="#f0a04b" stroke="#b86a2a" stroke-width=".8"/><circle cx="276" cy="248" r="17" fill="#f0a04b" stroke="#b86a2a" stroke-width=".8"/>
<path d="M270 236l2 5M276 234v6M282 236l-2 5" stroke="#b86a2a" stroke-width="1.6" stroke-linecap="round"/><path d="M266 250q3 3 6 0M280 250q3 3 6 0" stroke="#4a2c3a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<path d="M274 255h4l-2 2.4Z" fill="#ff8fb8"/><ellipse cx="276" cy="260" rx="7" ry="4" fill="#fff3e2"/><circle cx="266" cy="256" r="2.4" fill="#ff5d8f" opacity=".3"/><circle cx="286" cy="256" r="2.4" fill="#ff5d8f" opacity=".3"/>
<path d="M262 234Q268 210 284 206Q296 208 298 222L290 232Z" fill="#d62839"/><rect x="260" y="230" width="32" height="7" rx="3.5" fill="#f4f6fa"/><circle cx="298" cy="224" r="4" fill="#f4f6fa"/>
<path d="${HEART}" transform="translate(276 189) scale(1.2)" fill="#ff6fa8" stroke="#fff" stroke-width=".8"/>`;
  const door = (x) => `<rect x="${x}" y="384" width="76" height="68" rx="2" fill="${p.wood}" stroke="${p.dark}" stroke-width="1"/><rect x="${x + 7}" y="391" width="62" height="54" rx="2" fill="none" stroke="${p.dark}" stroke-width=".9"/>`;
  const leg = (x) => `<path d="M${x} 456L${x + 1.5} 470H${x + 8.5}L${x + 10} 456Z" fill="${p.side}" stroke="${p.dark}" stroke-width=".8"/>`;
  const console = `${shadow(275, 90)}${leg(196)}${leg(344)}<rect x="192" y="376" width="166" height="82" rx="3" fill="${p.wood}" stroke="${p.dark}" stroke-width="1"/>
${door(196)}${door(278)}<rect x="350" y="380" width="6" height="76" fill="#000" opacity=".08"/>
<path d="${HEART}" transform="translate(264 420) scale(.6)" fill="#e8c14e" stroke="#a8841c" stroke-width=".8"/><path d="${HEART}" transform="translate(286 420) scale(.6)" fill="#e8c14e" stroke="#a8841c" stroke-width=".8"/>
<rect x="186" y="370" width="178" height="9" rx="3" fill="${p.carpet}" stroke="${p.side}" stroke-width="1"/><rect x="189" y="370" width="172" height="2" rx="1" fill="#fff" opacity=".35"/>`;
  return `<g id="art-catroom-right">${rack}${portrait}${feeder}${console}</g>`;
}

export default {
  /** Artwork for the left and right sections; `color` is the scene's furniture color, where it has one. */
  left,
  right,
  /** Where things stand on that furniture, in the same section coordinates: { x: [x0, x1], y: [y0, y1] }. */
  surfaces: {
    left: SHELVES.map(([x0, x1, y]) => ({ x: [x0 + 14, x1 - 14], y: [y, y] })),
    right: [{ x: [202, 348], y: [370, 370] }],
  },
};
