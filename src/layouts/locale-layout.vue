<template>
	<a class="skip-link" href="#main">{{ t('common.skipToContent') }}</a>
	<router-view />
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useLocale } from '#/composables/use-locale.ts';
import { LOCALE_TAGS, SUPPORTED_LOCALES } from '#/i18n/locales.ts';
import { localizePath } from '#/i18n/localized-path.ts';
import { SITE_URL } from '#/router/prerender.ts';

const route = useRoute();
const locale = useLocale();
const { t } = useI18n();

const alternateLinks = computed(() =>
	SUPPORTED_LOCALES.map((alternate) => ({
		rel: 'alternate' as const,
		hreflang: LOCALE_TAGS[alternate],
		href: `${SITE_URL}${localizePath(route.path, alternate)}`,
	})),
);

useHead({
	htmlAttrs: { lang: () => LOCALE_TAGS[locale.value] },
	link: () => [
		...alternateLinks.value,
		{ rel: 'canonical', href: `${SITE_URL}${localizePath(route.path, locale.value)}` },
	],
});
</script>

<style scoped>
.skip-link {
	position: absolute;
	top: -100px;
	left: 1rem;
	z-index: 100;
	padding: 0.5rem 1rem;
}

.skip-link:focus {
	top: 1rem;
}
</style>