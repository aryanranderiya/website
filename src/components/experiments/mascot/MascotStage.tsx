'use client';

import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { MascotActivity } from './activity';
import { figureBox } from './figure';
import type { MascotLook } from './mascot';
import { useMascotPlayer } from './useMascotPlayer';

/** GAIA alive: it follows the pointer, and spins when it is clicked. */
export function MascotStage({
	look,
	activity,
	size,
	placeholder,
}: {
	look: MascotLook;
	activity: MascotActivity;
	/** The ball's width in pixels; hats and props reach past it. */
	size: number;
	/** Shown in its place until it is ready. */
	placeholder?: ReactNode;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const isReady = useMascotPlayer(canvasRef, look, activity);
	const press = (type: 'mousedown' | 'mouseup', at: { clientX: number; clientY: number }) =>
		canvasRef.current?.dispatchEvent(
			new MouseEvent(type, { clientX: at.clientX, clientY: at.clientY })
		);

	return (
		// biome-ignore lint/style/noInlineStyles: sized by the caller
		<div className="relative shrink-0 select-none" style={{ width: size, height: size }}>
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
				className="absolute inset-0 cursor-pointer rounded-full"
				onPointerDown={(event) => press('mousedown', event)}
				onPointerUp={(event) => press('mouseup', event)}
				onPointerLeave={(event) => press('mouseup', event)}
				onKeyDown={(event) => {
					if (event.key !== 'Enter' && event.key !== ' ') return;
					const ball = event.currentTarget.getBoundingClientRect();
					const middle = {
						clientX: ball.left + ball.width / 2,
						clientY: ball.top + ball.height / 2,
					};
					press('mousedown', middle);
					press('mouseup', middle);
				}}
			/>
		</div>
	);
}
