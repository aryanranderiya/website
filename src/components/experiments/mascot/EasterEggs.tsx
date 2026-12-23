'use client';

import { Cancel01Icon, HugeiconsIcon } from '@icons';
import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';
import { IconButton } from '../briefing/controls';
import { StageButton } from './tiles';

export type EggId = 'hat' | 'asleep' | 'game' | 'disguise';

const EGGS: readonly { title: string; how: string; id?: EggId; button?: string }[] = [
	{
		title: 'Hats off',
		how: 'Give it a hat and click it five times, fast. The hat flies off and lands crooked.',
		id: 'hat',
		button: 'Give it a hat',
	},
	{
		title: 'Upside down',
		how: 'Pick it up by the chin and hold it there. Its eyes slide down the screen.',
	},
	{
		title: 'Do not disturb',
		how: 'Put it to sleep, then click it. Between midnight and 6am it wakes up grumpy.',
		id: 'asleep',
		button: 'Put it to sleep',
	},
	{
		title: 'Bored',
		how: 'Leave it alone for a bit over a minute and it plays Pong or Snake in its own eyes. Come back and it looks caught.',
		id: 'game',
		button: 'Play now',
	},
	{
		title: 'In disguise',
		how: 'Type ↑ ↑ ↓ ↓ ← → ← → B A.',
		id: 'disguise',
		button: 'Just show me',
	},
];

function EggIcon() {
	return (
		<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
			<path
				d="M12 2.8c3.7 0 7 6 7 10.7a7 7 0 0 1-14 0C5 8.8 8.3 2.8 12 2.8Z M5.4 12.2l2.2 1.9 2.2-1.9 2.2 1.9 2.2-1.9 2.2 1.9 2.2-1.9"
				stroke="currentColor"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

/** Everything hidden in GAIA, for people who would rather be told. */
export function EasterEggs({ onTry }: { onTry: (egg: EggId) => void }) {
	return (
		<Dialog.Root>
			<Dialog.Trigger asChild>
				<StageButton>
					<EggIcon />
					Easter eggs
				</StageButton>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className="data-[state=open]:fade-in-0 data-[state=open]:animate-in fixed inset-0 z-[9998] bg-black/40" />
				<Dialog.Content
					className={cn(
						'fixed top-1/2 left-1/2 z-[9999] max-h-[85vh] w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2',
						'overflow-y-auto rounded-3xl bg-[var(--popover)] p-6 text-[var(--popover-foreground)] outline-none',
						'data-[state=open]:fade-in-0 data-[state=open]:animate-in'
					)}
				>
					<div className="flex items-start justify-between gap-4">
						<Dialog.Title className="text-[17px] font-medium">Easter eggs</Dialog.Title>
						<Dialog.Close asChild>
							<IconButton label="Close" className="-mt-1 -mr-1">
								<HugeiconsIcon icon={Cancel01Icon} size={14} />
							</IconButton>
						</Dialog.Close>
					</div>
					<Dialog.Description className="mt-1 text-[13px] text-[var(--text-ghost)]">
						Spoilers. Close this if you want to find them yourself.
					</Dialog.Description>
					<ul className="mt-5 flex flex-col gap-5">
						{EGGS.map(({ title, how, id, button }) => (
							<li key={title} className="text-[14px]">
								<p className="font-medium">{title}</p>
								<p className="mt-0.5 leading-relaxed text-[var(--text-secondary)]">{how}</p>
								{id && (
									<Dialog.Close asChild>
										<button
											type="button"
											onClick={() => onTry(id)}
											className="mt-1.5 cursor-pointer text-[13px] text-[var(--accent-blue)] hover:underline"
										>
											{button}
										</button>
									</Dialog.Close>
								)}
							</li>
						))}
					</ul>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
