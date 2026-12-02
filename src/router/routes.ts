import type { RouteRecordRaw } from 'vue-router';
import { SiteRoute } from '#/router/constants.ts';

export const routes: RouteRecordRaw[] = [
	{
		path: '/',
		name: SiteRoute.HOME,
		component: () => import('#/pages/home-page.vue'),
	},
	{
		path: '/:pathMatch(.*)*',
		name: SiteRoute.NOT_FOUND,
		component: () => import('#/pages/not-found-page.vue'),
	},
];