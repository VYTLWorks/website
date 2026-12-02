<template>
	<main id="main">
		<h1>{{ t('notFound.title') }}</h1>
		<p>{{ t('notFound.body') }}</p>
		<router-link :to="{ name: SiteRoute.HOME, params: { locale } }">
			{{ t('notFound.home') }}
		</router-link>
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import { useLocale } from '#/composables/use-locale.ts';
import { SiteRoute } from '#/router/constants.ts';

const { t } = useI18n();
const locale = useLocale();

useHead({
	title: () => t('notFound.title'),
	meta: [{ name: 'robots', content: 'noindex' }],
});
</script>