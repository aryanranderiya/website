export type Opening = 'line' | 'hi' | 'window' | 'glass';

export const OPENINGS: { id: Opening; label: string }[] = [
	{ id: 'line', label: 'One line' },
	{ id: 'hi', label: 'Hi' },
	{ id: 'window', label: 'Window' },
	{ id: 'glass', label: 'Glass' },
];

/** The opening itself, built from GAIA's desktop prototype. It waits for a click unless told to start. */
export const openingUrl = (opening: Opening, start?: 'auto' | 'auto&mute') =>
	`/vendor/first-launch/frame.html?embed&opening=${opening}${start ? `&${start}` : ''}`;

/** The desktop it starts from, so there is no flash before the frame has drawn its own. */
export const DESKTOP = '/vendor/first-launch/mac/swiss_morning.webp';
