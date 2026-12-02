<template>
	<header
		class="site-nav"
		:class="{ 'is-visible': isVisible, 'is-open': isMenuOpen }"
		@focusin="hasFocus = true"
		@focusout="onFocusOut"
	>
		<div class="bar">
			<site-logo />
			<nav v-if="NAV_ITEMS.length" class="links" :aria-label="t('nav.label')">
				<ul role="list">
					<li v-for="item in NAV_ITEMS" :key="item.route">
						<router-link :to="{ name: item.route, params: { locale } }">
							{{ t(item.labelKey) }}
						</router-link>
					</li>
				</ul>
			</nav>
			<div class="controls">
				<locale-switcher />
				<theme-toggle />
			</div>
			<button
				v-if="NAV_ITEMS.length"
				class="menu-button"
				type="button"
				aria-controls="site-menu"
				:aria-expanded="isMenuOpen"
				@click="isMenuOpen = !isMenuOpen"
			>
				{{ isMenuOpen ? t('nav.closeMenu') : t('nav.openMenu') }}
			</button>
		</div>
		<div v-if="NAV_ITEMS.length" id="site-menu" class="menu" :hidden="!isMenuOpen">
			<nav :aria-label="t('nav.label')">
				<ul role="list">
					<li v-for="item in NAV_ITEMS" :key="item.route">
						<router-link :to="{ name: item.route, params: { locale } }">
							{{ t(item.labelKey) }}
						</router-link>
					</li>
				</ul>
			</nav>
			<div class="menu-controls">
				<locale-switcher />
				<theme-toggle />
			</div>
		</div>
	</header>
</template>

<script setup lang="ts">
import { onKeyStroke, useWindowScroll } from '@vueuse/core';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import LocaleSwitcher from '#/components/layout/locale-switcher.vue';
import SiteLogo from '#/components/layout/site-logo.vue';
import ThemeToggle from '#/components/layout/theme-toggle.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { NAV_ITEMS } from '#/shared/navigation.ts';

const props = defineProps<{
	/** Keeps the bar out of view until the visitor scrolls, as on the home page. */
	revealOnScroll: boolean;
}>();

const SCROLL_REVEAL_PX = 24;

const { t } = useI18n();
const route = useRoute();
const locale = useLocale();
const { y } = useWindowScroll();

const isMenuOpen = ref<boolean>(false);
const hasFocus = ref<boolean>(false);

const isVisible = computed<boolean>(
	() => !props.revealOnScroll || y.value > SCROLL_REVEAL_PX || hasFocus.value || isMenuOpen.value,
);

function onFocusOut(event: FocusEvent): void {
	const header = event.currentTarget as HTMLElement;

	hasFocus.value = header.contains(event.relatedTarget as Node | null);
}

watch(
	() => route.fullPath,
	() => {
		isMenuOpen.value = false;
	},
);

onKeyStroke('Escape', () => {
	isMenuOpen.value = false;
});
</script>

<style scoped>
.site-nav {
	position: fixed;
	inset: 0 0 auto;
	z-index: 50;
	color: var(--text-primary);
	background: var(--nav-bg);
	border-bottom: 1px solid var(--border-color);
	backdrop-filter: blur(14px) saturate(1.4);
	transform: translateY(-101%);
	transition:
		transform 450ms var(--ease-out),
		background-color var(--duration-theme) ease,
		border-color var(--duration-theme) ease;
}

.site-nav.is-visible {
	transform: translateY(0);
}

.bar {
	display: flex;
	align-items: center;
	gap: 2rem;
	height: var(--nav-height);
	padding: 0 var(--gutter);
}

.links {
	margin-left: auto;
}

.links ul,
.menu ul {
	display: flex;
	gap: 1.75rem;
	margin: 0;
	padding: 0;
	list-style: none;
}

.links a,
.menu a {
	font-size: var(--text-sm);
	font-weight: 500;
	color: var(--text-secondary);
	text-decoration: none;
	transition: color 200ms ease;
}

.links a:hover,
.links a.router-link-active,
.menu a.router-link-active {
	color: var(--text-primary);
}

.controls {
	display: flex;
	align-items: center;
	gap: 1rem;
	margin-left: auto;
}

.links + .controls {
	margin-left: 0;
	padding-left: 1.5rem;
	border-left: 1px solid var(--border-color);
}

.menu-button {
	display: none;
	margin-left: auto;
	padding: 0.5rem 0;
	font: inherit;
	font-size: var(--text-sm);
	font-weight: 550;
	color: inherit;
	background: none;
	border: 0;
	cursor: pointer;
}

.menu {
	padding: 1rem var(--gutter) 2rem;
	border-top: 1px solid var(--border-color);
}

.menu ul {
	flex-direction: column;
	gap: 0;
}

.menu a {
	display: block;
	padding: 0.75rem 0;
	font-size: var(--text-xl);
	letter-spacing: -0.02em;
	color: var(--text-primary);
}

.menu-controls {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-top: 1.5rem;
}

@media (min-width: 861px) {
	.menu {
		display: none;
	}
}

@media (max-width: 860px) {
	.links:has(+ .controls) {
		display: none;
	}

	.links + .controls {
		display: none;
	}

	.menu-button {
		display: block;
	}
}
</style>