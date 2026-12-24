'use client';

import { useEffect, useState } from 'react';
import { whenQuiet } from '@/lib/when-quiet';
import { DESKTOP, openingUrl } from './openings';
import { Screen } from './Screen';

/** The first opening on the experiments grid, playing by itself without sound. */
export default function FirstLaunchCard() {
	const [show, setShow] = useState<'desktop' | 'still' | 'live'>('desktop');
	useEffect(
		() =>
			whenQuiet(() =>
				setShow(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'still' : 'live')
			),
		[]
	);

	if (show === 'live')
		return <Screen src={openingUrl('line', 'auto&mute')} title="GAIA's first launch" />;
	return (
		<img
			src={show === 'still' ? '/images/experiments/first-launch/still.webp' : DESKTOP}
			alt=""
			className="absolute inset-0 size-full object-cover"
		/>
	);
}
