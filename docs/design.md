# Slopiquette interface

Mode: Read, followed by one setup task.

## Reader journey

1. Arrive via a colleague's link in the appropriate language.
2. Understand why apparently complete AI output can create extra work and reduce trust.
3. Open “Set up my AI”, select the assistant, then copy the prompt or install the skill.
4. Optionally share the language-specific link, explore resources or contribute an example.

## Constraints

One reading column, 680px maximum. Two type sizes: 36px greeting, 18px everywhere else. One family. White background, dark text, moss only for the primary setup control. No panels, cards, alternating section colours, repeated calls to action or decorative motion. Resources and contributions live in header tabs; the wordmark returns to the main view. A GitHub badge and language picker complete the header. Share opens the native share sheet or a compact social-destination popover. Every visible sentence must help explain the consequence or complete the task.

UI SDK Web Components supply controls and agent access. Keyboard changes are instant. Hover is limited to fine pointers. Respect reduced motion by keeping the interface still. Pause transient feedback while hidden. This applies the shared brain's subtraction rule and purposeful-motion guidance; Taste's media and motion quotas do not apply to this reading resource.

## Language

One canonical template and complete, validated per-locale dictionaries. Each locale renders the same controls and content structure. Root entry detects preference; explicit locale links win. Store only an intentional override. Navigation failure or blocked storage must not prevent reading. Shared links preserve the selected locale and omit unrelated query parameters. No locale marketing copy or abbreviated language editions.

Translation provenance and review status belong in repository documentation, not the reader journey. Translations are AI-drafted pending native review before public launch. Technical implementation and publication status belong in this repo, not the site's explanatory copy.

## Social previews

A 1200 × 630 PNG per locale, moss background and white Hanken lettering. The name and one useful sentence do the work. `scripts/og-cards.mjs` generates the committed images on kreef with Playwright/Chromium; set `PLAYWRIGHT_PACKAGE=/Users/kreef/dev/pw/package.json` to use the existing build-host installation. Non-Latin scripts use the build host’s fallback fonts. Re-render after changing `ogDescription` in the locale dictionary.

Open Graph and large-image Twitter metadata are rendered into static HTML. `SITE_URL` sets the build origin (default intended domain: https://slopiquette.com). Confirm the domain before public deployment. Runtime sharing uses the current origin and locale. No third-party widgets, tracking or invented star counts.
