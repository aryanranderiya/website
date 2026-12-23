import type { Accessory, AccessorySlot, MascotSkin } from './lookCatalog';

/** How a GAIA is drawn. Its name only shows on a name badge. */
export type MascotLook = {
	name?: string;
	skin: MascotSkin;
	eye_style: 'smooth' | 'pixel';
	/** Unset, the eyes glow in the skin's own colour. */
	eye_colour?: EyeColour;
} & { [Slot in AccessorySlot]?: Accessory<Slot> };

export type EyeColour = 'white' | 'blue' | 'green' | 'amber' | 'red' | 'pink' | 'violet';

/** The places a GAIA can wear something, in the order the customiser lists them. */
export const ACCESSORY_SLOTS: readonly { slot: AccessorySlot; label: string }[] = [
	{ slot: 'gag', label: 'Silly' },
	{ slot: 'headwear', label: 'Hats' },
	{ slot: 'eyewear', label: 'Glasses' },
	{ slot: 'earwear', label: 'Ears' },
	{ slot: 'neckwear', label: 'Neck' },
	{ slot: 'companion', label: 'Extras' },
];

/** How its eyes can be drawn, as the customiser names them. */
export const EYE_STYLES: readonly {
	id: MascotLook['eye_style'];
	label: string;
}[] = [
	{ id: 'smooth', label: 'Normal' },
	{ id: 'pixel', label: 'Pixelated' },
];

/** What its eyes can glow in place of its skin's own colour: the outer rim, the light inside it and the glow around both. */
export const EYE_COLOURS: readonly {
	id: EyeColour;
	label: string;
	rim: string;
	light: string;
	glow: string;
}[] = [
	{
		id: 'white',
		label: 'White eyes',
		rim: '#e7eef8',
		light: '#f7f9fc',
		glow: '#dfe8f5',
	},
	{
		id: 'blue',
		label: 'Blue eyes',
		rim: '#4fcaff',
		light: '#c2edff',
		glow: '#14b8ff',
	},
	{
		id: 'green',
		label: 'Green eyes',
		rim: '#57e8a7',
		light: '#c5f7e1',
		glow: '#1fe08a',
	},
	{
		id: 'amber',
		label: 'Amber eyes',
		rim: '#ffc257',
		light: '#ffeac5',
		glow: '#ffae1f',
	},
	{
		id: 'red',
		label: 'Red eyes',
		rim: '#ff8377',
		light: '#ffd4d0',
		glow: '#ff5a4a',
	},
	{
		id: 'pink',
		label: 'Pink eyes',
		rim: '#ff7be2',
		light: '#ffd1f5',
		glow: '#ff4fd8',
	},
	{
		id: 'violet',
		label: 'Violet eyes',
		rim: '#b384ff',
		light: '#e5d4ff',
		glow: '#9a5bff',
	},
];

/** Every skin, in the groups the customiser folds them into. */
export const SKIN_GROUPS: readonly {
	label: string;
	skins: readonly MascotSkin[];
}[] = [
	{
		label: 'Colours',
		skins: [
			'gaia',
			'snow',
			'titanium',
			'graphite',
			'black-gold',
			'cherry',
			'burgundy',
			'coral',
			'sunshine',
			'lime',
			'sage',
			'mint',
			'emerald',
			'teal',
			'sky',
			'midnight',
			'ultraviolet',
			'violet',
			'lavender',
			'orchid',
			'rose',
			'bubblegum',
		],
	},
	{
		label: 'Space',
		skins: [
			'mercury',
			'venus',
			'earth',
			'mars',
			'jupiter',
			'saturn',
			'uranus',
			'neptune',
			'sun',
			'moon',
			'nebula',
			'event-horizon',
			'astronaut',
		],
	},
	{
		label: 'Nature',
		skins: [
			'koi-pond',
			'aurora',
			'moss-garden',
			'great-wave',
			'deep-sea',
			'dragon-scale',
			'magma',
			'agate',
			'golden-hour',
			'dunes',
		],
	},
	{
		label: 'Materials',
		skins: [
			'chrome',
			'pearl',
			'clear-shell',
			'porcelain',
			'kintsugi',
			'stained-glass',
			'terrazzo',
			'knit',
			'disco',
		],
	},
	{
		label: 'Styles',
		skins: [
			'samurai',
			'neon-city',
			'stealth',
			'race-day',
			'comic-print',
			'blueprint',
			'contour-map',
			'guilloche',
			'thermal',
		],
	},
];

/** GAIA as it comes. */
export const DEFAULT_MASCOT: MascotLook = {
	skin: 'gaia',
	eye_style: 'smooth',
};

/** The longest name the badge takes. */
export const MASCOT_NAME_MAX_LENGTH = 24;
