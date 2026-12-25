// The house cat: trots after you from room to room, purrs out hearts when petted and, in the kitchen, eats
// the treats and dinners you give it. It draws in its own scene layer, in front of the decorations standing
// on the floor; its food bowl lives on the kitchen floor.
import { SCENES, VIEW_W } from './scene.js';

export const CAT_NAME = 'Kitty';

const FLOOR_Y = 588; // where the cat's paws meet the floor
const MARGIN = 44; // how close the cat strolls to a room's edges
const WALK = 110; // scene units per second
const RUN = 330;
const FAR = VIEW_W; // following you from further than this outside the view, the cat slips in just out of sight
const SIZE = 1.3; // the artwork is drawn small; the cat stands this much bigger in the room
const MUZZLE = 28; // how far ahead of its paws the cat's lowered head reaches, in artwork units
const REACH = MUZZLE * SIZE;
const STROKE_MS = 150; // fastest a stroke purrs out another heart
const BOWL = { x: SCENES.find((s) => s.id === 'kitchen').x + 330, y: 600 };
const MEAL = {
  treat: { ms: 1500, hearts: 3 },
  food: { ms: 3600, hearts: 6 },
};

const FUR = '#f2a65a';
const EDGE = '#b8652a';
const STRIPE = '#d47f36';
const FAR_FUR = '#dc8c47';
const CREAM = '#fff3e2';
const PINK = '#f4a3b4';
const INK = '#2d2620';

const r1 = (n) => Math.round(n * 10) / 10;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const rand = (lo, hi) => lo + Math.random() * (hi - lo);

// ---------- artwork (facing right, origin on the floor between the paws) ----------

function head(x, y, happy) {
  const eyes = happy
    ? `<path d="M-8.5 0Q-6 -3.6 -3.5 0M3.5 0Q6 -3.6 8.5 0" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="-9.6" cy="4.6" rx="2.8" ry="1.6" fill="${PINK}" opacity=".85"/><ellipse cx="9.6" cy="4.6" rx="2.8" ry="1.6" fill="${PINK}" opacity=".85"/>`
    : `<g class="cat-eyes"><ellipse cx="-6" cy="-1" rx="2.5" ry="3.3" fill="${INK}"/><ellipse cx="6" cy="-1" rx="2.5" ry="3.3" fill="${INK}"/>
<circle cx="-5.1" cy="-2.3" r=".95" fill="#fff"/><circle cx="6.9" cy="-2.3" r=".95" fill="#fff"/></g>`;
  return `<g transform="translate(${x} ${y})"><g class="cat-head">
<path d="M-13.5 -4L-12 -21L-1.5 -11.5ZM13.5 -4L12 -21L1.5 -11.5Z" fill="${FUR}" stroke="${EDGE}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-10.8 -8L-10.2 -17L-4.6 -12ZM10.8 -8L10.2 -17L4.6 -12Z" fill="${PINK}"/>
<ellipse rx="15" ry="13" fill="${FUR}" stroke="${EDGE}" stroke-width="1.2"/>
<path d="M-3 -12.2L-2 -7.5M0 -12.8V-7.5M3 -12.2L2 -7.5" stroke="${STRIPE}" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cy="5.2" rx="8" ry="5.6" fill="${CREAM}"/>${eyes}
<path d="M-1.9 2.2H1.9L0 4.3Z" fill="${PINK}"/><path d="M0 4.3Q-1.5 6.8 -3.4 5.7M0 4.3Q1.5 6.8 3.4 5.7" fill="none" stroke="${INK}" stroke-width=".9" stroke-linecap="round"/>
<path d="M-8 4.4H-18.5M-8 6.4L-17.5 9M8 4.4H18.5M8 6.4L17.5 9" stroke="#fff" stroke-width=".8" opacity=".85"/>
</g></g>`;
}

const tail = (x, y, d) => `<g transform="translate(${x} ${y})"><g class="cat-tail">
<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="7.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${FUR}" stroke-width="5" stroke-linecap="round"/></g></g>`;

/** A leg hanging from its hip; `cls` picks its stride phase. */
const leg = (x, top, len, cls, fill) => `<g transform="translate(${x} ${top})"><g class="cat-leg ${cls}">
<rect x="-3.2" width="6.4" height="${len}" rx="3.2" fill="${fill}" stroke="${EDGE}" stroke-width="1"/><ellipse cx="1" cy="${len - 1.8}" rx="3.8" ry="2" fill="${fill === FUR ? CREAM : '#ead8c0'}"/></g></g>`;

function standing(eating) {
  return `<ellipse rx="28" ry="3.6" fill="#000" opacity=".22"/>
${tail(-21, -27, 'M0 0C-10 -2 -17 -12 -13 -27')}
${leg(-13, -17, 17, 'leg-b', FAR_FUR)}${leg(17, -17, 17, 'leg-a', FAR_FUR)}
<g class="cat-body"><ellipse cy="-25" rx="24" ry="11.5" fill="${FUR}" stroke="${EDGE}" stroke-width="1.2"/>
<path d="M-14 -35Q-12 -30 -14 -25M-6 -36.4Q-4 -31 -6 -26M2 -36.4Q4 -31 2 -26" fill="none" stroke="${STRIPE}" stroke-width="2.2" stroke-linecap="round"/>
<ellipse cx="5" cy="-17.5" rx="13" ry="3.6" fill="${CREAM}"/></g>
${leg(-19, -18, 18, 'leg-a', FUR)}${leg(11, -18, 18, 'leg-b', FUR)}
${eating ? head(MUZZLE, -17, true) : head(24, -38, false)}`;
}

function sitting(happy) {
  return `<ellipse rx="23" ry="3.6" fill="#000" opacity=".22"/>
${tail(-14, -4, 'M0 0C-12 1 -20 -6 -18 -18')}
<g class="cat-body"><ellipse cx="-7" cy="-11" rx="14" ry="11" fill="${FUR}" stroke="${EDGE}" stroke-width="1.2"/>
<path d="M-12 -7Q-16 -27 -2 -38Q12 -40 13 -24Q14 -10 10 0H-6Z" fill="${FUR}" stroke="${EDGE}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-15 -15Q-11 -12.5 -10 -7.5M-10 -20Q-6 -17 -5 -12" fill="none" stroke="${STRIPE}" stroke-width="2.2" stroke-linecap="round"/>
<path d="M3 -34Q10 -30 9 -18Q8 -10 6 -4Q1 -14 3 -34Z" fill="${CREAM}"/></g>
<ellipse cx="-16" cy="-2.4" rx="7" ry="2.8" fill="${FUR}" stroke="${EDGE}" stroke-width="1"/>
${leg(2, -17, 17, '', FUR)}${leg(9.5, -17, 17, '', FUR)}
${head(3, -44, happy)}`;
}

const POSES = {
  sit: sitting(false),
  pet: sitting(true),
  walk: standing(false),
  run: standing(false),
  eat: standing(true),
};
// Gives taps and strokes a generous target around the whole cat.
const HIT = '<ellipse cx="4" cy="-30" rx="38" ry="34" fill="transparent"/>';

const KIBBLE = [[-12, -15], [-7, -15.5], [-2, -15.5], [3, -15.5], [8, -15.5], [12, -15], [-9, -18], [-4, -19], [1, -19.5], [6, -19], [10, -17.5], [-6, -21.5], [-1, -22.5], [4, -22]];
const KIBBLE_COLORS = ['#a8692e', '#c98a4a', '#8a5424'];
const HALF = 6; // kibble left after the first mouthfuls

function bowlArt(kibble) {
  const bits = KIBBLE.slice(0, kibble).map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${KIBBLE_COLORS[i % 3]}"/>`).join('');
  return `<ellipse cy="1" rx="24" ry="3.6" fill="#000" opacity=".22"/>
<ellipse cy="-14" rx="20" ry="5" fill="#e8495a" stroke="#8f1d2c" stroke-width="1.2"/><ellipse cy="-14" rx="16" ry="3.2" fill="#5a1a22"/>${bits}
<path d="M-20 -14Q0 -4 20 -14L16 -1Q0 2 -16 -1Z" fill="#d62839" stroke="#8f1d2c" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-17.5 -12.6Q0 -5 17.5 -12.6" fill="none" stroke="#ff8a96" stroke-width="1.2" stroke-linecap="round"/>
<g fill="#fff" opacity=".85"><ellipse cy="-3.2" rx="2.4" ry="2"/><circle cx="-2.7" cy="-6.2" r="1"/><circle cy="-7.1" r="1"/><circle cx="2.7" cy="-6.2" r="1"/></g>`;
}

const TREAT_ART = `<path d="M-8 -3.5Q-2 -9 4 -3.5L8.5 -7V0L4 -3.5Q-2 2 -8 -3.5Z" fill="#e7a24e" stroke="#a8692e" stroke-width=".9" stroke-linejoin="round"/><circle cx="-4.5" cy="-4.2" r=".9" fill="#5a3518"/>`;
const HEART = 'M0 3.6C-4.8 .2 -7.4 -2.2 -7.4 -4.8C-7.4 -7.1 -5.6 -8.6 -3.7 -8.6C-2.2 -8.6 -.8 -7.8 0 -6.6C.8 -7.8 2.2 -8.6 3.7 -8.6C5.6 -8.6 7.4 -7.1 7.4 -4.8C7.4 -2.2 4.8 .2 0 3.6Z';

// ---------- behavior ----------

/**
 * Put the cat in `layer`. It keeps to the part of the room in view (`[x0, x1]` passed to `enter`, `follow` and
 * `look`). `onHeart` runs once for every heart it gives you; `onAte(kind)` when it finishes a treat or a bowl of food.
 */
export function createCat(layer, { onHeart, onAte }) {
  layer.innerHTML = `<g class="cat"></g><g class="cat-bowl" transform="translate(${BOWL.x} ${BOWL.y}) scale(1.2)"></g><g class="cat-treats"></g><g class="cat-fx"></g>`;
  const [el, bowlEl, treatsEl, fxEl] = layer.children;
  const cat = {
    view: [0, VIEW_W], // the stretch of the room on screen
    x: 0,
    dir: 1,
    mode: 'sit', // sit | pet | walk | run | eat
    target: 0,
    task: null, // { kind, x, el?, ready } — a treat or the bowl the cat is heading for or eating
  };
  let kibble = 0;
  let drawn = '';
  let raf = 0;
  let last = 0;
  let restTimer = 0;
  let mealTimer = 0;
  let biteTimer = 0;
  let heartTimers = [];
  let lastHeart = 0;

  const setBowl = (n) => {
    kibble = n;
    bowlEl.innerHTML = bowlArt(n);
  };
  setBowl(0);

  function draw() {
    const key = `${cat.mode}${cat.dir}`;
    if (key !== drawn) {
      drawn = key;
      el.setAttribute('class', `cat ${cat.mode}`);
      el.innerHTML = POSES[cat.mode] + HIT;
    }
    el.setAttribute('transform', `translate(${r1(cat.x)} ${FLOOR_Y}) scale(${cat.dir * SIZE} ${SIZE})`);
  }

  function settle(mode, ms = rand(5000, 11000)) {
    cat.mode = mode;
    draw();
    clearTimeout(restTimer);
    restTimer = setTimeout(wander, ms);
  }

  function wander() {
    const [x0, x1] = cat.view;
    if (cat.mode !== 'sit' && cat.mode !== 'pet') return;
    if (cat.mode === 'pet') return settle('sit');
    go(rand(x0 + MARGIN, x1 - MARGIN), WALK);
  }

  /** Run into view from whichever side the cat is on, slipping in just out of sight when it is far away. */
  function chase() {
    const [x0, x1] = cat.view;
    const fromLeft = cat.x < (x0 + x1) / 2;
    if (cat.x < x0 - FAR || cat.x > x1 + FAR) {
      stop();
      cat.x = fromLeft ? x0 - 60 : x1 + 60;
    }
    go(fromLeft ? x0 + rand(90, 170) : x1 - rand(90, 170), RUN);
  }

  function step(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const dx = cat.target - cat.x;
    const move = (cat.mode === 'run' ? RUN : WALK) * dt;
    if (Math.abs(dx) > move) {
      cat.x += Math.sign(dx) * move;
      draw();
      raf = requestAnimationFrame(step);
      return;
    }
    cat.x = cat.target;
    raf = 0;
    arrive();
  }

  function go(x, speed) {
    clearTimeout(restTimer);
    cat.target = x;
    if (Math.abs(x - cat.x) < 1) return arrive();
    cat.dir = Math.sign(x - cat.x);
    cat.mode = speed === RUN ? 'run' : 'walk';
    draw();
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function arrive() {
    const t = cat.task;
    if (!t) return settle('sit');
    cat.dir = Math.sign(t.x - cat.x) || cat.dir;
    cat.mode = 'sit';
    draw();
    clearTimeout(mealTimer);
    mealTimer = setTimeout(() => eat(t), Math.max(0, t.ready - performance.now()));
  }

  function eat(t) {
    cat.mode = 'eat';
    draw();
    const { ms, hearts } = MEAL[t.kind];
    if (t.kind === 'food') biteTimer = setTimeout(() => setBowl(Math.min(kibble, HALF)), ms / 2);
    mealTimer = setTimeout(() => {
      cat.task = null;
      if (t.kind === 'food') setBowl(0);
      else t.el.remove();
      onAte(t.kind);
      settle('pet', 2200);
      heartTimers = Array.from({ length: hearts }, (_, i) => setTimeout(heart, i * 160));
    }, ms);
  }

  /** Head for something to eat in the room. */
  function seek(t, speed) {
    cat.task = t;
    const dir = Math.sign(t.x - cat.x) || cat.dir;
    go(t.x - dir * REACH, speed);
  }

  /** Abandon a meal: dropped treats are tidied away, food stays in the bowl for later. */
  function dropTask() {
    clearTimeout(mealTimer);
    clearTimeout(biteTimer);
    cat.task?.el?.remove();
    cat.task = null;
  }

  function heart() {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'heart-fx');
    g.setAttribute('transform', `translate(${r1(cat.x + cat.dir * 4 + rand(-16, 16))} ${FLOOR_Y - 84})`);
    g.innerHTML = `<path d="${HEART}" fill="#ff5d8f" stroke="#fff" stroke-width="1" style="--dx:${r1(rand(-16, 16))}px"/>`;
    fxEl.append(g);
    setTimeout(() => g.remove(), 1400);
    onHeart();
  }

  return {
    /** A game opened with `view` on screen: the cat is sitting somewhere in it, next to an empty bowl. */
    enter(view) {
      dropTask();
      heartTimers.forEach(clearTimeout); // a meal's hearts belong to the game it was eaten in
      stop();
      setBowl(0);
      cat.view = view;
      cat.x = rand(view[0] + 120, view[1] - 120);
      cat.dir = Math.random() < 0.5 ? 1 : -1;
      settle('sit');
    },
    /** You moved to another room, now showing `view`: the cat runs after you. */
    follow(sceneId, view) {
      dropTask();
      cat.view = view;
      // Back in the kitchen with dinner left in the bowl? Finish it first.
      if (sceneId === 'kitchen' && kibble) return seek({ kind: 'food', x: BOWL.x, ready: 0 }, RUN);
      chase();
    },
    /** The view moved within the room (another section, or the phone turned): the cat comes along if it's left behind. */
    look(view) {
      cat.view = view;
      if (!cat.task && (cat.x < view[0] + MARGIN || cat.x > view[1] - MARGIN)) chase();
    },

    /** You tapped the room: the cat comes over, unless it's busy eating. */
    comeTo(x) {
      if (cat.task) return;
      const [x0, x1] = cat.view;
      go(clamp(x, x0 + MARGIN, x1 - MARGIN), WALK);
    },

    /** A tap or stroke: the cat stops for a cuddle and purrs out a heart. */
    pet() {
      const now = performance.now();
      if (now - lastHeart < STROKE_MS) return;
      lastHeart = now;
      if (!cat.task) {
        stop();
        settle('pet', 1400);
      }
      heart();
    },

    /** Toss a treat in front of the cat. Returns false while it is still eating. */
    giveTreat() {
      if (cat.task) return false;
      const [x0, x1] = cat.view;
      const lo = x0 + MARGIN + REACH;
      const hi = x1 - MARGIN - REACH;
      let x = cat.x + cat.dir * 70;
      if (x < lo || x > hi) x = cat.x - cat.dir * 70;
      x = clamp(x, lo, hi);
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('transform', `translate(${r1(x)} ${FLOOR_Y + 6}) scale(1.3)`);
      g.innerHTML = `<g class="treat-drop">${TREAT_ART}</g>`;
      treatsEl.append(g);
      seek({ kind: 'treat', x, el: g, ready: performance.now() + 550 }, WALK);
      return true;
    },

    /** Fill the bowl (if it's empty) and call the cat over. Returns false while it is still eating. */
    serveFood() {
      if (cat.task) return false;
      if (!kibble) setBowl(KIBBLE.length);
      seek({ kind: 'food', x: BOWL.x, ready: performance.now() + 300 }, WALK);
      return true;
    },
  };
}
