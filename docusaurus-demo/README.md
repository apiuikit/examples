# apiuikit + Docusaurus

A Docusaurus 3 site that uses [apiuikit](https://apiuikit.com) components inside MDX pages. It's the finished result of the article *Put Live API Docs Inside Your Docusaurus Pages* (TODO: link to the article once it's published). Live at [docusaurus-demo.examples.apiuikit.com](https://docusaurus-demo.examples.apiuikit.com).

| Page | Shows |
| --- | --- |
| `docs/petstore-guide.mdx` | The guide from the article: endpoints, a webhook and a schema between paragraphs, admonitions and tabs |
| `docs/streetlights-events.mdx` | AsyncAPI operations and messages |
| `docs/api-reference.mdx` | The full `<OpenAPI />` reference inside a docs page |
| `docs/api-reference-from-yaml.mdx` | The same reference from a YAML file, parsed in the browser by `<OpenAPIRenderer />` |
| `docs/plain-import.mdx` | Importing straight from `apiuikit`, with no setup |
| `docs/all-components.mdx` | Every composable component (sections, single-item cards, providers, schema building blocks), each with the MDX that renders it |

How it's wired:

- `src/theme/MDXComponents.tsx` registers the components for every MDX file and imports `apiuikit/style.css` once.
- `src/components/apiuikit.tsx` wraps each component so it follows the site's light/dark toggle, uses the site's colors, and has a **Try It Out** button.
- `plugins/raw-specs.js` makes `.yaml` files import as text, for the parser components (`OpenAPIRenderer`, `AsyncAPIRenderer`), which need `@scalar/openapi-parser` and `@asyncapi/parser` installed respectively.
- `specs/` holds the OpenAPI and AsyncAPI documents the pages import. `petstore.json` is the [Swagger Petstore](https://petstore3.swagger.io/) with a few example webhooks added, and `petstore.yaml` is the same document in YAML.

The full guide is [MDX and Docusaurus](https://github.com/AceTheCreator/apiuikit/blob/master/docs/usage/mdx.md) in the apiuikit docs.

## Running it

```bash
npm install
npm run start   # dev server
npm run build   # static build: pages are server-rendered here
npm run serve   # serve the build
```
