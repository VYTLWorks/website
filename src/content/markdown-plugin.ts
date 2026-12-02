import type { Plugin } from 'vite';
import { renderMarkdown } from '#/content/render-markdown.ts';

/**
 * Turns an imported `.md` file into a module whose default export is its HTML, so pages ship
 * HTML and the browser never loads a Markdown parser. Pages get sections; blog posts do not.
 */
export function markdownPlugin(): Plugin {
	return {
		name: 'vytl-markdown',
		transform(source, id) {
			if (!id.endsWith('.md')) {
				return null;
			}

			const html = renderMarkdown(source, { sections: id.includes('/content/pages/') });

			return { code: `export default ${JSON.stringify(html)};`, map: null };
		},
	};
}