# Translations

The English full workshop lives at `/`. Eleven translated short guides live at stable language paths: `/af/`, `/nl/`, `/de/`, `/fr/`, `/es/`, `/pt-BR/`, `/ar/`, `/hi/`, `/zh-Hans/`, `/ja/`, `/id/`. Each includes an example, three habits and a translated prompt usable in any assistant. These are AI translation drafts, visibly labelled as awaiting native-speaker review. The 14-pattern library, research notes and native installation instructions currently link to English.

## Add or improve a language

Edit `locales/guides.json`. Copy an existing entry, use a BCP 47 language code, and translate every field. Keep the `rules` array at three items. Use `dir: rtl` for right-to-left languages. Use the language's own name, not a flag. Preserve meaning rather than word order. Keep the same dates and request in the example. Preserve uncertainty and the instruction not to send or publish on the user's behalf.

Build with `npm run build` on kreef or CI. This generates plain HTML, so every translation is readable without JavaScript. No translation API, browser-language redirect, cookies or translation tracking is used. The reader chooses their language; links can be shared directly.

Review the page at phone and desktop widths, test the copy button, and have a native speaker review meaning, warmth, local idiom and the assistant instructions. Record that review in the pull request before changing the review notice. Never label an unreviewed translation as reviewed.

Further coverage should prioritize native-speaker contributions, including isiZulu, isiXhosa and other South African languages, alongside additional widely used languages. Full-library translation is a separate remaining task; short-guide coverage must not be described as full-site translation.
