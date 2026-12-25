// Saved games: each one lives in localStorage under its own key, holding the game state plus its name
// and when it was last played.

const PREFIX = 'deck-the-halls:game:';
const LEGACY_KEY = 'deck-the-tree:v1'; // the single save from before there was a start menu

function parse(json) {
  try {
    const data = JSON.parse(json);
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null; // corrupt save
  }
}

export const newGameId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const readGame = (id) => parse(localStorage.getItem(PREFIX + id));
export const writeGame = (id, data) => localStorage.setItem(PREFIX + id, JSON.stringify(data));
export const deleteGame = (id) => localStorage.removeItem(PREFIX + id);

/** Every readable saved game as { id, data }, most recently played first. */
export function listGames() {
  const games = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key.startsWith(PREFIX)) continue;
    const data = parse(localStorage.getItem(key));
    if (data) games.push({ id: key.slice(PREFIX.length), data });
  }
  return games.sort((a, b) => (b.data.played ?? 0) - (a.data.played ?? 0));
}

// Carry the old single save over as the first saved game.
const legacy = localStorage.getItem(LEGACY_KEY);
if (legacy !== null) {
  const data = parse(legacy);
  if (data) writeGame(newGameId(), { ...data, name: 'My House', played: 0 });
  localStorage.removeItem(LEGACY_KEY);
}

const ADJECTIVES = ['Jolly', 'Merry', 'Twinkly', 'Snowy', 'Frosty', 'Cozy', 'Sparkly', 'Glittery', 'Sleepy', 'Giggly', 'Toasty', 'Starry', 'Jingly', 'Fuzzy', 'Happy', 'Shiny'];
const CRITTERS = ['Penguin', 'Reindeer', 'Snowman', 'Elf', 'Gingerbread', 'Polar Bear', 'Candy Cane', 'Mitten', 'Owl', 'Puppy', 'Kitten', 'Moose', 'Snowflake', 'Cocoa', 'Sugarplum', 'Bunny'];
const PLACES = ['House', 'Cottage', 'Cabin', 'Lodge', 'Castle', 'Igloo', 'Hideout', 'Palace', 'Workshop', 'Chalet'];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

/** A silly festive name such as "Frosty Penguin Cabin", avoiding the given names where it can. */
export function randomName(avoid = []) {
  let name;
  for (let tries = 0; tries < 20; tries++) {
    name = `${pick(ADJECTIVES)} ${pick(CRITTERS)} ${pick(PLACES)}`;
    if (!avoid.includes(name)) break;
  }
  return name;
}
