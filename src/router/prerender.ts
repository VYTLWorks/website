import { POSTS } from '#/content/blog.ts';
import { CONTENT_PAGES } from '#/content/pages.ts';
import { SUPPORTED_LOCALES } from '#/i18n/locales.ts';

export const SITE_URL = 'https://vytl.works';

/** Static paths under `/:locale`, without the locale. `''` is the home page. */
export const LOCALIZED_STATIC_PATHS: readonly string[] = ['', ...CONTENT_PAGES, 'team', 'blog'];

/** Paths under `/:locale` that are generated from content, such as blog posts. */
export function listLocalizedContentPaths(): string[] {
	return POSTS.map((post) => `blog/${post.slug}`);
}

/**
 * The paths vite-ssg renders to static HTML. `/404` becomes `404.html`, which GitHub Pages
 * serves for every unknown path.
 */
export function listPrerenderPaths(): string[] {
	const localized = [...LOCALIZED_STATIC_PATHS, ...listLocalizedContentPaths()];

	return [
		'/',
		'/404',
		...SUPPORTED_LOCALES.flatMap((locale) =>
			localized.map((path) => (path ? `/${locale}/${path}` : `/${locale}`)),
		),
	];
}

export function buildSitemap(paths: string[]): string {
	const urls = paths
		.filter((path) => path !== '/' && path !== '/404')
		.map((path) => `\t<url><loc>${SITE_URL}${path}</loc></url>`)
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}