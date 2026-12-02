import { SiteRoute } from '#/router/constants.ts';

/** The pages whose text is Markdown under `content/pages/<page>/<locale>.md`. */
export const CONTENT_PAGES = [SiteRoute.TECHNOLOGY, SiteRoute.PRODUCT, SiteRoute.ABOUT] as const;

export type ContentPage = (typeof CONTENT_PAGES)[number];