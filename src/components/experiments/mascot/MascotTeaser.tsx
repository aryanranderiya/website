'use client';

import { HugeiconsIcon, ShuffleIcon } from '@icons';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { cardClass } from '../briefing/controls';
import type { MascotActivity } from './activity';
import { MascotStage } from './MascotStage';
import { DEFAULT_MASCOT } from './mascot';
import { surpriseLook } from './surpriseLook';
import { THEMES, themeIcon, wearTheme } from './themes';
import { StageButton, Tile } from './tiles';

const BALL_PX = 190;
const IDLE: MascotActivity = { state: 'idle' };

/** The experiment, small enough to sit inside a post: the live mascot and its themes. */
export default function MascotTeaser() {
	const [look, setLook] = useState(DEFAULT_MASCOT);
	const [activity, setActivity] = useState(IDLE);
	const [theme, setTheme] = useState<string | null>('gaia');

	return (
		<div className={cn(cardClass, 'not-prose relative isolate overflow-hidden')}>
			<div className="absolute top-3 right-3 z-10 flex">
				<StageButton
					onClick={() => {
						setLook(surpriseLook(look));
						setActivity(IDLE);
						setTheme(null);
					}}
				>
					<HugeiconsIcon icon={ShuffleIcon} size={14} />
					Shuffle
				</StageButton>
			</div>
			<div className="flex h-[390px] justify-center pt-[130px]">
				<MascotStage look={look} activity={activity} size={BALL_PX} />
			</div>
			<fieldset className="relative grid grid-cols-6 gap-1.5 p-3 sm:grid-cols-9">
				<legend className="sr-only">Themes</legend>
				{THEMES.map((t) => (
					<Tile
						key={t.id}
						label={t.label}
						src={themeIcon(t.id)}
						isOn={theme === t.id}
						onClick={() => {
							setLook(wearTheme(t));
							setActivity(t.activity ?? IDLE);
							setTheme(t.id);
						}}
					/>
				))}
			</fieldset>
		</div>
	);
}
