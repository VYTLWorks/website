/// <reference types="vite/client" />

/** A Markdown file, rendered to HTML at build time by the markdown plugin. */
declare module '*.md' {
	const html: string;
	export default html;
}