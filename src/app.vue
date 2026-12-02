<template>
	<router-view />
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';

const SITE_NAME = 'VYTL Works';

useHead({
	titleTemplate: (title?: string) =>
		!title || title === SITE_NAME ? SITE_NAME : `${title} | ${SITE_NAME}`,
});
</script>