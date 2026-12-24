// Experiments - small interactive component demos.
// The /experiments page shows these as a click-through grid; each opens a
// detail page (/experiments/[slug]) where the live component, title,
// description and writeup are shown.

import type { GaiaUiEmbed } from './gaia-ui';
import { gaiaUiEmbedFor } from './gaia-ui';

export interface Experiment {
	/** unique id, also used to map to its live component + as the route */
	slug: string;
	title: string;
	/** one-line lead shown on the detail page */
	description: string;
	/** longer writeup shown on the detail page */
	bio: string;
	/** ISO date */
	date: string;
	/** GAIA UI docs embed — grid shows the first variant, detail shows all */
	gaiaUi?: GaiaUiEmbed;
	/** detail page spans past the reading column (tool-like experiments) */
	wide?: boolean;
}

export const experiments: Experiment[] = [
	{
		slug: 'first-launch',
		title: 'First Launch',
		description: 'Four ways GAIA could say hi the first time you open it on a Mac.',
		bio: "Prototypes for GAIA's desktop app: the mascot, a few springs, two shaders and a piece of music written to the beats.",
		date: '2026-12-25',
		wide: true,
	},
	{
		slug: 'mascot',
		title: "GAIA's Mascot",
		description: 'Every skin, hat, mood and action of GAIA, live. Throw it around.',
		bio: 'The same Rive animation that runs inside GAIA, with all of its skins, accessories and states to play with.',
		date: '2026-12-23',
		wide: true,
	},
	{
		slug: 'briefing',
		title: 'Configurable Briefing',
		description: "Every edition of GAIA's daily briefing, restyled and rewritten live.",
		bio: 'GAIA writes a briefing every morning and sets it in one of nineteen printed styles, from an air-mail letter to a boarding pass. These are the production templates, rendering the same data GAIA sends.',
		date: '2026-11-02',
		wide: true,
	},
	{
		slug: 'stamps',
		title: 'City Stamps',
		description: "The 85 city stamps of GAIA's Air Mail edition.",
		bio: "Each morning's Air Mail edition draws a city from a shuffle bag and stamps the envelope with its art.",
		date: '2026-11-02',
	},
	{
		slug: 'chat-demo',
		title: 'Chat Demo',
		description: 'GAIA UI chat preview — pixel-accurate bubbles for every platform.',
		bio: 'Live embeds from the GAIA UI docs. One entry per component, variants below, full docs linked at the bottom.',
		date: '2026-09-11',
		gaiaUi: gaiaUiEmbedFor('chat-demo'),
	},
	{
		slug: 'footer-glow',
		title: 'Footer Glow',
		description: 'GAIA UI glowing footer backdrop with the halftone wordmark.',
		bio: 'Live embed from the GAIA UI docs, rendered natively with the interactive dot-grid wordmark.',
		date: '2026-09-11',
		gaiaUi: gaiaUiEmbedFor('footer-glow'),
	},
	{
		slug: 'holo-card',
		title: 'Holographic Card',
		description:
			'A holographic membership card with a cursor-tracked foil sheen, a 3D parallax tilt, and a flip to the back - clipped to a postage-stamp die-cut silhouette.',
		bio: "This is the exact holo card from GAIA's onboarding flow, dropped in here as an experiment. The foil is a mix-blend-mode 'color-dodge' gradient that tracks your cursor; the 3D tilt is react-parallax-tilt; the silhouette is an SVG postage-stamp clip-path scaled to the card. Move your mouse across it to watch the foil shift, and click it to flip to the back.",
		date: '2026-05-22',
	},
];
