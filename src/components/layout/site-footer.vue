<template>
	<footer class="site-footer">
		<div class="contact">
			<h2>{{ t('footer.contact') }}</h2>
			<p>{{ t('footer.contactBody') }}</p>
			<a class="email" :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
		</div>
		<div class="meta">
			<site-logo />
			<nav v-if="NAV_ITEMS.length" :aria-label="t('footer.pages')">
				<ul role="list">
					<li v-for="item in NAV_ITEMS" :key="item.route">
						<router-link :to="{ name: item.route, params: { locale } }">
							{{ t(item.labelKey) }}
						</router-link>
					</li>
				</ul>
			</nav>
			<div class="controls">
				<locale-switcher placement="up" />
				<theme-toggle />
			</div>
		</div>
		<div class="legal">
			<p>{{ t('footer.copyright', { year: currentYear }) }}</p>
			<p>{{ t('footer.subsidiary') }}</p>
		</div>
	</footer>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import LocaleSwitcher from '#/components/layout/locale-switcher.vue';
import SiteLogo from '#/components/layout/site-logo.vue';
import ThemeToggle from '#/components/layout/theme-toggle.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { CONTACT_EMAIL, NAV_ITEMS } from '#/shared/navigation.ts';

const { t } = useI18n();
const locale = useLocale();
const currentYear = new Date().getFullYear();
</script>

<style scoped>
.site-footer {
	--text-primary: oklch(0.97 0 0);
	--text-secondary: oklch(0.72 0.012 264.54);
	--border-color: oklch(0.3 0.02 285.88);
	--border-strong: oklch(0.5 0.02 285.88);

	display: grid;
	gap: clamp(3rem, 8vw, 6rem);
	padding: clamp(4rem, 10vw, 8rem) var(--gutter) 2rem;
	color: var(--text-primary);
	background: var(--bg-inverse);
	transition: background-color var(--duration-theme) ease;
}

.contact h2 {
	font-size: var(--text-3xl);
}

.contact p {
	max-width: 40ch;
	margin-top: 1rem;
	color: var(--text-secondary);
}

.email {
	display: inline-block;
	margin-top: 2rem;
	font-size: clamp(1.5rem, 4.4vw, 3.25rem);
	font-weight: 600;
	letter-spacing: -0.03em;
	text-decoration: none;
	background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat;
	transition: background-size 400ms var(--ease-out);
}

.email:hover {
	background-size: 100% 2px;
}

.meta {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 1.5rem 3rem;
	padding-top: 2rem;
	border-top: 1px solid var(--border-color);
}

.meta ul {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem 1.5rem;
	margin: 0;
	padding: 0;
	list-style: none;
}

.meta nav a {
	font-size: var(--text-sm);
	color: var(--text-secondary);
	text-decoration: none;
}

.meta nav a:hover {
	color: var(--text-primary);
}

.controls {
	display: flex;
	align-items: center;
	gap: 1rem;
	margin-left: auto;
}

.legal {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 0.5rem 2rem;
	font-size: var(--text-xs);
	color: var(--text-secondary);
}

/*
 * On a phone or a tablet the footer is a screen of its own, the largest one the browser shows:
 * once the page reaches the contact, nothing of the section above is left in view.
 */
@media (max-width: 860px) {
	.site-footer {
		grid-template-rows: 1fr auto auto;
		min-height: 100lvh;
		padding-top: calc(var(--nav-height) + 2rem);
	}

	.contact {
		align-self: center;
	}

	.email {
		font-size: clamp(1.75rem, 7vw, 2.5rem);
	}
}
</style>