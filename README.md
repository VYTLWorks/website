# VYTL Works Website

Main repository for the VYTL Works website: a Vue 3 and TypeScript single-page app, built with Vite and pre-rendered to static HTML with [vite-ssg](https://github.com/antfu-collective/vite-ssg) for GitHub Pages.

## Development

### Setup

1. Install [Node.js](https://nodejs.org/en/download/) 24 or later.
2. Enable [corepack](https://nodejs.org/api/corepack.html): `corepack enable`
3. Install dependencies: `pnpm install`

### Commands

| Command           | What it does                                                          |
| ----------------- | --------------------------------------------------------------------- |
| `pnpm dev`        | Starts the development server at http://localhost:5173                |
| `pnpm build`      | Type-checks, then renders every route to static HTML in `dist/`       |
| `pnpm preview`    | Serves the production build from `dist/`                              |
| `pnpm test`       | Runs the unit tests with Vitest                                       |
| `pnpm type-check` | Type-checks the app, the tests and the Node scripts                   |
| `pnpm check`      | Runs every check CI runs: format, lint, spelling, types, tests, build |

### Project layout

```
public/                 static files, served as they are (images, videos, favicon)
src/
├── main.ts             app entry, creates the app with vite-ssg
├── app.vue             root component
├── router/             route names, routes, scroll behaviour, pre-render paths
├── layouts/            the layout of every localized page: navigation, page, footer
├── pages/              one component per route, named *-page.vue
├── components/
│   ├── layout/         navigation, footer, language menu, theme toggle
│   ├── home/           the sections of the home page, the lattice and the chart
│   └── content/        the parts of the Markdown pages, the team and the blog
├── content/            page and blog text in Markdown, the team, the blog manifest
├── i18n/               locales, and the interface text of each locale in messages/
├── composables/        shared state and behaviour, such as the theme and the arrow keys
├── shared/             navigation items, date formatting
└── assets/css/         global styles
```

### Languages

The site is in English, German, Dutch and French, under `/en/`, `/de/`, `/nl/` and `/fr/`. The interface text is in `src/i18n/messages/<locale>.ts`. English is the schema, and every other locale has the same keys. The longer text of the pages and the blog posts is Markdown, one file per locale.

### Content

The technology, product and about pages are Markdown, one file per locale:

```
src/content/pages/<page>/<locale>.md
```

The team is in `src/content/team.ts`, the roles and the biographies in the messages, and the photos in `public/assets/team/`.

Markdown is rendered to HTML at build time, so the browser loads no Markdown parser. Raw HTML in Markdown is switched off. An image alone in its paragraph, with a title, becomes a figure, and the title is its caption.

### Add a blog post

1. Create a folder named after the post's slug, in lowercase words joined by dashes, with one Markdown file per locale:

   ```
   src/content/blog/<slug>/en.md
   src/content/blog/<slug>/de.md
   src/content/blog/<slug>/nl.md
   src/content/blog/<slug>/fr.md
   ```

2. Put the cover and every image of the post in `public/assets/blog/<slug>/`.
3. Add the post to `src/content/blog/posts.json`, with its date, its cover, the images it uses, and a title, a description and a cover text for each locale:

   ```json
   {
   	"slug": "<slug>",
   	"legacySlugs": [],
   	"date": "2026-02-27",
   	"cover": { "src": "/assets/blog/<slug>/cover.jpg", "width": 1200, "height": 1200 },
   	"assets": ["/assets/blog/<slug>/cover.jpg"],
   	"locales": {
   		"en": { "title": "…", "description": "…", "coverAlt": "…" }
   	}
   }
   ```

   Give `locales` an entry for every locale. `legacySlugs` stays empty for a new post. A post moved from the previous site lists its old slugs there, so `/<locale>/news/<old-slug>` still reaches it.

4. Run `pnpm check`. The tests fail when a locale's Markdown or text is missing, when a slug is repeated, when a date is not a date, or when the Markdown uses an image that is not in `assets` or not in `public/`.

The build pre-renders the post in every locale, and the blog lists the posts newest first.

### Imports

Import from `src/` with the `#/` [subpath import](https://nodejs.org/api/packages.html#subpath-imports) declared in `package.json`, never with a relative path, and name the file extension:

```ts
import { SiteRoute } from '#/router/constants.ts';
import HomePage from '#/pages/home-page.vue';
```

Node, TypeScript, Vite and Vitest all resolve `#/` natively, so the same import works in the app, the tests, `vite.config.ts` and the scripts.
