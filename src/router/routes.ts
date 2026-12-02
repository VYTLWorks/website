import type { RouteRecordRaw } from 'vue-router';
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