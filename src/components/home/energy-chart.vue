<template>
	<figure class="energy-chart" :class="{ 'is-filling': fill }">
		<ul class="legend" role="list">
			<li>
				<svg class="legend-mark" viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="8" cy="8" r="5" class="mark-ours" />
				</svg>
				{{ t('home.chart.series.sequentialLineModes') }}
			</li>
			<li class="mark-cross">
				<svg class="legend-mark" viewBox="0 0 16 16" aria-hidden="true">
					<path d="M3.5 3.5l9 9m0-9l-9 9" />
				</svg>
				{{ t('home.chart.series.metacrashcan') }}
			</li>
			<li>
				<svg class="legend-mark" viewBox="0 0 16 16" aria-hidden="true">
					<circle cx="8" cy="8" r="4.5" class="mark-ring" />
				</svg>
				{{ t('home.chart.legendOthers') }}
			</li>
		</ul>

		<div ref="plot" class="plot" @pointerleave="hovered = null">
			<svg
				:width="width"
				:height="height"
				:viewBox="`0 0 ${width} ${height}`"
				role="img"
				:aria-label="t('home.chart.summary')"
			>
				<g class="grid" aria-hidden="true">
					<line
						v-for="tick in energyTicks"
						:key="`y${tick}`"
						:x1="MARGIN.left"
						:x2="width - MARGIN.right"
						:y1="y(tick)"
						:y2="y(tick)"
					/>
					<line
						v-for="tick in DENSITY_TICKS"
						:key="`x${tick}`"
						:x1="x(tick)"
						:x2="x(tick)"
						:y1="MARGIN.top"
						:y2="height - MARGIN.bottom"
					/>
				</g>

				<g class="ticks" aria-hidden="true">
					<text
						v-for="tick in energyTicks"
						:key="`yl${tick}`"
						:x="MARGIN.left - 10"
						:y="y(tick)"
						text-anchor="end"
						dominant-baseline="middle"
					>
						10{{ superscript(tick) }}
					</text>
					<text
						v-for="tick in DENSITY_TICKS"
						:key="`xl${tick}`"
						:x="x(tick)"
						:y="height - MARGIN.bottom + 22"
						text-anchor="middle"
					>
						{{ tick === 0 ? '1' : `10${superscript(tick)}` }}
					</text>
					<text class="axis-title" :x="MARGIN.left" :y="12">
						{{ t('home.chart.energyAxis') }}
					</text>
					<text class="axis-title" :x="width - MARGIN.right" :y="height - 6" text-anchor="end">
						{{ t('home.chart.densityAxis') }}
					</text>
				</g>

				<g v-for="series in drawOrder" :key="series.key" aria-hidden="true">
					<polyline
						v-if="series.points.length > 1"
						:class="series.isOurs ? 'line-ours' : 'line-other'"
						:points="series.points.map(([d, e]) => `${x(d)},${y(e)}`).join(' ')"
					/>
					<template v-for="[density, energy] in series.points" :key="`${density}${energy}`">
						<g v-if="series.marker === SeriesMarker.CROSS" class="mark-cross">
							<path
								:d="`M${x(density) - 5},${y(energy) - 5}l10,10m0,-10l-10,10`"
								class="cross-halo"
							/>
							<path :d="`M${x(density) - 5},${y(energy) - 5}l10,10m0,-10l-10,10`" />
						</g>
						<circle
							v-else
							:cx="x(density)"
							:cy="y(energy)"
							:r="series.isOurs ? 5 : 4"
							:class="series.isOurs ? 'mark-ours' : 'mark-ring'"
						/>
						<circle
							class="hit"
							:cx="x(density)"
							:cy="y(energy)"
							r="12"
							@pointerenter="hovered = { series, density, energy }"
						/>
					</template>
				</g>

				<g v-if="width >= DIRECT_LABEL_MIN_WIDTH" class="direct-labels" aria-hidden="true">
					<text
						v-for="label in directLabels"
						:key="label.key"
						:x="label.x"
						:y="label.y"
						:text-anchor="label.anchor"
					>
						{{ t(`home.chart.series.${label.key}`) }}
					</text>
				</g>
			</svg>

			<div
				v-if="hovered"
				class="tooltip"
				:style="{ left: `${x(hovered.density)}px`, top: `${y(hovered.energy)}px` }"
				aria-hidden="true"
			>
				<strong>{{ t(`home.chart.series.${hovered.series.key}`) }}</strong>
				<span>
					{{ t('home.chart.densityAxis') }}: {{ formatDensity(hovered.density, locale) }}
				</span>
				<span>
					{{ t('home.chart.energyShort') }}: {{ formatEnergy(hovered.energy, locale) }} J/m³
				</span>
			</div>
		</div>

		<figcaption>{{ t('home.chart.caption') }}</figcaption>
	</figure>
</template>

<script setup lang="ts">
import { useElementSize } from '@vueuse/core';
import { computed, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';
import {
	ABSORPTION_SERIES,
	DENSITY_DOMAIN,
	ENERGY_DOMAIN,
	SeriesMarker,
	formatDensity,
	formatEnergy,
	superscript,
	type AbsorptionSeries,
	type SeriesKey,
} from '#/components/home/energy-absorption-data.ts';

interface HoveredPoint {
	series: AbsorptionSeries;
	density: number;
	energy: number;
}

interface DirectLabel {
	key: SeriesKey;
	x: number;
	y: number;
	anchor: 'start' | 'end';
}

const MARGIN = { top: 32, right: 16, bottom: 56, left: 52 } as const;
const DENSITY_TICKS = [-2, -1, 0] as const;
/**
 * The narrowest plot that names our two series beside their marks. Below it the labels would
 * cover other structures' points, so the legend alone names them.
 */
const DIRECT_LABEL_MIN_WIDTH = 560;
/** Width used for the prerendered page, before the plot is measured. */
const FALLBACK_WIDTH = 720;

const { fill = false } = defineProps<{
	/** Fill the height of the parent instead of following the width. */
	fill?: boolean;
}>();

const { t, locale } = useI18n();
const plot = useTemplateRef<HTMLElement>('plot');
const { width: measuredWidth, height: measuredHeight } = useElementSize(plot);

const hovered = ref<HoveredPoint | null>(null);

const width = computed<number>(() => Math.round(measuredWidth.value || FALLBACK_WIDTH));
const height = computed<number>(() =>
	fill && measuredHeight.value > 0
		? Math.round(Math.max(240, measuredHeight.value))
		: Math.round(Math.min(560, Math.max(340, width.value * 0.62))),
);
const energyTicks = computed<number[]>(() => {
	const ticks: number[] = [];

	for (let tick = ENERGY_DOMAIN[0]; tick <= ENERGY_DOMAIN[1]; tick++) {
		ticks.push(tick);
	}

	return ticks;
});

/** Ours last, so the highlighted marks sit on top of the context. */
const drawOrder = computed<AbsorptionSeries[]>(() => [
	...ABSORPTION_SERIES.filter((series) => !series.isOurs),
	...ABSORPTION_SERIES.filter((series) => series.isOurs),
]);

function x(density: number): number {
	const share = (density - DENSITY_DOMAIN[0]) / (DENSITY_DOMAIN[1] - DENSITY_DOMAIN[0]);

	return MARGIN.left + share * (width.value - MARGIN.left - MARGIN.right);
}

function y(energy: number): number {
	const share = (energy - ENERGY_DOMAIN[0]) / (ENERGY_DOMAIN[1] - ENERGY_DOMAIN[0]);

	return height.value - MARGIN.bottom - share * (height.value - MARGIN.top - MARGIN.bottom);
}

const directLabels = computed<DirectLabel[]>(() => [
	{ key: 'metacrashcan', x: x(-0.93) - 12, y: y(6.93) + 4, anchor: 'end' },
	{ key: 'sequentialLineModes', x: x(-0.27) + 2, y: y(6.96) + 24, anchor: 'end' },
]);
</script>

<style scoped>
.energy-chart {
	--mark-context: #8b8d98;

	margin: 0;
	font-variant-numeric: tabular-nums;
}

:global(.dark) .energy-chart {
	--mark-context: #7d808c;
}

.legend {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem 1.75rem;
	margin: 0 0 1.25rem;
	padding: 0;
	font-size: var(--text-sm);
	color: var(--text-secondary);
	list-style: none;
}

.legend li {
	display: inline-flex;
	align-items: center;
	gap: 0.5rem;
}

.legend-mark {
	width: 1rem;
	height: 1rem;
}

.plot {
	position: relative;
	width: 100%;
}

.plot svg {
	overflow: visible;
}

/* Filling a panel: the plot takes the height left over by the legend and the caption. */
.is-filling {
	display: flex;
	flex-direction: column;
	height: 100%;
	min-height: 0;
}

.is-filling .plot {
	flex: 1;
	min-height: 15rem;
}

.is-filling .plot svg {
	position: absolute;
	inset: 0;
}

.grid line {
	stroke: var(--border-color);
	stroke-width: 1;
}

.ticks text {
	font-size: 12px;
	fill: var(--text-secondary);
}

.ticks .axis-title {
	font-size: 13px;
	font-weight: 500;
	fill: var(--text-primary);
}

.line-other {
	fill: none;
	stroke: var(--mark-context);
	stroke-width: 1;
	stroke-opacity: 0.6;
}

.line-ours {
	fill: none;
	stroke: var(--color-primary);
	stroke-width: 2;
}

.mark-ring {
	fill: var(--bg-primary);
	stroke: var(--mark-context);
	stroke-width: 1.5;
}

.mark-ours {
	fill: var(--color-primary);
	stroke: var(--bg-primary);
	stroke-width: 2;
}

.mark-cross path {
	fill: none;
	stroke: var(--color-primary);
	stroke-width: 2.25;
	stroke-linecap: round;
}

.mark-cross .cross-halo {
	stroke: var(--bg-primary);
	stroke-width: 5;
}

.legend .mark-ours,
.legend .mark-ring {
	stroke: none;
}

.legend .mark-ring {
	fill: none;
	stroke: var(--mark-context);
	stroke-width: 1.5;
}

.hit {
	fill: transparent;
	cursor: crosshair;
}

.direct-labels text {
	font-size: 13px;
	font-weight: 550;
	fill: var(--text-primary);
}

.tooltip {
	position: absolute;
	z-index: 2;
	display: grid;
	gap: 0.125rem;
	min-width: 12rem;
	padding: 0.625rem 0.75rem;
	font-size: var(--text-xs);
	color: var(--text-secondary);
	pointer-events: none;
	background: var(--bg-primary);
	border: 1px solid var(--border-color);
	border-radius: 4px;
	box-shadow: 0 6px 24px oklch(0 0 0 / 0.12);
	transform: translate(-50%, calc(-100% - 14px));
}

.tooltip strong {
	font-weight: 600;
	color: var(--text-primary);
}

figcaption {
	max-width: var(--measure);
	margin-top: 1rem;
	font-size: var(--text-sm);
	color: var(--text-secondary);
}
</style>