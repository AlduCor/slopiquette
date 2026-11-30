# Example motion

## Thesis

Show a familiar action making communication worse. The document stays present while the pointer selects a word, opens its synonym menu, clicks a more convoluted choice, and replaces it in place. One editor shows the whole essay transformation. The other three examples apply the same contrast to email, chat and a poster.

## Components

- shadcn/ui Card, Avatar, Badge and Separator: illustrated app surfaces.
- Animate UI `SwappingText`: character replacements occupy persistent slots; the word never exits the sentence before the replacement arrives. Stagger is zero, transition 180 ms. Arabic uses an atomic whole-word replacement under the same selection highlight to preserve joined letterforms.
- Magic UI `TypingAnimation`: actual typewriter component with local pause support.
- Magic UI `Pointer`: controlled demo mode, using its Motion renderer. Scripted coordinates come from the selected word and menu bounds. This adapter is custom; the upstream component follows a real pointer by default.
- Motion: the shared playback clock, cursor movement, selection and menu transitions.
- Blossom: manual carousel scrolling and dragging.

## Choreography

After 900 ms, each word gets a 2800 ms sequence: approach (0–400), select with the cursor (400–820), hold (820–1000), open menu (1000–1160), move onto replacement (1350–1630), click (1800–2000), swap in place (2000–2180), then hold the selection before moving on. Menu enter is 160 ms, replacement 180 ms; selection drag is deliberately slower so its cause is visible. Cursor travel uses ease-in-out for an already visible object; entrances use ease-out. No bounce.

Email, chat and poster examples show both versions together. The essay shows both static versions when playback is skipped or reduced. It stacks on phones. No auto advance. One local pause/replay control belongs inside the animated window.

Keyboard/agent navigation and reduced motion show the completed comparison immediately. Playback pauses outside the viewport, behind another header tab and while the page is hidden. All content has a static transcript, and translations use the same implementation.

## Review

Use the normal and reduced-motion captures in `artifacts/motion/`. The Impeccable recorder rejected this multi-stage story because new animations intentionally start after readiness; `scripts/capture-example-motion.mjs` records continuous browser frames and WebM instead. Its report states this limitation. Check selection direction, pointer/menu alignment, replacement occupancy, menu timing and absence of unrelated reflow. Browser acceptance also checks desktop, mobile, RTL, the twelve locales and agent navigation. Physical-device and native-speaker review remain separate.

Guidance: murmur-brain `style/motion.md` and `style/design.md`, refreshed 30 November 2026; local Impeccable animate playbook.
