import { isSupportedLocale, type Locale } from '#/i18n/locales.ts';

/** Swaps the locale segment of a path, or prefixes one when the path has none. */
export function localizePath(path: string, locale: Locale): string {
	const [pathname, suffix = ''] = splitSuffix(path);
	const segments = pathname.split('/').filter(Boolean);

	if (isSupportedLocale(segments[0])) {
		segments.shift();
	}

	return `/${[locale, ...segments].join('/')}${suffix}`;
}

function splitSuffix(path: string): [string, string?] {
	const index = path.search(/[?#]/);

	return index === -1 ? [path] : [path.slice(0, index), path.slice(index)];
}