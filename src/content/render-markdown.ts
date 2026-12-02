import MarkdownIt from 'markdown-it';

/**
 * Renders the Markdown of the site's pages and blog posts to HTML, at build time. Raw HTML in
 * Markdown is switched off, so the content can only produce the elements below.
 */
const markdown = new MarkdownIt({ html: false, linkify: false, typographer: true });

// An image alone in its paragraph, with a title, becomes a figure: the title is its caption.
markdown.core.ruler.push('figures', (state) => {
	const { tokens } = state;

	for (let index = 0; index + 2 < tokens.length; index++) {
		const open = tokens[index];
		const inline = tokens[index + 1];
		const close = tokens[index + 2];
		const image = inline?.children?.length === 1 ? inline.children[0] : undefined;

		if (
			open?.type === 'paragraph_open' &&
			close?.type === 'paragraph_close' &&
			image?.type === 'image' &&
			image.attrGet('title')
		) {
			open.hidden = true;
			close.hidden = true;
			image.meta = { ...image.meta, isFigure: true };
		}
	}
});

markdown.renderer.rules.image = (tokens, index, _options, _env, self) => {
	const token = tokens[index];

	if (!token) {
		return '';
	}

	const source = markdown.utils.escapeHtml(String(token.attrGet('src') ?? ''));
	const alt = markdown.utils.escapeHtml(
		self.renderInlineAsText(token.children ?? [], markdown.options, {}),
	);
	const caption = String(token.attrGet('title') ?? '');
	const image = `<img src="${source}" alt="${alt}" loading="lazy" decoding="async">`;

	if (token.meta?.isFigure && caption) {
		return `<figure>${image}<figcaption>${markdown.renderInline(caption)}</figcaption></figure>\n`;
	}

	return image;
};

// Links that leave the site open in the same tab, but do not pass the page along.
markdown.renderer.rules.link_open = (tokens, index, options, _env, self) => {
	const token = tokens[index];

	if (token && /^https?:\/\//.test(String(token.attrGet('href') ?? ''))) {
		token.attrSet('rel', 'noopener noreferrer');
	}

	return self.renderToken(tokens, index, options);
};

/**
 * Wraps each `##` heading and the content up to the next one in a section, so a page can set
 * the heading beside its text. Content before the first heading is left as it is.
 */
export function wrapSections(html: string): string {
	return html
		.split(/(?=<h2>)/)
		.map((part) => {
			const match = /^(<h2>[\s\S]*?<\/h2>)\s*([\s\S]*)$/.exec(part);

			return match
				? `<section class="prose-section">${match[1]}<div class="prose-body">${match[2]}</div></section>\n`
				: part;
		})
		.join('');
}

export function renderMarkdown(source: string, { sections = false } = {}): string {
	const html = markdown.render(source);

	return sections ? wrapSections(html) : html;
}