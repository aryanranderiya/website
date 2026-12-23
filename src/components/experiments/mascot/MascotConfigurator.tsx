'use client';

import { HugeiconsIcon, ShuffleIcon } from '@icons';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import {
	cardClass,
	Field,
	GroupLabel,
	inputClass,
	Section,
	Swatches,
	TextOptions,
} from '../briefing/controls';
import {
	ACTION_GROUPS,
	actionThumb,
	activityOf,
	inWords,
	MASCOT_SKIES,
	type MascotActivity,
} from './activity';
import { NAME_BADGE } from './badgeName';
import { accessoriesIn, accessoryThumb, skinThumb } from './composeLook';
import { EasterEggs, type EggId } from './EasterEggs';
import type { MascotExtras } from './extras';
import { type AccessorySlot, MASCOT_SKINS } from './lookCatalog';
import { MascotStage } from './MascotStage';
import {
	ACCESSORY_SLOTS,
	DEFAULT_MASCOT,
	EYE_COLOURS,
	EYE_STYLES,
	MASCOT_NAME_MAX_LENGTH,
	type MascotLook,
	SKIN_GROUPS,
} from './mascot';
import { PlayControls, pictureOf } from './PlayControls';
import { surpriseLook } from './surpriseLook';
import { THEMES, themeIcon, wearTheme } from './themes';
import { StageButton, Tile, Tiles } from './tiles';
import { ROOM } from './useThrow';

const BALL_PX = 270;
const IDLE: MascotActivity = { state: 'idle' };
/** The eye colour that follows the skin. */
const OWN_COLOUR = 'own';

const asOption = (id: string) => ({ id, label: inWords(id) });

const SECRET =
	'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'.split(' ');

/** The old cheat code, typed anywhere on the page. */
function useSecretCode(onCode: () => void) {
	const run = useEffectEvent(onCode);
	useEffect(() => {
		let typed: string[] = [];
		const onKey = (event: KeyboardEvent) => {
			typed = [...typed, event.key].slice(-SECRET.length);
			if (typed.join(' ').toLowerCase() === SECRET.join(' ').toLowerCase()) run();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);
}

/** GAIA's own animation, in any skin, with anything on, doing anything it can do. */
export default function MascotConfigurator() {
	const [look, setLook] = useState<MascotLook>(DEFAULT_MASCOT);
	const [activity, setActivity] = useState(IDLE);
	const [theme, setTheme] = useState<string | null>('gaia');
	const [extras, setExtras] = useState<MascotExtras>({});
	const extend = (patch: Partial<MascotExtras>) => {
		// Whatever comes next ends the game it was playing.
		setExtras((now) => ({ ...now, game: undefined, ...patch }));
		// A prop of its own would be in the way.
		if (patch.held || patch.sign || patch.face || patch.game) setActivity(IDLE);
	};
	/** An action starts with empty hands. */
	const act = (next: MascotActivity) => {
		setActivity(next);
		setExtras((now) => ({ energy: now.energy, mood: now.mood }));
	};
	const drops = useRef(0);
	/** A change by hand is no longer the theme it started from. */
	const change = (patch: Partial<MascotLook>) => {
		setLook((now) => ({ ...now, ...patch }));
		setTheme(null);
	};
	const reset = () => {
		setLook(DEFAULT_MASCOT);
		setActivity(IDLE);
		setTheme('gaia');
		setExtras({});
	};
	const disguise = () => change({ gag: 'silly-disguise', eyewear: undefined });
	useSecretCode(disguise);
	/** Set the stage for an easter egg; a game or a disguise starts at once. */
	const tryEgg = (egg: EggId) => {
		act(egg === 'asleep' ? { state: 'asleep' } : IDLE);
		if (egg === 'hat') change({ headwear: 'santa', gag: undefined });
		if (egg === 'disguise') disguise();
		if (egg === 'game') {
			drops.current -= 1;
			extend({ game: { kind: 'snake', turn: drops.current } });
		}
	};
	const toggle = (slot: AccessorySlot, id: string) =>
		change({ [slot]: look[slot] === id ? undefined : id });
	const skin = MASCOT_SKINS[look.skin];

	return (
		<div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_320px]">
			<div className="flex min-w-0 flex-col gap-5 md:sticky md:top-8">
				{/* biome-ignore lint/a11y/noStaticElementInteractions: dropping a file is an extra; the sidebar has a button for it */}
				<div
					{...{ [ROOM]: '' }}
					className={cn(
						cardClass,
						'relative isolate flex h-[520px] justify-center overflow-hidden pt-[170px]'
					)}
					onDragOver={(event) => {
						event.preventDefault();
						// The browser sends no pointer moves during a drag.
						window.dispatchEvent(
							new PointerEvent('pointermove', { clientX: event.clientX, clientY: event.clientY })
						);
						if (extras.mood !== 'hopeful') extend({ mood: 'hopeful' });
					}}
					onDragLeave={() => extend({ mood: undefined })}
					onDrop={(event) => {
						event.preventDefault();
						const file = event.dataTransfer.files[0];
						drops.current -= 1;
						extend({
							mood: undefined,
							held: file && { src: pictureOf(file), how: 'drop', turn: drops.current },
						});
					}}
				>
					<div className="absolute top-3 left-3 z-10">
						<EasterEggs onTry={tryEgg} />
					</div>
					<div className="absolute top-3 right-3 flex">
						<StageButton
							onClick={() => {
								setLook(surpriseLook(look));
								setTheme(null);
							}}
						>
							<HugeiconsIcon icon={ShuffleIcon} size={14} />
							Shuffle
						</StageButton>
						<StageButton onClick={reset}>Reset</StageButton>
					</div>
					<MascotStage look={look} activity={activity} size={BALL_PX} extras={extras} canThrow />
				</div>
				<p className="text-center text-[13px] text-[var(--text-ghost)]">
					Throw it, stroke it, spin it, or drop a file on it.
				</p>
			</div>

			<aside className="flex min-w-0 flex-col gap-2">
				<GroupLabel>Themes</GroupLabel>
				<div className={cn(cardClass, 'p-3')}>
					<Tiles label="Themes">
						{THEMES.map((t) => (
							<Tile
								key={t.id}
								label={t.label}
								src={themeIcon(t.id)}
								isOn={theme === t.id}
								onClick={() => {
									setLook(wearTheme(t, look.name));
									setActivity(t.activity ?? IDLE);
									setTheme(t.id);
								}}
							/>
						))}
					</Tiles>
				</div>

				<GroupLabel>Actions</GroupLabel>
				<div className={cardClass}>
					{ACTION_GROUPS.map(({ label, states }, i) => (
						<Section
							key={label}
							title={label}
							hint={states.includes(activity.state) ? inWords(activity.state) : undefined}
							open={i === 0}
						>
							<Tiles label={label}>
								{states.map((state) => (
									<Tile
										key={state}
										label={inWords(state)}
										src={actionThumb(state)}
										isOn={activity.state === state}
										onClick={() => act(activity.state === state ? IDLE : activityOf(state))}
									/>
								))}
							</Tiles>
							{states.includes('weather') && activity.state === 'weather' && (
								<div className="pt-3">
									<TextOptions
										label="Weather"
										options={MASCOT_SKIES.map(asOption)}
										value={activity.sky ?? 'sunny'}
										onChange={(id) =>
											setActivity(
												activityOf(
													'weather',
													MASCOT_SKIES.find((s) => s === id)
												)
											)
										}
									/>
								</div>
							)}
						</Section>
					))}
				</div>

				<PlayControls extras={extras} onChange={extend} />

				<GroupLabel>Face</GroupLabel>
				<div className={cn(cardClass, 'flex flex-col gap-2 px-4 py-3')}>
					<Field label="Eyes">
						<TextOptions
							label="Eyes"
							options={[...EYE_STYLES]}
							value={look.eye_style}
							onChange={(id) => change({ eye_style: id === 'pixel' ? 'pixel' : 'smooth' })}
						/>
					</Field>
					<Field label="Colour">
						<Swatches
							label="Eye colour"
							options={[
								{
									id: OWN_COLOUR,
									label: 'Match the skin',
									ground: skin.colours.eyeRim,
									ink: skin.colours.edgeDark,
								},
								...EYE_COLOURS.map(({ id, label, rim, light }) => ({
									id,
									label,
									ground: rim,
									ink: light,
								})),
							]}
							value={look.eye_colour ?? OWN_COLOUR}
							onChange={(id) => change({ eye_colour: EYE_COLOURS.find((c) => c.id === id)?.id })}
						/>
					</Field>
					<Field label="Name">
						{/* The badge is where a name shows, so typing one puts it on. */}
						<input
							aria-label="Name"
							value={look.name ?? ''}
							maxLength={MASCOT_NAME_MAX_LENGTH}
							placeholder="GAIA"
							onChange={(e) => {
								change({ name: e.target.value, gag: NAME_BADGE });
								// A prop would cover the badge.
								setActivity(IDLE);
							}}
							className={cn(inputClass, '-ml-2 w-full')}
						/>
					</Field>
				</div>

				<GroupLabel>Skins</GroupLabel>
				<div className={cardClass}>
					{SKIN_GROUPS.map(({ label, skins }, i) => (
						<Section
							key={label}
							title={label}
							hint={skins.includes(look.skin) ? skin.label : undefined}
							open={i === 0}
						>
							<Tiles label={label}>
								{skins.map((id) => (
									<Tile
										key={id}
										label={MASCOT_SKINS[id].label}
										src={skinThumb(id)}
										isOn={look.skin === id}
										onClick={() => change({ skin: id })}
									/>
								))}
							</Tiles>
						</Section>
					))}
				</div>

				<GroupLabel>Accessories</GroupLabel>
				<div className={cardClass}>
					{ACCESSORY_SLOTS.map(({ slot, label }, i) => {
						const worn = look[slot];
						return (
							<Section
								key={slot}
								title={label}
								hint={worn && accessoriesIn(slot)[worn].label}
								open={i === 0}
							>
								<Tiles label={label}>
									{Object.entries(accessoriesIn(slot)).map(([id, accessory]) => (
										<Tile
											key={id}
											label={accessory.label}
											src={accessoryThumb(slot, id)}
											isOn={worn === id}
											onClick={() => toggle(slot, id)}
										/>
									))}
								</Tiles>
							</Section>
						);
					})}
				</div>
			</aside>
		</div>
	);
}
