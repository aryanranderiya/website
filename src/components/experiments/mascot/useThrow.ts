import { type RefObject, useEffect } from 'react';
import type { MascotPlayer } from './player';

/** The box GAIA can be thrown around in. */
export const ROOM = 'data-mascot-room';

const GRAB_PX = 7;
const GRAVITY = 2600;
/** Slower than this it is only rolling. */
const RUSHING = 2400;
const TURN = Math.PI * 2;

/** The same angle, as close to upright as it goes. */
const near = (angle: number) => angle - Math.round(angle / TURN) * TURN;

/**
 * Pick GAIA up, swing it by where it was grabbed, and let go: it flies, bounces off the
 * walls and rolls back to its place, upright.
 */
export function useThrow(
	ballRef: RefObject<HTMLElement | null>,
	player: MascotPlayer | null,
	size: number,
	enabled: boolean
) {
	useEffect(() => {
		const ball = ballRef.current;
		if (!enabled || !ball || !player) return;
		const r = size / 2;
		let x = 0;
		let y = 0;
		let vx = 0;
		let vy = 0;
		let angle = 0;
		let spin = 0;
		let mode: 'home' | 'held' | 'loose' = 'home';
		let grab = { x: 0, y: 0 };
		let hand = { x: 0, y: 0, vx: 0, vy: 0, seen: 0 };
		let start = { x: 0, y: 0 };
		let isDown = false;
		let frame = 0;
		let last = 0;
		let walls = { left: 0, right: 0, top: 0 };

		const middle = () => {
			const box = ball.getBoundingClientRect();
			return { x: box.left + r - x, y: box.top + r - y };
		};
		const place = () => {
			ball.style.transform = x || y ? `translate(${x}px, ${y}px)` : '';
			const speed = Math.hypot(vx, vy);
			player.carry({
				held: mode === 'held',
				rush: mode === 'loose' || mode === 'held' ? Math.min(1, speed / RUSHING) : 0,
				tumble: angle,
			});
		};

		const swing = (dt: number) => {
			// The hand is the pivot; the ball hangs from where it was grabbed.
			const c = Math.cos(angle);
			const s = Math.sin(angle);
			const armX = -(grab.x * c - grab.y * s);
			const armY = -(grab.x * s + grab.y * c);
			const arm = Math.hypot(armX, armY);
			const nextX = hand.x + armX;
			const nextY = hand.y + armY;
			vx += ((nextX - x) / dt - vx) * 0.35;
			vy += ((nextY - y) / dt - vy) * 0.35;
			x = nextX;
			y = nextY;
			if (arm > r * 0.22) {
				// Gravity pulls it below the hand, and a quick hand leaves it trailing.
				const pull = armX * GRAVITY - (armX * hand.vy - armY * hand.vx) * 5;
				spin += (pull / (arm * arm + r * r * 0.5)) * dt;
				spin *= Math.exp(-2.6 * dt);
			} else {
				spin += (-near(angle) * 60 - spin * 9) * dt;
			}
			angle += spin * dt;
			hand.vx *= Math.exp(-14 * dt);
			hand.vy *= Math.exp(-14 * dt);
		};

		const fly = (dt: number) => {
			const grounded = y >= -0.5 && Math.abs(vy) < 40;
			if (grounded) {
				y = 0;
				vy = 0;
				// Rolls back without slipping, and is upright when it gets there.
				vx += (-x * 34 - vx * 5.2) * dt;
				x += vx * dt;
				const upright = Math.round((angle - x / r) / TURN) * TURN + x / r;
				angle += (upright - angle) * Math.min(1, dt * 5) + (vx / r) * dt;
				spin = vx / r;
				if (Math.abs(x) < 0.4 && Math.abs(vx) < 4 && Math.abs(near(angle)) < 0.01) {
					x = 0;
					vx = 0;
					angle = 0;
					spin = 0;
					mode = 'home';
				}
				return;
			}
			vy += GRAVITY * dt;
			x += vx * dt;
			y += vy * dt;
			angle += spin * dt;
			if (y > 0) {
				y = 0;
				vy *= -0.38;
				vx *= 0.86;
				spin += (vx / r - spin) * 0.6;
			}
			if (y < walls.top) {
				y = walls.top;
				vy *= -0.4;
			}
			if (x < walls.left || x > walls.right) {
				x = Math.max(walls.left, Math.min(walls.right, x));
				vx *= -0.55;
				spin *= -0.5;
			}
		};

		const step = (now: number) => {
			const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
			last = now;
			for (let i = 0; i < 4; i++) {
				if (mode === 'held') swing(dt / 4);
				else if (mode === 'loose') fly(dt / 4);
			}
			place();
			frame = mode === 'home' ? 0 : requestAnimationFrame(step);
		};
		const run = () => {
			if (frame) return;
			last = performance.now();
			frame = requestAnimationFrame(step);
		};

		const onDown = (event: PointerEvent) => {
			if (event.button !== 0) return;
			start = { x: event.clientX, y: event.clientY };
			isDown = true;
		};
		const onMove = (event: PointerEvent) => {
			if (!isDown || !(event.buttons & 1)) return;
			const home = middle();
			const to = { x: event.clientX - home.x, y: event.clientY - home.y };
			if (mode !== 'held') {
				if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < GRAB_PX) return;
				const room = ball.closest(`[${ROOM}]`)?.getBoundingClientRect();
				if (room) {
					walls = {
						left: Math.min(0, room.left + r - home.x),
						right: Math.max(0, room.right - r - home.x),
						top: Math.min(0, room.top + r - home.y),
					};
				}
				// Where it was grabbed, on the ball itself.
				const c = Math.cos(-angle);
				const s = Math.sin(-angle);
				const dx = to.x - x;
				const dy = to.y - y;
				grab = { x: dx * c - dy * s, y: dx * s + dy * c };
				hand = { ...to, vx: 0, vy: 0, seen: event.timeStamp };
				mode = 'held';
				ball.setPointerCapture(event.pointerId);
				player.press('mouseup', event);
				run();
				return;
			}
			const dt = Math.max(0.004, (event.timeStamp - hand.seen) / 1000);
			const vX = (to.x - hand.x) / dt;
			const vY = (to.y - hand.y) / dt;
			hand = {
				...to,
				vx: hand.vx + (vX - hand.vx) * 0.5,
				vy: hand.vy + (vY - hand.vy) * 0.5,
				seen: event.timeStamp,
			};
		};
		const onUp = (event: PointerEvent) => {
			isDown = false;
			if (ball.hasPointerCapture(event.pointerId)) ball.releasePointerCapture(event.pointerId);
			if (mode !== 'held') return;
			mode = 'loose';
			const cap = 3200;
			vx = Math.max(-cap, Math.min(cap, vx));
			vy = Math.max(-cap, Math.min(cap, vy));
			spin = Math.max(-16, Math.min(16, spin + vx / r / 3));
		};

		ball.addEventListener('pointerdown', onDown);
		ball.addEventListener('pointermove', onMove);
		ball.addEventListener('pointerup', onUp);
		ball.addEventListener('pointercancel', onUp);
		return () => {
			ball.removeEventListener('pointerdown', onDown);
			ball.removeEventListener('pointermove', onMove);
			ball.removeEventListener('pointerup', onUp);
			ball.removeEventListener('pointercancel', onUp);
			cancelAnimationFrame(frame);
			ball.style.transform = '';
			player.carry({ held: false, rush: 0, tumble: 0 });
		};
	}, [ballRef, player, size, enabled]);
}
