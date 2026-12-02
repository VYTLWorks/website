<template>
	<header class="page-header">
		<slot name="before" />
		<h1>{{ title }}</h1>
		<p v-if="lead" class="lead">{{ lead }}</p>
	</header>
</template>

<script setup lang="ts">
defineProps<{
	title: string;
	lead?: string;
}>();
</script>

<style scoped>
.page-header {
	display: grid;
	gap: 1.5rem;
	padding: clamp(4rem, 11vw, 9rem) var(--gutter) clamp(3.5rem, 8vw, 6rem);
}

h1 {
	max-width: 17ch;
	font-size: clamp(2.5rem, 5.8vw, 5.25rem);
	letter-spacing: -0.04em;
}

.lead {
	max-width: 44ch;
	font-size: var(--text-xl);
	line-height: 1.45;
	color: var(--text-secondary);
}
</style>