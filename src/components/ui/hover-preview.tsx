'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState } from 'react';
import { createPortal } from 'react-dom';

interface PreviewItem {
	slug: string;
	title: string;
	description: string;
	image?: string;
}

export interface HoveredPreview {
	item: PreviewItem;
	index: number;
	rect: DOMRect;
}

// Alternating tilt: even rows lean left, odd rows lean right
const ROTATIONS = [-7, 6] as const;

/** The hovered row of a list, and the handler its rows report to. */
export function useHoverPreview() {
	const [hovered, setHovered] = useState<HoveredPreview | null>(null);
	const show = (item: PreviewItem, index: number, el: HTMLElement) =>
		setHovered({ item, index, rect: el.getBoundingClientRect() });
	const hide = () => setHovered(null);
	return { hovered, show, hide };
}

/**
 * The tilted picture beside a hovered list row. Always mounted so
 * AnimatePresence outlives the exiting child and can run its exit animation.
 * Rendered at body to avoid a filter/transform containing block.
 */
export function HoverPreview({ hovered }: { hovered: HoveredPreview | null }) {
	if (typeof document === 'undefined') return null;
	const rotation = hovered ? ROTATIONS[hovered.index % 2] : 0;
	return createPortal(
		<AnimatePresence>
			{hovered?.item.image && (
				<m.div
					key={hovered.item.slug}
					initial={{
						opacity: 0,
						scale: 0.84,
						rotate: rotation > 0 ? rotation + 12 : rotation - 12,
					}}
					animate={{ opacity: 1, scale: 1, rotate: rotation }}
					exit={{ opacity: 0, scale: 0.84 }}
					transition={{ duration: 0.22, ease: [0.19, 1, 0.22, 1] }}
					className="pointer-events-none fixed z-[9999] w-[200px] overflow-hidden rounded-xl ring-1 ring-[var(--border)]"
					style={{
						left: hovered.rect.right + 24,
						top: hovered.rect.top + hovered.rect.height / 2,
						y: '-50%',
					}}
				>
					<img
						src={hovered.item.image}
						alt={hovered.item.title}
						className="block aspect-video h-auto w-full object-cover"
					/>
					{hovered.item.description && (
						<div className="bg-[var(--background)] px-[10px] pt-[8px] pb-[10px]">
							<p className="m-0 text-[10px] leading-[1.5] tracking-[-0.01em] text-[var(--text-muted)]">
								{hovered.item.description}
							</p>
						</div>
					)}
				</m.div>
			)}
		</AnimatePresence>,
		document.body
	);
}
