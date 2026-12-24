export type Opening = 'line' | 'hi' | 'window' | 'glass';

export const OPENINGS: { id: Opening; label: string }[] = [
	{ id: 'line', label: 'One line' },
	{ id: 'hi', label: 'Hi' },
	{ id: 'window', label: 'Window' },
	{ id: 'glass', label: 'Glass' },
];

/** The recording of an opening, and the still it starts from. */
export const clipOf = (opening: Opening) => ({
	src: `/images/experiments/first-launch/${opening}.mp4`,
	poster: `/images/experiments/first-launch/${opening}.webp`,
});

/** The real thing, built from GAIA's desktop prototype. */
export const liveUrl = (opening: Opening) =>
	`/vendor/first-launch/frame.html?embed&opening=${opening}`;
