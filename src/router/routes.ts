import type { RouteRecordRaw } from 'vue-router';
import { findPostByLegacySlug } from '#/content/blog.ts';
import { CONTENT_PAGES } from '#/content/pages.ts';
import { LOCALE_ROUTE_PATH, SiteRoute } from '#/router/constants.ts';

export const routes: RouteRecordRaw[] = [
	{
		path: '/',
		name: SiteRoute.LOCALE_REDIRECT,
		component: () => import('#/pages/locale-redirect-page.vue'),
	},
	{
		path: LOCALE_ROUTE_PATH,
		component: () => import('#/layouts/locale-layout.vue'),
		children: [
			{
				path: '',
				name: SiteRoute.HOME,
				component: () => import('#/pages/home-page.vue'),
				meta: { revealNavOnScroll: true },
			},
			...CONTENT_PAGES.map((page): RouteRecordRaw => ({
				path: page,
				name: page,
				component: () => import('#/pages/content-page.vue'),
				props: { page },
			})),
			{
				path: 'team',
				name: SiteRoute.TEAM,
				component: () => import('#/pages/team-page.vue'),
			},
			{
				path: 'blog',
				name: SiteRoute.BLOG,
				component: () => import('#/pages/blog-page.vue'),
			},
			{
				path: 'blog/:slug',
				name: SiteRoute.BLOG_POST,
				component: () => import('#/pages/blog-post-page.vue'),
			},
			// The addresses of the previous site, which links and search results still use.
			{ path: 'news', redirect: { name: SiteRoute.BLOG } },
			{
				path: 'news/:slug',
				redirect: (to) => ({
					name: SiteRoute.BLOG_POST,
					params: { locale: to.params.locale, slug: findPostByLegacySlug(String(to.params.slug)) },
				}),
			},
			{
				path: ':pathMatch(.*)*',
				name: SiteRoute.LOCALE_NOT_FOUND,
				component: () => import('#/pages/not-found-page.vue'),
			},
		],
	},
	{
		path: '/:pathMatch(.*)*',
		component: () => import('#/layouts/locale-layout.vue'),
		children: [
			{
				path: '',
				name: SiteRoute.NOT_FOUND,
				component: () => import('#/pages/not-found-page.vue'),
			},
		],
	},
];