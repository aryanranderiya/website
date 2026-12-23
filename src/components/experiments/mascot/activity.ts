/** Everything GAIA can act out, by the animated file's own names. */
export const MASCOT_STATES = [
	'idle',
	'listening',
	'thinking',
	'searching',
	'reading',
	'writing',
	'coding',
	'email',
	'sending',
	'scheduling',
	'reminding',
	'remembering',
	'checklist',
	'browsing',
	'creating',
	'delegating',
	'automating',
	'connecting',
	'files',
	'weather',
	'places',
	'paying',
	'needsYou',
	'done',
	'stuck',
	'asleep',
	'love',
	'morningBrief',
	'posting',
	'chatting',
	'meeting',
	'shopping',
	'analysing',
	'diagramming',
	'screenshot',
	'learning',
	'downloading',
	'support',
	'waiting',
	'pairing',
	'lowOnCredits',
	'celebrating',
] as const;

export type MascotState = (typeof MASCOT_STATES)[number];

export const MASCOT_SKIES = ['sunny', 'cloudy', 'windy', 'rain', 'storm', 'snow'] as const;
export type MascotSky = (typeof MASCOT_SKIES)[number];

/** What GAIA acts out, with the weather and date it does it with. */
export interface MascotActivity {
	state: MascotState;
	sky?: MascotSky;
	date?: { day: number; month: string };
}

/** The actions as the configurator lists them. */
export const ACTION_GROUPS: readonly { label: string; states: readonly MascotState[] }[] = [
	{
		label: 'Work',
		states: [
			'searching',
			'reading',
			'writing',
			'coding',
			'browsing',
			'files',
			'analysing',
			'diagramming',
			'creating',
			'automating',
			'delegating',
			'connecting',
			'downloading',
			'screenshot',
		],
	},
	{
		label: 'Talking',
		states: ['email', 'sending', 'chatting', 'posting', 'meeting', 'listening', 'support'],
	},
	{
		label: 'Your day',
		states: [
			'morningBrief',
			'scheduling',
			'reminding',
			'checklist',
			'remembering',
			'weather',
			'places',
			'shopping',
			'paying',
			'learning',
		],
	},
	{
		label: 'Moods',
		states: [
			'idle',
			'thinking',
			'waiting',
			'needsYou',
			'stuck',
			'done',
			'love',
			'celebrating',
			'asleep',
			'pairing',
			'lowOnCredits',
		],
	},
];

/** "needsYou" as people write it. */
export const inWords = (state: string) => {
	const words = state.replace(/[A-Z]/g, (c) => ` ${c.toLowerCase()}`);
	return words[0].toUpperCase() + words.slice(1);
};

export const actionThumb = (state: MascotState) =>
	`/images/experiments/mascot/action/${state}.webp`;

/** What a state needs to act with: today's date on the calendar, a sky for the weather. */
export function activityOf(state: MascotState, sky?: MascotSky): MascotActivity {
	if (state === 'weather') return { state, sky: sky ?? 'sunny' };
	if (state !== 'scheduling') return { state };
	const today = new Date();
	const month = today.toLocaleString('en', { month: 'short' }).toUpperCase();
	return { state, date: { day: today.getDate(), month } };
}
