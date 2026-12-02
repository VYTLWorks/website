import { writeFileSync } from 'node:fs';
import vue from '@vitejs/plugin-vue';
import type { ViteSSGOptions } from 'vite-ssg';
import { defineConfig } from 'vitest/config';
import { markdownPlugin } from '#/content/markdown-plugin.ts';
import { buildSitemap, listPrerenderPaths } from '#/router/prerender.ts';

const outDir = 'dist';

const ssgOptions: ViteSSGOptions = {
	dirStyle: 'flat',
	formatting: 'none',
	script: 'async',
	includedRoutes(): string[] {
		return listPrerenderPaths();
	},
	onFinished(): void {
		writeFileSync(`${outDir}/sitemap.xml`, buildSitemap(listPrerenderPaths()));
	},
};

// https://vite.dev/config/
export default defineConfig({
	plugins: [markdownPlugin(), vue()],
	define: {
		__VUE_I18N_FULL_INSTALL__: true,
		__VUE_I18N_LEGACY_API__: false,
		__INTLIFY_PROD_DEVTOOLS__: false,
	},
	build: {
		outDir,
	},
	ssgOptions,
	test: {
		environment: 'jsdom',
		include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
	},
});