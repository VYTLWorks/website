import { describe, expect, it } from 'vitest';
import { renderMarkdown, wrapSections } from '#/content/render-markdown.ts';

describe('renderMarkdown', () => {
	it('turns a captioned image alone in its paragraph into a figure', () => {
		const html = renderMarkdown("![A tube](/assets/tube.png 'Figure 1. The *tube*.')");

		expect(html).toBe(
			'<figure><img src="/assets/tube.png" alt="A tube" loading="lazy" decoding="async"><figcaption>Figure 1. The <em>tube</em>.</figcaption></figure>\n',
		);
	});

	it('keeps an image without a caption inline', () => {
		expect(renderMarkdown('![A tube](/assets/tube.png)')).toBe(
			'<p><img src="/assets/tube.png" alt="A tube" loading="lazy" decoding="async"></p>\n',
		);
	});

	it('escapes raw HTML instead of rendering it', () => {
		expect(renderMarkdown('<script>alert(1)</script>')).toContain('&lt;script&gt;');
	});

	it('keeps external links from passing the page along', () => {
		expect(renderMarkdown('[Nature](https://www.nature.com)')).toContain(
			'rel="noopener noreferrer"',
		);
	});
});

describe('wrapSections', () => {
	it('wraps each second-level heading with the content that follows it', () => {
		const html = renderMarkdown('Intro.\n\n## One\n\nFirst.\n\n## Two\n\nSecond.', {
			sections: true,
		});

		expect(html).toBe(
			'<p>Intro.</p>\n' +
				'<section class="prose-section"><h2>One</h2><div class="prose-body"><p>First.</p>\n</div></section>\n' +
				'<section class="prose-section"><h2>Two</h2><div class="prose-body"><p>Second.</p>\n</div></section>\n',
		);
	});

	it('leaves HTML without headings alone', () => {
		expect(wrapSections('<p>Text.</p>')).toBe('<p>Text.</p>');
	});
});