# Python Logic Creator

A small learning site about Python loops. Work through a [happy number trace](src/content/docs/guides/happy-numbers.md) and compare [loop patterns](src/content/docs/reference/loop-patterns.md) for stopping on zero or detecting a cycle.

The lessons use Python 3 and its standard library. The website uses Astro and Starlight. To try the exercises without installing the website, copy a Python block into a local `.py` file or run the [interactive exercise](https://github.com/tasaddaqbinsadiq-debug/Practice/blob/main/happy_number.py).

## Run the site locally

With Node.js and npm installed, run the following from the project root. Tested with Node.js 24.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal, usually [localhost:4321](http://localhost:4321). Edit [the homepage](src/content/docs/index.mdx) or a Markdown lesson in `src/content/docs/` to see changes.

## Build and preview

```sh
npm run build
npm run preview
```

The build writes static files to `dist/`. To generate a sitemap, set `SITE_URL` to the site's public origin before building. Without it the local build skips the sitemap.
