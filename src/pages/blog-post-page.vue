<template>
	<main v-if="post && html !== null" id="main" class="blog-post-page">
		<article>
			<page-header :title="text.title" :lead="text.description">
				<template #before>
					<p class="meta">
						<router-link class="back" :to="{ name: SiteRoute.BLOG, params: { locale } }">
							{{ t('blog.back') }}
						</router-link>
						<time :datetime="post.date">{{ formatDay(post.date, locale) }}</time>
					</p>
				</template>
			</page-header>
			<div class="body">
				<img
					class="cover"
					:src="post.cover.src"
					:width="post.cover.width"
					:height="post.cover.height"
					:alt="text.coverAlt"
					decoding="async"
				/>
				<prose-content :html="html" />
			</div>
		</article>
	</main>
	<not-found-page v-else />
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import PageHeader from '#/components/content/page-header.vue';
import ProseContent from '#/components/content/prose-content.vue';
import { useLocale } from '#/composables/use-locale.ts';
import { findPost, type PostText } from '#/content/blog.ts';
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
	padding-bottom: var(--section-space);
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

.body {
	display: grid;
	/* The cover at the size of the list of posts, and the text right beside it. */
	grid-template-columns: minmax(0, 22rem) minmax(0, 1fr);
	gap: 2.5rem clamp(2rem, 4vw, 3.5rem);
	padding: clamp(3rem, 7vw, 5rem) var(--gutter) 0;
	border-top: 1px solid var(--border-color);
}

.cover {
	position: sticky;
	top: calc(var(--nav-height) + 2rem);
	width: 100%;
	height: auto;
	background: var(--bg-secondary);
}

@media (max-width: 860px) {
	.body {
		grid-template-columns: minmax(0, 1fr);
	}

	.cover {
		position: static;
		max-width: 28rem;
	}
}
</style>