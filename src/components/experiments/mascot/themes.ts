import type { MascotActivity } from './activity';
import { DEFAULT_MASCOT, type MascotLook } from './mascot';

interface Theme {
	id: string;
	label: string;
	look: Partial<MascotLook>;
	activity?: MascotActivity;
}

/** The app icon's themes, as looks to put on in one go. Each id names its icon. */
export const THEMES: readonly Theme[] = [
	{ id: 'gaia', label: 'GAIA', look: {} },
	{
		id: 'christmas',
		label: 'Christmas',
		look: { headwear: 'santa' },
		activity: { state: 'weather', sky: 'snow' },
	},
	{ id: 'halloween', label: 'Halloween', look: { skin: 'magma', headwear: 'wizard' } },
	{ id: 'valentines', label: 'Valentines', look: { skin: 'rose' }, activity: { state: 'love' } },
	{
		id: 'new-year',
		label: 'New Year',
		look: { skin: 'black-gold', headwear: 'party-hat' },
		activity: { state: 'celebrating' },
	},
	{
		id: 'diwali',
		label: 'Diwali',
		look: { skin: 'violet', headwear: 'flower-crown' },
		activity: { state: 'celebrating' },
	},
	{
		id: 'birthday',
		label: 'Birthday',
		look: { skin: 'coral', headwear: 'party-hat' },
		activity: { state: 'celebrating' },
	},
	{
		id: 'graduation',
		label: 'Graduation',
		look: { skin: 'graphite', headwear: 'grad-cap' },
		activity: { state: 'learning' },
	},
	{ id: 'spring', label: 'Spring', look: { skin: 'moss-garden', headwear: 'flower-crown' } },
	{
		id: 'summer',
		label: 'Summer',
		look: { skin: 'sunshine', eyewear: 'aviators' },
		activity: { state: 'weather', sky: 'sunny' },
	},
	{ id: 'winter', label: 'Winter', look: { skin: 'knit', headwear: 'fisherman-beanie' } },
	{
		id: 'rainy-day',
		label: 'Rainy day',
		look: { skin: 'blueprint' },
		activity: { state: 'weather', sky: 'rain' },
	},
	{ id: 'beach', label: 'Beach', look: { skin: 'great-wave', headwear: 'straw-hat' } },
	{ id: 'deep-sea', label: 'Deep sea', look: { skin: 'deep-sea', gag: 'snorkel' } },
	{ id: 'astronaut', label: 'Astronaut', look: { skin: 'astronaut' } },
	{
		id: 'gamer',
		label: 'Gamer',
		look: { skin: 'neon-city', earwear: 'retro-foam', eye_style: 'pixel' },
	},
	{ id: 'music', label: 'Music', look: { skin: 'violet', earwear: 'studio-headphones' } },
	{ id: 'movie-night', label: 'Movie night', look: { skin: 'stealth', gag: '3d-glasses' } },
	{ id: 'night-owl', label: 'Night owl', look: { skin: 'aurora' }, activity: { state: 'asleep' } },
	{ id: 'racer', label: 'Racer', look: { skin: 'race-day' } },
	{ id: 'cowboy', label: 'Cowboy', look: { skin: 'dunes', headwear: 'western-hat' } },
	{
		id: 'artist',
		label: 'Artist',
		look: { skin: 'comic-print', headwear: 'beret' },
		activity: { state: 'creating' },
	},
	{
		id: 'bookish',
		label: 'Bookish',
		look: { skin: 'contour-map', eyewear: 'thick-frames' },
		activity: { state: 'reading' },
	},
	{ id: 'chef', label: 'Chef', look: { skin: 'terrazzo', gag: 'cooking-pot' } },
	{ id: 'royal', label: 'Royal', look: { skin: 'porcelain', headwear: 'crown' } },
	{ id: 'my-koi', label: 'Koi', look: { skin: 'koi-pond', eyewear: 'monocle' } },
	{ id: 'my-glass', label: 'Glass', look: { skin: 'stained-glass', eyewear: 'wire-rounds' } },
	{ id: 'my-samurai', label: 'Samurai', look: { skin: 'samurai' } },
	{ id: 'my-rose', label: 'Rose', look: { skin: 'rose', headwear: 'bow' } },
	{ id: 'my-mint', label: 'Mint', look: { skin: 'mint', earwear: 'studio-headphones' } },
];

export const themeIcon = (id: string) => `/images/experiments/mascot/themes/${id}.webp`;

/** A theme put on a plain GAIA, which keeps its name. */
export const wearTheme = (theme: Theme, name?: string): MascotLook => ({
	...DEFAULT_MASCOT,
	...theme.look,
	name,
});
