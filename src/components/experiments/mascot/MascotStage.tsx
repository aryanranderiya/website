'use client';

import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { MascotActivity } from './activity';
import type { MascotExtras } from './extras';
import { figureBox } from './figure';
import type { MascotLook } from './mascot';
import { useMascotPlayer } from './useMascotPlayer';
import { useThrow } from './useThrow';

/** GAIA alive: it follows the pointer, likes being stroked, and spins when it is clicked. */
export function MascotStage({
	look,
	activity,
	size,
	placeholder,
	extras,
	canThrow = false,
}: {
	look: MascotLook;
	activity: MascotActivity;
	/** The ball's width in pixels; hats and props reach past it. */
	size: number;
	/** Shown in its place until it is ready. */
	placeholder?: ReactNode;
	extras?: MascotExtras;
	/** It can be picked up and thrown around the box marked as its room. */
	canThrow?: boolean;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const ballRef = useRef<HTMLDivElement>(null);
	const { isReady, player } = useMascotPlayer(canvasRef, look, activity, extras);
	useThrow(ballRef, player, size, canThrow);

	return (
		<div
			ref={ballRef}
			className={cn('relative shrink-0 select-none', canThrow && 'touch-none')}
			// biome-ignore lint/style/noInlineStyles: sized by the caller
			style={{ width: size, height: size }}
		>
			{!isReady && placeholder}
			<canvas
				ref={canvasRef}
				aria-hidden
				className={cn(
					'pointer-events-none absolute max-w-none transition-opacity',
					!isReady && 'opacity-0'
				)}
				// biome-ignore lint/style/noInlineStyles: hung around the ball from the drawing's own measures
				style={figureBox(size)}
			/>
			<button
				type="button"
				aria-label="Poke GAIA"
				className={cn(
					'absolute inset-0 rounded-full',
					canThrow ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
				)}
				onPointerDown={(event) => player?.press('mousedown', event)}
				onPointerMove={(event) => player?.press('mousemove', event)}
				onPointerUp={(event) => player?.press('mouseup', event)}
				onPointerLeave={(event) => {
					player?.press('mouseup', event);
					player?.press('mouseout', event);
				}}
				onKeyDown={(event) => {
					if (event.key !== 'Enter' && event.key !== ' ') return;
					const ball = event.currentTarget.getBoundingClientRect();
					const middle = {
						clientX: ball.left + ball.width / 2,
						clientY: ball.top + ball.height / 2,
					};
					player?.press('mousedown', middle);
					player?.press('mouseup', middle);
				}}
			/>
		</div>
	);
}
