'use client';

import { useEffect, useRef, useState } from 'react';
import { DESKTOP, openingUrl } from './openings';
import { Screen } from './Screen';

/** How much of the card is seen before it starts, so nobody scrolls down to the end of it. */
const SEEN = 0.6;

/** The first opening on the experiments grid: silent, from the start whenever it comes into view, and round again. */
export default function FirstLaunchCard() {
	const ref = useRef<HTMLDivElement>(null);
	const [show, setShow] = useState<'desktop' | 'still' | 'live'>('desktop');

	useEffect(() => {
		const card = ref.current;
		if (!card) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setShow('still');
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.intersectionRatio >= SEEN) setShow('live');
				else if (!entry.isIntersecting) setShow('desktop');
			},
			{ threshold: [0, SEEN] }
		);
		observer.observe(card);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={ref} className="absolute inset-0">
			{show === 'live' ? (
				<Screen src={openingUrl('line', 'auto&mute&loop')} title="GAIA's first launch" />
			) : (
				<img
					src={show === 'still' ? '/images/experiments/first-launch/still.webp' : DESKTOP}
					alt=""
					className="size-full object-cover"
				/>
			)}
		</div>
	);
}
