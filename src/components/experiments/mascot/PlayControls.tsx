'use client';

import { type ReactNode, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import {
	cardClass,
	Field,
	GroupLabel,
	inputClass,
	Section,
	TextOptions,
} from '../briefing/controls';
import { fileCard, HELD_AS, type HeldAs, type MascotExtras, type MascotGame } from './extras';
import { PixelPad } from './PixelPad';
import { Tile, Tiles } from './tiles';

const PICTURES = [
	{ id: 'mail', label: 'Mail' },
	{ id: 'calendar', label: 'Calendar' },
	{ id: 'slack', label: 'Slack' },
	{ id: 'notion', label: 'Notion' },
	{ id: 'figma', label: 'Figma' },
	{ id: 'youtube', label: 'YouTube' },
];
const pictureSrc = (id: string) => `/images/experiments/mascot/held/${id}.webp`;

const GAMES: readonly { id: MascotGame; label: string }[] = [
	{ id: 'pong', label: 'Pong' },
	{ id: 'snake', label: 'Snake' },
];

/** The numbers a made-up mood is built from: how the slider reads, and what GAIA is told. */
const MOOD_DIALS = [
	{ id: 'lids', label: 'Eyelids', from: -1.2, to: 0.25, rest: -1.2, says: (v: number) => `T=${v}` },
	{
		id: 'size',
		label: 'Eye size',
		from: 0.7,
		to: 1.22,
		rest: 1,
		says: (v: number) => `sx=${v} sy=${v}`,
	},
	{ id: 'tilt', label: 'Tilt', from: -34, to: 34, rest: 0, says: (v: number) => `tilt=${v}` },
	{ id: 'slant', label: 'Slant', from: -0.5, to: 0.5, rest: 0, says: (v: number) => `Ts=${v}` },
	{
		id: 'brow',
		label: 'Brow',
		from: -22,
		to: 18,
		rest: 0,
		says: (v: number) => `brow=${v},${v},${v}`,
	},
] as const;
type Dials = Record<(typeof MOOD_DIALS)[number]['id'], number>;
const AT_REST = Object.fromEntries(MOOD_DIALS.map((d) => [d.id, d.rest])) as Dials;

/** Have GAIA look somewhere: it follows whatever moves on the page, so tell it something did. */
const lookAt = (clientX: number, clientY: number) =>
	window.dispatchEvent(new PointerEvent('pointermove', { clientX, clientY }));

/** Follow the end of what is being typed. */
function watchTyping(input: HTMLInputElement) {
	const box = input.getBoundingClientRect();
	const context = document.createElement('canvas').getContext('2d');
	if (!context) return;
	context.font = getComputedStyle(input).font;
	const typed = context.measureText(input.value.slice(0, input.selectionEnd ?? undefined)).width;
	lookAt(box.left + 8 + Math.min(typed, box.width - 16), box.top + box.height / 2);
}

/** Everything GAIA can be handed, said, or told to feel. */
export function PlayControls({
	extras,
	onChange,
}: {
	extras: MascotExtras;
	onChange: (patch: Partial<MascotExtras>) => void;
}) {
	const [how, setHow] = useState<HeldAs>('hold');
	const [picture, setPicture] = useState<string | null>(null);
	const [dials, setDials] = useState(AT_REST);
	const turn = useRef(0);
	const fileRef = useRef<HTMLInputElement>(null);

	const give = (src: string | null, as: HeldAs) => {
		setPicture(src);
		setHow(as);
		turn.current += 1;
		onChange({ held: src ? { src, how: as, turn: turn.current } : undefined });
	};
	const setDial = (id: keyof Dials, to: number) => {
		const next = { ...dials, [id]: to };
		setDials(next);
		onChange({ mood: MOOD_DIALS.map((d) => d.says(next[d.id])).join(' ') });
	};

	return (
		<>
			<GroupLabel>Play with it</GroupLabel>
			<div className={cardClass}>
				<Section title="Give it a picture" open>
					<Tiles label="Pictures">
						{PICTURES.map(({ id, label }) => (
							<Tile
								key={id}
								label={label}
								src={pictureSrc(id)}
								isOn={extras.held?.src === pictureSrc(id)}
								onClick={() =>
									give(
										extras.held?.src === pictureSrc(id) && how !== 'drop' ? null : pictureSrc(id),
										how
									)
								}
							/>
						))}
					</Tiles>
					<div className="flex items-center justify-between gap-3 pt-1">
						<TextOptions
							label="What it does with the picture"
							options={[...HELD_AS]}
							value={how}
							onChange={(id) => {
								const as = HELD_AS.find((h) => h.id === id)?.id;
								if (as) give(picture, as);
							}}
						/>
						<TextButton onClick={() => fileRef.current?.click()}>Yours</TextButton>
						<input
							ref={fileRef}
							type="file"
							aria-label="Give it your own picture"
							className="hidden"
							onChange={(event) => {
								const file = event.target.files?.[0];
								event.target.value = '';
								if (file) give(pictureOf(file), how);
							}}
						/>
					</div>
				</Section>

				<Section title="Sign and typing" hint={extras.sign}>
					<Field label="Sign">
						<input
							aria-label="Sign"
							value={extras.sign ?? ''}
							maxLength={40}
							placeholder="Back at 3"
							onChange={(event) => {
								onChange({ sign: event.target.value || undefined });
								watchTyping(event.target);
							}}
							onSelect={(event) => watchTyping(event.currentTarget)}
							className={cn(inputClass, '-ml-2 w-full')}
						/>
					</Field>
					<Field label="Secret">
						<input
							type="password"
							aria-label="A pretend password"
							autoComplete="off"
							placeholder="It won't look"
							onFocus={(event) => {
								const box = event.currentTarget.getBoundingClientRect();
								// Eyes shut, facing the other way.
								onChange({ mood: 'shut', sign: undefined });
								lookAt(-box.left, box.top - 200);
							}}
							onBlur={() => onChange({ mood: undefined })}
							className={cn(inputClass, '-ml-2 w-full')}
						/>
					</Field>
				</Section>

				<Section title="Pixel face">
					<PixelPad face={extras.face} onChange={(face) => onChange({ face })} />
				</Section>

				<Section title="Mood and energy">
					<Slider
						label="Energy"
						from={0}
						to={1}
						value={extras.energy ?? 0.5}
						onChange={(energy) => onChange({ energy })}
					/>
					{MOOD_DIALS.map(({ id, label, from, to }) => (
						<Slider
							key={id}
							label={label}
							from={from}
							to={to}
							value={dials[id]}
							onChange={(to) => setDial(id, to)}
						/>
					))}
					<TextButton
						onClick={() => {
							setDials(AT_REST);
							onChange({ mood: undefined, energy: undefined });
						}}
					>
						Back to normal
					</TextButton>
				</Section>

				<Section title="Let it play a game">
					<div className="flex gap-3">
						{GAMES.map(({ id, label }) => (
							<TextButton
								key={id}
								onClick={() => {
									turn.current += 1;
									onChange({
										game: { kind: id, turn: turn.current },
										face: undefined,
										held: undefined,
										sign: undefined,
									});
								}}
							>
								{label}
							</TextButton>
						))}
					</div>
				</Section>
			</div>
		</>
	);
}

/** A dropped or chosen file as a picture: itself if it is one, else a sheet with its ending on it. */
export const pictureOf = (file: File) =>
	file.type.startsWith('image/') ? URL.createObjectURL(file) : fileCard(file.name);

function TextButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="w-fit cursor-pointer text-[13px] text-[var(--text-ghost)] transition-colors hover:text-[var(--foreground)]"
		>
			{children}
		</button>
	);
}

function Slider({
	label,
	from,
	to,
	value,
	onChange,
}: {
	label: string;
	from: number;
	to: number;
	value: number;
	onChange: (value: number) => void;
}) {
	return (
		<Field label={label}>
			<input
				type="range"
				aria-label={label}
				min={from}
				max={to}
				step={(to - from) / 100}
				value={value}
				onChange={(event) => onChange(Number(Number(event.target.value).toFixed(2)))}
				className="block w-full cursor-pointer accent-[var(--accent-blue)]"
			/>
		</Field>
	);
}
