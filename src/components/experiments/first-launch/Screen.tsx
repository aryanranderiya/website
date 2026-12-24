'use client';

import { type Ref, useEffect, useRef, useState } from 'react';
import { DESKTOP } from './openings';

/** The screen an opening is played on, in its own pixels. */
const SCREEN = { width: 1200, height: 675 };

/** An opening, live, scaled down to the width it is given. */
export function Screen({
	src,
	title,
	frameRef,
}: {
	src: string;
	title: string;
	frameRef?: Ref<HTMLIFrameElement>;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [scale, setScale] = useState(0);

	useEffect(() => {
		const box = ref.current;
		if (!box) return;
		const observer = new ResizeObserver(([entry]) =>
			setScale(entry.contentRect.width / SCREEN.width)
		);
		observer.observe(box);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={ref} className="absolute inset-0 overflow-hidden">
			<img src={DESKTOP} alt="" className="absolute inset-0 size-full object-cover" />
			<iframe
				key={src}
				ref={frameRef}
				src={src}
				title={title}
				allow="autoplay"
				sandbox="allow-scripts allow-same-origin allow-forms"
				width={SCREEN.width}
				height={SCREEN.height}
				className="relative origin-top-left border-0"
				// biome-ignore lint/style/noInlineStyles: scaled to its container
				style={{ transform: `scale(${scale})` }}
			/>
		</div>
	);
}
