'use client';

import { lazy, Suspense, useEffect, useState } from 'react';
import type { MascotActivity } from './activity';
import { DEFAULT_MASCOT } from './mascot';

const MascotStage = lazy(() => import('./MascotStage').then((m) => ({ default: m.MascotStage })));

const BALL_PX = 238;
const IDLE: MascotActivity = { state: 'idle' };

/** The still picture is the animation's own canvas, drawn so its ball lands exactly where the live one will. */
const still = (
	<img
		src="/images/experiments/mascot/still.webp"
		alt=""
		width="920"
		height="1009"
		className="pointer-events-none absolute -top-[166px] -left-[95px] w-[428px] max-w-none"
	/>
);

/** Run once the page has loaded and the browser has nothing better to do. */
function whenQuiet(run: () => void): () => void {
	const stop = new AbortController();
	const wait = () => {
		// Safari has no idle callback.
		if (!('requestIdleCallback' in window)) {
			const timer = setTimeout(run, 200);
			stop.signal.addEventListener('abort', () => clearTimeout(timer));
			return;
		}
		const idle = requestIdleCallback(run, { timeout: 2000 });
		stop.signal.addEventListener('abort', () => cancelIdleCallback(idle));
	};
	if (document.readyState === 'complete') wait();
	else window.addEventListener('load', wait, { once: true, signal: stop.signal });
	return () => stop.abort();
}

/** The live mascot on the experiments grid: a picture until the page has loaded, then the animation. */
export default function MascotCard() {
	const [isQuiet, setIsQuiet] = useState(false);
	useEffect(() => whenQuiet(() => setIsQuiet(true)), []);

	return (
		// biome-ignore lint/style/noInlineStyles: sized with the ball
		<div className="relative" style={{ width: BALL_PX, height: BALL_PX }}>
			{isQuiet ? (
				<Suspense fallback={still}>
					<MascotStage look={DEFAULT_MASCOT} activity={IDLE} size={BALL_PX} placeholder={still} />
				</Suspense>
			) : (
				still
			)}
		</div>
	);
}
