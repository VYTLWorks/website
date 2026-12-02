export enum Locale {
	EN = 'en',
	DE = 'de',
	NL = 'nl',
	FR = 'fr',
}

export const DEFAULT_LOCALE = Locale.EN;

export const SUPPORTED_LOCALES: readonly Locale[] = [Locale.EN, Locale.DE, Locale.NL, Locale.FR];

/** Each language is named in that language, so a reader finds their own. */
export const LOCALE_NAMES: Record<Locale, string> = {
	[Locale.EN]: 'English',
	[Locale.DE]: 'Deutsch',
	[Locale.NL]: 'Nederlands',
	[Locale.FR]: 'Français',
};

/** The BCP 47 tag for `<html lang>`, `hreflang` and `Intl` formatting. */
export const LOCALE_TAGS: Record<Locale, string> = {
	[Locale.EN]: 'en-GB',
	[Locale.DE]: 'de-DE',
	[Locale.NL]: 'nl-NL',
	[Locale.FR]: 'fr-FR',
};

export const LOCALE_COOKIE = 'nf_lang';

export function isSupportedLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Picks the locale for a visitor: the one they chose before (the cookie), then the first
 * browser language we support, then English.
 */
export function resolvePreferredLocale(
	cookieLocale: string | undefined,
	browserLanguages: readonly string[],
): Locale {
	if (isSupportedLocale(cookieLocale)) {
		return cookieLocale;
	}

	for (const language of browserLanguages) {
		const base = language.toLowerCase().split('-')[0];

		if (isSupportedLocale(base)) {
			return base;
		}
	}

	return DEFAULT_LOCALE;
}

export function readLocaleCookie(cookie: string): string | undefined {
	const entry = cookie.split('; ').find((part) => part.startsWith(`${LOCALE_COOKIE}=`));

	return entry?.slice(LOCALE_COOKIE.length + 1);
}

export function writeLocaleCookie(locale: Locale): void {
	document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}