import { ViteSSG } from 'vite-ssg';
import App from '#/app.vue';
import { routes } from '#/router/routes.ts';
import { scrollBehavior } from '#/router/scroll-behavior.ts';
import '#/assets/css/index.css';

export const createApp = ViteSSG(App, {
	routes,
	scrollBehavior,
	base: import.meta.env.BASE_URL,
});