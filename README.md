# Slopiquette

Help your AI produce work other people can act on. A short explanation, practical examples, and one shared skill.

**Private draft.** The website and public plugin listings have not launched. The repository was created as `AlduCor/slop-grenade`; Slopiquette is the working product name.

## Our policy

Help the reader act. Own every sentence. Cut what does not help. Keep your voice.

AI is a useful writing tool. The author remains responsible for facts, context and judgement. Brevity is useful when meaning survives; necessary detail belongs in the message. The fourteen patterns are editorial heuristics, not an AI detector. Feedback should help people, not ridicule them.

## Use the skill

See [installation instructions](docs/installation.md) for native plugin packaging, skill upload, copy-and-paste instructions and developer setup. All supported packages share [one skill](skills/slopiquette/SKILL.md).

Try “Check whether the numbers support my recommendation” or “Give my colleague a prompt to repeat this with their own file.” Choose from [eight everyday prompts](skills/slopiquette/references/worked-examples.md) or [six prompts for evidence, approvals and handovers](skills/slopiquette/references/review-and-evidence.md). The [50-site research review](docs/source-review.md) traces the rules to their sources.

## Repository

- `site/`: static workshop preview
- `skills/slopiquette/`: canonical Agent Skill
- `plugin.json`: portable Agent Plugins manifest
- `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/`: compatibility manifests
- `snippets/`: saved instructions, repo guidance and bot prompt
- `docs/research.md`: sources and limits
- `docs/installation.md`: installation routes and release gates
- `wrangler.jsonc`: Cloudflare Static Assets configuration; public URLs disabled until review

## Status

Research, workshop preview, skill and plugin packages are prepared. Native installation testing, public listing submission and deployment remain to be completed. Nothing has been published publicly and no domain has been purchased.

MIT licence. Research sources retain their own rights.

## UI and translations

Built with [Vercel UI SDK](https://github.com/vercel-labs/ui), pinned to `0.1.0-beta.20`, using Web Components and its agent bridge. The examples use shadcn/ui components, Animate UI text swaps, Magic UI typing and pointer components, Motion, Lucide and Blossom Carousel. `src/browser.js` bundles the site and React example islands into the committed `site/app.js`. Component provenance is in [third-party notices](THIRD_PARTY_NOTICES.md). Styling remains local; there are no runtime CDN dependencies.

Run `npm ci --ignore-scripts` then `npm run check` on kreef or in CI. This runs the interaction tests, builds the static pages and bundle, and packages downloads. Do not run build/test workloads on the laptop.

One site in twelve languages, generated from one template. Browser-language negotiation, a remembered manual override and language-preserving share links are built in. Translation review status and contribution guidance are in [localisation](docs/translations.md).

For browser acceptance on kreef, run `node scripts/check-examples.mjs` with the preview server on port 4873. Set `PREVIEW_URL` or `PLAYWRIGHT_PACKAGE` to use another server or existing Playwright installation.
