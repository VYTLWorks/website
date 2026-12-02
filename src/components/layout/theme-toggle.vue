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
		<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
			<!-- The sun shows in the dark theme, the moon in the light one. -->
			<g class="sun">
				<circle cx="12" cy="12" r="4" />
				<path
					d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"
				/>
			</g>
			<path class="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
		</svg>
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
	display: inline-grid;
	place-items: center;
	width: 2.25rem;
	height: 2.25rem;
	padding: 0;
	color: var(--text-secondary);
	background: none;
	border: 0;
	border-radius: 999px;
	cursor: pointer;
	transition: color 150ms ease;
}

.theme-toggle:hover {
	color: var(--text-primary);
}

.icon {
	width: 1.125rem;
	height: 1.125rem;
	overflow: visible;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.sun,
.moon {
	transform-origin: 12px 12px;
	transition:
		opacity 250ms ease,
		transform 450ms var(--ease-out);
}

.sun {
	opacity: 0;
	transform: rotate(-90deg) scale(0.6);
}

.theme-toggle[aria-checked='true'] .sun {
	opacity: 1;
	transform: none;
}

.theme-toggle[aria-checked='true'] .moon {
	opacity: 0;
	transform: rotate(90deg) scale(0.6);
}

@media (prefers-reduced-motion: reduce) {
	.sun,
	.moon {
		transition: opacity 150ms ease;
	}
}
</style>