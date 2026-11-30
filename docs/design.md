# Design intent

Reader: anyone who wants to make their AI-assisted writing more useful, whether they found the site themselves or received a helpful link.
Outcome: learn one practical improvement, try it on a draft, then add the workshop or pre-send check to a familiar tool.

Inventory: received link, grenade metaphor, reader effort, 90-second core, toggleable rewrite, three rules, fourteen expandable patterns, portable skill, polite sharing message, evidence footnotes.

On this page, the writing workshop becomes a large typographic invitation; its wordy example becomes a short, actionable reply when the reader toggles it.

Direction: type-only-statement, dealt by design-taste-frontend. The actual before/after text is the visual material. No unrelated stock photos, decorative explosions or scroll scenes: the user's short reading brief takes precedence over the skill's image and motion quotas. Moss accent retained; white paper replaces the dealt sand ground for a crisp written-note feel. System sans fallback keeps the page readable if the locally hosted Hanken font is unavailable.

Argument: a link names the problem; a rewrite demonstrates it; research explains the reader cost; three rules offer a remedy; the list supplies examples; installation makes the remedy reusable; sharing makes a polite request.

The main reading path is deliberately short. Research detail and all 14 examples are disclosed on demand. Without JavaScript, all accordion content and installer text remain visible; tabs degrade to both examples in reading order.

## Nohello reference and multilingual refinement

Mode: Read. Preserve the existing type-led workshop direction. Like nohello.net/en, the entry should explain a useful change immediately and demonstrate it with a recognizable message. The visitor is welcomed, never accused. The reference informs the communication pattern, not copied prose or artwork. Keep the deeper material below the short reading path.

Hanken Grotesk medium is self-hosted under OFL; body text uses the system sans stack. White paper, dark ink and moss remain. Hero size reduced to 6rem maximum so the example arrives sooner. Reading controls change instantly, including keyboard-triggered rewrites. No decorative photographs or scroll theatre: the writing is the material.

UI SDK Web Components own tabs, accordion, select and button behavior. Keyboard and agent actions share handlers. Translated short guides use the same components, CSS and agent bridge. Native language names, stable URLs, logical alignment, RTL and broad system font fallbacks support localization. Full English material remains clearly labelled where linked from translated guides.

## Shared brain alignment — 2026-11-30

Checked the current `murmur-brain/style/design.md`, `style/motion.md` and `practices/toolkit.md`. Project branding stays standalone. Apply the shared interaction principles: every animation needs a job, keyboard actions are instant, hover is limited to fine pointers, and feedback timers pause while the page is hidden. This reading surface needs no continuous animation or pause control. Removed the tab entrance animation and spatial button press; selected tabs and pressed controls still give immediate visual feedback. This supersedes Taste's minimum-animation and photography quotas for this page.

The shared shadcn lint requirement targets Tailwind 4 plus React/Vue/Svelte. This project uses plain HTML/CSS and UI SDK Web Components, so that lint does not cover its UI. Keep this applicability gap explicit rather than adding an unrelated framework to satisfy the tooling name. Functional checks remain in CI; browser accessibility and visual inspection remain necessary.

## Current reader journey

The user's latest direction supersedes the earlier editing-workshop opening. Start with a short welcome, explain the cost of unactionable output, cite the evidence, and offer the skill/prompt as the remedy. The person specifies the recipient, intended action and context. Detailed quality checks belong in the agent. Use a narrow reading column, compact headings and optional setup/examples. Do not return to “read before sending” as the central behaviour change.
