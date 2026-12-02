import type { MessageSchema } from '#/i18n/messages/en.ts';
import { SiteRoute } from '#/router/constants.ts';

export type NavLabelKey = `nav.${keyof MessageSchema['nav']}`;

export interface NavItem {
	route: SiteRoute;
	labelKey: NavLabelKey;
}

/** The pages in the top navigation and the footer, in order. */
export const NAV_ITEMS: readonly NavItem[] = [
	{ route: SiteRoute.TECHNOLOGY, labelKey: 'nav.technology' },
	{ route: SiteRoute.PRODUCT, labelKey: 'nav.product' },
	{ route: SiteRoute.TEAM, labelKey: 'nav.team' },
	{ route: SiteRoute.ABOUT, labelKey: 'nav.about' },
	{ route: SiteRoute.BLOG, labelKey: 'nav.blog' },
];

export const CONTACT_EMAIL = 'bernard@vytl.works';