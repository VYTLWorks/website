import type { MessageSchema } from '#/i18n/messages/en.ts';
import type { SiteRoute } from '#/router/constants.ts';

export type NavLabelKey = `nav.${keyof MessageSchema['nav']}`;

export interface NavItem {
	route: SiteRoute;
	labelKey: NavLabelKey;
}

/** The pages in the top navigation and the footer, in order. */
export const NAV_ITEMS: readonly NavItem[] = [];

export const CONTACT_EMAIL = 'bernard@vytl.works';