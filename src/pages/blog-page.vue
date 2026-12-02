<template>
	<main id="main" class="blog-page">
		<page-header :title="t('pages.blog.heading')" :lead="t('pages.blog.lead')" />
		<ol v-if="POSTS.length" class="posts" role="list">
			<li v-for="post in POSTS" :key="post.slug" class="post" data-section>
				<img
					class="cover"
					:src="post.cover.src"
					:width="post.cover.width"
					:height="post.cover.height"
					alt=""
					loading="lazy"
					decoding="async"
				/>
				<div class="summary">
					<time :datetime="post.date">{{ formatDay(post.date, locale) }}</time>
					<h2>
						<router-link
							class="title-link"
							:to="{ name: SiteRoute.BLOG_POST, params: { locale, slug: post.slug } }"
						>
							{{ post.locales[locale].title }}
						</router-link>
					</h2>
					<p>{{ post.locales[locale].description }}</p>
				</div>
			</li>
		</ol>
		<p v-else class="empty">{{ t('blog.empty') }}</p>
	</main>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import PageHeader from '#/components/content/page-header.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { POSTS } from '#/content/blog.ts';
import { SiteRoute } from '#/router/constants.ts';
import { formatDay } from '#/shared/format-date.ts';

const { t } = useI18n();
const locale = useLocale();

useHead({
	title: () => t('nav.blog'),
	meta: [{ name: 'description', content: () => t('pages.blog.lead') }],
});
</script>

<style scoped>
.blog-page {
	padding-bottom: var(--section-space);
}

.posts {
	margin: 0;
	padding: 0;
	list-style: none;
}

.post {
	--cover-width: 22rem;

	position: relative;
	display: grid;
	/* The cover keeps one size, and the text starts right beside it. */
	grid-template-columns: minmax(0, var(--cover-width)) minmax(0, 1fr);
	gap: 1.5rem clamp(2rem, 4vw, 3.5rem);
	padding: clamp(3rem, 7vw, 5rem) var(--gutter);
	border-top: 1px solid var(--border-color);
}

.cover {
	width: 100%;
	height: auto;
	background: var(--bg-secondary);
	transition: opacity 150ms ease;
}

.summary {
	display: grid;
	align-content: start;
	gap: 1rem;
	max-width: var(--measure);
}

time {
	font-size: var(--text-sm);
	font-weight: 550;
	color: var(--text-secondary);
}

h2 {
	font-size: var(--text-2xl);
}

.title-link {
	text-decoration: none;
	transition: color 150ms ease;
}

/* The whole row opens the post; the title stays its accessible name. */
.title-link::after {
	position: absolute;
	inset: 0;
	content: '';
}

/* Like every other link of the site, the title turns red; the cover dims a little with it. */
.post:hover .title-link {
	color: var(--color-primary);
}

.post:hover .cover {
	opacity: 0.85;
}

.summary p {
	font-size: var(--text-lg);
	line-height: 1.5;
	color: var(--text-secondary);
}

.empty {
	padding: 0 var(--gutter);
	font-size: var(--text-lg);
	color: var(--text-secondary);
}

@media (max-width: 860px) {
	.post {
		grid-template-columns: minmax(0, 1fr);
	}

	/* The full width of a phone, and no wider than it needs on a tablet. */
	.cover {
		max-width: 28rem;
	}
}
</style>