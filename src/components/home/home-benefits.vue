<template>
	<section class="home-benefits" aria-labelledby="benefits-title">
		<h2 id="benefits-title">{{ t('home.benefits.title') }}</h2>
		<dl>
			<div v-for="key in BENEFIT_KEYS" :key="key" class="benefit">
				<dt>{{ t(`home.benefits.${key}.title`) }}</dt>
				<dd>{{ t(`home.benefits.${key}.body`) }}</dd>
			</div>
		</dl>
	</section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const BENEFIT_KEYS = ['weight', 'absorption', 'manufacturing', 'integration'] as const;

const { t } = useI18n();
</script>

<style scoped>
.home-benefits {
	display: grid;
	grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
	gap: 2rem clamp(2rem, 6vw, 6rem);
	padding: var(--section-space) var(--gutter);
}

h2 {
	max-width: 12ch;
	font-size: var(--text-3xl);
}

dl {
	margin: 0;
}

.benefit {
	display: grid;
	grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
	gap: 0.5rem 2rem;
	padding: 1.75rem 0;
	border-top: 1px solid var(--border-color);
}

.benefit:last-child {
	border-bottom: 1px solid var(--border-color);
}

dt {
	font-size: var(--text-lg);
	font-weight: 600;
	letter-spacing: -0.015em;
}

dd {
	margin: 0;
	color: var(--text-secondary);
}

@media (max-width: 860px) {
	.home-benefits,
	.benefit {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>