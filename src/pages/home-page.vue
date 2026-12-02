<template>
	<main id="main" class="home-page">
		<home-hero />
		<home-evidence />
		<home-intro />
		<home-benefits />
		<home-video />
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import HomeBenefits from '#/components/home/home-benefits.vue';
import HomeEvidence from '#/components/home/home-evidence.vue';
import HomeHero from '#/components/home/home-hero.vue';
import HomeIntro from '#/components/home/home-intro.vue';
import HomeVideo from '#/components/home/home-video.vue';

const { t } = useI18n();

useHead({
	meta: [{ name: 'description', content: () => t('home.description') }],
});
</script>