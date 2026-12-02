<template>
	<section id="metamaterial" class="home-intro" aria-labelledby="intro-title">
		<h2 id="intro-title">{{ t('home.intro.title') }}</h2>
		<div class="body">
			<p>{{ t('home.intro.problem') }}</p>
			<p>{{ t('home.intro.mechanism') }}</p>
			<ul class="facts" role="list">
				<li>
					<strong>{{ t('home.intro.stiffer') }}</strong>
					{{ t('home.intro.comparedTo') }}
				</li>
				<li>
					<strong>{{ t('home.intro.dissipative') }}</strong>
					{{ t('home.intro.comparedTo') }}
				</li>
			</ul>
			<p class="source">{{ t('home.intro.source') }}</p>
		</div>
	</section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<style scoped>
.home-intro {
	display: grid;
	grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
	gap: 2rem clamp(2rem, 6vw, 6rem);
	padding: var(--section-space) var(--gutter);
	border-top: 1px solid var(--border-color);
}

h2 {
	max-width: 14ch;
	font-size: var(--text-3xl);
}

.body {
	display: grid;
	gap: 1.25rem;
	max-width: var(--measure);
	font-size: var(--text-lg);
	line-height: 1.55;
}

.facts {
	display: grid;
	gap: 0;
	margin: 1rem 0 0;
	padding: 0;
	list-style: none;
}

.facts li {
	padding: 1.25rem 0;
	color: var(--text-secondary);
	border-top: 1px solid var(--border-color);
}

.facts li:last-child {
	border-bottom: 1px solid var(--border-color);
}

.facts strong {
	display: block;
	font-size: var(--text-2xl);
	font-weight: 650;
	line-height: 1.2;
	letter-spacing: -0.025em;
	color: var(--text-primary);
}

.source {
	font-size: var(--text-sm);
	color: var(--text-secondary);
}

@media (max-width: 860px) {
	.home-intro {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>