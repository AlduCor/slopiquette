# Localisation

Every language uses `site-template.html`. `locales/site.json` supplies complete dictionaries for English, Afrikaans, Dutch, German, French, Spanish, Brazilian Portuguese, Arabic, Hindi, Simplified Chinese, Japanese and Indonesian. Builds fail on missing or extra keys. There are no abbreviated language editions.

The unqualified root URL negotiates language from a saved manual override, then the browser's ordered preferences, then English. Explicit language URLs always win, so a shared `/af/` link stays Afrikaans even when the recipient's browser prefers English. The header picker changes the locale URL and remembers the choice. Sharing uses the active language URL, without fragments or tracking parameters. Blocked storage does not prevent navigation. Without JavaScript the English root and every explicit locale remain readable; language links remain available in the no-script fallback.

Portuguese variants fall back to Brazilian Portuguese; Simplified Chinese variants match `zh-Hans`. Traditional Chinese is not silently relabelled as Simplified Chinese: it falls through to the next preference or English. Arabic sets `dir=rtl`. Native language names appear in the picker.

Translate every dictionary value except proper names and code, preserve the claim's scope and uncertainty, and keep prompt intent consistent. The command and downloadable canonical skill are shared agent artifacts; they work with the user's language as directed in the skill. External resources keep their original titles and may be in English.

These translations were drafted with AI and still require native-speaker review before public launch. Record reviewer evidence in the PR. Translation provenance is maintained here, not as an explanation of localisation in the visitor's reading path.
