// The full decoration catalog: holiday items plus the kitchen, dining room, photo corner, powder room, bedroom, closet, book nook,
// kids' room, wrapping room, study, cat room, kids' bath, front door and snowman yard collections.
import { BACKYARD_CATEGORIES, BACKYARD_ITEMS } from './backyard.js';
import { BEDROOM_CATEGORIES, BEDROOM_ITEMS } from './bedroom.js';
import { BOOKNOOK_CATEGORIES, BOOKNOOK_ITEMS } from './booknook.js';
import { CATROOM_CATEGORIES, CATROOM_ITEMS } from './catroom.js';
import { CLOSET_CATEGORIES, CLOSET_ITEMS } from './closet.js';
import { CRAFTROOM_CATEGORIES, CRAFTROOM_ITEMS } from './craftroom.js';
import { DINING_CATEGORIES, DINING_ITEMS } from './dining.js';
import { CATEGORIES as HOLIDAY_CATEGORIES, ITEMS as HOLIDAY_ITEMS } from './items.js';
import { KIDSBATH_CATEGORIES, KIDSBATH_ITEMS } from './kidsbath.js';
import { KIDSROOM_CATEGORIES, KIDSROOM_ITEMS } from './kidsroom.js';
import { KITCHEN_CATEGORIES, KITCHEN_ITEMS } from './kitchen.js';
import { PHOTO_CATEGORIES, PHOTO_ITEMS } from './photo.js';
import { PORCH_CATEGORIES, PORCH_ITEMS } from './porch.js';
import { POWDER_CATEGORIES, POWDER_ITEMS } from './powder.js';
import { STUDY_CATEGORIES, STUDY_ITEMS } from './study.js';

// Room-specific tabs come before the shared Christmas tabs (figurines onwards) in each room's tray.
const at = HOLIDAY_CATEGORIES.findIndex((c) => c.id === 'figures');
export const CATEGORIES = [...HOLIDAY_CATEGORIES.slice(0, at), ...KITCHEN_CATEGORIES, ...DINING_CATEGORIES, ...PHOTO_CATEGORIES, ...POWDER_CATEGORIES, ...BEDROOM_CATEGORIES, ...CLOSET_CATEGORIES, ...BOOKNOOK_CATEGORIES, ...KIDSROOM_CATEGORIES, ...CRAFTROOM_CATEGORIES, ...STUDY_CATEGORIES, ...CATROOM_CATEGORIES, ...KIDSBATH_CATEGORIES, ...PORCH_CATEGORIES, ...BACKYARD_CATEGORIES, ...HOLIDAY_CATEGORIES.slice(at)];
export const ITEMS = { ...HOLIDAY_ITEMS, ...Object.fromEntries([...KITCHEN_ITEMS, ...DINING_ITEMS, ...PHOTO_ITEMS, ...POWDER_ITEMS, ...BEDROOM_ITEMS, ...CLOSET_ITEMS, ...BOOKNOOK_ITEMS, ...KIDSROOM_ITEMS, ...CRAFTROOM_ITEMS, ...STUDY_ITEMS, ...CATROOM_ITEMS, ...KIDSBATH_ITEMS, ...PORCH_ITEMS, ...BACKYARD_ITEMS].map((it) => [it.id, it])) };
