// The full decoration catalog: holiday items plus the kitchen, dining room, photo corner, powder room, bedroom and book nook collections.
import { BEDROOM_CATEGORIES, BEDROOM_ITEMS } from './bedroom.js';
import { BOOKNOOK_CATEGORIES, BOOKNOOK_ITEMS } from './booknook.js';
import { DINING_CATEGORIES, DINING_ITEMS } from './dining.js';
import { CATEGORIES as HOLIDAY_CATEGORIES, ITEMS as HOLIDAY_ITEMS } from './items.js';
import { KITCHEN_CATEGORIES, KITCHEN_ITEMS } from './kitchen.js';
import { PHOTO_CATEGORIES, PHOTO_ITEMS } from './photo.js';
import { POWDER_CATEGORIES, POWDER_ITEMS } from './powder.js';

// Room-specific tabs come before the shared Christmas tabs (figurines onwards) in each room's tray.
const at = HOLIDAY_CATEGORIES.findIndex((c) => c.id === 'figures');
export const CATEGORIES = [...HOLIDAY_CATEGORIES.slice(0, at), ...KITCHEN_CATEGORIES, ...DINING_CATEGORIES, ...PHOTO_CATEGORIES, ...POWDER_CATEGORIES, ...BEDROOM_CATEGORIES, ...BOOKNOOK_CATEGORIES, ...HOLIDAY_CATEGORIES.slice(at)];
export const ITEMS = { ...HOLIDAY_ITEMS, ...Object.fromEntries([...KITCHEN_ITEMS, ...DINING_ITEMS, ...PHOTO_ITEMS, ...POWDER_ITEMS, ...BEDROOM_ITEMS, ...BOOKNOOK_ITEMS].map((it) => [it.id, it])) };
