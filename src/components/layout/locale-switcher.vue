<template>
	<nav class="locale-switcher" :aria-label="t('nav.language')">
		<ul role="list">
			<li v-for="option in SUPPORTED_LOCALES" :key="option">
				<router-link
					:to="localizePath(route.fullPath, option)"
					:lang="LOCALE_TAGS[option]"
					:hreflang="LOCALE_TAGS[option]"
					:title="LOCALE_NAMES[option]"
					:aria-current="option === locale ? 'true' : undefined"
					@click="writeLocaleCookie(option)"
				>
					<abbr :title="LOCALE_NAMES[option]">{{ option.toUpperCase() }}</abbr>
				</router-link>
			</li>
		</ul>
	</nav>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useLocale } from '#/composables/use-locale.ts';
import { LOCALE_NAMES, LOCALE_TAGS, SUPPORTED_LOCALES, writeLocaleCookie } from '#/i18n/locales.ts';
import { localizePath } from '#/i18n/localized-path.ts';

const { t } = useI18n();
const route = useRoute();
const locale = useLocale();
</script>

<style scoped>
.locale-switcher ul {
	display: flex;
	gap: 0.125rem;
	margin: 0;
	padding: 0;
	list-style: none;
}

.locale-switcher a {
	display: inline-block;
	padding: 0.375rem 0.4rem;
	font-size: var(--text-xs);
	font-weight: 550;
	letter-spacing: 0.02em;
	color: var(--text-secondary);
	text-decoration: none;
	border-radius: 2px;
}

.locale-switcher abbr {
	text-decoration: none;
}

.locale-switcher a:hover,
.locale-switcher a[aria-current='true'] {
	color: var(--text-primary);
}

.locale-switcher a[aria-current='true'] {
	box-shadow: inset 0 -2px 0 var(--color-primary);
}
</style>