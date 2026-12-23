'use client';

import { lazy, Suspense, useEffect, useState } from 'react';
import { cardClass } from '../briefing/controls';

const MascotTeaser = lazy(() => import('./MascotTeaser'));

/** The live mascot for a post. The animation only runs in a browser, so the page is built with its empty card. */
export default function MascotEmbed() {
	const [isBrowser, setIsBrowser] = useState(false);
	useEffect(() => setIsBrowser(true), []);
	const empty = <div className={cardClass} />;

	return (
		<div className="grid min-h-[672px]">
			{isBrowser ? (
				<Suspense fallback={empty}>
					<MascotTeaser />
				</Suspense>
			) : (
				empty
			)}
		</div>
	);
}
