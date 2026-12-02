<template>
	<router-link class="site-logo" :to="{ name: SiteRoute.HOME, params: { locale } }">
		<img
			src="/assets/branding/VYTL_logo_red.png"
			:alt="t('nav.home')"
			width="2215"
			height="650"
			decoding="async"
		/>
	</router-link>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useLocale } from '#/composables/use-locale.ts';
import { SiteRoute } from '#/router/constants.ts';

const { t } = useI18n();
const locale = useLocale();
</script>

<style scoped>
.site-logo {
	display: inline-flex;
	align-items: center;
}

.site-logo img {
	width: auto;
	height: 1.35rem;
}
</style>