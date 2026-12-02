import type { ContentPage } from '#/content/pages.ts';
import { DEFAULT_LOCALE, type Locale } from '#/i18n/locales.ts';

type HtmlLoader = () => Promise<string>;

// Each file becomes a chunk of its own, so a page loads only its language.
const PAGE_LOADERS = import.meta.glob<string>('/src/content/pages/*/*.md', { import: 'default' });
const POST_LOADERS = import.meta.glob<string>('/src/content/blog/*/*.md', { import: 'default' });

function pick(
	loaders: Record<string, HtmlLoader>,
	folder: string,
	locale: Locale,
): HtmlLoader | undefined {
	return loaders[`${folder}/${locale}.md`] ?? loaders[`${folder}/${DEFAULT_LOCALE}.md`];
}

/** The HTML of a content page, in English when the page has no text in `locale`. */
export async function loadPage(page: ContentPage, locale: Locale): Promise<string> {
	const loader = pick(PAGE_LOADERS, `/src/content/pages/${page}`, locale);

	return loader ? loader() : '';
}

/** The HTML of a blog post, or `null` when no post has `slug`. */
export async function loadPost(slug: string, locale: Locale): Promise<string | null> {
	const loader = pick(POST_LOADERS, `/src/content/blog/${slug}`, locale);

	return loader ? loader() : null;
}