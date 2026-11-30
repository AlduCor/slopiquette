"""Build independent, readable short guides; no runtime translation service."""
import json
import re
from html import escape as e
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
guides = json.loads((ROOT / 'locales/guides.json').read_text())
required = set(next(iter(guides.values()))) - {'dir'}

def languages(current):
    entries = {'en': {'name': 'English'}, **guides}
    links = []
    for code, item in entries.items():
        url = '/' if code == 'en' else f'/{code}/'
        active = ' aria-current="page"' if code == current else ''
        links.append(f'<a href="{url}" lang="{code}" hreflang="{code}"{active}><bdi>{e(item["name"])}</bdi></a>')
    return '<div class="language-links">' + ''.join(links) + '</div>'

for code, t in guides.items():
    assert set(t) - {'dir'} == required, f'Missing/extra translation keys: {code}'
    assert all(isinstance(v, str) and v.strip() for k, v in t.items() if k != 'rules')
    assert len(t['rules']) == 3 and all(t['rules'])
    v = {k: e(value) for k, value in t.items() if isinstance(value, str)}
    habits = ''.join(f'<p>{e(rule)}</p>' for rule in t['rules'])
    content = f'''<!doctype html>
<html lang="{code}" dir="{v.get('dir', 'ltr')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Slopiquette · {v['title']}</title><meta name="description" content="{v['intro']}"><link rel="stylesheet" href="/style.css"><script type="module" src="/app.js"></script></head>
<body class="short-guide" data-copied="{v['copied']}" data-copy-failed="{v['failed']}"><a class="skip" href="#main">{v['skip']}</a>
<header class="wrap"><a class="wordmark" href="/">Slopiquette</a><a href="#languages">{v['languages']}</a></header>
<main id="main"><section class="hero wrap"><h1>{v['title']}</h1><p class="intro">{v['intro']}</p><p>{v['welcome']}</p><ui-button><a class="button" href="#workshop">{v['example']}</a></ui-button></section>
<section id="workshop" class="workshop"><div class="wrap"><h2>{v['example']}</h2><ui-tabs default-value="before" aria-label="{v['example']}"><ui-tabs-list class="switch" aria-label="{v['example']}"><ui-tabs-tab value="before"><button>{v['before']}</button></ui-tabs-tab><ui-tabs-tab value="after"><button>{v['after']}</button></ui-tabs-tab></ui-tabs-list><ui-tabs-panel value="before"><p>{v['draft']}</p></ui-tabs-panel><ui-tabs-panel value="after"><p>{v['rewrite']}</p></ui-tabs-panel></ui-tabs></div></section>
<section class="wrap guide-habits"><h2>{v['habits']}</h2>{habits}</section>
<section class="setup"><div class="wrap"><h2>{v['setup']}</h2><p>{v['steps']}</p><pre id="instructions">{v['prompt']}</pre><ui-button data-copy="instructions"><button>{v['copy']}</button></ui-button><p><a href="/#setup" lang="{code}">{v['more']}</a></p></div></section>
<section id="languages" class="wrap languages"><h2>{v['languages']}</h2>{languages(code)}<p class="small">{v['review']}</p><a href="https://github.com/AlduCor/slop-grenade/blob/main/docs/translations.md">{v['contribute']}</a></section></main><footer class="wrap"><a class="wordmark" href="/">Slopiquette</a></footer><p class="toast" role="status" aria-live="polite" id="status"></p></body></html>'''
    target = ROOT / 'site' / code / 'index.html'
    target.parent.mkdir(exist_ok=True)
    target.write_text(content)

english = ROOT / 'site/index.html'
content = english.read_text()
block = '<!-- languages:start --><section id="languages" class="wrap languages"><h2>In your own words.</h2><p>Read the short workshop in your language. Translations include the example, three habits and instructions to use with any assistant.</p>' + languages('en') + '<p class="small">AI translation drafts, awaiting native-speaker review. The full pattern library and native installation guides are currently in English.</p><a href="https://github.com/AlduCor/slop-grenade/blob/main/docs/translations.md">Help improve a translation or add your language</a></section><!-- languages:end -->'
content = re.sub(r'<!-- languages:start -->.*?<!-- languages:end -->', lambda _: block, content, flags=re.S) if '<!-- languages:start -->' in content else content.replace('</main>', block + '</main>')
english.write_text(content)
print(f'Built {len(guides)} translated guides and English language links.')
