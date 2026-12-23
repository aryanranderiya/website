'use client';

import { LazyMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { HoverPreview, useHoverPreview } from '@/components/ui/hover-preview';

const loadFeatures = () => import('@/lib/motion-features').then((mod) => mod.default);

export interface BlogPost {
	slug: string;
	title: string;
	date: string;
	description: string;
	featured?: boolean;
	/** Shown beside the row while it is hovered. */
	image?: string;
}

const EASE = [0.19, 1, 0.22, 1] as const;

function formatDate(dateStr: string): string {
	return new Date(dateStr).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	});
}

export default function BlogList({
	posts,
	animateDelay = true,
}: {
	posts: BlogPost[];
	animateDelay?: boolean;
}) {
	const { hovered, show, hide } = useHoverPreview();
	if (posts.length === 0) {
		return <p className="mt-8 text-sm text-[var(--text-muted)]">No posts yet. Check back soon.</p>;
	}

	return (
		<LazyMotion features={loadFeatures}>
			<div className="dim-list blog-list">
				{posts.map((post, i) => (
					<m.div
						key={post.slug}
						initial={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
						whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
						viewport={{ once: true, margin: '-40px' }}
						transition={{
							duration: 0.4,
							ease: EASE,
							delay: animateDelay ? Math.min(i, 5) * 0.05 : 0,
						}}
					>
						<a
							href={`/${post.slug}`}
							onMouseEnter={(e) => show(post, i, e.currentTarget)}
							onMouseLeave={hide}
							className="dim-list-row group/item -mx-2 flex items-center gap-[14px] border-b border-[var(--border)] px-2 py-[10px] no-underline"
						>
							<div className="flex min-w-0 flex-1 items-center gap-2">
								<span
									// biome-ignore lint/style/noInlineStyles: view-transition-name must be unique per slug
									style={{ viewTransitionName: `blog-title-${post.slug}` }}
									className="truncate text-[13px] font-medium tracking-[-0.01em] text-[var(--text-secondary)] transition-colors duration-150 group-hover/item:text-[var(--text-primary)]"
								>
									{post.title}
								</span>
								{post.featured && (
									<span className="shrink-0 rounded-full bg-[var(--muted-bg)] px-1.5 py-[2px] text-[10px] font-normal tracking-[0.02em] text-[var(--text-ghost)]">
										Featured
									</span>
								)}
							</div>

							<time
								// biome-ignore lint/style/noInlineStyles: view-transition-name must be unique per slug
								style={{ viewTransitionName: `blog-date-${post.slug}` }}
								className="shrink-0 text-[13px] text-[var(--text-ghost)]"
							>
								{formatDate(post.date)}
							</time>
						</a>
					</m.div>
				))}
			</div>
			<HoverPreview hovered={hovered} />
			<style>{`
				.blog-list > div:last-child .dim-list-row { border-bottom: 0; }
			`}</style>
		</LazyMotion>
	);
}
