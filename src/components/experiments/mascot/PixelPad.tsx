'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils';

const COLS = 14;
const ROWS = 9;
const BLANK = Array.from({ length: ROWS }, () => '.'.repeat(COLS));

/** Ready-made faces, centred on the pad. */
const FACES = [
	{
		label: 'Heart',
		rows: ['.pp.pp.', 'ppppppp', 'pwppppp', 'ppppppp', '.ppppp.', '..ppp..', '...p...'],
	},
	{
		label: '5:00',
		rows: ['###...###.###', '#...#.#.#.#.#', '###...#.#.#.#', '..#.#.#.#.#.#', '###...###.###'],
	},
	{ label: 'France', rows: Array.from({ length: 6 }, () => 'bbbwwwrrr') },
	{ label: 'Cool', rows: ['#############', '######.######', '.####...####.', '..##.....##..'] },
	{ label: 'Hi', rows: ['#.#.#', '#.#..', '###.#', '#.#.#', '#.#.#'] },
];

function centred(rows: readonly string[]): string {
	const top = Math.floor((ROWS - rows.length) / 2);
	return BLANK.map((blank, r) => {
		const row = rows[r - top];
		if (!row) return blank;
		const left = Math.floor((COLS - row.length) / 2);
		return row.padStart(left + row.length, '.').padEnd(COLS, '.');
	}).join('/');
}

const DOT: Record<string, string> = {
	'#': '#9be9ff',
	w: '#ffffff',
	p: '#ff7dbe',
	r: '#ff5c5c',
	b: '#4a90ff',
};

/** Paint on it and GAIA wears it as its face. */
export function PixelPad({ face, onChange }: { face?: string; onChange: (face?: string) => void }) {
	const ink = useRef<string | null>(null);
	const rows = face?.split('/') ?? BLANK;
	const paint = (r: number, q: number, to: string) => {
		const next = rows.map((row, i) => (i === r ? row.slice(0, q) + to + row.slice(q + 1) : row));
		onChange(next.some((row) => /[^.]/.test(row)) ? next.join('/') : undefined);
	};

	return (
		<div className="flex flex-col gap-3">
			<div
				className="grid touch-none gap-px overflow-hidden rounded-xl bg-[#071a35] p-2"
				// biome-ignore lint/style/noInlineStyles: as many columns as the pad has
				style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
				onPointerLeave={() => {
					ink.current = null;
				}}
			>
				{rows.flatMap((row, r) =>
					[...row].map((dot, q) => (
						<button
							// biome-ignore lint/suspicious/noArrayIndexKey: a cell is its place on the pad
							key={`${r}-${q}`}
							type="button"
							aria-label={`Row ${r + 1}, column ${q + 1}`}
							aria-pressed={dot !== '.'}
							className="aspect-square cursor-pointer rounded-[2px] bg-[#0d385b] hover:brightness-125"
							// biome-ignore lint/style/noInlineStyles: the colour painted there
							style={dot === '.' ? undefined : { background: DOT[dot] }}
							onPointerDown={(event) => {
								event.currentTarget.releasePointerCapture(event.pointerId);
								ink.current = dot === '.' ? '#' : '.';
								paint(r, q, ink.current);
							}}
							onPointerEnter={(event) => {
								if (ink.current && event.buttons & 1) paint(r, q, ink.current);
							}}
							onKeyDown={(event) => {
								if (event.key === 'Enter' || event.key === ' ')
									paint(r, q, dot === '.' ? '#' : '.');
							}}
						/>
					))
				)}
			</div>
			<div className="flex flex-wrap gap-x-3 gap-y-1">
				{FACES.map(({ label, rows: drawn }) => (
					<PadButton
						key={label}
						isOn={face === centred(drawn)}
						onClick={() => onChange(centred(drawn))}
					>
						{label}
					</PadButton>
				))}
				<PadButton isOn={!face} onClick={() => onChange(undefined)}>
					Its own eyes
				</PadButton>
			</div>
		</div>
	);
}

function PadButton({
	isOn,
	onClick,
	children,
}: {
	isOn: boolean;
	onClick: () => void;
	children: string;
}) {
	return (
		<button
			type="button"
			aria-pressed={isOn}
			onClick={onClick}
			className={cn(
				'cursor-pointer text-[13px] transition-colors',
				isOn
					? 'text-[var(--foreground)]'
					: 'text-[var(--text-ghost)] hover:text-[var(--text-secondary)]'
			)}
		>
			{children}
		</button>
	);
}
