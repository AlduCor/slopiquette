# Add Slopiquette to your workflow

Draft installation guide. Public directory listings are not live. The repository is private during review. Do not present a marketplace install button as available until its listing exists and has been tested.

## The visitor's path

1. Choose the app you use.
2. See the easiest supported method, with one primary action and up to three steps.
3. Try: “Use Slopiquette to improve this: We should look into the various options and circle back with stakeholders in due course.”

A useful result should make the request clearer, flag any missing owner or timing, and avoid making up either. The result depends on the agent, its instructions and the information supplied. Installation does not guarantee the skill runs on every message.

Offer two ordinary-language choices after installation: **Check this draft** and **Teach me as we go**. Explain that automatic use depends on the host. Give removal instructions beside setup instructions.

## Native plugin

The repository contains a root Agent Plugins manifest and compatibility manifests for Claude, Codex and Cursor. They share `skills/slopiquette/SKILL.md`. There is no MCP server, account, API key, network service or executable hook in the plugin. Drafts stay with the AI service the user already chose; that service's data policy still applies.

### Claude Code

Add the catalogue in Claude Code:

```
/plugin marketplace add AlduCor/slop-grenade
```

Then open the plugin details:

```
/plugin install slopiquette@slopiquette
```

Choose Install. Try the skill in a new conversation. The private repository currently requires GitHub access. Uninstall through the Installed tab in the plugin manager.

### Claude chat and Cowork

Offer the skill ZIP for upload through the app's skill customisation settings. Native plugin marketplace distribution is a separate release task; do not imply the Claude Code catalogue command is a Cowork GUI install link. Product and administrator settings can limit uploads. The portable copy block remains the fallback.

### ChatGPT and Codex

The root portable manifest and `.codex-plugin/plugin.json` package the shared skill. Publish and test the plugin directory listing before showing “Add to ChatGPT” or “Add to Codex” as a one-click action. Until then, offer the paste block or the skill file for a host that supports local skills. The nontechnical flow should use the plugin directory UI, not ask users to edit configuration files.

### Cursor

The portable manifest and `.cursor-plugin/plugin.json` both target documented formats. A marketplace listing is a separate submission and acceptance step. Until a native install link is verified, offer the skill installer as an advanced option and the paste instructions as the simple option.

## Any chat assistant

Copy `snippets/custom-instructions.txt` into the tool's saved instructions if it supports them. Otherwise paste it into the current conversation, followed by your draft. In that case it applies to that conversation, not every future chat. Save a copy of existing instructions before adding this block. Remove only the Slopiquette block to undo it.

Label this route “Use with any chat assistant”, not “Install plugin”. Include ChatGPT, Gemini and Copilot in the tool chooser, but do not claim an unsupported native integration.

## Other agents and developer setup

The shared SKILL.md follows Agent Skills format. For agents supported by the Skills CLI:

```
npx skills add AlduCor/slop-grenade --skill slopiquette
```

The current installer requires Node 22.20+ and prompts for agents and installation scope. Keep this route under “Developer setup”. Do not advertise a fixed number of agents or universal compatibility. Existing repository instructions can be supplemented with `snippets/AGENTS.md` or `snippets/slopiquette.mdc`. Bot builders can use `snippets/slack-bot.txt`; this is not an installed Slack app.

## Release verification

For each advertised native integration, record the host version, clean-install result, invocation result, update result and uninstall result. A manifest validation or successful ZIP creation does not prove native installation. Do not list untested integrations as verified.

References checked 30 November 2026:

- https://developers.openai.com/plugins/build/plugins
- https://developers.openai.com/plugins/deploy/submission
- https://code.claude.com/docs/en/plugins/manifest-reference
- https://code.claude.com/docs/en/plugins/create-marketplace
- https://cursor.com/docs/reference/plugins
- https://github.com/vercel-labs/skills
- https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf
