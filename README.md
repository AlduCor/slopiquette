# Slopiquette

A friendly workshop for clearer AI-assisted writing. Check a draft, rewrite it in your voice, or learn one useful editing habit.

**Private draft.** The website and public plugin listings have not launched. The repository was created as `AlduCor/slop-grenade`; Slopiquette is the working product name.

## Our policy

Help the reader act. Own every sentence. Cut what does not help. Keep your voice.

AI is a useful writing tool. The author remains responsible for facts, context and judgement. Brevity is useful when meaning survives; necessary detail belongs in the message. The fourteen patterns are editorial heuristics, not an AI detector. Feedback should help people, not ridicule them.

## Use the skill

See [installation instructions](docs/installation.md) for native plugin packaging, skill upload, copy-and-paste instructions and developer setup. All supported packages share [one skill](skills/slopiquette/SKILL.md).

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

Built with [Vercel UI SDK](https://github.com/vercel-labs/ui), pinned to `0.1.0-beta.20`, using Web Components and its agent bridge. `src/app.js` is bundled into the committed `site/app.js`. Styling remains local; there are no runtime CDN dependencies.

Run `npm ci --ignore-scripts` then `npm run check` on kreef or in CI. This runs the interaction tests, builds the static pages and bundle, and packages downloads. Do not run build/test workloads on the laptop.

One site in twelve languages, generated from one template. Browser-language negotiation, a remembered manual override and language-preserving share links are built in. Translation review status and contribution guidance are in [localisation](docs/translations.md).
