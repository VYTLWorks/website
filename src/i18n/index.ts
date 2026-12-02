import { createI18n } from 'vue-i18n';
import { DEFAULT_LOCALE, Locale } from '#/i18n/locales.ts';
import { de } from '#/i18n/messages/de.ts';
import { en, type MessageSchema } from '#/i18n/messages/en.ts';
import { fr } from '#/i18n/messages/fr.ts';
import { nl } from '#/i18n/messages/nl.ts';

export type SiteI18n = ReturnType<typeof createSiteI18n>;

/** Creates one i18n instance per app, so each pre-rendered page gets its own locale. */
export function createSiteI18n(locale: Locale = DEFAULT_LOCALE) {
	return createI18n<[MessageSchema], Locale, false>({
		legacy: false,
		locale,
		fallbackLocale: DEFAULT_LOCALE,
		messages: {
			[Locale.EN]: en,
			[Locale.DE]: de,
			[Locale.NL]: nl,
			[Locale.FR]: fr,
		},
	});
}