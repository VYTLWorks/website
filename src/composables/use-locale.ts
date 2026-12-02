import { computed, type ComputedRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { isSupportedLocale, DEFAULT_LOCALE, type Locale } from '#/i18n/locales.ts';

/** The locale of the current page. */
export function useLocale(): ComputedRef<Locale> {
	const { locale } = useI18n();

	return computed<Locale>(() => (isSupportedLocale(locale.value) ? locale.value : DEFAULT_LOCALE));
}