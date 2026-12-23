/** What GAIA can be handed on top of what it is doing. Everything here changes without a new animation. */
export interface MascotExtras {
	/** Any picture; `turn` goes up to hand it over again. */
	held?: { src: string; how: HeldAs; turn: number };
	/** A few words on a sign. */
	sign?: string;
	/** Pixels in place of its eyes: rows split by "/", "." for off, "#" for lit, letters for colours. */
	face?: string;
	/** One of its own moods, or one made up from numbers: "T=-0.3 tilt=-10 brow=4,4,-12". */
	mood?: string;
	/** 0 is worn out, 0.5 is itself, 1 is wide awake. */
	energy?: number;
	game?: { kind: MascotGame; turn: number };
}

export const HELD_AS = [
	{ id: 'hold', label: 'Hold it up' },
	{ id: 'drop', label: 'Drop it in' },
	{ id: 'orbit', label: 'Orbit' },
] as const;
export type HeldAs = (typeof HELD_AS)[number]['id'];

export type MascotGame = 'pong' | 'snake';

const PICTURE_PX = 420;

/** Any picture the browser can show, as the bytes the animation takes. */
export async function pictureBytes(src: string): Promise<Uint8Array> {
	const image = new Image();
	image.src = src;
	await image.decode();
	const canvas = document.createElement('canvas');
	const scale = PICTURE_PX / Math.max(image.naturalWidth, image.naturalHeight, 1);
	canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
	canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
	const context = canvas.getContext('2d');
	if (!context) throw new Error('No 2D canvas to draw the picture on');
	context.drawImage(image, 0, 0, canvas.width, canvas.height);
	const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
	if (!blob) throw new Error('The picture could not be drawn');
	return new Uint8Array(await blob.arrayBuffer());
}

/** A sheet of paper with the file's ending on it, for files that are not pictures. */
export function fileCard(name: string): string {
	const ending = (/\.([a-z0-9]{1,4})$/i.exec(name)?.[1] ?? 'file').toUpperCase();
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400"><path d="M28 8h186l78 78v278a28 28 0 0 1-28 28H56a28 28 0 0 1-28-28z" fill="#fff"/><path d="M214 8l78 78h-56a22 22 0 0 1-22-22z" fill="#cfdcec"/><path d="M70 130h140M70 172h180M70 214h180" stroke="#d6e0ec" stroke-width="16" stroke-linecap="round"/><rect x="60" y="272" width="200" height="76" rx="20" fill="#1f9fea"/><text x="160" y="326" font-family="Inter,sans-serif" font-weight="700" font-size="46" fill="#fff" text-anchor="middle">${ending}</text></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
