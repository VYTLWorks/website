<template>
	<main v-if="post && html !== null" id="main" class="blog-post-page">
		<article>
			<header class="header">
				<p class="meta">
					<router-link class="back" :to="{ name: SiteRoute.BLOG, params: { locale } }">
						{{ t('blog.back') }}
					</router-link>
					<time :datetime="post.date">{{ formatDay(post.date, locale) }}</time>
				</p>
				<h1>{{ text.title }}</h1>
				<p class="lead">{{ text.description }}</p>
			</header>
			<img
				class="cover"
				:src="post.cover.src"
				:width="post.cover.width"
				:height="post.cover.height"
				:alt="text.coverAlt"
				decoding="async"
			/>
			<prose-content class="body" :html="html" />
		</article>
		<!-- After the post, so that a keyboard and a phone reach the post first; beside it on a wide screen. -->
		<nav class="posts" aria-labelledby="posts-heading">
			<h2 id="posts-heading">
				<router-link :to="{ name: SiteRoute.BLOG, params: { locale } }">
					{{ t('pages.blog.heading') }}
				</router-link>
			</h2>
			<ol role="list">
				<li v-for="item in POSTS" :key="item.slug">
					<router-link
						class="post-link"
						:to="{ name: SiteRoute.BLOG_POST, params: { locale, slug: item.slug } }"
					>
						<time :datetime="item.date">{{ formatDay(item.date, locale) }}</time>
						<span>{{ item.locales[locale].title }}</span>
					</router-link>
				</li>
			</ol>
		</nav>
	</main>
	<not-found-page v-else />
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import ProseContent from '#/components/content/prose-content.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { findPost, POSTS, type PostText } from '#/content/blog.ts';
import { loadPost } from '#/content/load-content.ts';
import NotFoundPage from '#/pages/not-found-page.vue';
import { SiteRoute } from '#/router/constants.ts';
import { formatDay } from '#/shared/format-date.ts';

const { t } = useI18n();
const route = useRoute();
const locale = useLocale();

const slug = computed<string>(() => String(route.params['slug'] ?? ''));
const post = computed(() => findPost(slug.value));
const text = computed<PostText>(
	() => post.value?.locales[locale.value] ?? { title: '', description: '', coverAlt: '' },
);

useHead({
	title: () => (post.value ? text.value.title : undefined),
	meta: () =>
		post.value
			? [
					{ name: 'description', content: text.value.description },
					{ property: 'og:image', content: post.value.cover.src },
				]
			: [],
});

async function load(): Promise<string | null> {
	return post.value ? loadPost(post.value.slug, locale.value) : null;
}

const html = ref<string | null>(await load());

watch([slug, locale], async () => {
	html.value = await load();
});
</script>

<style scoped>
.blog-post-page {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--section-space);
	padding: clamp(3rem, 8vw, 6rem) var(--gutter) var(--section-space);
}

article {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	align-content: start;
	gap: clamp(2.5rem, 5vw, 3.5rem);
	max-width: 46rem;
}

.header {
	display: grid;
	gap: 1.5rem;
}

.meta {
	display: flex;
	flex-wrap: wrap;
	gap: 0.5rem 1.5rem;
	font-size: var(--text-sm);
	font-weight: 550;
	color: var(--text-secondary);
}

.back {
	color: var(--text-primary);
	text-underline-offset: 0.2em;
}

.back:hover {
	color: var(--color-primary);
}

h1 {
	font-size: clamp(2.25rem, 4.2vw, 3.75rem);
	letter-spacing: -0.04em;
}

.lead {
	font-size: var(--text-xl);
	line-height: 1.45;
	color: var(--text-secondary);
}

.cover {
	width: 100%;
	max-width: 26rem;
	height: auto;
	background: var(--bg-secondary);
}

.posts {
	display: grid;
	align-content: start;
	gap: 1rem;
	padding-top: 2.5rem;
	border-top: 1px solid var(--border-color);
}

.posts h2 {
	font-size: var(--text-sm);
	font-weight: 600;
	letter-spacing: 0;
}

.posts h2 a {
	text-decoration: none;
}

.posts h2 a:hover {
	color: var(--color-primary);
}

.posts ol {
	display: grid;
	margin: 0;
	padding: 0;
	list-style: none;
}

.post-link {
	display: grid;
	gap: 0.35rem;
	padding: 1rem 0 1rem 1rem;
	text-decoration: none;
	border-left: 2px solid var(--border-color);
	transition: color 150ms ease;
}

.post-link time {
	font-size: var(--text-sm);
	color: var(--text-secondary);
}

.post-link span {
	font-weight: 550;
	line-height: 1.35;
	color: var(--text-secondary);
}

.post-link:hover span {
	color: var(--color-primary);
}

/* The post on the screen: the list marks it in red, as the navigation marks its page. */
.post-link[aria-current='page'] {
	border-left-color: var(--color-primary);
}

.post-link[aria-current='page'] span {
	color: var(--text-primary);
}

/* The list of posts at the side, and the post beside it. */
@media (min-width: 1100px) {
	.blog-post-page {
		grid-template-columns: 15rem minmax(0, 1fr);
		column-gap: clamp(3rem, 6vw, 6rem);
	}

	article {
		grid-column: 2;
		grid-row: 1;
	}

	.posts {
		position: sticky;
		top: calc(var(--nav-height) + 2rem);
		grid-column: 1;
		grid-row: 1;
		align-self: start;
		padding-top: 0;
		border-top: 0;
	}
}

/* Room for the cover beside the text, where it stays while the text scrolls. */
@media (min-width: 1500px) {
	article {
		grid-template-columns: minmax(0, 46rem) minmax(0, 22rem);
		column-gap: clamp(3rem, 5vw, 5rem);
		max-width: none;
	}

	.header,
	.body {
		grid-column: 1;
	}

	.cover {
		position: sticky;
		top: calc(var(--nav-height) + 2rem);
		grid-column: 2;
		grid-row: 1 / span 2;
		align-self: start;
	}
}
</style>