import { ViteSSG } from 'vite-ssg';
import App from '#/app.vue';
import { createSiteI18n } from '#/i18n/index.ts';
import { DEFAULT_LOCALE, isSupportedLocale } from '#/i18n/locales.ts';
import { routes } from '#/router/routes.ts';
import { scrollBehavior } from '#/router/scroll-behavior.ts';
import '#/assets/css/index.css';

export const createApp = ViteSSG(
	App,
	{
		routes,
		scrollBehavior,
		base: import.meta.env.BASE_URL,
	},
	({ app, router }) => {
		const i18n = createSiteI18n();

		app.use(i18n);

		router.beforeEach((to) => {
			const locale = to.params['locale'];

			i18n.global.locale.value = isSupportedLocale(locale) ? locale : DEFAULT_LOCALE;
		});
	},
);