import manifest from '#/content/blog/posts.json' with { type: 'json' };
import type { Locale } from '#/i18n/locales.ts';

export interface PostImage {
	/** A path under `public/`. */
	src: string;
	width: number;
	height: number;
}

export interface PostText {
	title: string;
	/** One or two sentences for the list of posts and the meta description. */
	description: string;
	coverAlt: string;
}

/**
 * A post of the blog, as `content/blog/posts.json` lists it. Its text is Markdown under
 * `content/blog/<slug>/<locale>.md`, and `assets` lists every file under `public/` it uses.
 */
export interface BlogPost {
	slug: string;
	/** The slugs the post had on the previous site, which redirect to it. */
	legacySlugs: readonly string[];
	/** The day it was published, as `YYYY-MM-DD`. */
	date: string;
	cover: PostImage;
	assets: readonly string[];
	locales: Record<Locale, PostText>;
}

/** Every post, newest first. */
export const POSTS: readonly BlogPost[] = [...(manifest.posts satisfies BlogPost[])].sort(
	(left, right) => right.date.localeCompare(left.date),
);

export function findPost(slug: string): BlogPost | undefined {
	return POSTS.find((post) => post.slug === slug);
}

/** The slug of the post that had `slug` on the previous site, or `slug` itself. */
export function findPostByLegacySlug(slug: string): string {
	return POSTS.find((post) => post.legacySlugs.includes(slug))?.slug ?? slug;
}