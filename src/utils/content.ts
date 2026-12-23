export function slugOf(entry: { id: string }): string {
	return entry.id.replace(/\.mdx?$/, '');
}

/** The picture that stands for a post: its cover, or the first image in it. */
export function postImage(post: { data: { cover?: string }; body?: string }): string | undefined {
	return (
		post.data.cover ?? post.body?.match(/\/images\/[\w./-]+\.(?:webp|avif|png|jpe?g|gif)/i)?.[0]
	);
}
