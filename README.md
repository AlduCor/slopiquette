# Slopiquette

Help your AI produce work other people can act on. An installable agent skill with worked examples and prompts.

**Private draft.** The website and public plugin listings have not launched. The skill and plugin live in [AlduCor/slopiquette](https://github.com/AlduCor/slopiquette).

## Our policy

Help the reader act. Own every sentence. Cut what does not help. Keep your voice.

AI is a useful writing tool. The author remains responsible for facts, context and judgement. Brevity is useful when meaning survives; necessary detail belongs in the message. The fourteen patterns are editorial heuristics, not an AI detector. Feedback should help people, not ridicule them.

## Use the skill

See [installation instructions](docs/installation.md) for native plugin packaging, skill upload, copy-and-paste instructions and developer setup. All supported packages share [one skill](skills/slopiquette/SKILL.md).

Try “Check whether the numbers support my recommendation” or “Give my colleague a prompt to repeat this with their own file.” Choose from [eight everyday prompts](skills/slopiquette/references/worked-examples.md) or [six prompts for evidence, approvals and handovers](skills/slopiquette/references/review-and-evidence.md). The [50-site research review](docs/source-review.md) traces the rules to their sources.

## Downloads and releases

[Download the skill ZIP](https://github.com/AlduCor/slopiquette/releases/download/v0.3.0/slopiquette-skill.zip) or [download the plugin ZIP](https://github.com/AlduCor/slopiquette/releases/download/v0.3.0/slopiquette-plugin.zip). Both contain the same skill and examples. Private releases require repository access.

Build both archives with `python3 scripts/package.py`. The script checks the packaged files against their sources and writes to `dist/`. For a release, use the version from `plugin.json`, tag the checked commit and attach both ZIPs to its GitHub release. The [website](https://github.com/AlduCor/slopiquette-site) pins that release independently.

MIT licence. Research sources retain their own rights.
