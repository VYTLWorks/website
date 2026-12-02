<template>
	<section
		class="home-hero"
		aria-labelledby="home-title"
		@pointermove="onPointerMove"
		@pointerleave="pointerTarget = 0"
	>
		<canvas ref="canvas" class="sheet" role="img" :aria-label="t('home.hero.figureLabel')" />

		<div class="hero-top">
			<locale-switcher />
			<theme-toggle />
		</div>

		<div class="hero-copy">
			<img
				class="logo"
				src="/assets/branding/VYTL_logo_red.png"
				:alt="t('common.siteName')"
				width="2215"
				height="650"
				decoding="async"
				fetchpriority="high"
			/>
			<i18n-t id="home-title" keypath="home.headline" tag="h1">
				<template #promise>
					<span class="promise">{{ t('home.headlinePromise') }}</span>
				</template>
			</i18n-t>
			<p class="subtitle">{{ t('home.subtitle') }}</p>
		</div>
	</section>
</template>

<script setup lang="ts">
import {
	useDocumentVisibility,
	useElementVisibility,
	useMutationObserver,
	usePreferredReducedMotion,
	useRafFn,
	useResizeObserver,
} from '@vueuse/core';
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue';
import { I18nT, useI18n } from 'vue-i18n';
import {
	drawSheet,
	type SheetPalette,
	type SheetPointer,
} from '#/components/home/lattice-sheet-renderer.ts';
import { SHOCK_INTERVAL, shocksAt } from '#/components/home/lattice-sheet.ts';
import LocaleSwitcher from '#/components/layout/locale-switcher.vue';
import ThemeToggle from '#/components/layout/theme-toggle.vue';

/** Seconds the tube takes to unroll into the sheet when the page opens. */
const UNROLL_SECONDS = 3.4;
/** Seconds the sheet rests flat before the first shock lands. */
const FIRST_SHOCK_DELAY = 0.4;
/** The moment shown when motion is reduced: a shock's ring halfway out from its dent. */
const STILL_SHOCK_TIME = SHOCK_INTERVAL + 0.55;

const { t } = useI18n();
const canvas = useTemplateRef<HTMLCanvasElement>('canvas');
const isOnScreen = useElementVisibility(canvas);
const visibility = useDocumentVisibility();
const motionPreference = usePreferredReducedMotion();

const prefersReducedMotion = computed<boolean>(() => motionPreference.value === 'reduce');
const pointerTarget = ref<number>(0);

let size = { width: 0, height: 0 };
let palette: SheetPalette = { ink: '#000', highlight: '#f00' };
let time = 0;
let pointer: SheetPointer = { x: 0, y: 0, strength: 0 };
let pointerAim = { x: 0, y: 0 };

function readPalette(): void {
	const styles = getComputedStyle(document.documentElement);

	palette = {
		ink: styles.getPropertyValue('--text-primary').trim(),
		highlight: styles.getPropertyValue('--color-primary').trim(),
	};
}

function render(): void {
	const context = canvas.value?.getContext('2d');

	if (!context || size.width === 0) {
		return;
	}

	const scale = window.devicePixelRatio || 1;
	const still = prefersReducedMotion.value;
	const shockTime = still ? STILL_SHOCK_TIME : time - UNROLL_SECONDS - FIRST_SHOCK_DELAY;

	context.setTransform(scale, 0, 0, scale, 0, 0);
	drawSheet(
		context,
		size.width,
		size.height,
		{
			unroll: still ? 1 : Math.min(1, time / UNROLL_SECONDS),
			shocks: shocksAt(shockTime),
			time: still ? 0 : time,
			pointer: still ? null : pointer,
		},
		palette,
	);
}

function onPointerMove(event: PointerEvent): void {
	const rect = canvas.value?.getBoundingClientRect();

	if (!rect || event.pointerType === 'touch') {
		return;
	}

	pointerAim = { x: event.clientX - rect.left, y: event.clientY - rect.top };
	pointerTarget.value = 1;
}

const shouldAnimate = computed<boolean>(
	() => !prefersReducedMotion.value && isOnScreen.value && visibility.value === 'visible',
);

const { pause, resume } = useRafFn(
	({ delta }) => {
		// A long gap means the tab was in the background: carry on from where the loop stopped.
		const seconds = Math.min(delta, 100) / 1000;
		const ease = 1 - Math.exp(-seconds * 6);

		time += seconds;
		pointer = {
			x: pointer.x + (pointerAim.x - pointer.x) * ease,
			y: pointer.y + (pointerAim.y - pointer.y) * ease,
			strength: pointer.strength + (pointerTarget.value - pointer.strength) * ease * 0.6,
		};
		render();
	},
	{ immediate: false },
);

useResizeObserver(canvas, ([entry]) => {
	if (!entry || !canvas.value) {
		return;
	}

	const scale = window.devicePixelRatio || 1;

	size = { width: entry.contentRect.width, height: entry.contentRect.height };
	canvas.value.width = Math.round(size.width * scale);
	canvas.value.height = Math.round(size.height * scale);
	render();
});

watch(shouldAnimate, (animate) => (animate ? resume() : pause()));
watch(prefersReducedMotion, render);

// The theme switches by a class on <html>. The colours are read once that class has changed:
// read any earlier, they still belong to the old theme, and the ink vanishes into the background.
useMutationObserver(
	() => (typeof document === 'undefined' ? null : document.documentElement),
	() => {
		readPalette();
		render();
	},
	{ attributes: true, attributeFilter: ['class'] },
);

onMounted(() => {
	readPalette();
	render();

	if (shouldAnimate.value) {
		resume();
	}
});
</script>

<style scoped>
/*
 * The copy sits in the vertical middle of the first screen, under the large logo. The bar, with
 * its small logo, stays out of view until the visitor scrolls.
 */
.home-hero {
	position: relative;
	display: flex;
	align-items: center;
	height: 100svh;
	min-height: 34rem;
	overflow: hidden;
}

.sheet {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}

.hero-top {
	position: absolute;
	inset: 0 0 auto;
	display: flex;
	align-items: center;
	justify-content: flex-end;
	gap: 0.5rem;
	height: var(--nav-height);
	padding: 0 var(--gutter);
}

.hero-copy {
	position: relative;
	max-width: min(52rem, calc(100% - 2 * var(--gutter)));
	margin-left: var(--gutter);
	pointer-events: none;
}

.logo {
	display: block;
	width: clamp(16rem, 52vw, 50rem);
	max-width: 100%;
	height: auto;
	margin-bottom: clamp(1.5rem, 4svh, 2.5rem);
}

h1 {
	max-width: 18ch;
	font-size: clamp(2.25rem, 4.6vw, 4.5rem);
	font-weight: 600;
	line-height: 0.98;
	letter-spacing: -0.045em;
	text-wrap: balance;
}

/* The promise takes the colour of the logo and of the pulses in the sheet. */
.promise {
	color: var(--color-primary);
}

.subtitle {
	max-width: 40ch;
	margin-top: 1.5rem;
	font-size: var(--text-lg);
	line-height: 1.5;
	color: var(--text-secondary);
	text-wrap: pretty;
}

/* A tall screen, as the sheet's camera reads it: the copy moves up, and the sheet lies below it. */
@media (max-aspect-ratio: 11 / 10) {
	.home-hero {
		align-items: flex-start;
		padding-top: calc(var(--nav-height) + clamp(2rem, 9svh, 6rem));
	}
}
</style>