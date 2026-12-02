<template>
	<!-- The HTML comes from our own Markdown, rendered at build time with raw HTML switched off. -->
	<!-- oxlint-disable-next-line vue/no-v-html -->
	<div class="prose" :class="{ 'has-sections': sections }" v-html="html" />
</template>

<script setup lang="ts">
defineProps<{
	html: string;
	/** Sets each `##` heading beside its text, as the sections of the home page do. */
	sections?: boolean;
}>();
</script>

<style scoped>
.prose {
	font-size: var(--text-lg);
	line-height: 1.6;
}

.prose:not(.has-sections) {
	display: grid;
	gap: 1.25rem;
	max-width: var(--measure);
}

.prose :deep(.prose-section) {
	display: grid;
	grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
	gap: 1.5rem clamp(2rem, 6vw, 6rem);
	padding: clamp(3.5rem, 8vw, 6rem) var(--gutter);
	border-top: 1px solid var(--border-color);
}

.prose :deep(.prose-section > h2) {
	position: sticky;
	top: calc(var(--nav-height) + 2rem);
	align-self: start;
	max-width: 16ch;
	font-size: var(--text-2xl);
}

.prose :deep(.prose-body) {
	display: grid;
	gap: 1.25rem;
	max-width: var(--measure);
}

.prose:not(.has-sections) :deep(h2) {
	margin-top: 2rem;
	font-size: var(--text-2xl);
}

.prose :deep(h3) {
	margin-top: 1.25rem;
	font-size: var(--text-xl);
	letter-spacing: -0.02em;
}

.prose :deep(h3:first-child) {
	margin-top: 0;
}

.prose :deep(ul),
.prose :deep(ol) {
	display: grid;
	margin: 0;
	padding: 0;
	list-style: none;
}

.prose :deep(li) {
	padding: 0.85rem 0;
	color: var(--text-secondary);
	border-top: 1px solid var(--border-color);
}

.prose :deep(li:last-child) {
	border-bottom: 1px solid var(--border-color);
}

.prose :deep(strong) {
	font-weight: 600;
	color: var(--text-primary);
}

.prose :deep(a) {
	text-decoration-color: var(--border-strong);
	text-underline-offset: 0.2em;
	transition: color 150ms ease;
}

.prose :deep(a:hover) {
	color: var(--color-primary);
}

.prose :deep(figure) {
	display: grid;
	gap: 0.85rem;
	margin: 1rem 0;
}

.prose :deep(figure img) {
	width: 100%;
	height: auto;
	background: oklch(1 0 0);
	border: 1px solid var(--border-color);
}

.prose :deep(figcaption) {
	font-size: var(--text-sm);
	line-height: 1.5;
	color: var(--text-secondary);
}

@media (max-width: 860px) {
	.prose :deep(.prose-section) {
		grid-template-columns: minmax(0, 1fr);
	}

	.prose :deep(.prose-section > h2) {
		position: static;
	}
}
</style>