# Slopiquette

Help your AI produce work other people can act on. An installable agent skill with worked examples and prompts.

**Private draft.** The website and public plugin listings have not launched. The skill and plugin live in [AlduCor/slopiquette](https://github.com/AlduCor/slopiquette).

## Slopiquette Policy

We use AI to save time across the whole team. We count the work it takes someone else to understand, check and use what we send.

- We tell our agent who the work is for and what that person needs to decide or do.
- We stand behind our recommendations. When we challenge someone’s work, we bring the evidence and explain our concern.
- We leave other people’s decisions to them. We ask before sharing their information or making commitments in their name.
- We include what the next person needs, whether that’s a source, a file they can edit or a prompt they can run.
- When we get something wrong, we correct it with everyone who may have acted on it.

## Slopiquette principles

Slopiquette is the courtesy you owe someone when you use AI to prepare work for them. The [six principles in the skill](skills/slopiquette/SKILL.md#principles) guide every handover. The [research notes](docs/principles.md) explain where they came from and show how each changes an answer.

## Use the skill

See [installation instructions](docs/installation.md) for native plugin packaging, skill upload, copy-and-paste instructions and developer setup. All supported packages share [one skill](skills/slopiquette/SKILL.md).

Try “Check whether the numbers support my recommendation” or “Give my colleague a prompt to repeat this with their own file.” Choose from [nine everyday prompts](skills/slopiquette/references/worked-examples.md) or [six prompts for evidence, approvals and handovers](skills/slopiquette/references/review-and-evidence.md). The [50-site research review](docs/source-review.md) traces the rules to their sources. The skill may suggest one of [ten other skills](skills/slopiquette/references/other-skills.md) when it fits your work.

## Downloads and releases

[Download the skill ZIP](https://github.com/AlduCor/slopiquette/releases/download/v0.6.0/slopiquette-skill.zip) or [download the plugin ZIP](https://github.com/AlduCor/slopiquette/releases/download/v0.6.0/slopiquette-plugin.zip). Both contain the same skill and examples. Private releases require repository access.

Build both archives with `python3 scripts/package.py`. The script checks the packaged files against their sources and writes to `dist/`. For a release, use the version from `plugin.json`, tag the checked commit and attach both ZIPs to its GitHub release. The [website](https://github.com/AlduCor/slopiquette-site) pins that release independently.

MIT licence. Research sources retain their own rights.
