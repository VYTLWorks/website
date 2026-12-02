import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { POSTS } from '#/content/blog.ts';
import { CONTENT_PAGES } from '#/content/pages.ts';
import { SUPPORTED_LOCALES } from '#/i18n/locales.ts';

const IMAGE_PATTERN = /!\[[^\]]*\]\((\S+)/g;

function readMarkdown(path: string): string {
	return readFileSync(path, 'utf8');
}

function listImages(markdown: string): string[] {
	return [...markdown.matchAll(IMAGE_PATTERN)].map((match) => match[1] ?? '');
}

describe('content pages', () => {
	it.each(CONTENT_PAGES)('%s has text in every language, and its images exist', (page) => {
		for (const locale of SUPPORTED_LOCALES) {
			const path = `src/content/pages/${page}/${locale}.md`;

			expect(existsSync(path), path).toBe(true);

			for (const image of listImages(readMarkdown(path))) {
				expect(existsSync(`public${image}`), image).toBe(true);
			}
		}
	});
});

describe('blog manifest', () => {
	it('gives every post a unique slug and a valid date', () => {
		const slugs = POSTS.map((post) => post.slug);

		expect(new Set(slugs).size).toBe(slugs.length);

		for (const post of POSTS) {
			expect(post.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
			expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(Number.isNaN(Date.parse(post.date))).toBe(false);
		}
	});

	it.each(POSTS.map((post) => [post.slug, post] as const))(
		'%s has text in every language',
		(slug, post) => {
			for (const locale of SUPPORTED_LOCALES) {
				expect(existsSync(`src/content/blog/${slug}/${locale}.md`), locale).toBe(true);
				expect(post.locales[locale].title.trim()).not.toBe('');
				expect(post.locales[locale].description.trim()).not.toBe('');
				expect(post.locales[locale].coverAlt.trim()).not.toBe('');
			}
		},
	);

	it.each(POSTS.map((post) => [post.slug, post] as const))(
		'%s lists every asset it uses, and each exists',
		(slug, post) => {
			const used = new Set([
				post.cover.src,
				...SUPPORTED_LOCALES.flatMap((locale) =>
					listImages(readMarkdown(`src/content/blog/${slug}/${locale}.md`)),
				),
			]);

			expect([...used].filter((asset) => !post.assets.includes(asset))).toEqual([]);

			for (const asset of post.assets) {
				expect(existsSync(`public${asset}`), asset).toBe(true);
			}
		},
	);
});