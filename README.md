<div align="center">

# Nvisy Docs

**Documentation for the Nvisy multimodal redaction platform.**

Guides, API reference, and SDK documentation, built with Astro Starlight and
deployed to docs.nvisy.com.

[**nvisy.com**](https://nvisy.com) · [**docs.nvisy.com**](https://docs.nvisy.com)

</div>

The published source for [docs.nvisy.com](https://docs.nvisy.com): an
[Astro Starlight](https://starlight.astro.build/) site that builds to plain
HTML. Pages are MDX files under [`src/content/docs`](src/content/docs), each
served at its path there. [`astro.config.ts`](astro.config.ts) holds the
sidebar, the Docs / API Reference / SDKs topics, and the plugins. The endpoint
reference is generated from [`openapi.json`](openapi.json), which is fetched
from a running server rather than edited by hand.

The layout follows [Linear's docs](https://linear.app/docs): a full-height
sidebar holding the logo, search and section switch, a slim breadcrumb bar
over a narrow text column, and filled cards. The look is
[nvisy.com](https://nvisy.com)'s (the `portal` repo): the same fonts, logo,
monochrome colour tokens and code themes. The layout lives in the component
overrides under [`src/components/overrides`](src/components/overrides);
[`src/styles/theme.css`](src/styles/theme.css) maps the site's tokens onto
Starlight's. When the site's palette changes, update it there too.

> [!WARNING]
> **Active development: API not stable.** This project is under active
> development. Public APIs, configuration shapes, on-disk formats, and
> wire protocols may change without notice between releases. Pages here
> track `main` and may describe unreleased behavior.

## Contents

**[Overview](src/content/docs/index.mdx)**  
Introduction, quickstart, and FAQ.

**[Features](src/content/docs/features)**  
Redaction workflow, AI detection, supported formats, audit trails, and integrations.

**[Deployment](src/content/docs/deployment)**  
Cloud and on-premise setup, requirements, and installation.

**[API Reference](src/content/docs/api-reference)**  
An introduction, plus REST endpoints generated from the OpenAPI specification.

**[SDKs](src/content/docs/sdks)**  
TypeScript, Python, and Rust quickstarts, API references, and examples.

## Quick Start

Install dependencies and start the dev server on `localhost:4321`:

```bash
make install
make dev
```

Before opening a pull request, run the checks CI runs: formatting and lint
(Biome), types, the OpenAPI spec, and a full build. The build fails on any
broken internal link or anchor.

```bash
make check
```

## Writing Pages

Pages use Starlight's built-in components (`Steps`, `Tabs`, `TabItem`) and
asides (`:::note`, `:::tip`, `:::caution`). Cards, accordions and field lists
come from [`src/components/mdx`](src/components/mdx). Import what a page uses
at its top:

```mdx
import { Steps, Tabs, TabItem } from "@astrojs/starlight/components";
import { Card, CardGroup } from "@/components/mdx";
```

A card's `icon` must be one listed in
[`CardIcon.astro`](src/components/mdx/CardIcon.astro). An unknown name fails
the build.

## OpenAPI

The specification is generated from a running server, never written by hand.
Regenerate it against production or a local instance:

```bash
make generate         # from https://api.nvisy.com
make generate-local   # from http://127.0.0.1:8080
```

Both fetch the spec, pretty-print it, and validate the result before writing.
An invalid spec leaves the existing
[`openapi.json`](openapi.json) untouched.

Endpoint pages under `/api-reference/endpoints/` are rendered from that file at
build time by [`starlight-openapi`](https://github.com/HiDeoo/starlight-openapi),
so a regenerated spec is the only change needed when the API surface moves. The
[`nvisycom/sdk-ts`](https://github.com/nvisycom/sdk-ts) client is the reference
for how the API is meant to be called.

## Project

- **License**: MIT, see [LICENSE](LICENSE)

Hosted on [Render](https://render.com) as a static site, like nvisy.com: it
runs `npm ci && npm run build` and publishes `dist/` on every merge to
`main`. Render reads the Node version from [`.node-version`](.node-version). `npm run build` writes the same site
locally to `dist/`, including the search index and `llms.txt`.

## Support

- **Documentation**: [docs.nvisy.com](https://docs.nvisy.com)
- **Email**: [support@nvisy.com](mailto:support@nvisy.com)
- **API Status**: [nvisy.openstatus.dev](https://nvisy.openstatus.dev)
