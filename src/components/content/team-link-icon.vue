<template>
	<svg class="team-link-icon" viewBox="0 0 24 24" aria-hidden="true">
		<template v-if="kind === TeamLinkKind.LINKEDIN">
			<rect x="3" y="3" width="18" height="18" rx="3.5" />
			<path d="M8 10.5v6M12 16.5v-6M12 13a2.5 2.5 0 0 1 5 0v3.5" />
			<circle cx="8" cy="7.25" r="0.6" class="dot" />
		</template>
		<template v-else-if="kind === TeamLinkKind.WEBSITE">
			<circle cx="12" cy="12" r="9" />
			<path
				d="M3 12h18M12 3c2.5 2.6 3.75 5.6 3.75 9S14.5 18.4 12 21C9.5 18.4 8.25 15.4 8.25 12S9.5 5.6 12 3"
			/>
		</template>
		<template v-else>
			<rect x="3" y="5" width="18" height="14" rx="2.5" />
			<path d="m3.75 6.75 8.25 6 8.25-6" />
		</template>
	</svg>
</template>

<script setup lang="ts">
import { TeamLinkKind } from '#/content/team.ts';

defineProps<{ kind: TeamLinkKind }>();
</script>

<style scoped>
/* Outline icons in the stroke weight of the site's other controls, coloured by the link. */
.team-link-icon {
	flex: none;
	width: 1.05em;
	height: 1.05em;
	fill: none;
	stroke: currentcolor;
	stroke-width: 1.6;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.dot {
	fill: currentcolor;
}
</style>