<template>
	<div ref="root" class="locale-switcher" :class="`opens-${placement}`" @keydown.esc="close(true)">
		<button
			ref="trigger"
			class="trigger"
			type="button"
			:aria-expanded="isOpen"
			:aria-controls="menuId"
			@click="isOpen = !isOpen"
		>
			<span class="visually-hidden">{{ t('nav.language') }}: {{ LOCALE_NAMES[locale] }}</span>
			<span aria-hidden="true">{{ locale.toUpperCase() }}</span>
			<svg class="chevron" viewBox="0 0 10 6" aria-hidden="true">
				<path d="M1 1l4 4 4-4" />
			</svg>
		</button>

		<Transition name="menu">
			<ul v-show="isOpen" :id="menuId" class="menu" role="list">
				<li v-for="option in SUPPORTED_LOCALES" :key="option">
					<router-link
						:to="localizePath(route.fullPath, option)"
						:lang="LOCALE_TAGS[option]"
						:hreflang="LOCALE_TAGS[option]"
						:aria-current="option === locale ? 'true' : undefined"
						@click="choose(option)"
					>
						{{ LOCALE_NAMES[option] }}
						<span class="code" aria-hidden="true">{{ option.toUpperCase() }}</span>
					</router-link>
				</li>
			</ul>
		</Transition>
	</div>
</template>

<script setup lang="ts">
import { onClickOutside } from '@vueuse/core';
import { ref, useId, useTemplateRef, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useLocale } from '#/composables/use-locale.ts';
import {
	LOCALE_NAMES,
	LOCALE_TAGS,
	SUPPORTED_LOCALES,
	writeLocaleCookie,
	type Locale,
} from '#/i18n/locales.ts';
import { localizePath } from '#/i18n/localized-path.ts';

const { placement = 'down' } = defineProps<{
	/** Which way the list opens: down from a top bar, up from the footer. */
	placement?: 'down' | 'up';
}>();

const { t } = useI18n();
const route = useRoute();
const locale = useLocale();
const menuId = useId();
const root = useTemplateRef<HTMLElement>('root');
const trigger = useTemplateRef<HTMLButtonElement>('trigger');
const isOpen = ref<boolean>(false);

function close(returnFocus = false): void {
	if (!isOpen.value) {
		return;
	}

	isOpen.value = false;

	if (returnFocus) {
		trigger.value?.focus();
	}
}

function choose(option: Locale): void {
	writeLocaleCookie(option);
	close();
}

onClickOutside(root, () => close());
watch(
	() => route.fullPath,
	() => close(),
);
</script>

<style scoped>
.locale-switcher {
	position: relative;
}

.trigger {
	display: inline-flex;
	align-items: center;
	gap: 0.375rem;
	padding: 0.5rem 0.375rem;
	font: inherit;
	font-size: var(--text-xs);
	font-weight: 550;
	letter-spacing: 0.02em;
	color: var(--text-secondary);
	background: none;
	border: 0;
	cursor: pointer;
	transition: color 150ms ease;
}

.trigger:hover,
.trigger[aria-expanded='true'] {
	color: var(--text-primary);
}

.chevron {
	width: 0.5rem;
	height: 0.3rem;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition: transform 200ms var(--ease-out);
}

.trigger[aria-expanded='true'] .chevron {
	transform: rotate(180deg);
}

.menu {
	position: absolute;
	right: 0;
	z-index: 20;
	min-width: 10rem;
	margin: 0;
	padding: 0.375rem;
	list-style: none;
	background: var(--bg-primary);
	border: 1px solid var(--border-color);
	border-radius: 6px;
	box-shadow: 0 12px 32px oklch(0 0 0 / 0.1);
}

.opens-down .menu {
	top: calc(100% + 0.25rem);
}

.opens-up .menu {
	bottom: calc(100% + 0.25rem);
}

.menu a {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1.5rem;
	padding: 0.5rem 0.625rem;
	font-size: var(--text-sm);
	color: var(--text-secondary);
	text-decoration: none;
	border-radius: 4px;
}

.menu a:hover,
.menu a:focus-visible {
	color: var(--text-primary);
	background: var(--bg-secondary);
}

.menu a[aria-current='true'] {
	color: var(--text-primary);
}

.code {
	font-size: var(--text-xs);
	color: var(--text-secondary);
}

.menu a[aria-current='true'] .code {
	color: var(--color-primary);
}

.menu-enter-active,
.menu-leave-active {
	transition:
		opacity 150ms ease,
		transform 150ms var(--ease-out);
}

.menu-enter-from,
.menu-leave-to {
	opacity: 0;
	transform: translateY(-0.25rem);
}

.opens-up .menu-enter-from,
.opens-up .menu-leave-to {
	transform: translateY(0.25rem);
}
</style>