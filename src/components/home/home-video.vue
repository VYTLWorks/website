<template>
	<section class="home-video" aria-labelledby="video-title">
		<div class="frame" :class="{ 'is-started': started }">
			<video
				ref="video"
				:src="`${BATTERY_BOX_VIDEO}#t=0.1`"
				:aria-label="t('home.video.title')"
				:controls="started"
				playsinline
				preload="metadata"
				tabindex="-1"
				@ended="onEnded"
			>
				<a :href="BATTERY_BOX_VIDEO">{{ t('home.video.download') }}</a>
			</video>
			<div class="cover" :inert="started">
				<div class="intro">
					<h2 id="video-title">{{ t('home.video.title') }}</h2>
					<p>{{ t('home.video.body') }}</p>
				</div>
				<button ref="play-button" type="button" class="play" @click="play">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg>
					{{ t('home.video.play') }}
				</button>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';

const BATTERY_BOX_VIDEO = `${import.meta.env.BASE_URL}assets/video/VYTL Works_battery_box_protection.mp4`;

const { t } = useI18n();
const video = useTemplateRef<HTMLVideoElement>('video');
const playButton = useTemplateRef<HTMLButtonElement>('play-button');
/** Whether the visitor has started the video: the cover gives way to the player's own controls. */
const started = ref(false);

async function play(): Promise<void> {
	const element = video.value;

	if (!element) {
		return;
	}

	// Playback starts inside the click itself, which some browsers require.
	const playing = element.play();

	started.value = true;
	await nextTick();
	// The button is gone with the cover, so focus moves to the player and its controls.
	element.focus({ preventScroll: true });

	try {
		await playing;
	} catch {
		// The browser refused to play: the controls are showing, so the visitor can try there.
	}
}

/** At the end, the cover comes back on the opening frame, and focus returns to its button. */
async function onEnded(): Promise<void> {
	const hadFocus = document.activeElement === video.value;

	started.value = false;

	if (video.value) {
		video.value.currentTime = 0.1;
	}

	await nextTick();

	if (hadFocus) {
		playButton.value?.focus({ preventScroll: true });
	}
}
</script>

<style scoped>
.home-video {
	padding: var(--section-space) var(--gutter);
	border-top: 1px solid var(--border-color);
}

.frame {
	--frame-radius: 0.75rem;

	position: relative;
	overflow: hidden;
	width: 100%;
	max-height: calc(100svh - var(--nav-height) - 4rem);
	aspect-ratio: 16 / 9;
	background: var(--bg-inverse);
	border-radius: var(--frame-radius);
	/*
	 * The video and the blurred cover are layers of their own, which a rounded overflow does not
	 * always clip, so their square corners showed. A clip path clips every layer inside.
	 */
	clip-path: inset(0 round var(--frame-radius));
}

video {
	display: block;
	border-radius: inherit;
	width: 100%;
	height: 100%;
	object-fit: cover;
}

/* Once playing, the whole slide shows: nothing of it may be cropped. */
.is-started video {
	object-fit: contain;
}

.cover {
	position: absolute;
	inset: 0;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	justify-content: flex-end;
	gap: 1.75rem;
	padding: clamp(1.5rem, 4vw, 3.5rem);
	color: var(--text-inverse);
	border-radius: inherit;
	background: linear-gradient(to top, oklch(0.14 0.014 285 / 0.9), oklch(0.14 0.014 285 / 0.55));
	backdrop-filter: blur(18px) saturate(1.2);
	-webkit-backdrop-filter: blur(18px) saturate(1.2);
	transition:
		opacity 400ms var(--ease-out),
		visibility 0s linear 0s;
}

.is-started .cover {
	visibility: hidden;
	opacity: 0;
	transition:
		opacity 400ms var(--ease-out),
		visibility 0s linear 400ms;
}

.intro {
	display: grid;
	gap: 0.75rem;
	max-width: 36rem;
}

h2 {
	font-size: var(--text-3xl);
	color: inherit;
}

.intro p {
	font-size: var(--text-lg);
	color: oklch(1 0 0 / 0.8);
}

.play {
	display: inline-flex;
	align-items: center;
	gap: 0.625rem;
	padding: 0.75rem 1.375rem 0.75rem 1rem;
	font: inherit;
	font-weight: 600;
	color: var(--text-primary);
	cursor: pointer;
	background: oklch(1 0 0);
	border: 0;
	border-radius: 999px;
	transition: transform 200ms var(--ease-out);
}

:root.dark .play {
	color: oklch(0.1569 0.0138 285.82);
}

.play:hover {
	transform: scale(1.04);
}

.play svg {
	width: 1.25rem;
	height: 1.25rem;
	fill: currentcolor;
}

/* On a phone or a tablet, the screen below the navigation, all of it: the contact stays out of view. */
@media (max-width: 860px) {
	.home-video {
		display: grid;
		align-content: center;
		min-height: calc(100lvh - var(--nav-height));
	}
}

@media (max-width: 640px) {
	.frame {
		aspect-ratio: 4 / 5;
	}

	.is-started {
		aspect-ratio: 16 / 9;
	}
}

@media (prefers-reduced-motion: reduce) {
	.cover,
	.is-started .cover,
	.play {
		transition: none;
	}
}
</style>