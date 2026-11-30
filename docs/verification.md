# Preview verification, 30 November 2026

- Preview served privately over SSH forwarding from kreef loopback, HTTP 200.
- Desktop browser inspection: opening layout rendered, before/after control switched the visible text and pressed state, tool chooser changed setup route, copy sample prompt reported success.
- ZIP integrity passed; skill archive contains `slopiquette/SKILL.md`; plugin archive contains the manifests, licence and identical canonical skill.
- JSON parsing passed for all manifests.
- Claude CLI plugin validation passed. Initial warnings: missing marketplace description (subsequently added), missing native listing icon (still needed for directory submission).
- Native plugin installation and model behaviour are not yet verified. Public listings have not been submitted. Do not claim all-agent compatibility or one-click installation yet.
- Mobile viewport override did not visibly resize the preview; mobile visual acceptance remains open.
- Cloudflare registrar showed slopiquette.com available for USD 11.17, renewing at USD 11.17/year. No domain was added to cart or purchased. Quote is not a reservation.
- This is a private review draft. Cloudflare public deployment remains disabled in configuration, as requested before review.

## UI SDK and languages — 2026-11-30

- `npm run check` on kreef: exit 0. Four interaction tests pass: tab keyboard/focus, all 14 pattern disclosures, all eight tool routes through the agent API, clipboard success/recovery. Static build and both ZIP packages succeed.
- `git diff --check`: exit 0.
- Browser: English before/after and Codex tool route work; Arabic translated copy reports success. English and German phone layouts, Arabic RTL phone and Japanese tablet visually inspected. No browser console errors observed. No horizontal overflow measured at 390px for English or Arabic. These are emulated browser widths, not physical-device or screen-reader acceptance.
- Taste CSS lint: exit 0, two warnings for the select's form-control borders, retained for affordance.
- Taste inspector: executed twice on kreef at 1440, 768 and 390px. Fixed uneven habit/share layouts and skip-link edge placement. Final exit 1: three design-policy findings remain (no photography, few animated elements, sparse collapsed-list/end-of-page screens), plus no-video warning. These are documented deviations for the requested nohello-like reading resource; no claim of a clean taste gate. No overflow or heading-wrap failures reported. Screenshot sets retained locally in `artifacts/visual/`.
- Manual critique: clear first-screen purpose, useful live rewrite, readable phone hierarchy, consistent white/moss typography. Remaining limitation: the full English library takes more scrolling than the short translated guides; translations and native plugin installation still require human/provider review.
- Translation scope: 11 AI-drafted short guides plus English; no claim that the full library is translated. Generated HTML validates required keys and includes complete example/habits/prompt without a translation service. Arabic sets `dir=rtl`; all pages set language and link language metadata.

## Copy correction after review

The user rejected the padded language. Replaced the opening with “Read it before you send it.” Reduced habits to three direct checks, shortened saved instructions, removed the statistics presentation from the main path, and collapsed the 14-example library. Research notes remain available. Updated translated headings and removed welcome padding. Four interaction tests passed after the structural edit; the final translation/static build passed. Browser verified the final opening and nested example disclosure. Earlier taste screenshots/report describe the pre-cut revision and must not be treated as final visual evidence.

## Actionable-output revision

Aldu clarified that the remedy is better agent behaviour, not telling people to read AI output. The main page now explains downstream work, cites the three research findings, offers the skill and prompt, and links resources and an example-contribution form. The canonical skill now establishes recipient/action/evidence and handles prompt-versus-answer handovers. Full English details stay behind disclosures. The 11 short-guide translations have updated agent-focused framing; they remain partial, unreviewed translations rather than full copies of the English page.

`npm run check` on kreef passes all four interaction tests, the static build and packaging. Browser confirms the new opening and copying the revised prompt. Mobile width check reports no horizontal overflow. Research is self-reported; skill installation by every native host remains unverified and public release remains pending.

## Unified product and localisation rebuild

Supersedes earlier page/translation screenshots and checks. One canonical `site-template.html` renders identical structures in 12 languages from complete dictionaries. The old short-guide generator/dictionary has been retired. The main interaction is setup; detailed checks live in the canonical skill. Removed the page's 14-example UI while retaining the method and patterns in the skill repository. There is no language explainer section.

`npm run check` on kreef: exit 0, seven tests. Tests cover preference precedence, blocked storage, explicit shared URLs, regional matching, all 12 rendered structures and translations, setup disclosure, eight tool routes through the agent API, prompt copy, current-language sharing and clipboard recovery. `git diff --check`: exit 0.

Browser: root entry resolves to English; choosing Afrikaans changes the page and URL; returning to root remembers Afrikaans. Arabic at 390px uses RTL, has no horizontal overflow, and opens translated setup. Desktop rendering visually inspected; Arabic phone layout measured and setup exercised. The last mobile screenshot/viewport-restoration call timed out, so final mobile screenshot evidence is incomplete. Translation wording remains AI-drafted pending native-speaker review before public launch. The canonical skill ZIP and external source documentation are shared artifacts, not separately translated packages.

The initial native-host installation limitations remain: packages are prepared, but universal native compatibility and public marketplace listing are not claimed. The GitHub repository remains private and public deployment has not happened.

## Header and social sharing

- `npm run check` on kreef: exit 0; nine tests pass, including header tabs through the agent bridge, native share payload, silent cancellation, fallback on denied/unavailable sharing, encoded social links and all locale metadata.
- `PLAYWRIGHT_PACKAGE=/Users/kreef/dev/pw/package.json node scripts/og-cards.mjs`: exit 0; 12 PNGs at 1200 × 630, with bounds checked. English, Arabic and Hindi cards visually inspected.
- Browser: desktop header and main reading layout inspected; Resources and Contribute switch correctly. Phone-width English measured with no horizontal overflow. Native share was invoked in IAB but no system sheet was exposed to automation; device-native visual acceptance remains open. Native-share success/cancellation/failure paths were tested with stubs.
- OG follows https://ogp.me/; native sharing follows https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share. Real social crawler previews require an approved public deployment and remain unverified. No social post was submitted. Site and repository remain private.
- Carousel concepts remain under review; no carousel was implemented in this change.

## Example carousel and motion revision

Supersedes the previous carousel status. Four examples now show Before and Better together, with red cross and green check labels. Desktop uses two columns; narrow screens stack the pair. The UI SDK still owns the real controls and agent actions. Illustrations use shadcn components, Animate UI SwappingText, Magic UI TypingAnimation and Pointer, Motion, Lucide and Blossom Carousel. Component sources and adaptations are recorded in THIRD_PARTY_NOTICES.md.

- Final `npm run check` on kreef passes: six shadcn lint rules, static build, all 11 tests and both downloadable packages. Tests also assert that custom-element initialization produces no JSDOM errors.
- Chromium functional matrix passed for all 12 locales, at 1280px and 390px, across all four examples. Both comparisons remain within the viewport, with no horizontal page overflow or browser errors. Keyboard and agent navigation, multi-slide pointer navigation, replay, progressive Chinese typing, offscreen pause and reduced motion were checked.
- A fresh motion reviewer accepted the final desktop-English recording after checking all four synonym replacements. Words remain occupied throughout; the cursor reaches the menu option before its highlight, then presses before replacement. Reduced motion renders the completed comparison from the first captured frame, without a pause-control flash. The final timing and initial-hidden-control changes were checked in these recordings after the locale matrix.
- Evidence is retained in ignored `artifacts/carousel/` and `artifacts/motion/`. The normal capture includes 96 sequential PNGs, WebM and a settled frame; reduced motion includes eight PNGs and a settled frame. Frame timing and DOM geometry are recorded separately. See `docs/motion.md` for the timeline and capture method.
- The Impeccable capture runner rejected this staged sequence because a later animation started after its readiness check. The alternate continuous Chromium recording enabled visual review; this is not a passing result from that runner or a physical-device frame-rate test. Motion review covered desktop English; the matrix provides functional coverage for the other layouts and locales.

Translations still need native-speaker review, native agent installation remains unverified across all hosts, and public/social-crawler acceptance still requires an approved deployment. This revision remains a private preview.
