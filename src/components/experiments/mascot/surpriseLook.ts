import { accessoriesIn } from './composeLook';
import { type Accessory, type AccessorySlot, MASCOT_SKINS } from './lookCatalog';
import type { MascotLook } from './mascot';

const pick = <T>(from: readonly T[]): T => from[Math.floor(Math.random() * from.length)];

const pickIn = <Slot extends AccessorySlot>(slot: Slot) =>
	pick(Object.keys(accessoriesIn(slot))) as Accessory<Slot>;

const chance = (of: number) => Math.random() < of;

/** A random look, never the skin it has now, and never so much on that it hides GAIA. */
export function surpriseLook(now: MascotLook): MascotLook {
	const skins = Object.keys(MASCOT_SKINS).filter((skin) => skin !== now.skin);
	const look: MascotLook = {
		skin: pick(skins) as MascotLook['skin'],
		eye_style: now.eye_style,
		eye_colour: now.eye_colour,
	};
	// One thing on its head: a gag covers the same places a hat and glasses do.
	if (chance(0.25)) return { ...look, gag: pickIn('gag') };
	if (chance(0.6)) look.headwear = pickIn('headwear');
	if (chance(0.4)) look.eyewear = pickIn('eyewear');
	if (chance(0.3)) look.companion = pickIn('companion');
	return look;
}
