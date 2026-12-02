<template>
	<button
		class="theme-toggle"
		type="button"
		role="switch"
		:aria-checked="isDark"
		:title="t('nav.darkTheme')"
		@click="toggleTheme()"
	>
		<span class="visually-hidden">{{ t('nav.darkTheme') }}</span>
		<span class="track" aria-hidden="true">
			<span class="thumb" />
		</span>
	</button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useTheme } from '#/composables/use-theme.ts';

const { t } = useI18n();
const { isDark, toggleTheme } = useTheme();
</script>

<style scoped>
.theme-toggle {
	display: inline-flex;
	align-items: center;
	padding: 0.5rem 0.25rem;
	color: inherit;
	background: none;
	border: 0;
	cursor: pointer;
}

.track {
	position: relative;
	width: 2.25rem;
	height: 1.25rem;
	border: 1px solid var(--border-strong);
	border-radius: 999px;
	transition: border-color var(--duration-theme) ease;
}

.thumb {
	position: absolute;
	top: 50%;
	left: 0.2rem;
	width: 0.75rem;
	height: 0.75rem;
	background: currentColor;
	border-radius: 999px;
	transform: translateY(-50%);
	transition: transform 300ms var(--ease-out);
}

.theme-toggle[aria-checked='true'] .thumb {
	transform: translate(1rem, -50%);
}
</style>