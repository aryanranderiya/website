'use client';

import { useEffect, useRef } from 'react';
import { clipOf, type Opening } from './openings';

/** An opening's recording, silent and only running while it can be seen. */
export function Clip({ opening }: { opening: Opening }) {
	const ref = useRef<HTMLVideoElement>(null);
	const { src, poster } = clipOf(opening);

	useEffect(() => {
		const video = ref.current;
		if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const observer = new IntersectionObserver(([entry]) => {
			// Refused autoplay leaves the still, which is what it is there for.
			if (entry.isIntersecting) video.play().catch(() => {});
			else video.pause();
		});
		observer.observe(video);
		return () => observer.disconnect();
	}, []);

	return (
		<video
			ref={ref}
			src={src}
			poster={poster}
			muted
			loop
			playsInline
			preload="none"
			className="size-full object-cover"
		/>
	);
}
