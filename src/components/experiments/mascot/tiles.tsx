'use client';

import type { ComponentProps, ReactNode } from 'react';
import { HoverTooltip } from '@/components/ui/hover-tooltip';
import { cn } from '@/lib/utils';

export function Tile({
	label,
	src,
	isOn,
	onClick,
}: {
	label: string;
	src: string;
	isOn: boolean;
	onClick: () => void;
}) {
	return (
		<HoverTooltip label={label} className="flex">
			<button
				type="button"
				aria-pressed={isOn}
				aria-label={label}
				onClick={onClick}
				className={cn(
					'aspect-square w-full cursor-pointer rounded-xl p-0.5 transition-colors hover:bg-[var(--muted-bg-strong)]',
					isOn && 'bg-[var(--muted-bg-strong)] ring-2 ring-[var(--accent-blue)]'
				)}
			>
				<img src={src} alt="" loading="lazy" className="size-full object-contain" />
			</button>
		</HoverTooltip>
	);
}

export function Tiles({ label, children }: { label: string; children: ReactNode }) {
	return (
		<fieldset className="grid grid-cols-5 gap-1.5">
			<legend className="sr-only">{label}</legend>
			{children}
		</fieldset>
	);
}

/** Takes every button prop, so it can also open a dialog. */
export function StageButton({ children, ...props }: ComponentProps<'button'>) {
	return (
		<button
			{...props}
			type="button"
			className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[13px] text-[var(--text-secondary)] transition-colors hover:bg-[var(--muted-bg-strong)] hover:text-[var(--foreground)]"
		>
			{children}
		</button>
	);
}
