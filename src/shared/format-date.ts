import { LOCALE_TAGS, type Locale } from '#/i18n/locales.ts';

/** A `YYYY-MM-DD` day written out in `locale`, such as 27 February 2026. */
export function formatDay(day: string, locale: Locale): string {
	return new Intl.DateTimeFormat(LOCALE_TAGS[locale], {
		dateStyle: 'long',
		timeZone: 'UTC',
	}).format(new Date(`${day}T00:00:00Z`));
}