'use client';

import { HugeiconsIcon, ReloadIcon } from '@icons';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { OPENINGS, type Opening, openingUrl } from './openings';
import { Screen } from './Screen';

/** The openings, live: a desktop to click on, and GAIA comes out of the click. */
export default function FirstLaunch() {
	const [opening, setOpening] = useState<Opening>('line');
	// The first one waits for a click on its desktop, so it may be heard. Picking another is that click.
	const [hasPicked, setHasPicked] = useState(false);
	const frameRef = useRef<HTMLIFrameElement>(null);
	const label = OPENINGS.find((o) => o.id === opening)?.label;

	return (
		<div className="flex flex-col gap-4 pb-10">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<fieldset className="flex flex-wrap gap-2">
					<legend className="sr-only">Pick an opening</legend>
					{OPENINGS.map(({ id, label: name }) => (
						<button
							key={id}
							type="button"
							aria-pressed={id === opening}
							onClick={() => {
								setOpening(id);
								setHasPicked(true);
							}}
							className={cn(
								'h-9 cursor-pointer rounded-full px-4 text-[13px] font-medium transition-colors active:scale-[.97]',
								id === opening
									? 'bg-[var(--foreground)] text-[var(--background)]'
									: 'bg-[var(--muted-bg-strong)] text-[var(--foreground)] hover:opacity-70'
							)}
						>
							{name}
						</button>
					))}
				</fieldset>
				<a
					href={openingUrl(opening)}
					target="_blank"
					rel="noopener"
					className="text-[13px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--foreground)]"
				>
					Open full size
				</a>
			</div>
			<div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[var(--muted-bg)]">
				<Screen
					src={openingUrl(opening, hasPicked ? 'auto' : undefined)}
					title={`GAIA's first launch: ${label}`}
					frameRef={frameRef}
				/>
			</div>
			<div className="flex flex-wrap items-center gap-x-4 gap-y-3">
				<button
					type="button"
					onClick={() => frameRef.current?.contentWindow?.postMessage('restart', location.origin)}
					className="flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[var(--muted-bg-strong)] px-4 text-[13px] font-medium text-[var(--foreground)] transition-colors hover:opacity-70 active:scale-[.97]"
				>
					<HugeiconsIcon icon={ReloadIcon} size={14} color="currentColor" />
					Restart
				</button>
				<p className="text-[13px] text-[var(--text-ghost)]">
					It plays with sound. Nothing here signs you in, and nothing you type leaves the page. Poke
					GAIA once it lands.
				</p>
			</div>
		</div>
	);
}
