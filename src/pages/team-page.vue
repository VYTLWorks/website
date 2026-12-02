<template>
	<main id="main" class="team-page">
		<page-header :title="t('pages.team.heading')" :lead="t('pages.team.lead')" />
		<ul class="people" role="list">
			<li v-for="member in TEAM" :key="member.id" class="person" data-section>
				<img
					class="portrait"
					:src="member.photo.src"
					:width="member.photo.width"
					:height="member.photo.height"
					:alt="t('team.portraitAlt', { name: member.name })"
					loading="lazy"
					decoding="async"
				/>
				<h2>{{ member.name }}</h2>
				<p class="role">{{ t(`team.members.${member.id}.role`) }}</p>
				<p class="bio">{{ t(`team.members.${member.id}.bio`) }}</p>
				<p v-if="member.hasBackground" class="background">
					{{ t(backgroundKey(member)) }}
				</p>
				<ul class="links" role="list">
					<li v-for="link in member.links" :key="link.kind">
						<a
							:href="link.href"
							:aria-label="t(`team.links.${link.kind}Label`, { name: member.name })"
							:rel="link.kind === TeamLinkKind.EMAIL ? undefined : 'noopener noreferrer'"
						>
							<team-link-icon :kind="link.kind" />
							{{ t(`team.links.${link.kind}`) }}
						</a>
					</li>
				</ul>
			</li>
		</ul>
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import PageHeader from '#/components/content/page-header.vue';
import TeamLinkIcon from '#/components/content/team-link-icon.vue';
import { TEAM, TeamLinkKind, type TeamMember } from '#/content/team.ts';

const { t } = useI18n();

useHead({
	title: () => t('nav.team'),
	meta: [{ name: 'description', content: () => t('pages.team.lead') }],
});

/** Only the people with `hasBackground` have this message. */
function backgroundKey(member: TeamMember): `team.members.${'bernard' | 'corentin'}.background` {
	return `team.members.${member.id as 'bernard' | 'corentin'}.background`;
}
</script>

<style scoped>
.team-page {
	padding-bottom: var(--section-space);
}

/* One row of equal portraits, the way most team pages set out a small founding team. */
.people {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	/* No row gap: the cards' rows are shared, and a gap would open between a name and a role. */
	gap: 0 clamp(1.25rem, 2.5vw, 2.5rem);
	margin: 0;
	padding: 0 var(--gutter);
	list-style: none;
}

/* The cards share their rows, so the names, roles and links line up across the team. */
.person {
	display: grid;
	grid-row: span 6;
	grid-template-rows: subgrid;
	align-content: start;
}

.portrait {
	width: 100%;
	height: auto;
	aspect-ratio: 1;
	object-fit: cover;
	background: var(--bg-secondary);
}

h2 {
	margin-top: 1.5rem;
	font-size: var(--text-2xl);
}

.role {
	margin-top: 0.35rem;
	font-weight: 550;
	color: var(--text-secondary);
}

.bio {
	margin-top: 1rem;
	max-width: 36ch;
	line-height: 1.5;
}

.background {
	margin-top: 0.75rem;
	max-width: 36ch;
	font-size: var(--text-sm);
	line-height: 1.5;
	color: var(--text-secondary);
}

.links {
	display: flex;
	flex-wrap: wrap;
	/* The last row, also for a person with no background line. */
	grid-row: 6;
	align-self: end;
	gap: 0.5rem 1.5rem;
	margin: 1.25rem 0 0;
	padding: 1rem 0 0;
	list-style: none;
	border-top: 1px solid var(--border-color);
}

.links a {
	display: inline-flex;
	align-items: center;
	gap: 0.4rem;
	font-size: var(--text-sm);
	font-weight: 550;
	/* The icon marks each as a link, so it needs no underline. */
	text-decoration: none;
	transition: color 150ms ease;
}

.links a:hover {
	color: var(--color-primary);
}

@media (max-width: 860px) {
	.people {
		grid-template-columns: minmax(0, 1fr);
		row-gap: clamp(3rem, 10vw, 4rem);
	}

	.person {
		grid-row: auto;
		grid-template-rows: none;
		max-width: 28rem;
	}

	.links {
		grid-row: auto;
	}
}
</style>