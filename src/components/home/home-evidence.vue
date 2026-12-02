<template>
	<section class="home-evidence" aria-labelledby="evidence-title">
		<div class="evidence-copy">
			<h2 id="evidence-title">{{ t('home.chart.title') }}</h2>
			<p>{{ t('home.chart.body') }}</p>
			<button
				class="table-toggle"
				type="button"
				:aria-expanded="isTableOpen"
				aria-controls="evidence-data"
				@click="toggleTable()"
			>
				{{ isTableOpen ? t('home.chart.hideTable') : t('home.chart.showTable') }}
				<svg class="chevron" viewBox="0 0 10 6" aria-hidden="true">
					<path d="M1 1l4 4 4-4" />
				</svg>
			</button>
		</div>
		<div class="evidence-chart">
			<energy-chart fill />
		</div>
	</section>

	<section
		v-show="isTableOpen"
		id="evidence-data"
		ref="data"
		class="evidence-data"
		aria-labelledby="evidence-data-title"
	>
		<h2 id="evidence-data-title">{{ t('home.chart.tableTitle') }}</h2>
		<energy-table />
	</section>
</template>

<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core';
import { nextTick, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';
import EnergyChart from '#/components/home/energy-chart.vue';
import EnergyTable from '#/components/home/energy-table.vue';

const { t } = useI18n();
const motionPreference = usePreferredReducedMotion();
const data = useTemplateRef<HTMLElement>('data');
const isTableOpen = ref<boolean>(false);

/** Opens the table below the chart and brings it into view, or closes it again. */
async function toggleTable(): Promise<void> {
	isTableOpen.value = !isTableOpen.value;

	if (!isTableOpen.value) {
		return;
	}

	await nextTick();
	data.value?.scrollIntoView({
		behavior: motionPreference.value === 'reduce' ? 'auto' : 'smooth',
		block: 'start',
	});
}
</script>

<style scoped>
/*
 * Title, text and chart share one screen: the chart takes the height the screen has left. The
 * text has a column of a reading width, all of which it fills, and the chart takes the rest.
 */
.home-evidence,
.evidence-data {
	--copy-width: clamp(20rem, 30vw, 34rem);
}

.home-evidence {
	display: grid;
	grid-template-columns: var(--copy-width) minmax(0, 1fr);
	gap: clamp(2.5rem, 5vw, 6rem);
	height: 100svh;
	min-height: 36rem;
	padding: calc(var(--nav-height) + 2rem) var(--gutter) 2.5rem;
}

.evidence-copy {
	align-self: start;
}

h2 {
	font-size: var(--text-3xl);
	text-wrap: balance;
}

p {
	margin-top: 1.5rem;
	font-size: var(--text-lg);
	line-height: 1.6;
	color: var(--text-secondary);
	text-wrap: pretty;
}

.evidence-chart {
	min-height: 0;
}

.table-toggle {
	display: inline-flex;
	align-items: center;
	gap: 0.5rem;
	margin-top: 1.5rem;
	padding: 0;
	font: inherit;
	font-size: var(--text-sm);
	font-weight: 550;
	color: var(--text-primary);
	background: none;
	border: 0;
	cursor: pointer;
}

.table-toggle:hover {
	color: var(--color-primary);
}

.chevron {
	width: 0.625rem;
	height: 0.375rem;
	fill: none;
	stroke: currentColor;
	stroke-width: 1.4;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition: transform 200ms var(--ease-out);
}

.table-toggle[aria-expanded='true'] .chevron {
	transform: rotate(180deg);
}

/* The table is a section of its own below the chart, so opening it moves the page down. */
.evidence-data {
	display: grid;
	grid-template-columns: var(--copy-width) minmax(0, 1fr);
	gap: clamp(2.5rem, 5vw, 6rem);
	padding: calc(var(--nav-height) + 2rem) var(--gutter) clamp(4rem, 10vh, 7rem);
	scroll-margin-top: 0;
}

.evidence-data h2 {
	font-size: var(--text-lg);
}

/*
 * On a narrow screen the text and the chart do not fit one screen together, so the section
 * grows with them, and the plot gets a fixed height instead of the height left over.
 */
@media (max-width: 860px) {
	.home-evidence {
		grid-template-columns: minmax(0, 1fr);
		gap: 2rem;
		height: auto;
		min-height: 0;
		padding: calc(var(--nav-height) + 1rem) var(--gutter) var(--section-space);
	}

	.evidence-chart :deep(.plot) {
		flex: none;
		height: clamp(18rem, 70vw, 26rem);
	}

	.evidence-data {
		grid-template-columns: minmax(0, 1fr);
		gap: 1.5rem;
	}

	p {
		margin-top: 0.75rem;
		font-size: var(--text-sm);
	}

	.table-toggle {
		margin-top: 1rem;
	}
}
</style>