// The house cat: trots after you from room to room, purrs out hearts when petted and, in the kitchen, eats
// the treats and dinners you give it. In the cat room it climbs its tree, sits in the window, pounces on the
// yarn you toss, hops up on the vanity to be groomed and, put to bed with the night light, curls up asleep in
// the cradle on top of its tree. It draws in its own scene layer, in front of the decorations standing on the
// floor; its food bowl lives on the kitchen floor. How it looks is in catlook.js.
import { catPoses } from './catlook.js';
import { CAT_PERCHES, SCENES, VIEW_W } from './scene.js';

const FLOOR_Y = 588; // where the cat's paws meet the floor
const MARGIN = 44; // how close the cat strolls to a room's edges
const WALK = 110; // scene units per second
const RUN = 330;
const FAR = VIEW_W; // following you from further than this outside the view, the cat slips in just out of sight
const SIZE = 1.3; // the artwork is drawn small; the cat stands this much bigger in the room
const MUZZLE = 28; // how far ahead of its paws the cat's lowered head reaches, in artwork units
const REACH = MUZZLE * SIZE;
const STROKE_MS = 150; // fastest a stroke purrs out another heart
const HOP_PAUSE = 260; // ms the cat gathers itself between hops up the cat tree
const LAUNCH = 56; // how far from below a perch the cat jumps up to it
const ROOM = Object.fromEntries(SCENES.map((s) => [s.id, s.x]));
const ROOM_W = Object.fromEntries(SCENES.map((s) => [s.id, s.w]));
const PERCHES = Object.entries(CAT_PERCHES).map(([id, p]) => ({ id, ...p, room: SCENES.findLast((s) => p.x >= s.x).id }));
const PERCH = Object.fromEntries(PERCHES.map((p) => [p.id, p]));
const BOWL = { x: SCENES.find((s) => s.id === 'kitchen').mid + 330, y: 600 };
const MEAL = {
  treat: { ms: 1500, hearts: 3 },
  food: { ms: 3600, hearts: 6 },
};
const YARN = { bats: 3, hearts: 4, r: 9 }; // pounces before the cat is done with the yarn, the hearts it gives you then, the ball's radius
const YARN_COLORS = ['#ff6fa8', '#2e9e55', '#d62839', '#2f6fdc', '#e8b931', '#8e4bc4'];
const BED = 'top'; // the perch the cat sleeps on: the cradle on top of the cat tree
const ZZZ_MS = 1500; // how often a "z" floats up from the sleeping cat

const r1 = (n) => Math.round(n * 10) / 10;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const rand = (lo, hi) => lo + Math.random() * (hi - lo);
const svgEl = (tag) => document.createElementNS('http://www.w3.org/2000/svg', tag);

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

/** A ball of yarn resting on the floor, its loose end trailing; rolls about its centre. */
function yarnArt(c) {
  const { r } = YARN;
  return `<ellipse cy="1" rx="${r + 2}" ry="2.4" fill="#000" opacity=".22"/><g class="yarn-spin"><circle cy="${-r}" r="${r}" fill="${c}" stroke="#00000033" stroke-width=".8"/>
<path d="M-7 -14Q0 -6 7 -15M-8.4 -8Q0 -2 8.4 -9M-4 -17.4Q2 -10 3.4 -.6M3 -17.6Q-3 -10 -4.6 -1" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.1"/>
<path d="M${r - 1} -4Q${r + 8} 0 ${r + 14} -1" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round"/></g>`;
}

// ---------- behavior ----------

/**
 * Put the cat in `layer`, looking like `look`. `onHeart` runs once for every heart it gives you; `onAte(kind)`
 * when it finishes a treat or a bowl of food; `onPlayed` when it is done chasing the yarn; `onWake` when something
 * wakes it from its sleep.
 */
export function createCat(layer, { look, onHeart, onAte, onPlayed, onWake }) {
  layer.innerHTML = `<g class="cat"></g><g class="cat-bowl" transform="translate(${BOWL.x} ${BOWL.y}) scale(1.2)"></g><g class="cat-treats"></g><g class="cat-toys"></g><g class="cat-fx"></g>`;
  const [el, bowlEl, treatsEl, toysEl, fxEl] = layer.children;
  const cat = {
    room: '',
    view: [0, VIEW_W], // the stretch of its room on screen
    x: 0,
    y: FLOOR_Y,
    perch: null, // the perch it is sitting on, off the floor
    dir: 1,
    mode: 'sit', // sit | pet | walk | run | eat | leap | crouch | sleep
    target: 0,
    task: null, // { kind, x, el?, ready } — a treat or the bowl the cat is heading for or eating; { kind: 'yarn', bats } while playing
  };
  let poses = catPoses(look);
  let kibble = 0;
  let drawn = '';
  let raf = 0;
  let last = 0;
  let flight = null; // { x, y, perch } where the leap in the air lands
  let then = null; // what to do on arriving where the cat is walking
  let restTimer = 0;
  let planTimer = 0; // a pause between steps: hops up the tree, stalking the yarn
  let mealTimer = 0;
  let biteTimer = 0;
  let heartTimers = [];
  let lastHeart = 0;
  let yarn = null; // { el, spin, x, angle, raf } the ball of yarn on the floor
  let bedtime = false; // put to bed: on its way there or curled up asleep
  let zzzTimer = 0;

  const setBowl = (n) => {
    kibble = n;
    bowlEl.innerHTML = bowlArt(n);
  };
  setBowl(0);

  function draw() {
    if (cat.mode !== drawn) {
      drawn = cat.mode;
      el.setAttribute('class', `cat ${cat.mode}`);
      el.innerHTML = poses[cat.mode] + HIT;
    }
    el.setAttribute('transform', `translate(${r1(cat.x)} ${r1(cat.y)}) scale(${cat.dir * SIZE} ${SIZE})`);
  }

  // In its own room the cat keeps to the part on screen (`cat.view`, [x0, x1]); elsewhere it has the whole room.
  const roomSpan = (room = cat.room) =>
    room === cat.room ? [cat.view[0] + MARGIN, cat.view[1] - MARGIN] : [ROOM[room] + MARGIN, ROOM[room] + ROOM_W[room] - MARGIN];
  const inRoom = (x, pad = 0, room = cat.room) => {
    const [lo, hi] = roomSpan(room);
    return clamp(x, lo + pad, hi - pad);
  };

  function settle(mode, ms = rand(5000, 11000)) {
    cat.mode = mode;
    draw();
    clearTimeout(restTimer);
    restTimer = setTimeout(wander, ms);
  }

  function wander() {
    if (cat.mode === 'pet') return settle('sit');
    if (cat.mode !== 'sit' || cat.task) return;
    const x = rand(...roomSpan());
    if (cat.perch) return Math.random() < 0.4 ? settle('sit') : hopDown(x, () => go(x, WALK));
    // In a room with somewhere to sit up high, the cat often climbs up there.
    const perches = PERCHES.filter((p) => p.room === cat.room);
    if (perches.length && Math.random() < 0.4) return climb(perches[Math.floor(Math.random() * perches.length)].id);
    go(x, WALK);
  }

  /** Run into view from whichever side the cat is on, slipping in just out of sight when it is far away. */
  function chase() {
    const [x0, x1] = cat.view;
    const fromLeft = cat.x < (x0 + x1) / 2;
    if (cat.x < x0 - FAR || cat.x > x1 + FAR) Object.assign(cat, { x: fromLeft ? x0 - 60 : x1 + 60, y: FLOOR_Y, perch: null });
    const x = fromLeft ? x0 + rand(90, 170) : x1 - rand(90, 170);
    hopDown(x, () => go(x, RUN));
  }

  /** Stop moving; a leap in the air lands at once. */
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (!flight) return;
    Object.assign(cat, flight);
    flight = null;
  }

  /** Clear what the cat was about to do next. */
  function interrupt() {
    stop();
    clearTimeout(restTimer);
    clearTimeout(planTimer);
    then = null;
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

  /** Walk (or run) along the floor to x, then do `next` (or sit down). */
  function go(x, speed, next = null) {
    if (flight) stop();
    clearTimeout(restTimer);
    clearTimeout(planTimer);
    then = next;
    cat.target = x;
    if (Math.abs(x - cat.x) < 1) {
      cancelAnimationFrame(raf);
      raf = 0;
      return arrive();
    }
    cat.dir = Math.sign(x - cat.x);
    cat.mode = speed === RUN ? 'run' : 'walk';
    draw();
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
  }

  function arrive() {
    const next = then;
    then = null;
    if (next) return next();
    settle('sit');
  }

  /** Jump through the air to (x, y), landing on `perch` (or the floor), then do `next`. */
  function leap(x, y, perch, next, lift = 0) {
    interrupt();
    const x0 = cat.x;
    const y0 = cat.y;
    const dy = y - y0;
    cat.dir = Math.sign(x - x0) || cat.dir;
    cat.mode = 'leap';
    draw();
    const ms = 360 + Math.min(320, Math.abs(dy) * 0.8);
    const arc = lift || (dy < 0 ? 40 : 16);
    flight = { x, y, perch };
    const t0 = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      const k = dy < 0 ? 1 - (1 - t) ** 2 : t * t; // springs up fast, drops down slow-then-fast
      cat.x = x0 + (x - x0) * t;
      cat.y = y0 + dy * k - arc * 4 * t * (1 - t);
      draw();
      if (t < 1) {
        raf = requestAnimationFrame(frame);
        return;
      }
      stop(); // lands
      next();
    };
    raf = requestAnimationFrame(frame);
  }

  /** Jump down off a perch to the floor beside it (towards x), then do `next`; on the floor already, just do it. */
  function hopDown(toward, next) {
    stop();
    if (!cat.perch) return next();
    const side = Math.sign(toward - cat.x) || cat.dir;
    leap(inRoom(cat.x + side * 60, 0, PERCH[cat.perch].room), FLOOR_Y, null, next);
  }

  /** Hop from perch to perch along `ids`, then do `next` there. */
  function hops(ids, next) {
    const p = PERCH[ids[0]];
    leap(p.x, p.y, p.id, () => {
      if (ids.length === 1) return next();
      cat.mode = 'sit';
      draw();
      planTimer = setTimeout(() => hops(ids.slice(1), next), HOP_PAUSE);
    });
  }

  /** The perches leading up to `id`, from the one reached from the floor. */
  function chainTo(id) {
    const chain = [];
    for (let p = id; p; p = PERCH[p].from) chain.unshift(p);
    return chain;
  }

  /** Make its way up (or down) to perch `id`, then do `next` (or sit down). */
  function climb(id, next = () => settle('sit')) {
    stop();
    if (cat.perch === id) return next();
    const chain = chainTo(id);
    const at = chain.indexOf(cat.perch);
    if (at >= 0) return hops(chain.slice(at + 1), next);
    // Higher up the same tree: just drop down to it.
    if (cat.perch && chainTo(cat.perch).includes(id)) return hops([id], next);
    const first = PERCH[chain[0]];
    hopDown(first.x, () => {
      const side = Math.sign(cat.x - first.x) || -cat.dir;
      go(inRoom(first.x + side * LAUNCH), WALK, () => hops(chain, next));
    });
  }

  // ---------- sleep ----------

  /** Curl up where it is and doze, little "z"s floating up, until something wakes it. */
  function curlUp() {
    cat.mode = 'sleep';
    draw();
    clearInterval(zzzTimer);
    zzz();
    zzzTimer = setInterval(zzz, ZZZ_MS);
  }

  /** Out of bed (no-op when it isn't): returns whether it was put to bed. */
  function rouse() {
    if (!bedtime) return false;
    bedtime = false;
    clearInterval(zzzTimer);
    onWake();
    return true;
  }

  /** Woken where it is: a happy stretch and some hearts. */
  function wakeUp() {
    if (!rouse()) return false;
    interrupt();
    settle('pet', 2000);
    showHearts(2);
    return true;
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
      showHearts(hearts);
    }, ms);
  }

  /** Head for something to eat in the room. */
  function seek(t, speed) {
    cat.task = t;
    hopDown(t.x, () => {
      const dir = Math.sign(t.x - cat.x) || cat.dir;
      go(t.x - dir * REACH, speed, () => {
        cat.dir = Math.sign(t.x - cat.x) || cat.dir;
        cat.mode = 'sit';
        draw();
        clearTimeout(mealTimer);
        mealTimer = setTimeout(() => eat(t), Math.max(0, t.ready - performance.now()));
      });
    });
  }

  /** Abandon a meal or a game: dropped treats are tidied away, food stays in the bowl for later. */
  function dropTask() {
    clearTimeout(mealTimer);
    clearTimeout(biteTimer);
    clearTimeout(planTimer);
    cat.task?.el?.remove();
    cat.task = null;
  }

  function dropYarn() {
    if (!yarn) return;
    cancelAnimationFrame(yarn.raf);
    yarn.el.remove();
    yarn = null;
  }

  // ---------- yarn ----------

  function placeYarn() {
    yarn.el.setAttribute('transform', `translate(${r1(yarn.x)} ${FLOOR_Y + 2})`);
    yarn.spin.setAttribute('transform', `rotate(${r1(yarn.angle)} 0 ${-YARN.r})`);
  }

  /** Roll the yarn along the floor to x, slowing as it goes, then do `next`. */
  function rollYarn(x, next) {
    const from = yarn.x;
    const a0 = yarn.angle;
    const ms = 300 + Math.abs(x - from) * 3;
    const t0 = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      yarn.x = from + (x - from) * (1 - (1 - t) ** 2);
      yarn.angle = a0 + ((yarn.x - from) / YARN.r) * (180 / Math.PI);
      placeYarn();
      if (t < 1) yarn.raf = requestAnimationFrame(frame);
      else {
        yarn.raf = 0;
        next();
      }
    };
    yarn.raf = requestAnimationFrame(frame);
  }

  /** Creep up on the yarn, crouch, wiggle, and pounce. */
  function stalk() {
    const reach = REACH * 2.2;
    const crouch = () => {
      cat.dir = Math.sign(yarn.x - cat.x) || cat.dir;
      cat.mode = 'crouch';
      draw();
      planTimer = setTimeout(pounce, rand(500, 950));
    };
    if (Math.abs(yarn.x - cat.x) <= reach) return crouch();
    go(yarn.x - Math.sign(yarn.x - cat.x) * reach, RUN, crouch);
  }

  function pounce() {
    // Paws land on the yarn; already that close, it just springs forward a little.
    const x = cat.dir > 0 ? Math.max(cat.x + 8, yarn.x - REACH * 0.7) : Math.min(cat.x - 8, yarn.x + REACH * 0.7);
    leap(x, FLOOR_Y, null, () => {
      heart();
      const t = cat.task;
      if (!--t.bats) {
        cat.task = null;
        settle('pet', 2400);
        showHearts(YARN.hearts);
        onPlayed();
        return;
      }
      cat.mode = 'sit';
      draw();
      // Batted away: it rolls off, onwards or back the other way if a wall is near.
      let x = yarn.x + cat.dir * rand(70, 150);
      if (x !== inRoom(x, 20)) x = yarn.x - cat.dir * rand(70, 150);
      rollYarn(inRoom(x, 20), stalk);
    }, 24);
  }

  // ---------- hearts ----------

  function heart() {
    const g = svgEl('g');
    g.setAttribute('class', 'heart-fx');
    g.setAttribute('transform', `translate(${r1(cat.x + cat.dir * 4 + rand(-16, 16))} ${r1(cat.y - 84)})`);
    g.innerHTML = `<path d="${HEART}" fill="#ff5d8f" stroke="#fff" stroke-width="1" style="--dx:${r1(rand(-16, 16))}px"/>`;
    fxEl.append(g);
    setTimeout(() => g.remove(), 1400);
    onHeart();
  }

  const showHearts = (n) => (heartTimers = Array.from({ length: n }, (_, i) => setTimeout(heart, i * 160)));

  function zzz() {
    const g = svgEl('g');
    g.setAttribute('class', 'zzz-fx');
    g.setAttribute('transform', `translate(${r1(cat.x + cat.dir * 26)} ${r1(cat.y - 40)}) scale(${r1(rand(0.75, 1.1))})`);
    const z = 'M-5 -6H5L-5 6H5';
    g.innerHTML = `<g style="--dx:${r1(cat.dir * rand(8, 24))}px"><path d="${z}" stroke="#3d4b7a" stroke-width="4.6"/><path d="${z}" stroke="#eef3ff" stroke-width="2.4"/></g>`;
    fxEl.append(g);
    setTimeout(() => g.remove(), 2700);
  }

  return {
    /**
     * A game opened in `sceneId` with `view` ([x0, x1]) on screen: the cat is sitting somewhere on the floor, next
     * to an empty bowl, or, `asleep`, curled up in its bed.
     */
    enter(sceneId, view, asleep = false) {
      interrupt();
      dropTask();
      dropYarn();
      heartTimers.forEach(clearTimeout); // a meal's hearts belong to the game it was eaten in
      clearInterval(zzzTimer);
      setBowl(0);
      cat.room = sceneId;
      cat.view = view;
      bedtime = asleep && PERCH[BED].room === sceneId;
      if (bedtime) {
        Object.assign(cat, { x: PERCH[BED].x, y: PERCH[BED].y, perch: BED, dir: 1 });
        return curlUp();
      }
      cat.x = rand(view[0] + 120, view[1] - 120);
      cat.y = FLOOR_Y;
      cat.perch = null;
      cat.dir = Math.random() < 0.5 ? 1 : -1;
      settle('sit');
    },
    /** You moved to another room, now showing `view`: the cat runs after you. */
    follow(sceneId, view) {
      rouse();
      interrupt();
      dropTask();
      dropYarn();
      cat.room = sceneId;
      cat.view = view;
      // Back in the kitchen with dinner left in the bowl? Finish it first.
      if (sceneId === 'kitchen' && kibble) return seek({ kind: 'food', x: BOWL.x, ready: 0 }, RUN);
      chase();
    },
    /** The view moved within the room (another section, or the phone turned): the cat comes along if it's left behind. */
    look(view) {
      cat.view = view;
      if (bedtime || cat.task || (cat.x >= view[0] + MARGIN && cat.x <= view[1] - MARGIN)) return;
      interrupt();
      chase();
    },

    /** You tapped the room at (x, y): the cat comes over, or up onto the perch you tapped, unless it's busy or in bed. */
    comeTo(x, y) {
      if (cat.task || bedtime) return;
      const perch = PERCHES.find((p) => p.room === cat.room && x >= p.hit[0] && x <= p.hit[2] && y >= p.hit[1] && y <= p.hit[3]);
      if (perch) return climb(perch.id);
      const to = inRoom(x);
      hopDown(to, () => go(to, WALK));
    },

    /** Off to the grooming vanity, unless it's busy. */
    groom() {
      rouse();
      if (!cat.task && PERCH.vanity.room === cat.room) climb('vanity');
    },

    /** Bedtime: off up to its bed to curl up asleep, leaving whatever it was doing. */
    sleep() {
      interrupt();
      dropTask();
      dropYarn();
      bedtime = true;
      climb(BED, curlUp);
    },

    /** Wake it from its sleep (or on its way to bed) for a stretch and a cuddle. */
    wake: wakeUp,

    /** A tap or stroke: the cat stops for a cuddle and purrs out a heart. */
    pet() {
      const now = performance.now();
      if (now - lastHeart < STROKE_MS) return;
      lastHeart = now;
      if (wakeUp()) return;
      if (!cat.task) {
        interrupt();
        settle('pet', 1400);
      }
      heart();
    },

    /** Toss a treat in front of the cat. Returns false while it is still eating. */
    giveTreat() {
      if (cat.task) return false;
      const lo = cat.view[0] + MARGIN + REACH;
      const hi = cat.view[1] - MARGIN - REACH;
      let x = cat.x + cat.dir * 70;
      if (x < lo || x > hi) x = cat.x - cat.dir * 70;
      x = clamp(x, lo, hi);
      const g = svgEl('g');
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

    /** Toss a fresh ball of yarn across the floor for the cat to chase. Returns false while it is eating. */
    tossYarn() {
      if (cat.task && cat.task.kind !== 'yarn') return false;
      rouse();
      interrupt();
      dropTask();
      dropYarn();
      let x = cat.x + cat.dir * rand(90, 150);
      if (x !== inRoom(x, 30)) x = cat.x - cat.dir * rand(90, 150);
      x = inRoom(x, 30);
      const g = svgEl('g');
      g.innerHTML = `<g class="treat-drop">${yarnArt(YARN_COLORS[Math.floor(Math.random() * YARN_COLORS.length)])}</g>`;
      toysEl.append(g);
      yarn = { el: g, spin: g.querySelector('.yarn-spin'), x, angle: 0, raf: 0 };
      placeYarn();
      cat.task = { kind: 'yarn', bats: YARN.bats };
      hopDown(x, () => {
        cat.dir = Math.sign(x - cat.x) || cat.dir;
        cat.mode = 'sit';
        draw();
        planTimer = setTimeout(stalk, 450); // watches it land first
      });
      return true;
    },

    /** Dress the cat in a new look. */
    setLook(next) {
      poses = catPoses(next);
      drawn = '';
      draw();
    },
  };
}
