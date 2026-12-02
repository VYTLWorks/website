import { describe, expect, it } from 'vitest';
import { Locale, readLocaleCookie, resolvePreferredLocale } from '#/i18n/locales.ts';

describe('resolvePreferredLocale', () => {
	it('prefers the locale the visitor chose before', () => {
		expect(resolvePreferredLocale('fr', ['de-DE'])).toBe(Locale.FR);
	});

	it('falls back to the first supported browser language', () => {
		expect(resolvePreferredLocale(undefined, ['es-ES', 'nl-BE', 'de'])).toBe(Locale.NL);
	});

	it('ignores an unsupported cookie value', () => {
		expect(resolvePreferredLocale('xx', ['de-AT'])).toBe(Locale.DE);
	});

	it('falls back to English', () => {
		expect(resolvePreferredLocale(undefined, ['ja-JP'])).toBe(Locale.EN);
	});
});

describe('readLocaleCookie', () => {
	it('reads the locale from a cookie string', () => {
		expect(readLocaleCookie('a=1; nf_lang=de; b=2')).toBe('de');
	});

	it('returns undefined without the cookie', () => {
		expect(readLocaleCookie('a=1')).toBeUndefined();
	});
});