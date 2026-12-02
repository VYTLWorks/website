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
public/            static files, served as they are (images, videos, favicon)
src/
├── main.ts        app entry, creates the app with vite-ssg
├── app.vue        root component
├── router/        route names, routes, scroll behaviour, pre-render paths
├── pages/         one component per route, named *-page.vue
└── assets/css/    global styles
```

### Imports

Import from `src/` with the `#/` [subpath import](https://nodejs.org/api/packages.html#subpath-imports) declared in `package.json`, never with a relative path, and name the file extension:

```ts
import { SiteRoute } from '#/router/constants.ts';
import HomePage from '#/pages/home-page.vue';
```

Node, TypeScript, Vite and Vitest all resolve `#/` natively, so the same import works in the app, the tests, `vite.config.ts` and the scripts.
