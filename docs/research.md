# Research and editorial notes

Checked 30 November 2026. This project is an independent editorial guide, not an AI detector and not affiliated with the research organisations or existing slop grenade sites.

The [50-site source review](source-review.md) records what each source contributes and how it changes an agent’s handover. The [additional worked cases](../skills/slopiquette/references/review-and-evidence.md) apply that research to original briefs.

[What people wish their AI-using colleagues would do differently](user-experiences.md) collects public accounts and practical choices for the people sending the work.

## Claims

- **40%**: BetterUp Labs and Stanford Social Media Lab, online survey of 1,150 full-time US desk workers, September 2025. Respondents reported receiving workslop in the previous month. https://www.betterup.com/workslop
- **About half**: BetterUp describes respondents viewing workslop senders as less creative, capable and reliable. This is perceived reputation in a survey, not a measurement of actual competence. https://www.betterup.com/blog/workslop-canada (18 May 2026), and the original HBR study https://hbr.org/2025/09/ai-generated-workslop-is-destroying-productivity
- **81%**: Reworked reports respondents saying they can usually tell when workplace communication was created using AI. This is self-reported confidence, not tested accuracy. The 2026 Workplace Communication Survey is by Reworked and Korbyt with ICology, with 1,175 full-time US employees at organisations of 50+ employees. https://www.reworked.co/employee-experience/the-ai-golden-rule-for-internal-comms-reduce-dont-produce/ and https://www.gokorbyt.com/resource/ebooks-guides/the-state-of-workplace-communication-survey/
- A secondary Wellspoken page attributes 81% to SHRM. That attribution could not be substantiated in the linked SHRM report; do not repeat it.

Do not combine these surveys into a single sample, generalise to all workers, claim causation, or imply AI authorship can be diagnosed from the checklist.

## The 14 patterns

The names, examples and fixes are original editorial synthesis, not a validated taxonomy or a claim to reproduce an existing list. All examples are illustrative. “Cut a third” is a memorable editing exercise, not a research finding or a mandatory reduction.

Research basis:

- BetterUp's workslop research: missing substance and context move work to recipients. Informs context dump, magic number, confidence costume and unfinished handover.
- Reworked/Korbyt communication survey: relevance, actionable content, clarity and repetition. Informs buried ask, echo, option avalanche and context dump.
- Google developer style: https://developers.google.com/style/tone (respectful conversational tone), https://developers.google.com/style/voice (clear actors and appropriate active voice), https://developers.google.com/style/translation (short, unambiguous sentences). Informs empty opener, abstract verb, adjective pile, fake contrast, heading forest, missing owner and borrowed personality.

These sources support the underlying principles, not each invented pattern name. Good long-form writing, accessibility needs, technical precision and required formats take precedence over brevity.

## Distribution

- Skills CLI source and supported agents: https://github.com/vercel-labs/skills. Current README requires Node 22.20+; project scope is default. Private GitHub repositories require access. Avoid a hard-coded supported-agent count in the page.
- Claude skill format and ZIP distribution: https://resources.anthropic.com/hubfs/The-Complete-Guide-to-Building-Skill-for-Claude.pdf. ZIP contains `slopiquette/SKILL.md` with name/description frontmatter. Native upload and behaviour must still be checked in each user's product/plan.
- Paste blocks are portable prompts, not product-specific integrations. Repo snippets supplement existing instructions and should not replace them.

## Naming

`slopgrenades.com` and `noslopgrenade.com` already exist. This project does not claim to have coined the phrase. No text or artwork is copied from those sites.

## How the sources inform the installed skill

The studies below describe particular tasks and populations. The rules and prompts are our editorial applications. The [worked cases](../skills/slopiquette/references/worked-examples.md) use invented briefs so readers can check every claim against the facts supplied.

| Source and evidence | What we took from it | Application in the skill |
| --- | --- | --- |
| [BetterUp Labs and Stanford Social Media Lab, Workslop](https://www.betterup.com/workslop), survey and recipient account | A project manager describes quietly redoing a supervisor’s work. A recipient may absorb the cost without ever asking a follow-up. | Do the missing work while drafting. The approval case has the agent find the absent quote before handing the email to Sam. |
| [Lee et al., CHI 2025](https://doi.org/10.1145/3706598.3713778), 936 examples reported by 319 knowledge workers | Participants described having to verify information and fit generated material into the real task. | Trace a decision-changing claim to its source. The pilot case makes the agent recover the denominator and reconsider the recommendation. |
| [Oppenheimer, Applied Cognitive Psychology](https://doi.org/10.1002/acp.1178), experiments on needless word complexity | Readers gave less favourable judgements when familiar wording was needlessly complicated. The experiment concerns unnecessary complexity, rather than specialist vocabulary in general. | The valve case restores the familiar verb and keeps the technical stop condition. |
| [No Slop Grenade](https://noslopgrenade.com/) and [No Hello](https://nohello.net/en/), published teaching examples | One illustrates a database comparison that buries the deciding requirement. The other shows the extra wait created by a greeting sent on its own. | The print-run case gives the choice and its reason in one turn. Courtesy still belongs when it fits the relationship. |
| [Google Technical Writing, Audience](https://developers.google.com/tech-writing/one/audience), practitioner guidance | Work out what the reader already knows and what else they need for their task. | The poster keeps the logistics. The lift update needs no edit. A recurring task may call for a reusable method. |
| [Anthropic, Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), vendor guidance | Specify inputs and the desired output, and use examples for behaviour that depends on context. | The ticket prompt gives columns, counting rules, output and exception handling so another person can use it with their own file. |

Deciding when to hand over a prompt, keeping private inputs out of it, and distinguishing proposals from commitments are Slopiquette editorial rules. The sources do not evaluate this skill or measure its effect.
