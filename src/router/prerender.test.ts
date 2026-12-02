import { describe, expect, it } from 'vitest';
import { POSTS } from '#/content/blog.ts';
import { SUPPORTED_LOCALES } from '#/i18n/locales.ts';
import {
	buildSitemap,
	LOCALIZED_STATIC_PATHS,
	listLocalizedContentPaths,
	listPrerenderPaths,
	SITE_URL,
} from '#/router/prerender.ts';
import { routes } from '#/router/routes.ts';

describe('listPrerenderPaths', () => {
	it('renders the home page in every locale', () => {
		const paths = listPrerenderPaths();

		for (const locale of SUPPORTED_LOCALES) {
			expect(paths).toContain(`/${locale}`);
		}
	});

	it('lists every static page under the locale route', () => {
		const localeRoute = routes.find((route) => route.path.startsWith('/:locale'));
		const staticChildPaths = (localeRoute?.children ?? [])
			.filter((child) => !child.redirect)
			.map((child) => child.path)
			.filter((path) => !path.includes(':'));

		expect([...staticChildPaths].sort()).toEqual([...LOCALIZED_STATIC_PATHS].sort());
	});
});

describe('listLocalizedContentPaths', () => {
	it('renders every blog post', () => {
		expect(listLocalizedContentPaths()).toEqual(POSTS.map((post) => `blog/${post.slug}`));
	});
});

describe('buildSitemap', () => {
	it('lists localized pages but not the redirect or the 404 page', () => {
		const sitemap = buildSitemap(['/', '/404', '/en']);

		expect(sitemap).toContain(`<loc>${SITE_URL}/en</loc>`);
		expect(sitemap).not.toContain(`<loc>${SITE_URL}/</loc>`);
		expect(sitemap).not.toContain('/404');
	});
});