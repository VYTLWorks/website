<template>
	<main id="main">
		<h1>{{ t('localeRedirect.title') }}</h1>
		<ul>
			<li v-for="locale in SUPPORTED_LOCALES" :key="locale">
				<router-link
					:to="{ name: SiteRoute.HOME, params: { locale } }"
					:hreflang="LOCALE_TAGS[locale]"
					:lang="LOCALE_TAGS[locale]"
				>
					{{ LOCALE_NAMES[locale] }}
				</router-link>
			</li>
		</ul>
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import {
	DEFAULT_LOCALE,
	LOCALE_COOKIE,
	LOCALE_NAMES,
	LOCALE_TAGS,
	readLocaleCookie,
	resolvePreferredLocale,
	SUPPORTED_LOCALES,
} from '#/i18n/locales.ts';
import { SiteRoute } from '#/router/constants.ts';

const { t } = useI18n();
const router = useRouter();

/**
 * Runs from the pre-rendered HTML before the app loads, so a visitor to `/` goes straight to
 * their language. The language list below is the fallback without JavaScript.
 */
const redirectScript = `(function () {
	var supported = ${JSON.stringify(SUPPORTED_LOCALES)};
	var match = document.cookie.match(/(?:^|; )${LOCALE_COOKIE}=([a-z]{2})/);
	var locale = match && supported.indexOf(match[1]) > -1 ? match[1] : null;
	var languages = navigator.languages || [navigator.language];
	for (var i = 0; !locale && i < languages.length; i++) {
		var base = String(languages[i]).toLowerCase().split('-')[0];
		if (supported.indexOf(base) > -1) locale = base;
	}
	location.replace('${import.meta.env.BASE_URL}' + (locale || '${DEFAULT_LOCALE}') + location.search);
})();`;

useHead({
	title: 'VYTL Works',
	script: [{ innerHTML: redirectScript, tagPosition: 'head' }],
	link: SUPPORTED_LOCALES.map((locale) => ({
		rel: 'alternate' as const,
		hreflang: LOCALE_TAGS[locale],
		href: `/${locale}`,
	})),
});

onMounted(() => {
	const locale = resolvePreferredLocale(readLocaleCookie(document.cookie), navigator.languages);

	router.replace({ name: SiteRoute.HOME, params: { locale } });
});
</script>