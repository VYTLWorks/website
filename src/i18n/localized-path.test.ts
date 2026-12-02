import { describe, expect, it } from 'vitest';
import { Locale } from '#/i18n/locales.ts';
import { localizePath } from '#/i18n/localized-path.ts';

describe('localizePath', () => {
	it('swaps the locale segment', () => {
		expect(localizePath('/en/technology', Locale.DE)).toBe('/de/technology');
	});

	it('keeps the query and the hash', () => {
		expect(localizePath('/nl/blog?tag=news#top', Locale.FR)).toBe('/fr/blog?tag=news#top');
	});

	it('prefixes a path without a locale', () => {
		expect(localizePath('/missing', Locale.NL)).toBe('/nl/missing');
	});

	it('localizes the root', () => {
		expect(localizePath('/', Locale.EN)).toBe('/en');
	});
});