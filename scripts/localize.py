"""Render the same site for every locale. Fail rather than silently omit translations."""
import json
import os
from html import escape
from pathlib import Path
from string import Template
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parents[1]
locales = json.loads((ROOT / 'locales/site.json').read_text())
template = Template((ROOT / 'site-template.html').read_text())
example_template = Template((ROOT / 'examples-template.html').read_text())
examples = json.loads((ROOT / 'locales/examples.json').read_text())
assert set(examples) == set(locales), 'Missing example translations'

def render_examples(code):
    text = examples[code]
    assert set(text) == set(examples['en']), f'Incomplete examples: {code}'
    assert all(isinstance(value, str) and value.strip() for value in text.values()), code
    values = {key: escape(value) for key, value in text.items()}
    pieces = text['essayText'].split('|')
    replacements = text['essayReplacements'].split('|')
    assert len(pieces) == 9 and len(replacements) == 4, code
    values['essay_markup'] = ''.join(
        f'<span data-word="{index // 2}" data-original="{escape(piece)}" data-replacement="{escape(replacements[index // 2])}">{escape(replacements[index // 2])}</span>' if index % 2 else escape(piece)
        for index, piece in enumerate(pieces)
    )
    values['essay_plain_good'] = escape(''.join(pieces))
    values['essay_plain_bad'] = escape(''.join(replacements[index // 2] if index % 2 else piece for index, piece in enumerate(pieces)))
    values['example_buttons'] = ''.join(f'<ui-button data-example="{index}"><button aria-controls="example-carousel">{escape(text[key])}</button></ui-button>' for index,key in enumerate(['essayTab','emailTab','chatTab','imageTab']))
    return example_template.substitute(values)
origin = os.environ.get('SITE_URL', 'https://slopiquette.com').rstrip('/')
og_locales = {'en':'en_GB', 'af':'af_ZA', 'nl':'nl_NL', 'de':'de_DE', 'fr':'fr_FR', 'es':'es_ES', 'pt-BR':'pt_BR', 'ar':'ar_AR', 'hi':'hi_IN', 'zh-Hans':'zh_CN', 'ja':'ja_JP', 'id':'id_ID'}
keys = set(locales['en'])
for code, text in locales.items():
    assert set(text) == keys, f'Incomplete locale: {code}'
    assert all(isinstance(value, str) and value.strip() for value in text.values()), code
    values = {key: escape(value) for key, value in text.items()}
    values['code'] = code
    values['examples'] = render_examples(code)
    url = f'{origin}/{code}/'
    image = f'{origin}/og/{code}.png'
    meta = {'og:type':'website', 'og:site_name':'Slopiquette', 'og:title':'Slopiquette', 'og:description':text['ogDescription'], 'og:url':url, 'og:locale':og_locales[code], 'og:image':image, 'og:image:type':'image/png', 'og:image:width':'1200', 'og:image:height':'630', 'og:image:alt':f'Slopiquette. {text["ogDescription"]}'}
    values['og_meta'] = f'<link rel="canonical" href="{escape(url)}">' + ''.join(f'<meta property="{key}" content="{escape(value)}">' for key,value in meta.items())
    values['og_meta'] += ''.join(f'<meta name="{key}" content="{escape(value)}">' for key,value in {'twitter:card':'summary_large_image','twitter:title':'Slopiquette','twitter:description':text['ogDescription'],'twitter:image':image,'twitter:image:alt':meta['og:image:alt']}.items())
    message = f'{text["shareMessage"]} {url}'
    targets = [('WhatsApp','https://wa.me/','text',{'text':message}), ('LinkedIn','https://www.linkedin.com/sharing/share-offsite/','url',{'url':url}), ('Bluesky','https://bsky.app/intent/compose','text',{'text':message}), ('X','https://x.com/intent/post','url',{'url':url,'text':text['shareMessage']}), ('Facebook','https://www.facebook.com/sharer/sharer.php','u',{'u':url})]
    values['share_links'] = ''.join(f'<ui-button><a data-share="{key}" href="{escape(base + "?" + urlencode(params))}" target="_blank" rel="noopener noreferrer">{name}</a></ui-button>' for name,base,key,params in targets)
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
