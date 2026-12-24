/** Run once the page has loaded and the browser has nothing better to do. */
export function whenQuiet(run: () => void): () => void {
	const stop = new AbortController();
	const wait = () => {
		// Safari has no idle callback.
		if (!('requestIdleCallback' in window)) {
			const timer = setTimeout(run, 200);
			stop.signal.addEventListener('abort', () => clearTimeout(timer));
			return;
		}
		const idle = requestIdleCallback(run, { timeout: 2000 });
		stop.signal.addEventListener('abort', () => cancelIdleCallback(idle));
	};
	if (document.readyState === 'complete') wait();
	else window.addEventListener('load', wait, { once: true, signal: stop.signal });
	return () => stop.abort();
}
