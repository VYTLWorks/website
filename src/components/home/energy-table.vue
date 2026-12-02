<template>
	<div class="energy-table">
		<table>
			<thead>
				<tr>
					<th scope="col">{{ t('home.chart.structure') }}</th>
					<th scope="col" class="number">{{ t('home.chart.densityAxis') }}</th>
					<th scope="col" class="number">{{ t('home.chart.energyAxis') }}</th>
				</tr>
			</thead>
			<tbody v-for="series in rows" :key="series.key" :class="{ 'is-ours': series.isOurs }">
				<tr v-for="([density, energy], index) in series.points" :key="`${density}${energy}`">
					<th v-if="index === 0" scope="rowgroup" :rowspan="series.points.length">
						<span class="mark" aria-hidden="true" />
						{{ t(`home.chart.series.${series.key}`) }}
						<span v-if="series.isOurs" class="visually-hidden">
							({{ t('home.chart.legendOurs') }})
						</span>
					</th>
					<td class="number">{{ formatDensity(density, locale) }}</td>
					<td class="number">{{ formatEnergy(energy, locale) }}</td>
				</tr>
			</tbody>
		</table>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import {
	ABSORPTION_SERIES,
	formatDensity,
	formatEnergy,
	type AbsorptionSeries,
} from '#/components/home/energy-absorption-data.ts';

const { t, locale } = useI18n();

/** Our metamaterials first, then the structures they are compared with; points by density. */
const rows = computed<AbsorptionSeries[]>(() =>
	[
		...ABSORPTION_SERIES.filter((series) => series.isOurs),
		...ABSORPTION_SERIES.filter((series) => !series.isOurs),
	].map((series) => ({
		...series,
		points: [...series.points].sort(([left], [right]) => left - right),
	})),
);
</script>

<style scoped>
/* Wide enough for the three columns; on a narrow screen the table scrolls on its own. */
.energy-table {
	overflow-x: auto;
}

table {
	width: 100%;
	min-width: 32rem;
	font-size: var(--text-sm);
	font-variant-numeric: tabular-nums;
	border-collapse: collapse;
}

th,
td {
	padding: 0.75rem 1.5rem 0.75rem 0;
	text-align: left;
	vertical-align: top;
}

th:last-child,
td:last-child {
	padding-right: 0;
}

thead th {
	padding-top: 0;
	font-size: var(--text-xs);
	font-weight: 550;
	color: var(--text-secondary);
	border-bottom: 1px solid var(--border-strong);
}

tbody {
	border-bottom: 1px solid var(--border-color);
}

tbody th {
	font-weight: 500;
	white-space: nowrap;
}

td {
	color: var(--text-secondary);
}

.number {
	text-align: right;
}

.mark {
	display: inline-block;
	width: 0.5rem;
	height: 0.5rem;
	margin-right: 0.625rem;
	vertical-align: 0.05em;
	border: 1.5px solid var(--text-secondary);
	border-radius: 50%;
}

.is-ours th,
.is-ours td {
	color: var(--text-primary);
}

.is-ours .mark {
	background: var(--color-primary);
	border-color: var(--color-primary);
}
</style>