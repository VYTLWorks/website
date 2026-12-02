<template>
	<main id="main">
		<h1>This page does not exist</h1>
		<p>The link may be old, or the address may have a typo.</p>
		<router-link :to="{ name: SiteRoute.HOME }">Go to the home page</router-link>
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { SiteRoute } from '#/router/constants.ts';

useHead({
	title: 'Page not found',
	meta: [{ name: 'robots', content: 'noindex' }],
});
</script>