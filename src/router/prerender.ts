export const SITE_URL = 'https://vytl.works';

/**
 * The paths vite-ssg renders to static HTML. `/404` becomes `404.html`, which GitHub Pages
 * serves for every unknown path.
 */
export function listPrerenderPaths(): string[] {
	return ['/', '/404'];
}

export function buildSitemap(paths: string[]): string {
	const urls = paths
		.filter((path) => path !== '/404')
		.map((path) => `\t<url><loc>${SITE_URL}${path}</loc></url>`)
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}