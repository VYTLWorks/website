import { SUPPORTED_LOCALES } from '#/i18n/locales.ts';

export enum SiteRoute {
	LOCALE_REDIRECT = 'locale-redirect',
	HOME = 'home',
	NOT_FOUND = 'not-found',
	LOCALE_NOT_FOUND = 'locale-not-found',
}

export const LOCALE_ROUTE_PATH = `/:locale(${SUPPORTED_LOCALES.join('|')})`;

export const NAV_OFFSET_PX = 80;