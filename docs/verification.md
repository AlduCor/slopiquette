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
