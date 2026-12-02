<template>
	<main id="main" class="content-page">
		<page-header :title="t(`pages.${page}.heading`)" :lead="t(`pages.${page}.lead`)" />
		<prose-content :html="html" sections />
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import PageHeader from '#/components/content/page-header.vue';
import ProseContent from '#/components/content/prose-content.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { loadPage } from '#/content/load-content.ts';
import type { ContentPage } from '#/content/pages.ts';

const props = defineProps<{
	page: ContentPage;
}>();

const { t } = useI18n();
const locale = useLocale();

useHead({
	title: () => t(`nav.${props.page}`),
	meta: [{ name: 'description', content: () => t(`pages.${props.page}.lead`) }],
});

const html = ref<string>(await loadPage(props.page, locale.value));

watch([() => props.page, locale], async ([page, nextLocale]) => {
	html.value = await loadPage(page, nextLocale);
});
</script>

<style scoped>
.content-page {
	padding-bottom: var(--section-space);
}
</style>