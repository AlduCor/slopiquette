# Slopiquette

![Make your AI output useful to others.](docs/images/hero.png)

Slopiquette is a skill for your AI. It shapes what your AI writes for other people, so they can read it, check it and act on it.

Website: [slopiquette.com](https://slopiquette.com)

## Install

The quickest way is the website. Copy the prompt and paste it into your AI chat.

You can also [download the skill ZIP](https://github.com/AlduCor/slopiquette/releases/latest/download/slopiquette-skill.zip) or the [plugin ZIP](https://github.com/AlduCor/slopiquette/releases/latest/download/slopiquette-plugin.zip). In Claude Code, run:

```
/plugin marketplace add AlduCor/slopiquette
/plugin install slopiquette@slopiquette
```

[Installation](docs/installation.md) covers Claude, ChatGPT, Codex, Cursor and saved instructions.

## What it does

Before your AI hands over a draft, it asks who the work is for and what they need to do with it. Then it checks the claims that matter and cuts the filler. It adds what the next person needs, like a source or a file.

[The skill](skills/slopiquette/SKILL.md) is one file with six principles. The [research notes](docs/principles.md) explain where they come from.

## Try it

- "Check whether the numbers support my recommendation."
- "Give my colleague a prompt to repeat this with their own file."

[More prompts](skills/slopiquette/references/worked-examples.md)

## Build

`python3 scripts/package.py` checks the packaged files and writes both ZIPs to `dist/`.

MIT licence.
