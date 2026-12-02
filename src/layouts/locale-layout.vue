<template>
	<a class="skip-link" href="#main">{{ t('common.skipToContent') }}</a>
	<site-nav :reveal-on-scroll="route.meta.revealNavOnScroll === true" />
	<div ref="page" class="page" :class="{ 'has-hero': route.meta.revealNavOnScroll }">
		<router-view v-slot="{ Component }">
			<!-- Pages that load their text wait for it, so it is part of the prerendered HTML. -->
			<suspense>
				<component :is="Component" />
			</suspense>
		</router-view>
	</div>
	<site-footer />
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import SiteFooter from '#/components/layout/site-footer.vue';
import SiteNav from '#/components/layout/site-nav.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { useSectionKeys } from '#/composables/use-section-keys.ts';
import { LOCALE_TAGS, SUPPORTED_LOCALES } from '#/i18n/locales.ts';
import { localizePath } from '#/i18n/localized-path.ts';
import { SITE_URL } from '#/router/prerender.ts';

const route = useRoute();
const locale = useLocale();
const { t } = useI18n();
const page = useTemplateRef<HTMLElement>('page');

// The arrow keys move a section at a time, on every page.
useSectionKeys(page);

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
	position: fixed;
	top: 0.75rem;
	left: 0.75rem;
	z-index: 100;
	padding: 0.5rem 1rem;
	font-size: var(--text-sm);
	font-weight: 550;
	color: var(--text-inverse);
	background: var(--bg-inverse);
	transform: translateY(-200%);
}

.skip-link:focus {
	transform: none;
}

.page {
	min-height: 70svh;
	padding-top: var(--nav-height);
}

.page.has-hero {
	padding-top: 0;
}
</style>