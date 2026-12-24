'use client';

import { HugeiconsIcon, PlayIcon } from '@icons';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Clip } from './Clip';
import { liveUrl, OPENINGS, type Opening } from './openings';

/** The screen the openings are played on, scaled down to fit. */
const SCREEN = { width: 1200, height: 675 };

/** The openings as recordings. A click swaps the recording for the real thing, which only loads then. */
export default function FirstLaunch() {
	const [opening, setOpening] = useState<Opening>('line');
	const [isLive, setIsLive] = useState(false);
	const [scale, setScale] = useState(0);
	const stageRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const stage = stageRef.current;
		if (!stage) return;
		const observer = new ResizeObserver(([entry]) =>
			setScale(entry.contentRect.width / SCREEN.width)
		);
		observer.observe(stage);
		return () => observer.disconnect();
	}, []);

	return (
		<div className="flex flex-col gap-4 pb-10">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<fieldset className="flex flex-wrap gap-2">
					<legend className="sr-only">Pick an opening</legend>
					{OPENINGS.map(({ id, label }) => (
						<button
							key={id}
							type="button"
							aria-pressed={id === opening}
							onClick={() => setOpening(id)}
							className={cn(
								'h-9 cursor-pointer rounded-full px-4 text-[13px] font-medium transition-colors active:scale-[.97]',
								id === opening
									? 'bg-[var(--foreground)] text-[var(--background)]'
									: 'bg-[var(--muted-bg-strong)] text-[var(--foreground)] hover:opacity-70'
							)}
						>
							{label}
						</button>
					))}
				</fieldset>
				<a
					href={liveUrl(opening)}
					target="_blank"
					rel="noopener"
					className="text-[13px] text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--foreground)]"
				>
					Open full size
				</a>
			</div>
			<div
				ref={stageRef}
				className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[var(--muted-bg)]"
			>
				{isLive ? (
					<iframe
						key={opening}
						src={`${liveUrl(opening)}&auto`}
						title={`GAIA's first launch: ${OPENINGS.find((o) => o.id === opening)?.label}`}
						allow="autoplay"
						sandbox="allow-scripts allow-same-origin allow-forms"
						width={SCREEN.width}
						height={SCREEN.height}
						className="origin-top-left border-0"
						// biome-ignore lint/style/noInlineStyles: scaled to its container
						style={{ transform: `scale(${scale})` }}
					/>
				) : (
					<button
						type="button"
						onClick={() => setIsLive(true)}
						aria-label="Try it live, with sound"
						className="group size-full cursor-pointer"
					>
						<Clip key={opening} opening={opening} />
						<span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-[13px] whitespace-nowrap text-white backdrop-blur-md transition-colors group-hover:bg-black/80">
							<HugeiconsIcon icon={PlayIcon} size={14} color="currentColor" />
							Try it live, with sound
						</span>
					</button>
				)}
			</div>
			<p className="text-[13px] text-[var(--text-ghost)]">
				Nothing here signs you in, and nothing you type leaves the page. Poke GAIA once it lands.
			</p>
		</div>
	);
}
