import { describe, expect, it } from 'vitest';
import { buildSitemap, SITE_URL } from '#/router/prerender.ts';

describe('buildSitemap', () => {
	it('lists every path except the 404 page', () => {
		const sitemap = buildSitemap(['/', '/404']);

		expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
		expect(sitemap).not.toContain('/404');
	});
});