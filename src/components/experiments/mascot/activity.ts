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
