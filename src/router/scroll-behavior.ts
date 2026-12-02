import type { RouterScrollBehavior } from 'vue-router';
import { NAV_OFFSET_PX } from '#/router/constants.ts';

export const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
	if (savedPosition) {
		return savedPosition;
	}

	if (to.hash) {
		return { el: to.hash, top: NAV_OFFSET_PX, behavior: 'smooth' };
	}

	if (to.path === from.path) {
		return false;
	}

	return { top: 0 };
};