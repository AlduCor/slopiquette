"""Render the same site for every locale. Fail rather than silently omit translations."""
import json
from html import escape
from pathlib import Path
from string import Template

ROOT = Path(__file__).resolve().parents[1]
locales = json.loads((ROOT / 'locales/site.json').read_text())
template = Template((ROOT / 'site-template.html').read_text())
keys = set(locales['en'])
for code, text in locales.items():
    assert set(text) == keys, f'Incomplete locale: {code}'
    assert all(isinstance(value, str) and value.strip() for value in text.values()), code
    values = {key: escape(value) for key, value in text.items()}
    values['code'] = code
    values['alternates'] = ''.join(f'<link rel="alternate" hreflang="{lang}" href="/{lang}/">' for lang in locales)
    values['language_options'] = ''.join(f'<ui-select-item value="{lang}"><span lang="{lang}" dir="auto">{escape(other["name"])}</span></ui-select-item>' for lang, other in locales.items())
    values['language_links'] = ' · '.join(f'<a href="/{lang}/" hreflang="{lang}" lang="{lang}">{escape(other["name"])}</a>' for lang, other in locales.items())
    output = template.substitute(values)
    target = ROOT / 'site' / code / 'index.html'
    target.parent.mkdir(exist_ok=True)
    target.write_text(output)
    if code == 'en':
        (ROOT / 'site/index.html').write_text(output)
print(f'Rendered one site in {len(locales)} languages.')
