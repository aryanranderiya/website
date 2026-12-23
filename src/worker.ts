import { handle } from '@astrojs/cloudflare/handler';

type Handler = typeof handle;

/** The first and last byte asked for; null when the header is one to ignore, as the spec allows. */
function byteRange(header: string, size: number): { start: number; end: number } | null {
	const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(header.trim()) ?? [];
	if (!from && !to) return null;
	if (!from) return { start: Math.max(0, size - Number(to)), end: size - 1 };
	const end = to ? Math.min(Number(to), size - 1) : size - 1;
	return to && Number(to) < Number(from) ? null : { start: Number(from), end };
}

/**
 * Cloudflare's static files always come whole, but Safari on iPhone plays a
 * video only when it can ask for parts of it.
 */
async function partOf(whole: Response, header: string): Promise<Response> {
	const bytes = await whole.arrayBuffer();
	const size = bytes.byteLength;
	const range = byteRange(header, size);
	const headers = new Headers(whole.headers);
	headers.set('Accept-Ranges', 'bytes');
	if (!range) return new Response(bytes, { headers });
	if (range.start >= size) {
		return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
	}
	const part = bytes.slice(range.start, range.end + 1);
	headers.set('Content-Range', `bytes ${range.start}-${range.end}/${size}`);
	headers.set('Content-Length', String(part.byteLength));
	return new Response(part, { status: 206, headers });
}

// Only videos come here ahead of the static files: see run_worker_first in wrangler.jsonc.
export default {
	async fetch(...[request, env, context]: Parameters<Handler>): Promise<Response> {
		const range = request.headers.get('Range');
		const isVideo = new URL(request.url).pathname.endsWith('.mp4');
		if (!isVideo || !range || request.method !== 'GET') return handle(request, env, context);

		const whole = await env.ASSETS.fetch(new Request(request.url));
		const ifRange = request.headers.get('If-Range');
		const isStale = ifRange !== null && ifRange !== whole.headers.get('ETag');
		return whole.status === 200 && !isStale ? partOf(whole, range) : whole;
	},
};
