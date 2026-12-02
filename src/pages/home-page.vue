<template>
	<main id="main">
		<h1>{{ t('home.headline') }}</h1>
		<p>{{ t('home.subtitle') }}</p>
	</main>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>